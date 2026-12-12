---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-postal-and-courier-activities
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Independent online booking of one domestic courier parcel in Great Britain

## 1. Scope and Applicability

Use this PCR for a paid, independent online service that arranges one ordinary tracked parcel from one sender to one delivery address within Great Britain. A named independent courier supplies the physical parcel service. The intermediary matches the request to the carrier offering, obtains acceptance, makes the agreed booking documents available to the sender and completes its own commercial reconciliation. The study must establish that the carrier or its authorized intake point actually accepted the parcel and that the intermediary earned a separately identifiable arranging fee from the customer or attributable commission from the carrier. This completion point verifies that the arrangement was put into effect. The parcel's final delivery remains the courier's service. If the dated remuneration agreement makes payment conditional on delivery or another carrier outcome, verify that condition before counting the booking.

Broads Authority's June 2019 expenditure report records an actual £18.59 payment to Parcel2Go via PayPal for a DPD courier charge connected with an item return (transaction 6 June, paid 17 June, audit 605659). Parcel2Go's accounts for the year ended 31 March 2020 describe its live UK comparison and booking business, distinguish company-branded and white-label channels, and note the different accounting treatment of certain carrier agreements. Its 2025 accounts expressly distinguish commission-only agency transactions and disclose a shift toward those sales. This evidence does not classify the 2019 DPD transaction as an agency transaction or prove its route, parcel count, handoff or intermediary remuneration. Parcel2Go's tracking guidance describes the booking-to-carrier reference and the first physical scan. The Refugee Relief Ynys Môn trustees separately describe using Parcel2Go and Parcel Monkey to select couriers for shipments and identify Yodel and Hermes for domestic use. The trustees do not pair a particular domestic carrier booking with one of the intermediaries, and the mixed shipping total cannot supply domestic activity amounts. A separate buyer ledger from The Tanya's Courage Trust records actual 2019 eBay Delivery payments to Packlink, and eBay's October 2019 seller notice identifies named available carriers. These sources establish paid use and the existence of the arrangement route. The currently posted Packlink terms describe intermediary and courier roles and the booking documents, and cannot establish what applied to those 2019 payments. Do not join records from separate cases.

CPC 3.0 85640 includes bringing clients and providers together for postal or courier activities on digital and non-digital channels, for a fee or commission. The route here covers a narrower service. Exclude carrier-direct bookings and carrier-owned retail where a white-label vendor supplies only software, onward freight and customs brokerage, letters, on-demand food delivery, international services, multi-piece consignments, and bundled fulfilment or insurance. Exclude an apparent intermediary that physically supplies carriage or sells a principal carriage product with an outsourced carrier. A customer paying the intermediary or using its support channel does not establish which party supplies carriage. Verify that role using the particular booking and the dated terms of both providers. A direct customer–carrier contract is not required if the evidence establishes a separate carrier product and the intermediary role.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-postal-and-courier-activities |
| classification_refs | CPC 3.0 85640 Intermediation services for postal and courier activities, narrower scope |
| covered_products | Separately remunerated independent online arrangement of one ordinary tracked domestic courier parcel within Great Britain, with confirmed carrier intake and reconciled remuneration |
| excluded_products | Actual carriage, carrier-direct booking, software-only booking tools, principal carriage resale, marketplace retail, packaging, letters, food delivery, cross-border and multi-piece services, and unrelated freight brokerage |
| representative_product | One digital domestic parcel booking by an independent intermediary, with one matched authorized intake event and a reconciled arranging fee or carrier commission |
| production_route | Match request to independent courier → secure booking and issue and provide booking documents → verify first physical intake → close fee or commission and linked corrections |
| market_state | The sender has the valid booking documents, the courier or its authorized intake point has physically accepted the linked parcel, and the intermediary has reconciled an earned fee or commission |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange and reconcile one eligible online booking for a separately supplied domestic tracked courier parcel |
| How much | 1 reconciled independent parcel booking |
| How well | Booking and documents link one ordinary parcel to the named courier and verified first physical intake, and applicable roles and earned remuneration are reconciled |
| How long or cycle | From the first attributable search or request through the intermediary's financial close and its associated adjustments through the disclosed observation cutoff |
| reference_flow_link | reconciled_parcel_booking |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled independent online booking service for one domestic courier parcel |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Intermediary/sender/payer/courier roles with dated contract and channel; masked original order plus correction and carrier consignment identifiers; domestic origin and destination with parcel count and service tier and intake mode; booking acceptance and document issue and sender access; verified first physical carrier or authorized intake record; fee or commission basis with settlement and reversals; cohort and closeout cutoff; resource sites and supplier scope plus shared allocation drivers |

