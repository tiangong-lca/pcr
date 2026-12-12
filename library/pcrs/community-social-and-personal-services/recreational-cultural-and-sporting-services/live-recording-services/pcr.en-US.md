---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.live-recording-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-location multitrack audio recording of public concerts

## 1. Scope and Applicability

Apply this PCR to a commissioned, audio-only service recording one declared public concert performance window at its venue. The contractor operates the recording chain, verifies the synchronized native multitrack WAV files and delivers the accepted package on agreed removable digital media. The route includes separately attributable capture from a venue signal split or dedicated microphones, line and sound checks, recording, monitored file close, verification and offline handoff. Examples include a venue operator's actual concert recording with an isolated stage split and raw-file delivery and a music venue’s separately offered unmixed multitrack service with artist-supplied flash media. A hardware manual illustrates a mains-powered field rig recording to a card. Contract scope, technical settings and all quantities are site-specific. [Sources: `unsd-cpc3-live-recording-2025`; `hideaway-venue-capture`; `holding-venue-handoff`; `zoom-l20-capture`]

The CPC subclass includes other on-location public-event recording and recording live radio inside a studio. This PCR covers the stated concert route only. Non-live studio recording, self-operated equipment hire, live programme production and broadcast transmission are outside its scope. Staging the concert, PA amplification for the audience, audience travel, video capture, editorial mixing/mastering, later copying or distribution, and exploitation of the sound recording original are outside the service output. Scope separation applies even when one supplier invoices more than one activity. When the same raw files become an input to a recording original, the underlying capture inventory is traced once. [Sources: `unsd-cpc3-live-recording-2025`; `holding-venue-handoff`; `eu-pef-annex-i`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.live-recording-services |
| classification_refs | CPC 3.0 96112, Live recording services; narrower commissioned on-location public concert capture |
| covered_products | Operated digital multitrack audio capture of a contracted public concert window, checked native WAV package delivered on agreed removable digital media |
| excluded_products | Non-live studio work, studio live radio, unsupported equipment rental, performance/staging and audience PA, video or broadcast production, editorial post-production, sound-recording-original rights and later duplication |
| representative_product | One accepted recording service for one contracted public concert performance window |
| production_route | Define scope and patch plan → mobilize and soundcheck → capture and preserve multitracks → verify files and hand off approved media |
| market_state | Contracted location recording completed with independently identifiable client acceptance and initial handoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Capture and deliver the synchronized native multitrack WAV package for the contracted public concert window |
| How much | One accepted recording service for one defined window at one concert and venue |
| How well | Cover the agreed time window and channels; verify alignment, continuity, file integrity, playable format and documented acceptance against the contract |
| How long or cycle | Actual mobilization and setup through capture, strike, verification and first agreed delivery/acceptance, including attributable attempts and rework |
| reference_flow_link | `accepted_live_capture` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted on-location public concert multitrack recording service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | work order and service ID; public concert and venue; performance date and capture window with pauses; contracted coverage and duration; track and channel map; signal split or dedicated pickup; native format and sample rate and bit depth; sync reference and tolerance; discontinuity and recovery status; package checksum manifest; first delivery and acceptance dates; media route and ownership; recording and verification locations and electricity and provider boundary; asset and transport and venue allocation scope |

Service acceptance and initial delivery both must be demonstrated. A redundant recorder, an alternate take, a second copy, an individual track or a licence is insufficient evidence of another completed service. Compare only packages of matching performance scope, quality, coverage, route and delivery. Captured duration, channel-hours and bytes describe the service. None replaces the accepted-service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items | item | Count the one accepted commissioned package against cp_accept. Do not count the channels, file segments or media carriers separately. |
| `electricity_basis` | venue_electricity; verification_electricity | Energy | kWh | Collect physical input energy by source and stage. Convert kWh to MJ by multiplying by 3.6 if needed for dataset linkage. Separate accounting for wall input and downstream battery output is for reconciliation; charge and loss enter the inventory once. |
| `journey_basis` | capture_van; crew_rail | Distance | vehicle-km; passenger-km | Preserve mode-specific denominator. Multiply actual rail distance by recorded attributable passengers. Vehicle-km represents the whole attributable van movement, including actual empty legs. Use tonne-km only for a matching separate freight provider and evidenced attributed mass-distance. |
| `media_basis` | delivery_usb; recorder_card; spent_recorder_card | Number of items or measured mass | item; kg | Use actual issued units and route; convert waste units to kg using a verified model-specific mass or tared weighing. File bytes or advertised storage capacity cannot establish media mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A contracted live public concert capture plan exists with the venue, performance window, patch list and agreed raw package; mobilization and physical setup begin under the recording service |
| starting_condition_role | foreground_start |
| product_classification_scope | On-location, operated audio recording of a live public concert; one accepted raw multitrack package supplied on the agreed physical digital media |
| recursive_input_rule | Trace recording gear, electricity, consumables, transport, outsourced verification and delivery to the provider; attribute shared venue/PA inputs only where a physical capture share exists; transmit the underlying capture inventory once into any linked original |
| upstream_dataset_requirement | Match energy supply, actual transport mode, capture assets and media, provider operations and waste treatment by configuration, boundary, geography and declared period |
| disclosure | Venue and provider roles, shared signal path, active/retry/backup schedule, media ownership, all actual acceptance and delivery endpoints, attributable travel and equipment, exclusions and upstream gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_window` | setup and capture | Include equipment mobilization, line/soundcheck, warmup and standby, live capture, recording safety used, actual interruption and substitution work, safe file close, strike and return. Retain an explicit distinction between contracted live coverage and rehearsal or subsequent studio replacement. | unsd-cpc3-live-recording-2025; hideaway-venue-capture; zoom-l20-capture |
| `boundary_signal` | recording and PA | Draw the recording, PA and audience-support signal and power boundaries. Attribute dedicated split/isolated chain, routing, monitoring and capture supplies directly. Include shared equipment or power only where physically attributable and reconcile with the event inventory. | hideaway-venue-capture; eu-pef-annex-i |
| `boundary_acceptance` | verification and handoff | Include necessary temporary copies, copying or copying again to delivery media, verification, protective packaging, first agreed physical delivery and corrections until both acceptance and delivery are complete. Record the later of these timestamps and retain any processing or storage between them. Archiving after both first successful delivery and acceptance are complete is separate, as are editorial mixing, mastering and later distribution. | holding-venue-handoff; academy-delivery-2025 |
| `boundary_assets` | gear, support and residues | Include relevant used shares of gear manufacture, preparation, service support, maintenance, recovery and retirement, and actual operator/provider travel and waste. Track existing client-supplied delivery media and temporary media by actual use. Do not count duplicated provider logistics or equipment inventories. Add one specific row per material present exchange. | eu-pef-annex-i; zoom-l20-capture |
| `boundary_original` | reused recordings | Record the same underlying capture once and link it as an input/component where an original is subsequently assessed. Do not count performance production, an ownership or licence change, audiovisual capture, signal transmission or a later edited original as another unit of this service. | unsd-cpc3-live-recording-2025; holding-venue-handoff |

## 6. Process Inventory Structure

Use a single job ledger to link the input list, venue power, written media and handoff. Retain each real source, carrier, hardware asset and waste stream individually. Conditional cards illustrate identified physical exchanges. Screen the actual route for missing rows, including audio interfaces, phantom power within the metered chain, cabling/stands, batteries, expendables, courier transport and e-waste. Additional direct fuel or out-of-route flows must be recorded and eligibility reassessed when the declared route changes. Ordinary mains and rechargeable backup are within scope; standalone fuel generation is outside the declared variant. Supplier electricity and vehicle combustion remain in their linked provider inventories unless the foreground operator accounts for the underlying carrier and actual emissions itself.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| setup | Mobilize and verify the recording path | required | Actual loading, venue access, patch and line checks | foreground_production | per reference flow |
| capture | Capture the live contracted window | required | Powered synchronized multitrack capture and actual backup | foreground_production | per reference flow |
| handoff | Verify, duplicate for delivery and hand off | required | Native file coverage, integrity and first agreed media handoff and acceptance | foreground_production | per reference flow |
| support | Attribute used equipment, consumables and recovery | required | Actual used equipment lifecycle and conditional support, transport and waste | foreground_support | per reference flow |

### Process: Mobilize and verify the recording path (`setup`)

#### Inputs

##### Product flows

###### Transport by diesel light goods van (`capture_van`)

Apply only when a diesel light goods van actually moves people or equipment. Include induced empty parts and record occupants; separate other modes and fuels. Use a vehicle-kilometre inventory with matching vehicle and boundary.

- Selected flow: Transport by diesel light goods van
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable actual complete route in vehicle-km per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_routes`
- Sources: `eu-pef-annex-i`

###### Passenger rail transport (`crew_rail`)

Use for documented separate crew journeys by rail. Declare the actual train system and traction supply; avoid reusing mileage already included in another provider’s service.

- Selected flow: Passenger rail transport
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Sum associated passengers times verified distances per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_routes`
- Sources: `eu-pef-annex-i`

### Process: Capture the live contracted window (`capture`)

#### Inputs

##### Product flows

###### Low-voltage venue grid electricity (`venue_electricity`)

Meter the signal split, recording chain, monitoring, relevant setup, strike and standby equipment at the input boundary. Include attributable venue backup recharge at the same supply without adding battery output as a second electricity purchase.

- Selected flow: Low-voltage venue grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured attributable site electricity and standby per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_capture`
- Sources: `zoom-l20-capture`

###### Reusable SD recording memory card (`recorder_card`)

Attribute actual occupied working and safety card use, including card retries and retained media before delivery. A second card adds its own share but does not increase output.

- Selected flow: Reusable SD recording memory card
- Flow property / unit: Number of items / item
- Amount rule: Attributable card equivalents from tracked writes or retention and supported lifetime activity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_media_capture`
- Sources: `zoom-l20-capture`

### Process: Verify, duplicate for delivery and hand off (`handoff`)

#### Inputs

##### Product flows

###### Low-voltage verification-site grid electricity (`verification_electricity`)

Meter electricity for metadata work, file integrity checks, playback, copying and related storage through the later of first successful delivery and acceptance. Use this distinct supply row only when separately tracked; reconcile with venue electricity and charging.

- Selected flow: Low-voltage verification-site grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured electricity with any separate charging or retry coverage per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy_handoff`
- Sources: `eu-pef-annex-i`

###### USB flash drive for client handoff (`delivery_usb`)

Use when a USB flash drive is actually supplied. Verify ownership and reuse/return status. Retain new delivered media and used kit in separate ledger entries. For a different actual medium specify a separate exchange.

- Selected flow: USB flash drive for client handoff
- Flow property / unit: Number of items / item
- Amount rule: Actual new delivered units or evidenced shared-use equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_media_handoff`
- Sources: `holding-venue-handoff`

###### Corrugated cardboard shipping box (`delivery_box`)

When used for first delivery, weigh the actual box body; itemize the remaining individual packaging components separately. Record supplier packaging overlap and whether the medium was delivered without packaging.

- Selected flow: Corrugated cardboard shipping box
- Flow property / unit: Mass / kg
- Amount rule: Tared mass of attributed box material per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_media_handoff`
- Sources: `eu-pef-annex-i`

#### Outputs

##### Product flows

###### Accepted on-location public concert multitrack recording service (`accepted_live_capture`)

The commissioned performance window must be documented as completed, verified and delivered. The associated recording media and rights are not separate service counts.

- Selected flow: Accepted on-location public concert multitrack recording service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accept`
- Sources: `holding-venue-handoff`

### Process: Attribute used equipment, consumables and recovery (`support`)

#### Inputs

##### Product flows

###### Passive transformer-isolated audio signal splitter (`splitter_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using comparable deployed signal-channel hours or deployments; separate whole devices and nested components to prevent duplication.

- Selected flow: Passive transformer-isolated audio signal splitter
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `hideaway-venue-capture`

###### Condenser microphone (`condenser_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using comparable capture hours or deployments; record phantom electricity within recording metering; separate whole devices and nested components to prevent duplication.

- Selected flow: Condenser microphone
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `zoom-l20-capture`

###### Dynamic microphone (`dynamic_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using comparable capture hours or deployments; separate whole devices and nested components to prevent duplication.

- Selected flow: Dynamic microphone
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `zoom-l20-capture`

###### Balanced XLR microphone cable assembly (`xlr_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using comparable deployments or installed cable-hours if physically relevant; separate whole devices and nested components to prevent duplication.

- Selected flow: Balanced XLR microphone cable assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `zoom-l20-capture`

###### Microphone floor stand (`stand_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using comparable deployments; separate whole devices and nested components to prevent duplication.

- Selected flow: Microphone floor stand
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

###### Digital multitrack field audio recorder (`recorder_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using powered device hours including standby, tests and redundant capture; separate whole devices and nested components to prevent duplication.

- Selected flow: Digital multitrack field audio recorder
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `zoom-l20-capture`

###### Laptop audio verification workstation (`workstation_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using actual active and standby hours separately by duty; separate whole devices and nested components to prevent duplication.

- Selected flow: Laptop audio verification workstation
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `academy-delivery-2025`

###### External solid-state drive for temporary audio copies (`ssd_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using occupied storage activity and writes supported by the inventory driver; separate whole devices and nested components to prevent duplication.

- Selected flow: External solid-state drive for temporary audio copies
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `academy-delivery-2025`

###### Rechargeable lithium-ion field backup battery pack (`backup_pack_share`)

Apply for actual used equipment of this type. Attribute its matched durable inventory using actual charge throughput with sensitivity for time-based degradation and presence; separate whole devices and nested components to prevent duplication.

- Selected flow: Rechargeable lithium-ion field backup battery pack
- Flow property / unit: Number of items / item
- Amount rule: Attributable actual lifetime asset share in item equivalents per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

#### Outputs

##### Waste flows

###### Discarded SD recording memory card (`spent_recorder_card`)

Use verified card disposal or loss with documented treatment; no generic landfill or recycling assumption.

- Selected flow: Discarded SD recording memory card
- Flow property / unit: Mass / kg
- Amount rule: Actual treated or evidenced attributable waste quantity, recorded on the provider-compatible mass basis per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_media_support`
- Sources: `eu-pef-annex-i`

###### Retired digital multitrack audio recorder (`retired_recorder`)

Tie retirement to asset-specific actual or evidenced expected routing. Include a separate treatment exchange only where absent from linked asset or provider inventory.

- Selected flow: Retired digital multitrack audio recorder
- Flow property / unit: Mass / kg
- Amount rule: Net kg from the traceable retirement record, multiplied by the attributable lifetime share and divided by the number of accepted and delivered scoped services.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `eu-pef-annex-i`

###### Spent lithium-ion field battery pack (`spent_backup_pack`)

Document separately routed spent lithium-ion packs where used and retired; separate different chemistries and distance/treatment already included by providers.

- Selected flow: Spent lithium-ion field battery pack
- Flow property / unit: Mass / kg
- Amount rule: Net kg from the traceable retirement record, multiplied by the attributable lifetime share and divided by the number of accepted and delivered scoped services.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `eu-pef-annex-i`

###### Discarded corrugated cardboard box (`packaging_carton`)

Include only the actual discarded box in the service boundary, with its measured dry/as-received condition and treatment. A box handed over or returned intact remains in the material custody ledger.

- Selected flow: Discarded corrugated cardboard box
- Flow property / unit: Mass / kg
- Amount rule: Actual treated or evidenced attributable waste quantity, recorded on the provider-compatible mass basis per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_media_support`
- Sources: `eu-pef-annex-i`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_signal` | shared PA, capture, venue and verification | Subdivide dedicated meters, signal paths, device supply and provider tasks. Where inseparable, assign only channels, ports, active time or zoned use that explain the measured physical load; distinguish device idle power and induced load, documenting which use actually caused them. Reconcile recording, amplification, other functions and unassigned use to the same total with sensitivity for material shared fractions. Do not allocate audience PA, lighting or venue totals by ticket revenue, staff hours or simply event duration. | hideaway-venue-capture; eu-pef-annex-i |
| `allocate_accepted_package` | capture and handoff | Keep all service attempts, tests, safety recordings, transfers and identified losses with the applicable service job. For bundled activities, split measured exclusive work and attribute common work once by causal physical use across capture, broadcast and post-production. Multiple copies, backup devices and duplicated channel stems add burdens, never additional service counts. Failed or cancelled jobs consume resources and have no accepted output; assign their burdens where attributable to delivered work or reconcile broader study overhead separately. | holding-venue-handoff; academy-delivery-2025; eu-pef-annex-i |
| `allocate_assets` | each recorder, transducer, interface, cable, medium, storage device and backup supply | Reuse persistent asset ID and configuration. Select physical lifetime drivers such as comparable powered hours, deployment cycles, media writes/retention or battery throughput according to the burden and the asset. Use supported lifetime activity including other jobs, rentals, historical and remaining use. Record past plus current assigned fractions and remaining fraction summing to 1 per asset inventory; reconcile final cumulative share to 1 at retirement, update via recorded adjustments and retain uncertainty. An observation window only distributes its evidenced lifetime share. Count manufacture, maintenance, replacement and retirement once; provider totals and foreground asset rows cannot overlap. | eu-pef-annex-i |
| `allocate_routes` | travel and media | Directly trace dedicated crew, kit and delivery trips. Subdivide shared routes where possible; otherwise use the verified extra distance, actual occupancy and payload/capacity relationship appropriate to the selected provider inventory. Record empty returns where caused by the service and close shares to each route total. Crew carried by the already modelled van adds no second passenger inventory. For issued delivery media, allocate the actual new item or the share of a documented reusable medium, accounting for return. | holding-venue-handoff; eu-pef-annex-i |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_event_setup | setup | Contract, access, patch plan, line checks and actual setup attempts | Venue setup ledger | Job/venue ID, contract window, access and patch map, setup and line-check times, attempt and meter/rig IDs | Match each mobilization and line-check interval to the job and contracted signal boundary. Cross-link event log by job; preserve all setup attempts without treating one as accepted delivery. | min; channels | Open a record for each work order and log each mobilization, line/soundcheck and setup attempt. | Cover planning and access, mobilization, routing and setup checks through readiness for the contracted live recording, including failed checks and setup retries. | Actual performance venue and recording rig: access, patch and signal-split points, with the recording path marked relative to shared processing. | per reference flow | Contract/work order, cue sheet and verified patch plan showing the agreed signal and window; timestamped recorder or line-check logs linked to job, rig and setup attempts. |
| cp_event_capture | capture | Actual contracted recording and strike chronology, including interruptions and safety recordings | Actual capture and strike log | Job and recorder ID, live window, active channels, segment/time IDs, gaps, interruptions, safety recordings and strike time | Link each capture interval and safety event to the agreed patch/window. Track redundant takes as effort and keep acceptance in cp_accept. | min; channels | Log each live capture interval, segment and gap, interruption, recovery or safety-recording event; record each strike. | Cover the actual contracted live window and capture attempts from recording start through safe file close and strike, retaining aborted and recovered segments and backup use. | Actual performance venue and the rig, recorder and track inputs used for the contracted signal path. | per reference flow | Work order and cue sheet matched to the verified patch plan, timestamped recorder logs and track manifest; preserve evidence of missing, interrupted or recovered segments and safety recordings. |
| cp_energy_capture | capture | venue_electricity | Venue branch and source charge log | Meter/supply IDs, interval reads, setup/active/idle/strike states, source-meter kWh, venue recharge and battery state/losses | Count venue branch and backup supply input once. Match parent reading by interval with handoff and other uses; use backup discharge only to reconcile input, losses and state change. | kWh | Meter continuously where available, otherwise read by venue stage and at each venue recharge. | Cover setup and soundcheck through live capture, standby, interruptions, rework and strike, including any service-attributable charging at the venue. | Recording branch and rig inputs at the actual venue and the actual venue backup-supply charging point; link any shared circuit to its parent meter. | per reference flow | Calibrated, timestamped meter traces with instrument precision and stage durations; measured device-mode profiles and shared-load allocation reconciliation; charger input, battery state change and loss reconciliation. |
| cp_energy_handoff | handoff | verification_electricity | Verification branch and offsite charging log | Site/supply and meter IDs, job, interval readings for verification, copies, storage and retry, offsite charger input and associated battery change | Measure input during integrity checking, file copy and retained storage through first delivery and acceptance. Reconcile to the parent and venue record by source/time/charge ID. Do not include venue input or internal battery discharge again. | kWh | Meter continuously or log each verification, copying, storage and retry interval and each offsite recharge. | Cover verification, copies, necessary retained storage and corrections through the later of first agreed delivery completion and acceptance, including attributable operation between those endpoints and offsite charging for the job. | Recording-operator verification and storage equipment inputs and actual offsite charging points; cross-link shared source meters to venue or other loads. | per reference flow | Calibrated meter traces with instrument precision and task durations; copy and retry records, delivery and acceptance timestamps; reconcile shared load and offsite charger input, battery state and losses to the venue charge ledger. |
| cp_accept | handoff | accepted_live_capture | Package and acceptance ledger | job and performance IDs; expected and actual channels and minutes; ordered segment ranges; sync anchors; native sample rate/bit depth; filenames, sizes and checksums; playable checks, gaps, approval, first delivery records | Match recorded files to agreed tracks/window; test playback/import, channel alignment and continuity; compare endpoint hashes, record authority and acceptance and resolve additional delivery attempts | item | every completion or rejected handoff | through the later of first agreed delivery and acceptance | operator verification and first client delivery point | per reference flow | contract, media/file manifest, playback and timestamp checks, delivery and acceptance records |
| cp_media_capture | capture | recorder_card | Working-card activity register | Persistent card ID and owner, issue/return, writes, retry/backup roles, retention interval and supported card lifetime activity | Match writes and retained use to each working or safety card. Allocate used share from supported life and link disposal only by card ID. Track replicated data without counting new cards unless actually used. | item; writes; h | Log each issue, write, retention interval, and return or transfer for each working or safety card. | Cover original capture through the later of successful first agreed delivery and actual acceptance while cards remain in attributable use, including retries and backups; use the retained card's supported whole-life inventory for its share. | Actual venue rig, card issue/return point and any operator verification or holding location controlling those same cards. | per reference flow | Match file manifests and checksums to card IDs and write/retention histories; retain custody records and evidenced whole-life activity for reused media. |
| cp_media_handoff | handoff | delivery_usb; delivery_box | Media and packaging issue register | Job and delivered media ID, ownership, new/reused and return status, issued units, component and tared packaging mass, custody receipt | Record actual delivered media and packaging components at handoff, distinguish new item and allocated reuse, and match the issue/custody IDs with cp_accept. File copies do not add physical media or outputs. | item; kg | Record each physical-media and packaging issue, transfer and return, including those caused by redelivery. | Cover first-delivery preparation, repeat copying, correction, redelivery and custody changes through the later of successful first agreed delivery and actual acceptance. | Operator preparation and verification points and actual first-delivery or return point at the client. | per reference flow | Matched file manifest and checksums, physical item and packaging-component ledger, tare and material declarations, custody receipt or equivalent handoff record, and supplier evidence for issued packaging or media. |
| cp_media_support | support | spent_recorder_card; packaging_carton | Card and packaging disposal register | Stock/card and waste-lot IDs, discarded count, tared net kg or verified mass by exact configuration, receiver and actual route | Weigh segregated card or carton waste and reconcile custody changes against issues, returns and closing stock. Join the same IDs across use and delivery; only verified discards are treatment outputs. | item; kg | Record each identified waste issue or disposal and each treatment handoff. | Reconcile cards and cartons traceable to the capture and first delivery through their actual disposal handoff, including returns and residual stock; link retired reusable cards to their supported lifetime inventory. | Venue and operator or provider collection and verification points, including any client-origin return, through the actual treatment receiver. | per reference flow | Matched card/stock and waste-lot custody ledgers, tare and material declarations or verified exact-configuration mass record; supplier and receiver evidence for the actual treatment route. |
| cp_assets | support | splitter_share; condenser_share; dynamic_share; xlr_share; stand_share; recorder_share; workstation_share; ssd_share; backup_pack_share | Asset operation ledger | persistent asset ID, configuration and owner; active/standby/use activity; repairs; life-specific driver and expected/actual lifetime total; prior/current/remaining fractions; provider and retirement route | Link each asset to actual used intervals or deployments and a matching manufacture, maintenance and retirement inventory; track all users and periods and verify earlier records and subsequent reconciliation Use the same persistent asset and component IDs as cp_retirement and reconcile supplier and equipment inventories against the retirement register. | item; h; cycle; kWh | each asset deployment, major repair, transfer and retirement | across entire supported asset lifetime or documented prospective life with sensitivity | actual capture, verification, transport and providers | per reference flow | dated asset life records; supplier coverage; share conservation and treatment proof |
| cp_retirement | support | retired_recorder; spent_backup_pack | Retirement and measured waste consignment | asset ID, make, model and configuration; waste lot, chemistry or component identity; count by configuration; net kg, tare and weighing source or verified model-specific mass record; receiver and manifest; overlapping components and provider scope; attributable and total lifetime driver; number of accepted and delivered scoped services | Match each decommissioned unit to the asset ledger and receiving record. Weigh the segregated lot on a calibrated scale after excluding containers and unrelated material, or multiply recorded counts by a traceable net mass for the exact configuration. Remove any separately routed battery or other separately reported component from whole-recorder mass and reconcile non-overlapping masses to the original lot. Record the named weighing or mass source, receipt, route, and evidence for any prospective scenario separately. Trace receiver and supplier coverage and model only treatment absent from linked device, component and supplier inventories. | kg; item | each disposal or supported retirement scenario | whole usable life and documented retirement | operator asset register and actual waste receiver | per reference flow | calibration or exact model mass record; asset/count reconciliation, tared net-mass record, receiver proof, supplier scope and service acceptance |
| cp_routes | setup | capture_van; crew_rail | Mode-specific transport ledger | Vehicle/fuel or mode; trip and leg IDs; distance, occupancy and kit mass; shared jobs; corrective or repeat delivery, return and unladen legs; supplier inventory and accounting basis | Match actual van and rail legs to the job, route and bookings. Use one trip ledger for mobilization, first delivery, attributable correction and redelivery, and related empty or return legs. Record each physical leg once across service stages and close shares to the actual route or provider total. | vehicle-km; passenger-km; tonne-km | Each actual inbound, delivery, corrective or redelivery leg and related empty or return leg. | All service-attributable legs through the later of successful first agreed delivery and actual acceptance, including any attributable corrections, redelivery and related returns or empty legs between those endpoints. | all origins, site and delivery endpoints | per reference flow | Odometer and dispatch/travel records, actual occupancy and load, and provider reconciliation; link corrective and redelivery legs and their returns to the corresponding job and handoff records. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `service_normalization` | all inventory rows | Assign each job and shared fraction to its scoped work. For pooled comparable jobs, divide summed attributable exchanges by the count of fully accepted and delivered scoped services. Keep event windows and quality dimensions explicit; do not normalize by track count, bytes or hours alone. Zero accepted jobs cannot produce a dataset. | cp_event_setup; cp_event_capture; cp_accept; attributed exchange totals | exchange amounts per reference flow | holding-venue-handoff; eu-pef-annex-i |
| `meter_reconciliation` | venue_electricity; verification_electricity | Reconcile initial and final supplier input readings plus attributable offsite charging. Subtract documented unrelated tasks. Treat metered battery discharge as an internal balance of charging, losses and stock change, not an extra supply exchange. Count both job periods and actual backup support once. | cp_energy_capture; cp_energy_handoff; cp_event_setup; cp_event_capture; cp_assets | kWh per reference flow | zoom-l20-capture; eu-pef-annex-i |
| `life_fraction` | recording and support assets | Calculate asset use share from attributable driver units divided by supported lifetime units for that asset and burden, and multiply the matching asset inventory by this share. Reconcile allocated fractions and remainder to 1; reconcile all actual fractions to 1 at retirement. Match units with provider before normalizing across accepted scopes. | cp_assets; cp_media_capture; cp_media_handoff; cp_media_support; cp_accept | allocated asset quantity per reference flow | eu-pef-annex-i |
| `retirement_mass` | retired_recorder; spent_backup_pack | Sum verified net retirement kg for each disjoint asset or component multiplied by the attributable use driver divided by that asset’s supported lifetime driver. Divide the result by the positive count of eligible accepted and delivered services in the same group. Keep prospective and verified actual treatment distinct. Close assigned and remaining shares to 1 and reconcile all actual shares to 1 at retirement. Remove treatment and component mass already included in overlapping device, battery, or service-provider inventories. | cp_retirement; cp_assets; cp_accept | allocated retirement waste kg per reference flow | eu-pef-annex-i |
| `custody_balance` | recorder_card; delivery_usb; delivery_box; spent_recorder_card; packaging_carton | Match opening stock plus purchases and recoveries to closing stock plus issued, retired and lost items. Count one first-delivery package even if replaced or recopied; retain changes to logistics, physical material and energy. Match separate material masses to actual packaging and waste providers. | cp_media_capture; cp_media_handoff; cp_media_support; cp_accept; cp_routes | attributed material and media amounts per reference flow | academy-delivery-2025; holding-venue-handoff |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_event` | performance window and deliverable | Verify claimed public-event location, actual capture by the service provider, contracting authority and the recorded and delivered windows; document recorded discontinuities without relabelling replacement material as live. | cp_event_setup; cp_event_capture; cp_accept |
| `quality_signal` | activities and metering | Reconcile metering, original and backup traces, setup and strike, file verification and actual provider coverage. Distinguish deployment duty cycles from measured power and equipment ratings. | cp_event_setup; cp_event_capture; cp_energy_capture; cp_energy_handoff; cp_assets |
| `quality_supply` | energy, equipment, materials and routes | Disclose dataset versions, geography, mode, year, matching route/configuration, uncertain allocation, gaps, rework and dates; use evidence and actual totals without assumed lifetimes, route averages or nameplate energy substitution. | cp_energy_capture; cp_energy_handoff; cp_media_capture; cp_media_handoff; cp_media_support; cp_assets; cp_routes; eu-pef-annex-i |
| `quality_retirement_mass` | retired_recorder; spent_backup_pack | Verify exact asset and component IDs, actual counts, tared net kg and named primary mass source or exact-configuration record, matching receiver and scope, disjoint waste and supplier treatment inventories, lifetime closure and the positive accepted reference denominator. | cp_retirement; cp_assets; cp_accept |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | class and route | Require on-location commissioned capture at the declared public concert and accountable operated audio chain. Reject routine studio or studio-radio work, hire without the operator, broadcast/video or production-only records, and digital-only delivery for this physical-media variant. | unsd-cpc3-live-recording-2025; holding-venue-handoff |
| `validate_reference` | package acceptance | Require one linked accepted package with exact contracted window, track map, time and format, integrity and playback evidence and both first delivery and acceptance. Missing material intervals or channels are unresolved unless the declared contract and acceptance establish a revised complete window. Reject a second count for safeties, file splits, edits, media or an original right. | hideaway-venue-capture; holding-venue-handoff; academy-delivery-2025 |
| `validate_meter` | equipment and facilities | Reject use of nameplate power as metered consumption, absent standby and retry accounting, double charged battery energy and whole concert facility allocation without a measured causal relationship. Record missing data rather than assigning zero. | zoom-l20-capture; eu-pef-annex-i |
| `validate_shares` | asset, venue and route fractions | Require lifetime total, persistent cross-project reconciliation and stock/remainder evidence; reject a whole durable asset counted again every project, unjustified share baselines and duplicate provider or trip modalities. | eu-pef-annex-i |
| `validate_completion` | reusable inventory | Require real upstream, actual carrier/transport and waste treatment links, matching geography and unit and no operator/provider duplication. Incomplete activities, assets or timing remain disclosed before any complete lifecycle dataset claim. | eu-pef-annex-i |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | contracted_live_concert_audio_recording |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Link one identified live concert capture component once to a recording original or scoped reuse model when route, capture specification, venue and delivery match |
| excluded_use | Whole-concert footprint, general studio or broadcasting footprint, rights ownership or licence assessment, standalone mastering, recording-release production without added stages |
| required_metadata | Reference qualifiers, contract scope and handover status, venue and power/provider boundaries, file integrity and path, recorded equipment/media and logistics, distinct shared roles |
| required_quality_disclosure | Coverage and data gaps, revisions, failed/recovered captures, backup strategy, provider or linked dataset versions, equipment life and route share uncertainty |
| update_trigger | Change of live scope, capture/backup route, signal chain, venue or power, target coverage or format, media/transport, acceptance or included providers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-live-recording-2025 | official_guidance | UNSD CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF pp. 521–522, 96111–96113 and 96121–96123. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Separates on-location/live-radio capture, non-live studio capture, originals and programme production; no resource rates |
| hideaway-venue-capture | literature | Hideaway Audio, “Local Partnerships”, overview and FAQ on board feeds and WAV files. https://hideawayaudio.nyc/petes-info/ | First-party example of actual NYC venue jobs, isolated split, raw synchronized WAV tracks and separate mixes; no universal chain, resource quantity or deadline |
| holding-venue-handoff | literature | The Holding Company (Ocean Beach), venue production information, “Audio Recording Services”. https://theholdingcompanyob.com/backline/ | First-party offering for venue-operated unmixed multitrack handoff on performer-supplied flash media, distinguished from stereo and video products; no price, duration or storage threshold adopted |
| zoom-l20-capture | handbook | ZOOM LiveTrak L-20 Quick Guide, pp. 2–3 and 10–13. https://zoomcorp.com/media/documents/E_L-20_QuickGuide.pdf | Mains adapter, input setup, removable recording card, multi-track enable, record, safe close and playback; product example without energy or life factors |
| academy-delivery-2025 | handbook | Recording Academy Producers & Engineers Wing, Delivery Recommendations for Recorded Music Projects, printed pp. 4–8 (PDF pp. 6–10). https://media.grammy.net/uploads/2026/05/PE_Guidebook_241016.pdf | File organization, metadata, compatible native/safety copy and physical delivery practices; recommended formats are not universal thresholds for public-event contracts |
| eu-pef-annex-i | official_guidance | European Commission, Recommendation (EU) 2021/2279, corrected Annex I §§4.2, 4.5 and 4.6.5, PDF pp. 39–40, 87–88 and 100. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Life-cycle boundaries, subdivision and causal physical allocation, and data quality; specific concert drivers and assigned shares are determined by actual service evidence |
