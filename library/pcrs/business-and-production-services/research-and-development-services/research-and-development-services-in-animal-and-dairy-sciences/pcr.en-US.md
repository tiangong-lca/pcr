---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-animal-and-dairy-sciences
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Comparative research on dairy grazing management and welfare using existing data

## 1. Scope and Applicability

This PCR covers a commissioned comparative study in animal and dairy sciences that combines existing records of dairy farms to investigate grazing management and observable nonclinical welfare indicators, such as previously recorded movement observations. The research provider defines a comparison with the commissioning recipient, reconciles the data, performs and reviews the comparative analysis, and hands over a traceable final research report for acceptance. An eligible service must have an agreed scope, a research question that requires interpretation, and documented recipient acceptance of the completed work.

In the Grazingcowhealth project 12OE006, Germany's Federal Ministry of Food and Agriculture funded the Thünen Institute of Organic Farming, which led the work in cooperation with BOKU and the University of Rostock. The final report dated 15 December 2016 records reuse of two historical projects, acquisition and linkage of existing weather records, and deduplication of farms. Most analyses used 124 distinct dairy farms. This count describes historical research coverage. The report documents archived movement-related observations and identifies limited coverage of broader behavioral and emotional welfare indicators. The report and its project record establish completed analysis and public delivery evidence, while a modeled service requires separate proof of the agreed acceptance and actual resource use. See `thuenen-grazing-2016` and `thuenen-grazing-project`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-animal-and-dairy-sciences |
| classification_refs | CPC 3.0 81153, Research and development services in animal and dairy sciences (narrower scope) |
| covered_products | Commissioned comparative research using existing dairy farm data on grazing management and nonclinical observed welfare indicators, through recipient acceptance of the final research report |
| excluded_products | Farm operation and milk or animal output; new farm surveys, animal procedures and field interventions; veterinary clinical work and veterinary R&D (81154); genetic engineering and agricultural biotechnology R&D (81151); standalone data supply, generic reporting or compliance assessment; downstream use of findings |
| representative_product | One accepted comparative secondary-data research study of dairy grazing management and welfare |
| production_route | Agreed scope and data access → intake and provenance reconciliation → comparative analysis → quality review and revisions → final delivery and acceptance |
| market_state | Delivered and accepted commissioned study with a matched scope, provider, recipient and final report version |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform one agreed comparative scientific study using existing dairy farm and supporting records to address defined questions about grazing management and nonclinical welfare, and deliver the reviewed results to the commissioning recipient |
| How much | One accepted comparative secondary-data research study |
| How well | Verify scope and provenance, document coverage, overlap, missingness and uncertainty, retain traceable analysis and review evidence, and match the final version to the recipient's documented acceptance |
| How long or cycle | From effective authorization of the scoped study through documented acceptance of the final report, including actual in-scope corrections and resubmissions |
| reference_flow_link | `completed_grazing_study` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted comparative dairy grazing management and welfare research study |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | study identifier; research provider and commissioning recipient; question and comparison scope; dairy farm geography and historical observation periods; dataset provenance and access rights; study start and acceptance dates; accepted version; provider and collaborator work sites; purchased analysis coverage; material resource gaps |

Include all reference qualifiers in the modeled dataset or its supporting metadata.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_study | reference product | Number of items | Item(s) | Count each eligible study once using cp_close. Match the authorized scope, provider, recipient and accepted version. Express attributable exchanges per reference flow. |
| convert_electricity | workplace_electricity | Energy | MJ | Retain kWh readings, site, supply region and period. Convert attributed electricity using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective authorization of a distinct commissioned comparison on grazing management and welfare using accessible existing dairy farm records |
| starting_condition_role | Prior records enter as existing information. Account for attributable new access, licensed acquisition when applicable, transfer, curation, deduplication and reconciliation. |
| product_classification_scope | A secondary-data comparative study of dairy grazing management and nonclinical welfare within the broader CPC 3.0 81153 subclass |
| recursive_input_rule | A previously completed study used only as a data source remains historical background. Link a purchased component of the current scope once at its supplier boundary using a matched unit, documented coverage and procurer. |
| upstream_dataset_requirement | Match actual energy, equipment, hosting, licenses or provider-procured analysis to time, geography, technology, unit and inventory coverage. Record unresolved material links and exclude duplicated supplier resources. |
| disclosure | Distinguish commissioner, provider, collaborators and data custodians. Record study phases and sites, historical data coverage, excluded activities, procurement responsibility, acceptance evidence and material inventory gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_existing_data | Intake and analysis | Use authorized existing records. Include current intake, record linkage, overlap and missing-data reconciliation, comparative analysis, review and final delivery. Separate the cost and effort of earlier data creation, original farm surveys and farm operations from current work. | unsd-cpc3-81153; thuenen-grazing-2016; ghg-product-standard |
| b_delivery | End of the commissioned study | Require a matching handover and acceptance record or a contract-defined equivalent. Count attributable revisions through acceptance. Exclude later publication or archive storage, downstream application on farms, the recipient's independent review operations, follow-on studies and new field collection. | thuenen-grazing-2016; thuenen-grazing-project; ghg-product-standard |
| b_provider | Provider, collaborators and suppliers | Identify who performs, commissions and purchases each activity. Include actual provider and in-scope collaborator work, including report review and delivery. Link an externally licensed or purchased analytic component once when actual use and the applicable resource boundary are knowable. A separately commissioned research deliverable sits under its own scope. | thuenen-grazing-2016; ghg-product-standard |
| b_resource_screen | Provider-side environmental exchange | Check actual office and remote energy, equipment, hosted computation and storage, relevant supplies, delivery, transport and waste across the study sites. Add a separate atomic exchange for each applicable material resource or emission. Disclose unknowns, supported zeros and exclusions separately. | ghg-product-standard |

