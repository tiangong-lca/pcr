---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-passenger-transportation
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Independent online booking of one domestic rail e-ticket in Great Britain

## 1. Scope and Applicability

Use this PCR when a licensed third-party retailer arranges one standard-class PDF e-ticket for one passenger on a single direct scheduled rail leg within Great Britain. A separate train company is the passenger's carriage counterparty. Use a train-specific Advance Single with its required recorded train reservation, or an Anytime Single that is evidenced to cover the same one-passenger, one-train, one-leg arrangement. Verify the scheduled train and its operator from the Anytime itinerary separately from ticket validity, which may extend to other trains. Record any compulsory reservation for the intended service. The retailer must issue the PDF e-ticket, make it available to the customer, reconcile the transaction and have earned a separately identifiable booking fee from the customer or an attributable retail commission under the carrier or industry settlement arrangement.

The Office of Rail and Road (ORR) reports real low-value Anytime Single test purchases in its Trainline correspondence. It distinguishes those purchases from simulated long-distance shopping and identifies a mandatory booking fee in the tested Trainline checkout on both the website and app. Trainline's FY2025 UK Consumer results separately report actual net ticket sales and retailer revenue. Its public terms identify Trainline.com Limited as the retail transaction entity and describe its agency role, PDF e-ticket delivery and the separate train company's terms. This evidence establishes an operating paid purchase route. The public records do not link an individual test purchase to an issued PDF, a seat reservation, a specific carrier or the final settlement. A foreground study must substantiate these facts where relevant with matched evidence for the individual order.

CPC 3.0 85610 covers intermediation and reservations for passenger transport across modes and channels. The selected rail route is narrower. Exclude carrier-direct sales, unconverted enquiries as outputs, multi-leg and split-ticket bundles, return, group and season tickets, contactless travel, non-PDF ticket formats, modes other than rail, rail-and-hotel or other bundles, and separately sold insurance. Failed or abandoned work may contribute to the resource numerator under the allocation rules. Passenger-kilometres and actual carriage remain the responsibility of the rail transport provider. Scanning the ticket, providing onward transport and operating the station or rail infrastructure are outside the retailer's intermediation boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-passenger-transportation |
| classification_refs | CPC 3.0 85610 Intermediation service for passenger transportation, narrower scope |
| covered_products | Independent compensated digital arrangement for one passenger on one direct domestic GB rail leg with a separate train company, evidenced by a delivered PDF e-ticket and reconciled remuneration |
| excluded_products | Carrier-direct retail and carriage, ticket checks and station or infrastructure operations, complex itineraries, non-PDF tickets, onward services, marketplace advertising and independently supplied add-ons |
| representative_product | Independently arranged, issued and reconciled standard-class Advance Single PDF e-ticket for one passenger on one scheduled direct domestic GB train, with its required reservation |
| production_route | Match passenger request to a separate train company's fare and, when required, reservation availability → confirm payment and booking → issue and transmit PDF e-ticket → reconcile sale, remuneration and any linked corrections |
| market_state | PDF issued and made available to the customer, order terms and any required reservation verified, and separate retailer remuneration reconciled with applicable adjustments |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange, issue and reconcile one PDF e-ticket booking for one passenger on a single eligible rail leg supplied by a separate train company |
| How much | 1 issued and reconciled independent rail booking |
| How well | The order confirms the intended eligible leg and ticket validity, shows any required train reservation, proves PDF issue and delivery or account availability, and evidences reconciled qualifying remuneration |
| How long or cycle | From attributable search and request activity through issue and financial reconciliation, including linked retailer corrections and support through the declared observation cutoff |
| reference_flow_link | issued_booking |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Issued and reconciled independent rail e-ticket booking service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Retailer legal entity with licence and booking channel; passenger/payer and independent train company roles with applicable dated terms; masked original order key and replacement links; single passenger with GB origin and destination plus intended scheduled train and travel date plus class and fare type; required reservation and PDF issue/delivery evidence; fee or commission payer and settlement basis; corrections and refunds with final eligibility state; cohort dates and observation cutoff with any unresolved cases; resource sites and supplier coverage; allocation drivers and data gaps |

