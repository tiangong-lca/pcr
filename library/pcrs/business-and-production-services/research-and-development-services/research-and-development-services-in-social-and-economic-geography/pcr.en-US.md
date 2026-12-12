---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-social-and-economic-geography
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Comparative geographic research on access to civic services

## 1. Scope and Applicability

Use this PCR for a commissioned or grant-authorized study in social and economic geography that produces original comparative evidence of potential access to civic or community services. The research compares declared geographic areas and travel modes under consistent definitions, explains variation and limitations, and delivers aggregate findings with methods to the identified recipient or through an authorized release. A map, dataset or presentation can accompany the study. Count the research service as one output.

Price, Langford and Higgs of the University of South Wales published *Quantifying disparities in access to recreational opportunities by alternative modes of transport* on 4 January 2023. Their two cases compared potential access to sports facilities across Wales and to greenspace across Cardiff. Section 3 describes original network modelling with OpenTripPlanner, Python and PostGIS, followed by population-weighted aggregation. Section 4 reports differences in potential access across areas and modes, including wider 20-minute access to swimming pools by private transport across Wales than by the other modelled modes. The journal published the aggregate analysis for planners, researchers and other readers. UKRI lists the paper as an output of WISERD's ESRC award ES/S012435/1, led by Cardiff University with University of South Wales collaboration. The paper also acknowledges KESS 2 support. The grant ended in September 2024. The paper provides release evidence for the case. Formal grant acceptance and the physical research inventory require separate evidence.

The related UK Data Service record *Inequalities, Civic Loss and Well-Being, 2021–2023*, DOI 10.5255/UKDA-SN-857599, published metadata and documentation on 23 January 2025 for a 1 July 2021 to 30 June 2023 collection. Its geographic methodology describes an additional multimodal comparison covering a wider basket of services. App-based mobility surveys described for the broader project are separate from the place-based paper unless actual activity records establish an attributable contribution. WISERD's account of its November 2023 presentation to a Senedd committee attests to dissemination of the workstream. Neither the deposit nor the presentation proves that the journal article was separately commissioned or formally accepted by the funder.

CPC 3.0 subclass 81217 also covers other social and economic geography research, including cultural, environmental, population, rural, regional and urban geography. This PCR covers only the original comparative access research described here. Exclude routine mapping, data conversion and dashboard operation, provision of transport or the services observed, forecasts of transport demand or avoided trips, standalone policy advice, and individual or household inference. Apply the method to research service resource use. Use only non-disclosive aggregate geographic or activity evidence in datasets and documentation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-social-and-economic-geography |
| classification_refs | CPC 3.0 81217 Research and development services in social and economic geography, narrower scope |
| covered_products | Original authorized comparative research on how potential access to specified civic or community services varies across geographic areas and travel modes, with delivered aggregate findings and methods |
| excluded_products | Routine cartography or GIS operation, data supply on its own, transport or operation of the services studied, unrelated policy advice, individual or household inference, and other geography research routes |
| representative_product | One completed and released study comparing potential access to recreational services across areas and travel modes |
| production_route | Authorize comparison and assemble evidence → run and verify research analysis → disclose aggregate findings and methods and document handoff or release |
| market_state | Completed research service evidenced by delivery of final aggregate findings and methods to the named recipient or authorized release |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one original comparative social and economic geography study of potential access to civic or community services, with aggregate findings and supporting methods |
| How much | 1 completed and delivered study |
| How well | Document authorization, defined service categories, geographic coverage, comparable modes and thresholds, aggregation, input and model versions, coverage and uncertainty, and verifiable final handoff or authorized release |
| How long or cycle | From authorized study work through documented handoff or authorized release. Record grant, observation, activity and release periods separately. |
| reference_flow_link | completed_geography_study |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed comparative geographic research service on access to civic services |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Study authorization and producer; recipient or authorized release channel; geographic coverage and aggregate reporting scale; service categories and compared modes; time thresholds and model and input versions; observation and research dates; final release identifier and date; delivery and acceptance evidence as applicable; included producers and supplier scopes; limitations and material gaps |

