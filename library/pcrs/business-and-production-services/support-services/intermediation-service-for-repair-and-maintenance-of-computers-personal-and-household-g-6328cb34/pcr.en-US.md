---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-repair-and-maintenance-of-computers-personal-and-household-g-6328cb34
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Online booking intermediation for mobile passenger-car brake repair

## 1. Scope and Applicability

This PCR covers an online UK marketplace arranging replacement of brake discs and pads on a private passenger car at the customer's location through a distinct mobile repair business. The consumer authorizes the request and contracts directly with the independent mechanic for the underlying work. The platform supplies the matching and booking service, coordinates any platform support and processes the booking payment on the mechanic's behalf. The mechanic earns payment for the repair and owes a platform commission for the completed paid booking. This PCR covers a narrower route within CPC 3.0 subclass 85850, which covers compensated intermediation for repair and maintenance of computers, personal and household goods, and motor vehicles and motorcycles, across digital and non-digital channels. [Sources: `unsd-cpc3-intermediation` `clickmechanic-terms` `clickmechanic-commission`]

A customer review dated 2 November 2026 on ClickMechanic's Milclaire Automotive profile describes one Volkswagen Golf booking and reports that the named mechanic arrived and completed front and rear brake disc and pad replacement. ClickMechanic describes its published reviews as restricted to paying customers. The two entries are reproductions of the same testimony. This is evidence of a completed marketplace repair from a service recipient. It does not establish private use, the booking identifier, signed or accepted terms for the individual booking, separate commission settlement, refund history or physical resource amounts. The public terms and mechanic FAQ describe the commercial route. Published interviews with participating mechanics Joe Gray and Brad Reynolds also document completed bookings on this platform. Those earlier cohorts do not resolve the individual work, payment or commission for this case. Establish eligibility from the actual records before counting this or any other booking. [Sources: `clickmechanic-milclaire` `clickmechanic-reviews` `clickmechanic-terms` `clickmechanic-commission` `pmm-clickmechanic-mechanics`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-repair-and-maintenance-of-computers-personal-and-household-g-6328cb34 |
| classification_refs | CPC 3.0 85850, narrower |
| covered_products | Commission-paid online intermediation of one completed mobile brake disc and pad replacement booking for a UK private passenger car, for one or both axles |
| excluded_products | Repair sold by a principal, direct mechanic bookings, shop or vehicle recovery routes, stand-alone diagnostics and vehicle inspections including MOT, parts sales, other repair categories, fleet and commercial vehicles, motorcycles, and other goods |
| representative_product | One UK consumer booking arranged online with a separate mobile mechanic to replace passenger-car brake discs and pads at the customer's location |
| production_route | Accept the authorized request, match to an independent mechanic, confirm and coordinate the booking, verify completion, reconcile the paid repair and platform commission |
| market_state | Delivered online intermediation with one independent fulfillment, a corresponding payment and a reconciled platform commission |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the online intermediation for a UK private passenger-car mobile brake disc and pad replacement |
| How much | One qualifying booking for one car with one independently contracted mobile repair business, including eligible work on both axles when booked together |
| How well | Link a consumer-authorized request, disclosed independent provider, accepted repair scope, completion evidence, final payment and earned platform commission by the same booking key. Resolve known reversals before counting. The criteria establish intermediation delivery and commercial closure. |
| How long or cycle | From the case-linked quote and authorized request through matching, fulfillment confirmation and financial reconciliation, including evidenced platform support and adjustments through the declared closeout date |
| reference_flow_link | `completed_booking` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed online intermediation service for a mobile passenger-car brake repair booking |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous links for booking/requester/provider, UK market and private passenger-car use, mobile delivery at the customer location, work category and axle scope, authorization/acceptance/completion records and dates, commissioned role and payment linkage and fee reconciliation status, cancellations/adjustments/support cutoff date, inventory geography and period and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `booking_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible booking with cp_booking after checking the actual match, completion and commission reconciliation. Axles, repair line items, appointments, payments and provider payouts do not independently enter the output count. |
| `metered_electricity` | grid_electricity | Energy | kWh | Retain metered active energy and convert recorded watt-hours by dividing by 1,000. Exclude peak power and fixture power ratings from this conversion. Reconcile endpoint and site meters before allocation. |
| `linked_service_unit` | hosted_application, hosted_database, sms_delivery, email_delivery, voice_connection, payment_processing | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Declare one supplier inventory item as the dataset's specified service interval or measured usage bundle. Convert compatible activity to the declared item share using the actual unit definition. Preserve supplier runtime, storage, message, call duration or transaction inputs in their recorded units. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Case-linked quote or authorized consumer request for a UK private passenger-car mobile disc and pad replacement with independent repair contracting and success-based platform commission terms |
| starting_condition_role | foreground_start |
| product_classification_scope | Online matching, coordination, support and closeout of a commissioned and independently fulfilled UK mobile passenger-car brake disc and pad booking |
| recursive_input_rule | Treat pre-existing provider listings and repair reference data as starting information. Attribute current listing maintenance, hosting and information use to the booking where material and match each outsourced service boundary to avoid charging for an earlier booking or overlapping provider inventory. |
| upstream_dataset_requirement | Match actual technology, period and geography for platform electricity, endpoint production and applicable purchased hosting, communications and payment processing. Use supplier scopes and recorded service units to separately attribute material network, data-centre or equipment use only where the chosen provider inventory leaves it outside. |
| disclosure | Record case or closed cohort, commercial roles, covered phases, asset and supplier regions, boundary of each purchased service, included resource drivers, shared and failed activity, support cutoff and unresolved gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_match_and_support` | Include recorded quote processing, permitted matching, notifications, status and appointment administration, integral platform-linked communications and support, and material supplier work performed for that booking. Tag each participating role. Include case-linked repeat messages, failed offers, rescheduling and reassignments. For shared listing or intake resources, retain all work using the resource in the allocation pool. | `clickmechanic-terms` `clickmechanic-booking-stages` `heroku-clickmechanic` `talkdesk-clickmechanic` `ghgp-product-standard` |
| `boundary_repair_exclusion` | Keep vehicle repair under subclass 87141, along with the independent mechanic's parts, tools, repair energy, service travel, transport and repair waste, outside the intermediation inventory. Exclude customer travel for the repair, ordinary vehicle use, condition after repair, warranty repair and avoided trips or replacements. A contract where the intermediary itself owes the repair as principal falls outside this route. Treat the mechanic's work evidence solely as a completion check for the booking. | `unsd-cpc3-intermediation` `clickmechanic-terms` |
| `boundary_commercial_close` | Follow the booking to independent completion and match the corresponding repair payment, payout or documented reconciliation and the final earned commission. Include actual platform work to settle the booking and any recorded adjustments or mediation through a declared cutoff. Declare later reversals and update affected inventories and counts. Keep on-hold or disputed cases pending when completion or fee cannot be reconciled. Closed unfulfilled, canceled, charge-only or fully reversed commission cases have zero eligible output. A settled partial credit with a remaining earned commission does not add an output. Do not assume warranty expiry or a successful repair outcome from payment. | `clickmechanic-terms` `clickmechanic-booking-stages` `clickmechanic-commission` `clickmechanic-booking-policies` |
| `boundary_failed_work` | Attribute repeat or failed attempts linked to the selected successful case once. In a representative closed cohort, include comparable closed failed cases in the numerator with zero eligible outputs. Pending or unrelated cases remain outside that cohort while their use is retained in any shared pool denominator. | `clickmechanic-booking-policies` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground process with phase tags for quote and matching, coordination and support, and booking and fee reconciliation. The selected product output is the intermediation. Purchased cloud, communications and payment operations represent the resources used by these services through a matched supplier inventory. Quotes, call logs and payment events are evidence or workload drivers. Record the commission, refunds, taxes and mechanic payout in the commercial ledger. Add a separate atomic row for each other material exchange actually found, such as office paper, a distinct network-access service, water or discarded devices. Establish the physical source, supplier coverage and actual amount or report the gap. Direct elementary flows require evidence of the actual release and receiving compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| booking_intermediation | Match, coordinate and reconcile a commissioned brake repair booking | required | Authorized UK private passenger-car request, independent mobile fulfillment and closed commissioned booking | foreground_production | per reference flow |

