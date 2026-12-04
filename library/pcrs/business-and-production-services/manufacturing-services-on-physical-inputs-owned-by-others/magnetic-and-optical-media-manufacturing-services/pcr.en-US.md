---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.magnetic-and-optical-media-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract conversion of unrecorded open-reel magnetic audio tape

## 1. Scope and Applicability

Apply this PCR to factory slitting and rewinding of a customer's new, unused, demonstrably unrecorded, previously coated magnetic parent stock into unrecorded open-reel audio tape of a distinct finished width and declared recorder-ready configuration. The customer owns the principal coated stock, the work in progress and the finished tape throughout. Establish a genuine, separately identifiable conversion fee under one executed order. The service ends at the first documented acceptance and physical handback of the finished reels to the customer or its authorized recipient. Retain dispatch and receiving records when the converter ships under the owner's authority. A shop release or dispatch alone leaves acceptance open.

CPC 3.0 subclass 88749 and the Division 88 note establish the classification for paid outsourced manufacture on physical inputs owned by others. ISIC Rev. 4 class 2680 includes blank magnetic audio tape manufacture and places reproduction of recorded media outside the activity. CPC 3.0 subclass 47530 describes the contextual physical good. This PCR covers a narrower route within 88749. Exclude merchant supply of tape, coating or substrate production, mere rewinding or rewrapping an already compliant tape, cassette or cartridge assembly, optical media and other recording formats, pre-used or post-consumer material, recording, copying, formatting and erasure. [unsd-cpc3-2025; unsd-cpc3-47530; unsd-isic4-2680; us-epa-tape-1977]

Metlon markets toll slitting and describes converting original wide magnetic stock held by two tape manufacturers into narrower reels for sound recording. A trade interview by Edward Boyle records delivery of converted magnetic rolls, drawing on the converter's account. The historical stock had failed digital formatting. The case establishes the physical transformation but supplies no executed fee, continuous title, formal acceptance, unrecorded-status evidence or site inventory for the case. Metlon's trade article describes customer or third-party parent-roll supply and order-linked quality records. Its service information describes quoting, custody and dispatch on behalf of a customer. For an actual dataset, verify ownership, billable conversion, unused and unrecorded status at receipt and acceptance, completed conversion and accepted handback from the site's records. [metlon-toll-case; boyle-extreme-slitting; etchells-splices-2018; metlon-custody]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.magnetic-and-optical-media-manufacturing-services |
| classification_refs | CPC 3.0 Magnetic and optical media manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Paid workshop conversion of customer-owned unused, unrecorded coated parent stock into a distinct width and fully finished unrecorded open-reel magnetic audio tape of the ordered format. |
| excluded_products | Merchant goods, substrate and coating production, routine rewrapping or rewinding at the same specification, in-use and post-consumer material, recording, copying, formatting, erasure, cassettes, cartridges, optical media and other recording formats. |
| representative_product | Conversion service per metre of eligible magnetic audio tape in first-accepted recorder-ready open reels of one declared format and grade. |
| production_route | Custody receipt of eligible coated parent stock, physical width conversion and winding, integral quality checks and first accepted handback. |
| market_state | Completed fee-paid conversion of continuously customer-owned tape, with authenticated first acceptance and physical handback. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the ordered workshop conversion into distinct, ready-to-record open reels of unrecorded magnetic audio tape. |
| How much | Conversion service for one metre of net accepted coated audio tape in the single declared finished format and grade. |
| How well | The exact finished reels meet the ordered width, grade, net tape length and reel configuration, including ordered edge, winding and cleanliness criteria where specified, and the customer or its authorized recipient accepts and receives them as unrecorded and ready to record. |
| How long or cycle | One closed order cohort from documented stock custody receipt through first accepted physical handback, including attributable setup, unsuccessful attempts and pre-acceptance rework. |
| reference_flow_link | audio_tape_conversion_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract conversion service for first-accepted unrecorded open-reel magnetic audio tape |
| Reference flow property | Length `838aaa23-0117-11db-92e3-0800200c9a66` |
| Reference unit group | Units of length `838aaa22-0117-11db-92e3-0800200c9a66` |
| Reference unit | m |
| Required qualifiers | Executed order and separately attributable paid fee, continuous customer title, parent lot and proof of unused and unrecorded state, parent width and finished width with tolerance, ordered grade and thickness specification, declared reel configuration and net length specification, workshop and closed cohort, unique accepted reel identities, integral release evidence, first acceptance with linked handback |

