---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-clinical-medicine
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in clinical medicine

## 1. Scope and Applicability

This PCR covers commissioned original comparative clinical research in noninfectious dermatology. A named provider conducts a systematic study to address a defined clinical uncertainty and delivers a completed, versioned research package to a named commissioning recipient. The package documents the comparison, completed research work, aggregate findings and limitations. This scope is narrower than CPC 3.0 subclass 81142, which includes dermatology and other clinical specialties. Eligibility requires an original research question, a documented comparator, actual research work, a reproducible account of the research in the deliverable and traceable research resources. The direction or significance of the findings does not determine eligibility. See `un-cpc3-clinical-medicine` and `oecd-frascati-2015`.

The historical example is the UK CLOTHES study of atopic eczema. NIHR lists Health Technology Assessment award 11/65/01 as complete, with an award period of June 2013 to May 2016 and the University of Nottingham as contracting organisation responsible for delivery. The project was commissioned through the NIHR HTA programme under a contract issued by the Secretary of State for Health. Nottingham Clinical Trials Unit coordinated the study and research teams at sites in five areas of England performed the local study work. Thomas and colleagues delivered the original comparison of usual care with and without trial-supplied silk garments. The final HTA report, volume 21, issue 16, DOI 10.3310/hta21160, entered editorial review in June 2016, was accepted for publication in October 2016 and was published in April 2017. The report's Appendix 21 records revisions following funder review. These records establish completed research and a publicly delivered report. Establish contractual acceptance separately using commissioning closeout evidence linked to the exact deliverable. See `nihr-clothes-award`, `nihr-clothes-report-2017`, `nihr-clothes-review-2017` and `nihr-clothes-results`.

The participants in both groups continued ordinary care. The report distinguishes research assessments at sites from ordinary care and describes garments donated by Espère Healthcare Ltd and DreamSkin Health Ltd, as well as trial stock handled by Nottingham Clinical Trials Unit. The study report documents what was supplied and records aggregate resource use for its economic analysis. A package-level environmental inventory still requires attributable quantities by physical exchange, site and period. The service scope excludes routine diagnosis or treatment, goods supplied in ordinary care, unaffiliated commercial supply, independent epidemiology or health-system studies, evidence synthesis alone, infectious-disease research, and medical biotechnology R&D. Use public aggregate evidence in the published record. See `nihr-clothes-report-2017`, `nihr-clothes-supply-2017` and `nihr-clothes-results`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-clinical-medicine |
| classification_refs | CPC 3.0 81142, narrower noninfectious comparative clinical dermatology R&D scope |
| covered_products | One commissioned, delivered original comparative clinical research package addressing an uncertainty in noninfectious dermatology |
| excluded_products | Routine care, commercial garment supply, evidence synthesis alone, unrelated disciplines, infectious-disease research and medical biotechnology R&D |
| representative_product | Completed and delivered comparative clinical dermatology research package |
| production_route | Authorized research scope → commissioned research and documented comparison → aggregate analysis and reporting → delivery and attributable project closeout |
| market_state | Distinct commissioned research service with a named provider, named commissioning recipient, documented research sites and versioned deliverable |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver completed original research evidence for a specified comparative question in noninfectious clinical dermatology |
| How much | One completed and delivered research package with a recorded version |
| How well | Traceable commissioned scope, documented comparator and completed work, reporting of aggregate findings, deviations and limitations, and evidence of delivery to the named recipient |
| How long or cycle | One commissioned work package from documented authorization through delivery, including attributable closeout up to the declared inventory cut-off |
| reference_flow_link | delivered_dermatology_rd |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed and delivered comparative clinical dermatology research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commissioning identifier and authorized scope; provider and named recipient; site and supplier roles; noninfectious dermatology question and comparator; completed site coverage and work period; deliverable identifier and version; recipient delivery evidence and date; contractual acceptance status and evidence where required; ordinary-care split and inventory cut-off |

