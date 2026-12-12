---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-history-and-archaeology
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Archive-based research on dispersed archaeological collections

## 1. Scope and Applicability

Apply this PCR to original historical and archaeological research that reconstructs and interprets how excavated collections became dispersed. The research provider and a named commissioner or grant-designated recipient agree an unresolved question, source coverage and a transferable, versioned evidence and interpretation package. Use multiple traceable archives to test relationships among excavation episodes, recorded distributions and recipient collections. A reasoned partial, uncertain or negative finding is valid if the recipient accepts a package that meets the agreed methods and coverage (oecd-frascati-2015; stevenson-multisited-2016).

The University of Oxford and University College London carried out the 2014–2017 Artefacts of Excavation project with AHRC support under AH/L004569/1. It studied distributions from British excavations in Egypt, principally the period 1880–1980, and their implications for archaeology, museums and colonial relations. The award abstract names a central resource for relocating and recontextualizing finds. The UKRI outcomes “Project website and database” and “Artefacts of excavation website” identify the same Griffith Institute resource, reported as first provided to other users in 2015. Its collection-level evidence and cross-institution interpretation are the representative route. Museum practitioners are among the documented external users. The archived website, grant closure and output records establish dissemination but do not establish the accepted package version, recipient's sign-off or the environmental inventory. The project pilot, associated articles, later Scattered Finds monograph and follow-on work establish context or separate research outputs. Admit any of their activities only when the selected deliverable records assign the activity to this package (ukri-aoe-award; ukri-aoe-output; oxford-aoe-project; ucl-aoe-project; stevenson-aoe-2017; stevenson-scattered-2019).

CPC 3.0 81222 includes history, archaeology, heritage, archive and museum R&D. Research into dispersal and interpretation of existing excavation collections is a narrower part of 81222. Exclude original excavation and surveying, routine accession or collection cataloging, exhibits, stand-alone digitization, transcription, translation or web hosting delivered as the contracted product, object loans, trading, physical restoration and conservation, separately contracted IT implementation, own-account research originals intended for sale, and licensing. A digital workflow or a study of colonial history across several institutions does not change the primary historical and archaeological remit (unsd-cpc3-2025; oecd-frascati-2015).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-history-and-archaeology |
| classification_refs | CPC 3.0 81222; narrower |
| covered_products | Externally commissioned or grant-scoped original research reconstructing and interpreting dispersed archaeological collections from multiple archives |
| excluded_products | Original excavation; routine cataloging and display; independent digitization, translation or hosting; loan and repair of artifacts; research originals for sale and licensing |
| representative_product | One accepted archive-based research package containing linked evidence and historical interpretation |
| production_route | Research design and permission, archive consultation and targeted capture, provenance reconciliation and interpretation, recipient review and first accepted handoff |
| market_state | One completed versioned package accepted by the named commissioner or grant-designated recipient under agreed criteria |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Reconstruct and interpret the dispersal and subsequent documented history of a bounded excavation collection or set of collections, and deliver the linked evidence and interpretation package |
| How much | 1 accepted research package |
| How well | Agreed question, collection and source coverage, traceable provenance and link uncertainty, documented analysis, rights and restrictions, and auditable recipient acceptance |
| How long or cycle | From the recorded start of attributable work through the first accepted handoff, with downstream treatment linked for waste caused by the work |
| reference_flow_link | research_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted archive-based research package on dispersed archaeological collections |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | provider and authorized recipient; agreement and acceptance criteria; research question and original contribution; originating excavations and collection coverage; archive scopes and exclusions; relationship evidence and certainty; rights restrictions and access controls; interpretation and versioned deliverable manifest; acceptance evidence and date; geographic and temporal boundary; supplier interfaces and allocation; inventory gaps |