The reference represents the service. Track the owner's physical tape separately in the custody ledger and inventory. The length property and unit group are verified independently of the service flow identity, which remains unbound.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_length | reference product | Length | m | Form positive L from the measured net coated tape lengths in distinct eligible reels at first accepted handback. Use reel and segment trace to resolve respooling, and exclude leaders, nominal reel lengths, trims, test specimens, holds, terminal rejects and repeat acceptances. Sum accepted tape on each finished reel once, including separate strips slit from the same parent. |
| format_and_counter | final configuration and net tape length | Length | m or mm | Verify one finished width and tolerance, grade, thickness specification, reel configuration and net length specification per cohort. Reconcile actual net coated length measured by a verified counter with reel-specific release and acceptance. Preserve original readings, conversion factors, uncertainty and any adjustment for non-coated leader. |
| net_stock_mass | coated tape custody balance | Mass | kg | Reconcile coated tape on a consistent net mass basis that excludes reels, cores, leader and packaging. Use gross mass less actual tare or, where weighing cannot isolate tape, use measured lot-specific coated mass per area multiplied by net tape length and width in compatible units. Preserve separate width, length and tare evidence and uncertainty. Parent metres and summed finished-strip metres have different widths and cannot close a mass balance directly. |
| same_cohort | all normalized exchanges | Declared exchange property | Declared exchange unit | Divide each matched numerator by positive L once. Retain source quantities and units. Keep differently specified output out of L and separate its attributable numerators. Convert recorded kWh to MJ only where needed using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented receipt into workshop custody of customer-owned, previously coated parent stock verified as new, unused, unrecorded and fit for conversion to the ordered open-reel format. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Charged workshop slitting and rewinding into a distinct finished width and format of ready-to-record unrecorded open-reel magnetic audio tape under retained customer title. |
| recursive_input_rule | Keep internal staging, conversion, reel handling, integral inspection, attributable rework and order packaging within the workshop service. Preserve distinct owner-material, purchased-supply and waste links. |
| upstream_dataset_requirement | Link substrate and coating already embodied in the customer stock in the wider tape study once. Use separately evidenced supply links for workshop consumption and route-specific links for waste treatment and external freight. |
| disclosure | Declare the order, stock condition, title and fee, final format, workshop and cohort, first accepted physical handback, freight split, and actual destinations of returns and waste. Flag unavailable measurements and unverified inventory coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake | eligible custody receipt | Trace principal parent stock to owner, lot and prior status. Require affirmative evidence of no prior use and no recording or formatting and evidence of retained title from intake to accepted handback. Stock with unknown prior state is ineligible. | unsd-cpc3-2025; etchells-splices-2018 |
| b_transform | covered workshop operations | Include the physical work changing parent width and deliverable configuration, attributable handling, inspection, supplied reels and order packaging where used, and work to correct failed attempts before acceptance. Keep any tested coated specimen out of delivered tape and document its fate. Limit covered release checks to non-recording checks. Document observed width, edge condition, winding, visible defects and ordered reel configuration against the actual order criteria. | us-epa-tape-1977; metlon-toll-case; etchells-splices-2018 |
| b_gate | completed service | Match operator release and evidence of ready-to-record configuration to authenticated customer or authorized-recipient acceptance and physical handback. Link order, lot, reel identifiers and both events. Use the point when both conditions are satisfied. Separately model carrier movement outside the shop and exclude downstream handling and use. | unsd-cpc3-2025; metlon-custody; etchells-splices-2018 |
| b_upstream | wider tape study | Account for customer-owned stock already coated at receipt through its upstream product inventory once. Split third-party transport and later use, recording and disposal from workshop conversion. Keep residual transfer and any subsequent treatment linkage distinct. | us-epa-tape-1977; jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tape_conversion | Workshop conversion of unrecorded audio tape | required | Closed cohort with qualifying custody, paid physical conversion, release and accepted physical handback | Foreground unit process | audio_tape_conversion_service |

