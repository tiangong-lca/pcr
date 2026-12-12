---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-food-beverages-and-tobacco
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Wholesale auction intermediation for regular whole milk powder

## 1. Scope and Applicability

Apply to the main Global Dairy Trade (GDT) Events ascending-price auction of New Zealand regular whole milk powder specified by Fonterra (NZMP). The service supplied by GDT to a fee-paying wholesale seller and eligible business bidders is the preparation, operation and closeout of one traded option. Define an option by Trading Event, seller, product specification and shipment Contract Period. The Trading Manager runs the clock auction, determines awards and notifies both sides. At adoption of v9.0 the manager is GDT acting through its separate Trading Manager Team. Confirm the actual manager for the event. Under Rules A2.3–A2.5 the initial physical supply contract binds the successful seller and each winning bidder directly. GDT and the Trading Manager are outside that contract and carry no supply obligation. Under Fonterra’s published Terms §5.1, Fonterra retains title until full cleared payment and risk transfers on delivery under the applicable Incoterms. GDT’s TE416 report identifies European Energy Exchange (EEX), Fonterra and New Zealand Exchange (NZX) as joint owners of the operator. Seller equity in the operator is compatible with this service boundary. Verify the nominated seller, effective documents and a direct sale to a distinct, eligible external commercial buyer independent of the seller and operator. The operator must hold neither legal title nor economic ownership of the traded powder and must act solely as intermediary. Screen out operator principal trades and internal or affiliate self-dealing in place of a genuine external sale, applying Rule A3.1. The seller funds participation under Rules C1.14–C1.15. The exact charge and any negotiated tariff must come from the applicable terms and fee ledger. Sources `gdt-rules-v9`, `gdt-rules-effective`, `gdt-seller-fees`, `fonterra-supply-sep2026`, `fonterra-wmp-regular`, `gdt-te416`.

The dated public case is TE416 on 17 November 2026 UTC (scheduled at 12:00 UTC), Fonterra WMP Regular NZ, Contract Period 2 (January 2027 shipment under Rule C1.2). NZX’s price report names this option and records a TE416 winning price of USD 4,025 per metric tonne. GDT’s TE416 post-event report records 15 rounds, 120 winning bidders and 39,777 metric tonnes sold across the whole event. Together the public records establish a traded option and an observed auction, with the June 2025 v9.0 rules effective from 1 June 2025 and Fonterra’s public September 2026 terms effective for events after 14 September 2026. They do not give the option’s bidder identities, separate award quantities, exceptions, fee ledger or physical inventory. Count the event option once after the primary records establish eligibility and closure. The public figures cannot close a private award or allocate the auction’s resources. Sources `gdt-te416`, `gdt-calendar-2026`, `nzx-te416-date`, `nzx-wmp-c2`, `gdt-rules-effective`, `gdt-rules-v9`, `fonterra-supply-sep2026`.