The reference unit item corresponds to the Tiangong count unit `Item(s)` at factor 1. Record the qualifiers in foreground metadata or an equivalent data package field.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_study` | completed_geography_study | Number of items | item | Count once when the authorized study's original aggregate findings and methods are handed to the recipient or released through its authorized channel. Multiple areas, modes, drafts, versions, files and dissemination events do not increase the count. |
| `measure_energy` | input_electricity, analysis_electricity, delivery_electricity | Energy | kWh | Use electricity measurements or measured power integrated over logged operating time. Reconcile each supply and activity interval once. Convert with 1 kWh = 3.6 MJ where required by the matched upstream dataset. |
| `measure_field_transport` | field_rail | Passenger distance | pkm | Sum physically attributable research passenger distances by actual mode. Use rail passenger-kilometres for the specified rail exchange. Keep modelled travel and public mobility observations out of the resource quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented study authorization with the research question, study area, relevant service opportunities and intended analytical release or recipient |
| starting_condition_role | Existing network, service location, timetable and aggregate population inputs support research. Their use does not bring the operation or construction of the observed services into this foreground. |
| product_classification_scope | Authorized comparative geographic research, including attributable design, evidence preparation, model development and checks, aggregate analysis and delivery |
| recursive_input_rule | Reconcile collaborators and subcontractors under a single study key. Include distinct purchased inputs once and avoid a full upstream research service for an already counted component. |
| upstream_dataset_requirement | Match electricity, digital suppliers, physical travel, equipment and any other material exchange to actual service regions, periods, units and supplier coverage. Declare data-source use and model input processing separately from upstream physical quantities. |
| disclosure | State actual activity and supply geography, dates, aggregate reporting scale, release evidence, case or cohort basis, and the treatment of equipment, facilities, purchased services, omissions and shared resources. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_inputs` | prepare_evidence | Include research design and attributable preparation, harmonization and quality control of study inputs. Include actual research-only field or aggregate survey work only when directly needed for the selected aggregate comparison and evidenced. Describe reused data and state how any incremental third-party processing was covered. | `recreation-2023`, `ukds-857599`, `ec-pef-2021` |
| `sb_analysis` | model_compare | Include geographic computation, sensitivity and repeat runs, checking and aggregation carried out for the research. Reconcile distinct in-house and purchased computing. Keep simulated routes, transit schedules, catchment minutes, potential trips and facility use as research context. Exclude transport services and facility operations represented in the model. | `recreation-2023`, `ukds-857599`, `ec-pef-2021` |
| `sb_release` | verify_release | Include verification, preparation, necessary revisions and producer-side handoff of the aggregate package. Record release or receipt evidence separately from formal acceptance. Exclude post-delivery hosting, republication, subsequent policy implementation and downstream use. | `recreation-2023`, `ukri-es-s012435-1`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_evidence | Research design and geographic evidence preparation | required | Authorized research design, input preparation and any separately evidenced research-only collection | Define the comparison and prepare the supporting evidence | Evidence preparation attributable to the study |
| model_compare | Geographic modelling and comparison | required | Original comparative calculations across defined areas and modes | Run and check the geographic comparison | Modelled results for the same study |
| verify_release | Verification and delivery of aggregate research | required | Verify, prepare and hand off the aggregate study | Disclose aggregate findings and methods and reconcile final delivery | completed_geography_study |

### Process: Research design and geographic evidence preparation (`prepare_evidence`)

#### Inputs

##### Product flows

###### Input preparation electricity (`input_electricity`)

Record electricity used to scope the study, obtain, prepare and check source data and support evidenced collection at research sites.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Research-attributable metered or measured electricity for this stage divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_input_power`
- Sources: `ec-pef-2021`

###### Hosted digital questionnaire processing (`hosted_questionnaire`)

Include externally supplied questionnaire processing only if the attributable collection actually supported the aggregate comparison and the provider evidence defines the processed questionnaire unit. Check separately supplied hosting and equipment boundaries.

- Selected flow: Hosted digital questionnaire processing service
- Flow property / unit: Number of items / item
- Amount rule: Attributable supplier-recorded count of processed questionnaires divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_questionnaire`
- Sources: `ukds-857599`, `ec-pef-2021`

###### Research fieldwork by passenger rail (`field_rail`)

