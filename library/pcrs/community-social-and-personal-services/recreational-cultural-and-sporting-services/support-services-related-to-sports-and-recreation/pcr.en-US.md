---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.support-services-related-to-sports-and-recreation
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contracted passive RFID timing for a road race

## 1. Scope and Applicability

Apply to an independent timekeeper commissioned to operate passive ultra-high-frequency radio-frequency identification (UHF RFID) timing with disposable bib tags for a road running event. The organizer defines the race, courses or waves, timing point coverage, timing bases and the results package. The provider installs and operates the timing lines and delivers reconciled results with unresolved exceptions declared. CPC 96620 expressly includes timekeepers. Its other support services and stand-alone sporting equipment rental sit outside this boundary.

Huber Timing describes a commercially offered passive tag service with bib encoding, readers and mats or side antennas. Its published 2025 MLK Dream Run results show 5K, 10K and 15K classifications and both chip and gun fields. The publication establishes an actual event results format, with no signed organizer acceptance, event resource quantities or as-built equipment list. Use the study order, handoff and acceptance records to establish those facts. (huber-timing-service, huber-event-results, unsd-road-timing)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.support-services-related-to-sports-and-recreation |
| classification_refs | CPC 3.0 `96620` Support services related to sports and recreation (narrower). |
| covered_products | Independently contracted disposable passive-UHF bib timing and accepted reconciled results for a public or private road running event. |
| excluded_products | Equipment rental alone, course certification alone, independent judging, participation, event promotion and organization, non-road or non-running events, reusable or active-tag timing routes as the primary timing mode. |
| representative_product | One organizer-contracted passive-tag road race timing package with assigned timing lines and reconciled classifications. |
| production_route | Encode and match disposable tags to roster; deploy and verify reader/mat/antenna stations; acquire reads; resolve exceptions; deliver and close results. |
| market_state | Contracted electronic event results first actually handed off and accepted by the event organizer or authorized recipient. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The contracted timing service for one defined road running event, represented by the accepted reconciled results package. |
| How much | One completed service package. Multiple distances, waves, split points, competitors, timing fields and corrected releases within the same accepted scope do not add items. |
| How well | Meet the order's specified timing coverage, start/time bases, result classifications, exception treatment, output format and acceptance criteria. Record delivered coverage and authorized partial or unresolved statuses. Use the contracted precision and validation evidence. |
| How long or cycle | From assignment-specific preparation through both actual first delivery and evidenced acceptance, with needed teardown and return tied to their assignment even if they close later. Include the attributable setup, operation, correction, readiness and closure. |
| reference_flow_link | `accepted_race_results` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted reconciled road race electronic timing service |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Event and order identifiers and organizer; location and date and declared distances or waves; timing point layout and actual coverage; transponder route and reader or backup configuration; gun or chip or split basis and validated results format; roster and exception reconciliation with contracted hard acceptance conditions; version and actual first handoff and acceptance dates; measured activity period and supplier boundary. |

