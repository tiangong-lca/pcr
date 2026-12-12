---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-veterinary-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Archival companion-animal hip-image interpretation repeatability research

## 1. Scope and Applicability

Use this PCR for an original, completed veterinary research study of interpretation repeatability using already acquired companion-animal hip images for a defined noninfectious musculoskeletal condition. The study must address an unresolved question about consistency across readers or repeated reading of the same image set. It must deliver a versioned report and an auditable evidence index to a named independent recipient. The reader assessments are research observations and do not supply individual clinical decisions or routine screening results. Studies may qualify if their findings show disagreement or uncertainty and the deliverable meets its declared research and acceptance requirements.

Ball and colleagues' 2022 *Scientific Reports* article is a completed feline hip dysplasia example. The University Animal Hospital at the Swedish University of Agricultural Sciences and XL Vet AB contributed veterinary expertise. PawPeds database custodians retrieved images that had already been collected through voluntary screening. The paper identifies the contributors who performed the research reads, assembled the data, analyzed the results and wrote the report. It states that no animals were involved in the retrospective study itself. The manuscript was received on 21 March, accepted on 10 August and published as article 13916 on 17 August 2022. The dated journal decision and published version document external scientific acceptance of the research output. The paper credits the Swedish University of Agricultural Sciences for open-access funding. Private handoff terms, commissioning, purchase and research project funding are unverified. The separate 2006 canine study used previously evaluated hip images in a completed comparison of interpretation agreement across image formats. It corroborates the distinction between an existing screening archive and original research. Its data, outcomes and resource use are specific to that separate study.

CPC 3.0 subclass 81154 includes veterinary diagnosis and diagnostics research. This PCR covers only the narrower study described here. Exclude routine screening, individual diagnosis and veterinary care, new animal involvement and image acquisition, procedures and treatment, husbandry, breeding, genetic studies, diagnostic software or device development, routine archive operation and downstream publishing. The covered service evaluates the interpretation process as a research question. Clinical protocols, imaging parameters, scoring thresholds and individual records are outside the life-cycle evidence package.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-veterinary-sciences |
| classification_refs | CPC 3.0 81154 Research and development services in veterinary sciences, narrower scope |
| covered_products | Original research on interpretation repeatability of existing companion-animal hip images for one noninfectious condition, delivered as a versioned and externally accepted study package |
| excluded_products | Clinical care and routine diagnosis or screening, new imaging or treatment, husbandry, breeding or genetics, diagnostic tool development, archive maintenance and publishing |
| representative_product | One externally accepted archival hip-image interpretation repeatability report with a privacy-safe audit index |
| production_route | Establish the research and archive-access scope → prepare the existing image set → review and analyze repeatability → verify and deliver the study package |
| market_state | Completed veterinary research output at documented independent recipient acceptance of the defined deliverable |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Conduct the defined archival veterinary interpretation repeatability study and deliver its report and traceable evidence index |
| How much | 1 independently accepted research package for one declared study scope |
| How well | Document eligibility and archive provenance, study and reviewer coverage, aggregate interpretation agreement and uncertainty, deviations, permissions and the accepted version |
| How long or cycle | From the research team's scope and authorized archive intake through acceptance of the defined output. Record the original archive observation window, study work period and acceptance date separately. |
| reference_flow_link | accepted_repeatability_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted archival veterinary hip-image interpretation repeatability research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Research team and independent recipient; study identifier and original repeatability question; companion-animal population and condition; archive source and permissions; image eligibility and archive window; review scope and observed coverage; aggregate uncertainty and limitations; study work sites and period; accepted version and dated evidence; attributable resource and supplier coverage |