### Process: Workshop conversion of unrecorded audio tape (`tape_conversion`)

Track receipt, conversion, integral checks and handback in one process. Use event-level records for staging and rework to avoid artificial process exchanges.

#### Inputs

##### Product flows

###### Incoming coated magnetic parent tape (`coated_parent_tape`)

This is the principal physical input under the customer's retained title.

- Selected flow: Coated magnetic parent tape
- Flow property / unit: Mass / kg
- Amount rule: Track customer-owned unused and unrecorded parent stock. Divide net eligible tape received by L.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `metlon-toll-case`; `etchells-splices-2018`

###### Purchased grid electricity (`grid_electricity`)

Record documented purchased grid electricity at the actual point of supply.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Where grid energy supplies the shop, divide matched direct and apportioned quantity by L and reconcile against the source meter.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Returnable parent-roll core received (`returnable_parent_core`)

This article is distinct from the coated tape wound onto it.

- Selected flow: Returnable magnetic-tape parent-roll core
- Flow property / unit: Number of items / item
- Amount rule: Count owner cores received with parent tape and divide by L. Record mass, ownership, condition and reuse history in the custody ledger.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `etchells-splices-2018`; `jrc-ilcd-2010`

###### Uncoated polyester open-reel leader tape (`polyester_open_reel_leader`)

Include when the ordered configuration has documented uncoated polyester leader fitted to the eligible finished reel. Verify actual suitable width, grade and mass independently of coated tape.

- Selected flow: Uncoated polyester open-reel leader tape
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified net kg issued for the matched cohort and consumed, including the corresponding separately documented losses, divided by L.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `american-recorder-polyester-leader`; `etchells-splices-2018`

###### Polyester-backed pressure-sensitive open-reel splicing tape (`polyester_adhesive_splicing_tape`)

Include when the assembly uses a documented separately issued polyester-backed pressure-sensitive splice. Inventory the whole adhesive article on the observed supplied basis. Do not add an assumed adhesive or record a splice falsely as coated tape.

- Selected flow: Polyester-backed pressure-sensitive open-reel splicing tape
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified net kg issued for the matched cohort and consumed, including the corresponding separately documented losses, divided by L.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `smith-kettlewell-reel-splice`; `etchells-splices-2018`

###### Empty open reel issued to finish the tape (`finishing_reel`)

The order specifies the finished reel configuration independently of tape net length.

- Selected flow: Open magnetic audio-tape reel
- Flow property / unit: Number of items / item
- Amount rule: Count attributable new reel supplies crossing the boundary and divide by L. Track unused returns and defective reels by disposition.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `metlon-toll-case`; `jrc-ilcd-2010`

###### Corrugated shipping carton input (`corrugated_shipping_box`)

The carton is order packaging with its own material balance.

- Selected flow: Corrugated shipping carton
- Flow property / unit: Mass / kg
- Amount rule: Where used, divide attributable carton supply mass by L. Retain measured mass or verified item mass and counts. Split other verified packaging inputs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

#### Outputs

##### Product flows

###### Completed audio-tape conversion service (`audio_tape_conversion_service`)

Recognize only eligible first accepted length. Each segment contributes once through its accepted reel and handback.

- Selected flow: Contract conversion service for first-accepted unrecorded open-reel magnetic audio tape
- Flow property / unit: Length / m
- Amount rule: 1 m
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`; `metlon-toll-case`

###### Accepted customer-owned tape returned (`accepted_audio_tape`)

This is the owner's accepted tape transfer measured on a consistent net material basis.

- Selected flow: Unrecorded open-reel magnetic audio tape
- Flow property / unit: Mass / kg
- Amount rule: Report the net coated mass of eligible accepted tape divided by L, excluding reel, leader and packaging. This is a traceable material transfer under the order.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-47530`; `metlon-toll-case`

###### Usable customer-owned parent tape returned (`usable_parent_tape_return`)

Record only owner returns matched to the incoming stock ledger.

- Selected flow: Usable coated magnetic parent tape
- Flow property / unit: Mass / kg
- Amount rule: Divide the net mass of verified usable unconverted tape returned to the owner by L. Maintain return status and recipient.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `etchells-splices-2018`; `jrc-ilcd-2010`