One item represents the eligible booking. The native reference unit is Item(s), with factor 1. A booking confirmation email, PDF copy or resending the PDF never adds an item. No evidence of boarding or carriage is required for the retailer to supply the output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_issued | issued_booking | Number of items | item | Reconcile each eligible original order key using cp_orders. Count one issued and reconciled booking per eligible order and use the same count N for all reference-normalized rows. Fare, passenger-kilometres and payment processing event counts cannot serve as the output denominator. |
| preserve_units | All inventory rows | Property of the recorded exchange | Recorded exchange unit | Retain the supplier activity basis and document any conversions. Keep provisioned capacity, measured use and billed quantities distinct. Keep resource quantities separate from financial amounts. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The retailer handles a fare search or request for a potentially eligible one-leg digital booking. |
| starting_condition_role | Foreground commercial and technical matching begins. Link failed search or checkout to an eligible workload pool where the records permit attribution. |
| product_classification_scope | Separately compensated independent arrangement of one digital GB passenger rail booking, within the broader reservation and purchase activities of CPC 3.0 85610. |
| recursive_input_rule | Record purchased rail retail intermediation only when its task and provider are independently identified and the upstream boundary is nonoverlapping. Refer an indivisible bundled provision to scope review. |
| upstream_dataset_requirement | Match attributable electricity and third-party digital and support services by technology, region, period, function and usage unit. Reconcile what supplier inventories already cover. |
| disclosure | Disclose contracts and legal parties, product and channel, issue and closure evidence, remuneration basis, resource sites, supplier boundaries and material gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| independent_parties | Eligibility and service roles | Verify a licensed retailer acting as an agent and a separate train company that contracts to provide carriage. Retain the retail, fare and carriage terms applicable at purchase and, where different, at change or refund. Exclude a carrier's own sales channel, including a white-label system supplied to the carrier if the carrier is the retailer of record. | unsd-cpc-85610, trainline-service-role, nrcot-2026-july, rdg-retail-licences |
| retail_endpoint | Issue and service closure | Include retailer-controlled search, availability and booking calls, required reservation handling, checkout, PDF generation and customer delivery, order settlement, and corrections or support linked to the same booking through a disclosed cutoff. An ordinary purchase confirmation alone cannot prove PDF issue. Carrier dispatch, on-board fulfilment, ticket inspection, station and track operation, replacement transport and passenger travel belong to the transport or infrastructure system. The retailer's own handling of a disruption query or refund is attributable when evidenced. | trainline-terms-2026, trainline-pdf-ticket, nrcot-2026-july, national-rail-advance |
| financial_separation | Revenue and monetary movements | Reconcile itemized ticket fare, any customer-paid booking fee, any operator or industry-paid retail commission attributable to the order, and refunds or chargebacks. Keep the carrier's fare and passenger compensation or fare refunds as financial movements. Include attributable processing work and purchased services in the inventory. Use the eligible fee or earned commission as evidence of the commercial output and never as an inventory quantity or proxy. | orr-trainline-2023, trainline-receipts, rdg-retail-commercial, rdg-retail-settlement, trainline-fy2025 |
| physical_coverage | Foreground and purchased services | Cover attributable retailer office electricity and actual hosted computing, content delivery and payment processing. Screen for material office heating, storage, network services, IT equipment production and retirement, waste, and any applicable direct emissions. Give each included exchange its own record, unit and background match or measured direct release. Check overlapping coverage before adding separately reported cloud electricity, data-centre cooling, infrastructure or bundled card or network services. | trainline-fy2026-resources, aws-trainline-cdn, ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| arrange_rail_booking | Arrange and reconcile an independent PDF rail booking | required | One eligible original booking meets the issue, financial reconciliation and closure conditions | Retail matching, verification, fulfilment and related administration | 1 item |

### Process: Arrange and reconcile an independent PDF rail booking (`arrange_rail_booking`)

#### Inputs

##### Product flows

###### Electricity used by retailer offices (`office_electricity`)