Include actual rail travel necessary for documented research-only field observations or checks if performed. Use a distinct compatible exchange for another actual mode. Keep participant travel, routine commuting and modelled journeys outside this row.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Actual rail passenger-kilometres attributable to the research divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_research_rail`
- Sources: `ec-pef-2021`

### Process: Geographic modelling and comparison (`model_compare`)

#### Inputs

##### Product flows

###### In-house modelling electricity (`analysis_electricity`)

Record electricity for actual research-side geographic processing, including test, repeat and sensitivity runs. Purchased compute and its electricity follow the provider boundary.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or allocated in-house electricity divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_power`
- Sources: `recreation-2023`, `ec-pef-2021`

###### Externally supplied CPU computation (`hosted_cpu`)

Include documented CPU processing purchased separately for the research. A matched upstream service must use the same CPU service configuration and duration basis. Reconcile included electricity, hardware, storage and data transfer.

- Selected flow: Hosted CPU computation service
- Flow property / unit: Virtual processor capacity and time / vCPU h
- Amount rule: Attributable virtual CPU-hours on the supplier's matched usage basis divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_cpu`
- Sources: `ec-pef-2021`

### Process: Verification and delivery of aggregate research (`verify_release`)

#### Inputs

##### Product flows

###### Verification and delivery electricity (`delivery_electricity`)

Record electricity for the producer's checks, report preparation, revisions and handoff. Separate verification runs already recorded under modelling.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered or measured electricity for this stage divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release_power`
- Sources: `ec-pef-2021`

###### Separately purchased digital storage through delivery (`release_storage`)

Include separately purchased temporary storage for the research package through handoff, when evidenced. Avoid overlap with storage bundled into compute service or with post-delivery archiving.

- Selected flow: Hosted digital storage service
- Flow property / unit: Data storage capacity and time / GB h
- Amount rule: Covered study gigabyte-hours on the matched provider basis divided by the matching positive delivered study count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release_storage`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed and delivered geographic study (`completed_geography_study`)

Record one study with its aggregate analysis and methods delivered to the identified recipient or through an authorized release.

- Selected flow: Completed comparative geographic research service on access to civic services
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_study`
- Sources: `unsd-cpc3-81217`, `ukri-es-s012435-1`, `recreation-2023`