The native count unit is Item(s), factor 1. One item counts one eligible original arrangement. A quote, receipt, resupplied label, associated scan or financial movement cannot add a booking item.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_bookings | reconciled_parcel_booking | Number of items | item | Count each eligible original booking once after physical intake and fee close using cp_bookings. Use the resulting N for every per-reference amount. Parcel mass, distance, scans, payment events and revenue have distinct meanings and cannot substitute for N. |
| preserve_units | All inventory rows | Property of the exchange | Recorded exchange unit | Retain actual supplier or metering units with conversions and matching background units documented. Keep provisioned capacity, measured workload and billed service units distinguishable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The intermediary starts processing a potentially eligible single domestic parcel search or request. |
| starting_condition_role | Foreground matching starts in the intermediary's quote, booking or assisted support channel. |
| product_classification_scope | Separately compensated online domestic single-parcel booking by an intermediary within the broader CPC 3.0 85640 scope. |
| recursive_input_rule | Record separately procured intermediation activities only with independently defined roles, a verified purchased scope and no duplicate booking product or resource pool. Review eligibility when the arrangement and carriage cannot be separated. |
| upstream_dataset_requirement | Match intermediary electricity, hosted processing, payment and other attributable purchased activities by function, amount basis, location, period and boundary. |
| disclosure | Disclose terms, legal and operational roles, service tier, intake and remuneration evidence, cohort cutoff, supplier and site boundaries, allocation drivers and material gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_roles | Service and carrier | Verify which entity arranges the transaction, receives the arranging fee or commission and supplies carriage. Check dated booking terms and actual workflow, including carrier selection, whose commercial product is sold, and whether the intermediary ever takes physical custody in producing this output. Exclude the carrier's own booking, pure checkout hosting and outsourced physical fulfilment sold as principal by the putative intermediary. | unsd-cpc-85640, packlink-terms, parcel2go-fy2020, parcel2go-fy2025, rrym-shipping-2020 |
| prove_intake | Booking delivery and start of carriage | Include matching, order exchange, confirmation, label or reference issuance, sender communication, checking the carrier's first physical intake and the intermediary's reconciliation and related support. Match an actual carrier pickup scan, carrier-network intake scan or carrier-acknowledged handoff receipt that expressly proves physical receipt of the same parcel. A label or scheduled collection, electronic pre-advice, or unmapped drop event is insufficient. Exclude physical intake operations, sender travel and printing, parcel packing, sorting, vehicles, line haul, final delivery and return carriage from the intermediary inventory. | packlink-terms, parcel2go-dpd-tracking, parcel2go-tracking |
| isolate_remuneration | Payments and claims | Reconcile the separately evidenced arranging fee or carrier commission, identifying its payer and recognition conditions. Keep the underlying carriage charge, applicable tax, marketplace retail proceeds, refunds, chargebacks, surcharges and compensation distinct. Include the intermediary's own related administrative work through the cutoff. Treat transfers as financial evidence and use actual processing activity for inventory amounts. Neither a public label rate nor the spread between advertised rates establishes booking remuneration. | broads-expenses-2019, tc-trust-2020, ebay-packlink-2019, parcel2go-fy2025, packlink-terms |
| screen_resources | Attributable operation and upstream inputs | Cover attributable office electricity, hosted booking computation and in-scope purchased payment processing when used. Screen shared premises energy and water, held IT equipment and its retirement, separately supplied data storage and network transmission, operator-printed materials and their waste, and any applicable direct releases. Identify and quantify every material exchange individually and verify the scope of overlapping estimates and supplier datasets. Do not replicate supplier data-centre electricity, cooling or network inputs already included in a purchased service. | parcel2go-fy2020, ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| arrange_parcel_booking | Arrange and reconcile one independent courier booking | required | Online arrangement with separate carrier, linked document issue and authenticated intake, and positive earned remuneration reconciled | Matching, booking, verification, closeout and associated support | 1 item |

