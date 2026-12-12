---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-languages-and-literature
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in languages and literature

## 1. Scope and Applicability

This PCR covers externally commissioned or project-funded linguistic research that delivers one checked syntactic treebank version for comparing spoken grammar across periods. It starts with existing machine-readable speech transcripts. The performer designs comparable samples, aligns segmentation and grammatical conventions, and applies and checks syntactic analyses. The commission or award must specify the research purpose and intended external recipient or research community before the work starts. The final documented version must be delivered to that recipient or made available to that community under its authorized access terms.

For example, the Economic and Social Research Council funded the Survey of English Usage at University College London under R000239643 to construct the Diachronic Corpus of Present-Day Spoken English (DCPSE). The team selected comparable spoken material from the London–Lund Corpus (LLC) and the British Component of the International Corpus of English (ICE-GB). It harmonized transcription conventions and used automatic parsing, manual editing, and cross-checks by linguists. UCL announced DCPSE Release 1 on 6 July 2006 and supplied it on CD with ICECUP 3.1 and a manual for linguists and other educational and research users. The released design used 200 ICE-GB and 80 LLC texts because the LLC source texts were longer. The publisher records 885,436 words and 87,188 parse trees. A later study used the corpus to examine changes in the progressive construction. Linguist Geoffrey Leech also acknowledges receiving an advance copy for use in research on grammatical change. These counts describe the released material. The source descriptions establish the research and release route. See `ucl-dcpse-grant`, `ucl-dcpse-design`, `ucl-seu-annual-report-2006`, `ucl-dcpse-release-announcement-2006`, `aarts-close-wallis-progressive-2010` and `leech-et-al-grammar-2009`.

Require an unresolved comparative linguistic question at inception, a novel purpose and creative design, systematic records, and results and methods that other researchers can reuse or reproduce within the applicable access terms. The released sampling and annotation record can document unresolved or failed tests as well as successful checks. CPC 3.0 subclass 81223 includes language, linguistics and literary R&D. This method covers its narrower spoken-grammar treebank route. Exclude other linguistics and literary research routes, routine translation or interpreting, transcription, cataloging or deposit alone, routine text conversion or tagging, research principally about software engineering, standalone software or hosted access, and sale or renewal of an existing corpus license. Exclude own-account R&D originals intended for sale without a contract or known buyer at inception (CPC 81400). For funded projects, verify the actual research obligation and delivery. A grant citation, later licensing offer, or planned deposit alone cannot establish both. See `unsd-cpc3-languages-literature` and `oecd-frascati-2015`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-languages-and-literature |
| classification_refs | CPC 3.0 81223, narrower linguistic research route for comparable, syntactically annotated speech across periods |
| covered_products | Externally commissioned or funded comparative spoken-language research delivering a checked diachronic syntactic corpus version from existing digital transcripts |
| excluded_products | Other linguistic or literary research routes, routine language and archive services, data processing or software supply as the principal service, existing corpus license sales and own-account research originals for sale |
| representative_product | Delivered diachronic spoken-grammar research corpus version |
| production_route | Research plan, rights and sample design → comparable syntactic annotation and research tests → release checks and delivery |
| market_state | One identified version delivered to the designated external recipient or licensed or otherwise made accessible to the research community specified in the work scope |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a documented and linguist-checked corpus for comparative research on spoken grammar across periods |
| How much | One delivered research corpus version |
| How well | Versioned transcript selection and period and genre coverage, common syntax and segmentation conventions, checked trees, reproducible comparison checks, access terms, and a record of omitted material and analysis limits |
| How long or cycle | One specifically authorized corpus version cycle from research design through documented delivery and closeout of any directly attributable first-release activities |
| reference_flow_link | delivered_corpus_version |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered diachronic spoken-grammar research corpus version |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Research authorization and performing organization; intended external recipient or community and access terms; corpus ID and delivered version; linguistic question and prior baseline; source editions and periods; comparable speech categories and scope; tagging and syntax conventions; human checking and comparison evidence; changes in source permissions and exclusions; sites and dates; delivery evidence and inventory cutoff |

