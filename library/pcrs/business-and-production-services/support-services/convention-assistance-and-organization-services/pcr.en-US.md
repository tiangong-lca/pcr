---
pcr_id: pcr.business-and-production-services.support-services.convention-assistance-and-organization-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Organization of an in-person professional association convention edition

## 1. Scope and Applicability

Apply this PCR to a professional association that takes responsibility for delivering one dated, venue-based convention edition for registered delegates. The principal service is to organize and deliver a professional education and exchange program with controlled delegate access. The association designs and runs the program, administers registration, coordinates the venue and contracted suppliers, and closes the edition with actual program and supplier records. A visitor bureau or venue may support delivery. Delegates receive access to the in-person program under the association’s published or contracted terms.

The January 2017 PCMA Convening Leaders edition in Austin is an observed example. PCMA opened paid registration on 14 October 2016 for the January 8–11 edition and described the planned main program. Its February 2017 report confirms delivery of a three-day core program and reports 4,175 in-person delegates. Visit Austin’s January 9 notice identifies the local host and uses January 9–11 for the meeting. Record the actual separately evidenced dates for planning, ancillary functions, core delivery and closeout. A participating organization, the Bermuda Tourism Authority, independently records the three-day education and networking program in its quarterly sales account. These sources establish an operating service and the commercial offer. Registration savings applied with conditions that included the official housing block. The hosted-buyer account confirms that the edition also served 40 qualifying event organizers through that program. Neither in-person attendance nor offered sponsorship levels establish individual payment or total receipts. The public records do not establish a matched financial and supplier closeout, venue consumption or equipment usage for the edition.

CPC 3.0 subclass 85941 includes convention and congress organization as well as separately supplied assistance and related arrangements. The covered route is narrower. Exclude one-off venue or registration support contracts as reference outputs and exclude trade fair or trade show organization where exhibit-space sales or trade display is the primary service (85942). An incidental showcase within a professional program may be included where it is an inseparable element of delegate access. Separate distinct exhibitor, sponsor, charity, offsite and digital outputs using their actual responsibilities and shared resource records. Independent delegate travel and accommodation are outside this partial service boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.convention-assistance-and-organization-services |
| classification_refs | CPC 3.0 85941 Convention assistance and organization services, narrower scope |
| covered_products | Association-led organization and delivery of one registered, in-person professional convention edition with a documented education and exchange program and a recorded closeout |
| excluded_products | Standalone assistance and venue hire as outputs, independent accommodation and travel, trade fairs and trade shows as the principal output, and separately delivered online programs or independent ancillary outputs |
| representative_product | One completed, multi-day in-person professional association convention with delivered plenaries and scheduled learning sessions, access for registered delegates, and reconciled venue and production obligations |
| production_route | Establish edition remit and source venue → design program and manage registration → set up and deliver the in-person program → strike and reconcile delivery and suppliers |
| market_state | In-person program completed, controlled access and actual delivery evidenced, material changes recorded, and association has signed off the edition and reconciled the included supplier scope |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One professional association’s organization and delivery of the in-person core program of a convention edition for registered delegates |
| How much | 1 completed and closed in-person convention edition |
| How well | Evidence shows actual delivery of the primary professional program, registered delegate access, resolved or disclosed program changes, and edition-level supplier and organizer closeout |
| How long or cycle | From the first attributable edition commissioning or planning activity through venue setup, the live core program, strike and organizer closeout at the declared observation cutoff |
| reference_flow_link | completed_edition |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered and closed in-person professional association convention edition organization service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Association entity and program responsibility; Stable edition key with name plus venue and dates; Edition-specific scope and registration terms; Evidence of core program delivery and registered access; Actual in-person scale plus occupied venue area and hours; Principal supplier and host roles; Disclosed cancellations plus ancillary and online arrangements; Dates of commissioning and strike plus sign-off and cutoff; Actual resource coverage plus allocation drivers and open gaps |

