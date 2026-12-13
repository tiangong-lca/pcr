---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.captioning-titling-and-subtitling-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# English closed captions for a prerecorded video

## 1. Scope and Applicability

This PCR covers commissioned post-production of one English closed-caption track for one supplied prerecorded English-language video. The provider transcribes the agreed spoken program from the supplied audio, edits and times the text, identifies speakers where needed, represents significant sound effects and music for deaf and hard-of-hearing viewers, positions cues to preserve relevant visuals, and delivers one manually reviewed, independently selectable WebVTT sidecar for the locked version. A speech-recognition draft can be used if actually performed and followed by full human review. Source-video changes require a new version check and may require retiming. Translation, dialogue-only subtitles, permanently visible open captions, live captioning, stand-alone transcription or time alignment, titles/credits, and audio description are outside this PCR.

The IRS and 3Play Media case describes an actual externally acquired closed-captioning workflow for already recorded training videos. The Michigan Department of Education contract separates offline work, identifies caption-file delivery including .vtt as a possible requested format, and requires review before final submission. The University of Wisconsin publishes negotiated English captioning services and describes inclusion of speech, speaker and sound information and timed file output. These sources verify the service and its selectable output route; they supply neither the file format of every completed case nor representative resource quantities. DCMP provides accessibility guidance, and the identified W3C WebVTT technical specification governs the chosen exchange syntax. Actual scope, English source and agreed deliverable must be verified for the modelled order. Sources: `irs-caption`; `mde-contract`; `wisconsin-caption`; `dcmp-quality`; `dcmp-text`; `w3c-webvtt`.

