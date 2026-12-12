---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-accommodation
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Online booking intermediation for one short whole-accommodation reservation

## 1. Scope and Applicability

Apply this PCR to a fee- or commission-based digital intermediary that arranges one reservation for 1–27 nights at one whole accommodation in the United States for a US-based traveller. An independent host controls the accommodation and fulfils the stay. The traveller or host, or both, pays a separately identifiable intermediary fee for matching, booking, and the linked payment and booking support. The study verifies guest check-in and matches the fee and host payout to the reservation. The study also specifies and verifies its own cutoff for outstanding booking adjustments, refunds and support cases.

Airbnb's FY2024 Form 10-K reports actual growth in check-ins and describes the fee earned for facilitating a stay through check-in. The platform then remitted the lodging balance to the host after deducting any host fee. Its accounting policy identifies Airbnb as an agent for the stay because the host fulfils the rental and the platform neither controls the property-use right nor bears rental inventory risk or sets the rental price. The platform is the merchant of record for payment; that role does not turn it into the lodging supplier. This is evidence of actual FY2024 operations, including the distinction between stays below 28 nights and monthly accounting for longer stays. Apply the terms effective for a studied reservation and verify its actual records. A scheduled arrival, payout alone or a financial statement does not verify an individual check-in.

The Pennsylvania federal court's January 2024 memorandum also documents the historical use of Airbnb for a paid one-night apartment reservation and describes previous stays arranged and paid through the platform. The court describes a disputed reservation on the record used to decide jurisdiction and arbitration. Airbnb separately published a first-person account from a San Diego host whose guests stayed after she switched from room rental to listing her entire home. These historical sources corroborate real U.S. apartment and whole-home bookings. The model still requires an eligible booking's own records for reconciliation, closeout and inventory. CPC 3.0 places accommodation supply under group 631 and the assembling of package tours under 85961. Subclass 85620 covers additional fee-based intermediation routes and channels, including time-share exchange and offline reservation services.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-accommodation |
| classification_refs | CPC 3.0 85620 Intermediation service for accommodation, narrower scope |
| covered_products | Digital fee-based placement of one 1–27-night reservation of one whole US accommodation for a US-based traveller, with independent host, verified guest check-in and reconciled payment and booking closeout |
| excluded_products | Host's supply or management of the property, shared rooms or beds, 28-night or longer reservations, stays spanning multiple accommodation units, timeshare exchange, offline agencies, advertisement or referral alone, transport or travel packages, tours, and separately supplied payment, insurance or other ancillary services |
| representative_product | One successful, independently hosted whole-accommodation booking with an identifiable intermediary fee, verified check-in and reconciled payout |
| production_route | Online search and match → reservation confirmation → booking-related collection → verified guest check-in → matched host payout and bounded booking support closeout |
| market_state | Completed intermediation with an identifiable fee, host payout matched to the same reservation, and booking-related adjustments and any support or refund cases resolved under the declared observation rule |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange one independently provided short whole-accommodation booking and reconcile the fee and host payout for the verified stay commencement |
| How much | 1 qualifying completed booking intermediation |
| How well | The traveller and the independent host have a confirmed arrangement for one whole unit and one short stay, the traveller actually checks in, and the fee, payout and booking resolution status reconcile |
| How long or cycle | One booking from attributable search or request through actual check-in, including payment and booking-related follow-up through the declared observation cutoff. Airbnb's FY2024 accounting completion event was check-in. The payout and support window is a study control. |
| reference_flow_link | completed_booking |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed online whole-accommodation booking intermediation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Platform and channel, traveller US base and lodging geography, independent host and date-effective roles, masked reservation key and replacement links, whole unit and reserved nights, verified check-in event, separately identified fee and payer, payout and final status, study cohort period and observation cutoff, contributing resource locations and supplier coverage, allocation and missing evidence |

