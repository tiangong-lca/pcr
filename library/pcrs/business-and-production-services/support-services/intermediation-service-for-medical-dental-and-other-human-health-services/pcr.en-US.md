---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-medical-dental-and-other-human-health-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Paid digital intermediation of a confirmed dental appointment

## 1. Scope and Applicability

This PCR covers one appointment for a new user in relation to the matched dental provider, booked through an independent digital marketplace, confirmed by the dental practice and reconciled with a positive retained booking fee paid by the practice. Scope is limited to ordinary, non-urgent dental appointments. The marketplace provides discovery, booking and electronic coordination. The independent practice accepts the booking and provides any subsequent dental service separately. CPC 3.0 subclass 85720 includes paid intermediation across medical, dental and other human health services, including reserving visits. The subclass also covers other channels and payer arrangements. This method covers the specified provider-paid digital dental route. [Source: `unsd-cpc-health-intermediation-2025`]

Absolute Dental's firsthand account published by Zocdoc describes actual Marketplace use for independent dental practices, bookings and first visits reported after the marketplace went live, with growth reported from June 2025. The account identifies paid Sponsored Results as a separate offering used alongside the Marketplace. Signature Dental Partners' separate account also reports actual appointment bookings and separately describes promotion and scheduling products. These participant reports document actual marketplace activity. The Absolute Dental figures are practice-reported and lack independent verification. Neither case publishes a matched booking with the practice's confirmation, payment and credit status, or environmental inventory. [Sources: `zocdoc-absolute-dental-case`, `zocdoc-signature-dental-case`]

Zocdoc's operating guidance distinguishes incoming bookings from practice confirmation, modifications and cancellations. Its public pricing separates paid discovery from free booking routes and describes credits. Its performance definitions distinguish a booking from a visit attended as scheduled. CMS lists Zocdoc in its Modern Scheduling initiative, which identifies appointment discovery, booking and management as distinct digital functions. These sources support the service and evidence model. Apply the terms in effect for the study cohort and reconcile actual entries. The published guidance and CMS listing do not establish a historic case invoice, confirmation status, fee, or fulfilment of a pledge. [Sources: `zocdoc-practice-inbox`, `zocdoc-booking-pricing`, `zocdoc-booking-performance`, `cms-modern-scheduling`]

Free or reputation bookings, self-operated practice scheduling, calendar software alone, advertisements, directory listings, inquiries and mere referrals fall outside this method. Exclude clinical decisions, intake and care, consumer travel and attendance tracking. Do not collect personal identifiers, contact details, age, patient or treatment records, reasons for care, insurance details, precise addresses or appointment times, or fee values for the inventory. Use opaque booking keys independent of personal data and authorized, minimized evidence.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-medical-dental-and-other-human-health-services |
| classification_refs | CPC 3.0 85720, narrower than the full subclass |
| covered_products | Paid digital marketplace matching and booking of an ordinary dental appointment for a user new to the matched independent provider |
| excluded_products | Free bookings, provider-owned scheduling, software-only calendars, standalone advertising or referral, general inquiries, urgent service and dental care |
| representative_product | One qualifying appointment confirmed by the independent practice with electronic booking closure and a paid, retained booking fee |
| production_route | Marketplace discovery and eligible match → practice confirms the appointment and booking status is delivered → reconcile changes and verify retained booking fee |
| market_state | Confirmed, electronically reconciled and financially closed appointment intermediation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | An independent digital marketplace intermediates a non-urgent dental appointment for a user new to the matched provider |
| How much | One electronically closed, practice-confirmed booking with positive retained provider-paid intermediation compensation |
| How well | Use the same opaque booking key to match discovery eligibility, practice confirmation, electronic status handoff, amendment and duplicate status, and a paid positive net booking fee at the cutoff. |
| How long or cycle | Observe the cohort from in-scope marketplace discovery through closure of the booking and linked financial adjustment window. Document a final observation cutoff after both the relevant booking status and fee adjustment windows close. |
| reference_flow_link | `closed_booking` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Confirmed dental marketplace appointment with settled intermediation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Independent marketplace and practice roles; new user relative to the matched provider; eligible ordinary dental service and paid marketplace discovery route; practice-side confirmation and electronic handoff; same opaque booking key and final amendment and duplicate status; settled positive retained fee status and observation cutoff; resource period and aggregate geography; workload and upstream coverage |

