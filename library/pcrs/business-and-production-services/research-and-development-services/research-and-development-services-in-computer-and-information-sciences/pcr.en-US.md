---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-computer-and-information-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Compiler research on OpenACC-to-OpenMP translation for HPC workloads

## 1. Scope and Applicability

This PCR covers one agreed research study for a named recipient on how a C or C++ compiler prototype can translate a declared subset of OpenACC directives into OpenMP for a controlled high-performance computing (HPC) workload. The study poses a question about whether the translation preserves observable program behavior and under which declared platform and workload conditions it yields comparable performance. It develops or adapts a research prototype, tests a predeclared comparison matrix and transfers reproducible evidence about correctness, performance and unsupported cases. A negative or limited result is eligible when the delivered evidence answers the agreed question and the recipient accepts the documented scope (oecd-frascati-2015).

Joel Denny, Seyong Lee and Jeffrey Vetter of Oak Ridge National Laboratory (ORNL) reported the Clacc prototype at LLVM-HPC in November 2018. Their paper identifies support from the U.S. Department of Energy Exascale Computing Project (ECP, 17-SC-20-SC) and the UT-Battelle DOE contract DE-AC05-00OR22725. The ECP capability report records the work under PROTEAS, § 4.2.11, WBS 2.3.2.09, including the prototype for an initial directive subset and contributions to upstream Clang/LLVM testing and OpenMP. The ECP Software Technology program received the progress record through PROTEAS. On 5 December 2017, Denny sent the compiler design alternatives to the Clang developer list for technical feedback. The later ECP report records specific improvements contributed upstream to Clang/LLVM. For a foreground study, establish the actual versioned deliverables and first acceptance using the relevant statement of work or milestone and a recipient or authorized delegate's record (clacc-2018; ecp-st-car-2019; llvm-clacc-rfc-2017).

The 2018 researchers compared Clacc with PGI Community Edition 18.4 using SPEC ACCEL 303.ostencil, 304.olbm and 314.omriq. Successful configurations passed output verification, with reported compilation failures in some comparisons. The test platform used a Core i7-7700HQ host CPU and a GeForce GTX 1050 accelerator. Most cases used three iterations, with single-iteration exceptions for some 314.omriq reference-workload configurations. For 303.ostencil, adding a worker clause to one loop brought the modified Clacc configuration close to PGI multicore performance. For 304.olbm, adding parallel clauses did not produce better Clacc multicore performance. Only PGI offloaded to the GPU in that experiment. A later paper, first published online on 14 June 2024, reports Clacc evaluations of SPEC ACCEL and Kokkos OpenACC benchmarks on ORNL Frontier (AMD MI250X) and Argonne Polaris (NVIDIA A100). The later hardware and workload scope belongs to a distinct evidence set. These reports establish measured benchmark behavior and implementation limits. Study-wide resource use, meter coverage and receipt or acceptance of a specific package require project records (clacc-2018; clacc-2024).

The PCR is narrower than CPC 3.0 subclass 81113, which includes applied computing, distributed computing and systems software, and software engineering R&D. Classify by the sought advance. A numerical or simulation kernel can serve as a workload. The study must seek an advance in compiler translation or its empirical evaluation. Exclude research primarily about numerical or computational mathematics (81115), routine use of existing translation tools, application design and implementation using established methods (such as 83141), production workload execution, maintenance, and own-account research originals produced for sale without an agreement or known buyer (81400). Open-source distribution alone does not identify a named recipient or establish acceptance (unsd-cpc3-2025; oecd-frascati-2015).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-computer-and-information-sciences |
| classification_refs | CPC 3.0 81113; narrower |
| covered_products | Agreed original compiler research on OpenACC-to-OpenMP translation for controlled HPC workloads |
| excluded_products | Numerical methods research; routine software design, migration and deployment; production workloads; maintenance; own-account originals and licensing |
| representative_product | One accepted directive-translation research study package |
| production_route | Define translation question and benchmark design, develop the prototype, verify and compare controlled workloads, and transfer reproducible evidence |
| market_state | Complete versioned research package at first documented acceptance by the named recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Transfer one agreed compiler translation study with its prototype, benchmark and verification evidence |
| How much | One complete accepted study package |
| How well | Declared directives and platforms, traceable prototype and comparator, output correctness criteria and observations, comparable performance runs and reported limits |
| How long or cycle | One study from first attributable design through first accepted handoff, including in-scope failed attempts, reruns and revisions |
| reference_flow_link | accepted_study |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted directive-translation research study package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Agreement and named recipient; question and novelty and uncertainty; source language and standard versions; directive subset and translation mode; prototype commit with compiler and runtime configuration and comparator; workload versions and input sizes; node and device and execution placement; output acceptance criterion and treatment of failures and repeats; comparable timing interval and results and limits; study period and sites and supplier coverage; recipient acceptance criterion and record |

