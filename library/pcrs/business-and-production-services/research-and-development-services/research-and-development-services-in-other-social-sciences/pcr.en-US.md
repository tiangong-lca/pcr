---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-social-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Original comparative cohort population projection research services

## 1. Scope and Applicability

Use this PCR for an externally supplied research contribution that investigates an unresolved question about the future composition of a defined population. The provider uses already collected data available for authorized aggregate use, carries out original cohort-based demographic analysis and delivers one separately identifiable package for recipient acceptance. The package contains a declared base scenario, at least one materially distinct comparison scenario, cohort-level aggregate results, versioned input and assumption references, quality checks and limitations. The recipient and provider must be distinct organizations. A newly resolved demographic question can qualify when the underlying method is established. Record the specific uncertainty and the research activity that addresses it. Scheduled statistics updates, mechanical reruns and simple extrapolation fall outside this scope.

In the 2 April 2015 edition of *The Future of World Religions: Population Growth Projections, 2010–2050*, Pew Research Center credits the Age and Cohort Change project of the International Institute for Applied Systems Analysis (IIASA) for the technical projection calculations, model development and contributions to input standardization. Pew used those calculations in its published base and comparison scenarios. The edition identifies Pew's own data, editing and dissemination work separately. The COHORT final report corroborates IIASA's collaboration with Pew and the actual research output. The Wittgenstein Centre's retrospective identifies the grant and its population-dynamics purpose. The example demonstrates actual receipt and use of a defined research contribution covering a 2010 baseline and a 2050 horizon, with country and territory scope specified by the edition. Appendix A distinguishes directly modeled places from small territories represented by other estimates and identifies 2005–2010 as the baseline migration observation period. Other input observation windows and source versions depend on the underlying series. The historical example leaves private delivery contents, contractual or financial acceptance, resource quantities and inventory boundaries unverified. Religious affiliation appears in this example only as an aggregate population classification.

CPC 3.0 subclass 81219 includes demography alongside other social sciences. This PCR covers only the original comparative projection service defined above. Exclude census and survey fieldwork, production of pre-existing input records, routine statistics and education services, spatial planning or geography research (81217), epidemiological exposure or disease-risk research (81143), healthcare, interpretive religious or theological scholarship, operational policy delivery, and general publishing or independent licensing of research originals. Geographic strata and aggregate demographic mortality assumptions may delimit the projection. The primary question must concern cohort population change.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-social-sciences |
| classification_refs | CPC 3.0 81219 Research and development services in other social sciences, narrower scope |
| covered_products | Externally supplied original comparative cohort population projection research for one declared scope, delivered as a versioned, recipient-accepted evidence package |
| excluded_products | Census and survey production, routine statistics and education, adjacent research categories and downstream activities listed in section 1 |
| representative_product | One accepted original comparative cohort population projection package containing base and comparison scenario results and supporting evidence |
| production_route | Define the research scope → prepare authorized aggregate inputs → conduct and check original comparative analysis → deliver the versioned package for acceptance |
| market_state | Supplied research service at documented acceptance by the distinct recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce and deliver an original comparative cohort population projection research package to the distinct recipient |
| How much | 1 accepted projection package for one independently scoped research deliverable |
| How well | Deliver the base and comparison scenarios with common scope or declared exceptions, traceable input versions and assumptions, quality checks, uncertainty and limitations, and a durable recipient acceptance record matching the package version |
| How long or cycle | From provider initiation of the scoped research to recipient acceptance. Record the observation window, projection baseline and horizon, and actual production and acceptance dates separately. |
| reference_flow_link | accepted_projection_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted original comparative cohort population projection package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Provider and distinct recipient; deliverable scope and unresolved question; population and cohort definitions; included geography and exclusions; aggregate observation window and input versions; projection baseline and horizon; base and comparison scenario identifiers and assumptions; deliverable version and acceptance evidence; study-specific supplier roles and inventory coverage; aggregate-use permissions and limitations |

