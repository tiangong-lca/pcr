---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-agricultural-fisheries-and-forestry-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Comparative field research on native woodland stand restoration

## 1. Scope and Applicability

Apply this PCR to an authorized field study that tests an unresolved question about the recovery of an existing or former managed woodland stand toward native woodland. The research provider defines the site and observation period, compares a specified restoration intervention with a documented comparator and delivers one versioned evidence package to the commissioning or programme authority. The comparator can be another intervention or the stand's observed regeneration without the tested intervention. The plan identifies the variables used to judge recovery and the site conditions limiting the comparison. The service delivers the investigation and findings, including negative or inconclusive findings if the recipient accepts their documented coverage and limitations.

Forest Research conducted a comparative trial of restoring long-neglected hazel coppice in Hampshire and reported it in Forestry Commission Information Note 56. The study was developed in consultation with the county council officer responsible for coppice restoration. Hampshire County Council partly funded the establishment of the experimental site. Forest Research compared distinct management conditions and made repeat observations of stand recovery. The case distinguished trial units from work in the surrounding non-experimental stand, some of which took place during the same operation. An unfenced comparison ended early. The county council officer assessed final yield for the single block that could be covered. The Forestry Commission issued the final report, which gives case methods and findings alongside general advice. Use only the original study within the report as delivery evidence. The public record identifies the producer, issuer and partial sponsor and leaves formal study acceptance and actual resource use open. See `forestry-commission-coppice-trial-2004` and `forest-research-coppice-programme`.

A separate lowland conifer plantation study reported by Willoughby and colleagues shows why observation window and comparator matter. The early difference in establishment at one site largely disappeared after 12 years, while both routes had poor outcomes at the other site. The producer's public summary and staff bibliography establish the study findings and journal citation. Treat the two sites as evidence about that study and retain the scope and limitations of each result. See `forest-research-paws-trials-2020` and `forest-research-stokes-bibliography`.

CPC 3.0 subclass 81152 covers agricultural, fisheries and forestry science R&D, including forest diversity, ecosystems and forest management. This PCR covers only the field comparison of interventions for native woodland stand recovery. Separate routine forestry and logging operations and support, standalone inventories, compliance monitoring, consulting and implementation of management advice. General ecology or environmental research without the applied forestry restoration question, agricultural biotechnology, fisheries R&D, onward timber production or sales, separately supplied publications and independently marketed R&D originals fall outside this service. A natural-regeneration comparator within the research design still requires its attributable observation work. Forestry Commission Research Information Note 275 describes a distinct observational survey of existing regeneration projects. A survey of that kind, without a study-defined intervention and comparator, falls outside this PCR. See `unsd-cpc3-forestry-research-2025`, `oecd-frascati-2015` and `forestry-commission-regeneration-survey-1995`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-agricultural-fisheries-and-forestry-sciences |
| classification_refs | CPC 3.0 81152 (narrower scope) |
| covered_products | Original field research comparing a native woodland stand restoration intervention with a defined comparator, delivered to the named commissioning or programme authority |
| excluded_products | Routine forest operations or surveys, standalone consultancy and general ecological research, downstream restoration implementation, forest products and separately supplied R&D originals |
| representative_product | Comparative native woodland stand restoration research service |
| production_route | Authorize and design the site-bounded comparison → document trial-specific work → observe outcomes by comparator and period → review and deliver the evidence → reconcile resource disposition |
| market_state | One accepted study evidence package under an identified research authorization |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Investigate one agreed native woodland stand recovery question by field comparison and deliver the methods, evidence, comparative findings and limitations |
| How much | 1 accepted study evidence package |
| How well | Meet the agreed criteria for comparator and observation coverage, evidence provenance, and reporting of deviations and uncertainty. Include the analysis and versioned evidence or controlled evidence references. |
| How long or cycle | From the authorized study design through recipient acceptance, including reconciliation of research-attributable return and waste handling. Declare the field observation window and earlier stand history separately. |
| reference_flow_link | restoration_study |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Comparative native woodland stand restoration research service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Provider and recipient roles and study authorization; applied research question and approved comparator; bounded site set and prior stand condition; trial and observation windows; observation metrics with usable coverage and deviations; research-only and shared forestry activity boundaries; evidence package version and recipient acceptance reference; supplier coverage and research equipment disposition |