The service is within the narrower scope of CPC 3.0 subclass 85512, intermediation for wholesale trade of food, beverages and tobacco within class 8551. It covers the auction of newly offered identified food goods for direct physical supply from the seller in a scheduled shipment month. Exclude the brokerage, clearing or settlement of tradable commodity contracts, futures and derivatives, including instruments with physical delivery, and separate price or analytics products. Use of a published winning price by an independent futures market is downstream information use. Exclude raw milk intermediation, other WMP specifications, GDT Pulse and pooled-seller options, own-account wholesale, retail, dairy production and packaging, and the seller’s or buyer’s separate storage, freight, insurance, financing, payment and delivery. Sources `unsd-cpc3-wmp-2025`, `gdt-rules-v9`, `fonterra-supply-sep2026`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-food-beverages-and-tobacco |
| classification_refs | CPC 3.0 85512 (narrower scope) |
| covered_products | Seller-funded main GDT Events auction intermediation for one Fonterra Regular NZ whole milk powder option in one shipment Contract Period |
| excluded_products | GDT Pulse and Multi-Seller Pool options, raw milk, other powder products or specifications, own-account merchant trade, retail, separate information and financial-market services, and the physical dairy supply chain |
| representative_product | One completed wholesale auction intermediation service for one Regular NZ whole milk powder option |
| production_route | Event entry and eligibility settings → timed price and quantity rounds → final matching and notices → fee reconciliation and exception closeout |
| market_state | At least one valid final direct supply award within the option, with reconciled operator fees and final platform disposition through the cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | A completed GDT Events intermediation service for one seller, one Regular NZ whole milk powder specification and one Contract Period in a single main Trading Event. |
| How much | One final eligible option counted once, regardless of the number of awards, initial or final tonnes, bids, rounds, notices or invoices. |
| How well | Match the event option, final award record, seller and eligible commercial buyer roles, effective terms, notices, operator fee reconciliation and disposition of material platform exceptions. Retain at least one valid final direct award. |
| How long or cycle | From attributable enrollment and option setup through final auction results, delivery of notices and seller handoff, operator fee reconciliation and disposition of platform exceptions through the declared follow-up cutoff. |
| reference_flow_link | `closed_option` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed wholesale auction intermediation for one regular whole milk powder option |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Main GDT event ID and date with time zone; seller and nominated contracting entity; distinct eligible external commercial buyer roles, seller equity relationship and controlled award keys; product specification and version, origin and shipment Contract Period; effective rules, supply terms and fee basis; round and finalization timeline, final notices and seller handoff; billed or reconciled seller fee evidence; credit limits, guarantees and exception status when applicable; follow-up cutoff, resource locations, allocation pool and evidence coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_closed_option | reference product | Number of items | Item(s) | Count one distinct qualifying option once using cp_close. Normalize modeled exchanges per reference flow. |
| retain_market_fields | event and award records | Number of rounds, elapsed time, commercial quantity and currency | rounds, min, MT and documented currency | Keep bids, bid and credit limits, final quantities, awards, prices, invoices and adjustments in their own units and time intervals for reconciliation. Preserve input units for infrastructure telemetry. |
| electricity_conversion | site_electricity | Net calorific value | MJ | Convert a verified meter quantity using 1 kWh = 3.6 MJ and preserve its supply boundary and time interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The seller has the identified food specification and supply terms to offer in the declared main GDT Event and shipment period, and the parties can enter the event as registered businesses. |
| starting_condition_role | Begin the service with attributable authorization and preparation. The offer and supplier documents define the commercial case. No traded powder crosses the operator’s inventory boundary. |
| product_classification_scope | Fee-based physical-goods wholesale intermediation through a main GDT Events seller-product-period option for Fonterra Regular NZ whole milk powder. |
| recursive_input_rule | Include actual resources used in the GDT and appointed Trading Manager work and their material support supplies. Use measured physical exchanges or a verified delivered supplier service to represent each covered resource layer once. |
| upstream_dataset_requirement | Match actual supplier scope, geography, technology, date, and units. Check hosting, network, storage, equipment and supplier electricity coverage. Record material gaps and distinguish operator sites from supplier sites. |
| disclosure | Report closure cutoff and disposition, measured and allocated resource pools, where operator and subcontracted operations occur, excluded counterparty activities, completeness and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_event | eligibility, rounds and matching | Include attributable seller offer and specification verification, bidder authorization, seller’s Contract Period Bid Limits and product restrictions, start settings, clock rounds, bid validations and help desk, recalculation and any intervention or price rollback, award determination, review, and private notices. Record a required third-party participation guarantee, any actual negotiated cap or applicable exposure limit, the guarantor and the tasks incurred when evidenced. Treat amounts guaranteed or bid as case attributes. Retain the versioned records and match actual option events rather than assuming that the option needed every parent-event round. | gdt-rules-v9; gdt-te416 |
| b_close | auction handoff and closeout | Include operator administrative resources to reconcile awards and seller fees, address posting errors and auction-related complaints, and document dispositions through the cutoff. Require evidence of notice and seller uptake of the commercial handoff or equivalent verified contracting evidence. Under A2.5 bilateral supply disputes stay with the parties. A seller’s cancellation, revision or partial award is relevant only as evidence of option status unless it directly triggers platform work in scope. Check Fonterra’s §3.6 against each buyer’s total volume won across the event and the affected container thresholds. An award below 8 MT in aggregate does not progress, and some awards at or above that minimum may still be cancelled or rounded under the terms. Reconcile the surviving award status without replacing the option’s reference count with shipped quantity. The operator does not clear the purchase price, handle goods or provide the seller’s payment guarantees. | gdt-rules-v9; gdt-seller-fees; fonterra-supply-sep2026 |
| b_resources | operation and supplier support | Include measured attributable office and operator equipment, digital hosting, traffic, retained data and material operator support and residuals. Screen for material asset provision, cooling, maintenance, end-of-life, direct releases and supplier infrastructure. Include and document actual material coverage, with a separate atomic row for each exchange. Do not load the independent seller or buyer’s staff, equipment or freight into the operator’s service. | gdt-rules-v9; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| rounds | Option preparation and live auction | required | Covered option and attributable attempts | Establish listings and eligibility, run rounds and validate bid and outcome lineage | Versioned option, active rounds and actual workloads |
| closeout | Final notices and operator fee closeout | required | Final option result and attributable unresolved or unsuccessful cases | Reconcile award, notifications, fees and platform exceptions | One completed eligible option |
| infrastructure | Operator facilities and digital infrastructure | required | Operator-controlled or supplier-provided resources used by the covered work | Metered operations, supplier workload, equipment, storage and residuals | Documented attributable amounts per reference flow |

