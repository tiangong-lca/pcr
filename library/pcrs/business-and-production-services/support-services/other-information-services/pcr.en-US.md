---
pcr_id: pcr.business-and-production-services.support-services.other-information-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Subscriber-specific email news monitoring reports

## 1. Scope and Applicability

Apply to a monitoring provider that delivers a scheduled electronic report by email to a specified business subscriber. The report communicates matches to the subscriber's agreed terms or topics from a documented set of online news publications within a defined reporting window. The provider performs automated source monitoring and matching and compiles recipient-specific results. Include operator review only when it forms part of the purchased service and the work is evidenced. CPC 3.0 subclass 85991 includes news and press clipping services as well as telephone-based information and information search services. This PCR covers a narrower delivered-report service. Source `unsd-cpc3-85991-2025`.

The Court of Appeal records that PRCA members subscribed to Meltwater News and that Meltwater used customer-specified terms and a defined period to report matches from monitored publications by email. The UK Supreme Court describes automated matching and reports provided by email or through the provider's website. The CJEU identifies the provider, business users, and keyword-based reports, and addresses temporary copies made during web browsing. The High Court records example lookback windows of a day or a week. A later Meltwater public procurement service definition describes recurring customized digests and optional manual curation. The decisions establish that the historical service was performed. The later service definition supports report scheduling and possible review arrangements. For each study, verify the actual schedule, edition delivery and acceptance, applicable rights, any actual contracted review and physical activity quantities. Use the NLA briefing to identify rights and terms to verify for NLA-represented content. Establish the actual authority for the selected sources, activities and recipient in the applicable jurisdiction, including access, processing and delivery of each included type of material. Sources `ewhc-meltwater-2010`, `ewca-meltwater-2011`, `uksc-prca-2013`, `cjeu-prca-2014`, `nla-monitoring-briefing` and `meltwater-gcloud14-2024`.

Exclude general media lists and directories, one-off information search, telephone information and call centres, standalone indexing or portal access, subscription negotiation, rights management, separate specialist advice, market research or opinion surveys, PR planning, original news production, full-text redistribution even where separately licensed, and library or archive operations. Independently sold data processing or hosting is outside the reference product. Purchased infrastructure serving the monitoring work may enter its inventory as a supporting input. Source `unsd-cpc3-85991-2025`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-information-services |
| classification_refs | CPC 3.0 85991 Other information services (narrower) |
| covered_products | One scheduled subscriber-specific email news monitoring report edition from a defined publication set and reporting window |
| excluded_products | Telephone information or call centres, one-off information search, media lists, standalone indexing or portal access, subscription or rights management, advice, market surveys, PR planning, original news or full-text redistribution, library or archival work, and independent hosting or data processing |
| representative_product | One accepted email edition of a business subscriber's agreed online press monitoring report |
| production_route | Scope setup → automated source monitoring and matching → deduplication and any evidenced contracted operator review → report compilation, email delivery and acceptance reconciliation |
| market_state | Delivered to the agreed subscriber destination and eligible under the declared acceptance criteria |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the scheduled subscriber-specific monitoring results for a defined window and set of online news publications. |
| How much | One eligible report edition for one contracted subscriber account and its agreed destination set. |
| How well | Verify the configured source coverage, terms or topics, window, duplicate screening, applicable rights, contracted operator checks if any, and delivery to the agreed destination with the applicable acceptance evidence. |
| How long or cycle | From attributable setup and monitoring for the identified reporting window to the reconciled delivery and acceptance cutoff for that edition. |
| reference_flow_link | `accepted_monitoring_edition` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted subscriber-specific email news monitoring report edition |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | study-local subscriber account and edition keys; agreed destination set and email delivery evidence; outlet set version and coverage outcome; search terms or topics identifier; report window with time zone and cadence; permitted content types and provenance of provider and recipient rights; duplicate and no-match policy; contracted operator review and acceptance criteria if applicable; participating sites and providers with accounting period and coverage gaps |

