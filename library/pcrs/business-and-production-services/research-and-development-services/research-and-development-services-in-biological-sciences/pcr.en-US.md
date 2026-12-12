---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-biological-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Comparative morphology research on archived wildcat specimens

## 1. Scope and Applicability

This PCR covers commissioned zoological research that tests a new question about the agreement between morphology-based classifications of archived wildcat and domestic-cat comparison specimens and independently produced, pre-existing classification data for the same individuals. The research involves direct, non-destructive assessment of archived specimens. It may also use archived photographs, and when specified in the agreed scope, digitize preserved skull geometry. The study must specify a new question, a planned comparison, uncertainty and a transferable evidence package for a named recipient. A null or inconclusive result can satisfy delivery when the evidence and limitations meet the terms (oecd-frascati-2015).

Scottish Natural Heritage (SNH) contracted Oxford's Wildlife Conservation Research Unit (WildCRU) to investigate this relationship. Commissioned Report 356 documents specimen and photograph assessment, the use of a contact 3D digitizer, and computed comparisons against available classifications, including pre-existing classifications supplied by Carlos Driscoll. NatureScot's conservation review lists the research separately from the camera-trap survey work. The historical commission covered a wider set of material. Its report establishes performed research and the commissioned relationship. The modelled case requires its own archival cohort, handoff acceptance and foreground records (snh-wildcat-356; naturescot-wildcat-review-2019).

The zoological research question supports a narrower CPC 3.0 mapping. Scope excludes field ecological surveys and habitat or population monitoring, routine species identification or conformity work, live-animal or new specimen collection, preparation of new specimens, molecular work, industrial biotechnology, and licensing or own-account originals. Genetic classification labels can enter only as pre-existing comparator data (unsd-cpc3-2025; naturescot-wildcat-review-2019).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-biological-sciences |
| classification_refs | CPC 3.0 81111; narrower |
| covered_products | Commissioned comparison of physical morphology of archived wildcat and comparison specimens with independently produced pre-existing classification data |
| excluded_products | Field ecological survey; routine identification; live or new specimen collection; preparation of new specimens; molecular work; industrial biotechnology; R&D originals and licensing |
| representative_product | One accepted comparative research package for archived wildcat specimens |
| production_route | Agreed study and archive access; physical assessment with catalogued photographs or contact digitization where applicable; matched comparison; analysis, review and acceptance |
| market_state | Complete versioned research package accepted by the commissioner or named recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Investigate agreement between morphology and existing independent classifications for one agreed archival wildcat and comparison cohort |
| How much | One complete accepted comparative research package |
| How well | Traceable accession and comparator linkage, scored observations and measurements as scoped, counts and reasons for exclusions, comparative results with uncertainty and limitations, and documented recipient acceptance |
| How long or cycle | One commissioned study from the first attributable archival work through first accepted handoff, including invalid attempts and repeats before acceptance |
| reference_flow_link | research_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted comparative research package for archived wildcat specimens |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commission and recipient; research question; archive, accession cohort and specimen forms; inclusion and exclusion rules; assessment routes and repeat scope; comparator provenance, classification basis, version and overlap with the same individuals; method and data versions; uncertainty and limits; period, sites and supplier interfaces; acceptance criteria and record; attribution and upstream boundary |

