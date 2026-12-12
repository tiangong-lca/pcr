---
pcr_id: pcr.business-and-production-services.research-and-development-services.interdisciplinary-research-and-development-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Interdisciplinary research and development services

## 1. Scope and Applicability

Use this PCR for a commissioned pre-intervention field research campaign in an existing outdoor public space. The shared question asks how spatial and seasonal thermal conditions relate to older adults' thermal perception, use of the space and perceived sociability. The research team designs a novel, systematic and uncertain investigation, links physical observations and engineering simulation to a structured social-science survey by declared locations and time windows, and delivers a single integrated result. Retain the analysis method and enough evidence for reproducibility or transfer under applicable data safeguards. See `oecd-frascati-2015` and `unsd-cpc3-rd-2025`.

The Barrendain intervention area in Beasain, Spain, is a documented configuration. The KALELAGUN researchers combined seasonal questionnaires, weather measurements from a nearby official station matched to the survey periods, and microclimate simulations. The study interpreted the relationships jointly. Its simulations provided relative spatial estimates, with no full quantitative validation at pedestrian locations. The sponsor-backed design guide and Beasain's use of it for the first pilot establish a path from joint research to a public output. They supply no foreground quantities or private client acceptance records for an LCA dataset. See `serra-barrendain-2026`, `ehu-kalelagun-guide` and `beasain-barrendain-pilot-2025`.

A separately ordered routine survey, an engineering simulation with neither social-science analysis nor a joint research question, and a bundle of independent discipline reports fall outside this PCR. Also exclude construction, routine monitoring, standalone consulting, and research originals independently created for sale without a prior commission. Observed associations belong to the study baseline. Subsequent construction, long-term site operation, prospective cooling, changes in social outcomes, and avoided burdens are outside the research-service inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.interdisciplinary-research-and-development-services |
| classification_refs | CPC 3.0 81300, narrower scope within interdisciplinary R&D services. |
| covered_products | Commissioned pre-intervention outdoor public-space campaigns integrating physical environmental research, microclimate simulation and structured research on older adults' experiences and use. |
| excluded_products | Single-field R&D, routine tests or surveys, parallel discipline services, standalone design consulting, construction, own-account R&D originals and licensing. |
| representative_product | One accepted integrated result package from a baseline microclimate and older-user field campaign. |
| production_route | Commission and common protocol → linked environmental and survey fieldwork → simulation and joint analysis → verified delivery and client acceptance. |
| market_state | Research service completed on documented acceptance of the commissioned package. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the commissioned interdisciplinary baseline field research and deliver its integrated result. |
| How much | 1 item, one accepted campaign result package. |
| How well | The accepted version contains the environmental and survey methods, site and time linkage, an integrated analysis with known limitations, and the deliverable manifest. Verify the client's agreed quality and completeness criteria. |
| How long or cycle | One commissioned baseline campaign from approval of the common scope through client acceptance, including attributable rework. Record the actual dates and field windows. |
| reference_flow_link | `accepted_campaign` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted interdisciplinary public-space baseline campaign result package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commission and campaign identifiers, research question and uncertainty, site and condition before intervention, population and survey method, observation periods and spatial units, station and any on-site instrument provenance, model version and validation level, linkage method and paired-data coverage, report version and component manifest, quality criteria and client acceptance date, service start and resource-accounting end dates, provider and upstream scope. |

