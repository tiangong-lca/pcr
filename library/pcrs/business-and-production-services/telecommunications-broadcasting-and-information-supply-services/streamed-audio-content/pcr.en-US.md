---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-audio-content
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Streamed audio content

## 1. Scope and Applicability

UN CPC3.0 84322 includes streamed audio data sent over the Internet. Apply across actual music, spoken-word, narrated/book/educational audio, podcasts, interviews, news and other audio, live or on demand, where the product supplied is streamed audio content. Do not restrict the category to a music brand, codec, file format, subscription or only high-bitrate/open-network examples. A podcast can be streamed or downloaded; classify its actual supplied function, not its label. Source: `unsd-cpc3-2025`, PDF441.

Distinguish this content from technical infrastructure/storage/encoding/support streaming services83152, musical audio download-and-store84321, broadcast originals84611, radio programme line-ups84621 and broadcasting84631.83152 explicitly contains technical audio/video streaming services, while84631 excludes those and streamed content; the word streaming alone cannot decide overlapping contracts. Separate actual content and platform stages; unresolved product-specific classification stays review. Previously recorded/licensed material retains upstream creation burden. Rights, technical receipt, rendering and evidenced listening are different functions; no HTTP/byte/session status proves a human listened. The profiles and mass/cohort calculations below are authored operational methods informed by official ICT guidance, not global environmental coefficients.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-audio-content |
| classification_refs | CPC3.0 84322; `unsd-cpc3-2025` |
| covered_products | Internet streamed audio content, live/on-demand music and non-music, paid/free/ad-supported, actual declared content/function |
| excluded_products | Standalone streaming technical platform83152; download-only musical files84321; standalone broadcast original/programming/broadcast846; telecom access and unrelated video content |
| representative_product | One declared profile-specific access entitlement, received/rendered audio media-hour, or evidenced listener wall-clock hour |
| production_route | Original/licensed audio → capture/edit/mix/master or live contribution → encode/rights/origin/cache → actual access/client → declared technical rendering or evidenced listening; maintenance and retirement |
| market_state | Actual programme/work/version and service-quality/endpoint offered in a declared period or matched all-period request cohort |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Exactly one function from profile_entitlement, profile_received, profile_rendered or profile_listener; no automatic mapping among them |
| How much | 1 profile-specific Item(s): one actual-term entitlement, one recipient media-hour received, one endpoint media-hour rendered, or one listener wall-hour. D is the corresponding eligible equivalent count |
| How well | Content/work/programme/version/span; live/on-demand; codec/sample clock/channels/quality or evidenced ABR mix; endpoint/completeness; latency/stall/drop; mute/background/silence/speed/replay and listening evidence as relevant |
| How long or cycle | Actual offered term for entitlement; defined media timeline and actual request/render/listening timestamps for duration profiles; W timezone/UTC and full-cohort versus period mode |
| reference_flow_link | `audio_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Streamed audio content service, declared functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | selected profile and temporal mode; actual content/title/work/version/rights/span; live/on-demand; quality/channels/codec/sample clock/ABR; technical endpoint; actual term or media/listener-hour definition; request/admission/recipient/traversal identities; duplicate/retry/seek/replay/ads/prefetch/mute/background/silence/stall/speed; W and resource windows; D; historical creation/reuse and idle-pool allocation; supplier/access/client/optional listening lifecycle and EOL gaps |

Declare all qualifiers in metadata or equivalent package fields. Count is the verified scale for one declared service unit, not a universal audio product identity or a time-unit UUID. A profile-specific service UUID remains unverified.3600 seconds per hour is an exact unit definition, not a bitrate, energy or listening-efficiency coefficient.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| profile_entitlement | audio_service | Number of items | Item(s) | One actual offered subscription/access term for one specified eligible account/seat, content catalogue and homogeneous rights/quality/bundle, stratified by the same declared sold-term definition and duration/calendar convention. Do not sum one-month and one-year or other heterogeneous offers as equal units; preserve comparable seats/catalogue/quality. Natural actual date-length differences within the same offered calendar-month/year convention may use their true endpoints, never a forced365-day year. Do not force subscription on event supply. D=sum_e duration(union(valid same-entitlement intervals[e]) intersect W)/duration(T_e), T_e the actual contract term with timezone-to-UTC endpoints; deduplicate duplicate records for the same entitlement/seat/term. Retain fractional periods, reserved idle and valid-contract outage; remove effectively cancelled intervals, never replace by achieved uptime, bytes or sessions. Numerator covers the same eligible W entitlement resource intervals plus attributable content share, not an entire contract numerator over fractional observed D. |
| profile_received | audio_service | Number of items | Item(s) | One recipient audio media-hour technically received: D=sum eligible decoded-ready media-timeline seconds/3600 at the declared client endpoint, for specified content/version/requested spans and admitted stream traversals. Validate complete codec frames and required initialization/decryption metadata at that endpoint, not origin/CDN egress. Count partial programme duration only as that duration, never a complete song/episode. Per endpoint/content/traversal/quality, union media intervals across retries/ABR copies/range fragments; an intentional new replay traversal requires actual evidence, not a network retry. Valid admitted-stream buffered material can be received but unplayed; disclose it. Unadmitted speculative prefetch, cache fill, corruption, missing keys and invalid/incomplete frames remain workload, not eligible receipt. No playback or human listener inferred. |
| profile_rendered | audio_service | Number of items | Item(s) | One endpoint audio media-hour actually decoded and advanced through the declared audio-renderer path: D=sum verified rendered media-timeline seconds/3600. Use frame/sample/timestamp/render evidence, not UI session duration, a seek jump or bytes received. Exclude paused/stalled/dropped or never-rendered intervals. Declare whether muted or zero-volume renderer processing is included; keep mute/background/output-route state separately and do not call it audible or human listening. Actual programmed silence remains part of the content timeline. Playback-speed changes alter wall time/energy; retain actual speed and rendered media time. Deduplicate technical retry/ABR copies, count evidenced deliberate rendered replays by actual traversals, and disclose concurrency/endpoints. |
| profile_listener | audio_service | Number of items | Item(s) | One evidenced person wall-clock hour of the specified streamed audio listening scenario: D=sum_p duration(union(eligible actual listening intervals[p]))/3600. Require declared direct observation/study/participant evidence and operational audibility/presence rule with uncertainty; foreground app, speaker output, unmuted state or a click alone is insufficient. Do not infer attention/comprehension. Deduplicate overlapping intervals per person; multiple real listeners require evidenced population, not one device=one person. Exclude absent/inaudible time under that rule; disclose background, programmed silence and actual playback speed. Listener wall-hours are not received/rendered media-hours, especially at changed speed or unattended playback. |
| event_temporal_modes | duration profiles | Profile-specific count | Item(s) | Declare one mode. complete_cohort: define the entire finite request/admission cohort C (e.g. all eligible requests started in W, including failed/no-output attempts) and actual closed observation/support endpoints; D is its own total eligible received/rendered/listener equivalent count across all periods. Include all matched historical content production, preparation/holding, failed/retried delivery and declared receiving/listening/support resources; W selects C, not a clip on historical work. A complete result requires evidenced terminal outcomes for every cohort member and closure of all mandatory support in the declared function. An arbitrary observation cutoff is not evidence of request failure or support completion. Unknown/censored/still-open outcomes or unclosed mandatory support prohibit a complete-cohort result; disclosure permits only explicitly partial, period or scenario reporting, never upgrades a gap to complete. period_throughput: divide actual same-W resource inventory by same-W eligible duration output only; retain carry-in/out/in-progress/failure work and disclose stocks. Label this period resource/output ratio, not full lifecycle or causal burden per delivered request. Never mix modes or divide annual resources by multi-period output. |
| measurement_quality | all profiles | Profile/content/quality strata | Item(s) | Choose one profile, content function/scope, quality/channel/codec or evidenced comparable ABR mix, endpoint and temporal mode per dataset; entitlement additionally requires one homogeneous offered-term definition/duration-calendar convention with comparable seat/catalogue/quality, no mixed monthly/annual offers; report unlike results separately. Number-of-items identity does not make entitlement, media time and listener wall time interchangeable. Define actual source programme/track/episode/live timeline and requested spans. Technical clock/sample rates and timestamp wrap/reset/seek rules must be known; no fixed codec/bitrate/sample-rate assumption or default media-to-wall/listener conversion. |
| measurement_traffic | all technical workload | Data quantity | GB | 1GB=10^9bytes;GiB=2^30bytes;1byte=8bits. Retain original interface/layer/up/down/headers/compression/reset and retry semantics. Count all attributable origin, contribution, cache fill/refresh, multicast/unicast, advertising and failed/prefetch traffic as actual workload, not all as target audio output. Never sum path copies into unique media duration or convert bitrate into generic energy. |
| measurement_energy | electricity cards | Net calorific value | kWh | Verified general AC end-use supply requires actual voltage/geography/mix qualifiers. Native MJ=1;1kWh=3.6MJ once. Separate IT/audio/charging/amplification/facility meters and grid/generator supplies; nameplate loudspeaker wattage is not measured consumption. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual audio content/rights and live/on-demand route, selected profile and matched resource/cohort windows |
| starting_condition_role | Foreground streaming content service linked to upstream creation and real ICT/audio lifecycle |
| product_classification_scope | CPC3.0 84322 |
| recursive_input_rule | Acquired same-category content enters once with explicit content/version/rights/stages; distinguish content licence from technical platform and do not rebuild embedded production |
| upstream_dataset_requirement | Actual master/programme production, live contribution, encoding/platform/CDN/access, devices/facility manufacture, utilities, maintenance/transport and EOL |
| disclosure | Profile/quality/endpoint, temporal mode and original/reuse content, shared holding/idle pools, provider stage/native unit, receiving/rendering/listening and lifecycle gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_category` | content versus technical supply | Supply of actual Internet audio content is the scope. Technical infrastructure, hosted encoding/storage/platform83152 may enter as upstream services but are not this final content output.83152 and84631 distinctions require actual contractual product and function; streaming technology alone does not determine classification. Downloads for later playback are distinct from streaming supply; the high-bitrate/open-Internet definition in RFC9317 is a scoped technical example, not an extra CPC exclusion. | `unsd-cpc3-2025`; `rfc9317-2022` |
| `boundary_content` | original and acquired production | Include actual composition/research/script/performance/narration/reporting, recording, editing/mix/master, encoder/format preparation, corrections/remasters and support/travel. Historical owned original/update inventory B_c is first built using its actual production-window meters, dated stock/calendar life/EOL and physical activities, then allocated across all music/spoken/live/recorded, print/other licensed reuse beneficiaries as evidenced. Current streaming W does not clip historical creation. Rights fees, free content and old masters are not zero lifecycle; full original is not repeated per play/rendition. | `itu-l1410-2024` |
| `boundary_live` | live and on-demand routes | Live capture/contribution, real-time encoding and actual event preparation/idle/teardown are included when attributable; acquired full programme supply replaces included own stages. On-demand includes initial master preparation, retained source/rendition storage and updates. Archive-like retention used to deliver this actual stream remains a resource, without reclassifying a separate archive service into audio content. Do not require all microphones/instruments/live encoders for every route. | `itu-l1410-2024`; `rfc9317-2022` |
| `boundary_workload` | encoding, caches and ads | Include attributable ABR encoding variants, DRM/key/control requests, failed/retried/truncated segments, unplayed/ speculative prefetch, cache fill/refresh, held storage and idle/reserved resources. Separate target programme and actual ads/jingles/other functions: ads outside requested content are not target listening duration by default, while their attributable processing/transfers remain allocated workload. Declare bundle-inclusive ad content separately if that is the requested function.304/range/cache status is not proof of full audio frames, rendering or listening; cache hits are not zero lifecycle. | `rfc9111-2022`; `rfc9317-2022`; `itu-l1410-2024` |
| `boundary_receiving` | real access/client and optional humans | Include actual fixed/mobile/satellite access, CPE/receiver/decoder/amplifier/headphone/speaker and charging consistent with selected endpoint/function, via full provider lifecycle or disjoint components. Machine recording is not a human listener. Entitlement uses evidenced actual or explicit modelled use/opportunity and preserves idle readiness. Received profiles include technical receipt workload, rendering/listening additions only in an explicitly declared separate scenario; rendered profiles include renderer path, without automatic human attribution. Listener profile requires real supported people/time. Do not infer car travel, human presence or listening from a powered device. | `itu-l1410-2024` |
| `boundary_pools` | pre-request and inter-event pools | For each mutually exclusive calendar resource pool include all pre-request preparation, master/rendition holding, cache/storage refresh, zero-use capacity and inter-event idle. Partition the full pool across observed request cohorts, ongoing entitlements, other functions and explicitly unresolved/in-progress/future buckets using evidenced capacity-time/content/reservation drivers; weights reconcile to one total, positive denominators. Assigned pool burden enters each selected cohort/profile numerator once before D. Unresolved remainder is reported and blocks a complete result when material; do not erase it, invent future streams or infinite content life, or allocate only variable bytes to successful plays. | `itu-l1410-2024` |
| `boundary_suppliers` | owned versus purchased stages | Choose full compatible provider content/platform/CDN/access lifecycle OR documented disjoint stages/resources. Preserve native h/instance-h/GB-month/GB/execution, class/quality and idle; money is not an activity inventory. Complete supply replaces embedded owned equipment, utility, cooling, software/support and EOL once. A missing route/provider/content stage is explicit incompleteness, not zero. Add atomic cards for actual omitted instrument/device/material/fuel/refrigerant/pollutant and receiving compartment; no combined flow selector. | `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `production` | Audio creation, acquisition and post-production | required | Actual live/recorded content and original/update/reuse cohorts, owned or acquired | Foreground or compatible provider lifecycle | per reference flow |
| `live_capture` | Live capture and contribution | conditional | Live capture/contribution not already embodied in licensed or complete supplier production | Foreground or compatible provider lifecycle | per reference flow |
| `delivery` | Encoding, origin, cache and rights delivery | required | Actual stream processing/delivery and selected reference service | Foreground or compatible provider lifecycle | per reference flow |
| `receiving` | Access, technical reception and declared listening | required | Actual network/endpoint consistent with selected function; human listening only if evidenced | Foreground or compatible provider lifecycle | per reference flow |
| `facilities` | Facilities, cooling and maintenance | conditional | Actual attributable offices/sites and own cooling/power not embedded in provider supply | Foreground or compatible provider lifecycle | per reference flow |
| `retirement` | Matched audio asset retirement and treatment | conditional | Every actual owned asset lifecycle/fate not embedded in a supplied package | Foreground or compatible provider lifecycle | per reference flow |

### Process: Audio creation, acquisition and post-production (`production`)

#### Inputs

##### Product flows

###### Audio production workplace electricity (`production_electricity`)

Actual AC end-use electricity; non-overlapping interval/mode measurements include attributable fixed readiness, idle and cooling/power losses once. Apply the actual resource-window and content-cohort rules; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_electricity)
  - Upper: max(H_production_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for production_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio production workstation (`production_workstation`)

Actual composition/edit/mix/master hardware; software roles and virtual tracks do not create extra physical workstations. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio production workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio recording microphone (`production_microphone`)

Actual separate microphone used for music, speech or other capture; exclude parts already in a complete recorder kit. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio recording microphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio recording interface (`production_interface`)

Actual distinct microphone preamp/ADC interface assembly; integrated workstation/recorder parts are not repeated. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio recording interface
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Portable audio field recorder (`production_recorder`)

Actual separate location/interview/nature recording unit, not mandatory for studio-only material. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Portable audio field recorder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio mixing console (`production_mixer`)

Actual distinct studio/venue console and recorded configuration; no duplicate software mixer appliance. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio mixing console
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Studio monitor loudspeaker (`production_monitor`)

Actual separate powered/passive monitor, with actual count and amplification scope. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Studio monitor loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Studio monitoring headphones (`production_headphone`)

Actual monitoring headphone assembly; do not presume every performer owns a separate new set per work. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Studio monitoring headphones
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Acoustic piano for audio production (`production_piano`)

Conditional actual acoustic instrument stock and production-use share; other actual instrument types require their own atomic asset cards. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Acoustic piano for audio production
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Electronic musical keyboard (`production_keyboard`)

Conditional actual keyboard/synthesizer assembly, not the virtual instrument software running on an already counted computer. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Electronic musical keyboard
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Licensed recorded music master supply service (`licensed_music`)

One identified acquired master/version and actual right scope, linked to upstream composition/performance/recording/editing lifecycle. Royalty cost is not an environmental factor; calc_content.

- Selected flow: Licensed recorded music master supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

###### Licensed recorded spoken-audio programme supply service (`licensed_spoken`)

One identified acquired spoken programme/chapter/episode/version and rights, with actual upstream research/narration/reporting/production. Not automatically a news-agency or broadcast-original classification; calc_content.

- Selected flow: Licensed recorded spoken-audio programme supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

###### Passenger rail transport service (`production_rail`)

Actual content-production/reporting/performance rail journeys and class/geography, not a universal journey per stream; calc_transport.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`