### Process: Option preparation and live auction (`rounds`)

Link pre-event setup, bid-limit and eligibility checks, actual bid and round activity, interventions and matched option outcomes using `cp_rounds`. The tonne quantities and bid terms remain in the commercial record.

### Process: Final notices and operator fee closeout (`closeout`)

#### Outputs

##### Product flows

###### Completed auction option intermediation (`closed_option`)

Count the option when final notices and handoff, one or more valid awards, fee reconciliation and the platform exception criteria are supported by linked primary records.

- Selected flow: Completed wholesale auction intermediation for one regular whole milk powder option
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_close`
- Sources: `gdt-rules-v9`; `gdt-seller-fees`; `fonterra-supply-sep2026`

### Process: Operator facilities and digital infrastructure (`infrastructure`)

#### Inputs

##### Product flows

###### Operator site electricity (`site_electricity`)

Use actual grid meter intervals for the operator’s attributable premises and endpoints. Meter ownership and supplier boundaries must distinguish hosting or other externally represented loads.

- Selected flow: Grid electricity delivered to the auction operator’s premises
- Flow property / unit: Net calorific value / MJ
- Amount rule: Energy converted from attributable operator meter kWh per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ghg-product-standard-2011`

###### Purchased compute hosting (`compute_hosting`)

Use only for separately identified externally delivered compute instance time when this service represents the associated data-center layer. Record the instance class, capacity, supplier region and included infrastructure. Where using a physical supplier inventory instead, separately model its evidenced attributable exchanges.

- Selected flow: Hosted virtual compute instance operation for the auction application
- Flow property / unit: Time / h
- Amount rule: Attributable instance operating time for the documented instance class per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `ghg-product-standard-2011`

###### Purchased data storage (`data_storage`)

Use for the delivered persistent storage service if separately scoped. Include actual backup replication in the storage activity only where it is covered by the same measured capacity and compatible dataset. Keep independent price-data subscriptions outside the option.

- Selected flow: Externally supplied persistent digital data storage for auction records
- Flow property / unit: Storage capacity integrated over time / GB·h
- Amount rule: Attributable stored capacity integrated over the documented retention period per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `ghg-product-standard-2011`

###### Purchased outbound network transmission (`network_egress`)

Use for separately covered outbound transmission at the documented network boundary. Distinguish retransmissions and actual platform alerts from duplicate measurements of the same interface. Include independently evidenced additional transmission via its own row where material.

- Selected flow: Outbound network data transmission from the auction application
- Flow property / unit: Data volume / GB
- Amount rule: Attributable outbound data delivered across the declared network interface per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Operator laptop retired to treatment (`laptop_waste`)

Use when the operator has an evidenced, attributable laptop retirement sent for waste management. Verify treatment route and represent reusable transfers separately if applicable. Reconcile disposal against embodied equipment coverage in any supplied inventory.