Use metered low-voltage electricity for offices and equipment attributable to booking and service handling. Partition shared loads using measured use or demonstrated physical drivers. Exclude electricity already modeled inside the purchased cloud service.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable retailer office kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_power`
- Sources: `trainline-fy2026-resources`, `ghg-product-standard`

###### Hosted booking computation (`hosted_compute`)

Record hosted virtual processor service where documented usage supports a vCPU-hour basis. Identify whether the figures measure provisioned capacity or processor usage and use the matching background service on the same basis.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Attributable hosted virtual processor hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `trainline-fy2026-resources`, `ghg-product-standard`

###### Content delivery network transfer (`cdn_delivery`)

Include separately purchased outbound content delivery network transfer for the retail channel where recorded and outside the compute input's coverage. Match the supplier's transfer direction, region and byte basis.

- Selected flow: Outbound content delivery network data transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable supplier-recorded outbound transfer in GB divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cdn`
- Sources: `aws-trainline-cdn`, `ghg-product-standard`

###### Purchased card sale processing (`card_sale_processing`)

Include the external processor's service for card purchase captures where purchased. Link processor capture records with retailer events. Assess failed authorizations and chargebacks as separate activities where material and outside the modeled capture service.

- Selected flow: Card purchase capture processing service
- Flow property / unit: Number of processing events / item
- Amount rule: Attributable card purchase capture events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_card_capture`
- Sources: `trainline-terms-2026`, `ghg-product-standard`

###### Purchased card refund processing (`card_refund_processing`)

Include separately attributable card refund processing when the supplier reports the actual event on a matching basis. If a verified purchase service already includes refund processing, document the bundle and avoid a second contribution.

- Selected flow: Card refund processing service
- Flow property / unit: Number of processing events / item
- Amount rule: Attributable separately recorded card refund processing events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_card_refund`
- Sources: `trainline-terms-2026`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Issued and reconciled intermediation (`issued_booking`)

Record one eligible paid arrangement from the linked order, ticket issue proof and remuneration evidence. The booking represents the retailer's service and is complete without boarding or verification of travel.