### Process: Match, coordinate and reconcile a commissioned brake repair booking (`booking_intermediation`)

#### Inputs

##### Product flows

###### Metered workplace electricity (`grid_electricity`)

Separate work-interval endpoint readings from site-meter coverage. Attribute only booking-related platform and integral participation loads.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered and attributed electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_share`)

Use the documented production inventory of a laptop actually used for in-scope work when material. Keep operation in the electricity input.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed laptop production item fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Mobile handset production share (`handset_share`)

Use the documented handset production inventory only for evidenced booking and support use. Separate mechanical-work use and supplier-covered devices.

- Selected flow: Mobile telephone handset
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed handset production item fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `talkdesk-clickmechanic` `ghgp-product-standard`

###### Marketplace application hosting (`hosted_application`)

Link evidenced application execution for quotes, matching, booking and receipt workflows. Record runtime and load, including production queues and an allocated share of idle capacity where covered.

- Selected flow: Hosted application execution service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed hosting inventory item fraction per reference flow from cp_digital.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Source ids: `heroku-clickmechanic` `ghgp-product-standard`

###### Managed database hosting (`hosted_database`)

Include distinct database hosting when the application service inventory excludes it. Reconcile runtime, storage, backups and replicas to each actual database supplier inventory.

- Selected flow: Managed database hosting service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed managed database inventory item fraction per reference flow from cp_digital.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Source ids: `heroku-clickmechanic` `ghgp-product-standard`

###### Booking SMS delivery (`sms_delivery`)

Include separately covered SMS delivery where the actual platform uses it. Reconcile event retries with the supplier records and contract boundary.

- Selected flow: SMS message delivery service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed SMS service inventory item fraction per reference flow from cp_communications.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_communications`
- Source ids: `heroku-clickmechanic` `ghgp-product-standard`