- Selected flow: Discarded operator laptop sent for electronic waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured discarded laptop mass at the treatment interface per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ghg-product-standard-2011`

Add atomic exchanges when additional material equipment inputs, other utilities, consumables, travel, network or hosting components, individual wastes or direct emissions are evidenced. Specify actual supply, material or substance, unit, destination or receiving compartment, and physical quantity. Report material missing coverage, including supplier resource or end-of-life scope.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_event_option | auction option and simultaneous event services | Subdivide by direct records first. Allocate residual event preparation by attributable staff task time. For compute shared within an event use comparable CPU or instance telemetry tagged to each option or validated workload by round and operation type, retaining the common-load share for standby and coordination among all benefiting options. A round count alone ignores simultaneous options, resource intensity and shared runtime. For notices, archive and exception work use actual messages or storage activity and separately recorded staff time by case, where causal. Measure distinct pools for compute, network, data retention, sites and equipment. | gdt-rules-v9; ghg-product-standard-2011 |
| a_failure | failed work and separate commercial outputs | Tie unsuccessful rounds, restarts, corrections and reprocessing to the actual option and parent case. Carry comparable no-sale, withdrawn and void work in the eligible event cohort’s numerator and only qualified closed options in the denominator. Keep unclosed cases visible through the cutoff. Segregate independently sold analytics, Pulse and unrelated users and allocate their share of shared capacity using the same evidenced denominator of all beneficiaries. | gdt-rules-v9; ghg-product-standard-2011 |
| a_fees | fee audit and physical attribution | Keep seller transaction fees, advances, minima, negotiated rates, rebates and signed corrections in financial records. Include the actual resource use of administering charges once at the appropriate pool. Powder mass, winning prices, fee revenue, credit limits and guarantees are inadmissible proxies for computational or site loads. | gdt-seller-fees; gdt-rules-v9; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rounds | rounds | round activity and workload | versioned auction logs and operator records | event, seller, specification and period keys; eligibility, seller limits, product restrictions, guarantee scope and cap if applicable; rounds, timestamps, options active, bid updates and validated requests; interventions, rollback and case keys and task minutes | Reconcile all rounds against archived settings and final results. Join runtime and recorded operator tasks to the option or shared resource window. Record all shared-event workloads and exceptions including failed attempts. | rounds; min; MT; event and request counts | every option, round, intervention and support task | attributable setup and full event | auction environment and operator or appointed manager | per reference flow | versioned configuration, timestamped operational and usage logs, authorized exception record |
| cp_close | closeout | output and fee reconciliation | private final notices, award and operator fee records | option and award keys; authorized participant roles and nominated seller; rules, terms and tariff versions; finalization, notice and handoff times; invoice, credits, net due and reconciliation; option and dispute dispositions and cutoff | Match Trading Manager final results on both sides with seller’s documented handoff, actual applicable fee account, and material corrections, cancellations and reversals. Reconcile the fee in the operator’s books with paid, rebated or otherwise cleared amounts under the applicable terms. Record absence or closure of material platform disputes. Keep commercial amounts and identifiers in controlled evidence. | Item(s); source monetary unit; MT | every option, award, fee and exception update | final results through declared follow-up cutoff | GDT, Trading Manager and controlled corroborating participant evidence | per reference flow | matched timestamped evidence of final result, direct roles, covered seller fee and option disposition |
| cp_ict | infrastructure | compute, storage and traffic | supplier and operator resource telemetry | supplier, region, interval and tariff-independent delivery measure; instance class, CPU or runtime; stored byte-hours and replicas, egress bytes and network boundary; coverage of supplier energy, infrastructure, cooling and equipment | Match delivered units and technical controls to their datasets or measured supplier physical inventory. Distinguish billable from actual delivered units and verify unit convention. Assign measured direct use, then reconcile remaining pool with the same interval and all beneficiaries. | h; GB·h; GB; supplier metered units | each material service interval and delivery | setup, auction, closeout and attributable retention | actual supplier and operator regions and application boundary | per reference flow | scoped supplier usage or inventory, matched platform telemetry, explicit overlap and region reconciliation |
| cp_site | infrastructure | office and equipment resources and residuals | meter, asset and waste records | site, voltage, meter interval and supplier; attributable device and activity time and asset life; waste item type, actual mass, destination and custody | Match readings against site and operator activity records. Trace assets and waste to handoff. Convert metered energy and use documented physical assignment drivers. Audit shared building, equipment and vendor coverage. | kWh; MJ; h; kg; other verified exchange units | each meter interval, asset change and material handoff | in-scope tasks and matched resource intervals and asset lifetime | actual GDT or manager sites, applicable treatment interface | per reference flow | matched meter and task records, asset and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_option_count | closed_option | Group records by event, seller, specification and Contract Period. Join both final notices, distinguish valid surviving awards from cancelled or superseded awards, and verify documented handoff and platform closeout. Count one option only when a valid award survives, the seller fee has been reconciled and no material platform dispute or option reversal remains open through the cutoff. Keep cancelled or unresolved work separate from successful output. | cp_rounds; cp_close | unique count of eligible final options | gdt-rules-v9; gdt-seller-fees; fonterra-supply-sep2026 |
| reconcile_seller_fee | seller fee records | Reconcile contractual charges at their actual seller and event level, signed credits or advance offsets and any remaining due with the invoiced and cleared ledger. Use actual sold quantity only to test the relevant documented commercial charge basis. A combined invoice must link the selected option to the covered billed activity and must not be replicated by option or by number of private awards. A provider’s public fee schedule establishes the fee mechanism but cannot establish the applicable negotiated rate or cleared ledger. | cp_close | matched charge and reconciliation evidence | gdt-rules-v9; gdt-seller-fees |
| attribute_resources | infrastructure and operator pools | Assign directly measured resource amounts to the relevant option once. For each remaining physical pool multiply the measured balance by the causal activity share for its beneficiary within the same pool and interval. Reconcile the sum of direct, shared and unassigned amounts with the physical pool. Mark incomplete and test sensitivity if a material allocation driver remains unsupported. | cp_rounds; cp_close; cp_ict; cp_site | attributable physical quantities by option, resource and period | ghg-product-standard-2011 |
| normalize_event_options | all inventory rows | Define the event cohort, specification, period and cutoff before allocation. Divide attributable cohort amounts including unsuccessful and repeat work by the positive eligible completed option count for that cohort. A single option study must justify assignment of associated effort and disclose excluded failed or open option workload and common-pool beneficiaries. A zero count or materially unverified activity prevents a complete estimate. | cp_rounds; cp_close; cp_ict; cp_site | attributable exchange quantities per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case | date and option | Retain auditable evidence of actual private award and handoff, effective versions, fee reconciliation and cutoff status. Report allowed aggregate evidence and controlled private evidence references separately. | cp_rounds; cp_close |
| dq_pool | each material resource pool | Declare geography, measurement dates and units, resource and beneficiary coverage, directly measured and allocated amounts, unsupported residuals and applicable uncertainty. Reconcile actual shared intervals instead of extrapolating from public auction totals. | cp_rounds; cp_ict; cp_site |
| dq_coverage | modeled infrastructure and exchange records | Record unresolved material exchange identities, use and end-of-life scope, missing supplier or treatment datasets, assumed proxies and effects on completeness. A missing resource value is unknown. | cp_ict; cp_site |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | service eligibility | Verify main-event roles, the exact option and effective rule and supply versions. Document the seller’s equity participation in the operator and confirm a direct binding sale to a distinct eligible external commercial buyer. Verify that the operator has no title or economic ownership in the traded powder and acts solely as intermediary. Screen for principal trading and internal or affiliate self-dealing under Rule A3.1. Verify the physical supply transaction and separation from financial instruments, price data, dairy production and logistics. | unsd-cpc3-wmp-2025; gdt-rules-v9; fonterra-supply-sep2026; fonterra-wmp-regular; gdt-te416 |
| v_close | final option | Verify event-option uniqueness, final notices, one or more valid primary awards and contracting handoff, settled or reconciled operator fee, and exception status through cutoff. Reject a public result, mass, bidder count or price as a substitute for closure or as a denominator for one option. | gdt-te416; nzx-te416-date; nzx-wmp-c2; gdt-rules-v9; gdt-seller-fees |
| v_resources | foreground inventory | Reconcile each material resource pool across all options and other beneficiaries. Verify physical drivers, matched elapsed times, meters, supplier region, original units, data coverage and controls for failed work and cloud double counting. Reject missing material values and overlaps as an incomplete estimate. | gdt-rules-v9; ghg-product-standard-2011 |
| v_separation | link to downstream models | Link one scoped intermediation service once. Keep bilateral shipment, physical loss, buyer payment and any later commodity or financial-market function in their appropriate separate models and evidence. Keep transferred funds and traded product out of operator physical exchanges. | gdt-rules-v9; fonterra-supply-sep2026; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One completed regular whole milk powder wholesale auction option intermediation service with documented case and site scope. |
| allowed_use | As the declared operator service in a larger study or for equivalent auction mechanisms with comparable option, closure and allocation evidence. |
| excluded_use | Commodity product footprints, market-price or futures analytics, footprints per traded tonne, other product options, generic wholesale, or bilateral logistics and settlement. |
| required_metadata | Event and option keys and dates, effective agreements and product scope, operator and direct commercial roles, award and fee evidence, cutoff, infrastructure coverage and allocation basis. |
| required_quality_disclosure | Material missing resources or supplier stages, private evidence limitations, amount and allocation uncertainty, failed and open case treatment and overlap checks. |
| update_trigger | Rule, fee or participation model changes, changed seller specification, option or role, auction workflow redesign, new hosting or pool design, or changed closure records. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-wmp-2025 | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, printed pp. 450–451 (8551, 85512 and 8552) and p. 389 (71522). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | Wholesale food intermediation heading and neighboring retail and financial services. The headings supply no engineering inventory. |
| gdt-rules-v9 | official_guidance | Global Dairy Trade, Trading Event Rules v9.0, June 2025. A1–A2, A3.1, A5, B4.3, B4.5, C1.2–C1.5 and C1.10–C1.18, C2–C8, Appendices 1 and 2, and Parts D–E for routes outside scope. https://www.globaldairytrade.info/assets/Uploads/Documents/GDT-Trading-Event-Rules-V9.pdf | Participant and manager roles, direct supply formation, conditional guarantees, eligibility and bids, closure, notices, seller fee and complaint scope. |
| gdt-rules-effective | official_guidance | Global Dairy Trade, 27 May 2025 approval announcement, effective-date paragraph. https://www.globaldairytrade.info/en/about-us/announcements/proposed-changes-to-the-gdt-trading-event-rules-approved-by-the-gdt-events-oversight-board-2/ | Effective date 1 June 2025 for the approved rules changes. |
| gdt-seller-fees | official_guidance | Global Dairy Trade, GDT Events fee schedule from 1 January 2024, p. 1, Seller Fees and the annual, advance and negotiated fee paragraphs. https://www.globaldairytrade.info/assets/Uploads/Documents/Fee-schedule-from-1-January-2024.pdf#page=1 | Published seller fee structure. Effective case terms, the actual invoice and fee reconciliation require primary records. |
| fonterra-supply-sep2026 | official_guidance | Fonterra Ingredients Limited, GDT Terms and Conditions of Supply effective for Trading Events held after 14 September 2026, §§1–3, 5, 7–8 and 11. https://www.globaldairytrade.info/hubfs/FINAL-NZMP-GDT-sales-Terms-and-Conditions-of-Supply-September-2026.pdf | Contract and shipment terms, threshold and cancellation checks, direct seller title and payment arrangements. |
| fonterra-wmp-regular | official_guidance | Fonterra New Zealand, Regular Wholemilk Powder GDT specification, product bulletin PSB.0561 version 04.0626, p. 1. https://connect.globaldairytrade.info/assets/Uploads/sellers/fonterra/WMP-Regular-NZ.pdf#page=1 | Identified New Zealand regular food powder specification, distinct from raw milk, instant or UHT products. |
| gdt-te416 | dataset | Global Dairy Trade, Behind the Market, Trading Event 416, posted 18 November 2026, Event at a glance, Market pulse and MyGDT footer. https://www.globaldairytrade.info/blog/behind-the-market-gdt-trading-event-416 | Observed event, event-level sales, rounds and bidders, and joint ownership of the operating entity. Individual option workload and closure require primary case records. |
| gdt-calendar-2026 | official_guidance | Global Dairy Trade, 2026 GDT Services Planner, p. 1, November 17 TE416 entry, and GDT Events FAQ, question 4 on UTC start. https://www.globaldairytrade.info/assets/Uploads/Documents/GDT-WP-1.pdf#page=1 ; https://connect.globaldairytrade.info/en/gdt-events/gdt-events-frequently-asked-questions | Scheduled event date, channel and UTC time convention. |
| nzx-te416-date | dataset | NZX Dairy Insights, NZX Global Dairy Trade News, Event 416, 17 November 2026, p. 1 event date and summary. https://assets.ctfassets.net/m5mydry9e35f/2ZFh40Or3vJnQkdRl0gNiJ/77bda6b0e3b5696d008b7bf680d79444/NZX_GDT_Website_Report_-_Event_416_-_English.pdf#page=1 | Date and parent-event WMP result, aggregated across all contract periods. |
| nzx-wmp-c2 | dataset | NZX Global Dairy Trade Price Report, TE417 comparison with TE416, WMP Regular NZ – C2 and Fonterra WMP Winning Prices, Contract 2, Regular NZ. Rolling table observed 2 December 2026. https://www.nzx.com/markets/nzx-dairy-derivatives/global-dairy-trade/price-report | Public TE416 option winning price. The accompanying separate use of this price as a futures benchmark is outside the auction service. No private buyer award, fee or environmental quantity is published. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/product-standard | General boundary, data quality and allocation principles. Supplies no option-specific amount or factor. |