The count property and unit group define how to measure the service. A Tiangong exchange UUID requires separate verification of this scoped output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_edition` | accepted_monitoring_edition | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one edition per unique study-local subscriber account and scheduled edition key when cp_delivery establishes eligibility by cutoff. Merge duplicate sends, delivery attempts, destinations for one account, and corrections of the same edition. Count an explicit no-match edition only if it is in the agreed scope, records show sufficient coverage and it meets the same delivery and acceptance criteria. Exclude failed, cancelled and unverified editions from the count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The provider begins attributable setup or execution of an agreed subscriber monitoring schedule for an identified publication set, terms or topics, and report window. |
| starting_condition_role | foreground_start |
| product_classification_scope | Provider-side automatic online press monitoring and preparation of one subscriber-specific email edition through reconciled initial delivery |
| recursive_input_rule | Bound any subcontracted monitoring portion by contracted task, site and time. Use a compatible supplier inventory once for that portion or trace its constituent resources once. Attribute only the uncovered work when a verified partial supplier inventory is used. |
| upstream_dataset_requirement | Match electricity, equipment, digital services and waste treatment to the serving site or region, period, technology, compatible units and supplier coverage. Link downstream treatment caused by in-scope operations where material. |
| disclosure | Record the subscriber and publisher roles, monitored source-set version, job and delivery milestones, accounting cutoff, contracted checks, resource boundary, use of supplier data and unresolved gaps using redacted metadata. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_monitoring` | scope setup and monitoring | Include attributable rule setup and maintenance, authorized intake of already-published source records, and the attributable share of shared intake and indexing used by the monitoring assignments. Include subscriber-specific matching for the documented publication set and period. Exclude publisher editorial production and ordinary provision of the original publications, independent indexing or search sold as a separate product, and unauthorized source or content use. | unsd-cpc3-85991-2025, ewca-meltwater-2011, uksc-prca-2013, nla-monitoring-briefing |
| `boundary_handoff` | report preparation and delivery | Include deduplication, formatting, evidenced contracted operator review, reconciliation of initial email delivery, and attributable pre-cutoff retries or corrections. End at the agreed handoff evidenced by delivery to the agreed destination and any additional acceptance required by the assignment. Exclude recipient reading and devices, forwarding, downstream article access, and separate archival access. An email transport receipt alone cannot establish contractual acceptance when further evidence is required. | ewca-meltwater-2011, uksc-prca-2013, cjeu-prca-2014, nla-monitoring-briefing |
| `boundary_support` | upstream support and transfer | Include attributable support for monitoring, report preparation and handoff, including electricity, equipment manufacture, contracted compute or storage, transmission through the agreed destination, and treatment of waste generated by these operations where material. Record licensed content access and service charges as scope or rights evidence where relevant. Exclude the monetary flows from physical inventory. Reconcile owned, hosted and network coverage by resource and stage. | itu-l1410-2024, ghg-protocol-product-2011, nla-monitoring-briefing |

## 6. Process Inventory Structure

The cards describe exchanges to check against actual records. Also screen site heat, cooling water, backup fuel, additional network or storage equipment, materials, transport, and direct releases where attributable. Split each material exchange by actual source, technology, site and coverage into its own row. Document why an exchange is absent or already covered and retain any unresolved material gap. The historical case supplies no default quantities or ranges.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| setup_monitor | Configure and monitor the agreed publications | required | The provider applies a subscriber-specific scope and produces matching records for the assigned window | foreground production | per reference flow |
| compile_deliver | Compile and deliver the identified report edition | required | The provider prepares and reconciles the agreed report edition through initial email handoff | foreground production | per reference flow |
| service_support | Attribute operating and equipment resources to the service | conditional | Material controlled or purchased support is demonstrated for setup, monitoring, compilation or handoff | attributable support | per reference flow |

### Process: Configure and monitor the agreed publications (`setup_monitor`)

#### Inputs

##### Product flows

###### Purchased virtual computation (`hosted_monitoring_compute`)

When an external provider supplies compatible virtual CPU capacity-time for source ingestion, indexing or matching, separate measured job workloads from unrelated services. Record the serving region and electricity, equipment and cooling coverage of the provider dataset.

- Selected flow: Hosted virtual CPU computation service
- Flow property / unit: Virtual CPU capacity-time / vCPU*h
- Amount rule: Attributable hosted virtual CPU capacity-time per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosted`
- Sources: itu-l1410-2024

###### Purchased index storage (`hosted_index_storage`)

When separately accounted external storage supports the authorized intake and report window, collect compatible occupied capacity-time through the cutoff. Use the provider's actual replication and coverage evidence. Resolve overlap with bundled compute or storage before adding a separate exchange.

- Selected flow: Hosted object storage service
- Flow property / unit: Data storage capacity-time / GB*h
- Amount rule: Attributable hosted object storage capacity-time per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosted`
- Sources: itu-l1410-2024

### Process: Compile and deliver the identified report edition (`compile_deliver`)

#### Outputs

##### Product flows

###### Accepted report edition (`accepted_monitoring_edition`)

