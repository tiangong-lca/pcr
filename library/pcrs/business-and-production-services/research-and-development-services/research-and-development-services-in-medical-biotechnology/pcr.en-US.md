---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-medical-biotechnology
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Prior-record cohort comparison in medical biotechnology diagnostics research

## 1. Scope and Applicability

Use this PCR for an original, completed research comparison that evaluates the diagnostic evidence arising from a defined cohort assessed for suspected rare noninfectious inherited conditions. The covered work uses only previously collected clinical research records authorized for that research purpose. Its output is a versioned report and a disclosure-safe evidence index with the comparison scope, aggregate outcome category, uncertainty, limitations and approved destination. An outcome that demonstrates no difference or is inconclusive can qualify when the research question was addressed and the completed output meets the acceptance criteria. The service output is a cohort-level research assessment.

Tan and colleagues' 2020 article, e1508, contains a completed comparison using prior records, described separately from analyses involving additional data and from a literature review. The paper reports written consent for the cases in the reanalysis and names the Royal Children's Hospital ethics committee in connection with separately scoped additional research. The research team included investigators affiliated with Murdoch Children's Research Institute and the University of Melbourne. The paper records a research collaboration with the Broad Institute, lists Undiagnosed Diseases Program Victoria in the funding section and separately acknowledges institutional and Australian National Health and Medical Research Council research support for one contributor. These disclosures identify collaboration and support at article level. The original article was received on 30 April and accepted on 30 August 2020. Wiley first published it on 23 September 2020. This establishes external editorial acceptance of a wider article containing the scoped contribution. A separate commissioned recipient, dedicated acceptance of a stand-alone package and the component's resource footprint remain unverified.

CPC 3.0 subclass 81144 includes medical biotechnology diagnostics research. This PCR covers the prior-record cohort comparison defined above. Exclude generating new records for the study, laboratory activity, analysis requiring additional data, routine diagnosis and care, individual decision making, medical or biotechnology tool development, general health-systems or public health research (81143), adjacent allied-health research (81149), and standalone literature review. The life-cycle inventory uses aggregate descriptive metadata and physical resource records. Research protocols, clinical criteria, underlying records and individual results stay outside the life-cycle data package.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-medical-biotechnology |
| classification_refs | CPC 3.0 81144 Research and development services in medical biotechnology, narrower scope |
| covered_products | Original diagnostics research comparing evidence from an authorized pre-existing cohort of records for rare noninfectious inherited conditions, with a versioned assessment accepted by a designated recipient |
| excluded_products | Routine diagnosis and care, generation of new evidence, laboratory work, tool development, public health or allied-health research and standalone literature review |
| representative_product | One accepted existing-record cohort comparison assessment with a versioned report and a disclosure-safe evidence index |
| production_route | Define the research question and approved data coverage → compare the existing-record evidence at cohort level → check and deliver the versioned assessment |
| market_state | Research assessment delivered and accepted for its documented research purpose |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce an original cohort-level assessment of a defined diagnostic evidence question using authorized prior records and deliver it with a disclosure-safe evidence index |
| How much | 1 accepted assessment package for one separately identified prior-record comparison scope |
| How well | Record authorized cohort coverage, question and comparison scope, outcome category, uncertainty, limitations and the recipient's acceptance of the matched report version |
| How long or cycle | From the provider's commencement of scoped research through documented acceptance. Record the original record coverage period, actual research work interval and acceptance date separately. |
| reference_flow_link | accepted_existing_record_assessment |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted prior-record medical biotechnology diagnostic evidence assessment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Research scope and original question; provider and designated recipient; cohort definition and covered period; prior record source category and coverage; approval and permitted purpose; comparison scope and aggregate outcome category; accepted version and dated evidence; outcome limitations and disclosure controls; actual work period and sites; inventory and supplier boundaries |