Record these qualifiers in the foreground dataset metadata or equivalent traceable fields. A package is counted once across sites, comparison groups, documents, versions, funding instalments and dissemination outputs. Participant counts, site visits and clinical outcomes describe the work and provide context for inventory data.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | delivered_dermatology_rd | Number of items | Item(s) | Record 1 Item(s) for the completed package using cp_delivery. Match authorized scope, actual work and recipient delivery evidence to one package identifier and version. |
| package_basis | all inventory rows | Package count | Item(s) | Normalize quantities and protocol results per declared reference flow while preserving their numerator units, original source records and reporting intervals. |
| energy_basis | research_site_electricity, analysis_electricity | Net calorific value | MJ | Convert attributable delivered electricity using 1 kWh = 3.6 MJ after removal of overlapping quantities and reconciliation of site and computing boundaries. |
| travel_basis | research_participant_car, research_participant_rail | Transport activity | vehicle-km or passenger-km as declared on the row | Count attributable car distance once per vehicle leg. For rail use attributed distance multiplied by the number of research-caused travellers, and match the upstream transport inventory and occupancy basis to the unit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized original comparative clinical research package, with a documented clinical uncertainty, comparator, named contracting entities, planned site responsibilities and defined deliverables |
| starting_condition_role | Foreground research from the package's attributable preparation through completed study, aggregate analysis, delivery and attributable closeout, with linked upstream supply |
| product_classification_scope | CPC 3.0 81142 limited to delivered original comparative research in noninfectious clinical dermatology |
| recursive_input_rule | For a bought research or site work package, link its matched upstream inventory once or expand its underlying activities where that inventory is unavailable. Reconcile the interface among the coordinating provider, research sites and other suppliers. |
| upstream_dataset_requirement | Match actual geography, period and supply interface for each site utility, computing service and transport mode. Match each actual study-specific garment format and composition, custody and material disposition to its supply or treatment inventory. |
| disclosure | State comparator, research sites and dates, provider and recipient, delivery and acceptance evidence, ordinary-care split, site and supplier boundaries, donated stock, travel coverage, closed and outstanding inventory gaps, and cut-off date. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_research | all stages and comparison groups | Include the activities caused by the commissioned research, including preparation, actual research assessments, failed or repeated research work, aggregate analysis, reporting, handoff and attributable closeout. For each comparator include research-caused activities as incurred. Exclude diagnosis, care or ordinary environmental exposure that would occur independently of the research. | nihr-clothes-report-2017; nihr-clothes-results; oecd-frascati-2015; ghgp-product-standard-2011 |
| boundary_increment | site activities and travel | Use aggregate site and transport evidence to separate an exclusive research activity, a verified additional element of a shared activity, and routine care. For a combined care and study visit, use separately evidenced additional resources and travel legs or detours attributable to the study. A research appointment shows purpose and coverage and cannot by itself establish mode, distance, fuel or electricity. | nihr-clothes-report-2017; nihr-clothes-results; ghgp-product-standard-2011 |
| boundary_material | donated and bought study-specific items | Include actual study-attributable issued and discarded stock, documented additional use and care burdens, attributable freight, packaging and treatment. Reconcile receipts, reserves, issues, returns, reissues and final fate by article and interface. Record unused returned stock and its next use separately. Keep the physical items in the inventory and record their monetary value and the donor's role separately. | nihr-clothes-report-2017; nihr-clothes-supply-2017; ghgp-product-standard-2011 |
| boundary_close | commissioning and project closeout | Include reporting, handoff and evidenced project-caused closeout through the declared cut-off. Record funding, donations valued in money and reimbursements separately from physical inventory. Publication and editorial acceptance document distinct events from contractual acceptance. Exclude recipient implementation, routine follow-up, future use of the findings and any credit inferred from a difference in clinical outcomes. | nihr-clothes-award; nihr-clothes-review-2017; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| study_delivery | Research preparation and site work | required | Every modeled package, with materials and trips included where supported by research-attribution evidence | Preparation, actual comparator and study assessment work, study-specific supplies, site resources and research-caused trips | per declared reference flow |
| package_closeout | Aggregate analysis, reporting and closeout | required | Every modeled package, with actual applicable delivery, custody and disposition records | Aggregate results analysis, review and delivery of the research package, inventory reconciliation and research-caused closeout | per declared reference flow |