Use the native reference unit Item(s) with factor 1. Count one accepted study scope. Multiple images, readers, review sessions, manuscript versions, attachments or published copies do not multiply its output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_package` | accepted_repeatability_package | Number of items | Item(s) | Count a unique study scope once when the package and independent recipient record match in cp_acceptance. A corrected version of the same deliverable replaces the earlier version. |
| `measure_electricity` | intake_electricity, review_electricity, reporting_electricity | Energy | kWh | Use measured or physically attributed delivered electricity by site and phase. Convert at 1 kWh = 3.6 MJ if the linked dataset requires it, and reconcile device and facility boundaries. |
| `measure_storage` | study_object_storage | Occupied data volume over time | GB·h | Sum recorded occupied decimal GB multiplied by elapsed hours on compatible service coverage. Count copies consistently with the supplier's storage unit. Quota and transfer volume alone cannot quantify this exchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A scoped repeatability question and an existing companion-animal hip-image archive available for authorized secondary research. |
| starting_condition_role | Treat the archive as a pre-existing input. Include project-specific authorization, retrieval, selection, access preparation and study work. |
| product_classification_scope | Original veterinary interpretation repeatability research on existing hip images for one noninfectious musculoskeletal condition through independently accepted delivery |
| recursive_input_rule | Track all contributors under one study identifier. Link bought archive retrieval or research review components once and reconcile exchanges already represented in that supplier boundary. |
| upstream_dataset_requirement | Match supply technology, region, period, unit, asset and service boundary. Check included equipment, electricity, facilities, replication and network use before linking inventories. |
| disclosure | Declare the archive owner, research and recipient roles, the record and study periods, authorized coverage, disposition and resource gaps. Identify any required post-acceptance retention separately. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_archive` | archive_intake | Include scope definition, permissions, research-specific retrieval and authorized transfer and preparation of the existing image set. Exclude original acquisition, routine screening, and baseline archive operation. Include only attributable export or preparation performed for the study by the archive custodian. | `ball-feline-repeatability-2022`, `pawpeds-health-programmes`, `unsd-cpc3-81154` |
| `sb_study` | interpretation_study | Include research-specific reader work, study workstation and display use, analysis, data checks and attributable repeat or unsuccessful work. Separate any normal clinical or screening time and supplier-covered site or hosting resources. | `ball-feline-repeatability-2022`, `essman-sherman-2006`, `ofa-health-database-2018`, `ec-pef-2021` |
| `sb_handoff` | report_handoff | Include author-side evidence preparation, revisions and approved delivery through independent acceptance. Exclude independent peer-review operations, publisher editing and distribution, and later clinical use. Include actual study material disposition within the period and disclose later required retention separately. | `ball-feline-repeatability-2022`, `ec-pef-2021` |
| `sb_exchanges` | all phases | Count relevant physical resources and separately attributable supplied services. Archive image counts and research ratings describe coverage. Open-access fees, grant amounts and in-kind contributions identify funding or responsibility and do not quantify physical exchanges. | `ball-feline-repeatability-2022`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| archive_intake | Study definition and archive intake | required | From commencement of research scope and authorization | Define the scope, confirm access and record project-specific retrieval | Dated archive and intake records linked to the study |
| interpretation_study | Research review and interpretation analysis | required | Through completion and checking of study activity | Conduct the research reader work, analysis and quality checks | Review and analysis activity records linked to the study |
| report_handoff | Study report and independent acceptance | required | Through documented acceptance of the versioned result | Prepare the report and evidence index, revise and hand off | accepted_repeatability_package |

The cards identify exchanges to verify. Inventory any additional material display or compute provision, actual data transfer, leased room, travel, paper, printing, or discarded material as separate atomic exchanges using their matched units and evidence. Distinguish evidenced absence from unmeasured or unidentified activity. Match the upstream boundary before adding electricity, devices, cooling or other resources that might already be supplied as part of archive, hosting or room services.

### Process: Study definition and archive intake (`archive_intake`)

#### Inputs

##### Product flows

###### Study-specific archive retrieval (`archive_retrieval_service`)

Include a separate attributable archive retrieval service when it is performed specifically for the study and supplied across the archive–research boundary.