Use the native reference unit Item(s) with factor 1. Count one accepted assessment scope. Record versions, revisions, comparison passes, files and copies under that scope. For a wider publication, require the version and acceptance record to cover the separately identifiable prior-record contribution and verify the extent of that coverage. A journal can receive and accept a research assessment for editorial publication. A commissioned delivery requires separate evidence of acceptance by the designated recipient.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_assessment` | accepted_existing_record_assessment | Number of items | Item(s) | Use cp_acceptance to count an assessment once when the scope and delivered version are matched to documented recipient acceptance. Later copies or revisions for the same scope do not create new output. |
| `measure_electricity` | intake_electricity, analysis_electricity, delivery_electricity | Energy | kWh | Measure or physically attribute delivered electricity by actual site and phase. Convert 1 kWh to 3.6 MJ where the linked dataset requires it. Reconcile device, site and supplier coverage. |
| `measure_compute` | hosted_study_compute | Virtual processor time | vCPU·h | Sum eligible allocated virtual processor quantities multiplied by logged running hours. Match the supplier's service unit and boundary. Job counts and fees alone cannot quantify this exchange. |
| `measure_storage` | hosted_study_storage | Occupied data volume over time | GB·h | Sum actual occupied decimal GB multiplied by elapsed hours in the measured period. Reconcile replication and supplied workspace coverage. Allocated capacity alone does not quantify occupation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A defined research question and a previously collected cohort of clinical research records authorized for this comparison purpose. |
| starting_condition_role | Treat original records and their earlier production as pre-existing. Include the provider's incremental study scoping, permissions documentation, authorized use and physical resources. |
| product_classification_scope | Original prior-record-only cohort comparison within medical biotechnology diagnostics research through acceptance of the matched assessment |
| recursive_input_rule | Use one study scope identifier across provider and contributing service entities. Recognize purchased components once and reconcile their underlying resources with the study inventory. |
| upstream_dataset_requirement | Match each dataset to the actual technology, coverage, region, period, unit and supplier role. Document power, equipment, facilities, computing, transfer and replication already included by a supplier. |
| disclosure | State purpose and authorization coverage, prior record period, study scope and version, actual performing sites and period, supplier boundaries and material gaps. Identify any distinct retention obligations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_intake` | record_scope | Include provider work to define the comparison, document permissions and reconcile the coverage of the authorized pre-existing record set. Exclude original recording and prior clinical and research operations. | `unsd-cpc3-81144`, `tan-2020-e1508-record`, `ec-pef-2021` |
| `sb_comparison` | cohort_assessment | Include research-specific work and review attributable to the existing-record comparison, including necessary rework. Separate research tasks involving new evidence, literature-only work and routine clinical or library operations. Use actual records to distinguish roles and resources in a composite study. | `tan-2020-e1508-record`, `ec-pef-2021` |
| `sb_delivery` | assessment_delivery | Include provider-side preparation, corrections, permitted transfer and verification through documented acceptance of the version. Exclude publisher operations, subsequent clinical uses and unrelated work. Distinguish any separately required later retention. | `tan-2020-e1508-wiley`, `tan-2020-e1508-record`, `ec-pef-2021` |
| `sb_physical` | all phases | Use cohort and record counts only as coverage evidence. Keep support amounts, fees and study findings out of the physical exchange inventory. Measure actual administrative and digital resources at their supply locations and matched units. | `tan-2020-e1508-record`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| record_scope | Scope and authorized record coverage | required | From the beginning of the approved research scope | Establish approved purpose and document the prior record envelope | Scope, authorization and coverage records linked to the study |
| cohort_assessment | Cohort comparison and evidence review | required | Through the comparison, checks and attributable corrections | Complete the original assessment and document aggregate evidence coverage | Dated work and review records linked to the comparison |
| assessment_delivery | Assessment preparation and receipt | required | Through recipient acceptance of the matching version | Review, deliver and document acceptance of the assessment | accepted_existing_record_assessment |

Inventory additional material exchanges where evidenced, including a separately supplied research data administration service, distinct network use, leased working space, travel by actual mode, printing, stationery and relevant waste routes. Specify each atomic exchange and compatible evidence. Reconcile the listed exchanges against supplier coverage, particularly for digital facilities with included energy, compute or storage. Confirm absence before excluding an exchange as inapplicable. Record missing measurements or supply matches as gaps.