###### Booking email delivery (`email_delivery`)

Include separately covered email delivery for messages such as booking confirmation and receipt. Exclude components already covered in hosting or communication inventories.

- Selected flow: Transactional email delivery service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed email service inventory item fraction per reference flow from cp_communications.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_communications`
- Source ids: `clickmechanic-booking-stages` `heroku-clickmechanic` `ghgp-product-standard`

###### Booking support telephone connection (`voice_connection`)

Use actual booking coordination or support call duration for the distinct voice service. Exclude the mechanic's separate repair-side communication and avoid re-counting other supplier coverage.

- Selected flow: Voice calling service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed voice service inventory item fraction per reference flow from cp_communications.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_communications`
- Source ids: `clickmechanic-booking-stages` `talkdesk-clickmechanic` `ghgp-product-standard`

###### Booking payment processing (`payment_processing`)

Link the measured supplier workload for authorization, processing and settlement and any attributable reversals. Separate platform orchestration, processor operations and the amounts transferred.

- Selected flow: Electronic payment processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed processor inventory item fraction per reference flow from cp_payment.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_payment`
- Source ids: `clickmechanic-terms` `clickmechanic-commission` `ghgp-product-standard`


#### Outputs

##### Product flows

###### Completed and reconciled booking intermediation (`completed_booking`)

Count one output after cp_booking links the independent repair completion, customer payment and commission reconciliation to the same authorized booking.

- Selected flow: Completed online intermediation service for a mobile passenger-car brake repair booking
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_booking`
- Source ids: `unsd-cpc3-intermediation` `clickmechanic-terms` `clickmechanic-commission` `clickmechanic-milclaire`
- Range: Exact eligible reference count
  - Range role: `allowed_range`
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: `reference_flow`
  - Evidence kind: `method_formula`
  - Sources: `clickmechanic-terms` `clickmechanic-commission`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_direct_first` | Subdivide by booking phase, supplier and metering interval and assign directly recorded exchanges first. Attribute both successful and unsuccessful work linked to the same booking. Keep repair fulfillment, payment amounts and independent outputs such as separately sold advertising outside the booking numerator, subject to resource allocation where inventories are shared. | `unsd-cpc3-intermediation` `ghgp-product-standard` |
| `allocate_shared_use` | Allocate a residual pool using a measured or evidenced causal driver and a positive pool total matched by unit, period, region and boundary. Use metered work or active workstation time for an electricity pool only if it represents measured demand, lifecycle use for device production, and traceable provider workload such as metered compute, supported storage usage or channel-specific events and duration for digital services. Include all users of the pool, including other services, open work and failures. Reconcile shares and separately report unassigned amounts and any material sensitivity to driver choices. | `heroku-clickmechanic` `talkdesk-clickmechanic` `ghgp-product-standard` |
| `allocate_no_double_count` | Use electricity, equipment, facilities and networks only once per boundary, including where a provider inventory already includes underlying resources. Count one eligible reference output for the matched composite booking, even if there are multiple work lines, notifications or settlements. Commissions, repair prices, repair parts costs, provider proceeds and refunds cannot proxy for physical resource use. | `clickmechanic-terms` `clickmechanic-commission` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_booking | booking_intermediation | completed_booking | Booking, acceptance, completion and fee records | pseudonymous booking and participant keys, private passenger-car and work scope, location class, applicable terms, dates and accepted provider, linked revisions, receipt, payment, payout or reconciliation, commission and reversal status | Join booking history, independent provider completion with corroborating receipt or consumer acknowledgement, and processor and platform reconciliation on secure pseudonymous links. Retain the settlement and support cutoff. | Item(s) | each booking and material event | initial case quote through declared closeout | UK consumer booking and corresponding platform and provider records | per reference flow | joined terms and activity evidence, independently supplied repair completion and matching final commission |
| cp_electricity | booking_intermediation | grid_electricity | Endpoint and site energy records | metered kWh or Wh, site, period, device loads, related capacity, booking activity and pool driver totals, meter overlap | Record actual readings, reconcile meter nesting, then assign dedicated load and a supported share of residual load. | kWh | each actual supply and work interval | booking workflow and covered closeout | actual office or endpoint locations | per reference flow | meter and dates, geography, reconciliation and driver provenance |
| cp_assets | booking_intermediation | laptop_share, handset_share | Equipment and use records | actual device, production inventory scope, service life evidence, usage time and booking-related use, total matched device use, supplier coverage | Match the actual equipment to a defined upstream product inventory and use recorded utilization to attribute a share of production. | Item(s) | each material device and use interval | observed booking activities and asset lifespan or reconciled period | platform and integral endpoint equipment | per reference flow | asset basis, device use, lifetime assumption evidence and coverage check |
| cp_digital | booking_intermediation | hosted_application, hosted_database | Hosting workload and inventory boundary | supplier, work phase, resource type, tenancy, period, region, runtime, storage, measured load, total compatible workload and selected service unit | Tie activity logs to matched supplier operations, allocate shared workload, and reconcile overlap among application, database and network inventories. | Item(s) | each service and supplier activity interval | all documented platform phases | observed actual hosting regions and contracted scope | per reference flow | supplier service unit and process coverage, resource logs and workload totals |
| cp_communications | booking_intermediation | sms_delivery, email_delivery, voice_connection | Messaging and telephony usage and provider records | linked event, purpose, channel, reported delivery or retry, duration as applicable, supplier and scope, interval and region, workload and total | Match notifications or calls to the booking and reconcile distinct supplier inventories by channel. Keep a separate unit definition for each supplier service. | Item(s) | each event and supplier reporting interval | intake, support and closeout | actual involved service providers and endpoints | per reference flow | platform event logs and supplier scope and activity reconciliation |
| cp_payment | booking_intermediation | payment_processing | Processing activity and provider inventory records | pseudonymous event, booking link, role, authorization, capture, settlement, adjustment, retries as applicable, measured workload, total activity, period, region and unit | Match each in-scope processing event and provider resource scope. Reconcile duplicate event receipts, coverage and amounts separately. | Item(s) | each event and supplier interval | authorization to documented reconciliation and adjustment cutoff | actual payment processors and booking platform integration | per reference flow | audited platform and provider logs, supplier unit and coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed_bookings` | completed_booking | Count the distinct qualifying booking keys meeting all completion, payment and commission checks. Multiple charges and partial adjustments preserve at most one eligible result. A closed failed or fully reversed case contributes zero. | cp_booking | Eligible booking count in Item(s) | `clickmechanic-terms` `clickmechanic-commission` |
| `attribute_electricity` | grid_electricity | Sum disjoint directly measured amounts and allocate each residual interval's metered quantity by the booking's verified driver share of the same interval. Divide Wh by 1,000 to report kWh. | cp_electricity | Attributed electricity per reference flow (kWh) | `ghgp-product-standard` |
| `attribute_assets_and_suppliers` | laptop_share, handset_share, hosted_application, hosted_database, sms_delivery, email_delivery, voice_connection, payment_processing | Multiply each defined equipment production or supplier inventory quantity by the booking's compatible measured activity divided by the matching positive total. A dedicated, fully attributable item needs no sharing. Reconcile overlapping coverage before summing. | cp_assets, cp_digital, cp_communications, cp_payment | Attributed equipment production or supplier inventory per reference flow (Item(s)) | `ghgp-product-standard` |
| `normalize_booking_inventory` | all inventory rows | For a single case, use the attributed exchanges for its one eligible output. For a representative closed cohort, sum each attributed exchange across comparable closed bookings, including failed cases with zero output, then divide by the positive count of qualifying bookings. Reconcile prior phases and closeout once. | cp_booking, attributed exchange quantities | Exchange amount per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delivered_service` | completed_booking | Verify distinct contractual roles and one authorized, completed and reconciled booking. A public case, customer rating, email reminder, authorization hold or provider aggregate cannot establish all eligibility facts. | Actual terms, cp_booking record chain and signed-off reconciliation |
| `quality_physical_coverage` | all inventory rows | Disclose period, geography, metering, supplier coverage, background matches, allocation and one-time counting across technology layers. Distinguish evidenced absence from missing data and keep material missing quantities, native identities and empirical ranges open. Do not treat the allowed reference count as an empirical resource range. | Meters, asset and workload records, supplier boundary statements and attribution ledger |
| `quality_private_records` | all inventory rows | Publish pseudonymous evidence references and aggregated activity only. Keep contact, exact repair address, vehicle registration and payment details with authorized custodians. | Controlled source register and reproducible reference links |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_route_and_roles` | Require UK authorized private passenger-car mobile disc and pad replacement matched through an online intermediary with a separate contract with the independent mechanic. Reject out-of-scope vehicle, work, fulfillment or principal arrangements. | `unsd-cpc3-intermediation` `clickmechanic-terms` `clickmechanic-milclaire` |
| `validate_count_and_settlement` | Require exactly 1 Item(s) linked to completed_booking for each eligible reference flow after matching authorized booking, independent completion, payment and earned commission. Distinguish rescheduling, failed matches, revisions, canceled or duplicate bookings, partial credits and full reversals. A booking under unresolved dispute or incomplete reconciliation cannot count. | `clickmechanic-terms` `clickmechanic-commission` `clickmechanic-booking-policies` |
| `validate_normalization` | Check each separate exchange's measurement unit, evidence, process phase and supplier coverage. Reject duplicate supply, non-positive or unmatched denominators, currency-based quantities and unsupported zeros. Require evidence or transparent incompleteness for each material uncertainty and confirm that repair and vehicle impacts have stayed outside the intermediation inventory. | `clickmechanic-terms` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory for the intermediation of an independently fulfilled mobile passenger-car brake repair booking |
| downstream_use | Model an acquired marketplace service as a distinct input or activity within a matching UK passenger-car mobile brake repair scenario |
| allowed_use | One reconciled eligible booking or a representative closed cohort normalized per verified eligible booking |
| excluded_use | Brake repair or parts inventories, safety or quality assessment, fleet or other goods, avoided-repair claims, or estimated footprints derived from commission or repair price |
| required_metadata | Booking qualifiers, case or cohort basis, dates and cutoff, role and completion evidence, fee reconciliation, activity locations and periods, supplier and allocation boundaries |
| required_quality_disclosure | Include missing or estimated quantities, supplier or native exchange gaps, failed case treatment, coverage and uncertainty, and scope of post-completion support |
| update_trigger | Revise when repair scope, provider role, marketplace matching, commission or closeout terms, geography, supplier technology or allocation basis materially changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-intermediation | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 457, subclass 85850. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=457 and PDF p. 467, subclass 87141. | Compensated matching of distinct clients and providers, channels, remuneration and distinction from the motor vehicle repair activity. |
| clickmechanic-terms | standard | ClickMechanic, Auto Service Terms and Conditions, updated 3 December 2025, sections 1, 3–6 and 19. https://www.clickmechanic.com/terms | Separate platform and mechanic contracts, authorization, fulfillment, payment collection, warranty and platform complaints. General contractual terms only. |
| clickmechanic-booking-stages | handbook | ClickMechanic Support Centre, article 49, booking placed, mechanic assigned and booking complete. https://www.clickmechanic.com/help/articles/49/what-happens-after-a-booking-has-been-confirmed | Marketplace actions and completion receipt, distinct from the mechanic's part sourcing and fulfillment. No per-booking workload or timing default. |
| clickmechanic-commission | handbook | ClickMechanic Support Centre for mechanics, article 117, pay-as-you-go commission paragraph. https://www.clickmechanic.com/help/articles/117/does-it-cost-anything-to-join-the-network-as-a-mechanic | Eligibility requires acceptance, completion and mechanic payment. Rates may vary. Terms do not establish the individual reconciliation. |
| clickmechanic-booking-policies | standard | ClickMechanic, Auto Service Booking Policies, Additional Work, Rescheduling, Cancellations, Forced Cancellations and Alterations. https://www.clickmechanic.com/terms/booking-policies | Separate paid and failed work, changes and cancellation or rescheduling charges. No general charge amount or timeline used. |
| clickmechanic-milclaire | literature | ClickMechanic, Milclaire Automotive mechanic profile, customer entry dated 2 November 2026 for Volkswagen Golf with front and rear disc and pad lines. https://www.clickmechanic.com/mechanics/8340/milclaire-automotive | First-person evidence of a marketplace booking and independent mechanic fulfillment. The resource, account use and commercial closeout remain unverified. |
| clickmechanic-reviews | literature | ClickMechanic, Customer Reviews introductory paying-customer criterion and matching Milclaire Automotive entry of 2 November 2026, page 69 at observation. https://www.clickmechanic.com/reviews and https://www.clickmechanic.com/reviews?page=69 | Platform's review eligibility statement and republication of the same customer testimony. Review position can change. |
| pmm-clickmechanic-mechanics | literature | Professional Motor Mechanic, The benefits of online car repair booking platforms, 7 July 2021, Joe Gray of Alite Motor Services and Brad Reynolds participant reports. https://pmmonline.co.uk/article/the-benefits-of-online-car-repair-booking-platforms/ | Historical evidence of distinct repair businesses completing actual platform bookings. No case-specific type, payer, reconciliation or physical inventory is inferred. |
| heroku-clickmechanic | literature | Heroku, ClickMechanic customer case, quoting and demand sections and Inside ClickMechanic on Heroku. https://www.heroku.com/customers/clickmechanic/ | Historical observed hosting, database and notification activity and variable workload. No booking-specific hosting, energy or quantity evidence. |
| talkdesk-clickmechanic | literature | Talkdesk, Customer Story ClickMechanic, PDF pp. 2–3, Choosing the right make and model and Shifting into high gear. https://prd-cdn-talkdesk.talkdesk.com/talkdesk_com/2018/09/28152808/customer-story-clickmechanic.pdf#page=2 | Historical observed integral support calls, metrics and support workflow. No current booking-level equipment or load evidence. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/product-standard | Inventory boundaries, data evidence, subdivision and allocation. No booking-specific default amounts or ranges. |