Count the unique subscription edition for the defined window after reconciling scope, delivery and applicable acceptance. The report is the delivered product. Individual matches and link destinations are descriptors of its contents.

- Selected flow: Accepted subscriber-specific email news monitoring report edition
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: unsd-cpc3-85991-2025, ewca-meltwater-2011, uksc-prca-2013, nla-monitoring-briefing

### Process: Attribute operating and equipment resources to the service (`service_support`)

#### Inputs

##### Product flows

###### Electricity at provider-controlled sites (`monitoring_electricity`)

Collect attributable site electricity for equipment operated by the provider, including operator workstation use and locally run server loads where present. Deduplicate submeter totals against covering meters and any amounts captured in supplier data.

- Selected flow: Facility alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable site electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: itu-l1410-2024, ghg-protocol-product-2011

###### Laptop manufacture share (`operator_laptop`)

Where staff use a provider-accounted laptop for setup, contracted review or release, assign the evidenced share of its manufacture over its supported service life. Account for use-stage electricity in the covering electricity or supplier inventory.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable fraction of laptop manufacture per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: itu-l1410-2024

###### Server manufacture share (`monitoring_server`)

Where the provider accounts for a physical server used by the service, allocate its manufacture across evidenced lifetime use. Exclude hardware already covered in the purchased digital service inventories.

- Selected flow: Rack-mounted computer server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable fraction of server manufacture per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: itu-l1410-2024

###### Purchased data transmission (`delivery_network`)

Where separately modelled, collect attributable traffic of the purchased packet transmission that serves authorized source intake and initial report delivery through the agreed destination. Keep distinct links separate and use a compatible transmission inventory. Exclude traffic for subsequent subscriber access to publisher content.