- Selected flow: Veterinary digital image archive retrieval service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count fulfilled research-specific archive retrieval requests on the matched supplier service basis. Deduplicate retransmissions of the same request.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_archive_retrieval`
- Sources: `ball-feline-repeatability-2022`, `pawpeds-health-programmes`

###### Intake electricity (`intake_electricity`)

Include confirmed low-voltage supply used for the research team's access preparation and archive intake.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity for eligible intake activity by site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake_power`
- Sources: `ec-pef-2021`

### Process: Research review and interpretation analysis (`interpretation_study`)

#### Inputs

##### Product flows

###### Study review electricity (`review_electricity`)

Include confirmed low-voltage electricity attributable to the provider's research reader work and analysis, including separately metered displays where applicable.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum eligible measured or physically attributed electricity by actual review site and supply boundary. Reconcile workstation and display use with site meters.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review_power`
- Sources: `ec-pef-2021`

###### Attributed review workstation (`review_workstation`)

Include an attributable production share of an actual desktop workstation used in the study when that share falls outside a linked supplier or infrastructure dataset.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply each workstation count by study active hours divided by its evidenced positive total lifetime active hours. Keep operating electricity separately identified.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review_workstation`
- Sources: `ec-pef-2021`

###### Study-specific hosted object storage (`study_object_storage`)

Include actual hosted object storage used for authorized temporary study copies when supplied separately from the archive service and other linked infrastructure.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum eligible occupied volume-time by provider region and account for included replicas once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_study_storage`
- Sources: `ec-pef-2021`

### Process: Study report and independent acceptance (`report_handoff`)

#### Inputs

##### Product flows

###### Reporting electricity (`reporting_electricity`)