###### Passenger air transport service (`production_air`)

Only actual attributable production air journeys with route/class and native passenger distance; calc_transport.

- Selected flow: Passenger air transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`

###### Passenger car transport service (`production_road`)

Actual attributable road journeys and propulsion/occupancy; do not add fuel embedded in complete transport supply again; calc_transport.

- Selected flow: Passenger car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_road)
  - Upper: max(H_production_road)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for production_road
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Live capture and contribution (`live_capture`)

#### Inputs

##### Product flows

###### Live audio capture electricity (`capture_electricity`)

Actual AC end-use electricity; non-overlapping interval/mode measurements include attributable fixed readiness, idle and cooling/power losses once. Apply the actual resource-window and content-cohort rules; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capture_electricity)
  - Upper: max(H_capture_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for capture_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live audio contribution encoder (`capture_encoder`)

Actual separate capture/contribution encoder appliance; if software runs on existing production hardware, allocate that physical stock instead. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Live audio contribution encoder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Live audio contribution communications terminal (`capture_terminal`)

Actual separate contribution modem/communications terminal with specified assembly and network; no duplication of a whole supplier link. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Live audio contribution communications terminal
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reserved live audio contribution link service (`capture_link`)

Actual provider-native link-hours, endpoint/bandwidth/quality and fixed/mobile/satellite route lifecycle. Keep pre-event/idle reservation; complete service replaces included terminal/energy/space supply; calc_suppliers.

- Selected flow: Reserved live audio contribution link service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capture_link)
  - Upper: max(H_capture_link)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for capture_link
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Encoding, origin, cache and rights delivery (`delivery`)

#### Inputs

##### Product flows

###### Audio stream processing and delivery electricity (`delivery_electricity`)

Actual AC end-use electricity; non-overlapping interval/mode measurements include attributable fixed readiness, idle and cooling/power losses once. Apply the actual resource-window and content-cohort rules; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_electricity)
  - Upper: max(H_delivery_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio streaming origin server (`origin_server`)

Actual self-managed encoding/packaging/origin/DRM/account hardware. Multiple software roles do not multiply a physical server. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming origin server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_origin_server)
  - Upper: max(H_origin_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for origin_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio stream cache server (`cache_server`)

Actual separate owned edge/application cache, including retained copies, refresh and idle; whole CDN supply excludes its embedded stock. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio stream cache server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio master and streaming storage appliance (`audio_storage`)

Actual separately inventoried storage assembly; exclude embedded drives already counted in complete server hardware. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio master and streaming storage appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio streaming site router (`delivery_router`)

Actual own router outside complete supplier equipment/energy coverage. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming site router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_router)
  - Upper: max(H_delivery_router)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio streaming site Ethernet cable (`site_cable`)

Actual installed physical cable length, not media route distance or fibre-strand sum. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming site Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reserved audio streaming virtual-machine service (`hosted_compute`)

Actual native instance-h with vCPU/memory/region/encoding capacity and idle. Complete lifecycle excludes included self-managed server/energy/cooling/EOL; calc_suppliers.

- Selected flow: Reserved audio streaming virtual-machine service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosted_compute)
  - Upper: max(H_hosted_compute)
  - Unit: instance-h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosted_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hosted audio object storage service (`hosted_storage`)

Native stored GB-month with storage class, replica/retention and actual calendar/partial-month convention. Keep pre-request and inter-event stored resources; not transferred GB; calc_suppliers.

- Selected flow: Hosted audio object storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### CDN audio data delivery service (`cdn_delivery`)

Actual supplier-native egress GB/interface/layer/region and cache-fill/requests/idle/lifecycle scope. Origin traffic is not proof of valid endpoint audio duration; calc_suppliers.

- Selected flow: CDN audio data delivery service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Reserved audio streaming platform service (`streaming_platform`)

Actual reserved platform-hours, admitted concurrency/capacity, quality and complete or disjoint lifecycle; include zero-use baseline, not another content-production licence; calc_suppliers.

- Selected flow: Reserved audio streaming platform service
- Flow property / unit: Platform reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Audio encoding execution service (`encoding_execution`)

Only actual provider-native encoding job/attempt unit with specified input-duration/codec/channel scope; failed/extra ABR renditions remain workload. Not a completed listener or media-hour output; calc_suppliers.

- Selected flow: Audio encoding execution service
- Flow property / unit: Execution count / execution
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Audio streaming Internet transit transport service (`origin_transit`)

Actual native transit GB, disjoint from CDN/access packages and not summed as unique payload across path copies; calc_suppliers.

- Selected flow: Audio streaming Internet transit transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Audio streaming Internet uplink reservation service (`reserved_uplink`)

Actual reserved link-hours with endpoints, bandwidth and availability, including no-use periods; separate variable transit only with non-overlap evidence; calc_suppliers.

- Selected flow: Audio streaming Internet uplink reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Streamed audio content service, declared functional profile (`audio_service`)

One selected profile-specific unit: actual-term access entitlement, one recipient media-hour technically received, one endpoint media-hour rendered, or one evidenced listener wall-clock hour. profile_entitlement/profile_received/profile_rendered/profile_listener define distinct functions, not interchangeable because Count units are common.

- Selected flow: Streamed audio content service, declared functional profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_media`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