Record qualifiers in dataset metadata or equivalent records. A site visit, survey response, simulation run, chapter, file copy, or submission attempt never establishes an additional accepted package. Report materially different exposure coverage, research questions and promised checks as different configurations before comparing per-item results.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_campaign | Number of items | item | 1 item = one complete accepted campaign result package. The display alias item equals the public reference unit Item(s) at factor 1. Verify commission, package and acceptance in cp_acceptance. |
| energy_conversion | field_electricity; analysis_electricity | Energy | kWh | Use metered energy intervals. Integrate logged power over time only for the evidenced load and interval. Keep the original units and use 1 kWh = 3.6 MJ where conversion is required. |
| travel_basis | field_car; field_rail | Transport activity | vehicle-km or passenger-km as declared on the row | For car use actual attributable vehicle distance once per vehicle leg. For rail use actual passenger distance. Use matching upstream datasets and occupancy treatment. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Commissioned baseline campaign with agreed scope, joint research question, existing public site, archived site configuration, field access conditions and client acceptance criteria. |
| starting_condition_role | Starting record for attribution of planning, field work, analysis and delivery. Existing public space is the subject of research. |
| product_classification_scope | Narrower commissioned integrated research service within CPC 3.0 81300. |
| recursive_input_rule | Represent an externally procured R&D contribution at its supplier delivery interface with one explicit upstream link. Where supplier activity is directly inventoried, reconcile scope and suppress overlapping aggregated inputs. |
| upstream_dataset_requirement | Record separately linked supply burdens for electricity, purchased transport, consumed materials, waste treatment, attributable equipment and applicable supplier services with compatible scope and units. Disclose any unavailable significant link. |
| disclosure | Name commissioning and acceptance evidence, provider scope, research sites and baseline dates, upstream coverage, observed judgements versus measured and simulated fields, and the end of attribution at acceptance. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_research | whole campaign | Include protocol design, field visits and recruitment activity, acquisition of environmental evidence, survey preparation and collection, linked analysis, simulations, verification, package assembly and delivery through documented acceptance. Include attributable unsuccessful visits and reruns. | oecd-frascati-2015; serra-barrendain-2026; ghgp-product-standard-2011 |
| boundary_existing_site | existing site and observations | Treat existing structures, vegetation, users' routine presence and background weather as baseline conditions. Include project activity at the site and project-induced participant travel when within the service scope and evidenced. Include dismantling and resulting waste from project-only temporary equipment when applicable. | serra-barrendain-2026; ghgp-product-standard-2011 |
| boundary_gate | accepted_campaign | End attribution at the accepted baseline package. Exclude later deployment and construction, subsequent independent research and client use, and projected environmental and social benefits or avoided burdens. | ehu-kalelagun-guide; beasain-barrendain-pilot-2025; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| field | Commission, common protocol and field evidence | required | Every in-scope campaign | Plan and acquire temporally and spatially linkable environmental and structured social evidence. | Per reference flow |
| analysis | Engineering simulation and integrated analysis | required | Every in-scope campaign | Process evidence, compare model and survey findings and explain discrepancies and uncertainty. | Per reference flow |
| acceptance | Package and client acceptance | required | Every in-scope campaign | Verify joint findings, retain evidence and obtain acceptance of one complete package. | Per reference flow |

### Process: Commission, common protocol and field evidence (`field`)

#### Inputs

##### Product flows

###### Field electricity (`field_electricity`)

Include measured electricity for project-controlled logging, instrument charging or other field operations where present. Public station readings are provenance evidence; they do not charge all station electricity to the campaign.

- Selected flow: Electricity at the field equipment supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attribute and sum disjoint field meter or charging intervals tagged to the campaign.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field_power`
- Sources: `ghgp-product-standard-2011`

###### Field passenger-car transport (`field_car`)

Include passenger-car legs caused by field operations or commissioned visits where purchased or represented by a compatible transport dataset.

- Selected flow: Passenger-car transport service
- Flow property / unit: Transport activity / vehicle-km
- Amount rule: Reconcile route and distance by unique vehicle leg, including campaign returns where applicable. Apply the attributed share for shared legs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghgp-product-standard-2011`

###### Field passenger rail transport (`field_rail`)

Include attributable rail legs for research personnel or additional participant attendance required by the campaign when this mode is used.

- Selected flow: Passenger rail transport service
- Flow property / unit: Transport activity / passenger-km
- Amount rule: Sum actual distance per passenger for recorded rail legs using the attributed share.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghgp-product-standard-2011`

###### Survey form paper (`field_paper`)

Include paper consumed by printed survey forms where used, including test forms and attributable spoilage.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Reconcile issues and usable returns by paper specification. Weigh or convert sheet count using recorded sheet area and grammage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_consumables`
- Sources: `ghgp-product-standard-2011`

