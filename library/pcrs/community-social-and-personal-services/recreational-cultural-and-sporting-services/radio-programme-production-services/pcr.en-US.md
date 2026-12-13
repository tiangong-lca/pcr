---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.radio-programme-production-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Commissioned prerecorded factual radio programme production

## 1. Scope and Applicability

This PCR covers a factual radio episode commissioned by a broadcaster before production and delivered as a completed prerecorded programme. The producer researches and structures the story, captures or commissions speech and relevant actuality, scripts presenter links, assembles contributions as an editorial whole, and delivers the technically approved version. Independent producer Falling Tree lists factual programmes aired on BBC Radio 4. Radio 4's factual commissioning brief invites independent producers and specifies programme formats. Baume's field research at the BBC documents how the researcher, producer, presenter, editor and studio manager contribute to a complete current-affairs documentary. (`falling-tree-radio`, `bbc-radio4-factual-2024`, `baume-radio-workflow-2018`)

The frozen CPC notes include recorded programmes under 96122 and also mention prerecorded radio programming under 96111 sound recording services. For this PCR, select the contract deliverable and actor boundary. Apply the whole-programme scope to the commissioned episode with editorial responsibility. A separately purchased recording session can supply a component with its own activity record. Use one physical inventory for overlapping activities. Exclude standalone sound conversion or music tracking, live-event or live-broadcast recording, copyright assets produced without contract for outright sale, independent music or sound-recording originals, standalone component editing, transmitter operation, platform distribution and listening. A licensed recording used in the finished programme remains a distinguishable input. (`unsd-cpc3-factual-radio`, `bbc-radio-energy-2020`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.radio-programme-production-services |
| classification_refs | CPC 3.0 96122, narrower |
| covered_products | Contracted editorial production of a prerecorded complete factual radio episode for a broadcaster |
| excluded_products | Standalone sound recording, post-production alone, radio originals produced without a contract for outright sale, live production, podcast-only production, transmission, distribution and listening |
| representative_product | One commissioned radio documentary episode combining recorded interviews, narration and selected actuality |
| production_route | Editorial development → interviews and narration → content assembly, mix and checks → first successful delivery and acceptance |
| market_state | Completed factual programme production service with confirmed first broadcaster handoff and contractual acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce and initially deliver the complete commissioned prerecorded factual radio episode |
| How much | One delivered and accepted editorial episode including its required documentation and deliverable files |
| How well | Actual commissioning specification for editorial content, intelligibility, technical file format, duration, language and programme metadata |
| How long or cycle | From commissioned programme-specific development through both first successful delivery and acceptance, including contributing re-recordings and revisions |
| reference_flow_link | `accepted_radio_episode` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commissioned factual radio episode production service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | commissioning and episode IDs; broadcaster and programme format; principal running time and edit version; language and deliverable file list; interview and actuality capture and studio/remote route; audio encoding and channels and sample rate and agreed technical acceptance criteria; credits and rights or source register scope; assigned sites and activity window; contracted supplier boundaries; first successful delivery and actual acceptance dates |

Count independently specified, delivered and accepted editorial episodes. Identify series, episode and version separately. Preview mixes, shortened versions included under the same acceptance, corrected files, repeat transmissions, production hours, minutes of material and listener-hours are not extra outputs. When a commission packages multiple episodes, attribute shared pilot, reporting and production activity with an episode ledger before dividing the compatible study population.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `episode_count` | reference product | Number of items | item | Count unique qualifying episode IDs through cp_episode. Require proof of accepted version and first successful delivery. Retakes, rejected cuts and remedial transfers belonging to an accepted episode remain in its numerator. |
| `actual_power` | office, studio, location and finishing meters | Energy | MJ | Preserve source region, voltage, interval reading and circuit. Convert attributable kWh to MJ by multiplying by 3.6. Record charger input once and keep grid electricity, other supply and direct fuel distinct. |
| `duration_roles` | shared rooms, recording and editing equipment | Time | h | Use synchronized timestamps for occupied, active and idle device times, preserving declared location and actual activity. Agreed running time is a technical qualifier, not a measured load or allocation driver by default. |
| `digital_workload` | commissioned transcript, storage and transfer | Workload-specific property | h, GB·h or GB | Preserve service time, retained capacity-time and transferred data separately. These workload units do not supply provider energy intensity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified commissioned factual episode and research or development applicable to the contracted production, with earlier materials and reusable infrastructure disclosed |
| starting_condition_role | foreground_start |
| product_classification_scope | Prerecorded programme assembly and broadcaster delivery under contract, including attributable project support until acceptance and first successful delivery have both occurred |
| recursive_input_rule | Use a versioned supplier or source inventory for purchased recording, licensed audio and other inputs where supported. Internal interview, link and actuality recording enter as foreground operations once, with their contributors and variants linked to the episode. |
| upstream_dataset_requirement | Match electricity, travel, room operation, consumables, reusable equipment, purchased production, external digital processing and actual treatment to route, period, units, supplier and site. |
| disclosure | Distinguish commissioner, producer, location personnel, studio/remote provider and delivery actor scope. Declare what was commissioned, episode population, consent/rights scope, editing and technical criteria, missing data and endpoint dates. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `build_episode` | Eligible commissioned episode | Include factual research, pre-interviews, sourcing and permissions, travel attributable to reporting, setup, interviews, actuality, narration and retakes. Include transcribing as used, selection, writing links, assembling and mixing, rights and editorial checks, technical checks, corrections and delivery activity. | bbc-radio4-factual-2024, baume-radio-workflow-2018, bbc-radio-technical-2019 |
| `include_support` | Real activities and resources | Include attributable office, studio and remote-side support, occupied and standby electricity, required workspace heating/ventilation, equipment preparation and asset shares, crew/contributor travel required by production, actually used materials, e-waste and other flows. Screen physical releases and fuel by species and route. Identify directly provided client or broadcaster resources as well as billed work. | baume-radio-workflow-2018, doe-metering-2010, ec-pef-allocation-2021 |
| `avoid_stage_overlap` | A source clip, supplier or agency partly overlaps programme work | Trace the actor and version of each component. In-house capture carries its actual load. A separately delivered clip or studio booking may include an upstream inventory with a supported share; reconcile it against locally measured utilities, equipment, travel and editing to avoid duplication. Exclude licence price as a physical burden driver. | unsd-cpc3-factual-radio, ec-pef-allocation-2021 |
| `close_episode` | Delivery and acceptance | Record successful first handoff and actual acceptance separately. Include storage, file resend, review and support between dates regardless of order. Separate long-term archive after both endpoints, scheduling for transmission, station playout, network transmission, programme distribution and listener equipment. | bbc-radio-technical-2019, bbc-radio-energy-2020 |

## 6. Process Inventory Structure

Use one atomic exchange for each physical product, waste, emission or distinguishable purchased service. Add separate quantities for actual off-site contributor operations, contracted journeys, alternative fuel and utility carriers, storage media, workforce support, specific consumables, waste routes and facility or refrigerant releases where present. Missing or bundled evidence must be recorded. Carbon attributed to an upstream process stays in that upstream inventory.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `develop_episode` | Research story and commission contributions | required | Episode-specific editorial brief, research and planning | foreground_production | per reference flow |
| `record_contributions` | Record interviews, actuality and presenter speech | required | Actual field, controlled studio or remote recording plus retries | foreground_production | per reference flow |
| `assemble_episode` | Edit, assemble, mix and verify the programme | required | Actual transcription, editorial assembly and technical delivery preparation | foreground_production | per reference flow |
| `handoff_episode` | Complete first delivery and acceptance | required | Actual support and corrections until both events complete | foreground_production | per reference flow |

### Process: Research story and commission contributions (`develop_episode`)

#### Inputs

##### Product flows

###### Alternating current (`research_electricity`)

Assign actual research workspace electricity and equipment loads to episode-specific planning hours and shared conditioned workspace. Reconcile the circuit against other stages.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: doe-metering-2010

###### Uncoated office copy paper (`research_print_paper`)

If research logs, scripts or review transcripts were printed, record actual issued paper using traceable stock weight or grade-specific mass per sheet.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: baume-radio-workflow-2018

### Process: Record interviews, actuality and presenter speech (`record_contributions`)

#### Inputs

##### Product flows

###### Alternating current (`capture_electricity`)

Measure the attributable studio or field recorder, room ventilation, monitoring and portable charger load, including retakes. Account for attributable remote-contributor load with supplier or device evidence, once.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: doe-metering-2010

###### Passenger rail transport service (`interview_train`)

If rail was used for field reporting or arranged contributor travel, match actual riders to trip segments and ticket records. Select an appropriate rail inventory for each attributable journey.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger-distance / person·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: ec-pef-allocation-2021

###### Petrol passenger-car transport service (`interview_car`)

If bought for this vehicle type, record actual passengers, shared legs, distances and return conditions. Use direct vehicle fuel, charging and vehicle share instead when that leg is producer-operated.

- Selected flow: Petrol passenger-car transport service
- Flow property / unit: Passenger-distance / person·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: ec-pef-allocation-2021

###### Condenser microphone (`field_microphone`)

For each deployed microphone, allocate its device inventory over comparable setup and capture time throughout its supported lifetime. Confirm any inclusion in a recording kit inventory.

- Selected flow: Condenser microphone
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Portable digital audio recorder (`portable_recorder`)

Identify the actual recorder used for interviews or actuality. Allocate based on usage logs including relevant retakes, with other projects in its lifetime denominator.

- Selected flow: Portable digital audio recorder
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### USB digital audio interface (`studio_interface`)

If used for studio speech or remote contribution, link its supported lifetime share and reconcile all episodes taking a share of the physical asset.

- Selected flow: USB digital audio interface
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Contracted spoken-word studio recording session service (`outsourced_radio_capture`)

If a separate studio contributes a recording, verify actual hours and coverage of personnel, power and equipment. Link one supplier inventory for overlapping operations.

- Selected flow: Contracted spoken-word studio recording session service
- Flow property / unit: Service time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: baume-radio-workflow-2018

### Process: Edit, assemble, mix and verify the programme (`assemble_episode`)

#### Inputs

##### Product flows

###### Alternating current (`edit_electricity`)

Include local ingest, audition, transcription compute, waveform editing, mix and re-render electricity once. Verify supplier coverage of attributable work where external processing occurred.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: doe-metering-2010

###### Digital audio workstation computer (`audio_edit_workstation`)

Reconcile serial-specific use across planning, recording, mixing and handoff. Match equipment manufacture, maintenance and retirement without duplicating embedded parts or disposal.

- Selected flow: Digital audio workstation computer
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: ec-pef-allocation-2021

###### Licensed archival radio interview excerpt (`archive_audio_excerpt`)

Identify programme, exact excerpt limits and source version if used. Match attributable production evidence and separate subsequent reuse.

- Selected flow: Licensed archival radio interview excerpt
- Flow property / unit: Count / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: baume-radio-workflow-2018

###### Purchased audio transcription service (`commissioned_transcription`)

For externally transcribed source recordings, collect actual service workload and provider boundary. When automatic transcription is hosted, cover the compatible electricity and infrastructure portion once.

- Selected flow: Purchased audio transcription service
- Flow property / unit: Service time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: baume-radio-workflow-2018

#### Outputs

##### Waste flows

###### Office copy paper waste (`discarded_scripts`)

If generated, weigh discarded scripts and alignment transcripts by batch, identify reuse, recycling or real treatment, and reconcile issued stock.

- Selected flow: Office copy paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: ec-pef-allocation-2021

### Process: Complete first delivery and acceptance (`handoff_episode`)

#### Inputs

##### Product flows

###### Alternating current (`handoff_electricity`)

Attribute actual local validation, buffering, upload and repeated delivery through both first success and acceptance. Reconcile overlap with editing or office circuits.

- Selected flow: Alternating current
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: doe-metering-2010

###### Hosted audio-file storage service (`programme_storage`)

If external hosting is used, record actual service regions, required replicas, retained capacity and time until both first delivery and acceptance. Track only physical service present.

- Selected flow: Hosted audio-file storage service
- Flow property / unit: Capacity-time / GB·h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: bbc-radio-technical-2019

###### Managed digital audio-file transfer service (`programme_transfer`)

Record separate actual managed first handoff and retry data. Specify the unit convention and reconcile whether hosted storage already covers that traffic.

- Selected flow: Managed digital audio-file transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: bbc-radio-technical-2019

#### Outputs

##### Product flows

###### Completed commissioned factual radio episode production service (`accepted_radio_episode`)

Verify the complete contracted file package and unique programme episode ID through both recorded delivery and acceptance.

- Selected flow: Completed commissioned factual radio episode production service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_episode`
- Sources: bbc-radio4-factual-2024

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_episode` | Research, field trip or recording supplies more than one episode | Assign usable and rejected work first to the originating episode, report or session. For reused interviews or series research, attribute a single pooled amount across benefiting episodes and independent outputs using recorded interview/assembly effort or verified other physical relationship. Check the evidence for the chosen driver and report cancelled and unassigned loads. | baume-radio-workflow-2018, ec-pef-allocation-2021 |
| `partition_digital_and_room` | A studio, workstation, storage space or purchased package serves several stages or producers | Partition independently metered or traceable actor and stage activity first. Use measured device-mode power times actual time for mixed loads, and conditioned area-time only for demonstrably comparable room demand. Reconcile standby and other users against the whole period. For hosted services partition capacity-time or measured allocated computation, and resolve any overlap with network or local equipment. | doe-metering-2010, ec-pef-allocation-2021 |
| `asset_conservation` | Shared capture, editing or facility hardware | Allocate matching physical production, maintenance and actual retirement inventory using the same supported lifetime activity driver for numerator and denominator. Include non-episode uses and previously assigned and remaining shares, identifying uncertainty explicitly. Link the overlapping equipment portion once whether owned, hired or supplied with an outside service. | ec-pef-allocation-2021 |
| `output_and_ongoing_use` | Different required formats or later exploitation | The commissioned principal edition, sound versions and first-delivery documentation together represent one episode. Independently commissioned re-editing or independently marketed originals are separate scopes. Audio rights, prices and later impressions do not determine allocation. Carry inherited episode operations once by identity. | unsd-cpc3-factual-radio, bbc-radio-technical-2019 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_episode` | handoff_episode | reference service count | commissioned episode, programme file list and acceptance log | unique series/episode and version, approved criteria, principal duration, contributors, pending/cancelled flag, first delivery and acceptance timestamps | Join commissioner brief, published production log and dated positive evidence of receipt and editorial/technical acceptance. Reconcile changes by ID and retain the later cutoff. | item | each commissioning, version and acceptance | full episode activity through both events | broadcaster and actual producer/supplier boundary | per reference flow | signed or logged acceptance, delivered file checksum or verified manifest |
| `cp_power` | record_contributions | electricity and controlled workspace loads | interval energy and device-state ledgers | meter and parent, interval and time reference, kWh, circuit, voltage and supply, device power, active/idle time, occupied area, battery charge source | Measure studio/office/IT circuits and supporting services. Record field charger draw at its source. When submetering is infeasible use validated state power and time, then reconcile disjoint assignments and standby against parent meters. | kWh, kW, h, m²·h | each interval and activity | all stages and complete shared-meter intervals, including waiting and retakes before closure | local facilities, field charging and actual remote end | per reference flow | meter map, billing, calibrated measurement, stage and room timetable |
| `cp_trip` | record_contributions | field reporting and contributor travel | tickets, travel and asset ledger | actor, segment ID, purpose, passenger mode and numbers, distance, observed occupancy, provider or fuel coverage, allocation and returns | Identify actual journeys from production log and booking receipts. Record client-paid travel if caused by the commission. Distinguish bought transport, producer-operated vehicle and shared legs not solely for this project. | km, person·km or verified vehicle unit | each ordered or observed leg | development, capture and remedial activities | interview, scout and contributor routes | per reference flow | ticket, journey statement, route and occupancy proof |
| `cp_asset` | record_contributions | reusable apparatus and fit-out | serial-level activity and retirement records | model/serial, sites, stage-use or conditioned area-time, supported life activity, predicted and actual usage, other users, maintenance and retirement boundary | Link actual asset inventory, log allocation across all projects, and account for owned, hired or supplier-provided devices in one asset ledger. Reconcile retirement with asset or waste inventory. | item, h, m²·h | each use, service and retirement event | actual lifetime or supported forecast reconciled to usage | office, field, studio, edit suite, remote end | per reference flow | asset register, operator/session logs, documented lifetime and treatment |
| `cp_supplier` | assemble_episode | purchased sessions, transcripts and existing audio | contract, source inventory and attribution record | supplier/actor, work package and component ID, source and rights, scope, work and file version, declared equipment/power/travel, actual workload, overlap | Verify supply and original content provenance. Link either the compatible supplier inventory or its demonstrated activity inputs. Match time and boundary to producer-specific work and record documented unresolved component shares. | h, item or verified workload unit | each purchase and changed source | all contracted work that contributes to episode | studios, media suppliers and remote workloads | per reference flow | invoice/scope, source manifest, component evidence and service-level inventory |
| `cp_material` | develop_episode | paper and other specific physical flows | stock and treatment records | batch and grade, issued, returned, reused and discarded quantities, mass basis, treatment actor and destination | Match actual ordered/issued paper and other materials to episode or physical driver. Weigh or use confirmed grade mass and reconcile actual site stock, suppliers and treatment. | kg or exchange-specific physical unit | each issue, return and discard | editing/production and allocated treatment | occupied facilities and actual treatment destination | per reference flow | change in stock, scales or supplier evidence, treatment documents |
| `cp_delivery` | handoff_episode | attributable digital custody and first transfer | provider workload and delivered file history | actual agreed file ID and bytes, upload and resend events, storage intervals, copies, delivery and acceptance time, provider boundary | Use measured file/workload and retention logs. Check network and storage supplier divisions against local IT. Retain retries and revisions until both milestones, then separate continuing archive. | GB or GB·h | each handoff, retry and custody interval | creation-file operations through later endpoint | local workstation, provider storage and transfer network | per reference flow | file/checksum list, service log, digital delivery and acceptance record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_episode` | all inventory rows | Sum attributable exchange quantities for matched complete production cycles and divide by N, the distinct count of delivered and accepted episodes in that same comparable study group. N must be positive. A single qualifying episode gives N = 1. Assign all failed takes and revisions to their commissioning ID. Separately disclose stand-alone incomplete productions and allocate a shared unsuccessful-work pool only on a documented physical basis. | cp_episode, matched resource and attribution ledger | exchange quantity per reference flow | ec-pef-allocation-2021 |
| `attribute_power` | research_electricity, capture_electricity, edit_electricity, handoff_electricity | Segment by timestamps and stage. Subtract disjoint measured child loads from each parent interval. Allocate the residual using verified measured load, runtime weighted by measured state power or a comparable conditioned-space driver. Reconcile all uses and standby before normalizing. Sum attributable kWh × 3.6 MJ/kWh and apply normalize_episode. | cp_power, stage and meter reconciliation | stage MJ per reference flow | doe-metering-2010, ec-pef-allocation-2021, nist-si-energy |
| `allocate_device_life` | field_microphone, portable_recorder, studio_interface, audio_edit_workstation | Multiply represented physical asset count, mass or matching inventory by episode-attributable activity divided by estimated or measured whole-lifetime productive activity in the same unit. Include all services and uses. Record already assigned, remaining and unresolved portions whose sum equals one. Review replacements or early retirement and estimate sensitivity before normalize_episode. | cp_asset, matching asset and supplier coverage | physical asset equivalents per reference flow | ec-pef-allocation-2021 |
| `resolve_travel` | interview_train, interview_car | Add each attributable leg distance multiplied by eligible actual passengers where using bought passenger travel. Distinguish supplier transport inventory from fuel/charging and vehicle production in producer-operated legs, with physical shares across joint uses. Reconcile actual travel IDs before normalize_episode. | cp_trip, matching vehicle/transport inventory | attributable passenger-distance or vehicle resource per reference flow | ec-pef-allocation-2021 |
| `measure_delivery_workload` | programme_storage, programme_transfer | Integrate allocated retained capacity across actual custody hours and independently sum verified transfer bytes including retries. Declare decimal or binary convention. Use matching hosting and transport inventory boundaries once and apply normalize_episode to each workload separately. | cp_delivery, cp_episode, supplier coverage | GB·h or GB per reference flow | bbc-radio-technical-2019, ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_episodes` | Reference and stage boundaries | Reconcile lease/session activity, source versions, episode IDs, actual handoff and acceptance. Keep revisions, story leads dropped and stage allocations in the producer ledger. | accepted programme manifest, commissioning brief, stage and version log |
| `dq_meter_routes` | Utilities and journeys | Validate circuit, intervals, use-state power, series shares and travel legs. Distinguish activity absence from unavailable records. Declare geographic and technology relevance. | meter and supplier details, travel bookings, load-state check, residual reconciliation |
| `dq_assets` | Assets and suppliers | Match asset configuration, service scope, represented quantities, replacement, remaining shares and retirement. Sensitize materially forecast lifetime values. | inventory source, actual device registers, user and retirement evidence |
| `dq_handoff` | Programme files and external providers | Use the actual commissioned technical and editorial criteria. Check file metadata and intelligibility under actual delivery requirements, log all retries and justify supplier coverage. | technical review, programme and component manifest, receipt proof |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible` | Scope of commissioned product | Require pre-existing commissioning and factual programme-level assembly. Reject recording-only, own-account asset for outright sale, podcast-only and downstream broadcasting records for this reference. | unsd-cpc3-factual-radio, bbc-radio4-factual-2024 |
| `validate_completion` | Quantitative reference | Reject zero or duplicated accepted episode counts, unmatched files or dates, missed retakes and runtime/listener metric denominators. Check actual completion of first delivery and acceptance. | bbc-radio-technical-2019 |
| `validate_attribution` | Inventory consistency | Reject unbalanced meter residuals, duplicate trips and supplier components, unsupported lifetime ratios and incompatible units. Require one physical identity and compatible units for each deployed row. | doe-metering-2010, ec-pef-allocation-2021 |
| `validate_unknown` | Complete result claim | Mark incomplete where material records, supplier scope, comparability evidence or allocation remain unresolved. Direct emissions, fuel and waste need evidence when active. Negative results require demonstrated correction or valid modelling basis. | ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process inventory for one commissioned prerecorded factual radio episode production service |
| downstream_use | Link once into a broadcaster, programme or listening study using documented overlap boundaries |
| allowed_use | Compare similar factual radio formats with aligned creative, capture, audience-independent deliverable and acceptance scope |
| excluded_use | Model broadcasting distribution/listening, original property rights sale, recording-only, live or podcast-only work |
| required_metadata | Reference qualifiers, actor/stage responsibility, episode identification and completion window, route and declared foreground collection provenance |
| required_quality_disclosure | Measured and estimated shares, data gaps, retake/stopped job handling, asset life sensitivity and supplier coverage |
| update_trigger | Revised brief or episode format, remote/capture method, supplier, device profile, production locations or agreed delivery interface |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-factual-radio | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 521–522, 96111–96113 and 96122–96123. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Recorded programme scope, overlapping recording activities and the commissioned/original boundary |
| falling-tree-radio | literature | Falling Tree Productions, Listen/Recent and Series. https://www.fallingtree.co.uk/ | Actual factual radio production, including Into the Ether on BBC Radio 4 |
| bbc-radio4-factual-2024 | official_guidance | BBC Radio 4 Factual Commissioning Brief, Spring 2024, Sections B and D, PDF pp. 5–6 and 26. https://downloads.bbc.co.uk/radio/commissioning/R4_Factual_Commissioning_Brief_-_spring_2024_updatedv1.pdf | Fact-based broadcast commissioning and independent producer participation, with actual episode-specific brief required |
| baume-radio-workflow-2018 | literature | Chris Baume, Semantic Audio Tools for Radio Production (2018), §§3.2.3.1–3.2.3.3, The Report. https://chrisbaume.github.io/thesis/ | Observed documentary research, interview, presenter, edit, assembly and studio responsibilities. No resource quantities prescribed. |
| bbc-radio-technical-2019 | official_guidance | BBC Radio Technical Specification v1.5 draft, 28 July 2019, PDF pp. 2 and 5–6, Summary of Requirements and §3.1 File Format. https://downloads.bbc.co.uk/radio/commissioning/TechnicalSpecificationRadio.pdf | Historical examples of broadcaster acceptance fields and commissioned file handoff, not universal settings |
| bbc-radio-energy-2020 | literature | Fletcher and Chandaria, The Energy Footprint of BBC Radio Services, BBC R&D WHP393 (2020), §1.3 Scope, printed p. 3 (PDF p. 10). https://downloads.bbc.co.uk/rd/pubs/whp/whp-pdf-files/WHP393.pdf | Distinct downstream preparation, distribution and listening study excludes content production. No numerical reuse. |
| doe-metering-2010 | official_guidance | US DOE FEMP, Operations & Maintenance Best Practices Guide, release 3.0 (2010), Chapter 8 §§8.4.5, 8.5.1 and 8.8. https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf | Parent and circuit meter hierarchy, end-use and resource metering, and planning |
| ec-pef-allocation-2021 | official_guidance | Commission Recommendation (EU) 2021/2279 Annex I, §§3.2.1, 4.4.4 and 4.5, corrected PDF pp. 32, 59 and 87. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Service functional unit, capital relevance and subdivision/physical allocation hierarchy. No radio-specific defaults. |
| nist-si-energy | standard | NIST SP 811, Appendix B.9, Energy (includes Work). https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | Exact conversion from kWh to MJ |