##### Waste flows

##### Elementary flows

### Process: Access, technical reception and declared listening (`receiving`)

#### Inputs

##### Product flows

###### Audio receiving and rendering electricity (`receiving_electricity`)

Actual AC end-use electricity; non-overlapping interval/mode measurements include attributable fixed readiness, idle and cooling/power losses once. Apply the actual resource-window and content-cohort rules; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiving_electricity)
  - Upper: max(H_receiving_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for receiving_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio streaming smartphone (`reader_phone`)

Actual fixed-Wi-Fi/mobile receiving/rendering hardware, with other/offline use separately allocated. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio streaming tablet computer (`reader_tablet`)

Actual tablet endpoint; not mandatory for other device routes. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming tablet computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio streaming laptop computer (`reader_laptop`)

Actual laptop endpoint, declared browser/app/decoder scope. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio streaming desktop computer (`reader_desktop`)

Actual desktop endpoint and associated separately counted constituents only. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio streaming desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Networked smart loudspeaker (`smart_speaker`)

Actual integrated stream receiver/decoder/amplifier/speaker, no duplicated standalone constituent stock. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Networked smart loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Network audio player (`network_player`)

Only actual separate player/decoder not already in phone/smart speaker/complete receiver. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Network audio player
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### In-vehicle network audio receiver (`car_receiver`)

Actual incremental/attributed in-vehicle audio receiver and power scope. Vehicle propulsion is not automatically caused by listening; separately justify any journey allocation. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: In-vehicle network audio receiver
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_car_receiver)
  - Upper: max(H_car_receiver)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for car_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio listening headphones (`headphones`)