### Process: Arrange and reconcile one independent courier booking (`arrange_parcel_booking`)

#### Inputs

##### Product flows

###### Booking operations electricity (`office_electricity`)

Record electricity actually supplied to the intermediary's booking and support premises on the verified supply basis. Partition common equipment and office loads with matching measured time and power or a demonstrated physical driver.

- Selected flow: Low-voltage office electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable office electricity in kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Hosted booking compute (`booking_compute`)

Record the virtual processor service when the actual supplier measures or bills it as vCPU-hours. Keep provisioned hours and used processor hours distinct. For a different compute product or unit, use the verified supplier unit and matched upstream exchange and disclose the changed coverage.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU-hour
- Amount rule: Attributable hosted processor hours on one verified basis divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `parcel2go-fy2020`, `ghg-product-standard`

###### Purchased booking payment capture (`booking_capture`)

Model a purchased payment processor's capture service only when covering verified events on the declared supplier basis. Include an attributable mixed carriage-and-fee payment capture once. Handle other material processor services by their distinct reported activity and retain full coverage of eligible confirmed and unsuccessful work.

- Selected flow: External payment capture processing service
- Flow property / unit: Number of processing events / item
- Amount rule: Attributable unique capture processing events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capture`
- Sources: `packlink-terms`, `ghg-product-standard`

###### Purchased booking payment refund (`booking_refund`)

Model actual separately supplied refund processing when it is distinguishable from other processor coverage. Reconcile the refund event to original activity, including events for a voided arrangement or a fee correction. Disclose supply already accounted for in a capture bundle.

- Selected flow: External payment refund processing service
- Flow property / unit: Number of processing events / item
- Amount rule: Attributable unique separately covered refund processing events divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refund`
- Sources: `packlink-terms`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Independently arranged and reconciled parcel booking (`reconciled_parcel_booking`)

Use the matched booking, document issue, physical intake and fee or commission settlement record for the eligible arrangement. The booking is the intermediary's output and carries one unit regardless of carrier distance or subsequent transport events.