## 6. Process Inventory Structure

Account for the study in one provider process and retain activity records for intake and provenance reconciliation, analysis, review, revision and delivery. Record effort by site and stage for traceability and resource attribution. Environmental exchange quantities require their own meter, asset, procurement or supplier records. Farm records, observations, grants and staff hours serve as scope or workload evidence. Screen other material resources for actual use and add one atomic exchange per distinct flow.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| grazing_research | Comparative grazing management and welfare research | required | Matched authorization, authorized existing data, documented performed research, and final report delivered and accepted by the identified recipient | Provider and in-scope collaborator activities through acceptance | per reference flow |

### Process: Comparative grazing management and welfare research (`grazing_research`)

#### Inputs

##### Product flows

###### Study worksite electricity (`workplace_electricity`)

Cover attributable workplace and remote research electricity. Reconcile equipment already covered by site meters.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use metered study electricity or a justified fraction of a matched measured load. Convert kWh to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Manufacture of a laptop used in the study (`study_laptop`)

Account for the attributable share of the laptop actually used when material. Its operating electricity is covered separately.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Multiply the configured asset mass by study use divided by evidenced lifetime use under the same usage driver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-standard`

###### Hosted statistical computation (`hosted_compute`)

Include separately purchased computation only for evidenced use by this study. Identify whether its supplier inventory already covers processing energy and supporting infrastructure.

- Selected flow: Hosted virtual CPU computation
- Flow property / unit: Virtual CPU occupancy time / vCPU h
- Amount rule: Sum attributable virtual CPU hours from matched job and supplier usage records for one documented resource class.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard`

###### Hosted study file storage (`hosted_storage`)

Include attributable purchased file storage where material and outside the compute or license supply inventory.

- Selected flow: Hosted study file storage
- Flow property / unit: Data storage-duration / GB month
- Amount rule: Sum billed or metered GB-months linked to the study and reconcile retained copies and covered backups in the study interval.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

###### Purchased statistical analysis delivery (`purchased_analysis`)

Include one in-scope type of externally performed statistical analysis only when the provider procured and used it for the commissioned study and its delivered coverage is documented. Document licensed use of analysis software as a scope and procurement record. Link distinct supplier resources only where actual usage and a compatible inventory can be established.

