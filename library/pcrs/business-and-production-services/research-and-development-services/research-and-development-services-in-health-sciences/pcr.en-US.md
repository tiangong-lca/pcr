---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-health-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in health sciences

## 1. Scope and Applicability

This PCR covers an original retrospective public-health epidemiological comparison of the relationship between ambient heat or cold and an aggregate population health outcome. A named research provider addresses a defined uncertainty using authorized existing observations and performs the comparison on permitted aggregate series. The work package must have its own authorized scope, documented comparison, versioned findings and uncertainty, and delivery and acceptance evidence from a named authorized recipient. CPC 3.0 subclass 81143 includes epidemiology, public health and other health-sciences R&D. This PCR covers the narrower temperature–health research service. See `un-cpc3-health-sciences` and `oecd-frascati-2015`.

Gasparrini and colleagues, including researchers affiliated with the London School of Hygiene & Tropical Medicine (LSHTM) and UK Health Security Agency (UKHSA), completed a retrospective small-area comparison of both heat- and cold-related all-cause mortality risks in England and Wales for 2000–2019. The July 2022 article reports separate heat and cold estimates, uncertainty and limits on interpretation. The work had several funding sources, including NIHR200909 through the Health Protection Research Unit in Environmental Change and Health, a partnership of LSHTM, UKHSA, University College London and the Met Office. UKHSA participated in the research and subsequently used the publication as evidence in the environmental hazards and deprivation section of its 2025 health inequalities report, reference 12. The published article and the later report establish public delivery and downstream use. Verify any contractual acceptance of the exact deliverable and any package-level price separately. See `gasparrini-temperature-health-2022`, `ukhsa-research-record-2022`, `lshtm-hpru-partners-2023` and `ukhsa-health-inequalities-2025`.

The article reports that the Office for National Statistics (ONS) supplied previously collected records under a specific research agreement for preparation of the local aggregate series. The ONS response FOI/2022/4329 distinguishes those restricted source records from separately available aggregate statistical outputs. This PCR covers the attributable preparation of the permitted aggregate series from existing observations, as performed by the research provider or a separate supplier within the authorized scope. Inventory evidence uses only aggregate resource and authorization attestations. Exclude original death registration and weather or health data collection, routine monitoring and statistical production, forecasting and alert operations, direct care, general ecology or meteorological research, infectious-disease or biomedical research, and grant-wide activities beyond the separately scoped package. See `gasparrini-temperature-health-2022` and `ons-mortality-data-access-2022`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-health-sciences |
| classification_refs | CPC 3.0 81143, narrower original retrospective population health comparison for ambient heat or cold |
| covered_products | One separately scoped, completed, delivered and accepted original epidemiological research package comparing ambient temperature exposure and an aggregate population health outcome using authorized existing observations |
| excluded_products | Original health registration and observation collection, routine statistical monitoring, forecasts and alert operation, direct care, general ecology or meteorological studies, infectious-disease or biomedical research, and the whole supporting grant |
| representative_product | Accepted ambient-temperature and population-health epidemiological research package |
| production_route | Authorized research scope → prepare and verify permitted aggregate inputs → complete the comparison and document uncertainty → deliver, accept and close the work package |
| market_state | Distinct research service with a named provider and authorized recipient, separately identifiable work and a versioned accepted deliverable |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver completed original research on a defined relationship between ambient heat or cold and an aggregate population health outcome |
| How much | One separately scoped, completed and accepted research package with a recorded deliverable version |
| How well | Document the research uncertainty, temperature comparison, covered population, place and observation period, authorized aggregate basis, completed analysis, findings and limitations, and recipient acceptance |
| How long or cycle | From package authorization and attributable preparation through delivery, acceptance and attributable closeout up to the declared inventory cut-off |
| reference_flow_link | accepted_temperature_health_rd |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted ambient-temperature and population-health epidemiological research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Authorized scope and package identifier; named provider and contributing partners and authorized recipient; original research question and temperature comparison; aggregate health outcome and observation coverage; evidence of permission and permitted aggregation; versioned completed analysis with its uncertainty and limitations; delivery and dated version-linked acceptance; actual supply interfaces and operating period and inventory cut-off |