Record the qualifiers with the foreground dataset. Count the report, indexed evidence and documented acceptance as one package. Specimen pieces, scored photographs, files, repeats and project fees do not establish the reference count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | research_package | Number of items | Item(s) | Use cp_acceptance to count one accepted package. Interim versions and pre-acceptance revisions share that package. |
| reference_basis | all inventory rows | Declared service package count | Item(s) | Aggregate per reference flow. Retain each exchange numerator in its declared unit. |
| electricity_conversion | electricity rows | Energy | MJ | Retain the billed or measured kWh. Convert once at the same electricity interface using 1 kWh = 3.6 MJ. |
| specimen_linkage | comparison cohort | Number of distinct individuals | Item(s) | Use one individual key across observations and the comparator index. Document repeated observations, multiple parts, missing modalities, and analysis exclusions separately from distinct individuals. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed question and named recipient, with preserved specimens already held by an identified archive and an existing independent comparator source for the agreed cohort |
| starting_condition_role | Foreground commissioned research using existing archival holdings and data |
| product_classification_scope | Original comparative zoology within CPC 3.0 81111 |
| recursive_input_rule | Use a bounded provider inventory for externally delivered archive access, digitization or data access. Expanded provider inventories replace the corresponding purchased-service inventory and any overlapping rows. |
| upstream_dataset_requirement | Match the electricity interface, actual archive and equipment services, computing location, and any attributable transport, materials or waste treatment evidenced for the case. Document provenance separately from the modelled inputs. |
| disclosure | Record the prior holdings and data cutoff, archive and provider boundaries, actual work routes, matched and excluded individuals, allocation, and gaps in supplier and acceptance evidence. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| archive_entry | archived specimens and photographs | Include project-driven catalogue work, retrieval, handling, condition checks, any evidenced transport, and return to archive custody. Use existing skins, skulls and archived photographs within the agreed cohort. Historical collection and preparation precede the declared starting condition for existing holdings. Reconcile the project's physical custody and any attributable stock change or waste treatment separately. | snh-wildcat-356; eu-pef-2021 |
| assess_and_match | morphology and comparison | Include actual direct scoring, documented archived-image review, any scoped contact digitization, data matching, analysis, quality review and first accepted handoff. Include assessed material later judged unusable, reruns and revisions that support delivery. Record separate material supplies, carrier-specific shipments or waste exchanges only when evidenced by the project. Archived image review alone supplies no evidence of new capture or optical instrument operation. | snh-wildcat-356; eu-pef-2021 |
| comparator_boundary | external classification data | Link pre-existing classification data by accession or a verified crosswalk, with provenance and supplied version. Include attributable archive retrieval, permitted data export, delivery, transfer, working storage and analysis. The comparator is a data input. Prior independent research that generated the existing classifications lies outside this service starting condition. Document any new supplier-side preparation and its boundary. Genetic sample generation or analysis, field surveys and downstream management lie outside this PCR. | snh-wildcat-356; naturescot-wildcat-review-2019; eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| archive | Archive access and specimen custody | required | Commissioned retrieval, condition checks and reconciliation of the study cohort and independent comparator data | foreground research | per reference flow |
| assessment | Physical morphology assessment | required | Direct assessment of preserved material; archived photo review and contact digitization documented when used | foreground research | per reference flow |
| delivery | Matched comparison, review and handoff | required | Cohort join, comparison, quality review and accepted delivery | foreground research | per reference flow |

### Process: Archive access and specimen custody (`archive`)

#### Inputs

##### Product flows

###### Archive alternating-current electricity (`archive_power`)

Attribute the electricity of documented catalogue, retrieval and return sessions at the actual facility. If provided with archive access, reconcile the provider's included electricity.

- Selected flow: Archive alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attribute measured archive intervals under cp_archive_energy and reconcile them against the parent meter.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_archive_energy`
- Sources: snh-wildcat-356; eu-pef-2021

###### Archived wildcat comparator classification data release (`comparator_release`)

Record the project-received release under its provider and version. This information exchange describes delivered access and does not substitute for activity data or a supplier inventory.

- Selected flow: Archived wildcat comparator classification data release
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count each distinct release supplied for the agreed cohort once using cp_comparator. Link subsets and repeated exports to the parent release.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_comparator`
- Sources: snh-wildcat-356

### Process: Physical morphology assessment (`assessment`)

#### Inputs

##### Product flows

###### Assessment-site alternating-current electricity (`assessment_power`)

Record actual scoring workstation sessions and electricity attributable to documented digitizer operation and repeats. Distinguish equipment operating electricity from shared room supply.