One item represents one closed edition of the in-person program. The native reference unit is Item(s), with factor 1. On-site delegates, access days, room-hours, streams and currency each describe the service or its delivery and cannot replace the reference count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_edition | completed_edition | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Reconcile the original edition key with cp_edition and count each delivered and closed in-person edition once. Use the same N for all reference-normalized rows. Canceled editions, online outputs, repeated scans and multi-day sessions cannot increase N. |
| preserve_basis | All inventory rows | Recorded exchange property | Recorded exchange unit | Keep electricity, room service, device rental, catering, waste and other resource quantities in their observed units. Document conversions and preserve exact duration and area definitions. Keep physical quantities and cash separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The association commissions or begins identifiable planning for one in-person convention edition. |
| starting_condition_role | Start of the attributable foreground service. Procurement and program work can begin before registration opens. |
| product_classification_scope | Delivery of one completed professional association convention edition within the broader assistance and organization activities of CPC 3.0 85941. |
| recursive_input_rule | Include material outsourced functions assigned to the edition only once. Identify actual task, provider and whether its lifecycle inputs are separately measured or carried by the supplier model. |
| upstream_dataset_requirement | Match nonoverlapping upstream inputs by actual geography, period, technology, service function and quantity unit. Use supplier coverage evidence before adding direct exchanges. |
| disclosure | Document program delivery and closeout, venue-room and vendor scopes, force-majeure changes, allocated in-kind resources, separately delivered outputs, excluded travel and lodging, and material gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| core_program | Association and delegate service | Require edition-specific delivered professional sessions and actual in-person access. Include planning, sourcing, registration, speaker coordination, setup, program delivery, strike and closeout. Include program venues and approved ancillary inputs only when they serve the defined core delivery. Keep separately contracted fundraising, hospitality and trade show output separate. | unsd-cpc-85941, pcma-registration-2016, pcma-held-2017, visit-austin-host-2017, bermuda-participation-2017 |
| host_and_suppliers | Organizer, host, venue and suppliers | Match the contracting or in-kind supplier, physical task, time and location to the edition. Make the venue, production crew and association boundaries explicit. Source verified separable inputs, including materials, electricity, heat, cooling, refrigerant losses, water, cleaning, production equipment, freight and waste where material. Retain one card for each actual exchange. Use an evidenced supplier inventory or covered direct exchanges with any nonoverlapping residual services. | austin-partner-program-2017, visit-austin-host-2017, nzce-measurement-2023, ghg-product-standard |
| hybrid_split | In-person and online outputs | A separately programmed stream or rebroadcast is a distinct output even if the organizer is the same. Exclude its solely attributable production, hosting, content distribution and remote viewing. Where onsite rooms, cameras or staff served both, trace their actual use and allocate only the in-person share. A stream belongs to the core boundary only to the extent that recorded production directly serves the covered in-person delivery, such as venue overflow or accessibility support for registered on-site delegates. | pcma-live-2017, ghg-product-standard |
| financial_boundary | Access and arrangements | Register receipts, discounts, refunds, sponsor funds and in-kind items with separate roles. Reconcile contracts and actual financial or in-kind settlement during closeout. Report supporting physical activity, even when an included resource is provided at no charge. Never substitute a fee, economic impact estimate or sponsorship offer for physical inventory. Include the association’s attributable booking or venue liaison work. Exclude delegate-arranged travel and lodging and identify separately supplied packages or side events. | unsd-cpc-85941, pcma-registration-2016, pcma-hosted-buyers-2017, austin-partner-program-2017, ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| organize_edition | Organization and delivery of one in-person edition | required | The organizer supplies a dated professional program and evidences access and closeout | Edition planning, supplier and attendee coordination, setup, program delivery, strike and reconciliation | 1 item |

The map represents one closed organization process with one eligible output. Log planning, access, venue services, delivery and strike by stage and site under the collection protocols. Where material security, interpretation, exhibit installations, single-use paper badges, contracted freight or direct emissions occur within the process and are uncovered by supplier models, add the actual products, wastes or elementary emissions one exchange at a time with quantities and evidence. The conditional inventory cards do not establish those activities occurred.