For a separately contracted results package at the same event, count a separate item only with a distinct order output, disjoint accountable result scope and separate actual first handoff and acceptance. A trial, provisional leaderboard, public results page, invoice, raw timing file or later correction is insufficient alone. For an accepted deviation, preserve the order and signed change record showing how its agreed delivery scope was fulfilled.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_timing_items | Accepted timing service packages | Number of items | item | Count one item per eligible closed output. Record tag reads, people, finishers and elapsed seconds as separate observed variables. |
| m_tokens | Bibs, tags, assets and waste | Number of items or Mass by exchange | item or kg | Count actual issued and spoiled stock and separately balance unused returns. When conversion is required, use measured mass per identified article or lot. Use full asset counts and service life to calculate allocated item-equivalents. |
| m_electricity | Electrical supply to preparation, timing and delivery | Energy | kWh | Match physical meters, charger inputs or measured loads and mode durations. Keep internal rechargeable battery discharge and measured recharge separate in the energy balance. Convert 1 kWh = 3.6 MJ only when needed. |
| m_movement | Freight, elapsed times and hosted work | Transport performance, time or measured allocated service amount | t·km, s, or provider-documented units | Use freight tonne-kilometres only for a matched mass-distance dataset; record vehicle legs and kilometers including actual returns and separately attribute non-freight travel. Keep reader times, race times and provider usage metrics distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A timing order for a defined event plus course/point/roster inputs, with specification of the passive-UHF route and accepted package. |
| starting_condition_role | External event setup and runner participation provide context. Timing-specific setup, travel, data and resources begin within the timed service as assigned. |
| product_classification_scope | Externally contracted timekeeper operation, a narrower activity within CPC 96620. |
| recursive_input_rule | Link actual power, tag and bib products, timing equipment lifetime burden, attributable transport, managed compute and downstream treatment once by measured coverage. |
| upstream_dataset_requirement | Match tag construction, bib type, electrode/battery and device identity as relevant, actual energy technology and location, vehicle/load, hosting boundary, and recovery route. |
| disclosure | Report order and event period, point and redundancy topology, energy and asset boundary, material stock balance, blind spots and uncertainty, exceptions and accepted scope with privacy-protecting totals. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_timing_package | Timing organization and contracted result scope | Include deployment planning, roster intake and mapping, tag preparation, equipment transport, setup and clock/line testing, reading, agreed redundancy, reconciliation, results transfer and closure. Count a service once only after actual first transfer of an eligible package and organizer acceptance are both evidenced. Hold attributed activities until both conditions are met. | unsd-road-timing; huber-timing-service; huber-timing-faq |
| b_neighboring_services | Activities adjacent to race timing | Keep course certification, general registration, event promotion and operations, facility access, sporting equipment rental alone, independent rule judging, athlete travel or running, and general event video outside. Include only a timing support task, such as backup finish images, when actually used or held ready for the timing assignment. Later standalone archiving, media and continuing public hosting are separate. | unsd-road-timing; huber-timing-service |
| b_coverage | Utilities, rental assets and purchased services | Include the attributable physical life and actual energy of timing equipment even where access is rented. If an included supplier or cloud dataset covers a verified part of the boundary, add only uncovered exchanges. Alternatively replace the bundle with a complete set of disjoint component records. Cover transport, storage or end-of-life treatment once per real physical route. | chronotrack-timing-hardware; huber-timing-service |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_timing | Prepare tags and mapping | required | Contracted event electronic timing setup with roster and encoded tags. | foreground_production | Attributable preparation exchanges per accepted package. |
| operate_timing_lines | Deploy and operate timing stations | required | Contracted reads and support including teardown and incident recovery. | foreground_production | Attributable field exchanges per accepted package. |
| reconcile_deliver_results | Reconcile and deliver results | required | Check scope and timing bases, resolve exceptions, evidence receipt and acceptance. | foreground_production | `accepted_race_results` |

One card is one real exchanged product or waste. The representative bib and inlay inputs describe a split bill of materials and assembly. If purchased as one integrated article only, use a single matching integrated-tagged-bib input in place of both cards unless complete disaggregation is available. Do not infer disposal from distribution. For additional actual channels or component materials, document disjoint exchanges by type, origin, unit, route and dataset coverage.

### Process: Prepare tags and mapping (`prepare_timing`)

#### Inputs

##### Product flows

###### Printed paper race bib without inlay (`timing_bib_paper`)

Count the verified paper bib substrate and its printed finished form where independently supplied. Attribute test prints, spoiled sheets and issued bibs. Record unworn usable returns to inventory and avoid adding a bib also modeled as a complete integrated article. If the actual route uses synthetic sheet, use its own documented article.

- Selected flow: Printed paper race bib without inlay
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_bib_paper`
- Sources: huber-timing-service

###### Single-use passive UHF RFID inlay (`timing_uhf_inlay`)

Count actual inlays consumed, including bad encoding or replacements, from matched orders and issuance. Passive inlays operate from reader-field power and carry no separate tag battery for this route. Where the supplier BOM cannot separate the tagged article, use the integrated product treatment stated above.

- Selected flow: Single-use passive UHF RFID inlay
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_uhf_inlay`
- Sources: huber-timing-service; huber-timing-faq

###### Purchased workspace electricity for timing preparation (`timing_prep_grid`)

Record local kWh for printing/encoding, roster data work and preparation benches. Count chargers in the field power ledger if allocated there. If outsourced printing covers energy within its supplied product, leave the same energy out of this meter allocation.