Add other material exchanges as individually identified rows where they occur. These can include equipment provision and end-of-life, actual field consumables, purchased data preparation, service-specific network transfer, fuel, waste and direct emissions. Record upstream electricity generation, external platform equipment and operator energy within matched upstream boundaries. The historical sources support the research boundary. Obtain actual foreground quantities and ranges from study and supplier evidence.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_resource` | shared facility, device and supplier resources | Subdivide by measured study or stage first. For a shared resource, use a physically related measured driver with the same pool, provider, region and period as the total. Examples are measured load and logged operating time for workstations, and occupied storage integrated over time for a covered storage pool. Check assigned shares against the measured total and disclose unassigned amounts and sensitivity. Use staff time only where a measured physical relationship supports it. | `ec-pef-2021` |
| `alloc_deliverables` | research outputs, suppliers and mixed workstreams | Count analysis, methods files and dissemination copies of the same study once. Separate independently supplied policy work, software products, surveys and other studies by attributable work before allocating any remaining shared pool. Reconcile supplier records with in-house and consortium inventories. Award value, publication counts, analysed population and modelled trips are not physical allocation drivers. Treat unresolved material attribution as a gap. | `ukri-es-s012435-1`, `recreation-2023`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Identify an individual case with one study key and all related project and release records. To construct a representative dataset, define the covered intake cohort before examining outcomes. Reconcile studies to final handoff, closure without delivery or documented exit from the route. Retain evidenced eligible work up to these events, including failed runs, failed delivery attempts and revisions. Record such activity separately where possible. Count failed or exited studies as zero completed outputs. Report open studies separately and defer a representative result until the cohort is reconciled.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_input_power | prepare_evidence | evidence preparation electricity | meter and activity records | supply site and period, supply boundary, kWh or measured power and logged duration, research stage and allocation share | Record direct metering or integrate measured device loads over logged time and reconcile covered site totals. | kWh | each covered meter period | authorized design and evidence preparation | actual research operating sites | per reference flow | measurement or meter records, time and allocation reconciliation |
| cp_questionnaire | prepare_evidence | hosted processing of study questionnaires | aggregate provider record and study scope | processed questionnaire count, supplier, covered tenancy and period, activity unit and service inclusions | Match documented upstream service and tally to collection used in the aggregate comparison. Keep raw survey responses and mobility traces outside the dataset. | item | each applicable supplier period | actual research-only collection | actual supplying provider and region | per reference flow | aggregate provider tally, attribution and scope reconciliation |
| cp_research_rail | prepare_evidence | research rail travel | aggregate research travel and operator evidence | mode, cumulative eligible passenger-distance, research purpose and attributable share | Verify actual fieldwork travel against records of transport use and distance. Aggregate before reporting and remove any overlap with a purchased field service. | pkm | each covered research travel period | research-only fieldwork through closure | actual travel supply region | per reference flow | research purpose, mode and distance evidence |
| cp_analysis_power | model_compare | in-house model and data-processing electricity | meter, device load and run records | site, supply period, study run identifiers, kWh or measured load and duration, covered hardware and allocation share | Reconcile metered or measured power over actually run workloads and retry intervals. Separate purchased compute and other stages. | kWh | each covered meter period | actual modelling and test intervals | research compute sites | per reference flow | run logs, measured loads or metering, and non-overlap evidence |
| cp_hosted_cpu | model_compare | purchased CPU computation | supplier usage records | study job key, provider and region, instance class and basis, vCPU entitlement and runtime or supplier vCPU-hour total, coverage exclusions | Reconcile the recorded supplier usage to actual runs and measured resource shares, using a scale and configuration consistent with its upstream inventory. | vCPU h | each usage period | covered research simulations and reruns | actual supplier and region | per reference flow | provider records and covered service configuration |
| cp_release_power | verify_release | verification and delivery electricity | meter and stage records | supply site and period, kWh or measured load and duration, stage and attributed share | Reconcile reported producer-side electricity to verification, drafting, revisions and handoff activities. | kWh | each covered meter period | verification through delivery or closure | actual preparation and handoff sites | per reference flow | meter or device measurements and stage reconciliation |
| cp_release_storage | verify_release | purchased temporary storage | supplier usage records | study allocation, provider region, capacity basis, period, accounted bytes and durations, included infrastructure | Integrate measured or accounted capacity across covered intervals and match the provider's GB definition and service boundary. | GB h | each covered usage period | package preparation through handoff or closure | actual storage provider and region | per reference flow | usage statement, compatible capacity basis and non-overlap evidence |
| cp_study | verify_release | reference output and disposition | authorization, final methods and aggregate results, dated evidence of delivery or released output | study key, authorization ID and producer, recipient or authorized channel, package ID and dates, methods and aggregate scope, final disposition | Reconcile documented authorization, final study and release or receipt proof. Record formal acceptance where independently documented and count each delivered study once. | item | each study and disposition | authorization through handoff, closure or exit | research producer and identified recipient or authorized release channel | per reference flow | dated matching evidence, status records and deduplication |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_studies | all inventory rows | Sum the attributable quantity for each distinct exchange across the covered case or reconciled cohort. Divide once by the positive count of qualifying delivered studies from the same scope. The normalized reference output is one item. | cp_study and supported exchange records | exchange quantity per reference flow | `recreation-2023`, `ec-pef-2021` |
| allocate_pool | shared resources | Multiply the covered pool total by the study's measured share of the physically relevant driver in that same pool and period. Verify that the denominator includes all jointly served uses. Reconcile attributed amounts, unassigned use and the total before normalization. | measured pool total and underlying driver records | attributable exchange quantity for the study or cohort | `ec-pef-2021` |
| rail_passenger_distance | field_rail | Sum actual mode-specific leg distances multiplied by eligible passenger count and the evidenced research share. Aggregate without retaining personal or itinerary details in the delivered inventory. | cp_research_rail | study rail passenger-kilometres | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_geographic_comparison | geographic evidence and analysis | Document source and network vintages, model configuration and version, common study area and time assumptions, service definitions, handling of missing or unreachable locations, geographic aggregation and weighting, and sensitivity to mode, threshold and scale. Publish only non-disclosive aggregate descriptions and state limitations on inference. | versioned method description, aggregate output and input provenance, aggregate comparison checks and sensitivity summary |
| dq_release | completed_geography_study | Verify that the authorized comparative study, final aggregate findings and methods, and release or recipient evidence refer to the same output. Distinguish observation, award, production and release dates and formal acceptance when available. | dated authorization, release or receipt, final study identifier and disposition records |
| dq_inventory | all inventory rows | State for each material resource whether it was measured, allocated, absent on evidence or unresolved. Match supplier coverage, physical units, time and place. Check material omissions, uncertainty, sensitivity and duplicate use of resource pools. | meter, run, activity and supplier records, allocation and coverage reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_original_access` | completed_geography_study | Verify original comparison of potential access to defined civic or community services across geographic areas and travel modes, reproducible methods at the aggregate reporting boundary, and documented delivery. Reject a routine map or an individual inference as the reference output. | `unsd-cpc3-81217`, `ukri-es-s012435-1`, `recreation-2023`, `ukds-857599` |
| `vr_denominator` | reference output and collection | Verify the study key, distinct positive delivered count, actual production boundary and matching scope of resource numerator and output denominator. Reject additional counts for parallel maps, release copies or briefings. | `recreation-2023`, `ec-pef-2021` |
| `vr_resource_boundary` | all inventory rows | Check electricity, purchased computing and storage, actual field and questionnaire activity and other material exchanges against supplier and physical activity records. Reject transport quantities inferred from modelled access, resource amounts inferred only from fees and unsupported zeroes or default ranges. Retain material unresolved gaps explicitly. | `recreation-2023`, `ukds-857599`, `ec-pef-2021` |
| `vr_disclosure` | dataset and accompanying evidence | Check that published metadata and supporting evidence use aggregate, non-disclosive reporting. Exclude household or participant records, full small-area identifiers, granular journeys, protected files and targeting outputs. | `recreation-2023`, `ukds-857599` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground life-cycle inventory of a completed comparative geographic research service on potential access to civic services |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Environmental modelling of comparable original geographic research services with aligned evidence, modelling and release boundaries and matched supplier coverage |
| excluded_use | Physical operation of the observed services or transport, generalized GIS production, individual access or health inference, policy targeting, and modelled transport impacts or avoided journeys |
| required_metadata | Reference qualifiers, final delivery or authorized release proof, study scope and disposition, site and supplier coverage, method and aggregate output scope, outcome count, dates and sources |
| required_quality_disclosure | Case or reconciled cohort, completeness, actual stage and resource coverage, allocation method, geography and period matches, uncertainty, material omissions and unresolved identities |
| update_trigger | Changed access comparison scope or release obligation, or materially changed field collection, supply topology, computing, storage or data preparation resources |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81217 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 409, subclass 81217. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=409 | Coverage of research and development in social and economic geography |
| ukri-es-s012435-1 | official_guidance | UKRI Gateway to Research, WISERD Civil Society: Changing perspectives on Civic Stratification and Civil Repair, ES/S012435/1, award header, organisations and publications entry for Price (2023). https://gtr.ukri.org/project/30F7609F-6DC1-4BD3-8362-102DC88799BA?fetchSize=25&pn=3&selectedSortOrder=DESC&selectedSortableField=title | Award, lead and collaborator, closure and attribution of the research paper |
| recreation-2023 | literature | Price, A., Langford, M. and Higgs, G. (2023), Quantifying disparities in access to recreational opportunities by alternative modes of transport, Case Studies on Transport Policy 11, 100949, pp. 1, 3–10, sections 3 and 4, and acknowledgements, DOI 10.1016/j.cstp.2023.100949. https://pure.southwales.ac.uk/ws/portalfiles/portal/10401742/1_s2.0_S2213624X23000032_main.pdf | Published example of original comparative geographic research with aggregate results, research stages and funding disclosures |
| ukds-857599 | dataset | Higgs, G., Langford, M. and Price, A. (2025), Inequalities, Civic Loss and Well-Being, 2021–2023, UK Data Service 10.5255/UKDA-SN-857599, Coverage and Methodology and Access and Administration metadata. https://reshare.ukdataservice.ac.uk/857599/ | Related project activities, place-based comparison method, collection and deposit dates, and access limitations |
| wiserd-senedd-2023 | literature | WISERD, WISERD research presented at the Senedd, 13 December 2023, account of the 30 November presentation. https://wiserd.ac.uk/news/wiserd-research-presented-at-the-senedd/ | Corroboration of policy-facing dissemination of the related workstream |
| ec-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I sections 3.2, 4.5 and 4.6.5. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Functional unit, allocation hierarchy and foreground data-quality principles |