Apply the study's documented eligible route and provider relationship. Require a practice-originated acceptance tied to the confirmed appointment state and evidence that the marketplace delivered that state electronically. An automated message recording submission or an indication that the user intends to attend does not establish practice acceptance. Count one after the related charge has been paid and posted with a positive net fee retained and no unresolved dispute or adjustment. A fully cancelled, rejected or fully credited booking does not count, including a fully cancelled booking that remains billable. Count a reschedule once only if the same eligible booking remains linked and the practice confirms its final arrangement. Attendance has no eligibility role. [Sources: `zocdoc-practice-inbox`, `zocdoc-booking-pricing`, `zocdoc-booking-performance`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_closed_booking` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_close to verify one accepted and financially closed booking after deduplication and reconciliation at the stated cutoff. |
| `measure_work_energy` | discovery_power, booking_power, clearing_power | Energy | kWh | Use measured or reconciled electricity from the stated activity, period and actual sites. Allocate disjoint shares of common energy and preserve its numerator. |
| `match_hosting_basis` | booking_hosting | Time | h | Match measured hours of one specified, equivalent compute capacity to a supplier inventory using that same capacity and unit. |
| `measure_notification` | booking_notification | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count actual externally processed booking-status emails and linked corrections on the matched supplier basis. Email count is an input quantity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual marketplace discovery of a bookable ordinary dental slot supplied by an independent practice under a documented provider-paid arrangement |
| starting_condition_role | foreground_start |
| product_classification_scope | Independently supplied digital marketplace discovery, confirmed dental booking and reconciliation of the marketplace fee |
| recursive_input_rule | Follow actual discovery and appointment workloads, electronic confirmation and changes, booked fee clearance and supplier resources. Reconcile whose site or supplier inventory includes each physical resource. |
| upstream_dataset_requirement | Verify generation mix, period and scope of each included electricity and purchased service inventory. Match actual geography at a level that avoids patient or practice-level address disclosure. |
| disclosure | Channel, independence, booking eligibility and closure criteria, unmatched or excluded cases, resource scope and period, allocation and evidence gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_marketplace_work` | Include marketplace work to display genuinely bookable dental slots and match a new user with the independent provider, maintaining actual attributable shared capacity. Separate paid listing impressions, organic reputation routes and software-only calendar services. | unsd-cpc-health-intermediation-2025, zocdoc-absolute-dental-case, zocdoc-booking-pricing |
| `boundary_confirm_and_clear` | Include electronic routing and checking of the clinical provider's administrative booking confirmation, corrections and fees for the matched marketplace service. Include practice-side scheduling work only when specifically performed as part of the intermediated booking and independently quantified within the declared foreground. Exclude general clinic overhead, clinical work, separate intake and unrelated payment work. | zocdoc-practice-inbox, zocdoc-booking-pricing, zocdoc-booking-performance |
| `boundary_supplier_overlap` | Include separately procured resource burdens attributable to discovery, confirmation, notified amendments or fee clearing using actual provider usage and scope. Divide supplier coverage and owned or partner operations before attribution. | ghg-product-standard-2011 |
| `boundary_minimized_evidence` | Use authorized role, channel, outcome and dated-period status evidence. Keep financial settlement flags and redacted resource data, avoiding personal, clinical and contact information, monetary amounts and precise locations. |  |

## 6. Process Inventory Structure

Screen actual staff and IT electricity, facility heating or cooling and standby use, equipment manufacture, network and storage, outsourced booking messages and fee operations, material use and waste. Add a separate atomic exchange for any material resource not covered by the cards, with verified unit, applicable collection and compatible upstream inventory. Confirm booked fee status independently from the resources that support it. Document measured absence, independent excluded activity and unresolved material use separately.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| discover | Match available dental appointments to eligible demand | required | Recorded marketplace route and attributable actual work | foreground_production | per reference flow |
| confirm | Confirm and deliver the electronic appointment status | required | The independent practice's confirmation and the corresponding electronic handoff are linked to the eligible booking | foreground_production | per reference flow |
| clear | Reconcile booking changes and settle the intermediation | required | Final booking and paid retained fee evidence agree through the cutoff | foreground_production | per reference flow |

### Process: Match available dental appointments to eligible demand (`discover`)

#### Inputs

##### Product flows

###### Marketplace discovery alternating-current electricity (`discovery_power`)

Record metered electricity attributable to discovery and slot matching. Separate advertising impressions, free-route work and resource already counted at hosting providers.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured marketplace discovery electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_discovery_power`

