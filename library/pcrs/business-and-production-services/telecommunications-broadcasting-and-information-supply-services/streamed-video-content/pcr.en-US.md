---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-video-content
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Streamed video content

## 1. Scope and Applicability

This PCR covers streamed video data sent over the Internet, the complete UN CPC3.0 84332 note in `unsd-cpc30-video`. Include actual live, prerecorded/on-demand, time-shift/catch-up and mixed services; films, sports, news, educational, entertainment, user-created and other real video content. It is not restricted to films, one platform, codec, bitrate, resolution, duration, device or payment model. Include actual segmented/adaptive or continuous delivery, subtitles/captions/audio description and other accessibility tracks, multiple views, advertising insertion, trailers, buffering and cache/preload behaviour under the actual functional profile. RFC9317 high-bitrate examples are conditional technical context, not the category definition or LCA coefficients.

Exclude audio-only service, video downloads supplied as locally retained complete files for later play, physical recorded media, over-the-air broadcast supply and independent interactive conferencing/software games unless their actual component is this Internet-streamed video-content service. A CDN/hosting/video transport service by itself is an input, not automatically the content output. Separate mixed products and content-production originals from the supplied stream function; existing or licensed footage is not automatically zero burden.

Transport reception, valid media-time delivery, available entitlement/publication supply, renderer playback, human attention and complete programme viewing are different facts. No HTTP success, licence/payment, segment receipt or background process proves that a person watched. Separate media clock from wall clock: playback speed, pauses, seeks/replays, live delay, buffering and stalls affect them differently. Alternative bitrate renditions, audio/subtitle tracks and duplicate retries of one timeline are not extra video duration; actual independent multi-view streams require declared view/receiver boundaries. Ad/trailer/main-content resource and output treatment is declared, never hidden in an inflated denominator.

The reference has exactly one configured profile per dataset: ACCEPTED_MEDIA, one hour of usable video media timeline accepted at a defined receiver boundary, or AVAILABILITY, one actual homogeneous agreed service term with defined rights/audience/capacity and quality. These units are not interchangeable. This keeps zero-play/zero-delivery availability service in scope without inventing watching. Include attributable original/live production, updates/encoding/package/client software, origin/storage/CDN, actual access/transport networks, required user decoding/rendering activity, equipment/capital/EOL and support. Obligations needed to deliver the declared function remain primary; optional later user behaviour is a separately declared extension. Retain failed work, pre-request/inter-request holding, reservations, idle/standby/outage and speculative/evicted cache resources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-video-content |
| classification_refs | CPC3.0 84332 Streamed video content; descriptive classification is not accepted mapping evidence |
| covered_products | All actual Internet-streamed video content, live/on-demand/time-shift, multiple qualities/views and actual advertising/accessibility/service modes |
| excluded_products | Audio-only, locally retained video downloads as product, physical media, terrestrial broadcast supply, unrelated conferencing/games/software, rights-only transaction without actual defined content service |
| representative_product | One profile-defined streamed-video content service unit with explicit content/live scope, quality, endpoint, audience and actual usage |
| production_route | Original/live capture or attributable inherited content → editing/encoding/package/manifest → origin/CDN/cache/network → receiver media usability and actual user operation; complete suppliers or disjoint own resources |
| market_state | Actual supplied stream or actual homogeneous availability commitment; not a click, byte, subscriber number or inferred viewing outcome |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the specifically declared streamed-video content service in exactly one functional profile |
| How much | ACCEPTED_MEDIA: one3600-second receiver-media-time package; AVAILABILITY: one actual agreed finite homogeneous term at defined entitlement/publication capacity. No sum or direct equivalence between profiles. |
| How well | Content/version/live event and time range, codec/ABR ladder, resolution/frame rate/HDR/colour/audio/subtitle/accessibility, usable track completeness, endpoint/view mode, startup/stall/loss/latency and availability quality; quality strata stay explicit |
| How long or cycle | Matched actual cohort/resource calendar for accepted media, or actual agreed term/calendar convention for availability; media time is not wall-clock or human watch time. No universal fixed month length or assumed programme completion. |
| reference_flow_link | video_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Profile-defined streamed video content supply service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile ID; content/title/version/live event and time range; actual availability term/calendar convention/rights/audience/concurrency or receiver accepted-media boundary; codec/ladder/resolution/frame rate/HDR/colour and audio/subtitle/accessibility; acceptance/integrity/decode method; media timestamps/timebase and3600-second package; wall time/play speed/pause/stall/live latency/seek/replay; independent view/receiver boundaries and duplicate rendition/track policy; foreground/background/mute/display/playback evidence and no attention inference; ad/trailer/main-content treatment; complete-cohort or period-throughput scope and every member terminal/support closure; independent calendar S/baseline pools; annual service/zero-use report; content historical/live production/beneficiaries; supplier/native unit/route/stages; actual devices/life/mass/EOL; allocation and uncertainty |