- Selected flow: Purchased workspace electricity for timing preparation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_prep_grid`
- Sources: huber-timing-service

### Process: Deploy and operate timing stations (`operate_timing_lines`)

#### Inputs

##### Product flows

###### Purchased grid electricity for road race timing lines (`timing_site_grid`)

Record attributed AC supply or metered recharge at the actual grid location, including primary and backup readers, synchronization, network, camera if used, testing and shutdown. Log opening and closing battery states and trace recharge back to assignments. Do not add stored battery discharge to the same supplied electricity.

- Selected flow: Purchased grid electricity for road race timing lines
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_site_grid`
- Sources: huber-timing-service; chronotrack-timing-hardware

###### Reusable passive-UHF race timing controller (`timing_reader`)

Assign the attributable life share of the actual reader/controller serials, including reserved backup capacity actually held. Record enclosed assets and included batteries/antenna modules to avoid separate attribution of the same hardware. Convert to kg only if the matched bill and measured mass agree on scope.

- Selected flow: Reusable passive-UHF race timing controller
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_reader`
- Sources: huber-timing-service; chronotrack-timing-hardware

###### Reusable UHF timing antenna (`timing_antenna`)

Record separately supplied side or ground antennas by matched asset type, not a second copy of a reader or integrated antenna mat. Split distinct models if their inventories differ.

- Selected flow: Reusable UHF timing antenna
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_antenna`
- Sources: huber-timing-service; chronotrack-timing-hardware

###### Reusable road race timing mat without antenna (`timing_mat`)

Record protective mats/ramp modules actually deployed or held ready. Use a matched integrated mat assembly in place of the two relevant inputs when antennas are contained in it and the inventories cannot be disaggregated. Handle cables or mounts as distinct parts when their omission is material.

- Selected flow: Reusable road race timing mat without antenna
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_mat`
- Sources: huber-timing-service; chronotrack-timing-hardware

###### Reusable rechargeable lithium-ion timing battery pack (`timing_rechargeable_battery`)

Use for a separately attributable pack only if its chemistry is actually lithium-ion. Record lifetime use from capacity throughput or another documented wear driver, including spare/backup duty and end-of-life status. Add other chemistries separately where deployed.

- Selected flow: Reusable rechargeable lithium-ion timing battery pack
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_rechargeable_battery`
- Sources: chronotrack-timing-hardware

###### Road freight by light-duty van for timing equipment (`timing_deploy_transport`)

For a matching purchased freight service, include actual outbound, inter-point moves and loaded returns, using shipment masses for each leg and checking the carrier dataset treatment of empty positioning. For own vehicle or different metering basis, model separate actual fuel or purchased electricity, relevant vehicle burden and verified direct emissions, or applicable vehicle-distance service, in place of tonne-kilometres. Attribute actual technical crew travel separately and only once.

- Selected flow: Road freight by light-duty van for timing equipment
- Flow property / unit: Transport performance / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_deploy_transport`
- Sources: huber-timing-service; chronotrack-timing-hardware

#### Outputs

##### Waste flows

###### Discarded race bib with passive RFID inlay (`timing_waste_bib`)

Record documented assembled bib-tag waste by actual route and origin. If substrate and removed inlay really go to different treatment routes use their measured masses as separate outputs in place of the assembled stream. Keep unused restock and issued downstream disposal scenarios apart, and do not attribute arbitrary runner waste or an assumed recycling rate.

- Selected flow: Discarded race bib with passive RFID inlay
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_waste_bib`
- Sources: huber-timing-service; huber-timing-faq

###### Discarded passive UHF RFID inlays (`timing_waste_tags`)

Treat standalone rejects and actually recovered standalone inlays according to their documented destination. Do not repeat an inlay still included in discarded integral bib mass. Add actually distinct spent battery, electronic equipment or packaging classes as separate observed streams when relevant.

- Selected flow: Discarded passive UHF RFID inlays
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_waste_tags`
- Sources: huber-timing-service; chronotrack-timing-hardware

### Process: Reconcile and deliver results (`reconcile_deliver_results`)

#### Inputs

##### Product flows

###### Purchased workspace electricity for timing results reconciliation (`timing_results_grid`)

Collect the local metered share of processing, timestamp reconciliation, exception review, export and original delivery/security check through the later of actual handoff and acceptance. Distinguish the supply from race-site readers or cloud-embedded electricity.

- Selected flow: Purchased workspace electricity for timing results reconciliation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_results_grid`
- Sources: huber-timing-service; huber-timing-faq; huber-event-results

###### Managed electronic timing results hosting (`timing_hosting`)