Count the versioned report, research prototype and reproducibility artifacts together as one accepted package. Commits, builds, job runs, benchmark scores, publications, licenses and funding amounts remain descriptive records. Declare the required qualifiers in the foreground data package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_study | Number of items | Item(s) | Use cp_acceptance to count one accepted package. Group revisions and intermediate transfers under the same accepted deliverable. |
| reference_basis | all inventory rows | Declared service package count | Item(s) | Normalize each exchange to the accepted reference flow. Preserve the numerator unit and the physical or service interface. |
| electricity_conversion | development_power; experiment_power; handoff_power | Energy | MJ | Preserve attributable meter readings in kWh and convert once using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed research question with a named recipient, existing compiler and runtime identified, and initial workload scope stated |
| starting_condition_role | First attributable study design and prototype development with pre-existing tools and benchmarks treated as background inputs |
| product_classification_scope | Experimental compiler research in computer and information sciences within CPC 3.0 subclass 81113 |
| recursive_input_rule | Connect a purchased research or computing input to an audited supplier inventory at the delivered interface. If equivalent supplier activities are expanded, remove the overlapping purchased-service inventory. |
| upstream_dataset_requirement | Match actual electricity supply, site, date, host and accelerator class, and any provider node configuration and covered services. Trace any additional material exchanges to the observed input or treatment interface. |
| disclosure | Record study and recipient boundaries, software and workload provenance, jobs and hardware placement, meter coverage, supplier interfaces, exclusions, allocations and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| research_boundary | study design through accepted handoff | Include attributable directive analysis, design, code changes, builds, benchmark preparation, comparison, reproduction checks, failed jobs and repeats, review, revisions and first accepted transfer. Include study-specific preparation of prior software or workloads. Treat earlier independent development as background. Exclude subsequent product rollout, end-user computing and support after acceptance. | clacc-2018; ecp-st-car-2019; oecd-frascati-2015 |
| comparable_work | test configurations and reruns | Compare runs within defined groups holding workload, input, correctness tolerance and timed interval consistent. Declare compiler and runtime versions and flags, directive changes, host and target device, warm-up, repetitions and dispersion. Distinguish actual device offload from host fallback and record compile failures, mismatches and unresolved results. Report comparisons across changed platforms or modified workloads with their limitations. | clacc-2018; clacc-2024 |
| physical_resources | actual services and physical interfaces | Collect separately evidenced electricity, equipment use and external compute across all study stages. Where local development or review equipment and external builds are material, add the observed exchanges to their corresponding processes using the same equipment and supplier attribution rules. Add individual storage, networking, travel, materials, wastewater, cooling supply or waste exchanges where material and outside already counted interfaces. Link allocation to the actual jobs, sites and meters. Modeled problem domains, observed speedups and possible future savings remain research evidence. A rated power limit or benchmark time alone cannot substitute for metered consumption. | clacc-2018; clacc-2024; eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| development | Research design, translation prototype and builds | required | The agreed question calls for original investigation of directive translation | foreground research | per reference flow |
| experiments | Controlled benchmark runs and reproduction | required | Compare and verify the declared translation and comparator configurations | foreground research | per reference flow |
| handoff | Evidence review and first accepted handoff | required | Package the study evidence and obtain documented acceptance | foreground research | per reference flow |

### Process: Research design, translation prototype and builds (`development`)

#### Inputs

##### Product flows

###### Development alternating-current electricity (`development_power`)