Item(s) counts one expressly configured functional service package. ACCEPTED_MEDIA counts receiver-accepted usable media-time, not data volume, actual watching or whole-title completion. AVAILABILITY counts only the actual stated service term/convention and quality, including zero-play service. A calendar-month contract need not be changed into a fixed number of days; its real dates and convention remain explicit. Do not aggregate month, year, event-pass and differently scoped rights as equal1. One fixed video_service output stays1 Item(s), while only the selected compatible U normalizes other exchanges. ITU-T L.1410 supports annual service use where applicable and supplementary specific functions; the one-hour/term packages here are author methods, not prescribed video factors.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| configured_reference | video_service and all inventory | Number of items | Item(s) | Exactly one profile/quality/content scope per dataset, fixed output1 Item(s). ACCEPTED_MEDIA U uses3600 media-seconds; AVAILABILITY U uses actual homogeneous term evidence. Never substitute bytes, rights, plays or people for one another. |
| observation_windows | actual resources and clocks | Time | s; h | W=[start,end) and independent calendar S have actual timestamps/timezone and finite positive durations. Media timestamp/timebase and discontinuities are reconciled separately from wall-clock resource windows; no speed/pause/stall/latency equivalence. |
| media_quality | accepted-media ledger | Media duration | s | Count only evidenced usable receiver timeline under declared quality/required tracks; union duplicate segments/renditions and synchronized ancillary tracks. Keep actual independent views, requested replays and background/display states explicit; no human attention proof. |
| traffic_units | physical data activity | Data quantity | octet; GB | GB=10^9 eight-bit bytes; GiB=2^30bytes. Fix layer/headers/compression/direction and handovers; do not add both ends of one transfer. Preserve control/retry/unused prefetch and actual multiple-rendition bytes. No bitrate-to-energy factor. |
| electrical_units | electricity | Energy | MJ | MJ=3.6*kWh. Integrate actual measured states/windows; supplier power, cooling/UPS and included end-use grid losses counted once. |
| electricity_identity | platform_power, creation_power, user_power, support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; verified flow only actual<1kV compatible place/year/consumption mix/delivery-loss scope. Other supplies need separate identities. |
| asset_units | equipment/EOL | Number of items; Mass | Item(s); kg | Actual stock-change pieces and observed holding intersection, including idle/off/repair, with evidenced finite calendar life. Measured kg/Item(s) converts actual device count once; kg stock unchanged. Modelled EOL is not observed-year waste. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined video/service profile, content/live and quality scope, receiver/rights boundary, actual cohort/term and independent calendar S, from attributable creation through required user operation/support |
| starting_condition_role | Functional boundary, not a zero-burden gate for inherited content/equipment or suppliers |
| product_classification_scope | Internet-streamed video content across actual content/technology/service modes, not merely film streaming or network transport |
| recursive_input_rule | Link complete purchased content/cloud/CDN/network/support once at native boundaries; do not re-expand included creation/encoding/energy/equipment/user/EOL |
| upstream_dataset_requirement | Actual original/live content/software, equipment/material/energy, provider/native service and user operation/treatment inventories; exact quality/temporal/stage coverage, missing parts explicit |
| disclosure | Selected profile/U and clocks, live/on-demand/time-shift scope, media quality/acceptance, availability and actual user states, ads/views/accessibility, historical/live content and calendar/asset allocation, suppliers and support closure |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_content | Include attributable scripting/research/staging/capture/live production/editing/graphics/rights-source content, encoding ladder and manifests, actual revisions, captions/subtitles/audio description and client/DRM software as needed. Complete production supplier replaces overlapping own resources. Shared streaming/download/broadcast/physical/format/channel work retains complete beneficiary scope. Historic content is not zero; original production uses its real windows before separate content reuse/life attribution. Live production is actual event work, not automatically amortized as a historic master; later VOD reuse is reconciled separately. | unsd-cpc30-video; itu-l1410-2024; rfc9317-media |
| boundary_ict | Include origin/replica/backup/DVR/retention, CDN/cache, authentication/payment/DRM, actual fixed/mobile/satellite access/transport/control, user receiver/decoder/display and attributable operation, manufacture/delivery/install/maintenance/EOL, power/cooling/backup and support. Actual extra filming/studio/venue/acoustic/construction/material/device/fuel/species inputs are specific atomic cards where outside complete suppliers, not a default bill of equipment. | itu-l1410-2024 |
| boundary_supply | Retain no-play/no-delivery supply, idle/standby/outage, failed startup/partial/corrupt transfers, retries, ABR switches, prefetch/cache fill/refresh/eviction and request-before/between resources. Transport receipt does not prove usable timeline or watching. Cache hits do not remove cache/network/user lifecycle;304 is validation, not another media interval. | rfc9111-cache; rfc9317-media; itu-l1410-2024 |
| boundary_advertising | Explicitly choose an ad-supported whole-service profile or separate main-content, ad and trailer functions. Whole-service media duration may include only declared actually supplied usable components and matching resources; content-only U excludes ad/trailer time and attributes their actual resources to proved functions or documented shared obligations, never silently discards them. Include actual ad selection/insertion/server/capture/encoding/client/network work once; separate CSAI/SSAI handovers and provider inclusion. Ads are not human impressions merely because delivered. | rfc9317-media; itu-l1410-2024 |
| boundary_supplier | Use complete native provider stages or disjoint own expansion, including exact content/encoding/CDN/network/user/EOL coverage. Reserved baseline and variable work separated only when nonoverlapping. Missing stages are supplement/gap, not zero; actual satellite space/launch/ground or unknown receivers require explicit scope evidence. | itu-l1410-2024 |
| boundary_user_support | Required receiver decoding/rendering, rights/DRM/accessibility and other support necessary to fulfil the selected function remain in the primary inventory at actual measured/labelled scenario states. Human attention/full-title watching is never assumed; background/mute/hidden display states are separate evidence. Optional later rewatch/storage/unrelated behaviour may be a declared finite extension, not a reason to exclude mandatory obligations. Complete cohorts need every member terminal outcome and mandatory support completed or fully inventory-covered; cutoff alone does not close work. | itu-l1410-2024; rfc9317-media |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | Video production and stream preparation | required | Original/live/inherited content, updates/software; supplier or disjoint own | Historical original work, actual events and reusable content | Per reference flow |
| platform | Origin, storage and video stream supply | required | Actual origin/cache/cloud/network and availability/media profile | Operation and sole configured functional output | 1 Item(s) |
| assets | ICT capital and EOL stages | required | Actual own/leased cohorts and uncovered freight/install/EOL stages for linked processes | Actual-date lifetime equivalents or explicit observed EOL | Per reference flow |
| user | Receiver usability and user operation | required | Actual receiver/decoder/display and functional user support outside supplier inclusion | Media usability, actual states and device lifecycle | Per reference flow |
| support | Video-streaming service support | required | Attributable provisioning/billing/technical support/offices and maintenance | Observed work/travel/compute | Per reference flow |

### Process: Content origination and release production (`content`)

#### Inputs

##### Product flows

###### Content-production low-voltage electricity (`creation_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_creation_power)
  - Upper: max(H_creation_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Video content production service (`video_production`)

Configured actual original production/capture/live-event job with exact stages: research/script/performance/camera/editing/audio/graphics only as covered. Whole supplier replaces overlapping own resources. Historical work uses original project windows then separate content reuse attribution; live event production uses actual matched event work and full beneficiaries, no assumed reuse or viewer count.

- Selected flow: Video content production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Video content revision production service (`video_revision`)

Actual edit/remaster/reversion work, source/new version and full stage scope. Separate actual ongoing updates from initial content and new reusable versions; do not recreate original capture for every view or bitrate rendition.

- Selected flow: Video content revision production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Video accessibility and package production service (`package_artwork`)

Actual subtitle/caption/audio-description/graphics/manifest package job outside complete supplier coverage, configured to content/language/quality and versions. Alternative tracks do not multiply video duration or original creation.

- Selected flow: Video accessibility and package production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_package_artwork)
  - Upper: max(H_package_artwork)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for package_artwork
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Video encoding and stream preparation service (`video_encoding`)

Actual live or batch encoding/ABR ladder/package/QA job with source/target codec, resolution/frame rate/HDR/audio and replicas defined. Preserve failed encodes and unused renditions; ready compatible streams do not require fictional re-encoding. Supplier/own electricity and hardware stages exclusive.

- Selected flow: Video encoding and stream preparation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_video_encoding)
  - Upper: max(H_video_encoding)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for video_encoding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Video streaming-client software development service (`software_creation`)

Actual attributable streaming client/DRM/ABR/accessibility software production, separate from runtime. Record versions, applications/users and finite reuse; complete provider-included software is not repeated.