### Process: Organization and delivery of one in-person edition (`organize_edition`)

#### Inputs

##### Product flows

###### Association office power (`office_electricity`)

Use metered electricity for attributable planning, registration and closeout work. Allocate shared office loads from actual hours or verified equipment use in the metering period.

- Selected flow: Grid electricity for the association’s edition work
- Flow property / unit: Energy / kWh
- Amount rule: Attributable office electricity in kWh divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: ghg-product-standard

###### Hosted registration compute (`registration_hosting`)

Include externally hosted compute for the in-person registrations when the supplier identifies service workload and separates it from linked digital registration or unrelated work.

- Selected flow: External registration application compute service
- Flow property / unit: Compute instance time / instance-hour
- Amount rule: Attributable hosted compute in instance-hours divided by N for the documented instance and geography.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_registration`
- Sources: pcma-registration-2016, nzce-measurement-2023

###### Contracted meeting space (`meeting_room_service`)

Use the actual room occupancy interval allocated to the core program where an applicable supplier inventory provides a room-hour basis. If the venue is disaggregated, this row can represent a verified residual room service only. Treat each materially distinct room/service specification separately.

- Selected flow: Provision of an in-person convention meeting room
- Flow property / unit: Room occupation time / room-hour
- Amount rule: Attributable meeting-room occupation hours divided by N for the matched room and supplier inventory.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rooms`
- Sources: visit-austin-host-2017, nzce-measurement-2023

###### Disaggregated venue power (`venue_electricity`)

Use this row where actual dedicated or allocated metering is consistent with the included convention area and time, and the same electricity is outside the venue and production supplier inventories.

- Selected flow: Grid electricity supplied at the convention site
- Flow property / unit: Energy / kWh
- Amount rule: Attributable venue electricity in kWh divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue_power`
- Sources: nzce-measurement-2023, ghg-product-standard

###### Rented session projector (`projector_rental`)

Record contracted presentation-projector use for the in-person sessions, if used. Reconcile equipment and period against producer and venue invoices before including a separate rental. Keep streaming-specific kit and its allocated share distinct.

- Selected flow: Digital presentation projector rental service
- Flow property / unit: Equipment time / projector-hour
- Amount rule: Attributable projector-hours divided by N for the matched model or category.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_projectors`
- Sources: pcma-registration-2016, pcma-live-2017, nzce-measurement-2023

###### Contracted lunch provision (`catered_lunch`)

Include a lunch delivered as part of the covered program only when the organizer or its appointed supplier is responsible and actual meal and coverage records are available. Distinguish menu-specific service models and separate included venue and catering loads.