- Selected flow: Issued and reconciled independent rail e-ticket booking service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `trainline-service-role`, `trainline-pdf-ticket`, `trainline-receipts`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_resources | Direct and common work | Isolate directly measured resources by task, workload or supplier service. Allocate common office loads using metered equipment draw and time in each operating state, or observed task time for demonstrably comparable loads. Partition shared compute and CDN use with comparable workload counters on the same usage basis as their provider records. Reconcile dedicated, assigned shared and idle or unassigned amounts with each pool total. | ghg-product-standard, aws-trainline-cdn |
| include_unsuccessful_work | Failed and incomplete activities | Attribute retailer resources linked to same-order retries, changes and post-issue handling to the original order. Assign comparable unsuccessful eligible searches, abandoned checkout and failed issues to the same channel and cohort workload pool using an evidenced resource driver, with zero output for those attempts. Assign other channels, distinct products and unrelated work separately. | ghg-product-standard, trainline-terms-2026 |
| reconcile_output_state | Changes and cancelled sales | Count an original order at most once. Exclude failed issue, voided sales and orders whose eligible booking remuneration is fully reversed. If the journey is subsequently cancelled or the fare refunded, retain the order only when originally issued, the retailer's completed service and earned booking fee or commission remain evidenced, and the records are reconciled. Disclose that cohort separately. Pure refund administration fees and penalties cannot qualify an order. Retain linked reversals and reissues with the original order and count a new item only for a distinct eligible booking with independently reconciled remuneration. | trainline-terms-2026, nrcot-2026-july, rdg-retail-commercial |
| no_monetary_driver | Shared coverage and normalization | Use causal activity drivers or record an unresolved allocation. Keep each pooled resource on one compatible physical or service-activity basis. Report material residuals or unresolved proxy sensitivity. A cohort with N equal to zero cannot yield normalized inventory. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | arrange_rail_booking | Reference output and eligibility | Ticket issue, booking and settlement records | Retailer, licence, customer/payer and carrier roles, terms date, masked order key, origin, destination, intended train, travel date, class, fare type, reservation, order and issue timestamps, evidence of PDF availability, fare and retailer remuneration/payer, refund status and modification keys | Join order, reservation where required, issued e-ticket metadata and delivery evidence to the receipt or operator/industry commission records. Reconcile the linked sale, changes and refunds by original order. | item | Each order and subsequent event | Reporting cohort and declared closeout cutoff | Eligible web or app channel and linked settlement systems | per reference flow | Matching redacted keys, recorded issue and delivery, amount reconciliation and versioned terms |
| cp_work | arrange_rail_booking | Shared workload and failed attempts | Task timing and event logs | Channel and scope, task, site or system, duration or workload counter, idle use, order key and event state | Join task records to the resource pool and cohort, then partition eligible, other, unsuccessful and idle work without duplicates. | min | Each task or representative documented sample | Across matching reporting and closeout intervals | Attributable office, outsourced support and digital channels | per reference flow | Logging coverage, workload totals and shared-load measurements |
| cp_office_power | arrange_rail_booking | Retail office electricity | Bills, meter logs and equipment-use records | Site, meter scope, supply voltage, interval, kWh, measured draw by state and duty intervals | Reconcile dedicated and partitioned shared office consumption against the relevant meter or bill with cp_work and the physical driver. | kWh | Each interval and invoice period | Matched to contributing cohort work | Relevant retailer office sites and controlled equipment | per reference flow | Metered or supplier records and equipment duty evidence |
| cp_compute | arrange_rail_booking | Purchased hosted compute | Provider usage export and workload logs | Region, account, workload, interval, instance type and usage or provisioned vCPU basis | Join usage to the attributable retail workloads by region, provider account and activity. Reconcile allocated, failed and shared usage against the same supplier basis. | vCPU-hour | Each provider interval | Matched to contributing cohort work | Actual contributing provider accounts and regions | per reference flow | Matched usage export, resource identity and metering basis |
| cp_cdn | arrange_rail_booking | Purchased outbound data delivery | CDN billing and transfer logs | Supplier, region, service, interval, destination category, outbound byte definition, eligible resource or route key | Join provider transfer counts and the relevant route or resource. Preserve the supplier unit and reconcile attributed and excluded volumes. | GB | Each provider interval | Matched to contributing cohort work | Actual CDN distributions and regions | per reference flow | Provider transfer export and coverage of shared distributions |
| cp_card_capture | arrange_rail_booking | Purchased card capture processing | Processor and merchant event logs | Processor service, masked capture and order keys, event type, status, period, duplicates or retries | Match verified capture counts to attributable booking activities, excluding duplicates or events covered by a different service boundary. | item | Each capture | Matched capture and billing periods | Actual payment processor and contracting retailer | per reference flow | Reconciled processor count, merchant events and activity unit |
| cp_card_refund | arrange_rail_booking | Purchased card refund processing | Processor and refund events | Processor service, masked refund, capture and order keys, event status, bundled or separate coverage and period | Match separately covered refund processing events to original bookings and supplier records. Reconcile retries and bundled service scope. | item | Each processed refund | Matched period including declared closeout | Actual payment processor and contracting retailer | per reference flow | Supplier refund-event count, original capture link and verified nonoverlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | issued_booking | Count distinct eligible original orders after issue, fee and final-state reconciliation. Apply reconcile_output_state and document the cohort and closeout cutoff. | cp_orders | Eligible count N | trainline-pdf-ticket, trainline-receipts, nrcot-2026-july |
| calc_power | office_electricity | Sum all directly and physically allocated office kWh attributable to the cohort's work and divide by N. | cp_office_power, cp_work, N | kWh per issued booking | ghg-product-standard |
| calc_compute | hosted_compute | Sum attributable hosted vCPU-hours on one verified usage basis, including eligible failed and reprocessed workload, and divide by N. | cp_compute, cp_work, N | vCPU-hour per issued booking | ghg-product-standard |
| calc_cdn | cdn_delivery | Sum attributable outbound GB on the reconciled provider and allocation basis, and divide by N. | cp_cdn, cp_work, N | GB per issued booking | aws-trainline-cdn, ghg-product-standard |
| calc_capture | card_sale_processing | Sum attributable and deduplicated capture processing events, including eligible work associated with reversed or corrected transactions where in scope, and divide by N. | cp_card_capture, cp_orders, N | Capture events per issued booking | trainline-terms-2026, ghg-product-standard |
| calc_refund | card_refund_processing | Sum attributable and deduplicated refund processing events within the independent supplier boundary and divide by N. | cp_card_refund, cp_orders, N | Refund processing events per issued booking | trainline-terms-2026, ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_join | Scope and output | Retain the matched evidence that the retailer supplied one issued PDF booking, the separate train company supplies carriage, and the fee or commission is earned and reconciled. Limit published evidence to de-identified and nonredeemable records. | Booking and issue metadata, terms, redacted settlement and event records |
| dq_cutoff | Order and period | Declare the cohort by first qualifying issue and set an observation cutoff based on documented handling and reconciliation windows. Track work across periods, disclose unresolved cases and later adjustments, and keep them distinct from confirmed orders. | Cohort log, issue and adjustment keys, cutoff rationale and closure status |
| dq_coverage | Resource pools | Reconcile directly assigned, shared, idle and residual amounts. Distinguish evidenced non-use from missing data. Record the matched geography, technology, period and unit of background data and document sensitive assumptions. Aggregate company accounts cannot set booking-level quantities or ranges. | Meter and supplier exports, activity and allocation records, coverage statement and sensitivity checks |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Booking and provider roles | Confirm a licensed independent retailer, a separate train company and a single standard-class direct domestic GB rail leg with one passenger and one issued PDF e-ticket. For Advance, confirm the required train reservation and ticket validity on the intended service. For Anytime Single, confirm the intended train and its operator, ticket validity and any reservation required by the service. | unsd-cpc-85610, trainline-service-role, nrcot-2026-july, rdg-retail-licences, national-rail-advance, national-rail-anytime, trainline-pdf-ticket |
| validate_reconciliation | Output count and cash | Require separate evidence of PDF issue, availability to the customer and earned booking fee or commission. Reconcile customer and industry settlement streams and count at most one eligible item per original order. Flag open statuses, duplicate issues and incomplete evidence. | orr-trainline-2023, trainline-pdf-ticket, trainline-receipts, rdg-retail-commercial, rdg-retail-settlement |
| validate_inventory | Resources and comparability | Require positive N, consistent resource units and cohort scope, disclosed treatment of failed or adjusted transactions, matching upstream inventories and no double counting with rail operations or supplier coverage. A missing material quantity, unverified exchange identity or unexplained shared pool is a gap for quantitative use. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset when matched foreground and upstream records and review support that role |
| downstream_use | Represent independent rail retail intermediation as a separate input accompanying a compatible passenger itinerary or procurement system |
| allowed_use | One eligible issued and reconciled booking on a comparable technology, period, channel and allocation basis with the same unit and status rules |
| excluded_use | Carrier intensity or passenger-kilometres, whole-trip or station emissions, refund funds, purchased insurance, or a full CPC 85610 average |
| required_metadata | Service roles, applicable terms, fare and ticket scope, remuneration basis, issue cohort and cutoff, sites, supplier boundaries, unit N basis and shared-resource drivers |
| required_quality_disclosure | Order and resource coverage, numbers of failed and adjusted transactions and post-issue cancellations, unresolved identity or quantity gaps, background datasets and uncertainty |
| update_trigger | Changes in licence or retail roles, ticket delivery or status logic, refund and commission rules, office or cloud resources, payment processing or allocation drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85610 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 452](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=452) | Purchase and reservation intermediation for passenger transport across multiple modes |
| orr-trainline-2023 | official_guidance | [ORR correspondence with Trainline, 11 December 2023, PDF p. 3, Our review and Consumer principle A](https://www.orr.gov.uk/sites/default/files/2024-03/online-rail-ticket-fees-correspondence-trainline.pdf#page=3) | Actual Anytime Single test purchases, distinction from simulated long-distance purchase, and the observed mandatory fee in the tested checkout |
| trainline-fy2025 | literature | [Trainline plc FY2025 results, 7 May 2025, pp. 4–5, UK Consumer segment and p. 14, note 16](https://www.trainlinegroup.com/media/kqrjtquy/trainline_plc_fy25_earnings_release_final.pdf#page=4) | Actual UK Consumer retail activity, revenue distinct from net ticket sales, and the commission mechanism |
| trainline-service-role | standard | [Trainline information about services and search ranking, § 2](https://www.thetrainline.com/terms/information-about-services-and-search-ranking) | Retailer agency and independent operators' conditions |
| trainline-terms-2026 | standard | [Trainline consumer terms, 15 April 2026, §§ 1, 4.3, 6 and 7.2](https://www.thetrainline.com/terms) | Booking, card payment and fees, PDF fulfilment, UK changes and refunds |
| trainline-pdf-ticket | standard | [Trainline What are digital tickets?, 1 December 2025, etickets (PDF)](https://support.thetrainline.com/hc/en-gb/articles/5178631890719-What-are-digital-tickets) | PDF ticket sent separately from the booking confirmation and presentation for travel |
| trainline-receipts | handbook | [Trainline guide to expense receipts, 8 September 2026, Expense receipts and VAT on Trainline booking fees](https://support.thetrainline.com/hc/en-gb/articles/5171106568863-How-do-I-get-an-expense-receipt-or-VAT-invoice) | Booking and payment evidence and the separate customer booking fee |
| nrcot-2026-july | standard | [National Rail Conditions of Travel, effective 30 July 2026, part B and conditions 3–4, 28, 30–31](https://assets.nationalrail.co.uk/e8xgegruud3g/7iflSDtwN50mQZMP6SKWH0/3bded7549df32c2f5eeadefac8bcb5d9/National_Rail_Conditions_of_Travel_July_2026.pdf) | Carrier contract, ticket and reservation rules, disruption response, retailer refunds and carrier compensation |
| national-rail-advance | standard | [National Rail Advance Tickets Terms and Conditions, §§ 4 and 7–8](https://www.nationalrail.co.uk/tickets-railcards-and-offers/ticket-types/advance-tickets/advance-tickets-terms-and-conditions/) | Validity on the booked train, required reservation, changes and refunds |
| national-rail-anytime | standard | [National Rail Anytime Tickets Terms and Conditions, §§ 1, 5–6 and 10](https://www.nationalrail.co.uk/tickets-railcards-and-offers/ticket-types/anytime-tickets/anytime-tickets-terms-and-conditions/) | Validity and reservation requirements for flexible single tickets and conditions for refunds |
| rdg-retail-licences | standard | [Rail Delivery Group Third Party Licences, Third Party Investor Licence](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/third-party-licences.html) | Licensing route for third-party retail of National Rail products |
| rdg-retail-commercial | standard | [Rail Delivery Group Commercial Provisions, Rail Industry Commission](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/commercial-provisions.html) | Commission terms for licensed retailers differ from an itemized booking fee and require order-specific reconciliation |
| rdg-retail-settlement | official_guidance | [Rail Delivery Group Settlement and Bonding, Settlement – Direct Debit Mandate](https://www.raildeliverygroup.com/our-services/retail-commercial/how-to-become-a-retailer/settlement-and-bonding.html) | Separate industry settlement for retailer ticket sales |
| trainline-fy2026-resources | literature | [Trainline plc Annual Report & Accounts 2026, pp. 50–51, SECR and SASB disclosures](https://www.trainlinegroup.com/media/4rtneei5/trainline_plc_-_annual_report_fy2026_final_web_version.pdf#page=50) | Corporate evidence of office electricity and gas and purchased cloud workloads. Company totals do not establish booking quantities. |
| aws-trainline-cdn | literature | [AWS, Reducing Complexity and Costs Using Amazon CloudFront with Trainline, Solution and Outcome](https://aws.amazon.com/solutions/case-studies/trainline-case-study/) | Evidence of actual third-party content delivery workload. Booking-specific allocated quantities require provider records. |
| ghg-product-standard | standard | [WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Inventory boundaries, data collection, subdivisions and physical allocation principles |