###### Field primary battery (`field_alkaline_cell`)

Record this supply only when the project consumes this battery type. Maintain separate rows for other chemistries and form factors actually used.

- Selected flow: AA alkaline primary battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count consumed AA alkaline cells from the issue and return record, including attributable invalid field visits.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_consumables`
- Sources: `ghgp-product-standard-2011`

###### Attributable field logger (`field_logger`)

Include the upstream equipment share where a project-controlled logger is deployed. Keep electricity apart from equipment manufacture.

- Selected flow: Portable temperature data logger
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Apply documented campaign logger-hours divided by evidenced serviceable logger-hours for the stated device scope.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field_equipment`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Waste flows

###### Discarded survey form paper (`field_paper_waste`)

Record discarded survey form paper sent to the documented treatment from the campaign. Records kept for evidence are not discard events.

- Selected flow: Waste uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Sum measured net mass from the field sorting and handover records.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghgp-product-standard-2011`

###### Spent field primary battery (`field_alkaline_waste`)

Record separate spent AA alkaline cells, using the actual transfer or storage status and treatment route.

- Selected flow: Spent AA alkaline primary battery
- Flow property / unit: Mass / kg
- Amount rule: Reconcile returned spent cells with measured net mass or measured batch mass per cell and segregated waste records.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghgp-product-standard-2011`

### Process: Engineering simulation and integrated analysis (`analysis`)

#### Inputs

##### Product flows

###### On-premises analysis electricity (`analysis_electricity`)

Include computing and directly attributable support electricity for modelling, survey data processing, joint analysis and delivery preparation. Record electricity for final package handling here where it shares the same meter.

- Selected flow: Electricity at the analysis equipment supply point
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured dedicated energy and physically attributed shared energy for completed, failed and repeat jobs. Apply the declared meter boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ghgp-product-standard-2011`

###### Purchased cloud compute (`analysis_cloud_cpu`)

Include outsourced CPU instance time when used. Record the actual instance class and provider region and carry provider-covered electricity and hardware in the upstream service scope.

- Selected flow: Virtual CPU computing service
- Flow property / unit: Computing activity / vCPU-hour
- Amount rule: Sum dedicated or attributable provider vCPU-hours from the actual campaign job and billing records. Do not convert vCPU-hours directly to electricity without measured supplier evidence.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `ghgp-product-standard-2011`

###### Attributable analysis workstation (`analysis_workstation`)

Include the upstream manufacturing share when a project-controlled desktop workstation supplies the analysis. Add other actually used equipment by specific device where material.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Apply the documented campaign workload time share across evidenced workstation serviceable hours using compatible device scopes.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_equipment`
- Sources: `ghgp-product-standard-2011`

### Process: Package and client acceptance (`acceptance`)

#### Outputs

##### Product flows

###### Accepted interdisciplinary public-space baseline campaign result package (`accepted_campaign`)

Count the integrated package only when client acceptance links the field evidence, simulation, structured survey analysis and joint interpretation to the same commissioned scope and version.

- Selected flow: Accepted interdisciplinary public-space baseline campaign result package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `unsd-cpc3-rd-2025`; `serra-barrendain-2026`