- Selected flow: Purchased secondary-data statistical analysis
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count verified distinct delivered analysis packages of the documented type attributable to the study using the matching supplier basis. Keep any missing supplier inventory coverage explicit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplier`
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Accepted comparative research study (`completed_grazing_study`)

Count the eligible delivered research once for the authorized study and accepted version. Revisions, reports, data extracts and administrative milestones form part of the same delivery.

- Selected flow: Accepted comparative dairy grazing management and welfare research study
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_close`
- Sources: `thuenen-grazing-2016`, `thuenen-grazing-project`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Direct activity and resources | Prefer direct attribution using stage, performer, worksite, time and resource records. Keep collaborator supplies, supplier coverage and internal transfers reconciled to their procurer and use. Amounts paid, awarded or invoiced document administration or purchase and cannot establish physical quantities. | ghg-product-standard |
| a_shared | Shared equipment, electricity and hosting | Subdivide by site and period where measured. Allocate residual shared loads with a documented causal workload or physical driver such as measured device use, comparable occupied workstation hours, virtual CPU hours for the same class, or observed storage over time. Reconcile measured totals, included shares and unallocated residuals. Test material shares against a plausible alternative driver. | ghg-product-standard |
| a_one_output | Study, working files and supplier overlap | Treat the accepted study as the single output. Its tables, scripts, draft versions and supplementary materials are parts of delivery. Separate a genuinely separately commissioned study. Assign overlapping supplier electricity, hosting, labor or equipment once using the actual supply coverage. | thuenen-grazing-2016; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_close | grazing_research | Accepted study | Authorization, handover and acceptance trail | Study key, parties, agreed scope and dates, data rights, performed work, report version, handover timestamp, acceptance evidence and date, correction links | Match the authorized scope and provider's versioned delivery to the recipient's acknowledgement or documented contract-defined acceptance. | Item(s) | Each authorization, deliverable or acceptance event | Authorization through acceptance | Provider and commissioning recipient | per reference flow | Redacted authorization, delivery manifest, matched final report and verified acceptance |
| cp_provenance | grazing_research | Data reconciliation and work attribution | Source, processing and activity log | Study and input keys, source version and observation period, lawful access, site, stage, performer, hours, overlap resolution, missing fields, review and revision records | Reconcile sources, unique analytical coverage and work stages. Trace newly requested existing records and the provenance of re-used records. | h for workload | Each intake, work stage or revision | Show observation periods separately from current service interval | Provider, collaborators and recorded data sources | per reference flow | Versioned source register, verification notes and contemporaneous workload logs |
| cp_power | grazing_research | Worksite electricity | Meter and activity records | Site, electrical supply region and voltage, time and kWh, directly allocated amount, driver numerator and denominator, device coverage | Match study or shared metered electrical loads to the same site and interval and justify any allocation. | kWh | Each meter period | Research service interval | In-scope provider and collaborator workplaces | per reference flow | Meter or utility records and reconciled resource attribution |
| cp_asset | grazing_research | Laptop use | Asset and workload records | Configuration, measured or documented mass, modeled study use, lifetime use under the same driver, site and lifetime evidence | Match actual used asset to configuration mass and auditable study and lifetime use. | kg | Each material asset | Study use and evidenced asset lifetime | Actual asset use site | per reference flow | Asset records, mass evidence and lifetime and allocation rationale |
| cp_compute | grazing_research | Hosted computation | Supplier and job usage logs | Supplier, reported region, job key, virtual CPU class, runtime, usage, billed period and included facilities | Reconcile job usage to the supplier's reported virtual CPU hours and coverage. | vCPU h | Each job or meter period | Research service interval | Actual hosting region | per reference flow | Usage export, calculator or meter unit definition, and compatible supplier scope |
| cp_storage | grazing_research | Hosted file storage | Supplier storage logs | Supplier and region, study storage key, measured volume and time, metered unit, included copies and associated supplies | Reconcile attributable usage to distinct supplier storage records for the service interval. | GB month | Each storage meter period | Research service interval | Actual hosting region | per reference flow | Storage log or invoice quantity and proof of backup coverage |
| cp_supplier | grazing_research | Purchased analysis and licensed software coverage | Order, use and supplier delivery records | Buyer, supplier, scoped analysis or license, period, supplier reference unit and actual usage, delivery evidence, overlap and included resources | Match the purchased delivery or licensed usage to current work and determine the covered supplier unit and scope. Record licensing evidence independently of measured computing. | Item(s) for delivered analysis packages | Each order, delivery or license-use record | Research service interval | Actual provider, supplier and applicable supply regions | per reference flow | Scoped purchase and delivery or usage records, coverage disclosure and supplier inventory link where demonstrated |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_study | all inventory rows | Match study authorization, deliverable and recipient acceptance. Count one output. Sum each distinct exchange attributable to that study in its own unit and divide by the one accepted output. Keep numerator supplier units and study denominator distinct. | cp_close, cp_provenance, attributed exchange quantities | quantity per reference flow | thuenen-grazing-2016; ghg-product-standard |
| allocate_shared_resources | workplace_electricity, study_laptop, hosted_compute, hosted_storage | Subtract direct assignments and their drivers from a measured shared pool. Multiply the remainder by the recorded study driver divided by the total residual driver for the same pool and interval, then add the directly assigned study amount. For asset manufacture, apply the supported study share of lifetime use to configured mass. Convert study electricity from kWh to MJ by multiplying by 3.6. | cp_power, cp_asset, cp_compute, cp_storage, measured pool and driver | attributed electricity, asset mass or supplier activity per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_study | Study eligibility and completion | Document a scoped comparison, separate commissioning and provider roles, existing data rights, a completed and versioned report, its delivery and its acceptance. Separate funding announcements from performed work and acceptance. | Scope agreement, authorized provenance, final deliverable and acceptance evidence |
| dq_provenance | Historical observation coverage | Record original datasets and observation periods, current additions of existing information, linkage, duplicate handling, missingness and uncertainties. Support interpretation of the comparative scope without disclosing confidential farm or individual identifiers. | Source register, restricted linkage evidence, aggregate coverage and reviewed provenance |
| dq_comparison | Comparability of reused observations | Describe comparison groups, observation periods, indicator definitions, gaps and selection limits. Restrict interpretation to covered and comparable observations. Distinguish observed differences from causal claims. | Accepted scope, versioned indicator definitions and reviewed coverage statement |
| dq_physical | Environmental data and systems | Document actual sites, suppliers, periods, units and coverage. Distinguish measured shares, justified estimates, gaps, evidenced zeros and exclusions. Verify hosting and license coverage separately wherever needed. | Meter, asset, site, work and supplier activity logs, allocation records and matched inventories |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Applicability and service boundary | Verify that an eligible commissioned comparative study addresses dairy grazing management and nonclinical welfare using existing data. Exclude farm production, new farm surveys, veterinary and agricultural biotechnology activities and separately commissioned work. | unsd-cpc3-81153; thuenen-grazing-2016 |
| v_close | Count and acceptance | Verify a single study key, provider, recipient and matching scoped final report through delivery and acceptance. Resolve corrections and versions under the same study. Grant status, numbers of farms, report copies and separate interim milestones cannot establish reference output count. | thuenen-grazing-2016; thuenen-grazing-project |
| v_inventory | Physical quantities and overlap | Require traced period-matched amounts and compatible units and supplier coverage for material exchanges. Reconcile direct and shared portions, collaborators and external purchases without double counting. Record unresolved identity and amount evidence independently. | ghg-product-standard |
| v_sources | Geographic and temporal provenance | Verify observation periods, dataset access and analytical coverage independently of study period and worksite geography. Retain shareable aggregate evidence and controlled internal traceability. | thuenen-grazing-2016; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional provider unit process for one accepted comparative dairy grazing management and welfare study using existing data |
| downstream_use | Account for environmental exchanges attributable to commissioning or supplying a matching secondary-data research service |
| allowed_use | Study-level modelling with matched study scope, delivery evidence, resource coverage and supplier context |
| excluded_use | Modelling dairy or farm production, research outcomes or welfare effectiveness, new field work, veterinary services, or extrapolation per farm, animal, hour or grant amount |
| required_metadata | Reference qualifiers, sites and providers, procurement and supplier scope, actual study period and observation periods, documented acceptance, amount and allocation provenance |
| required_quality_disclosure | Physical coverage, missing identities and quantities, data rights, sample overlap and missingness, supplier exclusions, allocation drivers, and site, geography and time coverage |
| update_trigger | Material change in research question, data acquisition route, modelling scope, provider or supplier roles, acceptance boundary or physical resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81153 | official_guidance | [UNSD CPC 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408), PDF p. 408, subclasses 81153 and 81154; p. 407, subclass 81151 | Broader animal and dairy research scope, including animal management and welfare, and separate veterinary and agricultural biotechnology research scope |
| thuenen-grazing-2016 | literature | [March, Brinkmann, Müller and Winckler, Grazingcowhealth final report 12OE006](https://literatur.thuenen.de/digbib_extern/dn059706.pdf), 15 December 2016, PDF pp. 1–2, 14–15, 17–20, 33 and 85–87 | Provider and funding roles, existing data intake and linkage, deduplication and most analyses using 124 farms, performed research and final report. Archived movement-related observations and limited coverage of wider welfare indicators illustrate the need to declare observation scope. Section 3.1 and tables 1 and 2 describe different counts for the first historical source. They are background and cannot establish coverage of current environmental exchanges or recipient acceptance. |
| thuenen-grazing-project | literature | [Thünen Institute project record](https://www.thuenen.de/de/fachinstitute/oekologischer-landbau/projekte/rinderhaltung-1/welchen-einfluss-hat-der-weidegang-auf-gesundheit-und-wohlbefinden-von-milchkuehen), project description and completion status; [Organic Eprints 32174](https://orgprints.org/id/eprint/32174/), author-deposited final report and summary | Completed project, authorship and public deposition of the final report, and historical research coverage |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-and-Reporting-Standard_041613.pdf), chapters 7–9 | General guidance on boundary, resource and data quality, and allocation. No study-specific quantities. |