- Selected flow: Reconciled independent online booking service for one domestic courier parcel
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bookings`
- Sources: `packlink-terms`, `parcel2go-dpd-tracking`, `parcel2go-fy2025`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attribute_work | Direct and shared workloads | Assign measured resources directly where possible. Split shared office loads by measured equipment draw and operating time, or observed comparable task time with demonstrated resource intensity. Split shared hosted usage on the matched counter that drives the measured supplier unit. Assign attributable development, idle capacity and support by a documented causal driver and reconcile each pool across eligible work, other products and unresolved residual. | ghg-product-standard |
| count_once | Cancelled, replaced and corrected orders | Count one original qualified arrangement after verified first physical intake and fee close. Before-intake cancellation, unused or failed labels, unreconciled exceptions and fully reversed intermediary remuneration give zero eligible output. Link reissued labels, carrier substitutions before intake and duplicates to one underlying order. A new count requires a distinct eligible physical intake, booking and earned remuneration. If later courier failure or a carrier refund follows verified intake, retain the item only when the intermediary's qualifying earned remuneration remains and the status is closed. Disclose these exceptional cases separately. | packlink-terms, parcel2go-tracking, parcel2go-fy2025 |
| retain_attempt_work | Failed attempts and non-booking work | Assign the measured work of retries, failures and cancellations linked to the eligible channel or workload pool even when no booking is counted. Partition direct carrier, unrelated marketplace, advertising and other service work separately. Document the driver and sensitivity to attribution of abandoned searches, unassigned work and idle loads. No eligible output can be normalized for N equal to zero. | packlink-terms, ghg-product-standard |
| keep_money_separate | Physical allocation basis | Prefer separately measured sub-processes and causal workload drivers. Neither gross parcel price nor the fee, commission, retail value or parcel weight is an activity driver for booking work without independent physical evidence. Report a material unallocable pool as an unresolved gap. | parcel2go-fy2025, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_bookings | arrange_parcel_booking | Output and commercial close | Contract, booking, label issue, tracking and settlement records | Dated terms, roles, masked booking and parcel keys, origin and destination, parcel count, service tier, intake mode, issue time and access, carrier intake identifier and event state, charges, fee or commission, currency, payer, settlement, refund and replacement keys | Join order and document issue to carrier-held intake evidence and reconciliation by original order and carrier consignment identifier. Verify any fee-triggering later condition. Trace exceptions individually. | item | Each booking and associated event | First booking issue cohort and justified closeout cutoff | Actual booking and settlement channel and associated carrier records | per reference flow | Time-ordered joined non-duplicate events, dated roles and reconciled fee evidence |
| cp_work | arrange_parcel_booking | Shared and unsuccessful work | Workload, activity and duty logs | Site or account, activity, route, event state, duty period, measured duration or counter, and order or pool key | Attribute tasks and unsuccessful work to the correct channel and cohort, then reconcile the pool, idle work and unassigned residual. | min | Each task or documented representative measurement period | Booking cohort including attributable closeout work | Booking systems, office and support sites | per reference flow | Causal driver definition, observation coverage and independent cross-check |
| cp_power | arrange_parcel_booking | Office electricity | Meter, bill and equipment logs | Site, metering boundary, supply voltage, operating state, power, logged duration, interval electricity | Reconcile metered use to scopes and time windows then allocate shared loads using cp_work and observed physical use. | kWh | Each meter or billing interval | Intervals attributable to cohort activity | Actual intermediary premises and equipment | per reference flow | Supply and meter evidence and observed duty intervals |
| cp_compute | arrange_parcel_booking | Hosted computing | Supplier consumption export and workload logs | Supplier, service, region, account, tagged workload, instance and processor basis, time and usage | Match resource exports to eligible workload or reconcile allocation to shared supplier use. Declare if hours are provisioned or used and screen bundled coverage. | vCPU-hour | Each supplier interval | Intervals attributable to cohort and closeout work | Actual contributing accounts and hosted regions | per reference flow | Matched resource identity, processor basis and bill or usage evidence |
| cp_capture | arrange_parcel_booking | Purchased capture service | Processor usage and transaction records | Masked capture and original order keys, processor, channel, capture state, billing basis and time | Join processor capture activity to eligible channel and attributable work, deduplicate identical events and reconcile across bundled services. | item | Each actual capture event | Contribution through cohort cutoff | Contracting intermediary and processor | per reference flow | Reconciled processor usage, event scope and no duplicate capture |
| cp_refund | arrange_parcel_booking | Purchased refund service | Processor usage and refund records | Masked refund event and original capture and order key, event state, time, supplier boundary | Link refund work to affected bookings and lower-level processor events. Keep separately covered activity distinct from any capture bundle. | item | Each actual refund event | Contribution through cohort cutoff | Contracting intermediary and processor | per reference flow | Distinct processor event and confirmed non-overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_eligible | reconciled_parcel_booking | Determine N as the number of distinct eligible original bookings after the contract, booking, physical-intake and remuneration joins. Apply count_once and determine the final state at the disclosed cutoff. | cp_bookings | Eligible count N | unsd-cpc-85640, packlink-terms, parcel2go-tracking, parcel2go-fy2025 |
| normalize_power | office_electricity | Divide directly assigned and physically allocated cohort kWh by N. | cp_power, cp_work, N | kWh per reconciled booking | ghg-product-standard |
| normalize_compute | booking_compute | Divide attributable cohort processor hours on one matched supplier basis by N. | cp_compute, cp_work, N | vCPU-hour per reconciled booking where applicable | ghg-product-standard |
| normalize_capture | booking_capture | Divide attributable distinct capture processing events on the verified supplier basis by N. | cp_capture, cp_bookings, N | Capture processing events per reconciled booking | ghg-product-standard |
| normalize_refund | booking_refund | Divide attributable separately covered distinct refund processing events by N. | cp_refund, cp_bookings, N | Refund processing events per reconciled booking | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_join | Eligible booking and verified remuneration | Keep a joined record of the order, issue, carrier physical acceptance and financial close. Vendor marketing, a general tariff and a combined purchase ledger entry cannot close specific bookings. Keep exact join keys in the controlled study record and publish only masked, non-redeemable evidence. | Dated terms, linked and de-identified order records, carrier-controlled event data and settlement statements |
| dq_period | Cohort and exceptions | Declare the booking-issue interval and select a closeout cutoff from actual carrier and settlement windows. Report the numbers qualifying, rejected and left open with reasons and record any later changes in the next documented dataset revision. Include attributable incomplete activity in resource coverage. | Cohort register, status and reconciliation audit, cutoff rationale and change log |
| dq_resources | Resource coverage and exchange identity | Record actual magnitudes, data completeness, basis, geography and uncertainty. Explain missing data versus evidenced non-use. Retain unresolved exchanges or material unmeasured activity as gaps until matched. Never apply historical monetary records as quantitative inventory, fee defaults or activity ranges. | Usage exports, metering, matched supplier or background process evidence and pool reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Roles and product scope | Verify a separately compensated online intermediary and named independent courier, one eligible ordinary tracked parcel, and both addresses within Great Britain. Exclude software-only vendor and principal or carrier-direct sales. | unsd-cpc-85640, parcel2go-fy2020, parcel2go-fy2025, packlink-terms |
| validate_count | Booking, intake and settlement joins | Verify the original booking, available label or equivalent required document, linked physical carrier acceptance and earned fee or commission settled for the arrangement. Flag potential duplicate, reversed, unsupported or unresolved orders. A purchase ledger, generated label or virtual pre-advice alone cannot satisfy the join. | broads-expenses-2019, tc-trust-2020, packlink-terms, parcel2go-dpd-tracking, parcel2go-tracking |
| validate_resources | Inventory completeness | Require N greater than zero, matching scope and units, reproducible shared and unsuccessful work allocation, and non-overlapping carrier and upstream boundaries. Identify missing material activity amounts, exchange identities or background matches before quantitative use. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset when eligible transaction, resource and supplier evidence and applicable review substantiate the role |
| downstream_use | Add an independently identified booking service input to a compatible domestic parcel system that separately includes required physical carriage |
| allowed_use | One eligible independent online arrangement on a comparable period, channel, tier, intake mode, geography and resource basis |
| excluded_use | Carriage or full delivered-parcel intensity, full CPC 3.0 85640 average, packaging intensity, goods footprint and financial transfer accounting |
| required_metadata | Applicable roles and dated terms, route and parcel tier, intake mode and evidence, remuneration and settlement conditions, cohort cutoff, sites, supplier scopes, shared drivers, unit and N |
| required_quality_disclosure | Rate and treatment of failed, reversed and open bookings, post-intake exceptions, missing or unmatched exchanges, supplier and background coverage, uncertainty and sensitivity |
| update_trigger | Changes in legal or service roles, settlement or commission conditions, booking or label issue technology, accepted intake evidence, cohort rules or material resource providers and drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85640 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 453, 85640](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=453) | Paid postal and courier intermediation across channels and distinction from providing the intermediated courier activity |
| broads-expenses-2019 | dataset | [Broads Authority Procurement Card Expenditure, June 2019, PDF p. 1, audit 605659](https://www.broads-authority.gov.uk/__data/assets/pdf_file/0021/122754/Procurement-Card-Jun-19.pdf#page=1) | Actual paid transaction involving requester, Parcel2Go and named DPD carrier, with transaction and payment dates. No full booking or intake record. |
| tc-trust-2020 | dataset | [The Tanya's Courage Trust 2019–20 filing, Internet Delivery Expenses, PDF p. 340, ledger references 01646139 and 01862651](https://register-of-charities.charitycommission.gov.uk/en/charity-search?_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_objectiveId=A11108455&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_mvcRenderCommandName=%2Ffull-print&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_organisationNumber=4020674&p_p_cacheability=cacheLevelPage&p_p_id=uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet&p_p_lifecycle=2&p_p_mode=view&p_p_resource_id=%2Faccounts-resource&p_p_state=maximized#page=340) | Actual separate Packlink eBay Delivery PayPal entries on 2 and 16 December 2019, £6.80 and £7.56 gross. No booked carrier, intake, exact route or distinct remuneration. |
| ebay-packlink-2019 | literature | [eBay UK seller notice, Packlink rates from 16 October 2019](https://community.ebay.co.uk/forum/announcements-28/topic/ebay-delivery-by-packlink-rates-are-increasing-245/) | Contemporaneous availability of Packlink labels for distinct named couriers and pickup or drop-off choices. Advertised prices cannot identify an actual order or fee. |
| packlink-terms | standard | [eBay Delivery Powered by Packlink terms, General Conditions §§ 3–5 and 10–14](https://support-ebay.packlink.com/hc/en-gb/articles/360004768420-eBay-Delivery-Powered-by-Packlink-Terms-and-Conditions) | Currently posted intermediary role, selected carrier and applicable terms, order and parcel documents, payment, adjustments and cancellation. No retroactive effect assumed for the historical example. |
| rrym-shipping-2020 | literature | [Refugee Relief Ynys Môn trustees’ report, Fuel and shipping costs, PDF p. 4](https://register-of-charities.charitycommission.gov.uk/cy/charity-search?_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_objectiveId=A10121670&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_mvcRenderCommandName=%2Ffull-print&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_organisationNumber=5135301&p_p_cacheability=cacheLevelPage&p_p_id=uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet&p_p_lifecycle=2&p_p_mode=view&p_p_resource_id=%2Faccounts-resource&p_p_state=maximized#page=4) | Buyer account of using two intermediary sites to select separate couriers and naming domestic carriers. No domestic order-level pairing or disaggregated quantities. |
| parcel2go-fy2020 | literature | [Parcel2Go.com Limited annual accounts for the year ended 31 March 2020, printed pp. 1–2](https://find-and-update.company-information.service.gov.uk/company/02591405/filing-history/MzI4Nzg4NjE2OGFkaXF6a2N4/document#page=3) | Actual UK domestic comparison and booking business, separate channels, carrier agreement effects and distinct customer service and IT activity |
| parcel2go-fy2025 | literature | [Parcel2Go.com Limited annual accounts for the year ended 31 March 2025, strategic report and note 1 turnover, printed pp. 1 and 15](https://find-and-update.company-information.service.gov.uk/company/02591405/filing-history/MzQ5NTE2NjkzN2FkaXF6a2N4/document#page=3) | Actual commission-only agency activity for certain carrier arrangements and difference from principal revenue recognition. No identification of a 2019 agency rate or specific contract. |
| parcel2go-dpd-tracking | handbook | [Parcel2Go DPD Tracking, booking confirmation and parcel tracking](https://www.parcel2go.com/couriers/dpd/tracking) | Both intermediary reference and courier-specific reference in booking documentation and a separately operated DPD network |
| parcel2go-tracking | handbook | [Parcel2Go Parcel Tracking, when tracking starts](https://www.parcel2go.com/tracking) | Physical collection scan or first carrier depot scan and distinction from label generation or a scheduled collection |
| ghg-product-standard | standard | [WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Inventory boundaries, collection and quality, subdivision and physical attribution |