### Process: Scope and authorized record coverage (`record_scope`)

#### Inputs

##### Product flows

###### Preparation electricity (`intake_electricity`)

Include confirmed low-voltage electricity attributable to research scoping and preparation of authorization and coverage records.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed eligible preparation electricity by site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake_power`
- Sources: `ec-pef-2021`

###### Covered hosted research workspace (`hosted_research_workspace`)

Include a separately supplied hosted workspace when actually provided on a compatible workspace-day basis for the authorized study.

- Selected flow: Hosted research workspace service
- Flow property / unit: Workspace use over time / workspace·day
- Amount rule: Sum attributable active workspace-days on the matching provider unit and remove duplicate and bundled coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_workspace`
- Sources: `ec-pef-2021`

### Process: Cohort comparison and evidence review (`cohort_assessment`)

#### Inputs

##### Product flows

###### Assessment electricity (`analysis_electricity`)

Include confirmed low-voltage electricity used at performing sites for assessment and evidence review outside linked supplier coverage.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum eligible metered or physically attributed quantities at each site and reconcile device readings with facility coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_power`
- Sources: `ec-pef-2021`

###### Attributed assessment workstation (`study_workstation`)

Include the attributable manufacture share of an actual desktop workstation used by the research team when outside a linked service boundary.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply each workstation count by eligible active hours divided by evidenced positive lifetime active hours. Account for operating electricity separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_study_workstation`
- Sources: `ec-pef-2021`

###### Hosted study compute (`hosted_study_compute`)

Include separately supplied virtual compute for the covered study when evidenced and outside any linked workspace supply.

- Selected flow: Hosted virtual compute instance service
- Flow property / unit: Virtual processor time / vCPU·h
- Amount rule: Sum eligible allocated virtual processors multiplied by logged runtime in hours, by region and matched instance type.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_compute`
- Sources: `ec-pef-2021`

###### Hosted study object storage (`hosted_study_storage`)

Include actually occupied hosted object storage used by the assessment and supplied outside the linked workspace or compute coverage.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum verified occupied volume-time by region and interval and account for included replicas once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_storage`
- Sources: `ec-pef-2021`

### Process: Assessment preparation and receipt (`assessment_delivery`)

#### Inputs

##### Product flows

###### Delivery electricity (`delivery_electricity`)