Each item represents one completed placement. The native reference unit Item(s) has factor 1. Stay length, room-nights, guest-nights, payment events and money are separate observations.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_bookings | completed_booking | Number of items | item | Use cp_booking to deduplicate reservation and amendment records and count one item per eligible completed underlying booking. Use the same count for all foreground normalization. Nights, prices, guests and transaction counts are outside the output denominator. |
| preserve_exchange_basis | all inventory rows | Exchange-specific | Recorded exchange unit | Record each physical quantity or supplier activity in its own unit. Match measured or rented cloud capacity, time window and service boundary to the upstream inventory. Preserve distinct processor event types and count only on a consistent, documented basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The intermediary's listing, search or request work serves a potential eligible whole-unit reservation. |
| starting_condition_role | Foreground entry gate for match and booking work. Trace failed and unconverted effort to the eligible service pool whenever evidenced. |
| product_classification_scope | The service of bringing a US-based traveller and an independent US lodging provider together for a short whole-unit reservation in return for a platform fee. |
| recursive_input_rule | Add a purchased service in the same classification only for a distinct evidenced booking task with a separate supply boundary. Refer inseparable or overlapping supply routes to scope review. |
| upstream_dataset_requirement | Match actual service location, technology, unit and period, and reconcile provider workload, facility electricity, infrastructure and other covered exchanges before linking background inventories. |
| disclosure | Identify the intermediary and host roles, channel, transaction and count gates, observation cutoff, sites and external providers, physical inventories, overlaps and material exclusions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| distinguish_provider | booking and accommodation roles | Verify the intermediary's fee mandate, one US whole accommodation and a US-based traveller. Verify that the independent host controls access to the accommodation and bears responsibility for the stay, even when the platform is merchant of record. Exclude platform-operated lodging, package suppliers without a separable accommodation placement, lead-only advertising, timeshare, offline channels, and property management of the host's accommodation. | unsd-cpc-85620, unsd-cpc-adjacent, airbnb-2024-10k, foresta-airbnb-2024, airbnb-entire-home-2018 |
| evidence_completion | booking processing and cutoff | Include listing and matching work, confirmation, booking-linked payment administration, check-in verification, host settlement and actual booking-related support, amendments, reversals and refunds through the declared observation cutoff. Identify the cohort by actual check-in when eligible and preserve cross-period activity. Use the booked stay end and applicable rules to set an explicit, justified observation cutoff, disclose the lag and reconcile all linked open cases. Check-in is Airbnb's disclosed FY2024 accounting trigger. The observation cutoff and reconciled closeout are study requirements. | airbnb-2024-10k |
| keep_financial_role | payments and remedies | Use actual booking and settlement records to distinguish the booking fee from rental proceeds, lodging taxes, cleaning charges, pass-through funds, credits, refunds and chargeback amounts. Include resources consumed in booking-related processing and resolution. Keep monetary balances and payouts outside the physical inventory and independently supplied financial or insurance outputs outside the booking product. | airbnb-2024-10k |
| physical_boundary | lodging and platform resources | Include attributable operating electricity and relevant hosted compute, data storage, outsourced payment processing and customer support where used. Assess material network use, dedicated or allocated ICT equipment, cooling, maintenance, direct releases and equipment treatment where applicable. Assign property construction, lodging utilities, cleaning, laundry, guest travel and property waste to the respective host or travel systems. | airbnb-2024-10k, ec-pef-2021 |
| avoid_overlap | provider supplies | Add purchased hosting, communications, payments and support with documented boundaries. When a supplier inventory already covers power, cooling, network use or equipment, avoid adding the same resource again. Record incremental, evidenced resources separately if outside the supplier boundary. Trace the intermediary's merchant and support operations without treating guest or host cash transfers as supply. | airbnb-2024-10k, ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| arrange_booking | Arrange and reconcile a short accommodation booking | required | Eligible independent-host reservation with completed check-in and reconciled fee and payout | Listing and matching, booking and payment administration, attributable exception and closeout work | 1 item |

### Process: Arrange and reconcile a short accommodation booking (`arrange_booking`)

#### Inputs

##### Product flows

###### Platform-site electricity (`platform_electricity`)

Record low-voltage electricity purchased by contributing platform-controlled facilities where the attributable workload is evidenced. Match the meter boundary and supply region.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Reconciled attributable platform-site electricity divided by the qualifying completed booking count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `airbnb-2024-10k`, `ec-pef-2021`

###### Hosted virtual processor service (`booking_compute`)

When purchased on this basis, link virtual processor time to eligible matching, booking and linked administration workload. Distinguish provisioned from executed processor time.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Attributable virtual processor hours divided by the qualifying completed booking count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `airbnb-2024-10k`, `ec-pef-2021`

###### Hosted object storage service (`booking_storage`)

Apply where the platform purchases separately metered object storage for the eligible workload. Match storage type and retention period and reconcile coverage of shared or replicated storage with the provider.

- Selected flow: Hosted object storage service
- Flow property / unit: Storage capacity over time / GB-month
- Amount rule: Attributable object storage capacity over time divided by the qualifying completed booking count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `airbnb-2024-10k`, `ec-pef-2021`

###### Purchased booking payment processing (`payment_processing`)