- Selected flow: Video streaming-client software development service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`


###### Passenger-car recording-production travel (`production_travel`)

Actual recording-project person-km with measured occupancy/routes and matched service LCI. Historic initial trips enter the original production job before video-content attribution; current revisions use actual resources. Not annual maintenance or capital freight; supplier-included trips excluded.

- Selected flow: Passenger-car recording-production travel
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

### Process: Origin, storage and content delivery (`platform`)

#### Inputs

##### Product flows

###### Platform low-voltage electricity (`platform_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_platform_power)
  - Upper: max(H_platform_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for platform_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured virtual-machine hosting service (`cloud_compute`)

Actual VM-hour with vCPU/memory/region/SLA, baseline and lifecycle scope; includes only declared complete cloud stages.

- Selected flow: Configured virtual-machine hosting service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Object storage service, reserved 1GB-hour package (`object_storage`)

One package is1 decimalGB-hour; integrate actual reserved bytes over hours/10^9. Record replicas, backups and retrieval; avoid double-counting included copies or cloud compute.

- Selected flow: Object storage service, reserved 1GB-hour package
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_object_storage)
  - Upper: max(H_object_storage)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for object_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CDN edge content delivery service, 1GB package (`cdn_delivery`)

One package is1GB at exact provider edge egress layer; actual transfer includes partial/retry/prefetch where billed/physical scope does. This is not count of completed recordings.

- Selected flow: CDN edge content delivery service, 1GB package
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cdn_delivery)
  - Upper: max(H_cdn_delivery)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cdn_delivery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured CDN edge availability service (`cdn_reservation`)

Actual reserved edge configuration/hour including zero delivery; use only disjoint baseline or a complete provider package, not both.

- Selected flow: Configured CDN edge availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cdn_reservation)
  - Upper: max(H_cdn_reservation)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cdn_reservation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Internet data transport service, 1GB package (`network_transfer`)

Actual network handover/layer and complete route;1GB package of measured transport, not a recording. Exclude provider-included CDN/hosting/network segments and include actual fixed/mobile/satellite route stages.