Count the research corpus version once. Its parse trees, annotation files, indexes and documentation belong to the same package. Downloads, licenses, distribution copies, accepted trees and staff time are activity records or potential drivers. A separately authorized new research version needs its own question, attributable activities and delivery evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Record 1 item per delivered research corpus version verified through cp_delivery. Use the same version identifier when joining resources, coverage and delivery. |
| version_basis | all inventory rows | Delivered research corpus version count | item | Use per declared reference flow for each exchange and collection result. Keep the physical numerator and its original unit. |
| convert_electricity | intake_electricity, annotation_electricity, release_electricity | Net calorific value | MJ | Convert the attributable measured 1 kWh to 3.6 MJ for the same electricity supply and time boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized scientific scope, identified existing machine-readable transcripts and editions, baseline, documented access constraints and intended external recipient or community |
| starting_condition_role | Foreground corpus-version work boundary with attributable upstream services, supplies and disposition |
| product_classification_scope | Narrower than CPC 3.0 81223, limited to comparative spoken-grammar research delivering a checked diachronic treebank from existing digital transcripts |
| recursive_input_rule | For a supplied research or annotation input, use a scope-matched upstream dataset or account for the supplier's disaggregated activity. Reconcile the supplier and performer ledgers before counting the input. |
| upstream_dataset_requirement | Actual grid and delivery interfaces, supplier scope, attributable equipment or hosted computing inventories, upstream attribution of required source or production services, and the physical medium supply and disposition where used |
| disclosure | Report scope, versions and permissions, research sites and cycle, rejected and reworked material, allocation drivers, excluded legacy or downstream work, and material inventory gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_existing_sources | intake and supplier records | Use the starting source versions and identify their provenance and rights separately from new selection and annotation. Include project-specific access preparation, newly commissioned source work within the eligible route, and any supported share of material upstream preparation attributable to the supplied excerpts. Record the attribution and its limits when an existing digital input is shared or supplied by the sponsor. Reusing those transcripts does not recreate the earlier recording, transcription, or completed digitization as current foreground work. Projects centered on new recording or primary digitization fall outside this route. | ucl-dcpse-grant; wallis-cord-dcpse; ghgp-product-standard-2011 |
| boundary_rights_changes | intake and release | Track applicable license and research permission by source edition, excerpt, media type and released version. Reconcile removals, replacements and changes in permissions before transfer. Include attributable screening, restricted processing, rechecks and replacement work induced by a withdrawal. Preserve only lawful reference metadata when removing text or audio. A planned audio or archive deposit provides no evidence for its actual delivery. | ucl-dcpse-grant; ucl-seu-annual-report-2006; wallis-cord-dcpse |
| boundary_research_work | annotation and release | Include design, matching samples across periods within comparable speech categories, annotation development, parsing, human corrections, error probes, comparable-grammar tests, and final quality checks and first delivery. Assign same-version failed or rejected attempts and reruns to the work that caused them. Subdivide post-release research using the corpus, continuing hosting, routine maintenance, customer use and later version cycles. | ucl-dcpse-design; aarts-close-wallis-progressive-2010; ghgp-product-standard-2011 |
| boundary_resource_screen | all covered stages | Include attributable performer and supplier electricity, shared facilities and equipment, and material computing, temporary storage and transfer used for the first delivery. Screen actual heat, water, travel, publication media, packing, freight, waste treatment and direct emissions for material exchanges. Enter distinct applicable flows and document exclusions using activity evidence. Use actual physical or service quantities and supply interfaces. Grant, wage and license payments belong to the financial ledger. | ucl-seu-annual-report-2006; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Research design and source intake | required | All eligible corpus versions | Resolve scope, baseline, source editions and rights before matching samples | per declared reference flow |
| annotation | Annotation and comparative research checks | required | All eligible corpus versions, including failed and repeated attempts | Develop or adapt rules, parse, correct and reconcile the matched sample | per declared reference flow |
| release | Version checks, delivery and closeout | required | All eligible corpus versions | Verify permissions and export, and provide documented access to the authorized recipient | per declared reference flow |

Stage rows share the same corpus version ID. Keep separate exchange records for different electricity supply interfaces or sites, and separate provider-delivered services from physical inputs and results. Screen every stage for material exchanges beyond the cards below. Apply conditional rows only when supported by actual scope and records. Treat unknown material activity as an inventory gap.