Frozen subclass CPC 3.0 96136 includes both open and closed captioning, separately from its title and subtitle work. This method covers the narrower prerecorded English closed-caption service. Recording and principal audiovisual production, arrangement of shots or audio (96131), independent sound editing or design (96137), media mastering/transfers (96132) and publication/distribution (96140) are outside its delivery gate. The cue timing and layout affect the text track and leave the source audiovisual picture and sound intact. Source: `unsd-96136`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.captioning-titling-and-subtitling-services |
| classification_refs | CPC 3.0 96136, narrower. A text track that users can elect to display is closed captioning. |
| covered_products | Commissioned English accessibility captions for a recorded English program, manually reviewed and supplied as a selectable WebVTT track for one locked version. |
| excluded_products | Live, translated, dialogue-only, permanently burned-in or automatically delivered unreviewed output; standalone transcription/alignment; other accessibility products, video or audio alteration, titles, and distribution. |
| representative_product | One accepted WebVTT sidecar conveying speech, significant audible events and speaker changes for the agreed runtime of a supplied prerecorded training video. |
| production_route | Confirm locked source and player profile → transcribe or make an assisted draft and verify audio → time and place accessibility cues → review full playback and validate WebVTT → transfer and obtain acceptance of the matched version. |
| market_state | Accepted and usable final caption track demonstrably readable and switchable on the agreed receiving test setup against the matching program version. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a reviewed English closed-caption track matched to the agreed prerecorded English audiovisual program. |
| How much | One accepted track for one commissioned program version and language. Record exact covered program seconds independently of cue count, overlapping cue durations, billable minutes and number of delivered files. |
| How well | Verify text, reading and timing against full agreed playback, distinguish speakers where needed, include meaningful sound/music, keep captions legible without obscuring essential imagery, and validate WebVTT header, encoding, times, settings and payload. Confirm that the designated player can select and hide the submitted track and that approval and usable receipt identify the same version. Apply documented client conventions and test representative visual positions in the target player. |
| How long or cycle | From receipt of the locked source and specifications to the later of usable receipt and dated acceptance of the final version. Keep linked any draft rejection, replacement source, retry and in-gate retention or correction. |
| reference_flow_link | `accepted_caption_track` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted English WebVTT closed-caption track service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider site and period; order and source program version; language and covered runtime; source audio quality and speaker/scene complexity; captions format and designated player; declared time origin and positioning rules; transcription and draft route; review and final version; usable delivery and acceptance; failed work and period cutoff; electricity and service scope and lifetime attribution. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `released_track_count` | accepted reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one accepted program-version and language assignment once on usable receipt and acceptance. Drafts, retransmissions, formatting copies, exports and repackaging of that track add activity only. |
| `time_origin_and_duration` | audiovisual runtime, cue timing and machine-assist duration | Time | s; min | Read elapsed playback time from the exact supplied media and declared origin. If source uses frames or timecode, preserve actual rate, drop-frame convention or actual presentation timestamps before mapping to elapsed WebVTT timestamps. Document nonzero trims and any offset correction, then verify start, end and transitions against playback. Program coverage is the union of contracted media intervals, with seconds divided by 60 for minutes. Neither adding cue lengths nor using the invoice duration establishes reference scope. |
| `electricity_activity` | local workstations, peripherals and provider energy when disaggregated | Energy | kWh | Use integrated metered energy or aligned measured watts and hours divided by 1,000. Distinguish phases and actual provider regions, retries and shared support. Human work duration and machine input minutes are allocation or activity records. Convert them to energy only with an evidenced mapping at the measured boundary. |
| `data_activity_basis` | transfer and temporary file storage | Data volume and capacity time | GB; GB·h | Use decimal GB from bytes divided by 1,000,000,000. Count actual transferred bytes and real retries at one boundary per transfer path. Integrate occupied storage and actual retention time for each in-scope copy, with local and supplier coverage distinguished. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client-supplied locked prerecorded English program, permission to handle the material, target player/format and caption style instructions. |
| starting_condition_role | Fix picture and sound version, elapsed time origin, completeness target and starting custody. Original recording and production stay outside incremental caption service. |
| product_classification_scope | Human-reviewed same-language closed captioning after recording, with final standalone WebVTT for one program. |
| recursive_input_rule | Include actual draft creation, language correction, accessibility annotation, re-timing, retries, validation, retention and resubmission within the order through closure. Distinct new commissioned program versions require documented work separation. |
| upstream_dataset_requirement | Link actual local electricity and equipment, optional independent machine-draft processing and digital transport/storage with matching boundaries, actual regions and time, and compatible retirement treatment. |
| disclosure | Declare received source identity and completeness, approved locale and player, real transcription mode, acceptance, transfer/retention cutoff, provider boundary and site allocation. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `caption_audio_to_text` | receipt and authored cue content | Include ingestion and file/version validation, audio listening and transcription or a commissioned draft, human correction, speaker and sound identification, spelling/glossary checks, synchronization, line breaks and position review. Caption significant sounds according to what they communicate and apply agreed editorial conventions. Subcontracted machine drafts may be linked only with evidenced input and metric scope. | `unsd-96136`; `mde-contract`; `wisconsin-caption`; `caption-workflow`; `dcmp-quality`; `dcmp-text` |
| `validated_delivery_cut` | playback QC and turnover | Include format export, technical syntax checks, testing alongside the exact media, content and readability review, provider-side revisions and test deliveries, caption-file transfer and evidenced usable receipt and acceptance. Original program creation, client distribution, audience playback and ongoing archive are outside the service. If an external platform is used for delivery, isolate only this job’s transfer, storage and validation through the gate. | `irs-caption`; `mde-contract`; `dcmp-quality`; `w3c-webvtt`; `itu-ict` |
| `digital_load_and_assets` | equipment, actual processing and recovery | Include measured local authoring and review power, connected storage and network, relevant support and physical workstation and headset use. Represent each independently purchased draft/network/storage service by actual activity and boundaries. Include relevant device manufacture, installation, replacement and end-of-life once across actual or forecast lifetime. The chosen provider inventory may replace already included operations or equipment. | `caption-workflow`; `itu-ict` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake` | Source receipt and version verification | required | Check identity, rights, usable audio/video, elapsed program duration and delivery setup. | input custody | per reference flow |
| `author` | Transcript, accessibility cues and alignment | required | Listen, transcribe or correct reviewed draft, identify meaningful audible content, time and place cues. | foreground caption production | per reference flow |
| `release` | Playback QC, WebVTT export and accepted handover | required | Cover review loops, exact-version player tests, usability and client acceptance. | reference delivery | per reference flow |
| `support` | Local equipment, shared utilities and digital suppliers | required | Attribute actual operations and equipment, and any measured digital support and retirement. | equipment and service consistency | per reference flow |

In a subdivided model link file versions and intermediate cue work by unique order and player profile. In an aggregate model keep those as operational records. Each exchange card represents one identifiable product, utility, purchased service or waste, with additional actual material flows separately specified.

### Process: Source receipt and version verification (`intake`)

#### Inputs

##### Product flows

###### Client-supplied locked prerecorded English program (`source_recorded_program`)

Record the actual supplied program identity, version, audio channel and playable range. Track replacements and original provenance in the custody ledger without assigning original production.

- Selected flow: Client-supplied locked prerecorded English program
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_order_intake`
- Sources: `unsd-96136`; `irs-caption`; `mde-contract`