### Process: Confirm and deliver the electronic appointment status (`confirm`)

#### Inputs

##### Product flows

###### Appointment confirmation alternating-current electricity (`booking_power`)

Record actual platform or verified partner work on booking confirmation, electronic handoff and corrections. Assign only electricity absent from the supplier service inventory.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured confirmation electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_booking_power`

###### Purchased appointment processing compute hosting (`booking_hosting`)

Use if separately purchased and material. Specify equivalent compute capacity in the collected and supplier records for the hours used. Reconcile power, hardware and shared hosting once.

- Selected flow: Appointment processing compute hosting service
- Flow property / unit: Time / h
- Amount rule: Measured attributable compute capacity hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_booking_hosting`

###### Purchased booking-status email service (`booking_notification`)

Use if materially and separately purchased. Match actual booking-status email processing to a compatible supplier inventory per processed email. Include evidenced confirmation and corrective emails, maintaining separation from unrelated promotions and intake. Screen other transmission channels as separate exchanges when material. Email traffic alone cannot establish practice acceptance.

- Selected flow: Dental booking-status email processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable processed booking-status emails per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_booking_notification`
- Sources: `zocdoc-booking-email`

### Process: Reconcile booking changes and settle the intermediation (`clear`)

#### Inputs

##### Product flows

###### Booking and fee reconciliation alternating-current electricity (`clearing_power`)

Record electricity for actual checks on booking disposition, platform fee clearance and fee corrections. Reconcile any shared administration and supplier coverage.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured reconciliation electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_clearing_power`

#### Outputs

##### Product flows

###### Confirmed dental marketplace appointment with settled intermediation (`closed_booking`)

Count one linked qualifying appointment after matched practice confirmation, electronic status delivery and verified retained fee. Exclude fully cancelled, duplicate and unresolved cases.