- Selected flow: Internet data transport service, 1GB package
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_transfer)
  - Upper: max(H_network_transfer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for network_transfer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured Internet access availability service (`network_availability`)

Actual access/reserved capacity hours and quality; allocate zero-use baseline physically, not traffic only. Avoid adding full subscribed network service twice.

- Selected flow: Configured Internet access availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured digital recording licensing and authentication service (`licence_runtime`)

Actual reserved licence/authentication platform hour with user/concurrency scope and included stages; separate runtime from content rights price and initial software production.

- Selected flow: Configured digital recording licensing and authentication service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Backup diesel (`backup_diesel`)

Calculation rules: `normalize_service`. Include actual tests and outages; fuel supply excludes separately inventoried onsite combustion.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling make-up water (`cooling_water`)

Calculation rules: `water_balance`; `normalize_service`. Actual water-cooled systems only; reconcile storage, liquid streams and water-only releases.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Separately purchased R410A make-up (`r410a_input`)

Calculation rules: `normalize_service`. Only separately purchased bulk R410A. Factory precharge inside equipment LCI is not a second bulk input, but its contained mass is an external stock-boundary entry. Other actual refrigerants are separate specific rows.

- Selected flow: Refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Recovered R410A bulk product export (`recovered_r410a`)

Calculation rules: `normalize_service`. Only separately recovered bulk gas accepted as reusable product. Internal storage transfers and charge remaining inside departing equipment are not a second gas export. No automatic avoided-production credit.

- Selected flow: Recovered refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r410a)
  - Upper: max(H_recovered_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Profile-defined streamed video content supply service (`video_service`)

Fixed output1 Item(s) for exactly one stated ACCEPTED_MEDIA or AVAILABILITY profile/content/quality. Do not allocate/divide fixed output. A media-hour package, calendar-term commitment, receiver playback and human watching are not equal units.

- Selected flow: Profile-defined streamed video content supply service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_function`
- Sources: `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Recovered R410A bulk waste export (`waste_r410a`)

Calculation rules: `normalize_service`. Actual separately exported waste for reclamation/destruction; charged-equipment exit is a separate contained-mass movement unless gas was recovered before exit. Later treatment release is not onsite leakage.

- Selected flow: Waste refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r410a)
  - Upper: max(H_waste_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown (`cooling_blowdown`)

Calculation rules: `water_balance`; `normalize_service`. Wastewater sent to treatment, separate from evaporated water and liquid drift; not a direct elementary discharge.

- Selected flow: Cooling tower blowdown wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Cooling evaporation (`water_vapour`)

Calculation rules: `water_balance`; `normalize_service`. Water-only mass, with measured density/composition/storage and all other water outputs supported. Unknown loss is not automatically evaporation; material chemicals in drift are separate species.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling droplet drift (`water_drift`)

Calculation rules: `water_balance`; `normalize_service`. Water-only mass, with measured density/composition/storage and all other water outputs supported. Unknown loss is not automatically evaporation; material chemicals in drift are separate species.

- Selected flow: Water droplets, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_drift)
  - Upper: max(H_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator CO2 (`diesel_co2`)

Calculation rules: `combustion_species`; `normalize_service`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator NOx (`diesel_nox`)

Calculation rules: `combustion_species`; `normalize_service`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Nitrogen oxides, as NO2, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_nox)
  - Upper: max(H_diesel_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator PM2.5 (`diesel_pm25`)

Calculation rules: `combustion_species`; `normalize_service`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Particulate matter, below 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_pm25)
  - Upper: max(H_diesel_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-32 release (`hfc32_air`)

Calculation rules: `refrigerant_release`; `normalize_service`. Use actual whole-boundary release and complete released-mixture fractions, finite/nonnegative and closing to1; chemical mass is not CO2-equivalent mass.

- Selected flow: Difluoromethane (HFC-32), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc32_air)
  - Upper: max(H_hfc32_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc32_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-125 release (`hfc125_air`)

Calculation rules: `refrigerant_release`; `normalize_service`. Use actual whole-boundary release and complete released-mixture fractions, finite/nonnegative and closing to1; chemical mass is not CO2-equivalent mass.

- Selected flow: Pentafluoroethane (HFC-125), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc125_air)
  - Upper: max(H_hfc125_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc125_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: ICT capital and EOL stages (`assets`)

#### Inputs

##### Product flows

###### Rack-mounted release server (`server_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Rack-mounted release server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Data-storage appliance (`storage_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Data-storage appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Packet router (`router_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Packet router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Ethernet network switch (`switch_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Ethernet network switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid battery (`battery_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Content-production desktop computer (`creation_desktop_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Content-production desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Content-production computer monitor (`creation_monitor_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Content-production computer monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Studio audio interface (`production_interface_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate video-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio audio interface
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_interface_asset)
  - Upper: max(H_production_interface_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_interface_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio recording microphone (`production_microphone_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate video-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio recording microphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_microphone_asset)
  - Upper: max(H_production_microphone_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_microphone_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio monitor loudspeaker (`production_loudspeaker_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate video-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio monitor loudspeaker
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_loudspeaker_asset)
  - Upper: max(H_production_loudspeaker_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_loudspeaker_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio monitoring headphones (`production_headphones_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate video-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio monitoring headphones
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_headphones_asset)
  - Upper: max(H_production_headphones_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_headphones_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Digital video camera (`video_camera_asset`)

Conditional actual physical configuration outside complete production/provider/receiver assemblies. Measure count, mass, actual holding and use; no default device power/life. Historical production uses original project window before content reuse attribution. Integrated TV/decoder, camera/encoder and supplier stages are entered once.

- Selected flow: Digital video camera
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_video_camera_asset)
  - Upper: max(H_video_camera_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for video_camera_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live video encoding appliance (`live_encoder_asset`)

Conditional actual physical configuration outside complete production/provider/receiver assemblies. Measure count, mass, actual holding and use; no default device power/life. Historical production uses original project window before content reuse attribution. Integrated TV/decoder, camera/encoder and supplier stages are entered once.

- Selected flow: Live video encoding appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_live_encoder_asset)
  - Upper: max(H_live_encoder_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for live_encoder_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production LED lighting panel (`production_light_asset`)

Conditional actual physical configuration outside complete production/provider/receiver assemblies. Measure count, mass, actual holding and use; no default device power/life. Historical production uses original project window before content reuse attribution. Integrated TV/decoder, camera/encoder and supplier stages are entered once.

- Selected flow: Production LED lighting panel
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_light_asset)
  - Upper: max(H_production_light_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_light_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Heavy-goods road freight service (`capital_road_tkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods road freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Heavy-goods road vehicle transport service (`capital_road_vkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods road vehicle transport service
- Flow property / unit: Transport performance / vehicle-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Container-ship freight service (`capital_sea`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Container-ship freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Cargo-aircraft freight service (`capital_air`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Cargo-aircraft freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Configured ICT equipment installation service (`capital_install`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Configured ICT equipment installation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### ICT equipment installer service (`capital_install_hour`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: ICT equipment installer service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Initial-installation passenger-car crew travel (`capital_crew`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Initial-installation passenger-car crew travel
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Heavy-goods waste collection road freight service (`eol_road_tkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods waste collection road freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_eol_road_tkm)
  - Upper: max(H_eol_road_tkm)
  - Unit: tkm
  - Basis: Per reference flow, independently screened by qa_matched_records for eol_road_tkm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Heavy-goods waste collection vehicle transport service (`eol_road_vkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods waste collection vehicle transport service
- Flow property / unit: Transport performance / vehicle-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_eol_road_vkm)
  - Upper: max(H_eol_road_vkm)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for eol_road_vkm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste digital video camera (`waste_video_camera`)

Actual configuration lifecycle EOL equivalent, measured kg/Item(s) once; actual retirement/storage/treatment and model are exclusive, not claimed as annual physical waste.

- Selected flow: Waste digital video camera
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_video_camera)
  - Upper: max(H_waste_video_camera)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_video_camera
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste live video encoding appliance (`waste_live_encoder`)

Actual configuration lifecycle EOL equivalent, measured kg/Item(s) once; actual retirement/storage/treatment and model are exclusive, not claimed as annual physical waste.

- Selected flow: Waste live video encoding appliance
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_live_encoder)
  - Upper: max(H_waste_live_encoder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_live_encoder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste production led lighting panel (`waste_production_light`)

Actual configuration lifecycle EOL equivalent, measured kg/Item(s) once; actual retirement/storage/treatment and model are exclusive, not claimed as annual physical waste.

- Selected flow: Waste production led lighting panel
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_production_light)
  - Upper: max(H_waste_production_light)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_production_light
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio audio interface (`waste_production_interface`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio audio interface
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_production_interface)
  - Upper: max(H_waste_production_interface)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_production_interface
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio recording microphone (`waste_production_microphone`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio recording microphone
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_production_microphone)
  - Upper: max(H_waste_production_microphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_production_microphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio monitor loudspeaker (`waste_production_loudspeaker`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio monitor loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_production_loudspeaker)
  - Upper: max(H_waste_production_loudspeaker)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_production_loudspeaker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio monitoring headphones (`waste_production_headphones`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio monitoring headphones
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_production_headphones)
  - Upper: max(H_waste_production_headphones)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_production_headphones
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste rack-mounted release server (`waste_server`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste rack-mounted release server
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_server)
  - Upper: max(H_waste_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste data-storage appliance (`waste_storage`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste data-storage appliance
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_storage)
  - Upper: max(H_waste_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste packet router (`waste_router`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste packet router
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_router)
  - Upper: max(H_waste_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste ethernet network switch (`waste_switch`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste ethernet network switch
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_switch)
  - Upper: max(H_waste_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste stationary lead-acid battery (`waste_battery`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste content-production desktop computer (`waste_creation_desktop`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste content-production desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_creation_desktop)
  - Upper: max(H_waste_creation_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_creation_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste content-production computer monitor (`waste_creation_monitor`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste content-production computer monitor
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_creation_monitor)
  - Upper: max(H_waste_creation_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_creation_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Receiver usability and user operation (`user`)

#### Inputs

##### Product flows

###### Receiver decoding/rendering low-voltage electricity (`user_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_user_power)
  - Upper: max(H_user_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for user_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Video streaming set-top box (`set_top_box_asset`)

Actual receiver/decoder box outside a complete TV/provider package, with true configuration, holding and measured mass. Integrated smart-TV decoder is not a second box. User operation/support required by function is included; no assumed viewer/attention.

- Selected flow: Video streaming set-top box
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_set_top_box_asset)
  - Upper: max(H_set_top_box_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for set_top_box_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television display (`television_asset`)

Conditional actual physical configuration outside complete production/provider/receiver assemblies. Measure count, mass, actual holding and use; no default device power/life. Historical production uses original project window before content reuse attribution. Integrated TV/decoder, camera/encoder and supplier stages are entered once.

- Selected flow: Television display
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_television_asset)
  - Upper: max(H_television_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for television_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tablet computer (`tablet_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Tablet computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Smartphone (`smartphone_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Laptop computer (`laptop_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Desktop computer (`desktop_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Household Internet access router (`home_router_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Household Internet access router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical Internet access terminal (`optical_modem_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Optical Internet access terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Waste video streaming set-top box (`waste_set_top_box`)

Actual-box lifecycle EOL equivalent with measured kg/Item(s) once, not observed annual waste; actual retirement/storage/treatment ledger and EOL model remain distinct.

- Selected flow: Waste video streaming set-top box
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_set_top_box)
  - Upper: max(H_waste_set_top_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_set_top_box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste television display (`waste_television`)

Actual configuration lifecycle EOL equivalent, measured kg/Item(s) once; actual retirement/storage/treatment and model are exclusive, not claimed as annual physical waste.

- Selected flow: Waste television display
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_television)
  - Upper: max(H_waste_television)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_television
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste tablet computer (`waste_tablet`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste tablet computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tablet)
  - Upper: max(H_waste_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste smartphone (`waste_smartphone`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste smartphone
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_smartphone)
  - Upper: max(H_waste_smartphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste laptop computer (`waste_laptop`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_laptop)
  - Upper: max(H_waste_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste desktop computer (`waste_desktop`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_desktop)
  - Upper: max(H_waste_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste household internet access router (`waste_home_router`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste household internet access router
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_home_router)
  - Upper: max(H_waste_home_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_home_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste optical internet access terminal (`waste_optical_modem`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste optical internet access terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_optical_modem)
  - Upper: max(H_waste_optical_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_optical_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Video-streaming service support (`support`)

#### Inputs

##### Product flows

###### Support low-voltage electricity (`support_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger-car maintenance travel service (`maintenance_travel`)

Actual observed-period maintenance/support trips, person-km with actual occupancy and route. Not initial capital delivery or EOL hauling; complete supplier trips excluded.

- Selected flow: Passenger-car maintenance travel service
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

###### Configured video-streaming support virtual-machine service (`support_compute`)

Actual billing/helpdesk/management compute outside complete platform packages; exact VM unit/configuration.

- Selected flow: Configured video-streaming support virtual-machine service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_partition | Subdivide direct work/meter/provider stages first. For each remaining homogeneous pool p and each mutually exclusive temporal slice, f_p=driver_target/sum(driver_all_functions) with a complete compatible physical denominator; Q_attributed=sum(raw_Q_p*f_p). Keep active/load-dependent and reserved/idle baseline pools distinct. Device active time, storage byte-hours, measured CPU/work, reserved capacity and packet traffic apply only to physically related pools, not one universal byte factor. Retain all other works/services/users/formats/channels in denominator. Every selected profile also applies calendar_pool_reconciliation to the complete declared calendar pool, including pre-request/inter-request holding, before cohort normalization; request-active windows never replace that calendar pool. No price-based free=zero assumption; justified fallback economic shares require sensitivity. | itu-l1410-2024 |
| allocation_lifecycle | Apply date/lifetime or actual-event attribution first to raw asset/content/capital stages, then only the still-unapplied physical sharing, then divide once by U. Already supplier-allocated/content-specific stage data is not allocated again. Track scope/driver/factor ledger at each step. Fixed video_service is never allocated/normalized. No automatic recycling/avoided-physical-release credit; treatment model and substitution claims are separately evidenced. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | accepted media or actual availability supply | receiver/manifest/rights and resource records | profile/content/event/version; live/VOD/timeshift; manifest/segment/view/receiver/epoch IDs; media timestamp/timebase/duration; codec/ABR/quality and required audio/subtitle/accessibility; receiver integrity/decode; actual received/rendered/background/mute/display and media/wall clocks; speed/pause/stall/seek/replay/live delay; ads/trailers; actual rights/native term/calendar dates/audience/capacity; terminal states/mandatory support; calendar S/pools/residual; annual totals | Apply profile_denominator and media_time_accounting. Reconcile server/CDN and qualified receiver telemetry/sampling, required tracks/quality and functional acceptance; HTTP alone is not usable duration or watching. Separate accepted media, presentation and attention. Native availability terms and quality are homogeneous; do not pool month/year/event passes as equal1. Complete cohorts require each member true terminal state and mandatory-support closure/whole inventory coverage; cutoff is not failure. Build full calendar baseline/cohort/other-output/residual conservation, no imaginary future media/users. | s; h; Item(s); octet | Every session/segment/quality/rights change and period closure | Actual functional cohort/native term and independent calendar S | Actual origin/CDN/network/receiver/availability instances | per reference flow | Quality/timebase/decode/terms/terminal-support and conservation proof |
| cp_energy | all | electricity | meters/state telemetry and provider LCI | meter/topology; voltage/mix/loss; interval kWh; active/idle/off/standby; PUE components; device time states; shared functions; provider coverage | Integrate actual interval meters; unmetered state estimates need measured configuration-specific power/time evidence. Never apply a generic kWh/GB factor or infer viewing from powered time. Separate total-facility from IT meters/PUE; count each cooling/UPS component once | kWh; MJ; h | Interval or monthly plus configuration changes | Same resource windows as profile; annual totals retained | Actual sites/content work and user population | per reference flow | Meter calibration; state samples; complete meters/provider overlap map |
| cp_supplier | platform | cloud/storage/CDN/network/authentication | native contracts/counters and supplier LCI | configuration; native unit; replicas/cache layers; reserved vsvariable scope; regions; handovers/layers; actual GB/h/requests; all manufacture/use/EOL/content/user stages; supplier segments | Match actual native units and configuration/quality. Storage1GB-hour package=sum(reserved bytes*hours)/10^9; transfer1GB package=matching measured octets/10^9. Distinguish reserved/used capacity and complete-vs-disjoint baseline/variable models. Trace actual fixed/mobile/satellite access, all lifecycle stages or explicit gaps; do not expand already included segments | h; Item(s); octet; GB | Monthly and supplier/configuration changes | All profile resource windows with zero-use baseline | Actual bounded provider segments | per reference flow | Native invoices/counters and exact stage/segment/replica matrix |
| cp_content | content | original/live/revision/encoding/accessibility/software | actual original project/live/supplier records | content/live-event/version/rights-source; original project/live-event/revision dates; actual capture/performance/staging/camera/lighting/audio/editing/encoding/ABR/accessibility/software; historic equipment/energy/travel/venue; supplier job scope/native unit; all streaming/download/broadcast/physical/format beneficiaries; reusable version life/holding; calendar S/drivers/unresolved pool | Build historical own jobs from original actual production windows and equipment/capital/EOL shares before distinct finite reusable-content attribution. Live capture/encoding is actual event work over its matched horizon, not automatically a new master per receiver or fictional historic lifetime. If live work also becomes VOD/archive, use a conserved supported beneficiary/stage ledger rather than count it twice or assume future views. Revisions, subtitles/ads and encoding renditions are stage-exclusive actual jobs; complete suppliers replace covered own inputs. Content calendar holding and baseline enter calendar_pool_reconciliation; unknown historic content, life or positive attribution remains blocking gap for complete lifecycle. | Item(s); h; kWh; kg; person-km | Every event/project/version/beneficiary change | Original production/event distinct from content service calendar | Actual content production and all beneficiaries | per reference flow | Project/event/supplier LCI/device/energy and allocation ledger |
| cp_assets | assets; user | each hardware/EOL cohort | physical register and actual treatment records | uniqueID/configuration; measured stock Item(s)/kg; actual install/exit; time slices/stock changes; ongoing proof; total life hours; kg/Item(s); all uses; supplier stages; EOL mode; retirement/storage/treatment masses/dates | Use actual stock-change pieces and half-open observed holding intersection including idle/off/repair. No hypothetical year-end stock*full year. Measure mass per configuration; integrated device/components exclusive. Preserve actual retirement ledger separately from modelled lifetime EOL; use one model per cohort/stage. Add each actual extra host/access-device type as its own specific atomic row, not a combined equipment selector | Item(s); kg; h | Every install/exit/stock change; annual reconciliation | Actual resource windows with dated lifetime evidence | Actual platform/content/user devices outside suppliers | per reference flow | Registers; actual weighing/specification and life evidence; retirement/storage/treatment balance |
| cp_capital | assets | initial freight/install and EOL transport | bills of lading/install/collection records | stage/cohort; native LCI/mode; actual loads/routes/km/return legs; packaging boundary; configured jobs/hours/tools/energy; actual crew/occupancy; covered supplier stages; asset phi; EOL mode/date/carry-in-out | Require complete supplier delivery/install/EOL transport coverage or measured disjoint native stages. Road tkm vsvehicle-km and installationjob vsinstallerhour alternatives are mutually exclusive for one stage; job/hour requires exact configured service LCI. Apply capital_attribution to linked cohort; annual maintenance stays cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | Each delivery/install/haul | Actual initial stages may precede observed windows; EOL event/date bridge explicit | Linked asset/cohort stages outside supplier coverage | per reference flow | Loads/routes/occupancy and job logs; native unit/LCI/stage ledger |
| cp_cooling | platform | water/refrigerant and releases | whole-boundary meters/stores/equipment ledger | water in/out/storage; density/water fractions; evaporation/drift; species; installed+store gas opening/closing; bulk/precharged-equipment in; charged-equipment out; recovered external product/waste; transfers; mixture fractions | Close whole-boundary water and installed-plus-store refrigerant balances with actual data. Internal charging/recovery transfers cancel. Factory precharge enters stock but is not second bulk purchase; charged exits and recovered bulk exports are distinct. Separate direct releases from offsite treatment. Unknown residual is unresolved, not assumed evaporation or fixed leakage rate | kg; m3; h | Each event plus monthly/yearly stock closure | Same resource windows; opening/closing on exact dates | Actual water-cooled/R410A systems only; other chemicals/species own cards | per reference flow | Meters; densities/composition; service/weighing and precharge/exit records; conservation checks |
| cp_fuel | platform | diesel and combustion species | fuel stock/meter and stack/engine records | opening/in/out/closing kg; actual tests/load/hours; species-specific measured mass or factors; control/engine scope; upstream included emissions Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile actual diesel burned and test/outage operation. Each direct species uses measured emission or applicable species-specific factor times actual fuel once; no carbon mass toCO2e shortcut or duplicated upstream generation Reconcile source-specific releases with the net total on the same boundary. | kg; h | Each fuel/operating event; annual closure | Same resource windows | Actual diesel generator only | per reference flow | Fuel mass balance; stack/engine/control-specific evidence |
| cp_support | support | office/management/maintenance | dated provider/work/travel records | task/configuration; compute hours; office power; actual maintenance trip mode/persons/km/occupancy; supplier inclusions; all supported functions | Attribute actual support to content/platform/user functions with complete drivers. Maintenance person-km preserves actual occupancy/route; never substitute it for initial capital freight. Own/provider complete stages mutually exclusive | h; kWh; person-km | Monthly and event based | Same profile resource windows | Attributable video-streaming/support activities | per reference flow | Work/trip and supplier records; complete sharing ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | video_service | Choose exactly one homogeneous profile/content/quality scope. ACCEPTED_MEDIA: U=D_media_seconds/3600, where D is the sum of receiver-accepted usable video timeline intervals from media_time_accounting; it is neither wall time, rendered/attended viewing, rights nor completed-title count. AVAILABILITY: define an actual finite native agreed term/convention and capacity/rights/audience scope; for each real service instance i, U_i=union(valid in-force supplied commitment intervals intersecting observation scope)/actual full native-term duration_i on its documented calendar basis. U=sum U_i only within the same actual term/calendar convention and homogeneous quality/capacity scope; do not sum month/year/event-pass/different rights as equal1 or force all months into fixed days. Union aliases/logins of one commitment; actual separate services remain separate. Idle/no-play and operational outage remain in valid promised commitment while in force; dated true contract suspension/cancellation differs from a fault/refund and is evidenced. Anonymous/open services use their actual named publication/channel availability instance and audience/capacity, not fictional per-viewer licences. Retain separate measured operational availability/quality. Profiles are never summed/compared merely because both use Count. Fixed video_service stays1 Item(s). U must be finite>0 for normalization; zero/unknown accepted media retains complete resources and no successful media-hour result, while a real positive availability service remains reportable under its own profile. | cp_function; media_time_accounting; actual terms/intervals/native duration and quality | Compatible positive U of selected profile only | unsd-cpc30-video; rfc9317-media; itu-l1410-2024 |
| media_time_accounting | ACCEPTED_MEDIA and quality ledger | For each actual requested session/receiver/view and documented delivery epoch, map accepted segments/frames with exact media timestamps/timebase/version and all required decoding/audio/accessibility dependencies to usable half-open video timeline intervals. Convert actual timebase to seconds; union overlaps across retries, ranges, ABR representations and synchronized audio/subtitle/metadata tracks on that same timeline. Do not add audio/video durations or split stereo eyes that form one promised presentation. Genuine independently promised camera views/receiver streams may be separate units only with declared boundaries; duplicate mirrors/previews are not extra units by default. D=sum(length of these unions) for the selected quality stratum, with integrity/decode evidence or explicit qualified receiver sample. Below-quality, invalid or unknown intervals retain their failed/degraded resource burden in the relevant cohort/calendar pool; do not hide them in an unproven other-output bucket or silently treat missing quality as successful. A new actually requested replay/delivery epoch may add newly supplied usable intervals; buffered reread without new stream supply does not. Reset/seek/discontinuity handling is logged, never fill missing time. Speculative prefetch/cache fills without evidenced receiver functional acceptance add no D; retain all resource work. Delivered-but-not-rendered usable media remains delivery, not watching. Record media seconds, wall timestamps, presentation speed, pauses/stalls, live latency, actual render/background/mute/display states separately:2x play does not double received media timeline, a pause/stall adds no new media, live delay is not extra content. Human attention/completion is unknown absent separate evidence. Ads/trailers count only according to declared boundary_advertising profile with matched resources; never inflate main-content U with their duration. | cp_function; receiver/manifest/timestamp/quality logs | D_media_seconds, not watching/wall time | rfc9317-media; rfc9111-cache |
| scope_matching | all inventory except fixed video_service | Declare selected profile and result_kind=complete_cohort or period_throughput before normalization. For ACCEPTED_MEDIA complete_cohort, every submitted session/request member needs an evidenced accepted/actually failed/cancelled/expired terminal outcome; a report cutoff alone is not failure or closure. Include all actual direct work through the full matched horizon, later retries and mandatory support necessary to fulfil the function, completed or covered by evidenced compatible complete inventory for its whole scope. Any in-progress member/open required support prevents complete lifecycle claim; use bounded partial/period or separately labelled estimated scenario, never invented future output/resources. Add assigned pre-request/inter-request calendar S resources through calendar_pool_reconciliation. Track opening/closing in-progress/buffer/cache/rights/support and cross-year bridges; do not divide one-year resources by multi-year output. period_throughput uses complete attributed same-period resources and same-period media U, only a throughput mean, not whole-cohort/session lifecycle. AVAILABILITY matches resource/calendar and real term intervals/quality, retaining no-play/idle/failure burdens; full-term/cohort claims require actual term closure and mandatory support coverage, otherwise declare bounded proportional-period results. Preserve complete annual/calendar basic resource/output/use report where applicable, even zero media. Historical content uses original production windows, then separately evidenced content reuse over full actual declared service S. Required user decoding/rendering/DRM/accessibility/support is primary; optional later unrelated use is explicitly separate, not a means to exclude promised function. | cp_function; complete functional/event/calendar/obligation ledger | Matched profile resources and annual/cohort results | itu-l1410-2024; rfc9317-media |
| calendar_pool_reconciliation | video streaming; shared release/content/ICT calendar resources | Independently declare a finite calendar production/service scope S with actual start/end and all disjoint holding/service time slices, supported by release/retention/reservation records; it need not be a calendar year and must not be shortened to request activity. For every resource/stage pool p, include all actual holding before the first request and between requests within S: initial-content video-release-service equivalents from content_attribution, reserved capital/capacity, storage/replicas/cache, standby/power and support. Keep direct request work separate to avoid duplication. Partition the complete pool over mutually exclusive tracked request cohorts/actual availability instances and actual other compatible outputs/functions using complete supported physical drivers for that pool, including its baseline (e.g. attributable reservation/capacity-time or maintained storage/availability); active bytes/time alone cannot delete baseline. For each pool and slice, Q_total_p=sum(Q_assigned_to_each_cohort_p)+Q_other_outputs_p+Q_unresolved_p. Record drivers, shares, units and boundaries so every resource portion appears exactly once; sum the slice ledger back to the full S pool. Proven other outputs require actual functional owners and driver evidence, not a bucket for unexplained target burden. For the selected actual service cohort/profile, add its assigned calendar quantities, even those predating its request entry, to its nonoverlapping direct-event and declared post-delivery resource quantities; normalize this matched total once by its selected-profile U. Zero-output pools and unsupported/zero-driver allocations stay explicit unresolved quantities: never invent future deliveries, force a year, renormalize only onto active windows, or discard idle stock. If any target-relevant pool lacks evidenced positive attribution or has unresolved quantity, full lifecycle supply normalization is unavailable even when selected-profile U>0; disclose the gap and only clearly bounded partial/period results. | cp_function; cp_content; actual calendar S; complete baseline/resource/driver ledger; all cohort/other-output IDs | Conserved calendar pools and matched disjoint cohort resource totals before normalize_service | itu-l1410-2024 |
| normalize_service | all inventory rows except video_service | Per-reference exchange=already attributed Q_scope/U for the selected functional profile/quality/result kind. Do not apply sharing or life fraction again. Fixed video_service remains1 Item(s), never allocated/divided. Invalid/zero U triggers unavailable normalization/manual review; do not remove annual/idle/failed burdens or create a zero-impact service. Per-item labelling does not promote a period-throughput mean to complete-cohort lifecycle or equate availability-term results to media-hours. | profile_denominator U; attributed Q_scope | Quantity per1 Item(s) selected functional profile, quality and result kind (complete cohort, bounded period or actual availability term within declared scope) | itu-l1410-2024 |
| asset_attribution | all equipment input and hardware waste rows | Partition actual stock changes into nonoverlapping pieces j. a=max(actual holding entry,resource_window_start); b=min(actual holding exit,resource_window_end), or window_end for documented ongoing assets. overlap_h=max(0,b-a). Raw input equivalent=q_stock,j*overlap_h/L_h with finite evidenced positive total calendar life consistent with known age; include idle/off/repair. Sum disjoint windows, never duplicate overlapping cohort windows. Default modelled EOL equivalent uses same phi and measured kg/Item(s), while kg stock stays unchanged; complete treatment/retention fractions apply once. Actual retirement mass/date/storage/treatment ledger is separate. An explicitly justified observed-EOL model uses events inside its matching scope and replaces the same supplier/modelled EOL, not adds. Own/provider/assembly components exclude each other. Physical sharing then normalization each once. | cp_assets; actual dates/stock; measured mass; L_h; EOL mode | Date-supported raw equipment/EOL equivalents | itu-l1410-2024 |
| content_attribution | video_production, package_artwork, video_encoding, software_creation and associated own production resources; video_revision | Assign every production job to actual initial video/software cohort or actual current update, with disjoint stage coverage. For own initial production, first build the complete historical job inventory: measure its original project energy/work and attribute its equipment/manufacture/EOL/capital stages over that actual production window with equipment life and sharing; then treat that complete job inventory as q_complete_cohort. Do not also count those historical production assets as current release-operation assets. The two life factors concern distinct objects (production equipment service and subsequent video-content service), each applied once. Initial raw annual content-stage equivalent=q_complete_cohort*overlap_h/evidenced_total_content_life_h for actual released/held version slices, before still-unapplied allocation across streaming/downloads/physical-release/formats/channels. No infinite life, invented lifetime viewer/delivery count or zero legacy burden. Reconcile known age/withdrawal and update/version replacement, avoid allocating the same creation twice via initial job plus own work or via each rendition. Current update job resources are observed in their matched scope and not multiplied by an initial-content life factor; content-staged substantial new video version may use a separately evidenced new cohort. Lifetime alternatives require explicit supported denominator and sensitivity; incomplete historic data remains gap. Then allocation_partition and normalize_service once. | cp_content; content stage dates/life/reuse and supplier map | Content-production resource equivalents and actual update resources | itu-l1410-2024 |
| live_content_attribution | video_production, video_revision, video_encoding and actual live resources | Inventory actual live production/capture/encoding/venue/travel/energy/device service over real event/preparation/wrap-up windows, including failed/unbroadcast work; equipment uses that real window and its own life once. Do not apply a fictional content-life factor again to pure one-event live work. Shared event/VOD/archive/other channels require complete supported beneficiary/stage partition; actual reusable content gets a separately evidenced version/finite life or closed beneficiary pool. Original production is not repeated and imaginary future views cannot erase burdens. Then calendar pooling and one profile normalization. | cp_content; actual event/production and reuse ledger | Actual event resources and supported reused-content shares | itu-l1410-2024; rfc9317-media |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | Initial full stage quantity for cohort j times phi_j=overlap_h/L_h from asset_attribution; do not multiply a full-cohort shipment/job again by installed count. Split shared loads/jobs once by complete measured chargeable mass/volume/work drivers, then each cohort phi. Native tkm=(actual carried kg/1000)*actual attributable km only with matching LCI; vehicle-km/person-km retain actual routes/return/occupancy scope. No default mass/distance/occupancy or worker-hour factor. EOL lifetime stage uses same phi; observed-EOL hauling uses actual matching event/date with retirement/storage/haul carry-in/out bridge and no second phi. Complete supplier/treatment transport excludes overlapping own stage. Then physical allocation/normalization once; maintenance remains observed-period cp_support. | cp_capital; cohort phi/native stages | Native-unit capital and EOL stage equivalents | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | On a water-only kg basis, total release=opening water+external water in-closing water-external liquid/other water out. Each volume uses actual finite positive density times finite water mass fraction in[0,1]; kg water stays same mass basis. Separately determine vapour and droplet drift from measured/supportable observations; close all other streams/storage including chemicals water. Negative/unexplained residual is error/review, not automatic evaporation. Wastewater treatment is not direct water-to-air release. | cp_cooling; storage/density/composition and releases | Separate water-only mass flows | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | For the whole installed-equipment plus store boundary: release=opening contained mass+external bulk in+precharged equipment in-closing contained mass-external recovered product/waste out-charged equipment out-other evidenced external out. Internal equipment/store charging/recovery transfers cancel. Do not double-count factory charge as bulk purchase or charged exit as recovered export. For species s, mass_s=whole release*actual released-mixture fraction_s; fractions finite nonnegative<=1 and all actual constituents close to1 with uncertainty. Do not silently normalize away missing species or assume leakage composition equals factory blend where fractionation matters. Add other real species as separate atomic rows. Offsite reclamation/destruction emissions are not onsite leakage. | cp_cooling; complete stock/equipment/constituent ledger | Actual chemical mass by released species | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Direct species mass is measured stack mass or actual diesel burned*applicable engine/load/control-specific kg species/kg diesel factor, once. Preserve fuel tests/outages; factor uncertainty/units and any carbon-toCO2 conversion evidence are required. No invented universal combustion factors or duplicate upstream electricity generation emissions. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_fuel; actual burn and species evidence | Separate direct emission mass | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | functional profile and annual/cohort results | Complete reference qualifiers, selected profile/homogeneous term/quality, media timebase/receiver acceptance or availability and U. Media/wall clocks/playback/watching stay distinct; zero-play availability remains. Annual report includes total resources, accepted media/rights/actual user states, failed/in-progress/idle and conserved baseline. Unresolved relevant pools or open members/mandatory support block complete lifecycle. | cp_function; profile_denominator; media_time_accounting; scope_matching; calendar_pool_reconciliation |
| dq_resources | video quality/tracks/ads/views | Reconcile manifest/version/segment timebase, required tracks and usable decoding evidence; duplicate bitrate/audio-video tracks do not add duration. Qualify genuine views, replay epochs, ad/trailer/main content and foreground/background/display states separately; no human attention inference. | cp_function; actual manifest/receiver/quality and resource evidence |
| dq_content | content/software production | Content original/update/format/channel stages have no overlap and no automatic legacy-zero. Evidenced life/reuse/withdrawal matches actual version age and holding; missing historical resources/forecast life uncertainty is explicit sensitivity. | cp_content; supplier/project and version ledger |
| dq_hardware | devices/capital/EOL | Actual stock-change time pieces, measured mass, total calendar life and stage coverage support hardware and freight/install/EOL values. Empty date intersections are valid zero overlap; actual entry/exit dates remain ordered. Distinguish modelled lifetime waste from observed handling and storage carry-in/out. | cp_assets; cp_capital; actual register/haul/treatment |
| dq_supplier | provider/user overlap | Each stage has one owner/native unit and exact included resources; complete services replace included hardware/power/content/user/EOL, uncovered segments remain gaps. Retain fixed capacity and actual receiver decoding/rendering/required support in the primary scope and separately declared optional later behaviour; unknown human viewing remains explicit. | cp_supplier; cp_energy; full supplier matrix |
| dq_identity | identities/quantity uncertainty | Exact reference and nonverified flow identities remain unresolved until direct confirmation. Count/energy support is not service applicability or scientific approval. Do not invent category-wide amounts/lives/viewing rates; specific actual studies must disclose measured amounts, uncertainty, calibration and representativeness. | Manifest gaps; actual records and identity receipts outside canonical content |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_profile | Require one profile, homogeneous actual term/quality and positive U; ACCEPTED_MEDIA media-hours differ from wall time/watching, AVAILABILITY never equates month/year/unlike rights as1. Fixed video_service stays1 Item(s). Complete cohorts require each member true terminal outcome and mandatory support completed or compatible full-inventory coverage; cutoff is not failure. Open members/obligations or relevant unresolved pools permit only bounded partial/period or separately labelled estimate, never invented future output. | unsd-cpc30-video; itu-l1410-2024; rfc9317-media |
| validation_conservation | Reconcile resources/versions, recipient/range/duplicate counters, cohort temporal bridge, supplier stage matrix, complete sharing drivers, calendar_pool_reconciliation equality and stock/water/species mass balances. Relevant unresolved calendar pools block complete lifecycle delivery results, including when selected-profile U is positive; an unproven other-output bucket cannot hide target-applicable baseline. Do not add both ends of transfer or included supplier/assembly stages. | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_numeric | All amounts, dates/durations, powers, loads, counters, lives, weights, densities and factors must be finite; quantities/weights nonnegative; every used denominator U,L_h,actual full native-term duration,media timebase conversion,total sharing driver, conversion density or intensity counter is strictly positive. Fractions are finite in[0,1]; complete species/destination mixtures close to1. Invalid negative residuals, missing measurements, unmatched unit/temporal scopes or unknown denominators trigger error/manual review. Empty date overlap may be zero without deleting valid annual/idle resources. | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_scope | All physical extra devices/fuels/chemicals/media and constituents are specific atomic exchanges if actually present; omission is evidenced, not assumed from illustrative inventory. Official low-voltage flow only for actual compatible end-use supply. No invented UUID, range, generic intensity, viewing-completion or scientific-approval claim. | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024; rfc9317-media; rfc9111-cache |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Profile-specific streamed-video content inventory including required content/ICT/user/support lifecycle |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching profile, content/live scope, quality, receiver/term, clocks and actual service/usage/calendar boundaries |
| excluded_use | Unqualified impact per viewer/title/byte, human attention claim, unlike availability/media-hour comparison or omitted required support |
| required_metadata | All reference qualifiers and supported profile rules; full calendar/cohort/rights/quality ledger; original/live/user/provider stage allocation |
| required_quality_disclosure | Unknown receiver/attention, quality/timebase and sample coverage; historical/live/provider gaps, unresolved pools and term/support closure; quantity/life/mass uncertainty |
| update_trigger | Profile/rights/calendar term/quality/live content/ABR/ads/views/accessibility, supplier/device/energy/use or evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-video | official_guidance | UNSD CPC3.0 Explanatory Notes30June2025,printed441,84331/84332; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Entire Internet-streamed video-data category and adjacent download boundary; no default quality/format/LCA factor |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service where applicable, realistic usage, ICT/user/service lifecycle and physical allocation. Specific media/term, historic/live content and calendar/cohort formulas are author methods requiring actual records, not prescribed video factors |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | Partial/combined response, validators and304; no cache-hit zero lifecycle or viewing inference |
| rfc9317-media | standard | IETF RFC9317 Operational Considerations for Streaming Media,October2022,1.1–1.2,3.4,4.4,5.1–5.2,5.4; https://www.rfc-editor.org/rfc/rfc9317.txt | Streaming/endpoints/live/on-demand, cache/preload/truncation, adaptive renditions/tracks and advertising insertion. High-bitrate technical examples do not restrict the category or give energy/viewing factors |