Screen each actual site and provider for material inputs and outputs. Add specific exchange rows for attributable garment distribution, individual packaging materials, verified incremental laundry resources, dedicated equipment or its documented share, externally supplied site or computing services, other transport modes, and separately identified waste and treatment routes when incurred. Keep each energy carrier, water or detergent product, transport mode, waste kind and evidenced direct release distinct. Separate these from any scope already included in a matched supplier inventory. Missing material coverage remains an open inventory gap.

### Process: Research preparation and site work (`study_delivery`)

#### Inputs

##### Product flows

###### Trial-supplied long-sleeved silk top (`trial_silk_top`)

The published case records trial-issued long-sleeved silk tops. Track physical articles attributed to the study at the incoming supply interface, regardless of payment. Follow the stock reconciliation in calc_garments.

- Selected flow: Trial-supplied long-sleeved silk top
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count each attributable top once and keep evidenced replacements distinct from reissues of the same physical article.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_garments`
- Sources: `nihr-clothes-report-2017`; `nihr-clothes-supply-2017`

###### Trial-supplied silk bodysuit (`trial_silk_bodysuit`)

The published case also reports trial-issued silk bodysuits as a distinct garment format. Keep the article and its upstream supply separate from the long-sleeved top.

- Selected flow: Trial-supplied silk bodysuit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count each attributable bodysuit once. Split aggregated sets into components only with article-level issue and stock records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_garments`
- Sources: `nihr-clothes-report-2017`; `nihr-clothes-supply-2017`

###### Trial-supplied silk leggings (`trial_silk_leggings`)

Trace the separate lower-body garment from the stock ledger. Link the upstream production and actual handoff once, including physical donations.

- Selected flow: Trial-supplied silk leggings
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count each attributable pair of leggings once. A set-level economic total cannot establish a distinct article count by itself.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_garments`
- Sources: `nihr-clothes-report-2017`; `nihr-clothes-supply-2017`

###### Grid electricity delivered to study site (`research_site_electricity`)

Include the attributable load from documented study assessment and related site work when the site inventory has a separable supply boundary.

- Selected flow: Grid electricity delivered to study site
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use metered study load or a documented physical split of a compatible meter interval, then convert the attributable delivered electricity to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_electricity`
- Sources: `nihr-clothes-results`; `ghgp-product-standard-2011`

###### Private passenger-car travel for study visits (`research_participant_car`)

Use this conditional row only for a verified car study leg or incremental detour by participants or required accompanying travellers.

- Selected flow: Private passenger-car travel for study visits
- Flow property / unit: Transport activity / vehicle-km
- Amount rule: Aggregate attributable completed distance once per car leg after separating any journey that would have occurred for ordinary care. Do not multiply vehicle distance by the number of occupants.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_research_travel`
- Sources: `nihr-clothes-results`; `ghgp-product-standard-2011`

###### Passenger rail travel for study visits (`research_participant_rail`)

Use this conditional row only where aggregate journey evidence shows research-caused passenger rail use.

- Selected flow: Passenger rail travel for study visits
- Flow property / unit: Transport activity / passenger-km
- Amount rule: Aggregate actual attributable rail legs as distance times eligible travellers on each leg, with required companions counted only where study-caused and evidenced.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_research_travel`
- Sources: `nihr-clothes-results`; `ghgp-product-standard-2011`

### Process: Aggregate analysis, reporting and closeout (`package_closeout`)

#### Inputs

##### Product flows

###### Grid electricity delivered for aggregate analysis (`analysis_electricity`)

Include electricity attributable to local analysis and reporting at the actual supply interface. Reconcile the boundary with site meters and any linked computing service.