Include electricity attributable to study design, compiler development, benchmark preparation and prototype builds at the actual supply interface.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_development_power to reconcile attributable kWh, then convert once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_development_power`
- Sources: eu-pef-2021

### Process: Controlled benchmark runs and reproduction (`experiments`)

#### Inputs

##### Product flows

###### Experiment alternating-current electricity (`experiment_power`)

Include energy for directly operated experiment equipment and attributable facility loads at the declared meter interface. Identify whether host, accelerator, idle load and ancillary equipment are already covered.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_experiment_power and reconcile against cp_jobs, including setup, failed runs, warm-ups and reruns. Convert attributable kWh once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_experiment_power`
- Sources: eu-pef-2021

###### Experiment host capital use (`host_capital_use`)

Represent a material host equipment input when it is separately attributable. Match the inventory to the actual host class and what it includes.

- Selected flow: Experiment host capital use
- Flow property / unit: Time / h
- Amount rule: Use cp_host, with attributable use or reserved capacity under the declared driver and a supported service-life denominator.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: eu-pef-2021

###### Experiment accelerator capital use (`accelerator_capital_use`)

Include an accelerator with material, separately represented capital use. Record the physical device and partition mapping and check for coverage in the host equipment or external service inventory.

- Selected flow: Experiment accelerator capital use
- Flow property / unit: Time / h
- Amount rule: Use cp_accelerator. Reconcile physical-device time and evidenced fractional use. Treat logical partitions as shares of the underlying device.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_accelerator`
- Sources: eu-pef-2021

###### Externally operated HPC service (`external_compute`)

Include a separately delivered provider compute service where the provider inventory is the modelled interface, including an evidenced allocation under a research access agreement where applicable.

- Selected flow: Externally operated HPC compute service
- Flow property / unit: Time / h
- Amount rule: Use cp_external. Preserve the node class and number of nodes or the provider's measured allocation unit and its documented conversion to node-hours. Link the matching provider inventory.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_external`
- Sources: eu-pef-2021

### Process: Evidence review and first accepted handoff (`handoff`)

#### Inputs

##### Product flows

###### Review and handoff alternating-current electricity (`handoff_power`)