Count the purchased provider's booking payment processing events, classed by the actual supplier service and metering basis. Record authorization, capture, disbursement and reversals separately as activity classes and use class-specific upstream data when materially different.

- Selected flow: Merchant payment transaction processing service
- Flow property / unit: Number of items / event
- Amount rule: Attributable processor events by documented class divided by the qualifying completed booking count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: `airbnb-2024-10k`, `ec-pef-2021`

###### Outsourced booking support service (`purchased_support`)

When a supplier provides separate contact-centre work, measure attributable agent handling time, including eligible exception work. A matched supplier dataset can cover its workplace and communications resources.

- Selected flow: Outsourced contact-centre support service
- Flow property / unit: Time / min
- Amount rule: Attributable support agent minutes divided by the qualifying completed booking count
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `airbnb-2024-10k`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed booking intermediation (`completed_booking`)

The booking intermediary delivers the arrangement for one eligible check-in, with the matched fee, payout and case status verified at the study cutoff. The guest's accommodation is a separate host output.

- Selected flow: Completed online whole-accommodation booking intermediation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_booking`
- Sources: `unsd-cpc-85620`, `airbnb-2024-10k`

Review other material exchanges individually with actual records. Use separate verified rows for any purchased network service, equipment supply and end-of-life treatment, or specific direct releases at platform-controlled sites. Separate numerator units and service boundaries. Where a single payment class represents a distinct supply, record the scoped service and linked quantities separately. Use an explicit documented gap where a supplier scope or activity record is missing.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_by_activity | platform and supplier resource pools | Subdivide by actual traced work or dedicated records first. For shared supply use comparable measured equipment draw and duty, virtual processor time, stored capacity over time, homogeneous processor events by class or support handling time as appropriate to each pool. Reconcile assigned shares, other services and idle or unidentified capacity to the actual totals. Justify and test any idle allocation and disclose material unresolved differences. | ec-pef-2021, airbnb-2024-10k |
| retain_failed_work | abandoned, cancelled and retry activity | Include measured work for abandoned searches, failed and cancelled requests, no-shows, retries, payout failures and booking-related support where attributable to the comparable eligible work pool. Link amendments and rebookings to the underlying attempt. Failed work contributes resources and zero items. Where attribution is ambiguous, use an evidenced workload driver and disclose the unmatched residual. | ec-pef-2021, airbnb-2024-10k |
| recognize_once | completed and disputed bookings | Count at most one item for the same underlying placement. Count after actual check-in and reconciliation of identifiable earned commission and host payout, with any booking case resolved as of the declared observation cutoff. Partial adjustments can qualify when the actual check-in remains verified and the earned brokerage fee and payout reconcile. Pre-arrival cancellations, no-shows, fully reversed booking fees, penalty-only transactions and open or unverified cases earn no item under this study rule. Track late corrections against the same cohort. | airbnb-2024-10k |
| reconcile_nonbooking_outputs | independent markets and comparability | Assign resources for advertising, experiences, insurance, host services and other distinct products to their own pools. Include both host-paid and traveller-paid components of the same eligible fee in the accounting reconciliation, with one output item. Booking value, lodging receipts and fees provide no physical allocation factor. If a material joint burden is unresolved, disclose the gap and test its significance before dataset use. | ec-pef-2021, airbnb-2024-10k |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_booking | arrange_booking | eligible arrangement, fee, payout and closeout | reservation, listing, terms, eligibility, event, payment, payout and case records | masked booking and underlying/replacement keys, roles, US traveller base and lodging geography, whole-unit type and nights, terms version, booking and check-in evidence/times, payout keys, fee payer and split, refund and case status/times | Match records by stable keys and currency, verify actual check-in with service-side or counterpart event evidence, separate money types, and deduplicate amendments and replacements. Where a payment is batched, reconcile this booking to the batch constituent entry. | item | each request, state change and reconciliation | attributable intake to observation cutoff, grouped by actual check-in period for eligible completions | contributing platform channels and actual service locations | per reference flow | redacted event proof, independently reconcilable financial and case history, status totals |
| cp_work | arrange_booking | attributable work and allocation drivers | activity traces, device measurements and queue time logs | activity or task key, phase, service family, site or tenant, duration, resource metric, idle or missing state | Join eligible operations and failed attempts to workloads, record uninferred coverage, verify the physical driver against available site and supplier totals, and retain allocated and unmatched shares. | min | each observation or documented sampling interval | match resource periods and the booking cohort including follow-up | actual contributing teams, facility locations and external providers | per reference flow | event and workload totals, sampling basis and meter/usage reconciliation |
| cp_power | arrange_booking | platform-site electricity | site bills, meters and load and work records | site, meter boundary, interval, kWh, supplier/grid, equipment draw by state and time, idle share | Prefer dedicated meters. Allocate shared loads with measured draw and observed duty where available. Reconcile summed direct, shared and unapportioned power. | kWh | each meter and reporting interval | match cp_booking and cp_work, including activity crossing period boundaries | platform-controlled contributing sites | per reference flow | bills, meter logs and actual use or allocation evidence |
| cp_compute | arrange_booking | hosted processor service | provider billing and workloads | tenant, region, service, identified workload, capacity or executed processor usage, time, idle, provider basis | Join booking workload and provider records. Reconcile virtual processor time on a consistent contractual basis and partition shared capacity using workload traces. | vCPU-hour | each usage interval, reconcile by billing cycle | match eligible booking and failed-work cohorts | actual cloud suppliers, accounts and serving regions | per reference flow | utilization and billing agreement, declared resource inclusions |
| cp_storage | arrange_booking | hosted object storage service | provider metering and booking data retention records | storage class, tenant, location, attributed bytes and observation intervals, retention, replicas, capacity-unit definition | Integrate traceable stored capacity over provider time intervals, distinguishing shared and replicated stores and reconciling to billed GB-month on the supplier basis. | GB-month | each usage interval, reconcile by billing cycle | matched workload including storage effects through the study cutoff | actual storage suppliers, accounts and regions | per reference flow | provider meter and retention records with overlap check against hosting supply |
| cp_payment | arrange_booking | purchased payment processing | processor event and settlement logs | provider and service scope, associated booking key, de-identified event key, type, state, timestamps, retries and batched payout links | Trace events to booking activity. Deduplicate duplicated log entries, include actual retried work, split by event class and reconcile with processor totals. Classify supplier and platform responsibilities. | event | each recorded event, reconcile by billing cycle | from payment handling to accounted settlement and exception cutoff | actual processor accounts and processing geography where known | per reference flow | matched event lineage, provider counts/service definition, scope overlap check |
| cp_support | arrange_booking | purchased support handling | provider activity report and platform case log | de-identified case key, booking link, site, channel, duration, retry/status, supplier scope | Attribute active handling time, including actual exception work and handoffs, and reconcile handling and idle time against supplier reports. Link work with cp_work where there is shared in-house activity. | min | each case interaction, reconcile by reporting interval | through the declared observation cutoff | actual outsourced contact-centre sites and teams | per reference flow | dated support logs, supplier records and coverage of direct and shared work |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | completed_booking | Count distinct eligible underlying reservation keys after check-in, fee, payout and case-status reconciliation. Use one count N for the reporting cohort. Resolve duplicates, alternatives, refunds and reversals under recognize_once. | cp_booking | qualifying completed booking count N in item | airbnb-2024-10k |
| calc_power | platform_electricity | Sum evidenced direct and allocated kWh for the same cohort including attributable failed work, then divide by N. | cp_power, cp_work, cp_booking, N | kWh per qualifying booking | ec-pef-2021 |
| calc_compute | booking_compute | Sum evidenced direct and allocated processor time on one verified provider basis, including attributable failed work, then divide by N. | cp_compute, cp_work, cp_booking, N | vCPU-hour per qualifying booking | ec-pef-2021 |
| calc_storage | booking_storage | Sum the cohort's evidenced direct and allocated capacity over time, including retained eligible failure records, then divide by N. | cp_storage, cp_work, cp_booking, N | GB-month per qualifying booking | ec-pef-2021 |
| calc_payment | payment_processing | Sum evidenced processor events separately by homogeneous supplier event class including actual retry and reversal work, then divide each class by N. | cp_payment, cp_booking, N | events by class per qualifying booking | ec-pef-2021 |
| calc_support | purchased_support | Sum evidenced direct and allocated agent handling time for qualifying work and attributable failures, then divide by N. | cp_support, cp_work, cp_booking, N | min per qualifying booking | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_booking | eligible reference | Retain a trace from the underlying reservation to actual check-in, fee, payout and closed booking cases. Use privacy-preserving keys in published outputs. | Redacted event, financial and case records with a matching audit trail |
| dq_period | cohort, sites and observation | Match counted bookings to attributable activity, including activity outside the check-in period. Disclose deferred, unmatched, open, cancelled and late-adjusted cases and assess their effect on representativeness. | Count reconciliation, stated observation rule, case status and dated workload evidence |
| dq_supplier | activity and supply coverage | Use records representative of actual site, supplier, period and technology. Report recorded zero and evidenced non-use separately from missing data. Identify material unresolved flows, supplier data and amount or range evidence. | Meters, supplier data, a service boundary match and coverage statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| check_scope | roles and product | Verify a US-based traveller, one US whole accommodation, a 1–27-night reservation, independent host, and distinct intermediary fee and broker role. If the platform supplies lodging, assign it to the separate supply. Require terms applicable to the studied booking. | unsd-cpc-85620, airbnb-2024-10k |
| check_eligible_count | paid booking output | Require positive evidence of actual check-in, fee and matched host payout, and a resolved or absent booking case through the stated cutoff. Reconcile cancellations, no-shows, replacements, partial adjustments and reversals against distinct underlying bookings. Coarse metrics such as gross booked nights, Airbnb's Nights and Experiences Booked net of period cancellations, and gross booking value cannot reconstruct N. With zero or unverified N, withhold a normalized dataset. | airbnb-2024-10k |
| check_cutoff | timing and selection bias | Verify that the observation cutoff and cohort maturity capture material cross-period payout and support work. Identify omissions, censored cases and material late adjustments and assess sensitivity to the observation cutoff. Reconcile unresolved activity by cohort before reporting a complete result. | airbnb-2024-10k, ec-pef-2021 |
| check_inventory | physical inventory and overlap | Require each material exchange to retain consistent unit, supplier, location and collection evidence at the common cohort denominator. Reconcile shared resources and failure work and prevent double counting with supplier inventories. Keep host property use, guest travel and money outside the intermediary inventory. If material records, exchange identity or upstream scope cannot be evidenced, treat the study as incomplete. | airbnb-2024-10k, ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after provider-specific collection and applicable review |
| downstream_use | Represent the intermediation attributable to one completed short whole-accommodation booking with an independent host |
| allowed_use | Comparable US booking route with separately identifiable remuneration, aligned observation and resource scopes, and the same completion basis |
| excluded_use | Lodging per room-night or guest-night, stays or experiences as a whole, property management, price or commission forecasting, and a whole-CPC-subclass average |
| required_metadata | Service and lodging geographies, participant roles, channel and applicable terms, cohort and cutoff, actual count and reconciliation, physical inventory scope, suppliers and background data |
| required_quality_disclosure | Coverage, failed and unsettled counts, late adjustments, allocation drivers and sensitivity, site and supplier evidence, unresolved exchange identities and quantity gaps |
| update_trigger | Change to participant or payment roles, booking or completion logic, observation practice, geographic or resource mix, supplier scopes or inventory coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85620 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 452, subclass 85620](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=452) | Covers fee or commission-based matching of lodging providers and clients, both digital and offline, and other accommodation reservation and exchange services. |
| unsd-cpc-adjacent | official_guidance | UNSD CPC 3.0 Explanatory Notes, 30 June 2025, [group 631, PDF p. 354](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=354) and [subclass 85961, PDF p. 460](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=460) | Visitor accommodation and the assembling of package tours define distinct outputs. |
| airbnb-2024-10k | literature | [Airbnb FY2024 Form 10-K, Item 7 pp. 35–36 and 39–40, and Note 2 pp. 57–59](https://www.sec.gov/Archives/edgar/data/1559720/000155972025000010/abnb-20241231.htm) | Actual check-in and financial operating model, agency and merchant roles, support, supplier and payment activities. Aggregated disclosures establish neither the eligible cohort count nor per-booking inventory. |
| foresta-airbnb-2024 | official_guidance | [Foresta v. Airbnb, E.D. Pa., No. 2:23-cv-01379-JFM, Doc. 20, 29 January 2024, pp. 2–3 and 8–10](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_23-cv-01379/pdf/USCOURTS-paed-2_23-cv-01379-0.pdf#page=3) | Historical operating evidence of a paid one-night Pennsylvania apartment reservation, previous paid stays and separate intermediary fees and payment handling. The jurisdiction and arbitration record does not establish eligible closeout for this booking. |
| airbnb-entire-home-2018 | literature | [Airbnb, How Pioneering Hosts Created 10 Years of Firsts on Airbnb, 13 August 2018, The First Entire Home](https://news.airbnb.com/how-pioneering-hosts-created-10-years-of-firsts-on-airbnb) | First-person account of hosting real guests in a whole home in San Diego. The published account does not establish dates, fees or reconciliation for eligible reservations. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 4.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Activity inventory, direct assignment and physical allocation methodology. Platform and supplier-specific drivers require measured evidence. |