- Selected flow: Grid electricity delivered for aggregate analysis
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use metered or documented physically allocated electricity converted to MJ for the reporting period, after removing loads already covered elsewhere.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_analysis_electricity`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Completed and delivered comparative clinical dermatology research package (`delivered_dermatology_rd`)

Verify the recipient, exact version and handoff route before counting the completed research package. Distinguish delivery, editorial acceptance and the commissioning recipient's contractual acceptance. Where contractual acceptance is required, obtain the separate package-linked acceptance evidence.

- Selected flow: Completed and delivered comparative clinical dermatology research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `nihr-clothes-award`; `nihr-clothes-report-2017`; `nihr-clothes-review-2017`

##### Waste flows

###### Discarded trial silk leggings (`discarded_trial_silk_leggings`)

Model only trial leggings documented as discarded with a verified waste route. Keep returned, transferred and retained garments in separate custody categories.

- Selected flow: Discarded trial silk leggings
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable net weighed mass by actual waste treatment route. Keep additional discarded article types as separate exchange rows as applicable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disposition`
- Sources: `nihr-clothes-report-2017`; `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_site | shared site and analysis resources | Subdivide dedicated work and remove routine care and other projects first. Allocate only the remaining attributable shared load, using a measured or validated causal driver such as metered load times its actual operating interval, or study-room time for a demonstrated time-dependent load. Reconcile attributed shares against the same meter, site and period. Disclose the driver, denominator and sensitivity to uncertain shares. | nihr-clothes-results; ghgp-product-standard-2011 |
| allocation_stock | donated, returned and shared stock | Assign unique study-attributable garment production once, irrespective of price. Trace reserves, reissues and subsequent external use. For shared reusable assets apply the package share of evidenced lifetime use on a common duty basis. Distinguish physical transfer, continued use and waste treatment. | nihr-clothes-supply-2017; ghgp-product-standard-2011 |
| allocation_outputs | main report and associated outputs | Aggregate components and associated articles or summaries within the single commissioned package. For a separately contracted independent output, subdivide its own activities before assigning any shared physical burdens by a documented causal driver. Funding, payments, outcomes and editorial acceptance carry no allocation weight. Apply no avoided-treatment or avoided-product credit. | nihr-clothes-award; nihr-clothes-report-2017; oecd-frascati-2015; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_garments | study_delivery | Trial silk tops, bodysuits and leggings, each separately | Aggregate stock, issue and return ledger | Package, site and period; article type and lot; opening stock, receipts, first issues, replacements, returns, reissues, transfers, discards and closing stock; upstream scope | Reconcile donor or vendor receipt summaries and CTU or site stock summaries for each article type. Verify continuing use, return and discard separately. Link upstream inventories at the actual supply interface. | Item(s) by article type | At each documented stock period and final reconciliation | Study-specific acquisition through final stock reconciliation | Supplier handoff, coordinating distribution hub and actual research sites | per declared reference flow | Matching procurement and custody totals, material specification and upstream coverage |
| cp_site_electricity | study_delivery | Research-site grid electricity | Site utility and aggregate activity records | Package, site, metering point and period; electricity market and interface; kWh; research site activity, routine care and overlapping submeter or supplier scope; allocation evidence | Join calibrated meter summaries to site activity summaries for the same interval. Subdivide separate loads first and use validated physical drivers for shared loads. | kWh | Each compatible meter interval | Attributable preparation and site work | Each actual participating site and supply interface | per declared reference flow | Meter or credible load evidence, reconciliation and documented research share |
| cp_research_travel | study_delivery | Participant car and rail activity by actual mode | Redacted aggregate itinerary, carrier, or site travel summaries | Package, site and period; aggregate journey mode and completed distance; eligible travellers for passenger-distance; attributable purpose, necessary companions, overlap with routine care and any verified additional leg or detour | Obtain research-purpose travel summaries and validate attributable completed distances against route, carrier or authorized aggregate site records. Reconcile duplicated legs and keep finances and ordinary-care journeys separate. Record distance and mode only to a granularity that protects participants. | vehicle-km or passenger-km by row | Per site reporting period with completed journeys | Documented research-only mobility through last qualifying visit | Actual travel regions for each study site | per declared reference flow | Verified trip purpose, mode and distance, documented joint-purpose split and aggregate evidence |
| cp_analysis_electricity | package_closeout | Electricity used in aggregate analysis and reporting | Meter and workload summary or provider boundary record | Package, reporting site and interval; kWh and meter boundary; workload and operating time; electricity market and provider coverage | Match aggregate analysis and reporting activity to metered or physically attributable energy. Reconcile provider inclusions and site meter overlap. | kWh | Each compatible workload or meter interval | Analysis through handoff and attributable reporting closeout | Actual reporting and computing supply interfaces | per declared reference flow | Verified workload lineage, meter reconciliation and upstream coverage |
| cp_delivery | package_closeout | Completed commissioned research package | Award or agreement, final report and authorized handoff or commissioning closeout record | Commissioning identifier, named parties and approved scope; comparator and completed site/date coverage; package identifier, version, deliverables and handoff evidence date; separate acceptance status and evidence where required | Join approved scope and completed work to a versioned package and recipient receipt or authorized equivalent that documents delivery. Record editorial or publication milestones as separate facts. Attach dated, version-linked acceptance from the authorized recipient if required by the agreement. | Item(s) | Once per completed work package | Documented authorization through research completion and handoff | Contracting provider, coordinated sites and commissioning recipient | per declared reference flow | Traceable actual comparator and completed work, authorized handoff, version evidence and applicable acceptance evidence |
| cp_disposition | package_closeout | Discarded study textile articles by type and route | Aggregate stock reconciliation, transfer records and processor evidence | Package, article and lot or aggregate stock reference; custody, net mass, date, independently evidenced treatment route and supplier coverage | Reconcile each stock disposition against the receipts, issues and returns. Record attributable weighed discard by textile type and verified route. Classify documented retained and returned inventory separately. | kg by measured discard and route | At each qualifying disposition and final reconciliation | Study acquisition through declared closeout | Distribution hub, actual custody holders and receiving processor | per declared reference flow | Custody reconciliation, net mass evidence, treatment confirmation and duplicate check |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_garments | trial_silk_top, trial_silk_bodysuit, trial_silk_leggings | For each article type and custody location, reconcile opening stock plus receipts and returns with closing stock plus issues, onward transfers and discards. Match internal movements across locations. Count unique study-attributable articles used or consumed, including unique replacements and attributable unused stock sent to disposal. A garment reissued from returned stock retains its original physical identity. Trace other stock use and holding status and account separately for any supply movement caused by the study. | cp_garments; cp_disposition | Item(s) per declared reference flow by article | nihr-clothes-report-2017; nihr-clothes-supply-2017; ghgp-product-standard-2011 |
| calc_energy | research_site_electricity, analysis_electricity | Sum reconciled study-attributable delivered electricity by disjoint site or computing supply interface and period. Multiply the sum in kWh by 3.6 to obtain MJ. Show any residual physically allocated quantities separately. | cp_site_electricity; cp_analysis_electricity | MJ per declared reference flow by supply interface | ghgp-product-standard-2011 |
| calc_travel | research_participant_car, research_participant_rail | For each completed leg, exclude ordinary-care travel and isolate the evidenced additional distance caused by research. Sum attributable car kilometres once per vehicle leg. Separately sum attributable rail kilometres times eligible traveller count on each rail leg. Disclose unresolved joint-purpose distance. | cp_research_travel | vehicle-km or passenger-km per declared reference flow, separately by mode | nihr-clothes-results; ghgp-product-standard-2011 |
| calc_delivery | delivered_dermatology_rd | Count one distinct completed and delivered commissioned package with traceable versioned scope and handoff, and record any required contractual acceptance separately. | cp_delivery | 1 Item(s) per declared reference flow | nihr-clothes-award; nihr-clothes-report-2017; nihr-clothes-review-2017 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | delivered_dermatology_rd | Tie the original noninfectious clinical research question, named commissioning recipient, comparator, providers and actual completed work to the exact delivered package version. Report any incomplete work and the contractual acceptance status. | Authorization scope, aggregate study and site evidence, delivery confirmation and required acceptance evidence |
| dq_attribution | study site, supplies, travel and analysis | Trace the geography, collection interval, measurement unit, physical attribution basis, actual supply or treatment interface and overlap resolution for each applicable exchange. Distinguish measured data, evidenced estimates and unresolved material gaps. | Aggregate reconciled stock, meters, use or travel records, modeled supplier boundaries and evidence lineage |
| dq_privacy | public inventory evidence and reporting | Use aggregate records sufficient to verify attributable activity. Keep individual clinical records and identifying or potentially reidentifiable visit, journey and location details out of published inventories and supporting evidence. | Disclosure review of source excerpts, aggregate geographic and temporal coverage, and authorized evidence summaries |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_package | scope and reference quantity | Require original comparative study work, the authorized scope, named provider and commissioning recipient, completed evidence and a traceable dated delivery of one defined version. Verify contractual acceptance separately where required. The grant record, journal editorial decision and scientific result evidence have distinct roles. | un-cpc3-clinical-medicine; nihr-clothes-award; nihr-clothes-report-2017; nihr-clothes-review-2017; oecd-frascati-2015 |
| validate_attribution | material supplies, comparators, sites and transport | Test documented actual resource attribution and overlap across all providers and comparison groups. Check that donated stock balances exclude duplicate reissues, site loads reconcile, each documented travel mode uses the matching activity unit, and treatment uses evidenced discard mass and route. Unknown material quantities or unresolved flow identity make the affected inventory inconclusive. | nihr-clothes-report-2017; nihr-clothes-supply-2017; nihr-clothes-results; ghgp-product-standard-2011 |
| validate_ordinary_care | care split and findings | Verify that routine diagnostics, treatment, ordinary exposure and unrelated journeys are excluded. A care activity enters only for a separately evidenced addition caused by research. Clinical differences, research budgets, cost outcomes and reimbursements supply no exchange quantities or avoided-impact credits. | nihr-clothes-report-2017; nihr-clothes-results; oecd-frascati-2015; ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Secondary dataset for the attributable inventory per delivered commissioned comparative clinical dermatology research package |
| downstream_use | Research service procurement inventories and attributable institutional research project inventories |
| allowed_use | Compare only work packages of equivalent research objective, comparator scope, verified work coverage, delivery requirements and physical system boundary |
| excluded_use | Clinical advice, routine-care footprints, clinical benefit or efficacy inference, modeled credits, generic garment or site footprints and future study projections |
| required_metadata | Commissioned scope and parties, package version and delivery evidence, contractual acceptance status, documented comparator, completed study geography and periods, provider roles, utility interfaces, stock disposition, attributable visits and closeout cut-off |
| required_quality_disclosure | Aggregate evidence coverage, exclusions and ordinary-care boundary, attribution and normalization, inventory uncertainty, unresolved identities or quantities, and their effect on completeness |
| update_trigger | Change in commissioned question, comparator, completed work or sites, delivery or acceptance requirements, supplier or activity boundaries, or supported material evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-clinical-medicine | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407), PDF p. 407, subclass 81142 | Dermatology falls within the broader subclass for clinical medicine R&D services. |
| nihr-clothes-award | official_guidance | [NIHR Funding and Awards, CLOTHES award 11/65/01](https://fundingawards.nihr.ac.uk/award/11/65/01), Completed Award, dates, Contracting Organisation and Award Data | Establishes the named contracting provider, award period and completed status, and links the April 2017 HTA Journals Library Report. |
| nihr-clothes-report-2017 | literature | [Thomas et al., CLOTHES final report](https://doi.org/10.3310/hta21160), NIHR Journals Library, Health Technology Assessment 21(16), April 2017, front matter, Notes / Article history, Scientific summary, and chapter 4, Intervention resource use | Establishes the commissioning instrument, actual original comparison, completed report, editorial timetable, and article-level issuance, return and replacement records used in economic analysis. Aggregate economic evidence does not establish a package-level environmental quantity or range. |
| nihr-clothes-review-2017 | literature | [CLOTHES final report, Appendix 21](https://www.ncbi.nlm.nih.gov/books/NBK425588/), Tables 66–67 | Documents changes after NIHR HTA and clothing supplier review. Verify any separate contractual acceptance against authorized commissioning records. |
| nihr-clothes-supply-2017 | literature | [CLOTHES final report, chapter 7](https://www.ncbi.nlm.nih.gov/books/NBK425570/), Background and Involvement of clothing suppliers during the trial / Trial logistics | Establishes the actual donations, distinct sourcing roles, Nottingham CTU distribution hub and stock reconciliation. It records returns and replacements without establishing physical amounts for a modeled package. |
| nihr-clothes-results | literature | [CLOTHES participant results newsletter](https://njl-admin.nihr.ac.uk/document/download/2023523#page=2), PDF pp. 2–3 | Public aggregate account distinguishes research assessment visits and ordinary care, and names the coordinator, funder and garment donors. It does not supply research-only trip modes, distances or site energy. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), §§2.5–2.20 and 9.47–9.49 | Original R&D criteria and separation of clinical research from routine medical care. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Service unit, attributable boundary, foreground data, physical allocation, and separation of inventory accounting from avoided-impact claims. |