- Selected flow: Packet-switched internet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable data volume transmitted through each modelled link per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_network`
- Sources: itu-l1410-2024

#### Outputs

##### Waste flows

###### Retired operator laptop (`discarded_monitoring_laptop`)

When the attributable laptop fleet generates separately accounted waste, link each verified retirement and material amount to its treatment route and lifetime use share. Exclude treatment already covered by the equipment or supplier inventory.

- Selected flow: Separately collected discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass sent to the documented treatment route per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: itu-l1410-2024

###### Retired monitoring server (`discarded_monitoring_server`)

When a provider-accounted rack-mounted server becomes separately recorded waste, link the recorded retired mass and treatment to the resource share. Exclude treatment already covered by equipment or provider inventory.

- Selected flow: Separately collected discarded rack-mounted computer server
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass sent to the documented treatment route per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: itu-l1410-2024

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_monitoring` | ingestion, indexing and shared infrastructure | Subdivide by source group, job type, provider, site and interval where observable. Assign directly measured subscriber resources first and share upstream index work across all uses of that index on a corresponding physical or operational driver. Use matched load, capacity-time, or separately measured link traffic where each tracks consumption of the pool. Document driver completeness, coverage of other services and idle capacity, reconciliation to the source pool, and sensitivity where alternative choices could change the result. | itu-l1410-2024, ghg-protocol-product-2011 |
| `allocate_edition_work` | subscriber-specific work and nonaccepted attempts | Use compatible subscriber job workload and attributable operator device use where relevant. Retain attributable in-scope setup, duplicate or rejected hits, rework and failed delivery resources within the defined service cohort and period. Count accepted unique editions only. Publisher articles, alerts replicated to addresses within the same account and internal index records are intermediate information. Allocate shared resources separately if another distinct service is sold. Use article counts only if independently shown to represent the relevant resource pool. Exclude report prices and licence fees from resource allocation. | ewca-meltwater-2011, itu-l1410-2024, ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_monitor | setup_monitor | monitoring and match evidence | assignment and job records | local account and edition keys, agreed window and time zone, versioned outlet set, search rule version, applicable rights attestations, coverage and outage flags, job workload, matched and deduplicated result counts | Reconcile the scope and authorization attestations with versioned source coverage and subscriber job logs. Reconcile processing status against the agreed outlets for the window and apply the assignment’s coverage criteria. Record outages, unresolved coverage and confirmed no-match results separately. Keep only redacted scope and activity data in the study. | activity counters, duration and identifiers | Per scope change and reporting window | Attributable setup and each selected monitoring window | Monitoring operator and source-intake suppliers | Join jobs to editions and resource pools without increasing the per reference flow denominator. | Assignment and job records, authorization evidence, coverage exceptions and matching reconciliation |
| cp_delivery | compile_deliver | reference product and delivery activity | report and handoff records | local subscriber and edition keys, destination group key, version and window, declared coverage outcome, duplicate and retry states, operator check if contracted, release and delivery times, delivery status and applicable acceptance evidence | Match one scheduled edition to actual email delivery and required acceptance. Check the agreed due time and any permitted late delivery. Reconcile acknowledgement where required and reconcile retries, replacements, no-match editions and failures by cutoff. | Item(s) | Per scheduled edition and delivery event | Through reconciled delivery and the declared acceptance cutoff | Provider release operations and contracted delivery route through recipient handoff | per reference flow | Edition register, delivery acknowledgement or equivalent evidence for the agreed destination, exception log and any required acceptance record |
| cp_hosted | setup_monitor | purchased virtual compute and object storage | segregated provider resource records | service, site or region, job and interval keys, capacity class, virtual CPU time, occupied capacity and duration, duplication or replicas, service coverage | Reconcile actual job metering to provider resource statements and match each row to the corresponding service dataset. Apply only appropriate unit conversions and disjoint coverage. | vCPU*h or GB*h for the respective exchange | Per job or metering interval | Same accounting period as selected reports and attributable setup | Actual hosting providers and serving regions | per reference flow | Compatible provider meter exports, unit basis, replica and coverage disclosure |
| cp_assets | service_support | site electricity, owned equipment and equipment waste | meter and asset records | site, interval, meter and asset keys, electricity, workload or power and time, asset specifications, service life and use, retirement mass and treatment | Reconcile metered loads to site totals and log device activity. Link asset shares to the asset register and separately tracked retirement and treatment records. | kWh, Item(s) or kg for the respective exchange | Per meter interval or asset event with periodic usage review | Same service accounting period with supported service-life records | Provider-controlled sites and actual waste handlers | per reference flow | Meter coverage, activity and lifetime records, and treatment evidence |
| cp_network | service_support | external transmission | link usage records | route and segment keys, timestamps, traffic bytes, source intake or email handoff stage, retries, network dataset coverage | Reconcile transfer records to route coverage and verify separate link inventories. Convert bytes to GB at one billion bytes per GB for decimal GB. Exclude covered overlap and downstream reading traffic. | GB | Per route interval or transfer | Same accounting period as selected reports and attributable setup | Network segments serving the defined intake and handoff | per reference flow | Traceable metering or provider traffic records, unit definition and nonoverlap statement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_unique_editions` | reference output | Reconcile the edition and delivery ledgers and count unique eligible accepted editions N for the matched service cohorts and accounting period. Require a positive N for normalization. | cp_monitor, cp_delivery | N, accepted editions | ewca-meltwater-2011, uksc-prca-2013 |
| `normalize_resources` | each material inventory exchange | For each resource, sum directly attributable quantities and compatible nonoverlapping shares of common pools. Multiply a shared pool by the attributable driver divided by the complete compatible driver for that pool. Divide the resulting cohort quantity by N and retain each exchange unit. Keep in-scope attempt resources in the numerator when its edition is absent from the denominator. | cp_monitor, cp_delivery, cp_hosted, cp_assets, cp_network, N | Resource or waste quantity per reference flow | itu-l1410-2024, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_eligibility` | eligible editions | Verify terms and source version, coverage, rights for actual use, duplicate policy, report identity, initial delivery and any contractual review or acceptance. Document late, partial, no-match and failed statuses. | Linked redacted assignment, rights, monitoring, report and delivery evidence |
| `dq_resources` | material exchanges | Reconcile activity/resource coverage, accounting period, supplier overlap, device lifetimes and accepted output count. Disclose materially missing measurements, attribution uncertainty and any sensitivity to coverage or shared drivers. | Resource ledgers with allocation reconciliation, served geography, supplier boundaries and quality record |
| `dq_privacy` | study evidence | Preserve a traceable scope and rights audit and provide redacted identifiers, timestamps and outcome metadata. Leave article text, confidential client information, private addresses and access credentials out of the foreground data package. | Stable study keys, redacted audit trail and data release controls |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_edition_scope` | assignment and output | Require a scheduled subscriber-specific email edition tied to an authorized publication set, rule version, agreed window and evidenced delivery by cutoff. Require contractual operator review and formal acceptance evidence where stipulated. A queued, failed, duplicated or unverified report contributes no accepted item. Distinguish an eligible no-match edition from absent coverage. | unsd-cpc3-85991-2025, ewca-meltwater-2011, uksc-prca-2013, nla-monitoring-briefing |
| `validate_unit_and_cohort` | reference and resource denominator | Verify one Item(s) for the report edition, a positive accepted count and matched cohorts and accounting periods for numerator and denominator. Reconcile retries and attributable in-scope failed work against the resource records. Separate resource units from the output count. | ewca-meltwater-2011, itu-l1410-2024, ghg-protocol-product-2011 |
| `validate_coverage` | foreground inventory and supplier data | Verify serving sites or regions, actual route, separate operational and manufacture coverage and the applicable treatment route. Keep missing material exchanges, unsupported scoped native flow identities and unresolved overlaps explicit. Keep later recipient activity, independently purchased publications and rights fees out of the production inventory. | uksc-prca-2013, cjeu-prca-2014, itu-l1410-2024, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset |
| downstream_use | Use as an upstream input to a study purchasing an equivalent scoped subscriber-specific online news monitoring email report edition. |
| allowed_use | Apply to compatible outlet and topic scope, report window and cadence, email handoff, review level, serving geography and supplier coverage. |
| excluded_use | Exclude generic search, portal access, news production, full-text delivery, hosting sold independently, PR services, subsequent subscriber activity and materially different monitoring routes. |
| required_metadata | Subscriber and edition keys, scope and route, coverage outcome, time and cadence, eligible handoff, actual roles, rights attestation, operating geography, datasets and allocation basis. |
| required_quality_disclosure | Report accepted count, failed and duplicate treatment, software and supplier boundaries, covered life-cycle stages, material data gaps, and reference-flow identity and measurement limitations. |
| update_trigger | Reassess after material changes to the source set, matching or delivery route, reporting frequency, contracted review, rights, supplier coverage, resource architecture or recycling route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85991-2025 | official_guidance | [UNSD CPC Ver. 3.0 Explanatory Notes, frozen 30 June 2025 edition](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=461), 85991 and 85999; adjacent 83121, 8315, 83940, 84312–84313, 84394, 84410, 84510–84520 and 85921 | The clipping service inclusion and distinction from PR, hosting, polling, publishing, portals, news agencies, archives and call centres. |
| ewhc-meltwater-2010 | literature | [England and Wales High Court, NLA v Meltwater, 2010 EWHC 3099 (Ch)](https://caselaw.nationalarchives.gov.uk/ewhc/ch/2010/3099), paras. 3–9 and 24–27 | Commercial service, direct subscribers and downstream recipients, defined monitoring windows and email delivery. |
| ewca-meltwater-2011 | literature | [England and Wales Court of Appeal, NLA v Meltwater, 2011 EWCA Civ 890](https://caselaw.nationalarchives.gov.uk/ewca/civ/2011/890), paras. 1–4 and 8–10 | Performed commercial subscription service, monitored publications, subscriber-defined terms and time window, and email reporting, with licensing dispute context. |
| uksc-prca-2013 | literature | [UK Supreme Court, PRCA v NLA, 2013 UKSC 18](https://supremecourt.uk/uploads/uksc_2011_0202_judgment_b4e53c16df.pdf#page=4), paras. 3–7 | Automated matching and reporting by email or website and the separate question of temporary browsing copies. |
| cjeu-prca-2014 | literature | [CJEU, C-360/13, ECLI:EU:C:2014:1195](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=celex%3A62013CJ0360#page=3), paras. 7–14 and operative part | Parties and delivered monitoring reports. The judgment addresses temporary on-screen and cache copies during browsing. |
| nla-monitoring-briefing | extension_guidance | [NLA Media Access briefing on media monitoring emails, headlines, extracts and links](https://www.nlamediaaccess.com/monitoring-agencies/briefing-note-media-monitoring-emails-headlines-extracts-and-links/), practical implications for monitoring organisations and clients | Rights checks by actual route and content type for represented publishers. |
| meltwater-gcloud14-2024 | literature | [Meltwater Media Monitoring and PR Solution, UK G-Cloud 14 service definition](https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/711323/694109367077416-service-definition-document-2024-05-07-1053.pdf#page=11), p. 11, Daily Summaries | Evidence of configurable scheduled editions and available curation options. Verify actual contracted activities in the assignment. |
| itu-l1410-2024 | standard | [ITU-T L.1410 (11/2024)](https://www.itu.int/rec/T-REC-L.1410-202411-I/en), §§ 7.2–7.3 and 10.2–10.4, Annexes B and K | Inventory coverage, system boundaries, support equipment and site resource accounting for ICT services. |
| ghg-protocol-product-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapter 9 | Subdivision, physical relationships for attribution and allocation disclosure. |
