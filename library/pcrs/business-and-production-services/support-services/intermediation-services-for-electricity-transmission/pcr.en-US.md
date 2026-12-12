---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-electricity-transmission
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Intermediation of explicit day-ahead France–Switzerland transmission capacity auctions

## 1. Scope and Applicability

This method covers one completed explicit day-ahead auction for physical cross-border transmission capacity in one direction between France and Switzerland. Joint Allocation Office (JAO) operates the allocation platform under delegation from transmission system operators (TSOs) RTE and Swissgrid. JAO receives capacity specifications from the TSOs, accepts bids from registered market participants and communicates the allocation outcome and applicable rights evidence. The TSOs commission the service, and registered participants receive results and, where applicable, the documents for their rights. Eligibility is tied to the actual delegation and participation arrangements for the delivery date.

CPC 3.0 subclass 85681 includes intermediaries operating electricity transmission capacity exchanges. This method covers the narrower delegated auction service. Exclude the TSOs' capacity calculation and physical transmission, distribution through local networks, electricity sales and implicit market coupling, intraday allocation, longer-term rights, and a TSO's direct operation of its own allocation without independent intermediation. A standalone platform subscription, participant registration, invoice, nomination service, or general market administration cannot qualify as a completed auction.

JAO's 19 January 2022 notice and its original workbook show actual allocations for delivery on 20 January in both directions. The first interval, 00:00–01:00, shows 1,076 MW allocated in CH–FR and 2,219 MW in FR–CH. These are direction-specific award quantities. The workbook records aggregate slots and outcomes, without participant-specific notification, valid rights documents or authoritative closure and cancellation history. JAO's January 2022 participation amendment shows the agreement structure and registration for both directions. The December 2024 rules approved by CRE in April 2025 illustrate documented completion under that edition. Collect the governing edition, its effective date and actual auction records for the studied delivery date. Sources `unsd-cpc3-85681`, `swissgrid-delegation`, `rte-interconnection`, `jao-participation-2022`, `jao-results-2022`, `cre-approval-2025` and `jao-daily-rules-2025`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-electricity-transmission |
| classification_refs | CPC 3.0 85681, Intermediation services for electricity transmission (narrower scope) |
| covered_products | Third-party operation of a completed explicit day-ahead auction of physical transmission capacity for one France–Switzerland border direction |
| excluded_products | Electricity trade and implicit coupling, grid capacity calculation and grid operation, distribution, intraday and longer-term allocation, standalone market-administration outputs |
| representative_product | Completed explicit day-ahead transmission capacity auction service for one border direction |
| production_route | Confirm delegated capacity specification, run bid intake and clearing, notify results and issue applicable rights evidence, then reconcile final outcome |
| market_state | Final effective auction result for one delivery day and one direction, with required rights evidence and no voiding cancellation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one explicit day-ahead capacity auction service from the delegated allocation platform to the TSOs and registered market participants |
| How much | One completed auction for one oriented France–Switzerland bidding-zone border, one delivery day and all applicable market time units |
| How well | Verify the governing edition, bid closing record, result and participant notification, finality, and provision of applicable valid rights documents where rights are awarded. Reconcile any cancellation or replacement. |
| How long or cycle | From auction-specific intake of the TSO capacity offer and preparation of the specification through result finality and required rights handoff. State the later cancellation and correction verification cutoff. Delivery-day intervals describe the auction product. |
| reference_flow_link | `completed_auction` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed explicit day-ahead transmission capacity auction service for one border direction |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Allocation platform and commissioning TSOs; explicit day-ahead physical rights; origin and destination bidding zones; auction identifier and replacement lineage; product and delivery date; market time unit schedule and time zone; governing rule edition and applicability date; bid close; notification and finality; rights issuance or final zero-award status; execution route and version; final verification cutoff; observation window; resource geography and operator or supplier boundaries |