Keep one atomic exchange per row. Field electricity, travel modes, supplies, waste and compute equipment in the inventory cards are conditional on actual activity. Add separate specific rows for other material exchanges actually present, including other transport modes, cloud accelerator time or a supplier service. Deduplicate resources across participants, field and analysis teams, subcontractors and client-facing publication. Record substantiated absences and disclose unresolved coverage.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_joint_service | all inventory rows | Charge dedicated work and attributable rework to the integrated campaign. The environmental dataset, survey evidence, simulations and report components are part of the single delivery. If another independent contracted output shares resources, subdivide work and meter scopes first. | ghgp-product-standard-2011; serra-barrendain-2026 |
| allocate_shared | field and analysis inventories | For resources shared with another campaign or activity use measured subdivision or a demonstrated physical driver from the same geography, accounting period and resource pool. For field power and compute use energy by task first, then physically supported workload and duration; for journeys use campaign-specific legs or documented shared-distance attribution; for consumables use issue-and-return quantities by job; for equipment use serviceable capacity-time. Reconcile project, other-use and unallocated shares to the same total, including metered idle or shared support load where included. Document material remainder and applicable limits. | ghgp-product-standard-2011 |
| allocate_supplier | field and analysis inventories | Use compatible transport and supplier service datasets with declared scope. Where the provider representation includes fuel, electricity, cooling or hardware, omit duplicate associated quantities from the foreground model. Use evidence of actual project consumption or a justified applicable proxy; a price share, respondent count or presumed future benefit alone does not establish a physical driver. | ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_field_evidence | field | paired environmental and social evidence | field records | site and location key, timestamp and time zone, station source and instrument ID where used, measured variables, survey protocol version, anonymised respondent or session key, exposure and missing data flags | Link environmental and survey records using documented site and time rules; retain instrument QA, station spatial limits and control of protected participant data. | observation and response | Each field session | All declared windows including gaps | Defined public-space zones and matched stations | per reference flow | Field notes, station extract dates, sampling and consent records, protected linkage log |
| cp_field_power | field | field electricity | meter record | meter ID, circuit scope, start and end readings, time interval, device inventory, campaign job tag, other loads | Submeter project-controlled devices or reconcile logged charging energy to the supplying meter with the same interval. | kWh | Each meter interval or charge session | Entire campaign including setup, return and rework | Project-controlled field locations and charging sites | per reference flow | Meter checks, readings, nested-meter reconciliation and uncertainty |
| cp_travel | field | attributable field travel | route record | journey ID, date, purpose, transport mode and vehicle configuration, origin and destination, distance and evidence, person count, benefiting job IDs, return leg | Reconcile journey records to tickets, trip logs or odometer. Document additional journeys caused by research and deduplicate shared vehicle legs. | vehicle-km or passenger-km by mode | Each journey leg | All attributable journeys, including failed visits | Field, collection, participant and provider routes where applicable | per reference flow | Route receipts, log cross-checks, attribution record and return-leg coverage |
| cp_consumables | field | consumed supplies | stock issue record | material specification, issue and return counts, campaign tag, measured mass or sheet size and grammage, spoiled amount | Reconcile issues less usable returns for each item against stock and site logs, including trials and discarded units. | kg or item by row | Each issue, return and count | Planning and all field work | Field and supply issue sites | per reference flow | Weigh records, store ledger, product specification and stock reconciliation |
| cp_waste | field | actual field waste | waste record | waste type, measured net mass or batch weight and count, storage or transfer record, treatment route, job identifier | Weigh segregated streams, cross-check transfer entries and record quantities held at gate. | kg | Each stocktake or transfer | Setup through closeout of the accepted campaign | Field stores and waste contractor interfaces | per reference flow | Scale or waste record, custody record, unresolved route disclosure |
| cp_compute | analysis | on-premises computing and packaging electricity | metering and job record | meter and host IDs, grid region, job ID, interval, kWh or timestamped power, job class and uptime, idle and ancillary load coverage, retries | Match campaign job windows to meter readings. Use measured energy first. Reconcile measured shared loads on the same interval before applying workload drivers. | kWh | Each job and meter interval | Preparation, simulations, survey processing, integrated analysis, output packaging, verification and repeats | Project-controlled compute and review locations | per reference flow | Job log, interval meter records, ancillary-load reconciliation and sensitivity evidence |
| cp_cloud | analysis | outsourced CPU computing | supplier usage record | provider site or region, instance class, charge interval, vCPU count and duration, job ID, billed versus reserved time, scope of supplied inventory | Match attributable jobs to actual provider usage and invoices and preserve the stated upstream scope. | vCPU-hour | Each job or usage period | All outsourced campaign runs, retries and idle where assigned | Identified provider region | per reference flow | Supplier usage log, service scope, meter boundaries where available |
| cp_field_equipment | field | equipment manufacture share | asset and job record | asset model and tag, supply scope, campaign active hours, serviceable hours, other use or idle, supplier inventory | Match campaign deployment or compute job logs to the asset register and document the evidence for serviceable capacity. | item | Each deployment or device-specific workload interval | Campaign use and documented serviceable-life basis | Declared project devices and locations | per reference flow | Deployment record, asset register, scenario limits for lifetime |
| cp_analysis_equipment | analysis | equipment manufacture share | asset and job record | asset model and tag, supply scope, campaign active hours, serviceable hours, other use or idle, supplier inventory | Match campaign deployment or compute job logs to the asset register and document the evidence for serviceable capacity. | item | Each deployment or device-specific workload interval | Campaign use and documented serviceable-life basis | Declared project devices and locations | per reference flow | Deployment record, asset register, scenario limits for lifetime |
| cp_joint_analysis | analysis | integration evidence | versioned analysis record | model version and forcing, locations and times, associated survey keys, comparison design, coverage and missingness, validation level, uncertainty | Retain how both disciplines informed the common analysis, including differences between station observations, model estimates and participant responses. | analysis record | Each evidence join, model version and sign-off | Baseline through final revision | Study area, observations and compute records | per reference flow | Reproducible comparison, de-identified join audit and model QA |
| cp_acceptance | acceptance | accepted campaign package | acceptance record | commission ID, campaign ID, agreed acceptance criteria, report version, component inventory, delivery date, client approval ID and date | Compare the accepted record with the joint result, confirm completeness and deduplicate interim reports, repairs and retransmissions. | item | Each delivery and acceptance event | Complete campaign through contractual acceptance | Client handover endpoint and performing organisations | per reference flow | Agreement, acceptance confirmation and versioned package manifest |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_inventory | all inventory rows | For each physical quantity multiply every disjoint resource record by its evidenced campaign share and sum the contributions over the accepted campaign. Preserve unrounded numerator totals and include attributable failed attempts and retries. The denominator for this unit process is the one accepted campaign package established by the client record. | cp_acceptance, cp_field_power, cp_travel, cp_consumables, cp_waste, cp_compute, cp_cloud, cp_field_equipment, cp_analysis_equipment | Attributable exchange per reference flow | ghgp-product-standard-2011 |
| calculate_shared | field and analysis shared resources | A campaign share equals the campaign physical driver divided by the total driver for the same resource pool, period and device or location. For dedicated resources use the directly measured quantities. For each shared quantity reconcile all project, other-use and unallocated fractions to one with no share below zero or above one. Subtract an overlapping child meter from its parent only once. | cp_field_power, cp_travel, cp_consumables, cp_compute, cp_cloud, cp_field_equipment, cp_analysis_equipment | Conserved quantities by campaign and resource pool | ghgp-product-standard-2011 |
| calculate_paper | field_paper | For counted sheets, multiply net issued sheets of one size by recorded sheet area in square metres and grammage in grams per square metre, then divide grams by 1,000. Use measured net mass if available. | cp_consumables | Kilograms of consumed paper per reference flow | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_coverage | field and analysis evidence | Report windows, site coverage, achieved sample and missingness, time-zone and matching rules, station offset, model assumptions, observed versus simulated data, and limitations of the sampled population. Record any pairing exclusions and retain anonymised verification evidence. | Field and analysis records, consent procedure and model QA |
| quality_inventory | field and analysis inventories | Prefer primary quantities and dates from direct measurement, activity logs and supplier records. For material shared resources and substituted data, report central and evidence-bounded low and high activity or allocation scenarios with their assumptions. Use evidenced lower activity and an upper bound from the same meter total, journey scope, supplier usage interval or issued stock as applicable. Report when the bound includes all shared activity rather than only the campaign. Check every scenario against those totals and the matched system scope. If a material missing quantity or share cannot be bounded, flag inventory completeness as unresolved. Use no universal campaign quantity range or unmeasured literal zero. | Raw records, observed interval, meter and route resolution, provider scope, evidenced scenario bounds and reconciled residuals |
| quality_configuration | accepted_campaign | Retain commissioning and acceptance evidence, version stability and privacy controls. Describe the service's declared performance without treating exploratory associations as causal effects. | Commission, version manifest, acceptance and analysis evidence |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_integration | field; analysis; acceptance | Verify an uncertain and novel common research question, a declared protocol, actual shared site-and-time linkage, and one result using both physical evidence and structured social research. Verify the available evidence distinguishes measured, modelled and reported data. Block applicability when an input discipline is merely appended or the service is routine. | unsd-cpc3-rd-2025; oecd-frascati-2015; serra-barrendain-2026 |
| validate_acceptance | accepted_campaign | Require one traceable client acceptance for the declared result package and verify every required qualifier. Reject individual workstreams, amendments of the same accepted delivery, visits, respondents, simulated hours and file copies as substitute reference units. | serra-barrendain-2026; ehu-kalelagun-guide |
| validate_ledger | all inventory rows | Check the one-package denominator, finite nonnegative quantities, disjoint job and meter assignments, resource reconciliation, and matching transport and supplier models. Include only actual project-induced resource and waste exchanges. Disclose missing links, residuals and supported sensitivity bounds; block completeness where a material gap is unresolved. | ghgp-product-standard-2011 |
| validate_gate | whole campaign | Exclude later site works and future emissions reductions or social outcomes from the service inventory. Verify that comparison, consulting, construction or intellectual-property components with a separate economic output have distinct records. | unsd-cpc3-rd-2025; beasain-barrendain-pilot-2025; ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit-process dataset for a commissioned interdisciplinary research service. |
| downstream_use | Inventory linkage for procurement of a matching research service with separately traceable upstream datasets. |
| allowed_use | Attribution to the defined accepted baseline configuration and documented service boundary. |
| excluded_use | Comparisons by item count alone, evidence of intervention effectiveness, scientific approval, avoided impacts, standalone engineering or survey services, and valuation of intellectual property. |
| required_metadata | All reference qualifiers, protection of participant data, field and model evidence, attribution period, actual upstream coverage and acceptance record. |
| required_quality_disclosure | Data gaps, mode and energy source, evidence-link limits, shared-resource assumptions, residuals, bounds and consequences for completeness. |
| update_trigger | Update when commission, study configuration, evidence coverage, model, provider, allocation driver, acceptance definition or boundary changes materially. |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-rd-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410), pp. 404, 408–410 | Section 8 and Division 81 context; Group 813, Class 8130 and Subclass 81300 integration criterion; distinct adjacent groups for specialised services and originals. |
| oecd-frascati-2015 | official_guidance | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), Chapter 2 §§2.2–2.4, 2.7–2.8 | R&D criteria, documented and transferable results, and boundary with routine related work. |
| serra-barrendain-2026 | literature | [Serra et al., Outdoor Environmental Comfort, Public-Space Use and Perceived Sociability Among Ageing Populations](https://doi.org/10.3390/urbansci10090513), §§2–4, Supplement S1, Funding | Primary campaign methods and integration evidence, model limits and provincial sponsor reference. Does not establish service inventory coefficients. |
| ehu-kalelagun-guide | literature | [UPV/EHU, KALELAGUN Design Guide](https://web-argitalpena.adm.ehu.es/pdf/UAQPD256619.pdf#page=3), front matter, CM03 | Sponsor-backed joint research output and example of reported design implications. |
| beasain-barrendain-pilot-2025 | official_guidance | [Beasain municipal decision of 26 September 2025](https://www.beasain.eus/es/noticias-es/180-gobierno-municipal/7136-las-obras-de-reforma-de-barrendain-plaza-se-preve-que-comiencen-en-enero) | Reports pilot use of the guide and the later separate procurement of the works. |
| ghgp-product-standard-2011 | standard | [WRI/WBCSD Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard-EReader_041613_0.pdf), Chapters 7–10 | Boundary, primary activity records, physical attribution, avoidance of double counting and uncertainty. |