Actual separate wired/wireless headset, including its actual integrated battery/charger boundary; do not duplicate smart-speaker output or embedded battery. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio listening headphones
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### External audio playback loudspeaker (`external_speaker`)

Actual separate loudspeaker/amplification assembly outside a complete receiving kit. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: External audio playback loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Network audio recording endpoint (`machine_recorder`)

Conditional actual machine receiver/recorder with no human listener presumed; keep technical received/rendered function explicit. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Network audio recording endpoint
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio receiving premises router (`reader_router`)

Actual CPE only if not embedded in full purchased access lifecycle; no complete router per stream request. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Audio receiving premises router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Audio fixed Internet access reservation service (`fixed_access`)

Actual native fixed connection-hours and quality/route lifecycle, with justified audio share and no-use baseline; full service replaces embedded CPE/network stages; calc_suppliers.

- Selected flow: Audio fixed Internet access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Audio mobile data transport service (`mobile_access`)

Actual provider-native mobile data GB/interface/quality with complete or disjoint lifecycle. Do not turn subscriber allowance into delivered audio or omit load-independent baseline; calc_suppliers.

- Selected flow: Audio mobile data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Audio mobile access reservation service (`mobile_reservation`)

Conditional native access-hours preserving actual reserved coverage/capacity/quality at zero audio bytes; only disjoint from full mobile transport; calc_suppliers.

- Selected flow: Audio mobile access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Facilities, cooling and maintenance (`facilities`)

#### Inputs

##### Product flows

###### Structural steel for audio service facilities (`site_steel`)

Actual facility structural net stock, not complete-building duplicate. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Structural steel for audio service facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for audio service foundations (`site_concrete`)

Actual attributable foundation net stock. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Concrete for audio service foundations
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid backup battery (`backup_battery`)

Only actual lead-acid backup chemistry/net stock; other chemistries need distinct cards. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Light commercial vehicle transport service (`maintenance_transport`)

Actual initial asset deployment, observation-period maintenance and recovery stages recorded separately; calc_transport.