- Selected flow: Prepared convention lunch meal service
- Flow property / unit: Number of meals / meal
- Amount rule: Actual attributable prepared lunch meals divided by N by matched menu and service model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lunch`
- Sources: nzce-measurement-2023, ghg-product-standard

#### Outputs

##### Product flows

###### Delivered service (`completed_edition`)

This reference product crosses the organizer boundary when the defined program has been delivered, access is evidenced and the covered edition is closed.

- Selected flow: Delivered and closed in-person professional association convention edition organization service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_edition`
- Sources: unsd-cpc-85941, pcma-held-2017, visit-austin-host-2017
- Range: Defined reference output of one delivered and closed edition
  - Range role: Allowed range (`allowed_range`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: ghg-product-standard

##### Waste flows

###### Residual convention waste (`residual_waste`)

Record separately measured mixed residual waste sent to the documented treatment route. Collect clean segregated recyclables and food waste as separate exchanges where material. Keep treatment already included by a supplier out of the disaggregated inventory.

- Selected flow: Mixed non-recyclable convention residual waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / mass unit group `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Net attributable kilograms of residual waste divided by N, by treatment route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: nzce-measurement-2023, ghg-product-standard

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_first | Core program and other outputs | Subdivide by supplier task, room, metered zone, equipment and operational interval. Assign exclusive loads directly to their served output. Retain the separate result for online programs, standalone trade shows, sponsor activations and side events. For an included edition canceled or reworked activity counts only to the extent it served that edition. A fully canceled separate edition produces no reference unit. Attribute shared preparation among those uses only with records. | pcma-held-2017, pcma-live-2017, ghg-product-standard |
| shared_drivers | Common upstream and on-site service loads | Apply Q_core = Q_direct + Q_shared × d_core / d_all for a defined exchange and comparable pool. d_all includes all benefiting uses plus idle capacity whenever the physical driver represents idle as a separate use. Use measured kWh where possible, comparable occupied area × time for comparable venue zones, or device-hours and logged staff time for the specific equipment or organization task. Keep unexplained and idle loads visible and reconcile the sums. If an evidenced driver remains unavailable, document the unresolved material share and test justified alternatives before releasing any quantitative result. Event revenue, attendance and venue-hour savings do not replace a verified causal driver. | nzce-measurement-2023, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office | organize_edition | Association office power | Office meter and work record | Meter ID, utility supply, billing period, metered kWh, venue excluded, eligible work time and total comparable work time | Reconcile meter interval and work logs. Assign direct loads first and allocate the remaining office pool with a supported driver. | kWh | Per billing or meter interval | First edition work through the observation cutoff | Association work sites | per reference flow | Match billing or calibrated meter records with time logs and retained driver totals |
| cp_registration | organize_edition | Hosted registration compute | Supplier usage export | Project and edition tags, work unit, instances, region, metered hours, access channel and covered services | Join workload tags to the in-person channel. Subdivide supplier exports before assigning shared usage. Document any separately modelled storage or transfer. | instance-hour | Per workload or supplier reporting interval | Registration opening through reconciled closeout | Supplier execution region | per reference flow | Retain traceable provider export and document the matching compute technology and cloud boundary |
| cp_rooms | organize_edition | Contracted meeting space | Venue contract and room completion record | Venue and room IDs, usable area, occupation start and end, setup and strike windows, covered utilities and support, competing uses | Join room schedule to access, setup and release records. Include only actual held occupation, by room and mutually exclusive time intervals. | room-hour | Each occupied room and interval | Setup through venue release | Each included venue and room | per reference flow | Approved room schedule, signed release or use confirmation, facility inventory and overlap register |
| cp_venue_power | organize_edition | Disaggregated venue power | Venue metering and occupancy records | Supply and meter IDs, territorial grid, dates, interval kWh, zones, room areas and schedules of all material users | Use dedicated readings where possible. Subtract dedicated loads before allocating any common residual pool using a verified physical driver. Do not add this row for electricity already included. | kWh | Per meter interval and zone | From setup to venue release | Included venue meters and zones | per reference flow | Venue energy export, room schedules, calibration details and reconciliation to the supplier coverage register |
| cp_projectors | organize_edition | Rented session projector | Rental checkout and session-use records | Equipment category and asset ID, supplier, installed venue, use windows, idle and shared use, covered electricity and asset lifecycle | Join checked-out assets to actual program and operation. Attribute dedicated time directly and allocate documented shared hours. Make any rental-idle treatment explicit. | projector-hour | Per asset and event shift | Delivery and installation through return | On-site core rooms and equipment depots where relevant | per reference flow | Use logs, contract inventory and return record, reconciled to venue and producer coverage |
| cp_lunch | organize_edition | Contracted lunch provision | Caterer fulfillment and waste records | Service time and site, menu, actual prepared meals, unserved quantities, customer responsibilities and upstream coverage | Reconcile prepared quantities with service completion. Keep leftovers and their treatment visible without charging meal production twice. | meal | Per catered lunch service | Meal production and delivery through recorded cleanup | Caterer site and included core program venue | per reference flow | Supplier fulfillment statement, menu and production records, and evidence of overlap or separation |
| cp_waste | organize_edition | Residual convention waste | Waste manifests and bin or vehicle weighing logs | Stream and zone, container tare, gross and net mass, collection times, actual treatment and provider coverage | Reconcile pickup net masses to the venue and dates. Split shared collections using representative weights by collection zone. Track changing destinations as separate routes. | kg | Per collection | From setup through final waste handover | Included core program zones and the receiving route | per reference flow | Weighing slips, signed handover, route records and allocation reconciliation |
| cp_edition | organize_edition | Delivered service | Edition delivery and organizer sign-off record | Edition key, responsibilities, original and final calendar, onsite scope, registration and access, changes, supplier reconciliations and cutoff | Join association mandate, delivered schedule, controlled access evidence and supplier closeout by stable edition key. Check program changes, contracts, corrections and remaining issues. | item | Once per edition with subsequent disclosed corrections | From commissioning or identifiable planning to closeout | Association and covered program venues | per reference flow | Dated sign-off, delivered program, redacted access totals and reconciled supplier delivery records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| core_count | completed_edition | N = count of distinct edition keys with eligible core delivery, access and sign-off in cp_edition. N = 1 for a single eligible edition. | cp_edition | Positive count of eligible reference outputs | unsd-cpc-85941, pcma-held-2017 |
| allocate_inventory | All nonreference inventory rows | For each matched exchange, sum its direct quantities and causally allocated shared quantities Q_core in that exchange’s recorded unit. Reconcile exclusive and allocated shares against the original pool and remove overlaps. | Applicable resource protocol; site and period; direct and shared quantities; included and total driver; supplier coverage | Attributable exchange quantity by site and period | nzce-measurement-2023, ghg-product-standard |
| normalize_edition | All nonreference inventory rows | Quantity per reference flow = sum of each exchange’s attributable Q_core across the eligible cohort divided by N. Keep each exchange in its matched physical or service unit. Never divide by delegates, delegate-days or room-hours. | allocate_inventory; cp_edition; N | Exchange amount per one completed and closed in-person edition | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | Edition eligibility | Retain one joined, de-identified evidence chain for the association’s responsibilities, controlled access, delivered program, exceptions and closeout. | Dated contract or association mandate, delivery log, access reconciliation and edition sign-off |
| dq_supplier | Supplied activities | Reconcile all material supplier and in-kind tasks to actual program windows and coverage. Distinguish verified absence from missing measurements. Use foreground quantities in consistent units and independently matched supplier data. | Supplier activity and coverage matrix, dated confirmations, actual meter and activity logs and background-match record |
| dq_sharing | Shared loads and exclusions | Explain included versus separate services, drivers, idle shares, any uncertainty and differences among planning, ancillary activity and delivered program dates. Disclose excluded attendee travel and lodging and the partial inventory boundary. | Reconciled physical driver totals, coverage and overlap matrix, sensitivity results and boundary disclosure |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_edition | Reference flow and eligibility | Verify one stable edition key, responsible association, venue and actual dated professional program, registered access and signed organizer and supplier closeout. Compare documented changes and major exclusions with the declared boundary. An announcement or contract alone cannot establish delivery. | unsd-cpc-85941, pcma-registration-2016, pcma-held-2017, bermuda-participation-2017 |
| validate_scope_split | Co-delivered activities | Check contract and activity boundaries across association, host, venue, producer and other suppliers. Separate independent online delivery, trade show outputs and delegate travel or lodging. Flag shared resources without an evidenced split or duplicate direct and bundled inputs. | unsd-cpc-85941, pcma-live-2017, ghg-product-standard |
| validate_quantity | Inventory and reporting | Require N greater than zero, supporting records for material exchange amounts, compatible units and background scope, reconciliation to actual periods and supplies, and an explicit record of material unknowns. Keep estimated or unverified quantities outside completed quantitative claims. Confirm actual inventory amounts were never inferred from offered fees or event publicity. | austin-partner-program-2017, nzce-measurement-2023, ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset when the foreground support, matched upstream inputs and review support that use |
| downstream_use | Use as a defined partial service inventory in conference procurement or a larger event-system study. Model travel, lodging, independent side events or digital programs separately where the study includes them. |
| allowed_use | Comparable professional association in-person editions with the same output and declared comparability in scope, timing, area, scale and supplier coverage |
| excluded_use | Whole-event travel or economic impact footprint, stand-alone exhibition organization, online participation and generic CPC 3.0 85941 factor |
| required_metadata | Association, edition key, geography and dates, program and access scope, observation cutoff, venue area and hours, supplier boundaries, actual count N and drivers |
| required_quality_disclosure | Actual and excluded services, availability and traceability, shared loads and uncertainty, technology, geography and period of background sources, material unresolved quantities and identities |
| update_trigger | Changes in primary service function, core or side events, digital delivery, provider or venue asset mix, registration arrangements, or material physical driver and unit basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85941 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 459, entries 85941 and 85942](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=459) | Defines convention organization, assistance, related arrangements and payment routes. Distinguishes trade shows. |
| pcma-registration-2016 | literature | [PCMA registration notice, 14 October 2016, opening paragraphs, Learning Labs and registration savings](https://www.pcma.org/press_release/convening-leaders-to-deliver-a-packed-and-inspiring-program-for-2017/) | Establishes the edition dates, commercial access offer and planned program. Conditional savings do not establish prices paid or participant lodging within scope. |
| pcma-held-2017 | literature | [PCMA post-event release, 24 February 2017, opening four paragraphs and Leaving a Legacy](https://www.pcma.org/press_release/pcmas-2017-convening-leaders-raises-bar-record-attendance/) | Confirms the actual Austin program, reported in-person attendance, host collaboration and distinct Foundation activity. Attendance is not sales or physical inventory. |
| visit-austin-host-2017 | literature | [Visit Austin, 9 January 2017, opening host and Convention Center statements](https://www.austintexas.org/articles/post/pcma-convening-leaders/) | Locates the core meeting and corroborates local host and venue roles. Forecasts and separate client events cannot stand in for edition quantities. |
| austin-partner-program-2017 | official_guidance | [City of Austin Council agenda item 20170928-015, 2017 Partner Programs, PDF p. 3, PCMA host-city sponsorships](https://services.austintexas.gov/edims/document.cfm?id=285430#page=3) | Identifies host-city partnership offers separate from a PCMA Foundation side event. Offered amounts and forecast attendees are neither settled receipts nor physical resources. |
| bermuda-participation-2017 | literature | [Bermuda Tourism Authority Q1 2017 Report, PDF p. 23, Sales Engagement Event, Professional Convention Management Association](https://www.gotobermuda.com/sites/default/files/2025-10/q1_2017_corporate_report_public.pdf#page=23) | Recipient-side corroboration of the dated Austin edition, education, networking and an opening reception. Its approximate attendance is not used for the model. |
| pcma-live-2017 | literature | [PCMA Convene, 1 March 2017, opening paragraphs and Mash-Up Studio interview](https://www.pcma.org/the-digital-experience-institute-streamed-pcma-convening-leaders-2017/) | Documents actual separately produced LIVE programming, supplier roles and onsite studio overlap. The account does not quantify shared loads or justify carrying online participation into the reference. |
| pcma-hosted-buyers-2017 | literature | [PCMA Convene, The Convening Leaders Hosted-Buyer Program Is Getting Bigger, opening paragraph](https://www.pcma.org/the-convening-leaders-hosted-buyer-program-is-getting-bigger/) | Reports 40 hosted event organizers in the 2017 Austin edition. The different 2018 terms described later do not establish 2017 entitlements or individual payments. |
| nzce-measurement-2023 | handbook | [Net Zero Carbon Events Measurement Methodology, December 2023, § 5 and table 29, PDF pp. 63–64](https://www.netzerocarbonevents.org/wp-content/uploads/NZCE_Measurement-Methodology_AW_13-Dec-23.pdf#page=63) | Supports collection of venue, logistics, meals, materials, energy and waste activity data. Use applicable categories within this service boundary. |
| ghg-product-standard | standard | [WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard-EReader_041613_0.pdf) | Supports the unit of analysis, process boundary, primary data and allocation using subdivided and physically justified resource pools. |