- Selected flow: Assessment-site alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply cp_assessment_energy to non-overlapping supply intervals or a justified share of a measured common interval.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assessment_energy`
- Sources: snh-wildcat-356; eu-pef-2021

###### Contact digitizer capital use (`digitizer_use`)

Include equipment use for actual contact-based measurement of preserved skulls when that route is commissioned. Match the use-hour inventory to verified equipment and keep operating electricity traceable.

- Selected flow: Contact digitizer capital use
- Flow property / unit: Time / h
- Amount rule: Sum attributable digitizer hours from cp_digitizer, including attributable setup, checks and repeats. Link a compatible equipment-use inventory if available.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digitizer`
- Sources: snh-wildcat-356; eu-pef-2021

### Process: Matched comparison, review and handoff (`delivery`)

#### Inputs

##### Product flows

###### Analysis and delivery alternating-current electricity (`analysis_power`)

Attribute actual reconciliation, comparison, review and delivery computation, including attributable working storage. Identify any processor or storage load already included in a provider inventory.

- Selected flow: Analysis and delivery alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_delivery_energy to reconcile electricity for attributable workloads, review and transfer to the recorded site or provider interface.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery_energy`
- Sources: snh-wildcat-356; eu-pef-2021

#### Outputs

##### Product flows

###### Accepted comparative research package for archived wildcat specimens (`research_package`)

The commissioner receives a versioned report and evidence index covering the agreed cohort, methods, comparison and limitations. Set the reference amount after cp_acceptance verifies the agreed scope and acceptance.

- Selected flow: Accepted comparative research package for archived wildcat specimens
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: snh-wildcat-356; oecd-frascati-2015

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assignment | archive, digitization and analysis | Subdivide by case and measured sessions before allocating. Assign exclusive retrieval, scoring, digitizing and analysis work directly. For a shared meter interval use measured equipment time for comparable loads, or observed power-weighted time for different loads. For a shared room support load use documented occupied space and time when representative. Reconcile project shares and unassigned loads with the metered total. | eu-pef-2021; snh-wildcat-356 |
| shared_comparator | archive export, computation and working storage | Assign dedicated comparator preparation directly. For shared exports or computing runs use logged job time or measured workload at matching resource use. For shared storage use observed occupied data volume multiplied by duration where that drives the represented resource. Use only drivers matched to the corresponding provider interval and disclose uncovered operations. File count, download count, classification outcome, project fee and publications do not allocate these burdens. | eu-pef-2021; snh-wildcat-356 |
| one_package | equipment service, outputs and distinct commissions | Reconcile the capital-use and operating electricity boundaries to avoid duplicate electricity. Keep indexed tables, report revisions and the research report within one accepted package. Assign separately commissioned services to their own scope. Where material joint work cannot be divided or attributed causally, disclose the remaining joint inventory as incomplete for this standalone unit. | eu-pef-2021; oecd-frascati-2015 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_archive | archive | specimen custody evidence | custody_record | collection and accession; individual crosswalk; part; condition; route; request and issue dates; receipt, movement and return; unmatched material; transport mode and distance if applicable; any attributable material and waste quantity and treatment destination | Verify archive issue and return entries and reconcile parts and observations to individuals. Verify movement and material records against manifests or receiving records. Close unresolved custody exceptions or disclose them with the affected boundary. | Item(s) | Each specimen issue and return | From project retrieval to documented return | Actual archive, assessment site and movement interfaces | per reference flow | Archive ledger and case crosswalk |
| cp_comparator | archive | comparator release and data handling evidence | delivery_record | provider; source and version; release date; coverage and authorized extract; identifier match and join outcome; export job time; transfer volume; storage occupancy and duration; provider services and timestamps | Verify that labels predate the study and are independent of its morphology scores. Record receipt and join to the same accession cohort. Reconcile provider and local workloads and document mismatches. | Item(s) | Each release or scoped export | Acquisition through accepted handoff | Actual archive, provider and recipient processing interfaces | per reference flow | Provenance and version receipt, crosswalk audit and actual workload logs |
| cp_scoring | assessment | specimen and image observations | observation_record | individual and part IDs; observation source; scoring criteria and version; scorer and session; original and repeat observations; inapplicable, missing or indeterminate traits; inclusion and exclusion reasons | Link each observation to a physical specimen or archived image and the individual. Preserve original observations, repeat evaluations and any disagreement. | Item(s) | Each assessment and repeat | Assessment through accepted handoff | Actual assessment site | per reference flow | Original observations, specimen index, image metadata and repeat review records |
| cp_digitizer | assessment | contact digitizer use | session_record | instrument and site; accession key; available modality; session date and attributable hours; operator checks; failed and repeated sessions; provider scope; equipment inventory boundary | Reconcile calibrated instrument session logs and usage duration against the assessed specimens and identify equipment use and electricity already supplied. | h | Each documented use | Entire documented assessment including repeats | Actual assessment or supplier facility | per reference flow | Session register, checks, equipment coverage and provider boundary |
| cp_archive_energy | archive | metered electricity | meter_record | site; supply and meter IDs; interval; kWh; equipment and activity IDs; duration and load; shared driver and coverage; provider overlap | Read site submeter or plug meter and reconcile stage assignments with the parent meter and actual logs. Disclose estimated or missing coverage explicitly. | kWh | Each recorded interval or campaign session | Project-attributable work through approval and custody return where required | Actual archive and provider sites | per reference flow | Readings, timestamps, calibration and meter balance |
| cp_assessment_energy | assessment | metered electricity | meter_record | site; supply and meter IDs; interval; kWh; equipment and activity IDs; duration and load; shared driver and coverage; provider overlap | Read site submeter or plug meter and reconcile stage assignments with the parent meter and actual logs. Disclose estimated or missing coverage explicitly. | kWh | Each recorded interval or campaign session | Project-attributable work through approval and custody return where required | Actual assessment and provider sites | per reference flow | Readings, timestamps, calibration and meter balance |
| cp_delivery_energy | delivery | metered electricity | meter_record | site; supply and meter IDs; interval; kWh; equipment and activity IDs; duration and load; shared driver and coverage; provider overlap | Read site submeter or plug meter and reconcile stage assignments with the parent meter and actual logs. Disclose estimated or missing coverage explicitly. | kWh | Each recorded interval or campaign session | Project-attributable work through approval and custody return where required | Actual analysis, review, handoff and provider sites | per reference flow | Readings, timestamps, calibration and meter balance |
| cp_acceptance | delivery | reference output | acceptance_record | commission; recipient; novelty and scope; cohort and exclusions; scored and compared subsets; report and evidence versions; agreement and uncertainty; recipient sign-off and date | Verify the reported cohort and evidence index against the agreed package and record first acceptance or equivalent documented recipient acknowledgement. | Item(s) | At first acceptance | Through first accepted handoff | Commissioner or authorized recipient and actual project site | per reference flow | Versioned dossier and recipient acknowledgement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cohort_reconciliation | assessment and comparator matching | Report assessed and independently classified individual sets, their verified intersection and each excluded or unmatched group. Use the documented matched subset as the denominator of agreement statistics. Preserve work on exclusions and repeats in the inventory totals. | cp_archive; cp_scoring; cp_digitizer; cp_comparator; cp_acceptance | Cohort accounting and auditable analysis denominator | snh-wildcat-356 |
| attribute_and_convert | archive_power; assessment_power; analysis_power | Sum directly attributable kWh plus the documented causal shares of separately measured shared intervals. Multiply by 3.6 once to obtain MJ. Assign each meter interval or supplier quantity to one set of rows only. | cp_archive_energy; cp_assessment_energy; cp_delivery_energy; cp_comparator; cp_digitizer | MJ per reference flow | eu-pef-2021 |
| normalize_inventory | all inventory rows | Sum each distinct exchange after cohort, custody, provider and allocation reconciliation and report per reference flow for the single accepted package. Keep unverified quantities as gaps. | cp_archive; cp_comparator; cp_digitizer; cp_archive_energy; cp_assessment_energy; cp_delivery_energy; cp_acceptance | per reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| matched_cohort | research evidence | Preserve population and selection limits, accession-to-individual mapping, link reliability, source version, missing and damaged specimens, each modality and exclusion, and uncertainty. Treat ambiguous matches separately and report how the exclusions affect comparability. | cp_archive; cp_scoring; cp_comparator; accepted report and indexed observations |
| measured_coverage | foreground and supplier scope | Declare meter coverage, calibration, attributable resource drivers, reconciled residuals, estimated quantities, treatment and supplier boundaries, identity gaps and unresolved visible exchanges. Distinguish recorded zero, verified absence and missing evidence. | cp_archive_energy; cp_assessment_energy; cp_delivery_energy; cp_digitizer; cp_comparator; custody and provider records |
| comparable_scope | dataset reuse | Compare only equivalent research questions, specimen sets and forms, assessment modalities, independently sourced comparable classifications, documented coverage and uncertainty, and comparable supplier and acceptance boundaries. | Agreed scope, cp_acceptance and comparison ledger |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_delivery | research_package | Verify one original, commissioned comparative zoology study, the agreed archival cohort and exactly one fully indexed and accepted report package. Check actual recipient acknowledgement. Public availability, individual files and single specimen observations are insufficient acceptance evidence. | snh-wildcat-356; oecd-frascati-2015 |
| check_lineage | specimen and comparator | Check accession and individual crosswalks, specimen issue and return, source independence and timestamps, version receipts, matched and missing records, exclusion reasons and evidence index. Verify that agreement compares the same individuals and disclose the effects of coverage gaps and sampling limits. | snh-wildcat-356 |
| check_resource_coverage | inventory and upstream | Check the per-reference-flow basis, compatible flow identities, meter-unit conversion, peer workload allocation and mutually exclusive supplier and site scopes. Keep applicable unknown exchanges, quantities, allocation residuals and unsupported treatment routes visible as incomplete. | eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Inventory of the specified archival comparative research service, subject to matching boundaries and evidenced upstream interfaces |
| excluded_use | Field survey, routine identification, current population inference, generic zoology research proxy, or original comparator-production inventory |
| required_metadata | Commission, recipient, question, cohort and forms, archive and provider sites, comparator source and overlap, assessment scope, delivery version and acceptance, and attribution and custody boundary |
| required_quality_disclosure | Missing exchanges or identities, meter and supplier coverage, uncertain links, cohort exclusions, unresolved allocation and representativeness limits |
| update_trigger | Changes in cohort, archive, comparator version, assessment modality, allocation, supplier inventory or accepted scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 404, entries 81111 and 81114. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | Zoology within biological research and distinction from environmental sciences and industrial biotechnology |
| snh-wildcat-356 | literature | Kilshaw, Drake, Macdonald and Kitchener, SNH Commissioned Report 356, summary and acknowledgments, §§ 1, 4, 4.1.1, 4.1.3, 4.2 and 6. The report's suggested citation is 2010 and its summary lists 2009. https://www.nature.scot/sites/default/files/2017-07/Publication%202010%20-%20SNH%20Commissioned%20Report%20356%20-%20The%20Scottish%20wildcat%20-%20A%20comparison%20of%20genetic%20and%20pelage%20characteristics.pdf | Named commission and performed assessment, archive assistance, photograph review, contact digitization, existing comparator receipt, statistical comparison and reported limits. No resource quantities or project acceptance used. |
| naturescot-wildcat-review-2019 | official_guidance | NatureScot, Wildcat in Scotland: Review of Conservation Status and Activities, p. 26, objectives 1–2 of the Species Action Framework work. https://www.nature.scot/sites/default/files/2019-02/Wildcat%20in%20Scotland%20-%20Review%20of%20conservation%20status%20and%20activities_1.pdf#page=26 | Commissioner's confirmation of WildCRU's morphology comparison work and distinction from the field survey as a separate objective |
| oecd-frascati-2015 | handbook | OECD, Frascati Manual 2015, chapter 2, §§ 2.5–2.8. https://doi.org/10.1787/9789264239012-en | Original, uncertain, systematic and transferable R&D criteria |
| eu-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2, 4.4–4.6. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | System boundary, actual electricity supply, primary data, subdivision and causal allocation |