Use the recipient’s dated acknowledgement or equivalent authorized closeout tied to the delivered version. For a contract requiring formal acceptance, use its contractual sign-off. Reconcile corrections, iterations, figures, papers and additional public uses to the same package when they deliver the same authorized work. A public paper or a later citation belongs in the evidence record as a distinct event.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_temperature_health_rd | Number of items | Item(s) | Count 1 Item(s) using cp_acceptance for one separately scoped, completed, delivered and accepted package. Match acceptance to the actual deliverable version. |
| package_basis | All inventory exchanges | Accepted package count | Item(s) | Normalize each attributable exchange to the declared reference flow. Preserve the exchange numerator unit, actual site or supplier interface and collection interval. |
| energy_basis | preparation_grid_electricity, analysis_grid_electricity | Net calorific value | MJ | Convert delivered electricity from kWh to MJ using 1 kWh = 3.6 MJ after reconciling the actual meter, workload interval and supplier inclusions. |
| hosted_usage_basis | secure_workspace_use, batch_compute_use, managed_storage_use | Workload activity matched to supplier inventory | workspace-h, CPU-core-h, or GB·h as applicable to the row | Keep each service and unit distinct. Record actual workspace or job use and evidenced retention. Match the service configuration and unit to its upstream inventory and separate shared utilization from contracted capacity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized, individually scoped original temperature–health comparison using existing observations with approved aggregate input scope, provider, recipient and completion criteria |
| starting_condition_role | Foreground begins with attributable preparation and access for the authorized package and ends at delivery, acceptance and attributable closeout within the inventory cut-off |
| product_classification_scope | CPC 3.0 81143 narrowed to delivered original retrospective epidemiological comparison of ambient temperature and population health using permitted aggregates |
| recursive_input_rule | Link inventory for a matching subcontracted research or digital service at its actual interface once. Where no matching dataset is available, disaggregate attributable operations and reconcile the supplier and research-provider boundary. |
| upstream_dataset_requirement | Match actual type, period, region, interface and supplied unit. For reused data, distinguish project-specific preparation, workspace and retention from original data production. For hosted services, identify which operational energy, facility overhead and capital burdens the linked dataset covers. |
| disclosure | State the authorized research scope, aggregate data roles, provider and recipient responsibilities, period and real operating locations to a permissible resolution, separate delivery and acceptance, interface attribution, boundaries, unresolved material data, and cut-off. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_aggregate | Preparation and access for aggregate inputs | Include separately evidenced package-caused resource use for obtaining, preparing, checking, transferring or holding the permitted aggregate inputs. Include project-specific aggregate series preparation once across the contributing providers. Keep original observation and registration activities and routinely maintained source collections outside this research inventory. Record evidence of the allowable aggregate boundary without disclosing records or access procedures. | gasparrini-temperature-health-2022; ons-mortality-data-access-2022; ghgp-product-standard-2011 |
| boundary_analysis | Original comparison and reporting | Include attributable analytical work, verification, uncertainty assessment, revisions, recipient handoff and closeout. Include consumed resources from unsuccessful runs and rework caused by the scoped package. Distinguish the observation coverage from the actual dates and locations of the research work. | gasparrini-temperature-health-2022; oecd-frascati-2015; ghgp-product-standard-2011 |
| boundary_downstream | Publication and subsequent use | Keep editorial publication, formal acceptance, subsequent citation and recipient implementation as separate evidence. Include attributable delivery work within the package boundary. Exclude downstream surveillance, policy implementation, care and unrelated grant work. Treat epidemiological outcomes, estimates and uncertainty as deliverable evidence. Keep funding and access fees in the accounting record and use physical or activity records to quantify the associated services. | ukhsa-research-record-2022; ukhsa-health-inequalities-2025; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_aggregate_inputs | Authorized aggregate input preparation and access | required | Every modeled package, with applicable preparation, transfer and workspace identified by aggregate activity evidence | Receive or prepare the analysis-ready aggregate series and verify the authorized input boundary | per declared reference flow |
| analyze_deliver_close | Comparative analysis, delivery and closeout | required | Every modeled package, including the resource use of applicable review, delivery and closeout activities | Complete original research, document findings and uncertainty, deliver the versioned work, verify acceptance and close the inventory | per declared reference flow |