- Selected flow: Light commercial vehicle transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`

###### Diesel fuel (`backup_diesel`)

Actual backup generator diesel from fuel balance, disjoint from purchased generated electricity; calc_utilities.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for audio service cooling (`cooling_water`)

Actual external makeup water, preserve whole solution mass and evidenced water-component fraction; calc_cooling.

- Selected flow: Tap water for audio service cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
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
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane refrigerant (R134a) (`r134a_input`)

Only separately purchased bulk R134a makeup or a separately evidenced equipment-stage charge excluded from the equipment LCI. Factory precharge already embodied in complete equipment LCI is a contained-stock import, not another bulk input here. Other refrigerants are distinct cards; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Recovered usable R134a refrigerant (`r134a_product`)

Only externally transferred product with evidenced usable specification and recipient; classify once rather than waste, no automatic avoided-production credit; calc_cooling.

- Selected flow: Recovered usable R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_product)
  - Upper: max(H_r134a_product)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_product
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Cooling blowdown wastewater to external treatment (`cooling_blowdown`)

Waste solution transferred to identified external wastewater treatment only; direct environmental discharge is not this waste flow; calc_cooling.

- Selected flow: Cooling blowdown wastewater to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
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
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste R134a refrigerant for recovery (`r134a_waste`)

Actual external waste batch for recovery, not the same batch as usable returned product or internal recovery; calc_cooling.

- Selected flow: Waste R134a refrigerant for recovery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`combustion_co2`)

Actual fossil combustion to air measured or evidenced fuel-carbon balance; 44/12 is derived CO2/C mass stoichiometry, not an ITU emission factor; calc_utilities.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_combustion_co2)
  - Upper: max(H_combustion_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for combustion_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water vapour to air from cooling (`water_vapour`)

Actual water-component evaporation to air, distinct from entrained liquid drift; calc_cooling.

- Selected flow: Water vapour to air from cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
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

###### Liquid water to air from cooling drift (`water_drift`)

Actual drift water-component kg to air; solutes need separate actual elementary cards, not hidden in water mass; calc_cooling.

- Selected flow: Liquid water to air from cooling drift
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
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

###### Liquid water to surface freshwater from cooling (`water_discharge`)

Only actual permitted direct surface-freshwater discharge, water-component kg and known receiving compartment. Different water body and actual solutes require their own cards; calc_cooling.

- Selected flow: Liquid water to surface freshwater from cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_discharge)
  - Upper: max(H_water_discharge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_discharge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) to air (`r134a_air`)

Actual measured/balanced R134a release to air over the full equipment-plus-cylinder boundary; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a) to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

### Process: Matched audio asset retirement and treatment (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired audio production workstation (`retired_production_workstation`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio production workstation
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_workstation)
  - Upper: max(H_retired_production_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio recording microphone (`retired_production_microphone`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio recording microphone
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_microphone)
  - Upper: max(H_retired_production_microphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_microphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio recording interface (`retired_production_interface`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio recording interface
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_interface)
  - Upper: max(H_retired_production_interface)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_interface
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired portable audio field recorder (`retired_production_recorder`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired portable audio field recorder
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_recorder)
  - Upper: max(H_retired_production_recorder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_recorder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio mixing console (`retired_production_mixer`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio mixing console
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_mixer)
  - Upper: max(H_retired_production_mixer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_mixer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired studio monitor loudspeaker (`retired_production_monitor`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired studio monitor loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_monitor)
  - Upper: max(H_retired_production_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired studio monitoring headphones (`retired_production_headphone`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired studio monitoring headphones
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_headphone)
  - Upper: max(H_retired_production_headphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_headphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired acoustic piano for audio production (`retired_production_piano`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired acoustic piano for audio production
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_piano)
  - Upper: max(H_retired_production_piano)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_piano
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired electronic musical keyboard (`retired_production_keyboard`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired electronic musical keyboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_keyboard)
  - Upper: max(H_retired_production_keyboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_keyboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired live audio contribution encoder (`retired_capture_encoder`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired live audio contribution encoder
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_capture_encoder)
  - Upper: max(H_retired_capture_encoder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_capture_encoder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired live audio contribution communications terminal (`retired_capture_terminal`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired live audio contribution communications terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_capture_terminal)
  - Upper: max(H_retired_capture_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_capture_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming origin server (`retired_origin_server`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming origin server
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_origin_server)
  - Upper: max(H_retired_origin_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_origin_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio stream cache server (`retired_cache_server`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio stream cache server
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_cache_server)
  - Upper: max(H_retired_cache_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_cache_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio master and streaming storage appliance (`retired_audio_storage`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio master and streaming storage appliance
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_audio_storage)
  - Upper: max(H_retired_audio_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_audio_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming site router (`retired_delivery_router`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming site router
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_delivery_router)
  - Upper: max(H_retired_delivery_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_delivery_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming site Ethernet cable (`retired_site_cable`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming site Ethernet cable
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_site_cable)
  - Upper: max(H_retired_site_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_site_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming smartphone (`retired_reader_phone`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming smartphone
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reader_phone)
  - Upper: max(H_retired_reader_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reader_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming tablet computer (`retired_reader_tablet`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming tablet computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reader_tablet)
  - Upper: max(H_retired_reader_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reader_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming laptop computer (`retired_reader_laptop`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reader_laptop)
  - Upper: max(H_retired_reader_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reader_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio streaming desktop computer (`retired_reader_desktop`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio streaming desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reader_desktop)
  - Upper: max(H_retired_reader_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reader_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired networked smart loudspeaker (`retired_smart_speaker`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired networked smart loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_smart_speaker)
  - Upper: max(H_retired_smart_speaker)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_smart_speaker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired network audio player (`retired_network_player`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired network audio player
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_network_player)
  - Upper: max(H_retired_network_player)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_network_player
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired in-vehicle network audio receiver (`retired_car_receiver`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired in-vehicle network audio receiver
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_car_receiver)
  - Upper: max(H_retired_car_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_car_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio listening headphones (`retired_headphones`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio listening headphones
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_headphones)
  - Upper: max(H_retired_headphones)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_headphones
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired external audio playback loudspeaker (`retired_external_speaker`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired external audio playback loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_external_speaker)
  - Upper: max(H_retired_external_speaker)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_external_speaker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired network audio recording endpoint (`retired_machine_recorder`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired network audio recording endpoint
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_machine_recorder)
  - Upper: max(H_retired_machine_recorder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_machine_recorder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired audio receiving premises router (`retired_reader_router`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired audio receiving premises router
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reader_router)
  - Upper: max(H_retired_reader_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reader_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired structural steel for audio service facilities (`retired_site_steel`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired structural steel for audio service facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_site_steel)
  - Upper: max(H_retired_site_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_site_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired concrete for audio service foundations (`retired_site_concrete`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired concrete for audio service foundations
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_site_concrete)
  - Upper: max(H_retired_site_concrete)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_site_concrete
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired stationary lead-acid backup battery (`retired_backup_battery`)

Only this matched physical asset/cohort. Use one mutually exclusive measured native mass bridge and calendar/event mode; calc_retirement.

- Selected flow: Retired stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_backup_battery)
  - Upper: max(H_retired_backup_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_backup_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_resource` | shared audio and ICT resources | Use direct meters/contracts/work records and subdivide separable functions first. Allocate remaining physical resources using evidenced production effort, sample/media processing, storage/capacity-time, reservation or actual network use with complete beneficiary totals. Preserve fixed readiness separately from load-driven work. Each resource-to-work and work-to-reuse partition has its own complete denominator and is applied once; use the combined attribution for a final row, normalize by the matching D once. Revenue/royalty is not a default environmental driver; a justified fallback needs explicit sensitivity. | `itu-l1410-2024` |