Declare the qualifiers in study dataset metadata, process notes or the reference-flow description. Missing qualifiers leave the reference-flow definition incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_study | Reference output | Number of items | Item(s) | Count one study when its agreed evidence package is accepted under cp_acceptance. Sites, trial units, revisits, interim results, annexes and corrected versions remain components of that study. Record an unfinished or unaccepted package without declaring a complete one-study result. |
| preserve_study_basis | All inventory rows | Number of items | Item(s) | Use each exchange's physical unit in the numerator per declared reference flow. Site area, number of plots or stems, and observation duration describe the experiment and give no default inventory quantity. |
| electricity_unit | Electricity inputs | Energy | MJ | Convert reconciled meter quantities with 1 kWh = 3.6 MJ at the same supply interface. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Research authorization specifies known site history and ordinary management, the new question, comparator, timing, evidence requirements and the accountable provider and recipient |
| starting_condition_role | Establishes prior stand and records, committed ordinary work and the start of research attribution |
| product_classification_scope | Narrower field-based investigation of native woodland stand restoration within CPC 3.0 81152 |
| recursive_input_rule | Link independently purchased in-scope research work at its audited interface or expand its attributable physical exchanges once. Treat existing records as reused evidence and account for new access or analysis work if attributable. |
| upstream_dataset_requirement | Match actual supplies, equipment, land-use or direct-release evidence where material, travel and waste treatment to technology, location, time and supplier boundaries |
| disclosure | Authorized sites and time window, project-specific work, overlapping baseline management, shared burdens, land and biological observations, incomplete comparisons, resources and disposition |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| include_field_study | Work that produces the original comparison | Include research design and baseline documentation, trial-specific preparation and field work, repeat observations, data checking, interpretation, delivery and attributable equipment closeout. Include resources already used by failed, repeated or stopped trial work. | forestry-commission-coppice-trial-2004; forest-research-paws-trials-2020; eu-pef-2021 |
| distinguish_stand_operations | Historical stand and mixed field tasks | Document which stand work was authorized and would have occurred independently. Exclude its independently evidenced share and separately account for incremental work or resources caused by the study. Assign no research share on the basis of stand area or presence inside a study site alone. | forestry-commission-coppice-trial-2004; eu-pef-2021 |
| distinguish_observation | In-situ regeneration, growth and other monitored state | Record these as scientific observations. Assess actual material land occupation or transformation, extractions or releases caused by the study only when supported by activity and boundary evidence. Neither stem counts nor measured recovery establish an inventory flow, carbon credit or avoided restoration burden. | forestry-commission-coppice-trial-2004; forest-research-paws-trials-2020; eu-pef-2021 |
| bound_delivered_work | Later site management and outputs | Distinguish the accepted study from later management, commercial conversion or harvest, and reprinting. Reconcile the actual disposition of materials from the trial. Any independently transferred product requires a documented handling decision before the one-study profile can be declared. | unsd-cpc3-forestry-research-2025; forestry-commission-coppice-trial-2004; eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| study_design | Research authorization, design and baseline | required | Every covered study | Research question, comparator, coverage and baseline responsibility | per declared reference flow |
| trial_fieldwork | Attributable trial fieldwork | required | Account for direct or subcontracted on-site work required by the comparison | Research-only work, trial equipment use and documented incremental field supplies | per declared reference flow |
| field_followup | Comparative field observations | required | Account for observed and attempted visits during the declared comparison window | Observation coverage, follow-up travel and comparability evidence | per declared reference flow |
| study_delivery | Comparative analysis and original study delivery | required | Every covered study | Quality checks, interpretation, final package and acceptance | per declared reference flow |
| trial_closeout | Equipment and material disposition | required | Reconcile the fate of assigned equipment and actual materials | Return, retention, handoff or treatment | per declared reference flow |

The cards below apply only where the actual resource and interface are evidenced. Check other in-scope equipment, trial materials, energy, field journeys, provider services and physical releases or wastes. Give each actual material exchange its own row and evidence. Use a linked service or equipment inventory or its disaggregated physical exchanges once. Do not infer amounts from plot counts, material presence, staff hours alone or experimental observations. Screen actual direct fuel use and releases where they are outside a covering supplier model and material to the study.