Screen the actual provider and suppliers for material package-specific data transfers, independently supplied preparation, attributable office heat, dedicated equipment or a documented share of shared equipment, required work travel, hardware retirement and other waste. Add separate, physically specific exchanges with causal evidence wherever these activities actually occur. Quantify independently supplied aggregate preparation through a compatible upstream inventory or evidenced constituent activity once. Represent energy inside a matched service boundary or separately at its actual delivery interface. Establish absence with evidence and disclose missing applicable quantities and identities as gaps. The historic research report establishes work stages and results. Actual foreground records establish material activities and amounts.

### Process: Authorized aggregate input preparation and access (`prepare_aggregate_inputs`)

#### Inputs

##### Product flows

###### Grid electricity for aggregate preparation (`preparation_grid_electricity`)

Apply to electricity at the research provider's actual metered interface for attributable preparation and access work outside a linked supplier service.

- Selected flow: Grid electricity delivered at the aggregate preparation site
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use the attributable interval electricity after eliminating overlap with analytics loads, submetered loads and electricity covered by a procured service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_electricity`
- Sources: `gasparrini-temperature-health-2022`; `ghgp-product-standard-2011`

###### Procured managed secure research workspace use (`secure_workspace_use`)

Apply where an external provider delivers a separately evidenced managed secure workspace for access to or preparation of permitted aggregates. Use only aggregate records of workspace activity and service scope.

- Selected flow: Managed secure research workspace service
- Flow property / unit: Active workspace time / workspace-h
- Amount rule: Sum attributable, non-duplicated active workspace hours for the matched configuration and interval. Include reserved idle time only where the inventory represents actual dedicated capacity and documents its physical attribution separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_workspace`
- Sources: `ons-mortality-data-access-2022`; `ghgp-product-standard-2011`

### Process: Comparative analysis, delivery and closeout (`analyze_deliver_close`)

#### Inputs

##### Product flows

###### Grid electricity for analysis and delivery (`analysis_grid_electricity`)

Apply to the research provider's metered electricity for the actual analytical, verification, delivery and closeout work outside a linked supplier service.

- Selected flow: Grid electricity delivered at the analysis site
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Quantify attributable electricity by disjoint meter and interval, including evidenced failed or repeated work caused by the package.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_analysis_electricity`
- Sources: `gasparrini-temperature-health-2022`; `ghgp-product-standard-2011`

###### Separately procured batch CPU computing (`batch_compute_use`)

Apply only for a distinct supplied batch CPU service with a compatible upstream dataset and documented use. Delimit provider energy, facility overhead and equipment coverage before linking it.

- Selected flow: Batch CPU computing service
- Flow property / unit: Allocated CPU core time / CPU-core-h
- Amount rule: Sum the product of allocated cores and evidenced occupied hours by compatible service configuration, including attributable repeated or unsuccessful work. Keep actual and virtual core bases distinct.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch_compute`
- Sources: `gasparrini-temperature-health-2022`; `ghgp-product-standard-2011`

###### Separately procured digital storage (`managed_storage_use`)

Apply to separately evidenced procured storage used during preparation, analysis and attributable retention through the cut-off, where it is outside the linked workspace or batch computing inventory.

- Selected flow: Managed digital storage service
- Flow property / unit: Stored data volume over time / GB·h
- Amount rule: Sum the average attributable occupied GB multiplied by hours for each matched interval. Use the supplier's stated decimal capacity basis and include replicated quantities only in accordance with its documented accounting boundary.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_storage`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted epidemiological research package (`accepted_temperature_health_rd`)