The native reference unit Item(s) has conversion factor 1 for this count. An explicitly distinct tranche counts separately only if it has its own agreed research scope, complete base and comparison deliverables, identifiable burden and recipient acceptance. Country tables, cohorts, scenario runs, publication copies and replacement versions for the same scope do not increase the count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_package_count` | accepted_projection_package | Number of items | Item(s) | Count each unique accepted scope once using the matching package version and recipient record from cp_acceptance. A corrected version for the same scope replaces the prior version. |
| `measure_electricity` | preparation_electricity, modeling_electricity, handoff_electricity | Energy | kWh | Use measured or physically attributed delivered electricity by site and phase. Convert 1 kWh to 3.6 MJ where the linked dataset requires it. Reconcile device, whole-site and supplier readings before normalization. |
| `measure_compute` | hosted_projection_compute | Virtual processor time | vCPU·h | Sum attributed allocated virtual processors multiplied by recorded runtime in hours within the supplier's documented service boundary. Run count, billing total and physical processor time cannot substitute for this measure. |
| `measure_storage` | hosted_projection_storage | Occupied data volume over time | GB·h | Sum occupied decimal GB multiplied by measured hours over intervals and apply only evidenced replication outside the supplier's unit boundary. Quota or instantaneous file size alone is insufficient. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A distinct recipient agrees to a defined comparative cohort research contribution and existing observations are available for authorized aggregate use. |
| starting_condition_role | Treat the agreed scope and existing population observations as starting conditions. Include the provider's research-specific selection, authorized preparation and analysis. |
| product_classification_scope | Original comparative cohort population projection research for an external recipient through recorded acceptance |
| recursive_input_rule | Use one study identifier across provider and partners. Link a purchased modeling or research component once and reconcile tasks and exchanges against the provider inventory for the exact component and version. Internal transfers use stage identifiers within the same scope. |
| upstream_dataset_requirement | Verify technology, geography, period, service unit and supplier scope before linking power, equipment, hosting, materials or treatment. State infrastructure, energy, replication, cooling or other material components already represented by each supplier. |
| disclosure | Record provider and recipient roles, observed and modeled windows, phase and site coverage, supplier scope and resource gaps. Show where the declared handoff ends and identify any separately required retention. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_prepare` | scope_preparation | Include research-specific scoping, permissions, selection, receipt and harmonization of authorized aggregate observations and checks for comparability and coverage. Exclude the original production of census, survey and administrative records. Include only any incremental extraction or preparation purchased or performed for this scope. | `pew-2015-projection-methods`, `unsd-cpc3-81219` |
| `sb_model` | projection_analysis | Include the provider's design, adaptation, checked base and comparison scenarios, verification, corrections and unsuccessful or repeated runs attributable to the accepted scope. Record the analytic contribution and supplier boundaries explicitly when recipient and provider share a project. | `pew-2015-projection-report`, `pew-2015-projection-methods`, `cordis-cohort-241003` |
| `sb_handoff` | acceptance_handoff | Include provider-side checks, documentation, approved transfer and revisions through recipient acceptance, and actual material disposition in this interval. Exclude unrelated recipient data work, layout, publicity and subsequent public distribution, downstream policy action and independent post-acceptance applications. Disclose any post-acceptance retention required by the service terms separately. | `pew-2015-projection-report`, `ec-pef-2021` |
| `sb_exchange` | all covered phases | Keep observed population values, projected populations, demographic rates, grant amounts and service fees outside the physical exchange totals. Account for actual research resources with matched units and evidence. The research geography does not determine the geography of electricity or hosted services. | `pew-2015-projection-methods`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| scope_preparation | Scope definition and aggregate input preparation | required | From agreed study initiation | Define unknowns and scope, approve aggregate intake and prepare inputs | Preparation record linked to accepted study scope |
| projection_analysis | Comparative cohort projection analysis | required | Across base and comparison scenarios and provider corrections | Produce and check original scenario analysis and preserve versioned evidence | Run and review records linked to accepted study scope |
| acceptance_handoff | Versioned handoff and recipient acceptance | required | Through documented acceptance of the scoped contribution | Verify deliverables, transfer approved evidence, track dispositions and obtain acceptance | accepted_projection_package |

The cards identify specific exchanges to investigate. For material exchanges actually present, record attributable data transfer and documented network service use, licensed analytical service, dedicated room or travel service, externally supplied printing, heating and cooling, other equipment and materials, and distinct treatment streams as applicable, with a separate card and evidence for each verified exchange. Establish optional activities with records and distinguish demonstrated absence from unmeasured activity. Match service coverage before adding a provider's underlying physical exchanges to foreground totals.

### Process: Scope definition and aggregate input preparation (`scope_preparation`)

#### Inputs

##### Product flows

###### Preparation electricity (`preparation_electricity`)

Include attributable electricity for research-specific preparation at confirmed low-voltage interfaces.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum eligible measured or physically attributed electricity at preparation sites.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_preparation_power`
- Sources: `ec-pef-2021`

### Process: Comparative cohort projection analysis (`projection_analysis`)

#### Inputs

##### Product flows

###### Modeling electricity (`modeling_electricity`)

Include confirmed low-voltage electricity used for provider-operated modeling and checks outside hosting supplier coverage.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum eligible measured or physically attributed modeling electricity by site and separate supplier-covered demand.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_modeling_power`
- Sources: `ec-pef-2021`