###### Grid electricity for source program ingest and checking (`ingest_electricity`)

Measure actual device use for authorized download or access, integrity checking and extracting legitimate working audio or generating a proxy if needed. Match installed meters and avoid local storage duplicates.

- Selected flow: Grid electricity for source program ingest and checking
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_intake`
- Sources: `mde-contract`; `itu-ict`

#### Outputs

### Process: Transcript, accessibility cues and alignment (`author`)

#### Inputs

##### Product flows

###### Grid electricity for caption transcription and cue authoring (`caption_authoring_electricity`)

Measure editing workstation and integrated peripherals through active listening, text editing, manual synchronization or local speech recognition, iterations and measured attributable standby. Do not infer energy from media minutes.

- Selected flow: Grid electricity for caption transcription and cue authoring
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_author`
- Sources: `dcmp-quality`; `caption-workflow`; `itu-ict`

###### Purchased automatic speech-recognition draft service (`external_speech_recognition_draft`)

Only for an actual separate machine-draft purchase. Use input program-audio minutes actually processed including repeats; require a supported product boundary, location and method. Count an included machine stage only within its bundled service inventory. Mandatory human completion is attributed separately when outside the purchase.

- Selected flow: Purchased automatic speech-recognition draft service
- Flow property / unit: Time / min
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_draft`
- Sources: `caption-workflow`; `itu-ict`

#### Outputs

### Process: Playback QC, WebVTT export and accepted handover (`release`)

#### Inputs

##### Product flows

###### Grid electricity for playback review and WebVTT export (`review_and_export_electricity`)

Meter playback and review including changes and re-exports, technical validation and local file handover. Distinguish repeats and prevent overlap with authoring-device energy already attributed there.

- Selected flow: Grid electricity for playback review and WebVTT export
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_release`
- Sources: `mde-contract`; `w3c-webvtt`; `itu-ict`

#### Outputs

##### Product flows

###### Accepted English WebVTT closed-caption track service (`accepted_caption_track`)

Count one accepted independently selectable track at matching usable receipt and approval for that commissioned program. Caption cues, runtime, drafts and multiple copies are separate activity measures.

- Selected flow: Accepted English WebVTT closed-caption track service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_order_release`
- Sources: `unsd-96136`; `mde-contract`; `w3c-webvtt`

### Process: Local equipment, shared utilities and digital suppliers (`support`)

#### Inputs

##### Product flows

###### Purchased fixed-network transfer of caption job data (`external_fixed_data_transfer`)

Keep actual transfer path, inbound or outbound role, supplier geography and coverage. Count source media, working or review file and received caption payload sizes with real retries at a single boundary per path. Avoid duplicate portal coverage.

- Selected flow: Purchased fixed-network transfer of caption job data
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `irs-caption`; `mde-contract`; `itu-ict`

###### Purchased temporary file storage for the caption job (`provider_temporary_storage`)

Use actual in-gate retention of program copies, corrected tracks and delivered file against identifiable contract scope. Keep volumes, occupied times and actual replica coverage; do not extend to post-acceptance library storage or count both bundled and component storage.

- Selected flow: Purchased temporary file storage for the caption job
- Flow property / unit: Capacity time / GB·h
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data`
- Sources: `irs-caption`; `itu-ict`

###### Grid electricity for independent local storage and networking equipment (`local_storage_network_electricity`)