Include preparation, recipient review responses and first accepted electronic transfer attributable to the study. Assign overlapping experimental and delivery activities by their actual resource records.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_handoff_power to reconcile attributable kWh, then convert once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handoff_power`
- Sources: eu-pef-2021

#### Outputs

##### Product flows

###### Accepted directive-translation research study package (`accepted_study`)

Deliver the research report, versioned prototype and traceable reproduction evidence for the agreed scope. Record the recipient's first acceptance and the version accepted.

- Selected flow: Accepted directive-translation research study package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: clacc-2018; ecp-st-car-2019; oecd-frascati-2015

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| separate_study_work | shared development, builds and compute | Subdivide by study, job, equipment, site and interval. Assign dedicated work directly. For an actual shared meter use workload shares only for comparable loads, or documented power-weighted occupied time when load differences matter. Reconcile attributed shares and unassigned remainder to each observed total. Unresolved material intervals remain gaps. | eu-pef-2021 |
| align_interfaces | host, accelerator, provider and facility loads | Track host-hours, device-hours and node-hours separately. Apply a driver and service-life denominator at the same physical equipment level and with the same occupancy definition. Reconcile partition shares and host versus device meter coverage. Inventory a delivered provider service or its expanded supply processes once, including only uncovered facility electricity, cooling, storage and hosted equipment. | eu-pef-2021 |
| no_study_credit | study artifacts and subsequent use | Treat report, prototype and related upstream contributions that form one accepted package as supporting artifacts. Subdivide separately commissioned outputs using documented causation when present. Funding, projected adoption, benchmark speedup and hypothetical displaced production do not reduce foreground exchanges. | clacc-2018; ecp-st-car-2019; eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_development_power | development | development_power | meter and project log | Site, meter, equipment, interval, kWh, project or build ID and share | Link measured intervals to attributable work or apply an evidenced share. Sum each attributed interval once. | kWh | each applicable interval | first design through attributable builds | actual development supply | per reference flow | meter identification, coverage and reconciliation |
| cp_jobs | experiments | experiment_power | scheduler, build and benchmark logs | Job and project, source and binaries, flags, workload version and input, platform and device, reserved and occupied time, actual offload, output check, timed interval, errors and repeat status | Record the comparison matrix and join all attempts to scheduler or local job evidence. Keep distinct jobs and their failure records. Group only comparable timing observations. | h | each attempt | setup, runs and required reruns | actual execution hosts and devices | per reference flow | provenance, scheduler or local logs and verification evidence |
| cp_experiment_power | experiments | experiment_power | meter and synchronized job log | Meter and site, job, start and stop, measured kWh or timestamped power and interval, host and device coverage, concurrent loads | Use interval energy or integrate measured power over its observed intervals. Reconcile with cp_jobs and use one measurement per interface and interval. | kWh | each measured interval | all attributable experiment work | local compute or uncovered facility supply | per reference flow | meter coverage, sampling and shared load log |
| cp_host | experiments | host_capital_use | equipment register and occupation record | Host identity and class, included devices, occupied hours, study share and service-life capacity | Join occupation records with the matching equipment inventory and usage driver. Sum attributable host time by equipment class and compatible boundary. | h | each attributable interval | experiment stage | actual host | per reference flow | observed occupation and equipment service life |
| cp_accelerator | experiments | accelerator_capital_use | device inventory and allocation log | Physical device ID, partition mapping, occupied hours, fractional share, driver and service-life capacity | Match partition and device logs to the equipment boundary and relevant jobs. Sum attributable physical-device hours after reconciling partition shares. | h | each attributable interval | accelerator-assisted experiments | actual accelerator | per reference flow | allocation record, device coverage and service life |
| cp_external | experiments | external_compute | provider statement and scheduler account | Site, service agreement, job and allocation IDs, machine and node class, assigned count, elapsed time and covered services | Reconcile provider-attributed service time with experiment logs and supplier inventory. Aggregate only compatible delivered service units by site and node class. | h | each provider job | provider jobs within the study | actual provider interface | per reference flow | provider record, interface and coverage documentation |
| cp_handoff_power | handoff | handoff_power | meter and handoff log | Site, meter, timestamps, kWh, review and transfer work, scope and share | Link measured intervals to attributable handoff work or apply an evidenced share. Sum attributable share once. | kWh | each applicable interval | review through first accepted transfer | actual handoff supply | per reference flow | meter coverage and handoff log |
| cp_acceptance | handoff | accepted_study | agreement and acceptance record | Provider, named recipient and authority, scope, criterion, accepted version, artifact manifest, acceptance date and limitations | Join study agreement, delivery record and authorized acceptance to each package. Count one accepted package and retain intermediate versions as evidence. | Item(s) | first acceptance | agreed study cycle | actual delivering party and recipient | per reference flow | documented acceptance and stable version references |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| package_total | all inventory | Divide attributable exchange totals in each compatible numerator unit by the accepted study count. For one reference flow the divisor is 1. Keep separately modelled sites, equipment classes and supplier interfaces distinct. | cp_acceptance; attributable exchange amounts | exchange amount per Item(s) | eu-pef-2021 |
| energy_total | development_power; experiment_power; handoff_power | Attribute non-overlapping meter intervals to the study and convert kWh to MJ by multiplying by 3.6. If integrating sampled power, integrate measured kW over supported time intervals in h to obtain kWh. Identify any unmatched or missing intervals. | cp_development_power; cp_experiment_power; cp_handoff_power; cp_jobs | attributable MJ per Item(s) | eu-pef-2021 |
| equipment_total | host_capital_use; accelerator_capital_use; external_compute | For capital use, multiply asset occupation time by the evidenced project share and relate it to the matching usable service-life time when allocating upstream capital burdens. For an external service use the recorded delivered node-hours, or assigned node count multiplied by elapsed hours if supported by the provider. | cp_host; cp_accelerator; cp_external; cp_jobs | separate host-hours, accelerator-hours and provider node-hours per Item(s) | eu-pef-2021 |
| benchmark_comparison | test reporting | Compare measured elapsed time ratios only within a comparable, correctness-checked group and declare the timing interval and statistic. Record failures and non-comparable groups separately. Keep reported ratios out of the resource inventory. | cp_jobs; output verification; comparator definition | scoped comparison and reproducibility evidence | clacc-2018; clacc-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| comparison_trace | all benchmark observations | Preserve code and workload provenance, platform and timing settings, successful and failed attempts and the evidence for reproducible comparisons. | artifact manifest, benchmark plan, job and output logs, result summary |
| physical_trace | physical records and provider service | Match measuring interfaces, sites, intervals, operator and host/device coverage. State missing material records as unresolved quantities in the dataset assessment. | meter trace, scheduler and device records, allocation and supplier coverage |
| acceptance_trace | accepted_study | Establish that the named recipient accepted the identified version for the agreed question and conditions. | agreement, delivery and recipient record with version or artifact digest |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| confirm_study | reference output | Check original directive-translation research scope, versioned evidence, matching recipient record and exactly one Item(s) for the package. If acceptance or research scope cannot be established, leave the reference claim incomplete. | unsd-cpc3-2025; oecd-frascati-2015; ecp-st-car-2019 |
| confirm_comparison | benchmark evidence | Check the declared question, supported directive subset, expected output or tolerance, matched comparator, actual device placement, repeat treatment and evidence of failures. Make claims only at the level justified by the configurations. | clacc-2018; clacc-2024 |
| reconcile_resources | inventory and calculation | Verify the per-package basis and single energy conversion. Reconcile with interval and resource records. Check physically plausible allocation shares and coverage, including no double counting of provider, node, accelerator or meter interfaces. Mark unresolved material quantities, flow identities and ranges explicitly. | eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory per accepted directive-translation research study package |
| downstream_use | Model the delivery of an equivalent agreed compiler experiment under stated workload, site, equipment and supplier settings |
| allowed_use | Attribution of recorded research resources and comparably scoped research studies with disclosed limitations |
| excluded_use | General computer-science R&D proxy, running or distributing production software, full facility or end-user inventory, inferred energy savings from benchmark speedup |
| required_metadata | Agreement, named recipient, accepted version, question, prototype and comparator, workload, platform, output criteria and repeat treatment, service periods, sites, resource attribution |
| required_quality_disclosure | Limits of experiment and meter coverage, comparator and portability limits, errors and reruns, supplier overlap, unresolved quantities and allocation |
| update_trigger | Changed recipient acceptance scope, research question, prototype or comparator, declared workload or platform, allocation, measured coverage or resource supplier |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 404–405, 410 and 417, subclasses 81113, 81115, 81400 and 83141. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | Computer and information sciences scope and adjacent mathematical R&D, own-account originals and application development |
| clacc-2018 | literature | Joel E. Denny, Seyong Lee and Jeffrey S. Vetter, Clacc: Translating OpenACC to OpenMP in Clang, LLVM-HPC 2018, pp. 18–29. § III and Figs. 4–6, PDF pp. 10–12; § VI, PDF p. 12. https://www.osti.gov/servlets/purl/1489555#page=10 | Original research prototype, controlled comparative observations, reported compilation failures, contributors and DOE/ECP support |
| ecp-st-car-2019 | official_guidance | ECP, Software Technology Capability Assessment Report, ECP-RPT-ST-0001-2019–Public, § 4.2.11, WBS 2.3.2.09, printed pp. 90–91 (PDF pp. 103–104), Recent Progress. https://www.exascaleproject.org/wp-content/uploads/2019/02/ECP-ST-CAR.pdf#page=103 | Receiving ECP program and reported prototype, benchmark investigation and upstream contributions |
| llvm-clacc-rfc-2017 | literature | Joel E. Denny, Clang developers mailing list, 5 December 2017, Design Alternatives and Conclusions. https://lists.llvm.org/pipermail/cfe-dev/2017-December/056222.html | Traceable transfer of early research design alternatives to Clang developers for review |
| clacc-2024 | literature | Joel E. Denny et al., Clacc: OpenACC for C/C++ in Clang, IJHPCA 38(5), pp. 427–446, first online 14 June 2024, abstract. https://doi.org/10.1177/10943420241261976 | Later reported Frontier and Polaris benchmark coverage and compilation modes |
| oecd-frascati-2015 | handbook | OECD, Frascati Manual 2015, ch. 2, §§ 2.5–2.8 and 2.68–2.74. https://doi.org/10.1787/9789264239012-en | Novel, uncertain, systematic and reproducible research and distinctions from routine software work |
| eu-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2, 4.4.2, 4.5 and 4.6. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=consolidation%3A2021H2279%2F20211230_0000010 | System boundary, electricity sourcing, allocation and foreground data quality |