### Process: Research design and source intake (`intake`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`intake_electricity`)

Measure project-attributable electricity for source identity and rights review, sample design and preparation of excerpts in the secure work environment.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Sum attributable delivered electricity using cp_intake_energy, per declared reference flow. Convert to MJ using convert_electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_intake_energy`
- Sources: `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Annotation and comparative research checks (`annotation`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`annotation_electricity`)

Record performer-controlled loads for manual annotation and checking, scripted parsing and prototype runs, and active comparison work. Maintain separate intervals or supported workload shares for each device and site, including resources consumed by failed or repeated work.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Sum attributable delivered electricity using cp_annotation_energy, per declared reference flow. Convert to MJ using convert_electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_annotation_energy`
- Sources: `ucl-dcpse-design`, `ghgp-product-standard-2011`

###### Contracted human syntactic annotation batch (`annotation_batch`)

Applies when a provider supplies a defined batch of human-annotated segments to the research performer. Match the delivered batch identifier and assignment to logged tree work. Include provider-side attempts and rework attributable to the batch in its upstream inventory. Directly expanded provider activities replace the linked batch inventory.

- Selected flow: Contracted human syntactic annotation batch
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Record actual distinct supplied batches assigned to the version by cp_supplier_annotation, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplier_annotation`
- Sources: `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Version checks, delivery and closeout (`release`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`release_electricity`)

Record attributable electricity for release testing, generation of documentation and search indexes, final rights checks, export and the first release or transfer. Verify absence or record amounts separately for supplier-controlled computing and delivery.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Sum attributable delivered electricity using cp_release_energy, per declared reference flow. Convert to MJ using convert_electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_release_energy`
- Sources: `ucl-seu-annual-report-2006`, `ghgp-product-standard-2011`

###### Recorded compact disc (`release_disc`)

Applies when an external supplier provides recorded discs specifically to fulfill the in-scope initial physical release. Record actual batch and disc quantities, including attributable rejects in that supplier's inventory. For in-house recording, model actual blank media and recording activity separately. Avoid counting later duplication or shipment to new licensees as another research corpus version.

- Selected flow: Recorded compact disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Sum traceable first-release recorded discs received using cp_release_media, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_release_media`
- Sources: `ucl-seu-annual-report-2006`, `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Delivered diachronic spoken-grammar research corpus version (`delivered_corpus_version`)

Use the immutable corpus release or its file manifest, its documentation, rights record and evidence of delivery or authorized release to the designated recipient or community. Accreditation of the scientific results is a separate decision.