`item` denotes the native factor-one `Item(s)` entry. Several time units, participants, winning bids, issued rights documents and publication copies may belong to one directional auction. Each direction has its own output even when both share a platform run or publication. Offered and awarded MW and prices are descriptive fields. Participant nominations and metered MWh are outside the service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | reference product | Number of items | item | Count one effective directional auction once after the cp_auction checks. Express each inventory amount per reference flow. |
| m_electricity | office_electricity; platform_electricity | Energy | MJ | Retain actual metered kWh by region and interval. Convert at 3.6 MJ per kWh and reconcile meter boundaries. |
| m_cloud | purchased_compute | Processor resource time | vCPU-hour | Use delivered vCPU-hours for the actual comparable product and service region. Convert recorded vCPU-seconds by dividing by 3600 if required. Retain storage and data transfer in their own units and resource pools. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The delegated platform receives the directional day-ahead capacity offer for a defined delivery day and prepares the applicable auction specification |
| starting_condition_role | Treat the TSO capacity offer as input information. Start foreground with preparation for the identified auction. |
| product_classification_scope | Delegated, explicit day-ahead physical transmission-capacity auctions on the France–Switzerland border, a subset of CPC 3.0 85681 |
| recursive_input_rule | Inventory a separately sourced auction-processing task using its verified service boundary or model its underlying attributable resources. Reconcile responsibility and overlap with direct platform and supplier records. |
| upstream_dataset_requirement | Match actual office and hosting supply, equipment, and other material exchanges to region, period, unit and included layers. Record an unresolved link as a gap. |
| disclosure | Declare role evidence, schedule and completion, included execution route, attributable resource and supplier scope, drivers, exclusions, and coverage. Publish de-identified evidence summaries. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_delegation | service boundary | Include attributable platform work for preparing the auction from the TSO inputs, bid and applicable credit checks, directional clearing, notifying and reconciling results, adjudicating error claims, and issuing required rights documents. Include auction-specific support and reconciled retries. General participant onboarding, recurring collateral and financial administration, and unrelated market operations are separate workloads. | unsd-cpc3-85681; swissgrid-delegation; jao-daily-rules-2025 |
| b_finality | cutoff | Under the December 2024 rule edition, Article 26 gives 09:45 on the preceding day as the regular bid-close time for the schedule labelled CH-FR. Record the actual cutoff from the directional auction specification, using the applicable time zone. The platform determines results after bid close and applicable credit checks. It publishes provisional aggregate results, notifies bidding participants, and sends provisional rights documents. Article 34 allows contestation by the specified deadline within 30 minutes of notification. Absent cancellation for erroneous results, the results are binding after 90 minutes from participant notification. Article 37 requires dispatch of the rights document within 15 minutes of provisional results being sent and treats the document as provisional through the contestation period. Apply the edition in force, verify both result finality and required valid rights handoff, and check for voiding cancellations through the declared cutoff. | cre-approval-2025; jao-daily-rules-2025 |
| b_routes | alternative execution | A canceled or superseded attempt has zero outputs. Count a replacement or fallback only where the rules for that event permit it and the operator proves a single effective directional outcome with valid rights evidence where applicable. A test or simulated result never released as an effective allocation yields zero outputs. Record fallback and ordinary auctions as separate production strata. A change of result publication channel alone yields no additional output. | jao-daily-rules-2025; jao-results-2022 |
| b_physical | adjacent services and accounting | Exclude electricity generation, traded electricity, nomination and physical delivery, TSO capacity calculation, grid assets, losses, balancing, curtailment after completion and downstream settlement. Keep bids, capacities, auction prices, collateral, congestion income and any evidenced platform remuneration as attributes or monetary records. Include the platform's own purchased electricity and provider resources. | rte-interconnection; swissgrid-delegation; jao-daily-rules-2025 |
| b_resources | resource system | Screen office energy, separately metered computing, facility overhead, purchased processing and data services, covered hardware life cycle, and material device retirement. Where used and material, record dedicated storage, data transfer, office heat, cooling water, refrigerant releases, travel or waste as individual exchanges with primary evidence. Reconcile all supplier layers before inventorying added resources. | ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Prepare the directional auction | required | Identify delegation, rules, direction, delivery schedule and offered capacity | Auction administration | per reference flow |
| clear | Receive, verify and clear eligible bids | required | Reconcile bid closure, final input versions, checks and directional clearing run | Allocation activity | per reference flow |
| complete | Notify and verify effective outcome | required | Link notification, rights disposition and cancel or replacement status | Reference output | per reference flow |
| support | Supply attributable operator and contracted resources | required | Screen material loads and attribute each evidenced resource once | Foreground support | per reference flow |

### Process: Prepare the directional auction (`prepare`)

#### Inputs

##### Product flows

Retain the capacity offer, direction and rule edition in `cp_auction`. These records evidence the starting condition and carry no foreground grid electricity supply.

### Process: Receive, verify and clear eligible bids (`clear`)

#### Outputs

##### Product flows

Record status, clearing and run identifiers in `cp_auction` and link measured workloads to `support`. Treat bid and clearing records as internal evidence.

### Process: Notify and verify effective outcome (`complete`)

#### Outputs

##### Product flows

###### Completed directional auction service (`completed_auction`)