| `allocation_content` | original, live and reused audio | Build original and each incremental revision/remaster B_c from true production windows before allocating to streaming/live/recorded/licensed/other beneficiaries. Assign content effort/reuse shares once; a codec rendition is not a newly created programme. Purchased complete master/programme and the same owned production are alternatives. Historic asset production-window T/L is distinct from content reuse/life shares; never apply a content reuse fraction as equipment life, clip historic creation to current W, or add the same current production input twice. Unknown reuse/life stays review, no infinite future plays. | `itu-l1410-2024` |
| `allocation_pools` | pre-request, cache and idle resources | For each disjoint calendar pool reconcile its entire preparation/held-storage/refresh/reservation/idle resources to selected request cohorts or ongoing entitlements, other functions and explicit unfinished/future/unresolved pools. Apply one evidenced complete weight partition; the selected share enters numerator even at zero variable bytes. Carry unresolved amounts as gaps that prevent a complete result when material; do not invent successful requests or move unused resources outside every unit result. Failed work, speculative prefetch and ads retain actual attributable burdens without becoming target output. | `itu-l1410-2024`; `rfc9317-2022` |
| `allocation_lifecycle` | provider, client, capital and recovery | Whole supplier lifecycle substitutes embedded equipment/energy/cooling/software/network/EOL once; partial hybrid components must be disjoint. Client hardware capital uses calendar in-service life, while actual technical/listening activity can be a separate justified share versus all other/offline work. Distinguish receiving media time, rendered media time and person wall time at real speed, mute and background states. No automatic avoided-CD/physical-record/travel, recycling or recovered-refrigerant credit; a comparison needs matched functions, quality, human-use and lifecycle boundaries. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_media` | delivery; receiving | reference profile, timeline and listening evidence | contract/request/player/endpoint and usage-study records | profile; temporal mode; work/programme/version/requested span; live/on-demand; rights/seat, offered-term definition/duration-calendar stratum and actual term intervals; W/timezone/UTC; full admitted request cohort including failed/open/censored; endpoint/recipient/traversal ids; codec/channels/sample/timestamp clock and reset/wrap; valid received frames/decryption/initialization; renderer sample events; speed/seek/replay/stall/drop/mute/background/silence/ads/prefetch; actual person listening intervals/rule/evidence/uncertainty; D | Reconcile source media manifest/timeline to actual endpoint frames and renderer intervals; deduplicate retries/ABR/ranges but retain workload. Derive media seconds using evidenced clock/sample rate, exclude seek jumps, and keep wall-clock and person interval unions separate. Mere requests/UI/bytes/HTTP response or device-on is not receipt/render/listening evidence. Entitlement uses same-seat valid interval union in W; cohort mode retains all attempted requests and evidence of each real terminal outcome and mandatory-support closure; cutoff is not failure, and open/censored/support gaps allow only explicitly partial/period/scenario reporting | Item(s); media s; wall s; calendar time | each admitted request/frame/render interval/term change; study samples disclosed | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_content` | production; live_capture; delivery | original and update inventory with reuse | work/master/version, licence and dated production records | work/version/cohort; original versus incremental preparation/remaster; actual historic production windows/meters/asset dates/calendar life/EOL/travel; composition/performance/narration effort; acquired master/programme count and supplier lifecycle; all live/recorded/licensed/other beneficiaries and weights; content shares versus asset shares | First assemble B_c physical original/update inventory at actual production dates, then allocate to all content beneficiaries. Current streaming window never replaces historic production window. Track acquired full supply versus disjoint own production. Effort-hours and fees are activity/allocation records, not elementary emissions or energy | Item(s); effort-h; source physical units | each original/update/licence/reuse and actual production window | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_energy` | production; live_capture; delivery; receiving | actual audio/IT/facility electricity | calibrated meters and actual mode samples | resource/site/device/assembly; AC voltage/mix; actual profile resource window; interval kWh/mode/population; charging/amplification/idle/cooling/backup boundaries; full allocation pools and shares | Reconcile non-overlapping site/device/grid/generator meters; integrate actual mode power/time with representative samples. Historical content uses its own production meters; no current-year clipping or nameplate consumption assumption | kWh; h | interval/season/mode over actual matched resource windows | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_assets` | production; live_capture; delivery; receiving; facilities | physical stock and calendar life | engineering/asset/cohort and supplier records | asset/model/serial/configuration; net Item(s)/kg/physical m; integrated constituents; install/retire/hold dates; disjoint stock slices; actual production or service resource window; in-service calendar intersection T; evidenced calendar life L; shares and complete beneficiaries | Reconcile physical stock, assembly scope and changes, reused/rented equipment and actual ownership/provider overlap. Include powered-off/sleep/idle in-service time; active render/listen time is only a separate allocation key. Historic production equipment belongs to its production window, not current stream W | Item(s); kg; m; calendar time | every stock change and actual matched window | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_suppliers` | live_capture; delivery; receiving | native lifecycle supply and idle pools | primary provider inventory, reservations and counters | provider/region/stage; actual instance-h/GB-month/GB/h/execution; platform/encode/link/storage class/capacity/channels/replication; calendar month/partial convention; native interface/layer and attempts; complete/partial capital/use/power/cooling/content/network/terminal/EOL; resource windows; zero-use/pre-request/inter-event pool and all beneficiaries/shares | Verify provider-native unit/class and lifecycle, then full package OR disjoint baseline/variable/stages. Reconcile complete calendar holding/idle pools, not only billable output traffic. No conversion of bytes/jobs/allowance/cost to human listening or valid endpoint media time. Other native units require a separate atomic card and evidence | instance-h; GB-month; GB; h; execution | each reservation/use/month and complete resource pools | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_transport` | production; live_capture; facilities | production travel, capital deployment, repair and recovery | dated journeys, work orders and associated asset/cohort routes | stage/date/job/asset/cohort; actual resource window; native passenger/vehicle-km, class/occupancy/propulsion; initial lifetime deployment and recovery route; associated calendar T/L; actual repair versus replacement deployment; supplier coverage and shares | Actual production/support and repair use observed journeys directly, not a second amortization. Initial capital and annual-equivalent recovery follow matched asset/cohort T/L; actual dated recovery requires coherent event/manufacture mode. Passenger and vehicle distances stay distinct; no complete transport plus embedded fuel duplicate | passenger-km; vehicle-km | each dated journey/stage and matched lifetime route | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_utilities` | facilities | backup fuel and emissions | fuel stock, generator meter and stack/carbon evidence | opening/receipts/closing/external transfers; diesel kg; generated electricity boundary; fossil carbon fraction/oxidation or measured stack kg; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile all stock transfers and measured use, no assumed emission/carbon fractions. Generated electricity is not added again as purchased supply Reconcile source-specific releases with the net total on the same boundary. | kg; kWh | each fuel/use event and matched resource-window balance | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_cooling` | facilities | water-component and chemical stocks | meters, composition/density and whole-system charge/transfer records | all inlets/outlets/stocks; solution kg or original m3; actual temperature/composition/density kg/m3; water fraction; water-component kg; vapour/drift/blowdown/direct freshwater and pollutants; equipment+cylinder R134a opening/closing, separately purchased bulk versus equipment-contained precharge, equipment LCI charge coverage/gaps, charge-inside-equipment imports/exports versus recovered bulk usable/waste batches and recipient, internal recovery; share | One complete equipment-plus-store boundary. Convert m3 to solution kg once by evidenced finite positive density, then water kg by evidenced finite water fraction[0,1]; balances use water-component kg, waste solution flow retains full mass. Equipment-contained charge included in equipment LCI enters stock reconciliation only, not a second bulk purchase. Trace each exported batch as charge still inside equipment OR separately recovered usable/waste bulk, never both. Internal chemical recovery/recharge cancels, never subtract twice | kg | each transfer/service; monthly/W balance | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |
| `cp_retirement` | retirement | asset/cohort mass and fate | calibrated net weights, cohort and treatment ledgers | asset/cohort/model/configuration; count or actual physical cable m; matched measured kg/Item(s) or kg/m; native structural/battery kg; net batch weighing; packaging/contained parts; annual-equivalent T/L or actual dated resource-window events; external waste/usable/in-situ/unknown fate fractions; destination/treatment and supplier coverage; share | Match each waste card to its asset and choose one measured native mass bridge. Keep modelled lifecycle EOL versus actual resource-window event ledger separate and coherent with manufacturing/cohort time. Unknown/unrecovered fate not silently collected waste or zero | kg; Item(s); physical m; calendar time | each measured batch/event and matched cohort | Complete profile-specific actual windows: W entitlement intervals, full request cohort or explicitly partial same-W throughput; sampling/gaps explicit | All selected content/profile resources and actual endpoint/listener scope | per reference flow | Original logs, definitions, calibration, provider scope, pool/cohort balances and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_media` | audio_service | Apply the selected profile: entitlement D=sum eligible same-seat interval unions inside W/actual contract-term duration within one homogeneous offered-term definition/calendar convention and comparable seat/catalogue/quality; never sum different monthly/annual offers as equivalents, while natural calendar date-length differences within the same declared term convention retain actual endpoints without forced365days; received D=sum valid endpoint media seconds/3600; rendered D=sum evidenced actual renderer media seconds/3600; listener D=sum distinct-person eligible wall-clock interval unions/3600. Media time uses actual timestamp/sample-clock evidence with wraps/resets/seek/speed handled; deduplicate ABR/retransmission/ranges within one real traversal, retain actual deliberate replay separately. Use the entire admitted request cohort and all-period output/resources for complete_cohort only when every actual member outcome and mandatory support are evidenced/closed; unknown/open/censored cases are partial/period/scenario only, not failed by cutoff. Use same-W output/resources for explicitly partial period_throughput. Failed/no-output requests remain numerator members. Require finite positive D; output is fixed1Item(s), not an inferred listener. | cp_media | one selected functional unit | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_content` | licensed_music; licensed_spoken; production resources | First build each original/incremental work B_c using actual historical production meters, travel, dated physical stock×production-window calendar T/L and matching EOL; no division by current-stream D yet. Allocate resource-to-work and work-to-beneficiary reuse partitions once each on complete totals; combined attribution enters the final physical row/D once. Purchased full master/programme versus its own original production are alternatives. complete_cohort includes all-period matched B_c and updates; entitlement assigns evidenced content share to eligible W entitlement function; period_throughput includes same-W production only and discloses omitted historic content, never full lifecycle. Do not reapply equipment T/L or add B_c-covered current meters again. | cp_content; cp_assets; cp_energy; cp_media | specific content/physical input per reference flow | `itu-l1410-2024` |
| `calc_energy` | production_electricity; capture_electricity; delivery_electricity; receiving_electricity | Each electricity row=sum(non-overlapping actual interval kWh×one final attributable share)/D, after measured mode-power×actual mode/population time integration if sampling. Select profile-specific windows: eligible W entitlement intervals for ongoing entitlement; all matched request/holding/production periods for complete_cohort; W only for partial period_throughput. Historical B_c uses its own true production window before reuse share, no present-W clipping or duplicate current meters. Reconcile pre-request, inter-event, failed/prefetch and zero-use calendar pools to all beneficiary/cohort/residual buckets; assigned idle enters numerator. Include charging/amplification/cooling/power losses once, no grid/generator/provider overlap. | cp_energy; cp_content; cp_media | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | production_workstation; production_microphone; production_interface; production_recorder; production_mixer; production_monitor; production_headphone; production_piano; production_keyboard; capture_encoder; capture_terminal; origin_server; cache_server; audio_storage; delivery_router; site_cable; reader_phone; reader_tablet; reader_laptop; reader_desktop; smart_speaker; network_player; car_receiver; headphones; external_speaker; machine_recorder; reader_router; site_steel; site_concrete; backup_battery | Each physical input=sum_s(net installed stock Item(s)/kg/physical m in disjoint slice s×T_s/L_s×one final attributable share)/D. T_s is in-service calendar duration intersected with the true profile-specific resource window, not historical age or powered-on hours: eligible W entitlement intervals, actual historic B_c production windows, complete request-cohort associated periods, or W for period-throughput. L_s is evidenced calendar useful life in the same units; include powered-off/sleep/idle, actual stock changes and no complete-kit/component duplicates. Content reuse is a distinct partition, not equipment life. Already-built B_c asset quantities are not amortized again. | cp_assets; cp_content; cp_media | native physical asset input per reference flow | `itu-l1410-2024` |
| `calc_suppliers` | capture_link; delivery; fixed_access; mobile_access; mobile_reservation | Each specific supplier input=actual native instance-h/GB-month/GB/h/execution in matching resource windows×one attributable share/D. Sum compatible resources only with real capacity, region, quality, replica and calendar-month conventions. Preserve zero-use reservation and complete pre-request/inter-event holding pools with all beneficiaries; no traffic-only erasure of baseline. Use full package OR disjoint baseline/variable/stages, not embedded local energy/capital/cooling/network/EOL again. Encoding jobs/bytes and source/CDN output never convert to actual client render/listener hours without independent profile evidence. Unknown provider lifecycle or pool residual prevents unsupported completeness. | cp_suppliers; cp_media | native supplier input per reference flow | `itu-l1410-2024` |
| `calc_transport` | production_rail; production_air; production_road; maintenance_transport | Actual dated production/support and maintenance/repair journeys in the applicable true resource windows: sum observed passenger-km or vehicle-km×one attributable share/D, no second T/L. Initial capital deployment: matching lifetime deployment route×associated asset/cohort calendar T/L×one share/D; replacement deployment follows replacement asset, not ordinary repair. Recovery uses either matched lifetime route×annual-equivalent T/L OR actual dated recovery route with coherent actual-event manufacture/EOL reconciliation, not both. Include actual return/mobilization once, keep passenger versus vehicle units and supplier coverage distinct. No travel presumed caused by listening. | cp_transport; cp_assets; cp_retirement; cp_media | native distance per reference flow | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | Fuel use=opening+external receipts-closing-external transfers - pre-combustion leakage and discard, reconciled to actual generator use. Diesel input=(fuel use + pre-combustion losses)×one share/D. FossilCO2=(measured stack kg OR fuel kg×evidenced fossil-carbon mass fraction×evidenced oxidation fraction×44/12)×one share/D; choose one method.44/12 follows CO2/C molecular-mass balance, not a sourced ITU default emission factor. Other actual combustion pollutants require separate cards/evidence. No fuel-plus-purchased-generated-electricity overlap. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_media | kg per reference flow | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | For every water inlet/outlet/stock convert measured m3 once to solution kg by actual evidenced temperature/composition density>0, then component-water kg=solution kg×evidenced water fraction[0,1]. Water balance: component opening+all component inputs=component closing+vapour+liquid drift+water in treatment blowdown+direct-water discharge+other evidenced water outlets; all terms kg. Waste solution product/waste amount retains whole solution kg, not only water. Pollutant/solute outputs and actual other receiving bodies need separate elementary cards. R134a release=opening equipment+cylinder stock+all external receipts/precharged imports-closing stock-external precharged exports-waste exports-usable-product exports-other evidenced external transfers. Factory precharge already represented in equipment manufacture LCI appears only as contained-charge stock movement, never a second R134a purchase; independently modelled missing charge must have evidence of equipment-stage non-overlap. External precharged equipment exports include only charge still inside equipment; separately recovered gas goes to usable-product OR waste bulk export once, not also that equipment export. Internal recovery/recharge cancels; classify every physical batch once. Each actual exchange×one share/D; negative/unclosed/unknown residual remains review, no default loss fractions/credits. | cp_cooling; cp_media | specific kg exchange per reference flow | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | First match asset/cohort and choose one mutually exclusive net-mass bridge: direct calibrated net batch kg; equipment Item(s)×matched measured kg/Item(s); physical site-cable m×matched measured kg/m; native steel/concrete/lead-acid stock kg directly. No fixed device weights, route/strand length substitute or double contained parts. Annual-equivalent lifecycle EOL: sum(net stock mass×actual resource-window calendar T/L×evidenced external-waste fate fraction×one share)/D, same slices/life as manufacture; it models eventual fate, not actual resource-window disposal. Keep usable recovery, in-situ/unrecovered and unknown fates separate, fractions reconciled to full stock fate. Actual dated W retirement ledger enters only with explicit coherent manufacturing/cohort/temporal reconciliation and measured event mass×fate×one share/D, no second T/L. Never add both modes or supplier-included EOL; zero actual retirements does not erase modelled lifetime EOL. Treatment destination and usable versus waste status require evidence. | cp_retirement; cp_assets; cp_media | each matched waste kg per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | audio_service | One profile/content/quality/endpoint and temporal mode, actual sample clock and media-versus-wall time evidence. Live/recorded and music/non-music routes remain applicable, no protocol/brand exclusion. Mark mute/background/silence/speed/replay/ads/failed or unknown receipt/render/listening separately; no inferred human or whole programme from partial duration. | `unsd-cpc3-2025`; `rfc9317-2022` |
| quality_windows | content, capital and request cohorts | Entitlement numerator matches eligible W intervals/content share and fractional D. Complete cohort includes all attempted admitted requests and all-period actual content/holding/delivery/endpoint resources, with every real terminal outcome and mandatory support evidenced/closed. Open/censored/unknown outcomes or unclosed required support permit only partial/period/scenario results; disclosure or cutoff cannot establish completion/failure. Partial period-throughput reports same-W output/resources and carry-in/out/in-progress; never full per-request lifecycle. Historical B_c first uses true production dates/meters/assets/EOL before one content reuse partition; no current-W clipping or repeated asset amortization. | `itu-l1410-2024` |
| quality_pools | complete resource and material accounts | Reconcile disjoint calendar pools, including pre-request/inter-event storage, cache refresh, idle and reserved baseline, to selected cohorts, other functions and explicit unfinished/future/unresolved buckets. Assigned shares enter unit numerator once; no assumed future plays/infinite content life. Distinguish measured/modelled/absent/missing, require original physical records, water-component/solution and chemical stocks, native retirement mass and coherent modes. Unknown or unclosed accounts remain review, not zero. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | UUID and scientific claims | Official raw direct-response identity/type/property/unit evidence and local integrity receipt permit only compatible UUID use. They are not new online authentication, scientific approval or complete-study certification. Count and energy identities do not establish audio service identity or fixed bitrate/energy/life/weight/listener factors. Unverified references and provider/content/listening gaps remain explicit. | Official identity responses and study original records |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_reference` | reference and profiles | Require fixed1Item(s), one selected normative profile, all qualifiers and positive finite matching D. Check actual entitlement intervals, homogeneous offered-term/calendar stratum with comparable seat/catalogue/quality and actual term denominator (no monthly/annual mixing or fixed365days), endpoint valid frames/media clock, renderer actual samples and person wall interval evidence as appropriate. Received/rendered/listener time and rights are not interchangeable; bytes, source/CDN transfer, UI duration or unmuted output alone cannot establish the chosen final function. Deduplicate technical copies without removing their real resource burdens. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | all inventories and pools | Require coherent entitlement W numerator/fractional D, complete all-period request cohort OR explicitly partial same-W throughput. Keep failed/open/censored requests and carry-in/out/in-progress bridge; a complete result requires evidenced real terminal outcome for every member and all mandatory support closed. An arbitrary cutoff is neither failure nor completion; disclosure of unresolved outcomes/support permits only partial/period/scenario reporting, never a complete result. No annual numerator over multi-period D. Verify historic B_c production windows/meters/asset calendar/EOL before beneficiary allocation, not current delivery-W clipping. Reconcile every pre-request/inter-event holding/idle/calendar pool to all cohort/other/unresolved shares; residual gaps block complete claims, not erased or assigned to invented future streams. | `itu-l1410-2024` |
| `validate_finite` | all physical calculations | Raw physical quantities finite nonnegative; resource/content shares, water/carbon/oxidation/fate fractions finite[0,1], full weights/fates reconcile. D, every actual term/month/year/window duration, sample/timestamp clock rate, useful calendar life, density, measured kg/Item(s) or kg/m bridge, allocation weight total and every divisor must be finite strictly positive. Missing/nonfinite/zero-negative denominator or unsupported unit/mass/time conversion fails or remains explicit review, never defaults to zero/one/pass. | `itu-l1410-2024` |
| `validate_lifecycle` | provider, capital, material and claim scope | Verify whole supplier versus component stages once, capital calendar intersections and native measured mass/EOL mode, initial deployment versus true maintenance/recovery. Keep solution mass versus water-component kg, vapour versus liquid drift, external wastewater treatment versus direct receiving medium and actual pollutants distinct. R134a equipment-plus-store balance tracks actual contained precharge only as stock when represented in equipment LCI, not another bulk purchase; charge exported inside equipment and separately recovered product/waste are mutually exclusive physical batches; internal recovery cancels. Negative/unclosed/unknown accounts do not pass. Comparisons need matched content/profile/quality/speed/endpoint/listening and lifecycle; no universal kWh/GB, bitrate-energy or human-listener factor, automatic avoided-product/recycling credit or scientific approval from mechanical checks. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_fuel_draw | backup_diesel | PCR-defined check. Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional Internet audio-content service inventory for one declared function |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched content/live-on-demand route, profile/quality/endpoint and temporal resource scope, with actual access and client scenario |
| excluded_use | Interchanging receipt/render/listening/rights, content versus generic technical platform, unmatched quality/ads/human-use boundaries, universal traffic or listener coefficients, unsupported complete lifecycle |
| required_metadata | All reference qualifiers; admitted request cohort and media/person/term D; actual source/sample clock/speed/traversals; content original/reuse and resource-window/pool ledger; supplier native units and capital/EOL mode |
| required_quality_disclosure | Actual versus modelled receipt/render/listening, mute/background/silence/ads/prefetch/retries/failures, open/censored requests and historical-content gaps, pool residuals/idle, provider/terminal/chemical/retirement uncertainty and unverified identities |
| update_trigger | New content/version/rights/cohort/window, live or platform/codec/ABR/network/device change, listening/endpoint definition, reuse/life/fate or provider-native unit change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF418–419,441,444. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Streamed audio data scope without music-only limit; technical streaming83152, musical downloads84321 and radio original/programme/broadcast distinctions846 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT goods/service lifecycle, realistic specific functional units, capital/calendar and shared allocation/idle cautions. Audio profile, historic-cohort/pool and endpoint calculations are authored operational methods, not supplied factors |
| rfc9317-2022 | standard | RFC9317 Operational Considerations for Streaming Media,October2022,§§1.1–1.2,3.4. https://www.rfc-editor.org/rfc/rfc9317.txt | Conditional streaming versus download-and-play, live/on-demand and player/human-or-machine roles, preload/refresh/truncated-cache workload. Informational high-bitrate/open-Internet scope does not narrow CPC or supply bitrate/energy/listening factors |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional cache/variant/incomplete/range/304 semantics; no complete audio-frame, rendering, human-listening or energy guarantee |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition record principles only; full contained-charge/site balance and water component method are authored application, no default leak/GWP factors |