### Process: Research authorization, design and baseline (`study_design`)

#### Inputs

##### Product flows

###### Study planning and baseline-record electricity (`planning_electricity`)

Record electricity attributable to design work and baseline-record review where the project actually uses grid power.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Metered or physically assigned electricity in MJ per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_design_energy`
- Sources: `eu-pef-2021`

### Process: Attributable trial fieldwork (`trial_fieldwork`)

#### Inputs

##### Product flows

###### Research-attributable chainsaw use (`trial_chainsaw`)

Account for the attributable share of the physical equipment when a chainsaw was used for the authorized comparison and its supply is outside any linked fieldwork inventory. Segregate ordinary stand work. Record actual running inputs separately when uncovered by the chosen model.

- Selected flow: Chainsaw
- Flow property / unit: Number of items / Item(s)
- Amount rule: Documented study share of the asset's comparable lifetime usage in chainsaw equivalents per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trial_equipment`
- Sources: `forestry-commission-coppice-trial-2004`; `eu-pef-2021`

###### Separately supplied steel fencing mesh (`trial_steel_mesh`)

Record this input only when actual separately supplied mesh is identified as steel and is attributable to the study. For a retained or reused portion establish its comparable service life and overlap with existing forestry infrastructure.

- Selected flow: Steel wire fencing mesh
- Flow property / unit: Mass / kg
- Amount rule: Attributed net kg of actual mesh per declared reference flow, using documented equipment service sharing if reused.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trial_mesh`
- Sources: `eu-pef-2021`

### Process: Comparative field observations (`field_followup`)

#### Inputs

##### Product flows

###### Passenger-car travel for field observations (`followup_car`)

Use this row when actual research visits or attempts use a passenger car. Record other evidenced transport individually and reconcile trial, repeat and shared legs to the actual journeys. The car inventory must cover the corresponding vehicle-kilometres at the chosen interface.

- Selected flow: Passenger car transport
- Flow property / unit: Length / km
- Amount rule: Direct and physically allocated vehicle-km per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field_journeys`
- Sources: `eu-pef-2021`

### Process: Comparative analysis and original study delivery (`study_delivery`)

#### Inputs

##### Product flows

###### Interpretation and delivery electricity (`analysis_electricity`)