###### Attributed modeling workstation (`modeling_workstation`)

Include the use share of a provider-operated desktop workstation's production only when documented and outside a linked service or infrastructure dataset.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: For each physical workstation multiply its count by eligible active device hours divided by evidenced total lifetime active hours. Keep actual operating electricity separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation`
- Sources: `ec-pef-2021`

###### Purchased hosted projection compute (`hosted_projection_compute`)

Include actual virtual compute service bought for projection workloads within the evidenced service scope.

- Selected flow: Hosted virtual compute instance service
- Flow property / unit: Virtual processor time / vCPU·h
- Amount rule: Sum verified allocated vCPU and runtime products for eligible jobs by instance and provider region.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_compute`
- Sources: `ec-pef-2021`

###### Purchased hosted projection storage (`hosted_projection_storage`)

Include actual separately covered persistent storage provision for eligible research evidence, files and versions.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum eligible occupied volume-time by site and account for replication once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_storage`
- Sources: `ec-pef-2021`

### Process: Versioned handoff and recipient acceptance (`acceptance_handoff`)

#### Inputs

##### Product flows

###### Handoff electricity (`handoff_electricity`)

Include confirmed low-voltage electricity attributable to final review, approved transfer and acceptance corrections.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum eligible measured or physically attributed electricity by handoff site, reconciled against earlier phases and linked services.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handoff_power`
- Sources: `ec-pef-2021`

###### Handoff paper (`handoff_paper`)

Include this grade of paper when used for the provider's in-scope review or delivery and outside a third-party print dataset.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum measured net mass or derive it using sheet count, sheet area and documented grammage for the actual grade.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted original comparative projection package (`accepted_projection_package`)

Record one version-matched accepted scope from the provider to the distinct recipient.

- Selected flow: Accepted original comparative cohort population projection package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `pew-2015-projection-report`

##### Waste flows

###### Separately discarded office paper (`discarded_handoff_paper`)

Include this separately tracked stream when actually discarded during in-scope review and handoff.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Use weighed or records-based attributable paper mass and document the receiving treatment route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_disposition`
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | single deliverable and separate scope | Assign measured dedicated activity, corrections and failed runs directly to the research scope that caused them. Treat the documented scenarios and evidence formats as parts of that scope. For distinct deliverables, subdivide by traceable activity first. | `pew-2015-projection-report`, `ec-pef-2021` |
| `alloc_shared` | shared sites, assets and services | For residual shared exchanges, use a causal physical driver covering the same equipment, sites and period, such as measured task energy, occupied area-time for shared room services, device-hours within documented lifetime activity or workload telemetry for the relevant provider unit. Record the numerator and denominator, reconcile the parts to the total and assess sensitivity where the choice matters. Scope and procurement records identify work and supplier coverage. Grant totals, price, publication pages and country counts provide no physical allocation basis. | `ec-pef-2021` |
| `alloc_reuse` | inputs, software and reused evidence | Carry forward scope-matched attributable share where a documented shared study asset serves multiple independent deliverables. Include actual adaptation and operation for this service. Keep routine source data generation and unrelated historical development outside the foreground. If allocation or supplier overlap remains unresolved, flag the affected inventory and withhold a completeness claim. | `pew-2015-projection-methods`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_preparation_power | scope_preparation | preparation_electricity | Meter and activity ledger | site, meter boundary, supply interface, interval, kWh, eligible share | Capture meter readings and reconcile phase-level attribution with device or site activity records. Deduplicate intervals and apply supported physical shares. | kWh | Each measured interval | Scope initiation to prepared input freeze, including corrections assigned to this phase | Actual preparation sites | per reference flow | Meter calibration or utility record and activity log |
| cp_modeling_power | projection_analysis | modeling_electricity | Meter and activity ledger | site, meter boundary, supply interface, interval, kWh, activity and supplier coverage | Reconcile provider-operated modeling consumption with site meters and supplier exclusions. Assign attributable intervals once across phases. | kWh | Each measured interval | Eligible analysis and corrections through acceptance | Actual local modeling sites | per reference flow | Meter and run logs and scope reconciliation |
| cp_workstation | projection_analysis | modeling_workstation | Asset register and usage logs | asset identifier, configuration, eligible active hours, lifetime active hours, linked dataset scope | Verify asset identity and lifetime hours and link attributable use logs. Sum verified asset production shares by configuration. | Item(s) | Per asset and study scope | Eligible analysis through acceptance | Actual provider-operated workstation sites | per reference flow | Asset and activity register with lifetime and supplier evidence |
| cp_hosted_compute | projection_analysis | hosted_projection_compute | Provider workload ledger | study key, instance class, region, allocated vCPU, start and stop, supplier coverage | Export workload telemetry and reconcile it to provider service scope. Sum vCPU multiplied by hours for eligible jobs including attributable retries. | vCPU·h | Each eligible job | Actual compute intervals through acceptance | Actual hosted region | per reference flow | Job logs, service specifications and usage reconciliation |
| cp_hosted_storage | projection_analysis | hosted_projection_storage | Provider storage ledger | study key, region, occupied GB, interval, replication, provider unit | Export occupied-volume intervals and confirm included copies against supplier terms. Sum occupied GB multiplied by elapsed hours without duplicating included replicas. | GB·h | Each measured interval | In-scope occupancy through acceptance | Actual hosted region and service tier | per reference flow | Usage export and provider replication description |
| cp_handoff_power | acceptance_handoff | handoff_electricity | Meter and activity ledger | site, meter boundary, supply interface, interval, kWh, eligible share | Reconcile review and transfer with electricity records across stages and supplier boundaries. Deduplicate intervals and apply supported physical shares. | kWh | Each measured interval | Final review, corrections and transfer through acceptance | Actual provider handoff sites | per reference flow | Meter records, handoff activity and boundary reconciliation |
| cp_paper | acceptance_handoff | handoff_paper | Material use record | paper grade, mass or sheets, sheet area, grammage, job and supplier scope | Weigh or reconcile print job counts with the actual material specification. Sum net mass used by grade and reconcile waste and delivery. | kg | Per eligible print job | Review and handoff through acceptance | Actual provider print site | per reference flow | Grade specification, count or mass record and print job evidence |
| cp_paper_disposition | acceptance_handoff | discarded_handoff_paper | Waste disposition record | paper grade, weight, allocated study share, date, receiver and route | Weigh or reconcile verified disposition mass to segregated collection records. Sum attributable transfer mass without duplicate collection and treatment accounting. | kg | Per disposal transfer | Actual disposition through acceptance | Generating site and documented receiver | per reference flow | Waste transfer record and weighed mass or justified share |
| cp_acceptance | acceptance_handoff | accepted_projection_package | Versioned handoff and recipient record | scope key, provider, recipient, geographic and cohort coverage, observation and projection windows, scenarios, version, quality review, acceptance date and evidence | Match recipient confirmation or equivalent durable acceptance to the scoped deliverable and version using an aggregate-safe index. Count one qualifying accepted scope, reconciling copies and replacements. | Item(s) | Each proposed acceptance | Agreement through accepted handoff | Performing organizations and recipient handoff | per reference flow | Matched recipient record, versioned contents index and approved access record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_scope_count` | Accepted scoped output | Count eligible unique accepted scope keys with a matching accepted version once. A rejected or incomplete package contributes no accepted output. | cp_acceptance and verified deliverable records | Accepted output count in Item(s) | `pew-2015-projection-report` |
| `calc_shared_share` | Shared physical activities | Multiply a finite shared quantity by the eligible evidenced driver divided by the positive matching total driver. Use the same boundary and unit for both driver values. Shares must fall within zero and one and reconcile to the source total across the included and separately attributed activity. | Meter or supplier total and matched causal activity ledger | Attributed exchange in its physical unit | `ec-pef-2021` |
| `calc_hosted_usage` | Purchased compute and storage | Sum allocated vCPU multiplied by hours for eligible jobs and separately sum occupied decimal GB multiplied by elapsed hours for eligible intervals. Count each supplier-covered instance, interval and replica once. | cp_hosted_compute and cp_hosted_storage | vCPU·h and GB·h per eligible scope | `ec-pef-2021` |
| `calc_per_reference_flow` | All physical exchanges | Divide each attributable total by the positive count of matched accepted packages after subdivision or allocation. For one accepted package the denominator is 1 Item(s). Retain each exchange's numerator unit. A zero accepted count precludes per-package reporting for that scope. | Matched accepted scope count and reconciled attributed exchange totals | Exchange quantities per 1 accepted package | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_projection | Research contribution | Distinguish observed inputs from scenario outputs. Document cohort and geographic comparability, assumption changes, source gaps, quality checks and uncertainty. | Versioned aggregate source index, assumptions, scenario coverage, limitations and check results |
| dq_provenance | Source authorization and disclosure | Verify permissions for aggregate analysis and handoff. Use aggregate-safe evidence references and suppress restricted details. | Authorization ledger and review of use, disclosure risk and scope |
| dq_roles_and_acceptance | Provider and recipient | Identify who performed each material task and preserve distinct receipt and acceptance evidence for the exact scope and version. Public use alone does not establish contractual or financial acceptance. | Scope agreement, role register, handoff receipt and recipient acceptance record |
| dq_resources | Physical inventory | Document study and physical site dates, upstream match, allocation evidence, material omissions and actual disposition. Record missing or unmatched services and amounts as gaps. | Reconciled meter, asset, supplier, delivery and disposition records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Research category | Require a documented novel demographic question or inference, a defined aggregate cohort population and geographic scope and at least one substantive comparison to a base scenario. Route a separate census, healthcare, epidemiological, education, spatial planning or routine statistics service elsewhere. | `unsd-cpc3-81219`, `oecd-frascati-2015`, `pew-2015-projection-methods` |
| `val_acceptance` | Reference flow and package | Require an identifiable provider contribution, distinct recipient, matched deliverable version and documented recipient acceptance. Reject duplicate versions, copies and scenario runs as separate outputs for the same scope. | `pew-2015-projection-report`, `cordis-cohort-241003` |
| `val_evidence` | Aggregate evidence | Require authorized input provenance, population and cohort coverage, observation and modeled windows, quality checks and limitations. Keep restricted records, executable demographic reproduction instructions and individual attributes outside the LCA evidence package. | `pew-2015-projection-methods` |
| `val_reconciliation` | Inventory and completeness | Verify nonnegative, finite quantities and compatible units, attributable scope and positive count for normalization. Check duplicate physical exchanges across stages, providers and services. Reject completeness claims with unresolved material quantities, supplier coverage or identities. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of production and accepted handoff of one original comparative cohort population projection research package |
| downstream_use | Model the scoped contribution as a purchased research service after verifying scope, geography, quality and supplier coverage |
| allowed_use | Compare resource burdens of similarly bounded research packages after checking observation and projection coverage and methodology comparability |
| excluded_use | Forecasting populations, assessing people, interpreting religious beliefs, evaluating health or policy outcomes, and claiming performance of census, publishing or unrelated research services |
| required_metadata | Reference qualifier set, site and supply periods, provider and recipient role boundary, acceptance and deliverable version, record sources and inventory links |
| required_quality_disclosure | Observation versus modeled values, provenance and limitations, shared burden and supplier coverage, gaps, data quality and any separate retention |
| update_trigger | Change in accepted research scope or reference count, population or projection definition, provider site or supplier coverage, or evidence affecting material inventory |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81219 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 409](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=409) | Includes demography in the broader other social-science research subclass. |
| pew-2015-projection-report | literature | [Pew Research Center, 2 April 2015, The Future of World Religions, pp. 21 and 183–185](https://assets.pewresearch.org/wp-content/uploads/sites/11/2015/03/PF_15.04.02_ProjectionsFullReport.pdf#page=21) | Credits the IIASA provider's separate contribution and shows recipient use in an identified edition with base and alternative scenarios. |
| pew-2015-projection-methods | literature | [Pew Research Center, 2 April 2015, Appendix A, Projection Method, Assumptions and Disclaimers](https://www.pewresearch.org/religion/2015/04/02/appendix-a-methodology-2-3/) | Establishes the actual contribution and geotemporal coverage, and distinguishes historical inputs, modeled scenarios and limitations. |
| cordis-cohort-241003 | official_guidance | [European Commission CORDIS, COHORT final report, grant 241003, standalone description and outcomes](https://cordis.europa.eu/project/id/241003/reporting) | Identifies IIASA as coordinator and reports the completed cohort projections and Pew collaboration. |
| wic-2022-cohort | literature | [Wittgenstein Centre, Report of Activities 2018–2022, p. 31, Past ERC Grant](https://www.wittgensteincentre.org/Jacomo/upload/about/wic_report_2022.pdf#page=31) | Corroborates COHORT grant identity and the population dynamics and projection research purpose, including other work outside the service scope. |
| oecd-frascati-2015 | handbook | [OECD, Frascati Manual 2015, chapter 2](https://doi.org/10.1787/9789264239012-en) | Supports distinction between original R&D and routine statistical work. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3 and 4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports functional unit and system boundary, inventory quality and allocation principles. Supplies no study-specific amounts. |