The package includes the agreed interpretation, linked source register, documented cross-archive relationships, unresolved cases, and a manifest that identifies the delivered version and carries reuse restrictions. Count the exact accepted version once. Scans, archival identifiers, artifact entries, excavation seasons, website releases, publications and study hours are attributes or activity records, with no separate reference output under this PCR.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | research_package | Number of items | Item(s) | Use cp_acceptance to count one accepted package, including any revisions before acceptance in the same count. |
| same_reference | all inventory rows | Declared research package count | Item(s) | Aggregate per reference flow. Keep each exchange numerator in its declared unit. |
| meter_unit | evidence_access_power; analysis_power; handoff_power | Energy | MJ | Convert attributable readings once using 1 kWh = 3.6 MJ. Retain the meter boundary, original reading and time interval. |
| travel_units | passenger_rail; passenger_air; passenger_car | Transport performance | passenger-km or vehicle-km by exchange | For rail and air, use actual passenger legs with route distance. For car, count the vehicle distance once and assign the attributable vehicle share. Match the upstream transport measure and avoid duplicate occupancy adjustment. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented externally agreed scope and recipient at the start of attributable research. Declare the pre-existing holdings, prior research and existing digital records as historical inputs. |
| starting_condition_role | Foreground study of existing archives and collections, with linked upstream supplies and actual waste treatment |
| product_classification_scope | Original research into dispersed excavation collections within CPC 3.0 81222 |
| recursive_input_rule | Use an identified supplier service with a matched lifecycle inventory, or replace it with the disaggregated supplier resources. Count new partner work commissioned or supplied for the package once, including documented in-kind work. |
| upstream_dataset_requirement | Match actual electricity market and supply voltage, transport mode and distance basis, geography, imaging, compute time, storage or transfer interfaces, consumable grades, attributable facilities and treatment route. |
| disclosure | Record assignment period and work sites, collection date range and exclusions, restrictions, platform versions, acceptance cutoff, separate project outputs, physical exclusions and any unresolved inventories. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| historical_cutoff | archival sources and added research work | Treat the historical dig, past transportation and collection histories as study evidence. Include attributable project design, permissions and rights work, actual archive visits, fresh scanning and transcription, review and any new contributor work incorporated before package acceptance. Preserve permissions and record later contributions as distinct additions. | oxford-aoe-project; oxford-aoe-records; stevenson-scattered-2019 |
| provenance_cutoff | source identification and analysis | Preserve archive and shelfmark, date and document type, original wording, source legibility and evidence of copying. Distinguish intended allocation, dispatch, confirmed receipt and later accession or movement. Shared place names, dates or object marks are leads. Require corroboration for a confirmed link and retain competing explanations, contradictory evidence and unresolved joins. | oxford-aoe-records; stevenson-aoe-2017; stevenson-multisited-2016 |
| delivery_cutoff | interpretation, recipient and provider operations | Include attributable interpretation, validation and agreed transfers through first acceptance, including unsuccessful retrievals, rework and controlled publication or restricted deposit if agreed as the delivery method. Exclude separately scoped dissemination, routine post-acceptance hosting, unrelated recipient use and later website contributions. Attribute actual waste handling arising from in-scope work even if disposal occurs after acceptance. | ukri-aoe-output; ucl-aoe-project; eu-pef-2021 |
| supply_chain | process resources and treatment | Link the actual foreground's upstream energy, material, equipment and facility shares, research travel and provider services. Where material, inventory separately by carrier and interface actual lodging, heat, equipment and document freight in addition to the process cards below. Preserve evidence source, unit and scope for each added atomic flow. Link actual treatment as technosphere and add direct elementary exchanges only with evidence of substance, compartment, point and quantity. | eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| archives | Research design, rights and evidence acquisition | required | Define the question and research boundary, consult archives and track project-induced access and imaging | foreground research | per reference flow |
| interpretation | Provenance reconciliation and interpretation | required | Verify traceable cross-archive relationships, record uncertainty and interpret supported historical conclusions | foreground research | per reference flow |
| handoff | Package preparation, exchange and acceptance | required | Reconcile versions, acceptance and procedure for access, future corrections and reuse | foreground research | per reference flow |
| closeout | Attributable material and waste reconciliation | conditional | Include when resources or waste require treatment, return or documented retention | foreground support | per reference flow |