Account for attributable grid electricity in checking observations, analyzing comparisons and preparing the delivered package. Record already linked hosting or data services once.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Metered or physically assigned electricity in MJ per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_energy`
- Sources: `eu-pef-2021`

#### Outputs

##### Product flows

###### Accepted comparative woodland restoration study (`restoration_study`)

Record one supported service exchange on documented acceptance of the original evidence package. A scientific result can be limited or inconclusive.

- Selected flow: Comparative native woodland stand restoration research service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `forestry-commission-coppice-trial-2004`; `oecd-frascati-2015`

### Process: Equipment and material disposition (`trial_closeout`)

#### Outputs

##### Waste flows

###### Steel fencing mesh discarded at closeout (`discarded_steel_mesh`)

Record documented discarded steel mesh at the actual waste transfer point. Track retained or transferred reusable mesh and supplier coverage separately.

- Selected flow: Waste steel fencing mesh
- Flow property / unit: Mass / kg
- Amount rule: Attributed net kg transferred to the recorded waste route per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mesh_fate`
- Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_incremental_work | Fieldwork shared with routine operations | First subdivide the research and ordinary tasks using approved scope, work logs and separately identifiable exchange amounts. Inseparable work requires a causal physical driver such as measured task-specific asset time if it explains demand. Reconcile all assigned and unassigned quantities to the parent record and test a plausible alternate share where material. | forestry-commission-coppice-trial-2004; eu-pef-2021 |
| assign_reusable_assets | Equipment and shared or reused trial materials | Use measured attributable service time divided by substantiated total service life in the same metric. Use comparable operating hours for portable machinery and comparable committed deployment time for reusable mesh when those drivers reflect use. Reconcile the asset, supplier inventory and any separately supplied fuel or components. Disclose unknown shares and material sensitivity. | eu-pef-2021 |
| assign_shared_journeys_and_power | Shared vehicle legs and electricity | Assign actual dedicated trips and submetered energy directly. For remaining shared activity use a documented causal split based on measured work or load and reconcile it to route km or metered kWh. Money spent or received alone does not measure a physical resource or its share. Use linked background coverage once. | eu-pef-2021 |
| reconcile_trial_outputs | Research records and trial materials | Keep authorized interim components, datasets and final interpretation within one evidence package. Distinguish measured yield from an evidenced biomass transfer. If the trial yields a separate product, first subdivide identifiable activities. An inseparable material joint output requires a documented allocation and review of the one-study profile. Reconcile retained materials and actual waste routing without assuming sale, substitution or recycling credits. | forestry-commission-coppice-trial-2004; eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_energy | study_design | planning_electricity | Energy or activity ledger | Study and meter tags, kWh, supply interface, work interval, shared equipment time and load, overlaps | Match planning records to submeter data or reconcile measured demand to the same supply point. | kWh | Each attributable metered interval or work record | Authorization and design | Design work supply | per declared reference flow | Meter and allocation reconciliation |
| cp_trial_equipment | trial_fieldwork | trial_chainsaw | Equipment usage ledger | Equipment class, task tag, actual research and ordinary operating hours, evidenced comparable lifetime hours, supplier scope | Match work logs to asset use and identify the portions already covered by the linked contractor inventory. Flag missing lifetime and inseparable shares. | h and Item(s) | Each use interval | Authorized trial work including repeats | In-scope field locations | per declared reference flow | Reconciled work records and asset service assumptions |
| cp_trial_mesh | trial_fieldwork | trial_steel_mesh | Supply and deployment ledger | Material specification, net kg, use phase, dedicated and shared deployment, reuse, owned versus purchased scope | Link verified steel mesh to purchase or issue, actual use, attributable period and disposition. | kg and days | Each issue, relocation or handoff | Study-specific deployment | In-scope field locations and relevant supplier | per declared reference flow | Specification, weights and life evidence when shared |
| cp_field_journeys | field_followup | followup_car | Journey ledger | De-identified leg tag, date, actual vehicle km and class, purpose, overlaps and documented shared driver | Reconcile trip and task logs. Distinguish actual legs from scheduled or cancelled trips and identify supplier coverage. | km | Each actual vehicle leg | Trial and field observation periods | Aggregate route and study region | per declared reference flow | Distance evidence and whole-journey reconciliation |
| cp_comparison_records | field_followup | recovery_evidence | Observation and deviation log | Coded site, comparator and window, baseline status, observed metric, coverage status, variants, confounders and deviation reason | Compare approved plan and actual observations by condition and period. Preserve verified zero, missing, excluded and discontinued records as distinct statuses. | Recorded metric units and dates | Each planned observation window and approved change | Baseline through the last included visit | Declared study and comparison sites | Preserve condition and period traceability across the accepted study | Versioned observation index and comparable denominators |
| cp_analysis_energy | study_delivery | analysis_electricity | Energy or activity ledger | Study and meter tags, kWh, actual power and duration if allocated, supply and hosting interfaces, overlap | Cross-check attributed electricity and linked supplier coverage against the analysis and delivery records. | kWh | Each attributable interval or work record | Data checks through final handoff | Analysis and delivery work supply | per declared reference flow | Meter evidence, workload share and coverage reconciliation |
| cp_acceptance | study_delivery | restoration_study | Authorization and acceptance record | Provider and authorized recipient roles, study tag, approved question and coverage, evidence and findings version, deviations, delivery and acceptance dates and decision | Match the original authorized comparison and approved scope changes to the final package and a recorded recipient acceptance or equivalent auditable programme approval. | Item(s) | Once per accepted study | Authorization through acceptance | Named authority and work package | per declared reference flow | Versioned handoff and recipient decision reference |
| cp_mesh_fate | trial_closeout | discarded_steel_mesh | Inventory disposition and waste handoff | Material identity, net kg, attributable share, disposition date and route, treatment interface, retained or reused components | Match records of actual waste transfer to net weights and equipment closeout. Maintain an explicit unresolved fate where records are incomplete. | kg | Each disposition or transfer | Issue through closeout | Study, storage and treatment interfaces | per declared reference flow | Issue, return and waste receipt reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| total_accepted_study_inventory | Separate physical exchanges | Sum either direct or allocated contributions per exchange over the attributed scope. Use totals per declared reference flow after one study is accepted. Include performed repeat or stopped work within the accepted study. | cp_acceptance and scoped inventory ledgers | Physical quantity per declared reference flow | forestry-commission-coppice-trial-2004; eu-pef-2021 |
| comparable_asset_share | trial_chainsaw; trial_steel_mesh | Divide evidenced attributable service hours or deployment days by the comparable lifetime amount in the same unit. Multiply this fraction by asset count or net kg and sum compatible records. Leave unknown service life unresolved. | cp_trial_equipment; cp_trial_mesh | Attributed Item(s) or kg per declared reference flow | eu-pef-2021 |
| travel_vehicle_km | followup_car | Multiply actual vehicle-km by the evidenced study share for each leg and sum the attributable legs. Reconcile shared and independent portions before normalization. | cp_field_journeys | Vehicle-km per declared reference flow | eu-pef-2021 |
| convert_attributed_electricity | planning_electricity; analysis_electricity | Multiply the verified kWh at each supply point by 3.6 to obtain MJ after reconciling direct and shared loads. | cp_design_energy; cp_analysis_energy | MJ per declared reference flow | eu-pef-2021 |
| compare_like_observations | recovery_evidence | Compare the agreed recovery metric using a consistent observation basis across eligible arms and windows. Keep actual denominators and limits visible, avoid pooling unlike windows or baselines, and retain measurements from stopped comparisons as partial coverage. | cp_comparison_records | Site- and period-bounded contrasts and coverage flags | forestry-commission-coppice-trial-2004; forest-research-paws-trials-2020 |
| reconcile_mesh_disposition | discarded_steel_mesh | Reconcile issued mesh with documented retained, returned, transferred and discarded net mass. Sum the attributed portions of documented waste transfers. Flag untraced mass and exclude overlaps in linked treatment. | cp_trial_mesh; cp_mesh_fate | Attributed discarded kg per declared reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| evidence_of_original_comparison | Study function and delivery | Verify the unresolved applied forestry question, plan and comparator, actual site observations, comparative interpretation and authorized acceptance. A public example can identify the study route and its limits. Foreground acceptance and inventory require their own evidence. | Work authorization, package index, aggregate records and confirmation of recipient acceptance |
| qualify_field_coverage | Observations, analysis and inference | State what was planned, reached, observed, stopped or missing by comparator and period. Check unequal starting conditions, varying regrowth observations and restricted coverage. Retain measured zero separately from missing data. Carry limitations and plausible alternate explanations to the final interpretation. | Coded study records, deviations and analysis review |
| verify_exchange_coverage | Material inventory and background links | Check exact scope, property and units, time and technology fit, dependencies, non-overlap and reconciliation of allocations to actual totals. Distinguish verified absence from gaps. Do not supply generic quantities from forest observations, payment records or the historical study design. | Scoped equipment, travel, energy, supply and disposition evidence |
| protect_study_records | Dataset metadata and evidence references | Publish aggregate site and period scope and de-identified reconciliation evidence. Use controlled references to substantiate full evidence internally. Keep person-level, private site and contractual details out of the public inventory. | Redacted evidence index and controlled verification record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_study_function | Eligibility | Confirm that the authorized and actually performed fieldwork compares an intervention for recovery of an existing or former managed woodland stand to a documented comparator, with an unresolved applied forestry question and original evidence. Separate routine management, surveys and advice. | unsd-cpc3-forestry-research-2025; oecd-frascati-2015; forestry-commission-coppice-trial-2004 |
| validate_one_delivery | Reference flow | Verify one authorized study, matching version and documented acceptance of the actual scope including gaps. Match the declared Item(s) unit. Reject plot, visit and report-fragment totals as reference counts. Distinguish delivery evidenced by publication from contractual or programme acceptance. | forestry-commission-coppice-trial-2004; oecd-frascati-2015 |
| validate_comparison_limits | Comparative findings | Check site, baseline, comparator, actual coverage and metric consistency. Require explicit limitations on interrupted or unmatched comparisons and flag extrapolations beyond the observed range. | forestry-commission-coppice-trial-2004; forest-research-paws-trials-2020 |
| validate_resource_boundaries | Inventory and allocation | Check ordinary forestry exclusion, shared allocations, study-attributable failed work, provider overlaps, actual quantity and property-unit pairs, and reconciled asset or material disposition. Flag quantities lacking evidence and unsupported credits or separate-product claims. | forestry-commission-coppice-trial-2004; eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Inventory of one accepted original comparative native woodland stand restoration study |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Scope-matched LCA of an original field research service. Compare results with matching study questions, evidence requirements, comparator and time coverage, prior stand context and modelling boundaries. |
| excluded_use | Generic forestry R&D factor, per-hectare restoration or forest products, proof of restoration success, carbon benefit, or operational management guidance |
| required_metadata | Study and recipient roles and references, declared sites at safe aggregate level, prior stand context, comparison and windows, delivery version and acceptance, actual physical and supplier boundaries, allocation and disposition |
| required_quality_disclosure | Unbalanced and interrupted observations, historical evidence and inference limits, unknown inventory amounts or identities, omitted ordinary operations with reasons, uncertain shared fractions and upstream coverage |
| update_trigger | Material change in research question, site set or comparators, windows or evidence criteria, resource routes, allocation or closeout |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-forestry-research-2025 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, printed pp. 407–408, subclass 81152. Adjacent subclasses 81114, 81151, 81400 and 86141–86142. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407 | Classification scope and separation from related research, originals and operating services. |
| forestry-commission-coppice-trial-2004 | literature | Ralph Harmer, Forest Research, Forestry Commission Information Note 56, March 2004, title page and case study pp. 6–10. See Methods, Assessments, Results and Acknowledgements. https://cdn.forestresearch.gov.uk/2004/01/fcin056.pdf#page=6 | Original delivered comparison, partial county sponsorship of study site establishment, comparison limits, experimental and ordinary work distinction, evidenced machinery use and study yield observations. No transferable service inventory quantities or direct evidence of recipient acceptance. |
| forest-research-coppice-programme | official_guidance | Forest Research, Coppice woodlands, sections Experimental work and Publications about coppice woodlands. https://www.forestresearch.gov.uk/research/lowland-native-woodlands/coppice-woodlands/ | Identifies native woodland experimental research and links its delivered FCIN56 report. |
| forest-research-paws-trials-2020 | literature | Willoughby, Stokes, Forster and Harmer, Scottish Forestry 74(3), pp. 20–28 (2020), as summarized in the producer's publication record posted 9 February 2022. https://www.forestresearch.gov.uk/publications/can-direct-seeding-be-used-to-enhance-the-restoration-of-native-species-to-conifer-plantations-on-ancient-woodland-sites/ | Independent original lowland stand comparison and its site and time limits. The public record supplies aggregate results, without full paper, award or resource quantities. |
| forest-research-stokes-bibliography | official_guidance | Forest Research, Victoria Stokes staff bibliography, journal citation for Willoughby et al. (2020), Scottish Forestry 74(3), pp. 20–28. https://www.forestresearch.gov.uk/staff/victoria-stokes/ | Confirms the article's publication year, distinct from the date of the online public summary. |
| forestry-commission-regeneration-survey-1995 | literature | Ralph Harmer and Gary Kerr, Forestry Commission Research Information Note 275, October 1995, first page, Summary and Introduction §§3–4. https://cdn.forestresearch.gov.uk/2022/02/rin275.pdf#page=1 | Separate observational restocking survey used to distinguish existing-stand observation from a study-defined comparative trial. |
| oecd-frascati-2015 | official_guidance | OECD Frascati Manual 2015, Chapter 2, §§2.5–2.8 and 2.13–2.20. https://doi.org/10.1787/9789264239012-en | R&D criteria for novel, uncertain and systematic work and transfer of evidence. |
| eu-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I §§4.4–4.6. https://environment.ec.europa.eu/publications/recommendation-use-environmental-footprint-methods_en | Physical inventory, data quality and subdivision or causal allocation of shared resource use. |