- Selected flow: Confirmed dental marketplace appointment with settled intermediation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_close`
- Sources: `zocdoc-absolute-dental-case`, `zocdoc-practice-inbox`, `zocdoc-booking-pricing`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocation_workload` | Subdivide measured marketplace discovery, confirmation and fee work from advertising, free routes and other outputs. Allocate unresolved common resource shares by demonstrated causal use, such as comparable compute hours for the same resource pool or occupied workstation minutes for verified shared administration. Use the same scope and observation period for the driver totals and meter. | ghg-product-standard-2011, zocdoc-absolute-dental-case, zocdoc-booking-pricing |
| `allocation_exceptions` | Retain actual search, duplicate handling, fully cancelled or credited booking work and correction loads causally attributable to producing the eligible cohort. Exclude independently supplied work. Use only accepted bookings in the denominator. Preserve a zero-output cohort and its resource use separately, with no per-item result. | ghg-product-standard-2011, zocdoc-practice-inbox, zocdoc-booking-pricing |
| `allocation_no_double_count` | Reconcile equipment and supplier coverage. Record only disjoint exchange shares including capacity consumed by actual retries where supported. Booking fee, sponsored spend, visits and raw email counts are neither physical loads nor substitutes for the shared-resource driver. | ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_discovery_power` | discover | discovery_power | Meter or bill and aggregate marketplace work record | Energy, period, verified marketplace activity, shared driver and total, route class | Attribute measured power to marketplace matching and remove advertising and free route overlap | kWh | Each measured period | Actual discovery in the matched cohort | Aggregate marketplace operation region | per reference flow | Site energy, usage and channel reconciliation |
| `cp_booking_power` | confirm | booking_power | Meter or bill and confirmation work record | Energy, period, processing and coordination use, overlap and supplier coverage | Match actual booking and electronic handoff loads to operator or attributable partner electricity partitions | kWh | Each measured period | Active booking and verification window | Covered platform or partner resource region | per reference flow | Meter evidence and matched activity and coverage |
| `cp_booking_hosting` | confirm | booking_hosting | Purchased hosting use and service scope record | Duration, capacity class, period, total and attributable workload, included energy and hardware | Match observed hours to the same compute capacity in the actual supplier inventory | h | Each supplier usage period | Actual hosting and linked correction work | Aggregate verified hosting resource region | per reference flow | Supplier scope, measured capacity hours and inventory match |
| `cp_booking_notification` | confirm | booking_notification | Supplier processing and coverage record | Period, confirmation and corrective email counts, actual retry scope, included resources | Count processed booking-status emails and related retries evidenced by the supplier, matching a supplier inventory per processed email | Item(s) | Each supplier usage period | Confirmation and amendment activity | Aggregate supplier resource region | per reference flow | Supplier evidence and count basis per processed email |
| `cp_clearing_power` | clear | clearing_power | Meter or bill and administrative reconciliation log | Energy, period, actual booking clearance and fee adjustment workload, attribution bases | Assign measured facility or workstation electricity to actual clearance and exception work, subtracting earlier assigned shares | kWh | Each measured period | Booking closure and financial reconciliation through cutoff | Resource coverage for platform clearing | per reference flow | Energy records and disjoint clearance scope |
| `cp_close` | clear | closed_booking | Linked marketplace, practice and fee-settlement status evidence | Opaque booking key, independent roles, paid discovery and new-user eligibility, practice confirmed status, electronic handoff, final duplicate and cancellation status, posted paid and positive retention flags, cutoff | Match minimal marketplace and practice records to redacted settlement confirmation under the same booking key. Confirm payment rather than using an invoice alone. Reconcile related changes, credits and disputes. | Item(s) | Once per eligible reconciled booking | From discovery to the cutoff, inclusive of scheduled adjustment window | Marketplace and independent practice functions | per reference flow | Practice-originated confirmation, electronic handoff and redacted paid positive-fee reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_eligible_denominator` | closed_booking | Count each fully supported eligible booking once after cp_close. An unresolved case has no counted output. Use the documented cutoff and preserve the separate counts by exclusion status. | cp_close | Accepted booking count in Item(s) | zocdoc-practice-inbox, zocdoc-booking-pricing |
| `normalize_booking_resources` | discovery_power, booking_power, booking_hosting, booking_notification, clearing_power | For each compatible measured exchange add directly assigned resource use and each disjoint shared amount multiplied by attributable driver over corresponding total driver. Divide by the verified accepted booking count only when positive. Keep each exchange's numerator unit. | cp_discovery_power, cp_booking_power, cp_booking_hosting, cp_booking_notification, cp_clearing_power, cp_close | Attributed kWh, h or Item(s) per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_booking_link` | closed_booking | Verify the matched roles, route and authentic practice confirmation with electronic delivery and retained posted fee. Document final changes, full cancellations and reconciliation completeness. | Matched and redacted booking, provider, handoff and posted settlement records |
| `quality_resource_boundary` | all inventory rows | Reconcile period and measured denominator cohort, upstream coverage, shared resource partition and actual scope of excluded work. Disclose unknown material uses and evidence-limited estimates. | Meter, usage, allocation and supplier scope records |
| `quality_minimized_evidence` | all inventory rows | Retain only permitted opaque links, statuses and aggregate resource information. Restrict access to minimum supporting evidence. Exclude identifiers, patient or treatment details, fee amounts and exact addresses or appointment times from the study dataset. | Data field and disclosure audit |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_practice_acceptance` | Require a valid independent practice, eligible new-user discovery and one provider-originated confirmation linked to electronic handoff. Reject unresolved duplicates, booking requests alone, full cancellations and unconfirmed superseding bookings. | unsd-cpc-health-intermediation-2025, zocdoc-practice-inbox |
| `validate_fee_closure` | Require paid posted positive retained intermediation fee status after the study adjustment window, supported by matched records and terms applicable to the cohort. Flag unresolved credits and missing proof. Sponsored spend or attendance cannot supply that evidence. | zocdoc-booking-pricing, zocdoc-booking-performance |
| `validate_physical_scope` | Confirm selection of attributed physical resource units and one accepted booking denominator, separation from advertisement, clinical work and free routes, and reconciliation of shared resources and supplier overlap. | ghg-product-standard-2011, zocdoc-absolute-dental-case |
| `validate_safe_evidence` | Confirm records are limited to authorized and non-identifying status linkage, aggregate geography and resource evidence. Declare unresolved material exchanges, incomplete receipt or unsupported figures. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground inventory for one confirmed and settled paid digital dental appointment intermediation |
| downstream_use | Environmental modelling of equivalent independent appointment marketplace services |
| allowed_use | Verified paid discovery route with comparable acceptance, reconciliation, resource scope and attribution |
| excluded_use | Clinical care, attendance or care outcomes, health or business advice, advertising, free appointment scheduling and software-only calendars |
| required_metadata | Study role and channel, new-user relation, acceptance and financial cutoff, cohort counts, aggregate resource geography and dates, scope and supplier coverage |
| required_quality_disclosure | Matched evidence gaps, exclusions, actual corrections, allocation drivers, uncertainty and missing physical resource data |
| update_trigger | Changes in confirmed service or charge status, adjustment policy, digital provider roles or metered resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-health-intermediation-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455), p. 455, subclass 85720 | Fee or commission based appointment intermediation independent from health service provision |
| zocdoc-absolute-dental-case | literature | [Zocdoc and Absolute Dental, original case](https://www.zocdoc.com/resources/case-studies/absolute-dental-uses-sponsored-results/), Marketplace discussion, Sponsored Results and first-visit results | Actual dental marketplace booking activity and separately offered advertising, with reported visit outcomes and no transaction-level financial or operating records |
| zocdoc-signature-dental-case | literature | [Zocdoc and Signature Dental Partners, original case](https://www.zocdoc.com/resources/case-studies/how-signature-dental-partners-use-sponsored-results/), Marketplace background and booking discussion | Separate historical dental operator and real booking activity alongside multiple product routes |
| zocdoc-practice-inbox | official_guidance | [Zocdoc, How to use Inbox](https://www.zocdoc.com/provider-help/en/articles/8695490-how-to-use-inbox), Viewing appointments, Confirming appointments and Modifying appointments | Distinguishes received request, practice confirmation, amendment and cancellation |
| zocdoc-booking-pricing | official_guidance | [Zocdoc, Understanding Zocdoc pricing and billing](https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing), paid and free bookings, invoice and cancellation sections | Current separation of paid discovery and free channels, separate advertising, invoice and credits rules without historical fee inference |
| zocdoc-booking-performance | official_guidance | [Zocdoc, Understanding your performance on Zocdoc](https://www.zocdoc.com/provider-help/en/articles/10371041-understanding-your-performance-on-zocdoc), Bookings and Outcomes | Distinguishes recorded bookings and actually attended visits |
| cms-modern-scheduling | official_guidance | [CMS, Additional Use Case: Modern Scheduling](https://www.cms.gov/initiatives/health-technology-ecosystem/overview/early-adopters-all-pledgees/additional-use-case/additional-use-case-modern-scheduling), pledge and Early Adopters | Independently identifies digital scheduling functions and lists Zocdoc as a pledgee |
| zocdoc-booking-email | official_guidance | [Zocdoc, What communications do patients receive from Zocdoc after booking?](https://www.zocdoc.com/provider-help/en/articles/8774519-what-communications-do-patients-receive-from-zocdoc-after-booking), Email with appointment details | Identifies booking email and its separation from intake and attendance messages, with no proof of an outsourced supplier or practice confirmation |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Subdivision and causal attribution of shared resources |