### Process: Research design, rights and evidence acquisition (`archives`)

#### Inputs

##### Product flows

###### Archive workstation and scanner electricity (`evidence_access_power`)

Include attributable archive workstations, image capture, repeat scans and local shared support at the measured site interface.

- Selected flow: Archive workstation and scanner electricity
- Flow property / unit: Energy / MJ
- Amount rule: Sum attributed electricity from cp_energy and convert once to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: stevenson-scattered-2019; eu-pef-2021

###### Passenger rail travel for archival research (`passenger_rail`)

Include completed research rail legs when actually used. Retain the operator and applicable service geography.

- Selected flow: Passenger rail travel for archival research
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Use attributable completed passenger-km using cp_travel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_travel`
- Sources: stevenson-scattered-2019; eu-pef-2021

###### Passenger air travel for archival research (`passenger_air`)

Include actual completed air legs only where in study scope. Record cabin class and distinguish research from independent dissemination or personal travel.

- Selected flow: Passenger air travel for archival research
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Use attributable completed passenger-km using cp_travel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_travel`
- Sources: stevenson-scattered-2019; eu-pef-2021

###### Passenger car travel for archival research (`passenger_car`)

Where a car is used, keep actual vehicle and fuel class and count each shared leg once before assignment.

- Selected flow: Passenger car travel for archival research
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Use attributable completed vehicle-km using cp_travel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_travel`
- Sources: eu-pef-2021

###### Procured archival document imaging (`supplier_scan`)

Include only an actual supplier imaging delivery with a bounded batch and scope. Retain the pages and retries as capacity drivers if evidenced. Reused scans of historical originals require no fresh scan exchange.

- Selected flow: Procured archival document imaging
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count unique accepted supplier imaging batches and match their inventory using cp_imaging.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_imaging`
- Sources: stevenson-scattered-2019; eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Provenance reconciliation and interpretation (`interpretation`)

#### Inputs

##### Product flows

###### Local research computing electricity (`analysis_power`)

Include attributable workstations, digitized-record review, linkage, cross-checking and correction. Distinguish them from metered archive and handoff work.

- Selected flow: Local research computing electricity
- Flow property / unit: Energy / MJ
- Amount rule: Sum attributed electricity from cp_energy and convert once to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: stevenson-aoe-2017; eu-pef-2021

###### Procured virtual computing instance use (`supplier_compute`)

Include where an external compute instance is actually supplied. Match instance type, job, host region and the provider's inventory boundary.

- Selected flow: Procured virtual computing instance use
- Flow property / unit: Compute time / instance-hour
- Amount rule: Sum attributable instance-hours by instance type and region using cp_compute.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_compute`
- Sources: eu-pef-2021

###### Procured project digital storage (`supplier_storage`)

Include separately attributable project storage if the matched compute service excludes it. Declare storage class, region, replication and duration up to handoff.

- Selected flow: Procured project digital storage
- Flow property / unit: Storage service / GB-month
- Amount rule: Use logged provider GB-month for the project to acceptance via cp_storage with matching interface.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_storage`
- Sources: eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Package preparation, exchange and acceptance (`handoff`)

#### Inputs

##### Product flows

###### Handoff workstation electricity (`handoff_power`)

Include attributable review, packaging, integrity verification and digital transfer preparation before acceptance. Count the relevant metered scope once.

- Selected flow: Handoff workstation electricity
- Flow property / unit: Energy / MJ
- Amount rule: Sum attributed electricity from cp_energy and convert once to MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: eu-pef-2021

###### Procured digital file transfer service (`supplier_transfer`)

Include a separately supplied and material delivery transfer only when the transfer can be separated from a bundled provider inventory. Retain the actual network interface and transmission region.