Include confirmed low-voltage electricity attributable to writing, study corrections and versioned handoff by the research team.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed eligible electricity by actual reporting site and exclude intervals already allocated to intake or analysis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reporting_power`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Independently accepted veterinary research package (`accepted_repeatability_package`)

Count the versioned report and matching evidence index once at documented acceptance by the named independent recipient.

- Selected flow: Accepted archival veterinary hip-image interpretation repeatability research package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `ball-feline-repeatability-2022`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | one scoped study | Assign dedicated archive requests, research reads, analytic iterations and author revisions to the study that requires them. Group the report, revised manuscript and its evidence artifacts within the accepted scope. Subdivide separately accepted studies by recorded activity before allocating shared quantities. | `ball-feline-repeatability-2022`, `ec-pef-2021` |
| `alloc_shared` | shared sites, equipment and services | Use a matched physical driver for resources still shared after subdivision. Examples include measured device kWh, active device hours with the same functional boundary, room area-time or occupied data volume over time. Document driver coverage and reconcile allocations to the measured total. Use fees, document counts and reader counts as scope evidence only. | `ec-pef-2021` |
| `alloc_archive` | archive and research-partner overlap | Reconcile the incremental archive export against partner time, equipment, storage and electricity records and any linked supplier service. Keep routine archive operations and earlier imaging outside the study. Document material unresolved overlap or missing allocation evidence as an inventory gap. | `ball-feline-repeatability-2022`, `pawpeds-health-programmes`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_archive_retrieval | archive_intake | archive_retrieval_service | Archive delivery ledger | Study key, custodian, approved source scope, archive window, export request and fulfillment identifiers, authorized recipient, supplier unit and coverage | Match the rights and fulfilled requests to the research scope. Deduplicate repeated transfer of the same request. Preserve only privacy-safe provenance. | Item(s) | Each fulfilled request | Actual study export and any approved replacements | Actual archive supplier and receiving sites | per reference flow | Verified access approval, export record and supplier inventory boundary |
| cp_intake_power | archive_intake | intake_electricity | Meter and activity ledger | Site, supply interface, meter boundary, interval, kWh and study share | Reconcile meter totals with eligible study activity and apply a supported share once across phases. | kWh | Each applicable meter interval | Scope initiation and actual intake | Actual preparation sites | per reference flow | Meter coverage and dated task records |
| cp_review_power | interpretation_study | review_electricity | Meter and device activity ledger | Review site, meter and supply boundary, interval, kWh, device coverage and activity allocation | Use meter data or evidenced power and time, then remove overlap with metered site and supplier quantities. | kWh | Each applicable meter or activity interval | Research review and analysis through completion | Actual review and analysis sites | per reference flow | Meter or measured device records and a reconciled coverage ledger |
| cp_review_workstation | interpretation_study | review_workstation | Asset and usage register | Asset identifier and configuration, eligible active hours, lifetime active hours and supplier coverage | Verify asset identity and lifetime usage, then align eligible study hours on the same basis. | Item(s) | Each device used for the scope | Actual device activity during interpretation and analysis | Actual reviewer-operated equipment sites | per reference flow | Asset register, supported lifetime hours and activity logs |
| cp_study_storage | interpretation_study | study_object_storage | Hosted storage ledger | Study key, region, tier, actual occupied GB, interval, copies and storage coverage | Use attributed occupied volume-time from compatible service records. Count included replicas once and reconcile archive or other hosting overlap. | GB·h | Each occupied-volume interval | Actual study occupancy through acceptance | Actual hosted service region | per reference flow | Provider usage export and replication boundary |
| cp_reporting_power | report_handoff | reporting_electricity | Meter and reporting activity ledger | Site, operation, interval, supply boundary, kWh and study share | Reconcile author-side reporting and correction activity with electricity records and remove duplicative phase or supplier coverage. | kWh | Each applicable interval | Preparation and revisions through acceptance | Actual reporting and handoff sites | per reference flow | Meter and handoff records with coverage reconciliation |
| cp_acceptance | report_handoff | accepted_repeatability_package | Study delivery and acceptance record | Study key, research team, named independent recipient, image and review coverage, report version, evidence index and dated acceptance | Match a journal acceptance record or a recipient's explicit equivalent confirmation to the completed research scope and version. Keep only authorized references. | Item(s) | Once per matched acceptance | Research definition through accepted delivery | Research organizations and recipient handoff | per reference flow | Dated acceptance, version identifiers and approved study evidence index |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_accepted_count` | accepted_repeatability_package | Count each unique declared study key with a final matched external acceptance once. Treat replacement versions and later copies as the same delivery. | cp_acceptance, versioned report and evidence index | Accepted output in Item(s) | `ball-feline-repeatability-2022` |
| `calc_shared_resource` | Shared physical resources | Multiply each eligible shared quantity by the evidenced study driver divided by the positive total driver on the same asset and period. Keep shares between zero and one and reconcile assigned quantities with the source total. | Meter, asset, storage and supplier records and matched activity drivers | Attributable quantity in its exchange unit | `ec-pef-2021` |
| `calc_reference_inventory` | All inventory rows | Sum eligible nonoverlapping quantities within each compatible exchange and divide by the positive count of independently accepted packages after attribution. The denominator for one accepted study package is 1 Item(s). Preserve each exchange's numerator unit. A study with zero accepted packages has no per-package result. | Reconciled exchange totals and matched accepted scope count | Exchange amount per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_archive | Existing study images and authorized access | Distinguish original archive observation from study retrieval and use. Verify the scope, authority and handling of the existing image set. | Privacy-safe archive identifiers, versioned scope and approval record |
| dq_research | Completed study contribution | Identify the repeatability question, reader and study coverage, aggregate check results, uncertainty, deviations and limitations. | Versioned research report and access-scoped evidence index |
| dq_acceptance | Delivery | Match provider roles, designated independent recipient, package identity and acceptance date. Verify that acceptance corresponds to the research output. | Dated journal decision and matching version or equivalent verifiable recipient record |
| dq_resources | Physical inventory | Record sites, dates, supplier boundaries, allocation drivers, coverage and unresolved material exchanges. Verify any distinct retention or disposal activity. | Meter, asset, supplier, study and disposition record links |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | study eligibility | Require an original study on consistent interpretation of existing companion-animal hip images for one noninfectious condition. Route ordinary screening, new image acquisition, clinical care, breeding or genetics, software development and archive administration to their own scopes. | `unsd-cpc3-81154`, `ball-feline-repeatability-2022`, `oecd-frascati-2015` |
| `val_archive` | source boundary and disclosure | Verify study-specific authorization, archive observation scope, approved access and study roles. Keep raw images, identifying records, clinical thresholds and executable diagnostic or acquisition procedures outside the life-cycle evidence package. | `ball-feline-repeatability-2022`, `pawpeds-health-programmes` |
| `val_acceptance` | completed product | Require a named independent recipient's dated acceptance and a record matching the completed study scope and report version. Submission, payment or an open-access funding acknowledgment alone do not establish acceptance. | `ball-feline-repeatability-2022` |
| `val_inventory` | normalized amounts and completeness | Require finite, nonnegative exchange quantities in compatible units, a positive matching package count and reconciled ownership of study resources. Disallow a completeness claim while material quantities, supplier coverage or exchange identities remain unresolved. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of producing one accepted archival veterinary hip-image interpretation repeatability research package |
| downstream_use | Model a matched research activity through independent acceptance after verifying the period, archive boundary and role coverage |
| allowed_use | Compare the resource burdens of substantially similar retrospective veterinary repeatability research scopes with equivalent acceptance and quality evidence |
| excluded_use | Clinical diagnosis, imaging or treatment guidance, individual assessment, routine screening, breeding or genetic decisions, software performance, and publisher or archive operation footprints |
| required_metadata | Reference qualifiers, archive provenance and observation window, study activity period and sites, version and independent acceptance, resource units, supplier boundaries and linked evidence |
| required_quality_disclosure | Archive access limits, study coverage and uncertainty, unresolved inventory and supplier edges, allocation drivers and any separate retention obligations |
| update_trigger | Change to study scope or accepted version, archive population or access, recipient, performing site, supplier coverage or material inventory evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81154 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 408](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408) | Identifies veterinary diagnosis and diagnostics research under the broader veterinary R&D subclass. |
| ball-feline-repeatability-2022 | literature | [Ball et al., Scientific Reports 12:13916, DOI 10.1038/s41598-022-18364-9, pp. 1 and 10–11](https://d-nb.info/1272030962/34#page=10) | Abstract documents a completed original study. Ethics statement, Data availability, acceptance dates, Author contributions and Funding identify archive origin, roles, editor acceptance and the limited funding disclosure. |
| pawpeds-health-programmes | literature | [PawPeds, Our Health Programmes, Hip Dysplasia entry](https://www.pawpeds.com/cms/index.php/en/health-programmes) | Identifies the independent screening archive activity, distinguished from the study-specific retrieval documented by Ball et al. |
| essman-sherman-2006 | literature | [Essman and Sherman, American Journal of Veterinary Research 67:1546–1551, abstract Objective and Sample population](https://pubmed.ncbi.nlm.nih.gov/16948599/) | Confirms a separate completed canine comparison using previously assessed hip images and supports the archive-versus-study distinction. |
| ofa-health-database-2018 | handbook | [Orthopedic Foundation for Animals, The Use of Health Databases and Selective Breeding, 7th ed., pp. 5 and 17–19](https://ofa.org/wp-content/uploads/2021/11/OFA-2018-The-Use-of-Health-Databases-and-Selective-Breeding-.pdf#page=17) | Corroborates the separate archival and routine screening role for the canine comparator. No screening procedure is adopted. |
| oecd-frascati-2015 | handbook | [OECD, Frascati Manual 2015, chapter 2](https://doi.org/10.1787/9789264239012-en) | Supports distinction between original, systematic research and routine services. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3 and 4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports a defined functional unit, actual inventory and allocation. Supplies no study-specific quantities or factors. |