Use a version-linked acceptance record and a separately bounded authorized comparison. Count the completed and accepted package once and consolidate revisions and publications of that same package. Record public dissemination and subsequent use separately.

- Selected flow: Accepted ambient-temperature and population-health epidemiological research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `gasparrini-temperature-health-2022`; `ukhsa-health-inequalities-2025`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_interfaces | Shared preparation, workspace, compute, storage and equipment | Separate dedicated work and remove resources already included in the linked upstream service. Attribute residual common resources with a causal physical driver on the same interface and period, such as verified workload energy, active workspace occupancy for time-related loads, or occupied capacity-time for storage. Apply shared equipment on a documented share of lifetime use. Reconcile usage by provider and interface to the corresponding measured or supplier total and disclose the driver, denominator and uncertainty. | ghgp-product-standard-2011 |
| allocation_outputs | Heat and cold results, reports and separately bounded outputs | Assign resources for outputs within one authorized scope to its single accepted package. For distinct accepted work packages, subdivide dedicated activities before sharing any remaining joint resource on a justified physical basis. Keep fees, funding, outcome counts, numbers of figures and counts of data records outside allocation weights. Omit credits for avoided outcomes or downstream policy use. | gasparrini-temperature-health-2022; ukhsa-health-inequalities-2025; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_preparation_electricity | prepare_aggregate_inputs | Electricity for incremental aggregate preparation and access | Meter and authorized aggregate activity summaries | Package and approved aggregate scope, actual interface and interval, kWh, preparation duty and overlap flags | Match aggregate preparation activity to metered energy or independently supported power and time, and reconcile shared and supplier-covered loads. | kWh | Each compatible meter or workload interval | Authorized package preparation through delivery of analysis-ready inputs | Actual provider metering interface | per declared reference flow | Verified meter or load evidence, reconciliation and traceable workload scope |
| cp_workspace | prepare_aggregate_inputs | Managed secure research workspace | Aggregate supplier usage and service scope statement | Approved scope, package, provider, actual supply region at the permitted resolution, workspace configuration, aggregate active hours by period, any separately documented reservation and included services | Reconcile attributable workspace use to provider totals and document any separate dedicated capacity and overlap with other services. Keep operational access details out of the inventory. | workspace-h | Each qualifying provider reporting interval | Package-specific preparation and access activity | Actual workspace supplier boundary | per declared reference flow | Supplier scope, time evidence and check for overlap or reserve allocation |
| cp_analysis_electricity | analyze_deliver_close | Electricity for attributable analysis and delivery | Meter and aggregate workload summaries | Package, report stage and interval, site electricity interface, kWh, allocated work, interval overlaps and supplier coverage | Reconcile attributable metering or verified power and time across analysis, review, delivery and closeout. Separate supplier-covered use. | kWh | Each compatible meter or workload interval | Analysis through attributable closeout | Actual provider metering interface | per declared reference flow | Meter reconciliation, workload evidence and overlap check |
| cp_batch_compute | analyze_deliver_close | Separately supplied batch CPU activity | Aggregate workload and supplier scope summaries | Package, supplier, region, configuration, actual occupied hours, allocated cores, core basis, period, included energy and equipment scope | Deduplicate attributable job activity and reconcile summary totals, including retries and failed work, to a compatible supplier inventory per core-hour. | CPU-core-h | Each compatible workload reporting interval | Authorized analysis, verification and revisions | Actual batch computing supplier interface | per declared reference flow | Matched physical or virtual core basis, supplier system boundary and confirmed activity |
| cp_storage | analyze_deliver_close | Separately supplied attributable storage | Aggregate occupancy and retention summaries | Package, supplier, region, service configuration, attributable occupied GB by period, interval hours, replication boundary and applicable retention end date | Match actual average occupied volume and retention time to the supplier storage accounting basis, and reconcile any included or duplicate burden. | GB·h | Each consistent storage reporting interval | Preparatory storage through attributable retention within the cut-off | Actual storage supplier interface | per declared reference flow | Occupancy evidence, matched capacity unit and retention record |
| cp_acceptance | analyze_deliver_close | Completed, delivered and accepted research package | Authorized brief, aggregate completion record, delivery receipt and recipient acknowledgement or contract sign-off | Package ID, authorized question and parties, actual aggregate coverage, output ID and version, reported uncertainty and limitations, delivery and acceptance dates and evidence | Match the authorized brief and completed work to the exact version, recipient receipt and dated acceptance. Reconcile copies, amendments and public dissemination to that same work package. | Item(s) | Once per accepted package | Authorization through acceptance and declared inventory closeout | Research provider, suppliers and authorized recipient | per declared reference flow | Version-linked authorization and acceptance, documented comparison and completed work |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | preparation_grid_electricity, analysis_grid_electricity | Sum attributable electricity in kWh by disjoint meter interface and compatible intervals for each process, then multiply by 3.6 to obtain MJ. Trace any shared share to its physical driver and exclude supplier-covered amounts. | cp_preparation_electricity; cp_analysis_electricity | MJ per declared reference flow, separately by actual interface | ghgp-product-standard-2011 |
| calc_hosted_usage | secure_workspace_use, batch_compute_use, managed_storage_use | Sum disjoint attributable workspace hours. Separately sum allocated cores multiplied by occupied hours for each compatible compute configuration and average occupied GB multiplied by hours for each compatible storage interval. Reconcile actual and reserved or replicated amounts to the matched accounting boundary. | cp_workspace; cp_batch_compute; cp_storage | workspace-h, CPU-core-h, or GB·h per declared reference flow by supplying interface | ghgp-product-standard-2011 |
| calc_delivery | accepted_temperature_health_rd | Count one accepted versioned package per authorized research scope using its matched completion, delivery and acceptance evidence. Match every inventory numerator to that one reference denominator. | cp_acceptance | 1 Item(s) per declared reference flow | gasparrini-temperature-health-2022; ukhsa-health-inequalities-2025 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | Original work and acceptance | Verify the separately scoped original question, permitted aggregate basis, covered comparison and completed work, and version-linked acceptance. Distinguish observed period, period of research operations, and cut-off. | Authorized scope and parties, research deliverable, and dated evidence of completed delivery and acceptance |
| dq_interface | All material services and electricity | Confirm the actual provider, region at a permitted resolution, delivered interface, unit, recording interval and allocation basis. Distinguish measured data, supported estimates and unresolved material identities or quantities. | Aggregate metering, workload, supplier coverage and allocation evidence tied to the package |
| dq_disclosure | Inventory records and supporting evidence | Use authorized aggregate resource records and attestations. Exclude case-level records, identifying data, detailed access procedures and infrastructure security details from inventory evidence. Disclose health-result uncertainty separately from life-cycle inventory uncertainty. | Aggregate coverage and disclosure review, system boundary and uncertainty record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | Scope, completion and accepted output | Verify original retrospective epidemiological work on ambient heat or cold and population health, the permitted aggregate series, and one completed and accepted versioned delivery. Distinguish recipient acceptance from funder acknowledgement, editorial acceptance and later citation. Verify one Item(s) for the research package, with each inventory exchange normalized per declared reference flow. | un-cpc3-health-sciences; gasparrini-temperature-health-2022; ukhsa-health-inequalities-2025; oecd-frascati-2015 |
| validate_attribution | Preparation, analysis and supplier activity | Reconcile quantities and overlap at the actual interval and provider interface, including failed work and attributable closeout. Match electricity unit conversion and each supplied service's activity basis to its upstream inventory. Confirm that missing material data or exchange identifiers remain inconclusive and that a documented absence is evidenced. | ons-mortality-data-access-2022; ghgp-product-standard-2011 |
| validate_exclusions | Source collection, funding, outcomes and downstream work | Verify that original source collection, routine monitoring, forecast operation, patient care and downstream implementation remain outside the package. Check that health estimates, observed outcomes, funds and fees appear in their respective evidence records, with inventory amounts derived from actual attributable exchanges. | gasparrini-temperature-health-2022; ukhsa-research-record-2022; ukhsa-health-inequalities-2025; ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Secondary inventory dataset per accepted original ambient-temperature and population-health epidemiological research package |
| downstream_use | Procurement or institutional research inventory for comparable original retrospective epidemiological services |
| allowed_use | Compare only equivalent questions, permitted aggregate coverage, deliverable and acceptance criteria, and life-cycle boundaries |
| excluded_use | Health advice, epidemiological method replication, forecast operations, estimates of avoided health outcomes, patient-care footprints and proxy inventories for a whole grant |
| required_metadata | Authorized scope, provider and recipient, aggregate coverage, observation and operating periods, delivery and acceptance facts, supply regions and boundaries at a permitted resolution, attribution and inventory cut-off |
| required_quality_disclosure | Aggregate evidence coverage, source and supplier boundaries, allocation drivers, units, exclusions, unresolved material identities or amounts, and separate research and inventory uncertainty |
| update_trigger | Changed scope, permitted aggregate coverage, actual research activity, recipient acceptance basis, supplier footprint boundary, compute or storage configuration, or material evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-health-sciences | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407), PDF p. 407, subclass 81143 | Establishes the broader health-sciences subclass, which includes epidemiology and public health R&D. |
| gasparrini-temperature-health-2022 | literature | [Gasparrini et al., The Lancet Planetary Health 6(7), e557–e564, July 2022](https://researchportal.ukhsa.gov.uk/files/34660985/Gasparrini2022Small_AreaAssessmentOfTemperature_RelatedMortalityRisksInEnglandAndWalesLancetPlanetHealth.pdf#page=1), DOI 10.1016/S2542-5196(22)00138-3, pp. e557–e558 Summary and affiliations, pp. e559–e563 Results and Discussion, p. e563 Data sharing and Acknowledgments | Documents completed comparative research on heat and cold, aggregate results and uncertainty, restricted existing ONS source evidence and project funding. It supplies research boundary evidence while leaving resource quantities and contractual acceptance to foreground records. |
| ukhsa-research-record-2022 | official_guidance | [UKHSA research record for the July 2022 publication](https://researchportal.ukhsa.gov.uk/en/publications/small-area-assessment-of-temperature-related-mortality-risks-in-e/), Citation and Funding Information | Corroborates authorship, DOI, the completed output and co-funding including NIHR200909. |
| lshtm-hpru-partners-2023 | official_guidance | [LSHTM HPRU in Environmental Change and Health Annual Conference](https://www.lshtm.ac.uk/newsevents/events/hpru-in-environmental-change-and-health-annual-conference-0#funding), Funding section | Identifies the four HPRU partners and the research unit’s public-health policy remit. |
| ons-mortality-data-access-2022 | official_guidance | [ONS FOI/2022/4329, LSOA aggregated daily all-cause mortality data](https://www.ons.gov.uk/aboutus/transparencyandgovernance/freedomofinformationfoi/lsoaaggregateddailyallcausemortalitydata), 18 August 2022, request and response | Names the exact article and agreement and distinguishes restricted source records from available aggregate statistical outputs. It leaves the actual project resource footprint and access infrastructure unestablished. |
| ukhsa-health-inequalities-2025 | official_guidance | [UKHSA, Health inequalities in health protection report 2025](https://www.gov.uk/government/publications/health-inequalities-in-health-protection-report/health-inequalities-in-health-protection-report-2025#environmental-hazards), Environmental hazards / Deprivation and reference 12 | Establishes later public-health use of the exact research in a separate UKHSA report. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), sections 2.5–2.20 | Supports criteria for original R&D, including a defined uncertainty and systematic documented work. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Supports the service reference unit, attributable boundary, physical allocation, primary records and separation of inventory from avoided-impact claims. |