- Selected flow: Procured digital file transfer service
- Flow property / unit: Transferred data / GB
- Amount rule: Sum actual attributable transfer bytes, including retries that used resources, on the provider GB basis using cp_transfer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_transfer`
- Sources: eu-pef-2021

###### Uncoated office printing paper (`office_paper`)

Include actual uncoated office paper issued for research documentation when used. Add different material grades in separate cards.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Measure net paper used after usable returns using cp_paper.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted archive-based research package on dispersed archaeological collections (`research_package`)

Count the whole recorded package once at its first documented acceptance by the authorized external recipient.

- Selected flow: Accepted archive-based research package on dispersed archaeological collections
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: ukri-aoe-output; oxford-aoe-project; oecd-frascati-2015

##### Waste flows

##### Elementary flows

### Process: Attributable material and waste reconciliation (`closeout`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded uncoated office paper (`paper_waste`)

Where generated, match paper to the actual collection and treatment route, including confidentiality requirements. Retained evidence and returned holdings remain separately documented.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Use measured net mass or matched recipient quantities in cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: eu-pef-2021

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| single_output | delivered package and other outputs | Allocate work dedicated to the package directly. Evidence register, links, commentary and manifest are components of one accepted package. If an independently delivered paper, exhibition, platform or follow-on research shares activities, subdivide by documented purpose or project records before physical allocation. | ukri-aoe-output; stevenson-scattered-2019; eu-pef-2021 |
| common_resources | equipment, sites, supplier services and travel | Subdivide by actual meter, job or trip leg. Allocate residual shared resources with a causal driver measured over the same resource and time population. Examples include equipment-hours weighted by observed demand, attributable compute instance-hours for comparable instances and documented use shares for multipurpose trips. Reconcile shares to totals, disclose residuals, and test a reasonable alternative for material shared flows. Use artifact or record counts only as independently justified drivers for a specific measured activity. Never use them as overall allocation or as a resource proxy. | eu-pef-2021 |
| supplier_overlap | partner, supplier and recipient interfaces | Reconcile unique accessions, transfers, work sessions and supplier scope. Include either the matched supplied inventory or its physical components. Separate volunteer or in-kind work from its measured travel and resource use. Awards, invoices and historical value are financial descriptors. Do not allocate by them or credit hypothetical shipping avoided through digital sharing. | ukri-aoe-award; stevenson-scattered-2019; eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_provenance | archives; interpretation | provenance register | Archive intake and research review register | corpus scope; shelfmark; archive and holding institution; document type and date; original expression and normalization; intended destination, dispatch, receipt or accession; derived file/version; rights, consent where applicable and access conditions; relationship confidence; review and contribution date | Transcribe and preserve an unaltered source locator. Check agreements and permissions with the relevant custodian or contributor. Corroborate relationships using genuinely independent evidence when available and document conflicting or derivative evidence. Preserve distinct record identities and classify relationships as corroborated, provisional, disputed or unresolved. | records | per source, relationship and review | project authorization through acceptance, with historical dates recorded separately | participating archives, museums and new contributors | reconcile by stable record and relationship IDs per reference flow | traceable register, source history, permissions and versioned review log |
| cp_energy | archives; interpretation; handoff | archive and analysis equipment electricity | Meter and interval records | site and supply voltage; meter and equipment IDs; interval, kWh and load state; project activity; shared numerator and denominator; allocation residual | Use direct metering first. Match plug or submeter reads to scanning, research and handoff logs. Estimate uncovered attributable use only from documented comparable measured power and operating time, with uncertainty and shared meter reconciliation. | kWh | per logged interval or session | project start to first acceptance | each actual workspace and electricity supply | per reference flow | meter coverage, instrument check, allocation balance and measurement or estimate tags |
| cp_travel | archives | qualifying research travel | Completed itinerary and work records | unique leg and date; origin and destination; mode, carrier, class and vehicle where applicable; verified distance; travellers; research purpose and share | Reconcile completed trips to visits, carrier records or a documented routing source. Include each attributable passenger leg or vehicle leg once, excluding cancelled legs and separately scoped travel. | passenger-km or vehicle-km | per completed leg | actual project travel | actual routes and transport suppliers | per reference flow | trip ledger, attendance proof, route source and shared-purpose allocation |
| cp_imaging | archives | new external scanning | Delivery record and scanning log | archive and file IDs; supplier batch, scope and date; new or prior capture; actual pages, scans and retries; acceptance; equipment, material and energy inclusions | Match delivered scans to archival locators and provider production and receipt evidence. Identify reused or pre-existing scans and separately log newly supplied work, including attributable failed attempts. | Item(s) | per delivered batch | approved acquisition work | actual scan facilities including partner work | per reference flow | supplier or in-kind production record, batch scope, overlap check and transfer records |
| cp_compute | interpretation | purchased processing | Job and provider usage logs | project and job IDs; date; instance type, runtime and region; measured resource if separately supplied; supplier inventory scope | Match actual job runs to provenance work and remove duplicate job and provider records. Reconcile unused reserved capacity only as justified by the actual supplier accounting. | instance-hour | per job or metered billing interval | project processing including rework | actual compute regions and provider boundary | per reference flow | execution and usage records and provider scope |
| cp_storage | interpretation | purchased storage | Provider usage logs | project account, region, storage class, replication scope, capacity-time reading and interval, bundled provider scope | Tie actual usage windows and logged GB-month to the project and exact provider convention. Prorate across acceptance cutoff and shared accounts only on documented usage. | GB-month | per provider interval | from first project storage to acceptance | actual storage region and service | per reference flow | provider usage documentation, cutoff and scope reconciliation |
| cp_transfer | handoff | purchased file transfer | Transfer and receipt records | transfer ID; sending and receiving endpoints; project and version; byte count; retries; date; network coverage and units | Match transfer and retry records to the package. Reconcile actual separately purchased transfers with hosting and storage boundaries. | GB | per actual transfer | preparation to first acceptance | actual transfer endpoints and region | per reference flow | transfer log, provider scope and manifest receipt |
| cp_paper | handoff | printing paper input | Material issue and return log | paper grade, issue and usable return masses, source, tare and study purpose | Weigh or verify documented net issue and remove unused returns. Separate distinct grades and independently supplied printing. | kg | per issue or return | packaging and preparation | actual work sites | per reference flow | issue slip, scale or verified mass documents and return reconciliation |
| cp_acceptance | handoff | reference research package | Agreement, version manifest and recipient acceptance | project and recipient; scope, coverage and criteria; method and interpretation; source and relationship register; versions or checksums; rights, justified exclusions and uncertainty; authorized acceptance date and evidence | Match the exact manifest and acceptance criteria to signed or contract-defined equivalent external acceptance. Supply permitted evidence and cite restricted material by approved reference. Confirm no earlier accepted version of the same agreed package was counted. | Item(s) | once per accepted package | commissioning through first acceptance | provider, authorized recipient and applicable repository | per reference flow | agreement, dated version manifest and recipient record |
| cp_waste | closeout | discarded paper output | Waste collection and treatment record | material grade, waste lot and date, gross and tare mass, retained and returned quantities, recipient, handling and treatment | Reconcile actual quantities and match each unique transfer to treatment and required confidential handling. Preserve gaps where the downstream route remains unverified. | kg | per waste lot or receiver record | attributable generation through handover | place of production and waste receiver | per reference flow | scale or receiver quantity, retention or disposal record and treatment receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| convert_electricity | evidence_access_power; analysis_power; handoff_power | Multiply final attributed kWh by 3.6 to obtain MJ. Sum distinct metered shares and retain unexplained residuals without duplicating meter levels. | cp_energy; actual kWh and attributed fractions | MJ | eu-pef-2021 |
| distance_basis | passenger_rail; passenger_air; passenger_car | For rail and air multiply each completed leg distance by actual traveller count and its applicable research share and sum by mode. For car multiply unique actual vehicle distance by the attributable activity share. Keep upstream occupancy conventions aligned. | cp_travel; completed leg, distance, travellers and attribution | passenger-km for rail or air; vehicle-km for car | eu-pef-2021 |
| sum_attributed_inventory | all inventory rows | Sum assigned unique exchange records per reference flow in each declared numerator unit. Preserve each scope and use one unique exchange or its disaggregated rows. When estimating any gap provide the activity inputs, representative dataset, uncertainty and materiality. | cp_acceptance; cp_energy; cp_travel; cp_imaging; cp_compute; cp_storage; cp_transfer; cp_paper; cp_waste | per reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| source_provenance | evidence register | Preserve archivist or custodian, source locator, citation granularity, original language, transcription and translations as separate linked records. Distinguish original evidence, copies, historical descriptions and new annotations. Obtain consent where applicable and document reproduction, publication and reuse restrictions. Restrict access or provide an approved substitute record when required. | cp_provenance; archive permissions, contributor agreement and restricted evidence register |
| destination_certainty | linked evidence and interpretation | Document confidence, counter-evidence, missing holdings and plausible alternative destinations. A historical receipt only supports the relationship and scope attested in that receipt. Historical custody cannot determine present location or legal ownership. Reconcile overlaps and alias names without collapsing distinct collection or archive states. | cp_provenance; independent source locators, reviewer decision and corrections log |
| actual_resource_coverage | physical inventory | Disclose measured, supplier-reported, estimated, justified absent and unresolved quantities separately. Report the meters, upstream and provider coverage, material shared loads, treatment, exclusions and limits. Keep historic source counts, grant totals and present archive views separate from environmental activity. | actual collection protocols and scope reconciliation |
| comparability | downstream comparison | Compare only when question, archive and collection coverage, treatment of uncertainty and restrictions, recipient deliverables, time horizon and inventory boundary are materially comparable. Reference count alone does not support comparison. | cp_acceptance; cp_provenance; reported inventory scope |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_scope | research_package | Require an original and bounded historical or archaeological question, multiple traceable source archives, external agreement and recipient acceptance evidenced against the exact version. Reject multiple archive records, listed outcomes, visits, hours or downloads as the reference count. | unsd-cpc3-2025; oecd-frascati-2015; ukri-aoe-output |
| check_evidence | evidence and interpretation | Require independently traceable evidence for any corroborated allocation-to-receipt or receipt-to-holding link. Record contradictions or failure to verify, duplicate and derivative records, interim conclusions, and later changes with a version and author. Verify confidentiality, permission and contributor controls. | oxford-aoe-records; stevenson-aoe-2017; stevenson-multisited-2016 |
| check_units | measurements and attribution | Verify the one package count and each per-reference basis, actual travel and power units, source links and scope across stages and suppliers. Check quantities and shared-resource shares against their measured totals and rule out duplicate records, bundled services and inappropriate credits. | eu-pef-2021 |
| check_completeness | physical inventory and treatment | Treat missing material identities, quantities or supplier and treatment links as completeness gaps. Require actual absence evidence for inapplicability, and distinguish metered zero, estimate and missing evidence. Never assert a direct release from an unexplained waste balance. | eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Cradle-to-handoff research service inventory for the declared package, with actual delivery, upstream and waste links |
| excluded_use | Excavation inventory, museum operations or hosting benchmark, artifact authentication or proof of ownership, legal or universal heritage claim |
| required_metadata | Provider and named recipient; commissioned scope and acceptance; package version and restrictions; collection, archive, time and location boundary; uncertainty in links; supplier and project interfaces, allocation and exclusions |
| required_quality_disclosure | Source provenance, collection and rights gaps, access restrictions, physical coverage and estimates, unresolved flows and residuals, transport and supplier assumptions |
| update_trigger | Material change to research scope, accepted version, source rights, coverage or certainty, supplier routes, inventory boundary, allocation or treatment; preserve prior version provenance |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC 3.0 explanatory notes, PDF p. 409, subclass 81222. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classifies history and archaeology R&D, including archival and museum studies. |
| ukri-aoe-award | official_guidance | UKRI Gateway to Research, award AH/L004569/1, project ID 68C9577A-479D-4FD0-8EAB-EBDCAEAE9B0B, abstract, fund and outcome links. https://gtr.ukri.org/gtr/api/projects/68C9577A-479D-4FD0-8EAB-EBDCAEAE9B0B | Confirms the grant-scoped research route, Oxford lead, AHRC funding and planned research resource. The award amount is financial context. |
| ukri-aoe-output | dataset | UKRI Gateway to Research, AH/L004569/1, database outcomes Project website and database and Artefacts of excavation website. https://gtr.ukri.org/gtr/api/outcomes/researchdatabaseandmodels/A6E721C9-5DC1-4B39-99A8-63AD50FCFF57 and https://gtr.ukri.org/gtr/api/outcomes/researchdatabaseandmodels/3ED2140E-EDA1-4DCD-873A-A7DFDCF768B5 | Both registrations report external provision in 2015 and link to the same resource. Neither is an acceptance certificate or a package inventory. |
| oxford-aoe-project | literature | Griffith Institute, University of Oxford, Artefacts of Excavation, About the Project and Home archive notice. https://egyptartefacts.griffith.ox.ac.uk/project/ and https://egyptartefacts.griffith.ox.ac.uk/ | Research questions and original topic scope, with the current read-only archive and distinction between current archive and the research period. |
| ucl-aoe-project | literature | UCL Petrie Museum, Artefacts of Excavation, About the project, Aims, Publications and Find out more. https://www.ucl.ac.uk/engage/museums-collections/petrie-museum-egyptian-and-sudanese-archaeology/about-petrie-museum/projects-petrie-museum/artefacts-excavation | Roles of the collaborators and research and dissemination uses of the named website. |
| oxford-aoe-records | dataset | Griffith Institute, Destinations and Decoding Distribution Documents, PDF pp. 3, 5–9 and 14–16. Records PMA/WFP1/D/22/18.1 and PMA/WFP1/D/22/61. https://egyptartefacts.griffith.ox.ac.uk/destinations/ and https://egyptartefacts.griffith.ox.ac.uk/sites/default/files/Distirbution%20list%20guide.pdf and https://egyptartefacts.griffith.ox.ac.uk/pmawfp1d22181/ and https://egyptartefacts.griffith.ox.ac.uk/pmawfp1d2261/ | Distinguishes object list, intended allocation, dispatch, receipt and later collection history. Shared references to Haraga and Lahun alone cannot establish an exact link. |
| stevenson-aoe-2017 | literature | Alice Stevenson (2017), Artefacts of Excavation, Archaeology International 20, pp. 58–63, Project Website, Fig. 2 and Acknowledgements. https://doi.org/10.5334/ai-352 | First-hand account of the searchable collection-level output, digitized archive inputs, Glasgow Museums letter (EES Lucy Gura Archive Dist 17.10), and collaboration scope. |
| stevenson-scattered-2019 | literature | Alice Stevenson (2019), Scattered Finds, Acknowledgements pp. v–vi, chapter 3 and Fig. 3.5 (EES.DIST.28.10b). https://doi.org/10.14324/111.9781787351400 and https://discovery.ucl.ac.uk/id/eprint/10065026/1/Scattered-Finds.pdf#page=6 | Documents new digitization and uploading, museum and archive coordination, visits, and interpretation. Distinguishes the earlier pilot and the later published book. |
| stevenson-multisited-2016 | literature | Alice Stevenson, Emma Libonati and Alice Williams (2016), A selection of minor antiquities, World Archaeology 48(2), pp. 282–295, conclusion and funding statement. https://doi.org/10.1080/00438243.2016.1165627 | Shows cross-institution research and interpretive use of archival connections across multiple sites, beyond transcription. |
| oecd-frascati-2015 | handbook | OECD, Frascati Manual 2015, chapter 2, §§ 2.5–2.8. https://doi.org/10.1787/9789264239012-en | Distinguishes novel, creative, uncertain, systematic and transferable research work from routine services. |
| eu-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2.1–3.2.2, 4.4.2–4.4.4, 4.5–4.6. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Supply-chain boundaries, electricity, data quality, subdivision and physical allocation. Supplies no default package quantities. |