Use the effective operator, auction identifier, delivery day, product and direction, reconciled across attempts and notification versions. Allow a zero-award result only if the operator attests that the auction completed validly under the applicable rules and explains why no rights document was due. Pending or canceled runs produce zero countable output.

- Selected flow: Completed explicit day-ahead transmission capacity auction service for one border direction
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_auction`
- Sources: `jao-daily-rules-2025`; `swissgrid-delegation`

### Process: Supply attributable operator and contracted resources (`support`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Use attributable electricity of the allocation platform's operating premises. Identify the meter coverage of workstations, server loads and common services before attributing measured quantities.

- Selected flow: Grid electricity supplied to the allocation platform office
- Flow property / unit: Energy / MJ
- Amount rule: Attributable metered office electricity converted from kWh to MJ per reference flow using cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Separately metered computing electricity (`platform_electricity`)

Use where the operator runs separate computing facilities and can attribute actual measured energy. Cover auction-specific compute and rights processing, including applicable shared overhead, storage and communication within the metered service boundary.

- Selected flow: Grid electricity supplied to the operator-run computing facility
- Flow property / unit: Energy / MJ
- Amount rule: Attributable separately metered computing electricity converted from kWh to MJ per reference flow using cp_platform.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased virtual compute (`purchased_compute`)

Use when a virtual CPU service is purchased and evidenced in vCPU-hours. Match the serving region and actual class of service. Identify supply layers covered by that product before separately inventorying other cloud services or supplier electricity, cooling and equipment.

- Selected flow: Purchased virtual CPU processing service
- Flow property / unit: Processor resource time / vCPU-hour
- Amount rule: Attributed delivered vCPU-hours per reference flow using cp_cloud.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Operator-run server hardware (`server_share`)

Use the modelled share of the actual in-scope server hardware where the background match uses mass. Keep operator-owned network devices and office equipment separate where material. Reconcile supplier equipment already covered by the supplied compute service.

- Selected flow: Server computer for operator-run auction processing
- Flow property / unit: Mass / kg
- Amount rule: Documented net hardware mass multiplied by the attributable fraction of useful service hours, in kg per reference flow using cp_asset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_workload | shared premises and platform pools | Assign direct measured use first. Divide each supported residual pool using a measured causal driver covering all its workloads, including opposite direction, other borders, other time horizons and market administration. Use matched task or workstation time for office loads and energy-weighted processing and delivery workload for computing, with separately matched storage or network pools if material. Equal splitting between directions requires evidence of equivalent loads. Keep unsupported idle or unresolved resource pools visible. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| a_retries | replacement and unsuccessful work | Include attributable rework in the effective output's activity numerator once. Attribute failed attempts with no effective output to a comparable directional auction cohort only if evidence links them to its operating pool and observation period. Keep their outputs at zero. Separate genuine fallback routes where work differs. | jao-daily-rules-2025; ghg-product-standard-2011 |
| a_no_market_denominator | auction data and ancillary deliverables | Rights, award notices and public or participant copies evidence delivery of the auction outcome. Separate independently commissioned market-administration services using actual activity records. Keep MW, MWh, prices, concession or service fees, congestion income, bids and rights document counts out of the reference denominator. Workload counts may inform allocation only with a verified causal relationship to the resource pool. | unsd-cpc3-85681; jao-daily-rules-2025; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_auction | complete | completed_auction | Directional operator register and delivery record | Delegation and participation conditions, rule edition and applicable date, pseudonymous auction and run IDs, direction, product day, local offset and time units, capacity offer, bid close, clearing status, result versions, participant notification, contestation and finality evidence, rights issue and validity or confirmed zero-award reason, cancellation or replacement chain, execution route | Reconcile the specification, operation and authoritative result status. Match participant notification and applicable valid rights evidence to the same effective directional outcome. Record subsequent voiding through cutoff and exclude copies, cancellations and unresolved outcomes from the output count. | item | Each directional auction, attempt and final disposition | Capacity intake through effective rights/result handoff and declared verification cutoff | Allocation platform and TSO and participant interfaces | Count one output per distinct completed directional auction. Normalize per reference flow. | Versioned operator export, authority, reconciled result and redacted participant or rights evidence |
| cp_office | support | office_electricity | Office meter and work record | Supply region and voltage, meter and interval boundary, kWh, attributable activity and common-load driver | Reconcile bills or meters and included subloads with activity by beneficiary. | kWh | Each contributing interval and work record | Included operating and support activity | Actual operator offices or evidenced remote work | per reference flow | Meter or bill, scoped load driver and reconciliation |
| cp_platform | support | platform_electricity | Computing meter and workload record | Serving region, interval, IT and facility kWh, included overhead, normalized work tags, resource use and workload totals | Reconcile the computing pool to meters and logs. Match actual resource drivers for preparation, bid handling, clearing, rights processing and related storage or communication. Attribute cooling overhead once using matching measured data if material. | kWh | Each contributing meter and matching workload interval | Eligible runs plus attributable support and bounded storage | Actual operator-run computing facility | per reference flow | Meter, facility boundary, resource reconciliation and workload coverage |
| cp_cloud | support | purchased_compute | Contracted computing delivery record | Service region and class, billed vCPU-hours or measured vCPU-seconds, work tags, reservations and attribution, included storage, transfer, cooling and equipment coverage | Map contracted consumption to scoped workload and reconcile reserved and consumed usage with billed totals. Link actually delivered products or record a supplier data gap. | vCPU-hour | Each usage and billing interval | Included processing, rework and bounded support | Supplier region that serves the auction workloads | per reference flow | Usage register, contract coverage and matched background evidence |
| cp_asset | support | server_share | Asset and utilization record | Equipment configuration, net mass, period and total useful service hours, included share of attributed service hours, retirement basis | Use verified configured mass and useful-life evidence. Reconcile useful service hours assigned to the included uses against the total. | kg | At setup, configuration and lifecycle change and usage intervals | Reported operating use and evidenced useful life | In-scope operator-run computing assets | per reference flow | Asset record, same-basis usage log, service-life estimate and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | completed_auction | Count one final, valid outcome per directional auction for the delivery date after linking all attempts and copies. Count each qualifying direction once. Use valid zero-award status only when verified. Missing finality or required rights evidence leaves a case unresolved. | cp_auction | Number of completed directional auctions | jao-daily-rules-2025 |
| c_pool | shared resource pools | For each matched pool subtract directly attributed use from the measured total. Multiply the supported residual by the target workload driver divided by the total driver of all workloads, then add direct use. Use mutually exclusive meter or supplier boundaries. Keep insufficiently evidenced residuals as gaps. | cp_auction; cp_office; cp_platform; cp_cloud; cp_asset | Attributable quantities by atomic resource | ghg-product-standard-2011; gsf-sci-1-1-0 |
| c_energy | office_electricity; platform_electricity | Multiply attributable electricity by 3.6 MJ per measured kWh. Include justified facility overhead only for measurements that omit it. | cp_office; cp_platform | MJ per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |
| c_compute_time | purchased_compute | Divide delivered vCPU-seconds by 3600 seconds per hour where applicable. Normalize comparable delivered vCPU-hours after attribution. | cp_cloud | vCPU-hour per reference flow | gsf-sci-1-1-0 |
| c_asset | server_share | Multiply verified net mass by attributable service hours divided by evidenced useful service hours on the same basis. | cp_asset | kg per reference flow | gsf-sci-1-1-0 |
| c_cohort | representative dataset | Freeze eligible directional auctions by planned delivery date and consistent strata, follow each to disposition, and sum each atomic resource assigned to the matched cohort including evidenced unsuccessful work. Divide by that cohort's positive count of unique completed directional auctions. Reconcile unmatched work and unresolved cases explicitly. | cp_auction; cp_office; cp_platform; cp_cloud; cp_asset | Exchange quantities per reference flow | jao-daily-rules-2025; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | completed_auction | Retain effective edition, directional scope, timestamp and status lineage in controlled records. Release de-identified proof summaries without bids, participant identities, confidential financial fields or infrastructure details. | cp_auction |
| dq_pools | support | Verify pool coverage, resource attribution, matching units, included supplier layers and representations of unobserved use. Check sensitivity to material idle loads, allocation assumptions and hardware life. Report gaps instead of interpreting absent values as zero. | cp_office; cp_platform; cp_cloud; cp_asset |
| dq_representativeness | representative dataset | Declare observation interval, strata and counts of eligible attempts, completed, replaced, canceled and unresolved auctions. Record variations in delivery-day schedule, route, platform workload and supply geography. | cp_auction; cp_office; cp_platform; cp_cloud; cp_asset |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | completed_auction | Verify delegated operator, TSOs, participant interface, explicit day-ahead physical capacity product and one allowed direction. Verify the governing edition and applicable delivery date. Reject implicitly coupled electricity trading, other time horizons and direct grid operation as the declared service. | unsd-cpc3-85681; swissgrid-delegation; rte-interconnection; jao-daily-rules-2025 |
| v_completion | completed_auction | Reconcile bid closure, reported result, participant notification, contestation and finality, applicable rights records and final operator disposition. Check replacement and cancellation lineage through cutoff. Treat public aggregate results alone, unissued required rights or unresolved finality as inconclusive. Verify a valid zero-award outcome with the operator where claimed. | jao-daily-rules-2025; jao-results-2022 |
| v_count | reference and cohort | Verify unique key coverage and one item per effective directional auction over its applicable day schedule. Reconcile all attempt statuses, retained results and copies. Require a positive validated output denominator for any cohort mean. | jao-daily-rules-2025; ghg-product-standard-2011 |
| v_inventory | support | Reconcile operator and supplier boundaries, office and computing meters, conversions, hardware shares, workload attribution and resource totals. Flag unmatched material amounts, missing identities, duplicate layers or unknown scope as incomplete. Verify that financial transfers, transmission MW and delivered MWh are absent from the physical auction inventory. | jao-daily-rules-2025; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of one completed delegated explicit day-ahead physical transmission-capacity auction for one direction |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Model a comparable delegated directional auction with equivalent timing, scope, workload, authority and sourcing |
| excluded_use | Grid or generation impacts, delivered electricity, capacity amount, market-coupled electricity purchases, other horizons, standalone administration or claimed effects on physical congestion |
| required_metadata | Product and roles, direction, governing edition, schedule, completion and cutoff evidence, execution route, sampling window, resource geography, supplier coverage, allocations and exclusion scope |
| required_quality_disclosure | Counts and completeness of result evidence, metering and supplier boundaries, missed activity and data coverage, unresolved flow identities, allocation and useful-life uncertainty |
| update_trigger | A material change in rules, timing or products, delegation, route, workload attribution, regional sourcing, infrastructure mix or representativeness |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85681 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 454, subclasses 85681 and 85682. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Classifies transmission-capacity exchange intermediation and distinguishes distribution intermediation |
| swissgrid-delegation | official_guidance | Swissgrid, Congestion management, Switzerland – France, explicit auctions and intraday allocations. https://www.swissgrid.ch/en/home/customers/topics/congestion-mgmt.html | RTE and Swissgrid role, JAO delegation and different intraday service |
| rte-interconnection | official_guidance | RTE, Access to French interconnections, Acquiring interconnexion capacity. https://www.services-rte.com/en/learn-more-about-our-services/access-to-french-interconnections.html | Distinguishes JAO explicit allocation, implicit electricity market coupling, intraday allocation and later nomination |
| jao-participation-2022 | handbook | JAO Participation Agreement Amendment No. 19.1, pp. 1, 3–4, attachment 1 section 3 and attachment 4. https://www.jao.eu/sites/default/files/2022-01/20220101_JAO_Participation%20Agreement_Amendment_19.1.pdf | Participant agreement structure and direction-specific applicability evidence from the 2022 period |
| jao-results-2022 | dataset | JAO Daily auction results, posted 19 January 2022 for the 20 January market period. <https://www.jao.eu/news/daily-auction-results-20012022>. Original workbook Sheet2, B58:F83 and H58:L83. https://www.jao.eu/sites/default/files/news/mail/Results_20220120.xls | Actual directional aggregate outcomes and separate market intervals, published via a notice after a website issue. Neither the workbook nor the notice supplies individual rights, finality, provider workload or measured resource use. |
| cre-approval-2025 | standard | CRE Decision 2025-99 of 3 April 2025, decision and English daily rules annex. https://www.cre.fr/documents/deliberations/regles-dallocation-de-capacites-journalieres-et-de-long-terme-sur-la-frontiere-suisse.html | French approval for the France–Switzerland border, with entry into force on the date set by the relevant TSOs |
| jao-daily-rules-2025 | standard | JAO, Rules for daily capacity allocation on Swiss borders, December 2024 edition listed in the resource center on 25 June 2025, Article 4, Articles 25–37 and 39–43, Annexes 1–3. https://www.jao.eu/sites/default/files/2025-04/1744706144743dailyswb_2025_public.pdf | Product, roles, specification and bidding, notification, finality, rights evidence, and cancellation and fallback. Article 4 states a 1 May 2025 delivery date subject to approval and entry-into-force conditions. This edition provides no evidence that its timelines governed the historical workbook. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Boundary, data collection and allocation principles |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity specification v1.1.0, Procedure and Software boundaries. https://sci.greensoftware.foundation/ | Workload attribution, measured ICT energy and embodied hardware boundaries, with no auction-specific factor |