Include confirmed low-voltage electricity used by the provider for review, versioned handoff and corrections through acceptance.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity actually used for eligible delivery activity and reconcile all supplier or phase overlap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery_power`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted prior-record research assessment (`accepted_existing_record_assessment`)

Count one matched versioned assessment package at dated recipient acceptance for its defined research purpose.

- Selected flow: Accepted prior-record medical biotechnology diagnostic evidence assessment
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `tan-2020-e1508-record`, `tan-2020-e1508-wiley`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_scope` | Dedicated study work | Assign direct tasks, attributable repeat work and report revisions to the same assessment scope. Subdivide the separately identifiable prior-record comparison, additional-data investigations and literature review by activity before allocating shared resources. | `tan-2020-e1508-record`, `ec-pef-2021` |
| `alloc_resources` | Shared physical exchanges | Use a causal physical driver matched to the asset, service and period, such as measured electricity, eligible active device-hours, measured compute time or occupied volume-time. Reconcile allocations to the source total. Support payments, record counts and result direction do not measure physical burden. | `ec-pef-2021` |
| `alloc_suppliers` | Shared provider and supplier facilities | Document what the study used and what a linked upstream dataset supplies. Remove duplicate direct or bundled resources. If the prior-record contribution or material resources cannot be partitioned, disclose the unresolved scope and withhold a complete inventory claim. | `tan-2020-e1508-record`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake_power | record_scope | intake_electricity | Meter and activity ledger | Site, voltage interface, meter boundary, interval, kWh and supported study share | Match actual readings or measured device usage to eligible work and reconcile site and phase overlap. | kWh | Each applicable interval | Scope definition and coverage preparation | Actual preparation sites | per reference flow | Meter evidence and dated activity coverage |
| cp_hosted_workspace | record_scope | hosted_research_workspace | Provider workspace usage ledger | Scope key, workspace key, service unit, region, active days and included resources | Verify active workspace days attributable to the research and match the supplier unit without collecting workspace contents. | workspace·day | Each eligible workspace day | Actual in-scope provision through delivery | Actual supplier region and provider users | per reference flow | Usage confirmation and supplier boundary |
| cp_analysis_power | cohort_assessment | analysis_electricity | Meter and equipment activity record | Site, interval, meter and supply scope, kWh, eligible work share and supplier coverage | Isolate the physically attributed study share and reconcile device, site and supplier records. | kWh | Each covered interval | Actual comparison and verification period | Actual performing sites | per reference flow | Meter or measured device evidence and reconciled ledger |
| cp_study_workstation | cohort_assessment | study_workstation | Verified asset and usage record | Asset identifier and configuration, eligible active hours, lifetime active hours and included supply | Verify the actual device and align eligible activity with an evidenced and compatible total active life. | Item(s) | Each relevant device | Use attributable to the comparison | Actual workstation sites | per reference flow | Asset history, active-life evidence and usage records |
| cp_hosted_compute | cohort_assessment | hosted_study_compute | Supplier workload ledger | Research scope key, instance type, region, allocated virtual processor count, hours and covered infrastructure | Check workload metadata against supplier usage and identify study-attributable runtime and overlaps. | vCPU·h | Each eligible workload period | Cover actual comparison and attributable corrections | Actual hosted region | per reference flow | Supplier usage and workload scope evidence |
| cp_hosted_storage | cohort_assessment | hosted_study_storage | Supplier occupancy record | Study key, region, service tier, occupied GB, elapsed hours, replication and included services | Match actual occupied-volume intervals to eligible study work and reconcile supplier-included copies. | GB·h | Each measured occupancy period | Attributable study storage through acceptance | Actual hosted region | per reference flow | Supplier usage logs and documented replication boundary |
| cp_delivery_power | assessment_delivery | delivery_electricity | Meter and delivery activity ledger | Site, interval, supply interface, metered kWh and attributable work | Reconcile provider handoff activity with physically evidenced electricity and exclude duplicate shares. | kWh | Each applicable interval | Report preparation and delivery corrections through acceptance | Actual provider delivery sites | per reference flow | Meter records and matching handoff activity |
| cp_acceptance | assessment_delivery | accepted_existing_record_assessment | Purpose, scope and acceptance record | Study key, provider, designated recipient, approved purpose, authorized prior record coverage, identifiable comparison, report version, outcome category and acceptance date | Match the accepted version and recipient evidence to the prior-record contribution and authorized purpose. Record only approved coverage metadata and links. | Item(s) | Once per accepted scope | Scoped research initiation through acceptance | Research provider and designated recipient | per reference flow | Matched version, receipt, acceptance and privacy-safe coverage proof |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_accepted_count` | accepted_existing_record_assessment | Count each separately scoped and accepted report package once using the eligible purpose and accepted version. A composite publication supplies at most one count for the identified comparison, with its separate scope and matched receipt verified. | cp_acceptance and matched accepted scope evidence | Accepted package count in Item(s) | `tan-2020-e1508-record`, `tan-2020-e1508-wiley` |
| `calc_shared_resource` | Shared resources | Multiply a measured total by the eligible physical driver divided by the positive total driver on the same resource and interval. Check that shares are between zero and one and reconcile the parts to the measured total. | Meter or supplier records and matched allocation driver | Attributed quantity in its exchange unit | `ec-pef-2021` |
| `calc_reference_inventory` | All inventory rows | Resolve shared and overlapping services before summing each compatible exchange. Divide attributed quantities by the positive matching accepted aggregate assessment count. For one accepted scope the denominator is 1 Item(s). Retain each exchange's numerator unit. | Reconciled exchange totals and the verified accepted assessment count | Exchange quantity per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_purpose | Authorized existing records | Verify permitted cohort coverage, record provenance and approved purpose for this comparison. Keep evidence free of individual records and underlying techniques. | Approved scope, authorization references and compatible coverage summary |
| dq_assessment | Defined original comparison | Identify the completed cohort comparison and separate it from literature review or use of newly produced evidence. Preserve aggregate outcome category, uncertainty and limits without clinical particulars. | Versioned assessment, approved aggregate coverage metadata and role evidence |
| dq_receipt | Delivered scope | Match the performing and receiving roles, approved purpose, accepted scope and version. Identify journal acceptance or actual commissioned recipient acceptance separately. | Dated recipient record and accepted version with scope linkage |
| dq_inventory | Physical quantities | Verify performing sites, time period, supplier and allocation coverage and actual resource evidence. Report material gaps. | Utility, asset, work and supplier records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Eligible prior-record research | Require an original and completed prior-record cohort comparison within medical biotechnology diagnostics research for rare noninfectious inherited conditions. Verify that additional-data investigations and literature-only tasks have been separated. | `unsd-cpc3-81144`, `tan-2020-e1508-record`, `oecd-frascati-2015` |
| `val_acceptance` | Version and receiving role | Require a dated acceptance that identifies or verifiably covers the declared prior-record assessment, the designated recipient and the version. Grants, author approval and general publication do not by themselves establish commissioned acceptance. | `tan-2020-e1508-record`, `tan-2020-e1508-wiley` |
| `val_disclosure` | Research and coverage evidence | Use authorized aggregate scope, period and coverage evidence only. Hold back person-level data, underlying study techniques, executable procedures, and clinical outcomes or decision guidance from the life-cycle package. | `tan-2020-e1508-record` |
| `val_inventory` | Physical quantities and completeness | Require finite nonnegative quantities, matching units and a positive accepted count before normalization. Verify physical attribution and supply boundaries. Disallow completeness if material activities, quantities or exchange identities remain unresolved. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of producing one accepted prior-record cohort comparison assessment in medical biotechnology diagnostics research |
| downstream_use | Model a scope-matched research service with compatible authorized coverage, resources and performing roles |
| allowed_use | Compare physical resource burdens of similarly bounded prior-record research assessments at equivalent scope and quality |
| excluded_use | Clinical decisions, diagnostic or laboratory guidance, individual outcomes, generation of new evidence, public health programs, and the wider publication or research program footprint |
| required_metadata | Reference qualifiers, approved purpose, aggregate scope and coverage, accepted version and date, role boundaries, work dates and sites, physical quantities and linked evidence |
| required_quality_disclosure | Authorization and evidence limits, scope exclusions, uncertainty, supplier and allocation coverage, unresolved exchanges and distinct retention requirements |
| update_trigger | Change in accepted scope, cohort window, permitted purpose, recipient, version, performing sites, supplier scope or material inventory |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81144 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 407](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407) | Includes diagnostics research in 81144 and distinguishes adjacent medical and public health research classes. |
| tan-2020-e1508-record | literature | [Tan et al., e1508, Minerva Access version of record, PDF pp. 2–3, 5–6 and 18](https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/aab8c9c0-64ed-5409-ac17-15a151cb6436/content#page=2) | Supports the completed existing-record comparison, consent and scope boundary, publication acceptance dates, contributors, research collaboration and funding disclosures. |
| tan-2020-e1508-wiley | literature | [Wiley, Tan et al. 2020, e1508, DOI 10.1002/mgg3.1508](https://onlinelibrary.wiley.com/doi/10.1002/mgg3.1508) | Establishes first publication of the matched article version and distinguishes its original prior-record contribution from separate work. |
| oecd-frascati-2015 | handbook | [OECD, Frascati Manual 2015, chapter 2](https://doi.org/10.1787/9789264239012-en) | Supports treatment of original systematic research as distinct from routine service. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3 and 4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports the functional unit, inventory boundary and physical allocation principles. Supplies no study-specific amounts. |