###### Rejected converted tape returned to owner (`rejected_tape_owner_return`)

This exchange represents a physical custody transfer without acceptance as finished tape.

- Selected flow: Nonconforming slit magnetic audio tape
- Flow property / unit: Mass / kg
- Amount rule: Divide net mass of rejected tape returned as identified owner stock by L. A transfer for waste treatment follows its evidenced waste route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `etchells-splices-2018`; `jrc-ilcd-2010`

###### Reusable parent-roll core returned (`returned_parent_core`)

Keep the returned article distinct from the tape remaining in the same shipment.

- Selected flow: Reusable magnetic-tape parent-roll core
- Flow property / unit: Number of items / item
- Amount rule: Count cores demonstrably returned to the owner for reuse and divide by L. Record any discarded cores separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `etchells-splices-2018`; `jrc-ilcd-2010`

###### Open reel handed back with accepted tape (`handed_back_finishing_reel`)

The physical reel transfer accompanies the tape without adding service length.

- Selected flow: Open magnetic audio-tape reel
- Flow property / unit: Number of items / item
- Amount rule: Count finishing reels physically handed back and divide by L. Link reel provenance once in the wider study.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `metlon-toll-case`; `jrc-ilcd-2010`

##### Waste flows

###### Separately discarded uncoated polyester leader offcuts (`discarded_polyester_leader`)

Record the confirmed actual waste transfer of separately weighed uncoated leader. Leader retained on a fitting, returned, or already represented in a mixed discard is excluded from this transfer.

- Selected flow: Discarded uncoated polyester open-reel leader tape
- Flow property / unit: Mass / kg
- Amount rule: Net kg of the verified separate leader waste transfer attributable to the cohort divided by L.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `american-recorder-polyester-leader`; `etchells-splices-2018`

###### Discarded magnetic tape offcuts (`discarded_tape_trimmings`)

Record offcuts by their measured material and actual waste destination.

- Selected flow: Discarded coated magnetic tape offcuts
- Flow property / unit: Mass / kg
- Amount rule: Divide measured net mass of offcuts by L when a waste disposition is evidenced. Keep retained or internally reused offcuts in custody records.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `metlon-toll-case`; `jrc-ilcd-2010`

###### Terminally rejected magnetic tape sent to waste treatment (`discarded_rejected_tape`)

This exchange requires a terminal disposition supported by a transfer or treatment record.

- Selected flow: Discarded nonconforming magnetic audio tape
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured net discarded reject mass for the actual route by L. Keep discarded test pieces traceable by original state and aggregate only if waste identity and route match.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `etchells-splices-2018`; `jrc-ilcd-2010`

##### Elementary flows