Use a verified hosted transfer service when provider records and the dataset identify data transferred in GB; disclose protocol and provision period. Compute, storage and data transmission are distinct, and use provider-verified compute-hours or GB-days in separate rows when material. Include only contracted results support through both gate events. If the package embeds the linked physical services, add only uncovered components rather than repeating its supplies.

- Selected flow: Managed timing results data transfer
- Flow property / unit: Data quantity / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timing_hosting`
- Sources: huber-timing-service; huber-event-results

#### Outputs

##### Product flows

###### Accepted reconciled road race electronic timing service (`accepted_race_results`)

One recorded contracted event result package whose first actual handoff and organizer acceptance are both evidenced. Preserve non-identifying aggregate event tags, revision and acceptance evidence, the agreed exceptions and the result version delivered; do not copy personal roster information into environmental datasets.

- Selected flow: Accepted reconciled road race electronic timing service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_race_results`
- Sources: unsd-road-timing; huber-timing-service; huber-timing-faq; huber-event-results

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Single event or multi-client preparation, site power and processing | Assign direct orders, stock, metered circuits and device logs first. Partition actual shared primary/backup timings by attributable machine-state intervals, equipment channel duty or measured load; mutually exclusive shares include setup and standby across all beneficiaries. Assign a shared event roster processing pool by measured processing workload or a documented verified causal substitute. Do not allocate by runner finish counts or fees without proving the physical relationship. | huber-timing-service; huber-timing-faq; chronotrack-timing-hardware |
| a_life | All users of retained equipment and backup capacity | For each asset multiply its full verified burden by the share of measured use or exclusive capacity-time reserved for this job in the complete equivalent lifetime. Treat non-event use and multiple seasons in the denominator, carry remaining future use explicitly, reconcile cumulative shares across all users and periods to one at retirement, and quantify uncertainty. Allocate manufacturing, replacements and disposal according to actual included scope. Use a supplier match or complete component reconstruction without overlap. | huber-timing-service; chronotrack-timing-hardware |
| a_failure | Postponement, failed jobs, retry and version changes | Charge invalid reads, retries, spare line work and replacements to the same accepted order if causally associated. For an output cohort claiming normal contracted provision, include permanently abandoned service burdens once in its genuinely comparable fulfilled order group using a documented causal relationship. Otherwise keep them separately visible as unassigned failures and disclose omission from an accepted-only result. Postponed and pending jobs are work in progress until exit, not zero consumption. Later separate correction contracts or stand-alone retention remain outside the original accepted gate unless they substantively replace a package that still had not qualified. | huber-timing-service; huber-timing-faq; huber-event-results |
| a_travel_supplier | Travel and purchased supported timing components | For dedicated deployments link staff and equipment movement once. For shared routes document each actual leg, reserved vehicle space or verified load/distance and account for the assigned share of empty return duty. Separate organizer transport serving other event functions by measured use. Include uncovered supplier activities alongside an applicable bundle or reconstruct the complete method with mutually exclusive physical components. A fee or receipt alone does not establish physical coverage. | huber-timing-service; chronotrack-timing-hardware |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_timing_bib_paper | prepare_timing | timing_bib_paper | Traceable order or supplier record | Order, stock lot, opening and closing count, source documents, issue and spoilage, returns, paper grade, mass by measured sample if needed | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_uhf_inlay | prepare_timing | timing_uhf_inlay | Traceable order or supplier record | Supplier inlay product/lot, receipts/accessions, assigned tags, invalid inlays or rejects, replacement status, returned stock | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_prep_grid | prepare_timing | timing_prep_grid | Interval meter or matched device state | Meter or measured equipment power, state intervals and dates, grid location, other uses, charger ledger, product supplier coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_site_grid | operate_timing_lines | timing_site_grid | Interval meter or matched device state | Point and asset ID, setup/active/standby intervals, meter/charger readings, opening and closing charge, provider and grid identity | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_reader | operate_timing_lines | timing_reader | Traceable order or supplier record | Serial, model, known included assemblies, number, deployment/reservation hours, maintenance/retirement, all past and forecast use | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_antenna | operate_timing_lines | timing_antenna | Traceable order or supplier record | Antenna type, asset ID, point, reserved time, integrated scope and all-user life | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_mat | operate_timing_lines | timing_mat | Traceable order or supplier record | Module model, asset/outbound and return quantity, included/disjoint antenna and cable boundary, all-use life and deployment | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_rechargeable_battery | operate_timing_lines | timing_rechargeable_battery | Traceable order or supplier record | Pack chemistry, serial, rated capacity and measured usage, initial/final charge, replacements, end-of-life and device coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_deploy_transport | operate_timing_lines | timing_deploy_transport | Traceable order or supplier record | Leg manifest, route/distance, measured freight mass and other loads, loaded or empty returns, isolated crew or fuel records, coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | t·km | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_waste_bib | operate_timing_lines | timing_waste_bib | Traceable order or supplier record | Collected weighings, intact/segregated status, origin and composition, stock disposition, recipient and actual treatment gate | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_waste_tags | operate_timing_lines | timing_waste_tags | Traceable order or supplier record | Sorted net mass or measured item-to-mass basis, type, transfer docket, physical recipient and treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_results_grid | reconcile_deliver_results | timing_results_grid | Interval meter or matched device state | Workspace site/start and end times, meter or measured load, activity and compute/office share, cloud coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_timing_hosting | reconcile_deliver_results | timing_hosting | Traceable order or supplier record | Provider, storage/transfer/log window, bytes and GB conversion, data location, contracts and incorporated utilities and retention coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | GB | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_accepted_race_results | reconcile_deliver_results | accepted_race_results | Traceable order or supplier record | Order, event, result revision and qualification, aggregate exclusions, first actual receipt timestamp and organizer acceptance timestamp, deviation and authorization | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_close | Accepted timing service packages | For a reconciled order, count the first closure at the later of qualified first handoff and evidenced acceptance. Keep a version/acceptance register. Include physically attributable deployment vehicle return and teardown due to that assignment even if the operational logs close after that gate. Link those logs once and disclose the chosen final cutoff and remaining estimated quantities. Carry opening pending activities plus new activities minus still-open closing activities once to final accepted or failed groups. | Order and order revision, cp_accepted_race_results, pending activity ledger, qualifying gate evidence and matched closure/deployment records | One reference item per eligible output and closed activity ledger | unsd-road-timing; huber-timing-service; huber-event-results |
| c_time | Raw reads and delivered results coverage | Match unique assigned tag/runner cohort and required point. Normalize time to the verified clock, timezone and wave. Chip elapsed is validated finish timestamp minus that runner's validated crossing of the start line. Gun elapsed is validated finish timestamp minus the assigned wave signal. Deduplicate repeated and primary/backup sightings within a documented same crossing; retain genuine laps/splits. Compare forced reassignments, missing starts/finishes and status flags with authorized resolution evidence. A missing timing point must remain a flag, not a fabricated time. | Roster mapping history, raw timestamped point and wave reads, clock and edge logs, approved backup evidence and race status | Package by category and status with distinct timing bases and nonidentifying exception counts | huber-timing-service; huber-timing-faq; huber-event-results |
| c_inventory | Bibs and inlays and their material dispositions | Reconcile opening stock plus receipts to closing stock, actually issued items, standalone defects and actual discarded stock. Use matched measured net mass for count-mass conversion and direct sorted weight or supported destination specific proportions for waste. Avoid taking a replacement bib out of the same stock twice and check returned unused and used damaged articles remain distinguishable. | cp_timing_bib_paper, cp_timing_uhf_inlay, cp_timing_waste_bib, cp_timing_waste_tags, stock and disposal logs | Closed counts and masses by documented fate | huber-timing-service; huber-timing-faq; chronotrack-timing-hardware |
| c_energy | Preparation, site and results energy | For a meter that can separate the service, use matching interval differences. For a non-metered branch use measured power for each observed state multiplied by recorded elapsed hours, summing state energies without overlapping a parent meter. Reconcile charging and stored-energy changes across periods. For any installed onsite generator instead of grid supply, record measured incoming fuel and physically applicable direct emissions as separate exchanges, with electricity measured as internal activity. | cp_timing_prep_grid, cp_timing_site_grid, cp_timing_results_grid, charge and power trace, any fuel supply and emissions evidence | Physical energy by carrier and covered scope | huber-timing-service; chronotrack-timing-hardware |
| c_normalize | All attributed inventory exchanges | After direct assignment, allocation and overlap removal, divide the closed cohort total of each exchange once by the number of qualifying accepted packages in the same cohort. When modeling one accepted assigned package use its own attributed total, with a disclosed consistent failure pool if applicable. A cohort with no verified positive qualifying count yields no per-package value. | Closed exchange totals, accepted package count, allocation and boundary records | Attributed exchange per reference flow | unsd-road-timing; huber-timing-service; huber-event-results |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_trace_order | Order release and privacy | Trace the agreed timing specification, change approvals, first actual handoff and independent organizer acceptance of declared coverage and exception status. Publish only non-identifying counts in the environmental data package. | Order, receipt, signoff or acceptance log, internal aggregate exception ledger |
| q_clock | Timing evidence and independent backup | Compare primary and backup timestamps, time origin and reference time synchronization for each required point or wave, and quantify material blind spots. Do not imply a vendor guarantee for the event. | Matched log excerpts or aggregate checks, configuration and calibration evidence |
| q_actual | Meters, deployments and downstream routing | Retain source-specific measurements or defensible measured substitutes with same-period and same-technology coverage. Disclose unresolved routes and inferred shares and sensitivity. No published device mass, run time or event participant total serves as a default resource coefficient. | Contracts, weights, wear/time and recharge logs and checks, treatment receipts or disclosed scenario |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_count | Reference and scope | Check unique output, contractual scope and both gate records. Keep chip and gun times, repeated tag sightings, cancelled or incomplete jobs, public publications and later corrections separate from output count. Do not infer acceptance from the vendor case. Document independent share of each accepted scope if counted separately. | unsd-road-timing; huber-timing-faq; huber-event-results |
| v_balance | Activity, physical supply and allocation | Check opening/closing stocks and batteries, original service cohort closure and total coverage of allocated drivers. Check asset lifetime usage, actual energy/charge alignment, travel, matching disposal, and supplier overlap. Flag unverified items before comparing results. | huber-timing-service; chronotrack-timing-hardware |
| v_compare | Comparability and disclosed limits | Compare only packages with materially compatible race/load conditions, timing points, redundancy, deliverables, quality and boundary. Where races vary materially stratify instead of averaging without support. Report missing compatible flow identities and activity records, and preserve study dependence of actual technology and power. | unsd-road-timing; huber-timing-service; huber-timing-faq; huber-event-results; chronotrack-timing-hardware |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process of a contracted road running electronic timing service through accepted results. |
| downstream_use | Link one qualified results package into a compatible organizer event model as a purchased support service. |
| required_metadata | Order coverage, site and circuit, timing specifications and actual device arrangement, accepted version and two closure records, stock and event-period inventory with allocation and uncertainties. |
| required_quality_disclosure | Actual versus modelled technology and energy, treatment and supplier boundary, deviations and positive count, unbound dataset identities and limitations of comparison. |
| allowed_use | Defined contracted passive disposable-UHF road running timing and organizer-accepted reconciled results. |
| excluded_use | Public leaderboard alone, equipment rental, general race organization, judging, participation and separate continuing hosting. |
| update_trigger | Different primary tag route, change of timing or scope and output gate, substantial change of device, utility, travel or hosting service. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-road-timing | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 529, subclass 96620](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Includes timekeepers and distinguishes sporting equipment rental. Road running passive-UHF results is the specified subset. |
| huber-timing-service | literature | [Huber Timing, Services We Provide and Our Timing System](https://www.hubertiming.com/race/services) | Operator's passive tag preparation, line equipment, backup and live upload offering. No actual customer acceptance, event quantities or life assumed. |
| huber-timing-faq | extension_guidance | [Huber Timing, Runner FAQ, missing results, worn bib, chip and gun time, passive-UHF mechanism](https://www.hubertiming.com/runners/faq) | Operator's distinction between roster/bib errors, missed reads and timing bases. No common accuracy or duration factor applied. |
| huber-event-results | literature | [Huber Timing, 2025 MLK Dream Run results summary, event/distances and chip/gun field headers](https://www.hubertiming.com/results/summary/2025MLK) | Observed event and results structure only. Customer acceptance, inventory and readiness or return records require primary order and site logs. |
| chronotrack-timing-hardware | literature | [ChronoTrack, Hardware, PRO2, FlashPoint, Timing Mats and Timing Tags](https://chronotrack.com/hardware/) | Manufacturer examples of mains/battery supply, clock sync, side antennas, mats and distinct tag types. No numeric specs or evidence of make/model at the example race adopted. |