- Selected flow: Delivered diachronic spoken-grammar research corpus version
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `ucl-dcpse-design`, `ucl-seu-annual-report-2006`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | project, version and supplier ledgers | Assign directly traceable parsing runs, annotation and checking activity, project-specific purchases and first-release loads to this version. Split multi-version contracts by itemized or measured activities first. Include same-scope abandoned settings, rejected samples and corrections in the initiating version. Keep unused pre-existing material and work performed for a different deliverable distinct. | ghgp-product-standard-2011 |
| allocation_shared | shared workstation, compute, storage and facility loads | For the residual shared pool use a physical driver consistent with the process and matched time interval. Use active device time weighted by measured power for variable equipment load, booked conditioned area-time for a verified stable room load, and byte-hours for a storage pool with an evidenced capacity-linked load. Attribute reusable equipment production using actual usage hours over supportable lifetime hours on the same basis. Document all users, residual and idle load, sensitivity and non-overlap with direct meter or supplier figures. | ghgp-product-standard-2011 |
| allocation_bundle | version deliverables | Treat the delivered treebank and the documentation and query configuration necessary to use it as one research output. Subdivide separately commissioned software or downstream syntax studies and assign any remaining common pool on a causal activity basis. Withhold a completeness claim when a material share is unsubstantiated. License revenue, grant value or undifferentiated token counts do not establish causal shares. | oecd-frascati-2015; ghgp-product-standard-2011; ucl-seu-annual-report-2006 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_material | intake | Source selection and permissions | Source and eligibility register | Award or contract ID, version ID, source editions, media, period and speech category codes, sample counts and sizes, rights terms and checks, exclusion and replacement reason, dates | Match eligible excerpts across periods on speech categories and relevant metadata. Record the source state, permissions and shortlist decisions from project records. | item | Each source version, sampling decision or rights change | Authorization through release rights reconciliation | Each corpus supplier and performer site | per declared reference flow | Versioned manifest, scope and permissions evidence with restricted identifiers secured |
| cp_intake_energy | intake | Electricity for design and source intake | Meter and workload records | Meter and site IDs, readings and times, grid interface, tagged device sessions, measured power basis, shared pool and other users | Join intake activities and meter periods. Trace the attributable share of jointly used workstations and room services. | kWh | Each measured interval or distinct workload | Authorization through final intake work | All intake sites | per declared reference flow | Meter coverage, meter reconciliation and driver records |
| cp_annotation_energy | annotation | Electricity for annotation and tests | Meter, workstation and job records | Meter and site IDs, readings, job and reviewer session IDs, run status, seconds by device or compute class, measured power, version, provider boundary, shared allocation bases | Join meter data to both human checking sessions and processing jobs by activity interval. Retain failed jobs and subtract overlaps. | kWh | Each recorded job, checking session or meter interval | First annotation setup through comparison and rechecking | All performer annotation sites | per declared reference flow | Calibrated records where available, workload history, documented allocation and provider reconciliation |
| cp_supplier_annotation | annotation | External human syntactic annotation | Supplier batch and provenance records | Batch ID, version, coded segment list, scope, date and site, delivered quantity, rejected or repeated work, upstream service inventory coverage | Reconcile distinctly procured annotation and provider work against delivery and checking records. Check that electricity and equipment are covered only once. | item | Each supplier batch and correction | Supplier start through batch verification | Actual supplier sites and performer intake | per declared reference flow | Delivered versioned batch, supplier activity evidence and gap register |
| cp_research_checks | annotation | Cross-period syntax comparison and correction | Sampling, annotation and QA log | Stratum and query IDs, time period, genre, segments and eligible counts, grammar and rule versions, candidate and corrected tree IDs, reviewer decisions, rejected jobs and recheck outcomes | Join reviewer notes and automated jobs to sampling and release manifests. Record comparable query inputs, denominators, residual errors and limitations. | item | Each text batch, test or recheck | Sample design through final annotations | Actual research and annotation sites | per declared reference flow | Matched stratum coverage, reproducible tests and checked annotation decisions |
| cp_release_energy | release | Electricity for checks, export and delivery | Meter and workload records | Meter and site IDs, readings and times, export and release identifiers, storage or transfer scope, shared pool and actual provider coverage | Join release work and dated delivery to measured intervals and supportable shares. Subdivide later access and independent supplier loads. | kWh | Each export, transfer or meter interval | First release operation through in-scope closeout | Performer release sites and documented in-scope service interfaces | per declared reference flow | Meter or provider records, cutoff and workload overlap checks |
| cp_release_media | release | Supplier-recorded compact disc | Batch receipt and disposition records | Medium type, batch and parcel IDs, disc quantities, version, supplier place and scope, spoiled product and treatment, delivery scope | Join shipment and supplier records to the first-release boundary. Add any distinct material or treatment exchanges using actual invoices, weights and treatment evidence. | item | Each procurement, batch or transfer | In-scope physical delivery and attributable disposition | Actual disc suppliers, performer and delivery chain | per declared reference flow | Batch and count reconciliation, purchase ledger and documented delivery route |
| cp_delivery | release | Delivered research corpus version | Work scope, release manifest and delivery record | Authorization, recipient or intended community, exact version and date, manifest or hash, scope and quality criteria, actual access or handover evidence, unresolved errors and marked exclusions | Verify one cataloged or transferred version with its documentation and permitted access. Use a recipient's acceptance record when the work terms require acceptance. | item | Once for the delivered version | Authorized version cycle through evidenced release and inventory cutoff | Performer and external recipient or designated research community | per declared reference flow | Release manifest, recorded distribution or handover, rights reconciliation and scope match |
| cp_support | release | Attributable facility, equipment and supplier resource reconciliation | Activity and supplier ledger | Work stage and version, actual supply period and region, service or asset ID, recorded native quantity and unit, supplier inventory layers, equipment usage and lifetime, measured pool and physical driver, excluded or duplicated shares | Reconcile records from all stages at closeout. Record each material service or physical exchange separately using the measured interface, such as byte-hours for attributable temporary storage or net kg by discarded material. Replace linked supplier coverage with primary activities only when their scopes match. | native exchange unit | Each applicable activity or provider billing interval and final reconciliation | Authorized work through first delivery and attributable closeout | Performer and actual supplier sites | per declared reference flow | Device, shipment or supplier logs, upstream inventory match, and omission and overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_stage_energy | intake_electricity, annotation_electricity, release_electricity | For each stage and supply interface sum direct kWh and its non-overlapping kWh shares from shared pools. Multiply by 3.6 MJ/kWh. Reconcile the stage sums against the source meters and exclude any separately modelled supplier inventory from those pools. | cp_intake_energy; cp_annotation_energy; cp_release_energy | MJ per declared reference flow by stage and supply interface | nist-sp811-energy; ghgp-product-standard-2011 |
| calculate_shared_energy | intake_electricity, annotation_electricity, release_electricity | Within each matched site and time interval multiply the residual common kWh pool by the version's supported driver divided by the corresponding total driver. Use identical units and equipment or room coverage for both terms. Account explicitly for other users and idle intervals. | cp_intake_energy; cp_annotation_energy; cp_release_energy | Attributable kWh per declared reference flow by covered pool | ghgp-product-standard-2011 |
| calculate_equipment_share | reusable equipment production | Divide attributable version use hours by supported total lifetime use hours on the same equipment and operating-time basis. Apply the fraction to the applicable manufacturing inventory. Keep electricity and supplier-covered manufacturing out of this allocation. | cp_support | Attributable equipment production inventory per declared reference flow | ghgp-product-standard-2011 |
| calculate_research_coverage | sampling and comparison checks | Within each version and speech category reconcile proposed, permitted, checked and retained segments by period. Use actual eligible comparison denominators and record mismatched category sizes, withdrawn items, unresolved parses and uncertainty. These counts describe the research output and its comparability. | cp_material; cp_research_checks; cp_delivery | Version coverage and comparison basis | ucl-dcpse-design; aarts-close-wallis-progressive-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_source_and_rights | source material and version | Match source editions, trace selected and rejected material, and verify license and release permissions for the type of content actually supplied. | Version and rights register, excerpt provenance, withdrawal and replacement record |
| dq_review_and_coverage | checked syntax and comparison | Identify periods, speech categories, eligible counts, grammar conventions and documented human review findings, including unresolved or reworked cases. | Versioned strata and test records, linguist checks and correction history |
| dq_inventory_trace | all resource and provider layers | Keep measured and estimated records distinct. Verify site and time, applicable physical quantity, provider layers, shared-pool denominators, and actual cutoff. Investigate material gaps before reporting complete inventory. | Meter and workload records, supplier coverage and sensitivity and omission register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_research_scope | work authorization and reference product | Verify the external research obligation, specified recipient or community, an original and uncertain comparative linguistic question, and systematic transferable or reproducible work. Routine processing, licensing or access provision alone is insufficient. | unsd-cpc3-languages-literature; oecd-frascati-2015; ucl-dcpse-grant |
| validate_release_basis | delivered version and all exchanges | Require one unique delivered corpus version of 1 item. Reconcile the release manifest, dated delivery and access permissions. Keep failed and repeated work within the same version and preserve actual counts and units of resource inputs. Withhold the reference-flow claim if delivery cannot be evidenced. | ucl-seu-annual-report-2006; ghgp-product-standard-2011 |
| validate_comparison | sampling, annotation and checks | Confirm comparable strata across periods, clearly scoped quantities and common grammar rules. Match human checks and error corrections to the released version. Document unresolved comparability, rights or quality issues and their effect on the release. | ucl-dcpse-design; aarts-close-wallis-progressive-2010 |
| validate_inventory | resource attribution | Confirm matching site, time and physical denominator in each shared pool, conversion and supplier boundary, including distribution medium where used. Require evidence for absent conditional exchanges and disclose gaps in any material resource layer. Exclude post-release use and duplicate supplier or performer coverage. | ghgp-product-standard-2011; nist-sp811-energy |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Research service inventory per delivered diachronic spoken-grammar corpus version |
| downstream_use | Attributable supply inventory for research projects procuring comparable corpus development |
| allowed_use | Compare versions with equivalent scope, sample and annotation effort, rights conditions, checking and delivery endpoint, and inventory perimeter |
| excluded_use | Routine translation, text processing, data archiving, corpus subscriptions, general software supply, later research using the released corpus and rights or quality certification |
| required_metadata | Corpus version, authorization, sites and cycle, declared recipients, source and rights scope, covered periods and speech categories, annotation and check methods, actual release and inventory cutoff |
| required_quality_disclosure | Data age, resource provenance, metered and estimated quantities, shared allocation, rights and comparability limits, and excluded or unresolved activities |
| update_trigger | Material change in covered source periods or strata, research and checking method, source restrictions, supplier responsibility or mode and cutoff of first delivery |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-languages-literature | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), subclasses 81223, 81400, 83950 and group 845 | Scope in linguistics, separate own-account originals, translation and archive services. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), §§2.5–2.20 and 2.102–2.106 | Definition, R&D criteria and discernment of routine collection from R&D activity. |
| ucl-dcpse-grant | official_guidance | [UCL Survey of English Usage: DCPSE Research Project](https://www.ucl.ac.uk/arts-humanities/english/research/survey-english-usage/survey-english-usage-projects/dcpse-research-project), award header R000239643, Aims and objectives, Methodology and Dissemination | Primary project award, research purpose, starting data and expected delivery scope. |
| ucl-dcpse-design | dataset | [UCL Survey of English Usage: DCPSE](https://www.ucl.ac.uk/arts-humanities/research-projects/2006/sep/dcpse), Introduction, Why is DCPSE still special?, Corpus Design | Release 1, actual matched categories and corpus counts, manual verification and cross-sectional error searches. |
| ucl-seu-annual-report-2006 | literature | [UCL Survey of English Usage Annual Report 2006](https://www.ucl.ac.uk/arts-humanities/sites/arts_humanities/files/ucl_survey_of_english_usage_annual_report_2006.pdf), §§1 and 2.1 and Publications | Contemporaneous release record, CD and bundled ICECUP 3.1, sample and research and education recipients. DCPSE audio playback is described as future work. |
| ucl-dcpse-release-announcement-2006 | literature | [UCL Survey of English Usage release announcement, LINGUIST List 17.1967](https://listser1000v.linguistlist.org/issues/17/17-1967.html), 6 July 2006, DCPSE paragraph | Contemporaneous publication announcement and first release medium, user community and manual. |
| wallis-cord-dcpse | handbook | [DCPSE Corpus Resource Database entry](https://varieng.helsinki.fi/CoRD/corpora/DCPSE/) and [Background](https://varieng.helsinki.fi/CoRD/corpora/DCPSE/background.html), compiler-submitted entry by Sean Wallis and LLC and ICE-GB material descriptions | Distinguishes historical corpus capture and computerization from new harmonization and syntactic annotation. Explains original recording awareness varies. |
| aarts-close-wallis-progressive-2010 | literature | [Aarts, Close and Wallis, Recent Changes in the Use of the Progressive Construction in English](https://discovery.ucl.ac.uk/id/eprint/144816/1/Aarts_RecetChangesProgressive.pdf), §§2–3 | Actual spoken grammar comparison using DCPSE, comparable source categories and interpretation of progressive usage. |
| leech-et-al-grammar-2009 | literature | [Leech et al., Change in Contemporary English, 2009](https://assets.cambridge.org/97805218/67221/frontmatter/9780521867221_frontmatter.pdf#page=21), preface p. xxi n. 5 | Witness from a named research user of a pre-release copy. The independent first-release record establishes publication. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), 2011, chapters 6–9 and 11 | Analysis unit, material life-cycle activities, primary data, attribution and reporting. |
| nist-sp811-energy | method_factor | [NIST SP 811, Appendix B.9, Energy](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | Electricity quantity conversion from kWh to MJ. |