Meter separate local equipment and assign the measured use to actual file occupancy, transfers or duty where causal. Exclude components covered by a workstation or external service inventory.

- Selected flow: Grid electricity for independent local storage and networking equipment
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_support`
- Sources: `itu-ict`

###### Grid electricity for captioning-room lighting (`caption_room_lighting`)

Include genuinely attributable lighting where separately tracked or causally split by occupied area-time. Reconcile to facility totals and other users on a compatible interval.

- Selected flow: Grid electricity for captioning-room lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_support`
- Sources: `itu-ict`

###### Grid electricity for captioning-room cooling (`caption_room_cooling`)

Include actual separately measured or physically attributed cooling, using measured heat/duty where a causal relation exists. Do not add facility power over the same already covered equipment and cooling supply.

- Selected flow: Grid electricity for captioning-room cooling
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_support`
- Sources: `itu-ict`

###### Installed subtitle authoring workstation share (`caption_workstation_share`)

Use actual computer and measured activity over full life. Exclude independently double-counted equipment or usage energy already represented in the asset dataset.

- Selected flow: Installed subtitle authoring workstation share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

###### Installed wired listening headset equipment share (`caption_headset_share`)

For independently supplied wired listening headsets used in speech and sound checks, select actual equipment and lifetime listening activity. Separately specify other hardware types if used.

- Selected flow: Installed wired listening headset equipment share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

###### Installed caption review display equipment share (`caption_display_share`)

Use actual stand-alone monitor configuration and matched viewing duty over its full life. Omit this row where the workstation inventory already includes the same physical display.

- Selected flow: Installed caption review display equipment share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `dcmp-text`; `itu-ict`

#### Outputs

##### Waste flows

###### Caption workstation sent to electronics treatment (`retired_caption_workstation`)

For separate actual retirement record net device mass, excluding separately managed parts, actual receiving route and processing. Allocate to the recipients of the original asset services and exclude any already covered disposal stage.

- Selected flow: Caption workstation sent to electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `use_physical_activity` | shared caption operations and facility | Subdivide by endpoint or task metering before allocation. Link actual active listening, correction, alignment, playback and export activity to program/order. Allocate shared equipment power or baseline idle with supported unit/time and operating-state drivers across all use. Separate client playback outside the service gate. Reconcile energy by period and component, including unrelated services; sales prices, invoices per program minute and cue counts do not replace physical causation. | `mde-contract`; `caption-workflow`; `itu-ict` |
| `corrected_and_failed_jobs` | captions, revisions, cancelled projects and shared materials | Preserve each required replacement, retiming, QA return, formatting rejection and transfer retry, including activities for in-scope failed or cancelled jobs in the appropriate closed cohort. Use an opening/closing work-in-progress ledger and carry accumulated activity once into closure. Deliveries and approval changes for one eligible original track do not create another output. Supplied source work and a reusable cue guide do not create co-products or substitution credits. | `irs-caption`; `mde-contract`; `itu-ict` |
| `device_lifetime_allocation` | equipment and electronic waste | For each device allocate manufacture, installation, equipment changes and actual retirement where included by multiplying a matching inventory by assigned physical activity divided by total whole-life activity over all users. Use observed engaged workstation, display or headset use and an evidenced proxy for shared standby when necessary. For storage infrastructure use a causal drive such as occupied capacity-time with real usage evidence. Include recorded prior, current and supported remaining activity and reconcile lifetime shares to one at retirement. If supplier stages include operational energy or retirement already, avoid duplicate entries for the same boundary and share. | `itu-ict` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_intake` | intake | source_recorded_program | Source programme and order receipt | Order ID, stable programme version and checksum, language/service requirements, approved timing range, rights and intake exceptions | Check that the actual accepted-for-work source and timing scope match the job; isolate source revisions using the same work-order and version IDs. This is evidence of custody, with final acceptance recorded in release. | item; min | Open a record for each order, and log each source receipt, replacement and intake check. | Cover initial receipt of the locked programme and specifications through verification of playable audio, picture and covered time range; retain later replacement-source receipts through closure or cancellation. | Actual caption provider's intake and playback-check setup and client source-delivery endpoint. | per reference flow | Authorization and order requirements; source manifest with exact version/checksum, track, time origin and locked span; dated playable-source and intake-exception records. |
| `cp_order_author` | author | Caption cue creation, language and timing edits, and recorded revisions | Caption cue and rework log | Order and source version, authored cue IDs, language, timing errors and actual revisions, draft source and retry reason | Track authoring, precise cue timing and actual editing attempts, including repair of external drafts. Link working versions to release by order and cue IDs; keep accepted output in release. | item; min | Record each transcript or cue working version, timing/content check and correction, including each rework of a machine draft. | From the first transcription or reviewed draft through authoring, retiming and revisions for the latest accepted version or cancellation; retain superseded drafts and work prompted by rejected deliveries. | Actual caption author workspace and review playback setup; identify the processing provider when a purchased draft is used. | per reference flow | Versioned cue manifest linked to the locked programme; review notes comparing words, speaker/sound cues, timing, continuity and placement against the agreed playback; log corrections, failed attempts and transfer of the verified working version. |
| `cp_order_release` | release | accepted_caption_track | Caption delivery and acceptance ledger | Order, actual approved caption-track language and version, cue coverage, QC, file integrity, delivery time and acknowledgement, actual rejection or replacement | Compare the released track and QC to the agreed programme and timing scope, match actual first delivery and acknowledgement, and count only the unique eligible acceptance. Link rejected versions to real rework without raising the denominator. | item; min | Log each playback or syntax QC pass, export, submitted/rejected version, usable receipt and approval or cancellation. | Cover review and testing, re-export, test deliveries, corrections, retries and in-gate retention through the later of usable receipt and dated acceptance of the same file, or cancellation. | Declared technical review setup and designated player, operator export and delivery endpoint, and actual customer receiving point. | per reference flow | Full agreed-playback and timing/continuity review, representative placement checks and caption show/hide test in the target player, WebVTT syntax validation and source/track version checksum; retain client acknowledgement of a usable copy and dated approval matched to that exact version. |
| `cp_power_intake` | intake | ingest_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for source receipt, playback for technical intake and file preparation, standby and supplier boundary | Record actual electricity for source receipt, playback for technical intake and file preparation using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Read each meter interval and mark each receipt, technical playback check or source-preparation task it contains. | Cover initial source receipt, technical playback and preparation at the caption facility, including actual standby, repeated verification and replacement-source work within the matching cohort interval. | Provider intake workstation and integrated playback, storage or network endpoint inputs used for preparation, or the metered branch supplying them. | per reference flow | Meter identity and calibration records; synchronized intake tasks, supply site, measured modes and trace times; reconcile all measurements to the same scope and document uncertainty for estimates. |
| `cp_power_author` | author | caption_authoring_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for caption authoring workstation, playback and cue editing states, including actual rework, standby and supplier boundary | Record actual electricity for caption authoring workstation, playback and cue editing states, including actual rework using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | Log each measured interval and each listen, transcription, local recognition, cue edit or correction session. | Cover authoring in the matched work cohort and facility interval from first draft through synchronization and actual rework, including active, idle and standby periods attributable to the order before closure or cancellation. | Actual caption authoring workstation, display, local playback and integrated peripherals at the author site; identify the measured device or branch boundary. | per reference flow | Calibrated, timestamped load traces matched to authoring and correction sessions and actual device states; distinguish local recognition from purchased draft scope; reconcile standby, concurrent users and estimated shares with documented uncertainty. |
| `cp_power_release` | release | review_and_export_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for review playback, export, verification and redelivery equipment, including attributable activity between usable receipt and dated acceptance of the same file, standby and supplier boundary | Use meter differences or measured power integrated over compatible intervals to record actual review playback, export, verification and redelivery loads through the later of usable receipt and dated acceptance of the same file, or cancellation. Match parent and interval IDs to other activities so the branch counts once, and exclude embedded provider loads. | kWh; W; h | Record each meter interval and each review playback, WebVTT export, verification or redelivery event. | Cover actual review, export, testing and rework through the later of usable receipt and acceptance of the same version, or cancellation; include in-gate retries and attributable idle operation. | Provider's actual review/player setup, export and local delivery-verification device inputs or circuits; identify the meter and supply site. | per reference flow | Calibrated meter or device-power records synchronized to player tests, exports, retries and redelivery times; link intervals to actual receipt and dated acceptance for the same file. Reconcile work and other loads within the measured scope and document estimate uncertainty. |
| `cp_power_support` | support | local_storage_network_electricity; caption_room_lighting; caption_room_cooling | Shared-site metering and load allocation | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for shared local storage and network, room lighting and cooling circuits, standby and supplier boundary | Measure shared local storage and network, room lighting and cooling circuits by circuit. Reconcile the parent and child intervals once; close all directly assigned stages, shared attributable loads, losses and unrelated uses to the parent. Exclude already included provider supply. | kWh; W; h | Read each support circuit interval and mark each storage/network duty or shared-room occupancy and utility change used for allocation. | Cover the matched cohort and total facility intervals from source intake through both usable receipt and acceptance, or cancellation; account for concurrent occupants, standby and correction work. | Controlled local storage and network equipment inputs, room lighting and cooling circuits at the actual provider facility, tied to their common supply meters. | per reference flow | Meter identification and calibration; synchronized storage/network, occupancy and facility-state logs; physically evidenced support allocation closed to the full parent boundary including other users, with residual and estimate uncertainty. |
| `cp_draft` | author | independent purchased machine-generated draft activity | provider job log, order and processing coverage | audio asset and slices sent, actual input seconds by attempt, model/processing region where verifiable, rejections and retries, billing coverage and internal or bundled processing | Link actual recognized audio segments to order, sum processing repeat attempts separately, and preserve the unit and operations declared for any purchased machine draft. Meter local recognition with local electricity instead. Include the actual human verification and correction independently. | s; min; provider declared activity units | each preparation, job and repeat | Track purchased draft work and attributable retries from source receipt until both usable receipt and dated acceptance of the same final caption file, or cancellation. | actual processing provider and local author workplace | per reference flow | machine log or invoice basis, scoped measured activity, region and exclusions. |
| `cp_data` | support | digital transport and temporary file storage | endpoint meters, access log and provider statements | in/out direction, source or proxy type, transfer path, byte basis, attempts, storage occupancy and duration, cache and replica scope, location, handover/retention trigger, providers in combined contract | Use one measured boundary for actual transfer volume per path. Integrate temporary local and supplier occupied bytes over their respective intervals until the same usable caption file is actually received and documented acceptance is complete, or the order is cancelled. Verify contract/catalog boundary, operations and locations. Keep subsequent client publishing and archival activity separate. Link intake and release to one support ledger by job, version and transfer ID; record disjoint hosted storage/transport coverage and reconcile both ends to one transfer. | GB; GB·h | each transfer or change of occupancy/time cut | From source intake through the later of actual usable receipt and documented acceptance of the same caption file, or cancellation; include attributable copies and transfer retries between the endpoints. | provider workspaces, controlled local network, mandated transport/storage supplier | per reference flow | Paired endpoint and flow-card reconciliation, provider documentation and in/out retention coverage; verify the cutoff against same-file usable receipt and documented acceptance or cancellation. |
| `cp_assets` | support | installed workstation/display/headset and actual retirement | asset registry, equipment phase data and waste acceptance | identifier, configuration, completed duties, all use groups, prior/current/remainder use, integration status and replacements, device identity, mass and treatments, installed scope and retirement records | Retain matching supplier stages and observed driver records. Compare cumulative periods and allocate across all activity. Capture separately handled components and verifiable destination. Reconcile embodied, operational and retirement inclusions. | item; h; GB·h; kg | installation, duty periods, replacements and retirement | complete lifetime, with supported remainder use | installed physical assets and documented end-of-life route | per reference flow | complete manufactured scope, measured driver and closure, retirement acceptance and uncertainty. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_track_service` | comparison basis for all exchanges | For the closed comparable service cohort divide the sum of directly assigned or physically allocated activities by the positive count of unique accepted program-version and language tracks. Bring in balances for period-crossing work once and allocate failed orders by routed scope. Review exports, retries or duplicate files do not change the denominator. | cp_order_intake; cp_order_author; cp_order_release; cohort activity ledger and opening and closing balances | each exchange in its stated unit per reference flow | `irs-caption`; `mde-contract`; `itu-ict` |
| `time_and_activity_accounts` | contrasting elapsed media and work metrics | Use locked program intervals and exact source playback origin. Sum the nonoverlapping covered seconds and divide by 60 if reported in minutes. Log independently the real audio seconds submitted per draft attempt, editor time and number of cues. Verify that cue starts are ordered and ends follow their starts, with playability inside the agreed range. Multispeaker overlap is assessed against the client profile and playback. | cp_order_intake; cp_order_author; cp_order_release; cp_draft | comparable duration, actual machine and manual workloads and frame/offset alignment evidence | `mde-contract`; `w3c-webvtt` |
| `energy_and_digital_operations` | distinct meter, portal and device activities | Sum matched measurement intervals in kWh or integrate W × h divided by 1,000. Attribute each joint load across its full user set and subtract separately counted subcircuits only on the same boundary. Convert actual bytes to GB, count transfers once per path and integrate actual temporary GB over hours. Use only evidenced supplier activity and coverage for upstream energy and equipment. | cp_power_intake; cp_power_author; cp_power_release; cp_power_support; cp_data; cp_draft | separate service and electricity quantities with geographic and scope checks | `caption-workflow`; `itu-ict` |
| `nonoverlap_lifetime` | attributable equipment and retirement | Multiply the compatible equipment manufacture, maintenance or retirement inventory by assigned driver divided by total whole-life driver across all uses on the same asset and stage. Close past, present and remaining shares and revise as observed. Resolve overlap before normalizing and do not claim an unverified recovery credit. | cp_assets; cp_power_intake; cp_power_author; cp_power_release; cp_power_support; cp_data | asset share and attributable solid waste on matching bases | `itu-ict` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `caption_intelligibility_and_placement` | target content and usable playback | Verify target source and captions for words, intelligibility, speaker or important non-speech treatment, sequence and positioning in the declared player. Preserve applicable audio messages without covering critical visuals. Apply actual client-specific tolerances where documented. | source/revision and full review log, actual player test, caption QC results and approval. |
| `valid_file_and_receipt` | technical acceptance and program-version identity | Check UTF-8 WebVTT body and header, cue timing order and duration, allowed settings and text, correct text-track assignment and toggle test. Confirm usable matching recipient version and record actual acceptance. A parser result alone does not confirm accessibility quality or customer acceptance. | file validator, metadata or version checksum, playback and matched handover and approval records. |
| `observational_coverage` | measurements and linked provider boundary | Use explicitly scoped representative actual meters and duties. Disclose uncertain retained copies, composition of the draft terminal/provider service, unmetered components and all applicable equipment retirement. | systems ledger, billing scope, synchronized device records, treatment evidence and uncertainty. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_assigned_caption_route` | service scope | Reject input that is not prerecorded or has incompatible source language or versions, translated subtitles, open or live captions, dialogue-only output missing necessary accessibility content, and drafts or fully automated unreviewed output offered as finished service. | `unsd-96136`; `irs-caption`; `dcmp-quality` |
| `validate_program_and_gate` | quantification, format and acceptance | Reject nonpositive or duplicate completed track counts, missing elapsed time basis or source identity, invalid WebVTT, inaccessible playback in the prescribed test, and missing usable matched receipt and approval. Retain contract cues/settings and verify tolerances rather than imposing a generic limit. | `mde-contract`; `dcmp-text`; `w3c-webvtt` |
| `validate_operational_data` | transfer, energy, joint use and assets | Reject unsupported service quantity conversion, compute or program minutes used directly as energy, missing failed/retried or period-crossing loads, inconsistent overlapping blocks, duplicate supplier and component boundaries, invalid asset lifetime shares and unknown retirement stated as no waste. | `caption-workflow`; `itu-ict` |
| `validate_comparison` | downstream comparison | Require compatible program coverage and language, speaker and sound/video context, timing and placement requirements, delivered file and player, depth of review, delivery and local or purchased resources. Price plans and view counts do not harmonize functional output. | `wisconsin-caption`; `dcmp-quality`; `w3c-webvtt`; `itu-ict` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model documented commissioned English closed-caption production for one frozen prerecorded program through accepted and playable digital delivery. |
| allowed_use | Attributional assessment of an equivalent human-reviewed WebVTT accessibility track for the declared program and player, with matched review, ICT and lifetime boundaries. |
| excluded_use | Translation, live, open, draft-only or automatic unreviewed output; full audiovisual production or downstream publication and viewing; use as a general intensity per program minute. |
| required_metadata | Program version, language, range, timing and player settings, captions scope and workflow route, acceptance and custody events, important site and provider scope, assets and failures. |
| required_quality_disclosure | Original evidence and convergence by site, bytes and provider overlap, uncertainties and use of estimates, QA and unavailable activities. |
| update_trigger | Change to source language/version type, caption service route or automated-draft boundary, timing/display rules, player or file delivery, sites or providers, or supporting inventory methods. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96136 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 523–524, subclasses 96131–96140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen classification covers closed and open captioning plus titling and subtitles. Separately describes master transfer, editing, sound design and distribution. |
| irs-caption | dataset | 3Play Media, IRS case study, The Situation, The Approach and The Results, accessed 10 December 2026. https://www.3playmedia.com/case-studies/irs/ | Provider documents an actual external purchase and receipt of caption work on recorded training materials. The case also includes transcripts and does not specify every delivery format, award activity, or resource use. |
| mde-contract | official_guidance | State of Michigan, Michigan Department of Education, Contract MA 210000001559, Schedule A §1.1(a)–(c) and §2.2, printed pp. 30–31, PDF pp. 33–34. https://www.michigan.gov/-/media/Project/Websites/dtmb/Procurement/Contracts/006/210000001559.pdf | Defines separate offline caption-file workflow, example .vtt delivery, placement, completeness and prefinal review/approval. Contract requirements do not establish actual orders or this PCR's universal legal thresholds. |
| wisconsin-caption | dataset | University of Wisconsin–Madison, Media captioning, transcription, and audio description vendor pricing, Captioning and transcription pricing, accessed 10 December 2026. https://kb.wisc.edu/accessibility/15016 | Real negotiated English services, generating caption files including .VTT through transcript with speaker and sound information and alignment. Rates and standalone alignment option are not applied as emission or energy proxies. |
| dcmp-quality | handbook | Described and Captioned Media Program, Captioning Key, Elements of Quality Captioning, Definition and Quality, accessed 10 December 2026. https://dcmp.org/learn/captioningkey/599 | Supports synchronized dialogue and essential non-speech/speaker content, readability, completeness and avoidance of obstructing essential visuals. Program-specific requirements must be evidenced. |
| dcmp-text | handbook | Described and Captioned Media Program, Captioning Key, Text, line division and placement, accessed 10 December 2026. https://dcmp.org/learn/captioningkey/597 | Caption-text division and positioning based on picture content, speaker and other visual information. The PCR requires a player test against actual agreed conventions and does not adopt generalized limits. |
| w3c-webvtt | standard | W3C, WebVTT: The Web Video Text Tracks Format, Candidate Recommendation Draft 20 May 2026, Introduction and §§3.3, 4.1, 4.2.2, 4.4 and 4.5. https://www.w3.org/TR/2026/CRD-webvtt1-20260520/ | Versioned technical definition of time-aligned UTF-8 cue file, settings and payload. The receiving player's use of the track and human accessibility review remain model-specific evidence. |
| caption-workflow | literature | 3Play Media, What Is 99% Accuracy, Really? Why Caption Quality Matters, caption production steps and human review, accessed 10 December 2026. https://www.3playmedia.com/blog/caption-quality/ | Provider describes ASR draft, human text correction and review stages for caption production. No accuracy rates, device data or universal processing ratios adopted. |
| itu-ict | standard | ITU-T Recommendation L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT device life, operation, supplier system boundary and evidence-based network or facility allocation; no prescribed service energy intensity. |