Review actual outlets and record characterized releases only for evidenced substance, compartment and attributable amount. Track captured solids by actual waste route. Never treat stock imbalance or a coating release factor as a conversion emission. Add separately identified atomic exchanges for any other verified site inputs, waste streams or releases. Distinguish evidenced absence, below detection and unmeasured outlets.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | eligible and other orders | Subdivide by metered equipment, source interval and identifiable order use. Attribute consumption of startup, integral checks, job-specific waiting, failed work and rework to the job that caused it. Keep separately identifiable activities for other grades, orders and out-of-scope production outside the chosen cohort. | jrc-ilcd-2010; etchells-splices-2018 |
| a_shared | shared workshop quantity | Subtract separately attributable quantities from the source total. Distribute only the attributable shared remainder using evidence of physical demand such as time by measured comparable load, with all relevant users in the denominator. Reconcile the source total and report the unassigned fraction and uncertainty. | jrc-ilcd-2010 |
| a_residuals | returns, waste and possible co-output | Owner stock and reusable core returns remain traceable custody transfers. Treat discarded coated tape by actual documented destination. Require a separately evidenced useful disposition, function and compatible quality before modeling any co-output. Prefer subdivision, then a documented relevant physical relationship for genuine shared burdens. Disclose the chosen study method and avoid automatic scrap credits or allocation by fee. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain site evidence ledgers even while native exchange links are unresolved. Join order, site, equipment interval, parent lot, reel and disposition keys as applicable.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_accept | tape_conversion | title, fee, blank status, length and acceptance | Executed order, issue, reel measurement, release and handback ledger | Site, order and charged line, owner, lot and provenance, unrecorded-status evidence, parent and finished widths, grade and thickness, reel ID and format, raw counter readings, leader adjustment, release, receipt, acceptance and hold status | Join issue and title evidence to the order and payment record. Check counter and release records against final reel identities and authenticated handback and acceptance | m, mm and source units | Each intake lot, finished reel and handback event | Custody receipt through cohort closure, including earlier attributable attempts | Intake, workshop and owner-authorized handback points | Deduplicate reel and segment lineage, sum first-accepted net lengths and retain noneligible dispositions separately | Executed pricing and payment evidence, material chain, counter verification, reel-linked release and authenticated handback |
| cp_stock | tape_conversion | coated tape receipts, accepted tape, returns, stocks and residuals | Custody, tare and net mass ledger | Order, lot and reel, gross mass, current tare, width, net length, measured mass per area if used, opening and closing stocks, sample, offcut, reject, return, destination and uncertainty | Reconcile mutually exclusive states using verified weighing and actual tare or documented lot geometry and measured mass per coated area. Track reused and held stock by its actual state | kg, m, mm or kg/m2 as recorded | Each stock change, transfer or closure | Same order cohort with opening and closing carryover | Stores, workshop and custody exits | Close net coated stock by lot and final state. Keep reusable returns and downstream destinations visible | Scale and counter verification, tare register, lot trace, signed returns, treatment or sample storage evidence |
| cp_supplies | tape_conversion | reel and packaging supplies | Issue, stock and transfer ledger | Order or shared-store key, input identity, count, actual tare or unit mass, opening, receipts, closing, in-use status, returns and destinations Record whether each fitted leader and splice was actually supplied under the order, supplier and backing/adhesive article, width, fitted or cut length, measured mass basis, unused returns, retained inventory and separate terminal trim or mixed scrap. | Trace issues and actual net usage by distinct article or material. Reconcile reel supplies and temporary packaging separately | item or kg as recorded | Each issue, transfer and stock close | Same order and observable carryover | Workshop, packing station and exits | Normalize distinct attributable exchange totals after matching actual issue, reuse and return records | Issue and tare records, supplier evidence, and receipt or handback records |
| cp_energy | tape_conversion | purchased electricity and verified shared utilities | Meter, activity and shared-use ledger | Supply location and type, meter IDs and boundaries, readings, equipment status, date, matched job intervals, all relevant users, load evidence and unit | Reconcile meter tree and source invoice. Identify direct usage first and fit the remainder to measured or demonstrably representative activity and load records | kWh or MJ for electricity, source unit for other utilities | Each compatible metered and activity interval | Covered order and shared operating intervals including attributable pre-acceptance work | Workshop source meters and identifiable users | Attribute measured direct use plus eligible share of the remaining quantity. Retain unassigned consumption | Source meter map, calibration, invoice, time and measured load evidence, balance and uncertainty |
| cp_outlets | tape_conversion | waste transfer and potential direct release | Disposition and outlet inventory | Lot, source, event, sample or waste identity, substance, quantity, recipient, treatment, compartment, draw period, detection status and data completeness | Trace real waste movements to the recorded route. Inventory observed potential outlets and record any release only through evidence matching substance, source, compartment and applicable period | kg or source monitoring unit | Each transfer and relevant outlet interval | Same cohort or demonstrably representative matched monitoring interval | Shop boundary, collection and evidenced outlet | Assign mutually exclusive fates. Preserve quantified, below detection, evidenced absent and missing states separately | Waste transfer and receiver records, monitoring and calibration, detection limit and coverage evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_length | audio_tape_conversion_service | Sum individual measured net coated tape lengths in m for unique eligible first-accepted reels to obtain L. Reconcile split strips through lineage and leave leaders and excluded lengths out of L. No qualifying inventory can be normalized when L is zero or unknown. | cp_order_accept | Positive L and reel-specific audit trail | metlon-toll-case; etchells-splices-2018 |
| c_stock | coated tape mass balance | Opening net tape stock plus received net tape equals accepted net tape, sound stock returned, discarded offcuts, terminal rejected tape on its evidenced route, other independently measured tape loss, and closing net tape stock including retained samples or work in progress, plus the unresolved difference. Count each quantity by its actual fate once and trace any recorded test specimen outside accepted tape. | cp_order_accept; cp_stock; cp_outlets | Net kg by mutually exclusive disposition and balance difference compared with measurement uncertainty | etchells-splices-2018; jrc-ilcd-2010 |
| c_leader_splice | polyester_open_reel_leader; polyester_adhesive_splicing_tape; discarded_polyester_leader | For each confirmed distinct article reconcile beginning stock and receipts against ending stock, unused returns, fitted amounts and documented rework, trim or other losses. Determine kg by direct net weighing or matching length times width times verified areal mass for that article. Match separate waste to the receiving record and count mixed coated/leader scrap once at the linked receiver. Do not add leader or splice mass or length to the coated balance or L. Divide each actual study-specific total by positive L once. | cp_supplies; cp_outlets; c_length | kg per accepted coated metre | american-recorder-polyester-leader; smith-kettlewell-reel-splice; etchells-splices-2018 |
| c_supplies | reel and packaging inputs and transfers | Use actual issues into order custody plus opening attributable stock, less closing stock and unused returns, for attributable consumption. Retain gross inputs, returns, reusable movements and identifiable waste separately where they cross the boundary. Reconcile counted articles with actual article-specific masses when changing units. | cp_supplies; cp_stock; cp_outlets | Separate article and packaging quantities and recorded fates | jrc-ilcd-2010 |
| c_shared | utilities and shared inputs | Sum attributable direct quantities and the eligible shared remainder multiplied by the documented job share across all users in each compatible source interval. Keep unassigned quantities visible. | cp_energy; cp_supplies; cp_order_accept | Attributable numerator in each exchange unit, source reconciliation and coverage | jrc-ilcd-2010 |
| c_normalize | all foreground inventory rows | For each same-cohort attributable exchange other than the service, divide the total once by the numerical value of the positive accepted length L expressed in metres. Retain unscaled quantities and report each normalized exchange in its own numerator unit per 1 m, including mass, item count and electricity. The service row is exactly 1 m in the normalized inventory. | cp_order_accept; cp_stock; cp_supplies; cp_energy; cp_outlets | Inventory per 1 m reference flow and matched unscaled records | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_applicability | each modeled order | Require affirmative new, unused and unrecorded input and eligible output, retained title, paid conversion, measured dimensional change and complete authorized accepted handback for one final format and grade. Shipping or invoice quantities alone are insufficient. | Executed agreement and actual fee evidence, lot provenance, reel identity, measurements, release and linked acceptance and receipt |
| dq_stock | stock, samples and residuals | Reconcile net tape mass by origin and final state. Disclose uncertainty and investigate material unclosed differences. Trace every excluded specimen and keep core and packaging mass outside tape mass. | Weighing and actual tare or verified lot geometry and area mass, cohort stock, sample and disposition registers |
| dq_utilities | allocated and comparable quantities | Reconcile measured and apportioned quantities to the covering source intervals, identify all users of the shared pool and characterize unassigned use. Report source type, timing, geography, completeness and uncertainty. | Site records, meters and calibration, source supply and reconciled activity |
| dq_outlets | site wastes and emissions | Verify physical destinations and actual environmental compartments where relevant. Distinguish missing, below detection, evidenced absent and quantified outlets. Unsupported releases remain unknown and a mass balance discrepancy remains a discrepancy. | Transfer and receiver records, source and outlet inventory, method and detection evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | order and stock | Require the actual separately paid conversion, customer title throughout, eligible new and previously unrecorded coated input, distinct finished width, ordered grade and recorder-ready open reels. Reject recording, formatting, erasure, used media and merchant supply as eligible service activity. | unsd-cpc3-2025; unsd-cpc3-47530; unsd-isic4-2680; metlon-toll-case |
| v_length_gate | audio_tape_conversion_service | Check both physical handback and authenticated first acceptance for each matched reel, positive net L, a single format and grade, and consistent measured units. Reject repeat entries and references based on gross parent metres, nominal or billed length, count alone, held or rejected tape, or test specimens. | etchells-splices-2018; metlon-custody |
| v_closure | inventory and waste | Reconcile measured inputs, output, carryover, owner returns and waste for the matched cohort. Check for independent tare, the actual disposition, evidenced attribution and one normalization per exchange. Unexplained material differences or unresolved material flows make completeness inconclusive. | jrc-ilcd-2010; etchells-splices-2018 |
| v_native | native links, release evidence and comparison | Require verified native exchange identities and compatible properties before claiming a bound native model. Compare datasets only with compatible format, grade, accepted basis, gate, attribution and evidence coverage. Require characterized release evidence before assigning a direct elementary flow. | jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link the evidenced workshop service to the owner's tape study. Account once for upstream coating and substrate, then external freight and later life-cycle stages at their own boundaries. |
| allowed_use | Retrospective site-specific inventory of the specified charged conversion between verified intake and accepted physical handback for one declared format and grade. |
| excluded_use | Complete tape product dataset, merchant or cassette supply, technical compatibility certification, recording or erasure guidance, operating instructions, and extrapolation of consumption or releases to other sites or formats. |
| required_metadata | Order and fee scope, title and unused unrecorded provenance, actual parent and final specifications, workshop, completed cohort, release, accepted net lengths, measured quantities and allocation, disposition, and unresolved identity and coverage. |
| required_quality_disclosure | The historical trade evidence documents physical conversion but supplies no transferable range for energy, yield, mass losses, wastes or environmental releases. It does not verify the modeled order's contract, stock status or acceptance. Disclose site-specific measurements, uncertainties, unresolved balance, study exclusions and native-link gaps. |
| update_trigger | Change to stock provenance, output format, owner or fee basis, site, equipment boundary, handback, measurement, allocation method or residual destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481, Division 88 and subclass 88749](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Paid manufacturing on inputs owned by others and the magnetic and optical media service subclass. |
| unsd-cpc3-47530 | official_guidance | [UNSD, CPC 3.0 subclass 47530](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/47530) | Unrecorded magnetic tape for sound as the physical product context and recorded media as a distinct goods class. |
| unsd-isic4-2680 | official_guidance | [UNSD, ISIC Rev. 4 class 2680](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2680) | Blank magnetic audio tape manufacturing activity and exclusion of recorded-media reproduction. |
| metlon-toll-case | literature | [Metlon, Custom Slitting & Converting, magnetic tape case](https://metlon.com/custom-slitting-converting/) | Marketed toll service and reported physical conversion of two manufacturers' wide stock into narrower audio reels. Historical stock had failed digital formatting. |
| boyle-extreme-slitting | literature | [Edward Boyle, Extreme Slitting, interview reproduced by Metlon](https://metlon.com/extreme-slitting/) | Reports actual delivery of slit magnetic rolls, based on the converter's account. |
| etchells-splices-2018 | literature | [Wayne Etchells, Converting Quarterly, Q2 2018, pp. 54–56](https://metlon.com/wp-content/uploads/2021/06/material-splices-1.pdf) | Converter-authored trade article on customer or third-party parent rolls, order and lot documentation and quality records. |
| american-recorder-polyester-leader | literature | [American Recorder Technologies, REC-1004 product specification](https://www.americanrecorder.com/products/1-4-x-1000-ft-white-leader-tape) | Identifies one polyester leader article. Verify actual supply, width and grade for the matched order. |
| smith-kettlewell-reel-splice | literature | [Smith-Kettlewell Eye Research Institute, Splicing and Editing Open-Reel Audio Tape](https://www.ski.org/sktf-spring-1982/) | Identifies open-reel splice tape with a polyester backing. Does not establish application width, adhesive formulation or quantities for the studied job. |
| metlon-custody | literature | [Metlon, About](https://metlon.com/about/) | Service descriptions for quoting, custody and dispatch for a customer. |
| us-epa-tape-1977 | official_guidance | [US EPA, EPA-600/2-77-160, 1977, magnetic-tape manufacturing description](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9100PHTX.TXT) | Physical distinction between upstream coating, slitting and winding, and later recording. The illustrated historical route supplies no inventory factors for this service. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, 2010, §§7.4 and 7.9](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC48157/ilcd_handbook-general_guide_for_lca-detailed_guidance_12march2010_isbn_fin.pdf) | Foreground inventory subdivision, shared burdens, data quality and documentation. |
