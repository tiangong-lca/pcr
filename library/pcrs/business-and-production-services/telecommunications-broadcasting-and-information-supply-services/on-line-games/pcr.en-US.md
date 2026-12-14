---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-games
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-line games

## 1. Scope and Applicability

This PCR covers games intended to be played on the Internet: the full UN CPC3.0 84391 category, including role-playing, strategy, action, card and children's games. Cover actual ages/genres/business models and browser/native clients, single-user online or multiplayer, peer/server-authoritative/persistent/turn-based/real-time and cloud-executed game modes. Subscription or pay-per-play are explicit UN examples, not exhaustive physical models; free/ad-supported or in-game-payment routes are assessed by actual online game function and resource scope, not price. No brand, engine, transport protocol, tick/frame rate, session length or player-behaviour default is prescribed.

Exclude online gambling96921 and standalone application/game downloads84342 supplied for subsequent local execution, offline-only game operation, independent game broadcasts/spectator video, physical media and non-game software. Client/asset downloads, patches, game streaming video, chat and payments required by the actual online game are inputs/support stages, not new reference games or a reason to classify every download/offline title as online. Mere online purchase/activation does not by itself establish an Internet-play product; ambiguous mixed modes require a documented functional split.

Rights availability, a valid functional game session, player participation/attention, completed matches/levels, score and enjoyment are different outputs. Server allocation/Active state, login, heartbeat, packet success or a running client do not alone prove a usable interactive session or human play. Distinguish actual player endpoint, account/avatar, multiple connections/tracks, shared devices, bots/test clients and real separate users. Queuing/matchmaking, joining/loading, anti-cheat, reconnect/failures, updates, saves/persistence, standby/idle and required terminal/network resources remain in the inventory even where they add no qualifying session time.

Choose exactly one service profile per homogeneous game/version/mode/quality dataset: SESSION_SERVICE, one3600-second package of evidenced valid interactive service to one qualified player endpoint, or AVAILABILITY, one actual finite homogeneous agreed online-game service term/rights/capacity. These are not equivalent, and zero-play availability remains in scope. Required gameplay client/server computation/rendering/input, communication, account/anti-cheat/matching, content/software development/update and full equipment/provider lifecycle are primary. Optional unrelated subsequent play or spectator use may be a separately defined extension; it cannot hide promised persistent-world, save/DRM or other mandatory support. Historic software/content and pre-session/inter-session holding/reservation are not zero.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-games |
| classification_refs | CPC3.0 84391 On-line games; classification context does not establish an accepted mapping |
| covered_products | Internet-play games across actual RPG/strategy/action/card/children and other genres, browser/native/cloud/peer/multiplayer and real business modes |
| excluded_products | Online gambling96921; independent subsequent-local-execution downloads84342/offline play; unrelated game broadcasting/spectator video, physical media and non-game software |
| representative_product | One configured online-game functional session-hour or actual homogeneous availability-term package with defined version/mode/player endpoint/quality |
| production_route | Game software/art/content development/build/testing → distribution/update → authentication/matchmaking/game compute/communication/persistence → actual player client/input/rendering; complete provider stages or disjoint own resources |
| market_state | Actually supplied interactive game functionality or defined availability commitment, not a sale, virtual currency, score, completed level or inferred enjoyment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the explicitly defined online-game service in one declared functional profile |
| How much | SESSION_SERVICE: one3600-second package of qualified endpoint interactive service; AVAILABILITY: one actual finite homogeneous native service term/capacity. Do not add/equate unlike profiles. |
| How well | Game/title/version/ruleset/mode, geographic/server/client architecture, entitled content/features, player/party/endpoint scope, actual functionality/latency/update/turn/graphics/accessibility and availability quality appropriate to the game; no universal fps or network tolerance |
| How long or cycle | Actual wall-clock valid-session intervals and matched cohort/calendar, or actual native rights term/calendar convention; simulated game time, completed rounds and attention are separate. No fixed universal month or play duration. |
| reference_flow_link | game_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Profile-defined online game supply service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile ID; game/version/ruleset/mode/features; browser/native/cloud/peer/server route; qualified player/account/endpoint and multi-device/bot/test policy; valid-session state/quality and3600-second package or actual homogeneous rights term/calendar/audience/capacity; client/server interaction evidence and clock sync; queue/join/loading/reconnect/failure/idle/pause/AFK/background policies; latency/tick/turn/graphics/accessibility as relevant; patches/assets/anti-cheat/voice/persistence/mandatory support; full-cohort or period-throughput and per-member terminal/support closure; complete calendar S/content/reserved pools; annual/zero-use report; historical development/build/update/beneficiaries; provider/native unit/segments; actual devices/energy/holding/life/mass/EOL; releases/receiving compartments regardless of permission; allocation and uncertainty |

Item(s) counts one configured service package, not a user licence, won match, virtual item, data volume or human experience. The single game_service output stays1 Item(s). Session time and availability rights cannot replace each other; qualify game/mode/quality before comparing packages. Availability terms are actual finite native contracts/calendar conventions: monthly, annual, event and different feature/capacity rights are not all equal1, while calendar months need not be forced into fixed days. ITU-T L.1410 supports annual service use where applicable plus specific functional units; the profiles here are author methods with real measurement requirements. Preserve complete annual/calendar function/resources and zero-session reports, not a fabricated zero-impact service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| configured_reference | game_service/all inventory | Number of items | Item(s) | One declared profile/game/mode/quality. Fixed output1 Item(s); only compatible positive U normalizes other exchanges once. No rights/session/match/score/payment conversion. |
| observation_windows | resources/session and rights clocks | Time | s; h | Define W=[start,end) and independent actual calendar S with timestamps/timezone and positive finite duration; synchronize client/server clocks and log uncertain intervals. Wall-clock resources/valid session differ from simulated game ticks or media time. |
| session_quality | interactive service ledger | Time | s | Apply session_accounting to qualified player endpoints and evidenced actual functional states; do not count every connection/track/avatar or heartbeat as another player-hour. Game-specific latency/turn/graphics criteria are recorded, not universal defaults. |
| traffic_units | network/asset/patch activity | Data quantity | octet; GB | GB=10^9 eight-bit bytes; GiB=2^30bytes. Fix layer/headers/compression/direction/handover. Genuine input commands and returned states are distinct; sender/receiver observations of one transfer are not added. Include retransmits/voice/control/prefetch, no bytes/score-to-energy factor. |
| electrical_units | electricity | Energy | MJ | MJ=3.6*kWh. Actual measured/labelled state power-time with exact interval/configuration; provider power, cooling/UPS and included distribution losses once. |
| electricity_identity | platform_power, creation_power, user_power, support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; actual<1kV end-use with compatible place/year/consumption mix/delivery-loss scope only. Other supplies require separate identities. |
| asset_units | hardware/EOL | Number of items; Mass | Item(s); kg | Use actual stock-change time pieces and held/observed intersections including idle/off/repair with finite evidenced calendar life. Measure kg/Item(s) for true configuration; kg stock unchanged. Same-asset/same-stage modelled EOL and observed disposal cannot both be added. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined online game/version/mode/features and session/availability profile with qualified players, real resource/calendar/cohort scope, from attributable development through required online/client operation and support |
| starting_condition_role | Functional scope, not zero burden for existing code/content/equipment or outsourcing |
| product_classification_scope | Internet-play games84391, excluding gambling and standalone subsequent-local-execution downloads |
| recursive_input_rule | Link complete software/content/hosting/network/matching/anti-cheat/provider stages once at native interfaces; do not re-expand included code/assets/compute/user/equipment/energy/EOL |
| upstream_dataset_requirement | Actual development/content/build/update, equipment/material/energy, provider/native services, player endpoint/network and treatment inventories with quality/date/stage coverage; missing layers explicit |
| disclosure | Profile/quality/U, actual playable states versus rights/participation, identity/clock/multi-device policy, lifecycle and calendar pools, suppliers/support/terminal closure, releases and compartment gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_development | Include attributable game code/design/art/animation/audio/cinematics, engine/tool/licensed assets, build/testing/client/server release, required patches/content/security/anti-cheat and actual live operations. Historic development uses original project energy/equipment/capital/EOL windows before distinct reusable-version attribution; current operation is not another initial game per player. Complete supplier jobs replace covered own inputs, shared offline/online/versions/platforms/functions conserve beneficiaries. No legacy/public/free zero or invented future sales. | unsd-cpc30-games; itu-l1410-2024 |
| boundary_operation | Include actual game simulation/state/persistence, client or cloud rendering, authentication/matching/anti-cheat/voice/moderation/payment/required support, distribution/CDN/cache/patching, fixed/mobile/satellite/peer/relay traffic, required player input/compute/display and full manufacture/delivery/install/maintenance/EOL/power/cooling/backup. Extra actual devices/materials/fuels/species are specific atomic rows outside supplier/assembly coverage, not a default architecture. | itu-l1410-2024; rfc8831-datachannels |
| boundary_states | Retain initialization, image/asset loading, matchmaking/queue, reserved standby, joins, crashes/failed sessions, reconnect, persistence/save, update/rollback, termination/cleanup and idle/no-player supply. A supplier's Active/allocated state or heartbeat is not independently proof of valid gameplay time. The archived PlayFab state model is only one historical architecture example, never universal transition, timeout, capacity or life. | playfab-server-lifecycle-archive; itu-l1410-2024 |
| boundary_communication | Apply actual game-state/control versus rendered video/audio/voice/asset data handovers and reliability semantics. WebRTC real-time reliable/unreliable game channels are conditional examples; games may have no video track or use entirely different transport. Parallel connections, retransmissions and tracks are resources, not duplicate player outputs. Required cloud-game video is within the game function; independent spectator video is a separate function. | rfc8831-datachannels; itu-l1410-2024 |
| boundary_supply_support | Availability commitments retain zero-play/outage/idle baseline. Every session/term cohort and independently complete calendar S includes required persistence, saved data, entitlement, security/update and other support needed to fulfil its declared function. Optional unrelated subsequent behaviour may be an explicit extension, not a waiver of mandatory support. A complete_cohort result requires an evidenced actual terminal outcome for every member and actual fulfilment/closure of all promised support needed within the claimed functional scope; cutoff is not failure/closure. A compatible complete supplier inventory may replace resource evidence for already fulfilled outsourced support, but cannot prove fulfilment or turn forecast future support into completed facts. Open required support permits only bounded partial/period results or separately labelled estimated scenarios. This functional-closure test does not prohibit legitimate modeled equipment lifetime/EOL inventories. | itu-l1410-2024 |
| boundary_actual_releases | Include all actually evidenced environmental releases, including accidental or unauthorized emissions/discharges; permission/compliance is separate metadata, never a physical-inventory filter. Distinguish treatment-bound waste from actual direct release and record chemical identity, actual mass and real receiving compartment/site/time. Unknown quantity or compartment is an unresolved gap, never zero or assumed freshwater. Instantiate each actual known release as its own atomic flow; do not label a direct release as treated waste or omit it for lacking authorization. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | Game development/content/update/build | required | Actual development/assets/update/build/software; supplier or disjoint own | Historic initial production and actual current work | Per reference flow |
| platform | Online game service operation | required | Actual client/server/cloud/peer/network and availability supply | Operation and sole configured game output | 1 Item(s) |
| assets | ICT capital and EOL stages | required | Actual own/leased cohorts and uncovered freight/install/EOL stages for linked processes | Actual-date lifetime equivalents or explicit observed EOL | Per reference flow |
| user | Player endpoint operation | required | Actual input/compute/render/access and required support outside supplier inclusion | Qualified endpoint states, devices and actual energy | Per reference flow |
| support | Online game service support | required | Attributable provisioning/billing/technical support/offices and maintenance | Observed work/travel/compute | Per reference flow |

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

###### Online game development production service (`game_production`)

Actual configured game code/design/content/engine-integration/test production job, with complete included stages. Whole supplier job replaces overlapping own work, artwork and platform stages. Historical own production first uses original project energy/device/capital/EOL windows, then separately evidenced game-version reuse; no one new game per player or price-based factor.

- Selected flow: Online game development production service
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
  - Lower: min(H_game_production)
  - Upper: max(H_game_production)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for game_production
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online game update production service (`game_update`)

Actual patch/security/balancing/content-update job with version and changed-stage scope. Distinguish current maintenance and substantive reusable new version; no automatic repeat of full original production. Failed builds/rollback and required postrelease support remain.

- Selected flow: Online game update production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Game art and audio content production service (`package_artwork`)

Actual configured art/animation/models/audio/cinematics/assets job outside complete game supplier coverage; document licences/reuse/versions and platform/channel beneficiaries. Physical filming/capture equipment is conditional on actual asset production, never mandatory for every game.

- Selected flow: Game art and audio content production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Game build and testing production service (`game_build_test`)

Actual configured client/server build, asset packaging, compilation and test job. Preserve failed tests/reruns/patch preparation; ready valid builds need not be fictional repeated work. Own/supplier compute/hardware stages exclusive.

- Selected flow: Game build and testing production service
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
  - Lower: min(H_game_build_test)
  - Upper: max(H_game_build_test)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for game_build_test
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online game platform software development service (`software_creation`)

Actual attributable matching/authentication/anti-cheat/voice/platform or client software development outside complete game-production/hosting coverage; runtime is separate. Record version/life/beneficiaries and engine/middleware reuse, not royalty price as physical burden.

- Selected flow: Online game platform software development service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`


###### Passenger-car game-production travel (`production_travel`)

Actual game-production-project person-km with measured occupancy/routes and matched service LCI. Historic initial trips enter the original production job before game-content attribution; current revisions use actual resources. Not annual maintenance or capital freight; supplier-included trips excluded.

- Selected flow: Passenger-car game-production travel
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

### Process: Online game service operation (`platform`)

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

One package is1GB at exact provider edge egress layer; actual transfer includes partial/retry/prefetch where billed/physical scope does. This is not count of valid game sessions.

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

Actual network handover/layer and complete route;1GB package of measured transport, not a game session. Exclude provider-included CDN/hosting/network segments and include actual fixed/mobile/satellite route stages.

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

###### Configured online game licensing and authentication service (`licence_runtime`)

Actual reserved licence/authentication platform hour with user/concurrency scope and included stages; separate runtime from content rights price and initial software production.

- Selected flow: Configured online game licensing and authentication service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured cloud game rendering service (`cloud_rendering`)

Actual native configured service-hour with hardware/capacity/quality/users and whole lifecycle scope. Distinguish reserved/idle and active work; voice participant-hours need actual participant/time evidence. Complete provider stages replace included own power/devices/network/platform services; different service labels cannot justify duplicate same-stage inputs. No per-player-hour environmental factor is assumed.

- Selected flow: Configured cloud game rendering service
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
  - Lower: min(H_cloud_rendering)
  - Upper: max(H_cloud_rendering)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_rendering
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured multiplayer game server hosting service (`multiplayer_hosting`)

Actual native configured service-hour with hardware/capacity/quality/users and whole lifecycle scope. Distinguish reserved/idle and active work; voice participant-hours need actual participant/time evidence. Complete provider stages replace included own power/devices/network/platform services; different service labels cannot justify duplicate same-stage inputs. No per-player-hour environmental factor is assumed.

- Selected flow: Configured multiplayer game server hosting service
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
  - Lower: min(H_multiplayer_hosting)
  - Upper: max(H_multiplayer_hosting)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for multiplayer_hosting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured online game matchmaking service (`matchmaking`)

Actual native configured service-hour with hardware/capacity/quality/users and whole lifecycle scope. Distinguish reserved/idle and active work; voice participant-hours need actual participant/time evidence. Complete provider stages replace included own power/devices/network/platform services; different service labels cannot justify duplicate same-stage inputs. No per-player-hour environmental factor is assumed.

- Selected flow: Configured online game matchmaking service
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
  - Lower: min(H_matchmaking)
  - Upper: max(H_matchmaking)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for matchmaking
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured online game anti-cheat service (`anti_cheat`)

Actual native configured service-hour with hardware/capacity/quality/users and whole lifecycle scope. Distinguish reserved/idle and active work; voice participant-hours need actual participant/time evidence. Complete provider stages replace included own power/devices/network/platform services; different service labels cannot justify duplicate same-stage inputs. No per-player-hour environmental factor is assumed.

- Selected flow: Configured online game anti-cheat service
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
  - Lower: min(H_anti_cheat)
  - Upper: max(H_anti_cheat)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for anti_cheat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured game voice communication service (`game_voice`)

Actual native configured service-hour with hardware/capacity/quality/users and whole lifecycle scope. Distinguish reserved/idle and active work; voice participant-hours need actual participant/time evidence. Complete provider stages replace included own power/devices/network/platform services; different service labels cannot justify duplicate same-stage inputs. No per-player-hour environmental factor is assumed.

- Selected flow: Configured game voice communication service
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
  - Lower: min(H_game_voice)
  - Upper: max(H_game_voice)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for game_voice
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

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

###### Profile-defined online game supply service (`game_service`)

Fixed output1 Item(s) for exactly one homogeneous SESSION_SERVICE or AVAILABILITY game/version/mode/quality. Never allocate/divide this output; valid endpoint service, entitlement, completed match and human participation remain distinct.

- Selected flow: Profile-defined online game supply service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_function`
- Sources: `itu-l1410-2024`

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

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical game-asset production uses its original production window and equipment life before separate game-content attribution; integrated components and shared uses are deduplicated.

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

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical game-asset production uses its original production window and equipment life before separate game-content attribution; integrated components and shared uses are deduplicated.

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

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical game-asset production uses its original production window and equipment life before separate game-content attribution; integrated components and shared uses are deduplicated.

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

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical game-asset production uses its original production window and equipment life before separate game-content attribution; integrated components and shared uses are deduplicated.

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


### Process: Game endpoint operation (`user`)

#### Inputs

##### Product flows

###### Game endpoint operation low-voltage electricity (`user_power`)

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

###### Game streaming receiver box (`set_top_box_asset`)

Actual cloud-game receiver/decoder box with required game-client/input-interface capability outside a complete TV/console/provider package. Record true configuration, holding, measured mass and required controller/peripheral boundary. Integrated client/decoder is not a second box. Include actual function-required operation/support, never infer player attention.

- Selected flow: Game streaming receiver box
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

###### Online gaming console (`game_console_asset`)

Actual qualified player input/compute/display device configuration outside integrated/provider bundles; measure true count/mass/holding/use and finite life. Separate actual standalone peripheral from complete console/headset package, not both whole assembly and included components. Shared games/users/states are physically allocated once; device use is not proof of attention.

- Selected flow: Online gaming console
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
  - Lower: min(H_game_console_asset)
  - Upper: max(H_game_console_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for game_console_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Game input controller (`game_controller_asset`)

Actual qualified player input/compute/display device configuration outside integrated/provider bundles; measure true count/mass/holding/use and finite life. Separate actual standalone peripheral from complete console/headset package, not both whole assembly and included components. Shared games/users/states are physically allocated once; device use is not proof of attention.

- Selected flow: Game input controller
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
  - Lower: min(H_game_controller_asset)
  - Upper: max(H_game_controller_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for game_controller_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virtual reality game headset (`vr_headset_asset`)

Actual qualified player input/compute/display device configuration outside integrated/provider bundles; measure true count/mass/holding/use and finite life. Separate actual standalone peripheral from complete console/headset package, not both whole assembly and included components. Shared games/users/states are physically allocated once; device use is not proof of attention.

- Selected flow: Virtual reality game headset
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
  - Lower: min(H_vr_headset_asset)
  - Upper: max(H_vr_headset_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for vr_headset_asset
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

###### Waste game streaming receiver box (`waste_set_top_box`)

Actual-box lifecycle EOL equivalent with measured kg/Item(s) once, not observed annual waste; actual retirement/storage/treatment ledger and EOL model remain distinct.

- Selected flow: Waste game streaming receiver box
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

###### Waste online gaming console (`waste_game_console`)

Same-configuration modelled lifecycle EOL equivalent with measured kg/Item(s) once; actual disposal/storage ledger separate, never add modelled and observed disposal for the same asset/stage.

- Selected flow: Waste online gaming console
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
  - Lower: min(H_waste_game_console)
  - Upper: max(H_waste_game_console)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_game_console
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste game input controller (`waste_game_controller`)

Same-configuration modelled lifecycle EOL equivalent with measured kg/Item(s) once; actual disposal/storage ledger separate, never add modelled and observed disposal for the same asset/stage.

- Selected flow: Waste game input controller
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
  - Lower: min(H_waste_game_controller)
  - Upper: max(H_waste_game_controller)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_game_controller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste virtual reality game headset (`waste_vr_headset`)

Same-configuration modelled lifecycle EOL equivalent with measured kg/Item(s) once; actual disposal/storage ledger separate, never add modelled and observed disposal for the same asset/stage.

- Selected flow: Waste virtual reality game headset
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
  - Lower: min(H_waste_vr_headset)
  - Upper: max(H_waste_vr_headset)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_vr_headset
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


### Process: Online game service support (`support`)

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

###### Configured game-service support virtual-machine service (`support_compute`)

Actual billing/helpdesk/management compute outside complete platform packages; exact VM unit/configuration.

- Selected flow: Configured game-service support virtual-machine service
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
| allocation_lifecycle | Apply date/lifetime or actual-event attribution first to raw asset/content/capital stages, then only the still-unapplied physical sharing, then divide once by U. Already supplier-allocated/content-specific stage data is not allocated again. Track scope/driver/factor ledger at each step. Fixed game_service is never allocated/normalized. No automatic recycling/avoided-physical-release credit; treatment model and substitution claims are separately evidenced. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | valid player-endpoint or actual availability service | raw client/server/rights/resource records | profile; game/version/mode/quality/features; player/account/endpoint/session/party and multi-device/bot/test policy; client/server timestamps and actual state/control response; joined/queue/loading/pause/AFK/background/disconnect/reconnect; latency/turn/tick/render criteria as applicable; native rights term/calendar/capacity; actual failure/terminal outcome and dated support fulfilment/closure records; outsourced fulfilled-support inventory versus future forecast; patch/persistence/voice/matching/anti-cheat; calendar S/pools/other outputs/residual; annual totals | Apply profile_denominator/session_accounting using actual client/server functional evidence or explicitly representative samples with quantified coverage/clock uncertainty. Active/logins/heartbeats/media or paid time alone cannot prove qualified player service. Deduplicate endpoint connections/multi-device continuation and prove distinct users/services. Homogeneous real terms only; no equal month/year rights. Verify actual terminal outcomes for every complete_cohort member and dated actual fulfilment/closure of all required promised support. For already fulfilled outsourced support, a compatible complete supplier LCI may substitute its resource inventory only; neither that LCI nor a forecast of future support proves closure. Retain open obligations and use bounded partial/period or separately labelled estimated scenarios, not a complete fulfilled-cohort claim; cutoff alone cannot close support. Legitimate modeled equipment lifetime/EOL is a separate inventory convention. Reconcile full calendar standby/initialization/content/resource pools, actual outputs and unresolved quantities; missing gameplay/quality/pool evidence is a gap, not invented success. | s; h; Item(s); octet | Every session/state/rights/version change and period closure | Actual functional cohort/native term and independent calendar S | Actual player endpoints/server/peer/cloud/availability instances | per reference flow | State/quality/clock/terms/terminal-support and conservation proof |
| cp_energy | all | electricity | meters/state telemetry and provider LCI | meter/topology; voltage/mix/loss; interval kWh; active/idle/off/standby; PUE components; device time states; shared functions; provider coverage | Integrate actual interval meters; unmetered state estimates need measured configuration-specific power/time evidence. Never apply a generic kWh/GB factor or infer player participation from powered time. Separate total-facility from IT meters/PUE; count each cooling/UPS component once | kWh; MJ; h | Interval or monthly plus configuration changes | Same resource windows as profile; annual totals retained | Actual sites/content work and user population | per reference flow | Meter calibration; state samples; complete meters/provider overlap map |
| cp_supplier | platform | cloud/storage/CDN/network/authentication | native contracts/counters and supplier LCI | configuration; native unit; replicas/cache layers; reserved vsvariable scope; regions; handovers/layers; actual GB/h/requests; all manufacture/use/EOL/content/user stages; supplier segments | Match actual native units and configuration/quality. Storage1GB-hour package=sum(reserved bytes*hours)/10^9; transfer1GB package=matching measured octets/10^9. Distinguish reserved/used capacity and complete-vs-disjoint baseline/variable models. Trace actual fixed/mobile/satellite access, all lifecycle stages or explicit gaps; do not expand already included segments | h; Item(s); octet; GB | Monthly and supplier/configuration changes | All profile resource windows with zero-use baseline | Actual bounded provider segments | per reference flow | Native invoices/counters and exact stage/segment/replica matrix |
| cp_content | content | development/assets/update/build/platform software | actual original/update/supplier records | game/version/code/assets/engine/tool licences; actual original and update project dates; design/art/animation/audio/cinematics/build/tests/patch/security; historic own equipment/energy/venue/travel; complete supplier job/native scope; online/offline/platform/format/version beneficiaries; finite evidenced reusable-version life/holding and calendar S; actual runtime versus development; unresolved data | Build each historical own development/content job from its actual original project energy/work/travel and equipment/manufacture/EOL/capital over original windows, before distinct version/content reuse attribution. Complete supplier jobs replace included own stages. Current maintenance/build failures/rollbacks/live events use actual matched work; no fictional initial game per session. New reusable versions have evidenced separate stage/life/beneficiary records. Include original/inherited/patch/service holding before/between sessions in calendar_pool_reconciliation; royalty/free status is not physical quantity. Unknown historic inventory/life/positive baseline allocation stays gap blocking full lifecycle. | Item(s); h; kWh; kg; person-km | Every project/build/patch/version/beneficiary change | Original development distinct from current game service calendar | Actual development/content and all beneficiaries | per reference flow | Project/source version/supplier LCI/device/energy/stage and conservation ledger |
| cp_assets | assets; user | each hardware/EOL cohort | physical register and actual treatment records | uniqueID/configuration; measured stock Item(s)/kg; actual install/exit; time slices/stock changes; ongoing proof; total life hours; kg/Item(s); all uses; supplier stages; EOL mode; retirement/storage/treatment masses/dates | Use actual stock-change pieces and half-open observed holding intersection including idle/off/repair. No hypothetical year-end stock*full year. Measure mass per configuration; integrated device/components exclusive. Preserve actual retirement ledger separately from modelled lifetime EOL; use one model per cohort/stage. Add each actual extra host/access-device type as its own specific atomic row, not a combined equipment selector | Item(s); kg; h | Every install/exit/stock change; annual reconciliation | Actual resource windows with dated lifetime evidence | Actual platform/content/user devices outside suppliers | per reference flow | Registers; actual weighing/specification and life evidence; retirement/storage/treatment balance |
| cp_capital | assets | initial freight/install and EOL transport | bills of lading/install/collection records | stage/cohort; native LCI/mode; actual loads/routes/km/return legs; packaging boundary; configured jobs/hours/tools/energy; actual crew/occupancy; covered supplier stages; asset phi; EOL mode/date/carry-in-out | Require complete supplier delivery/install/EOL transport coverage or measured disjoint native stages. Road tkm vsvehicle-km and installationjob vsinstallerhour alternatives are mutually exclusive for one stage; job/hour requires exact configured service LCI. Apply capital_attribution to linked cohort; annual maintenance stays cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | Each delivery/install/haul | Actual initial stages may precede observed windows; EOL event/date bridge explicit | Linked asset/cohort stages outside supplier coverage | per reference flow | Loads/routes/occupancy and job logs; native unit/LCI/stage ledger |
| cp_cooling | platform | water/refrigerant and releases | whole-boundary meters/stores/equipment ledger | water in/out/storage; density/water fractions; evaporation/drift; actual direct-release mass/species/receiving compartment/site/time including accidents/unauthorized release; compliance separate; species; installed+store gas opening/closing; bulk/precharged-equipment in; charged-equipment out; recovered external product/waste; transfers; mixture fractions | Close whole-boundary water and installed-plus-store refrigerant balances with actual data. Internal charging/recovery transfers cancel. Factory precharge enters stock but is not second bulk purchase; charged exits and recovered bulk exports are distinct. Separate all actual direct releases from offsite treatment regardless of permission; unknown quantity/compartment remains gap, never zero/freshwater default. Unknown residual is unresolved, not assumed evaporation or fixed leakage rate | kg; m3; h | Each event plus monthly/yearly stock closure | Same resource windows; opening/closing on exact dates | Actual water-cooled/R410A systems only; other chemicals/species own cards | per reference flow | Meters; densities/composition; service/weighing and precharge/exit records; conservation checks |
| cp_fuel | platform | diesel and combustion species | fuel stock/meter and stack/engine records | opening/in/out/closing kg; actual tests/load/hours; species-specific measured mass or factors; control/engine scope; upstream included emissions Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile actual diesel burned and test/outage operation. Each direct species uses measured emission or applicable species-specific factor times actual fuel once; no carbon mass toCO2e shortcut or duplicated upstream generation Reconcile source-specific releases with the net total on the same boundary. | kg; h | Each fuel/operating event; annual closure | Same resource windows | Actual diesel generator only | per reference flow | Fuel mass balance; stack/engine/control-specific evidence |
| cp_support | support | office/management/maintenance | dated provider/work/travel records | task/configuration; compute hours; office power; actual maintenance trip mode/persons/km/occupancy; supplier inclusions; all supported functions | Attribute actual support to content/platform/user functions with complete drivers. Maintenance person-km preserves actual occupancy/route; never substitute it for initial capital freight. Own/provider complete stages mutually exclusive | h; kWh; person-km | Monthly and event based | Same profile resource windows | Attributable game-service/support activities | per reference flow | Work/trip and supplier records; complete sharing ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | game_service | Choose exactly one homogeneous game/version/mode/quality profile. SESSION_SERVICE: U=D_valid_endpoint_seconds/3600 from session_accounting; this is functionally valid player-endpoint service time, not attention, simulated game time, completed match/level or score. AVAILABILITY: define actual finite native service term/calendar convention with rights/features/audience/capacity; U_i=union(valid in-force commitment intervals in observation scope)/actual complete native-term duration_i. Sum U_i only within homogeneous actual term/calendar/quality/capacity; month/year/event/feature rights are not all equivalent1 and calendar months need not become fixed days. One actual commitment aliases/logins unioned, actual distinct services remain separate; zero play/idle/outage remains promised supply while in force, true dated contractual cancellation/suspension is not a fault/refund. Open/free services use actual defined game/service availability instances and audience/capacity, not invented per-player licences. Record operational quality separately. U finite>0 required; zero/unknown sessions retain full resources without successful session-hour result, real positive availability remains under its own profile. Single game_service is fixed1 Item(s), never summed across profiles. | cp_function; session_accounting; actual terms/endpoints/intervals | Compatible positive U of selected profile | unsd-cpc30-games; itu-l1410-2024 |
| session_accounting | SESSION_SERVICE | For each qualified actual player/service endpoint, integrate wall-clock half-open intervals in which its defined online-game function is available and valid under game/mode-specific client/server evidence and quality criteria. State what joined/ready/interactive/paused/AFK/background means for the actual mode; turn-based/persistent games use their real functional readiness rather than an imposed real-time fps or invented idle timeout. Match server state/control and actual client usability, clock offsets and observed input/state response where applicable; a heartbeat, process Active, login or video stream alone is insufficient. Union overlapping connections, protocols, voice/video tracks, avatars and reconnections belonging to the same endpoint/service interval. Deduplicate migrated or multi-device continuations of one player service; distinct simultaneous users/independently supplied endpoint services need actual qualification/identity evidence, not multiplication by account/device count. Bots/NPCs/test clients/shared server ticks do not inflate human-player outputs; retain their work and allocate to real functions. Actual unrelated player identities are not collapsed merely because they share one server/device. Queue/matching/startup/loading/failed joins/invalid disconnect intervals add no valid gameplay time unless explicitly a different declared service function, but all resources remain in cohort/calendar pools. Valid retained paused/background/AFK supply may count only under the declared functional state policy; no claim of real participation or fun. Reconnect overlaps do not count twice; missing/uncertain/quality-failed intervals stay unresolved/degraded with resource burdens, not silently successful. Sum the qualified interval lengths as D_valid_endpoint_seconds; simulated time, completed matches/levels, pay, score and achievements are separate metrics. No generic translation from packets/video frames to valid game service. | cp_function; actual player/endpoint/state/time/quality evidence | D_valid_endpoint_seconds, not human participation | rfc8831-datachannels; playfab-server-lifecycle-archive; itu-l1410-2024 |
| scope_matching | all inventory except fixed game_service | Declare selected profile and result_kind=complete_cohort or period_throughput with exact game/version/mode/quality. A complete session/request/term cohort requires every member evidenced actual terminal accepted/failed/cancelled/expired outcome and actual fulfilment/closure of all necessary save/persistence/security/entitlement/other promised support within its claimed functional scope. Already fulfilled outsourced support may use compatible complete supplier LCI as resource evidence; supplier inventory, contractual procurement or forecast future resources are not evidence that an open functional obligation has actually been fulfilled. Predicted future support belongs only in a separately labelled estimated scenario and cannot support an observed fulfilled complete_cohort claim. This support-closure requirement is separate from legitimate modeled equipment lifetime/EOL inventories. A report cutoff, unknown or disclosed gap is not failure/completion. Open members/required obligations prevent complete lifecycle claims; report bounded partial/period or separately labelled estimated scenarios, never fabricated future players/resources. Include all matched direct work, later retries/reconnect and independently allocated pre-session/inter-session calendar S resources. Cross-year opening/closing queue/in-progress/saves/patches/rights/support are bridged; never divide one-year resources by multi-year results. period_throughput uses complete attributed same-period resources/same-period compatible U and is a throughput mean, not whole-session/cohort lifecycle. AVAILABILITY uses actual homogeneous native terms/quality and keeps zero-play supply; full-term claims require real term/support closure, otherwise bounded proportional-period scope. Annual/calendar basic totals by stage/output/use/idle/failure/unresolved pool remain even for zero sessions. Historical own development first uses original production windows, then distinct finite game-version reuse over full actual service S; current live operations are actual dated work. Required user/input/rendering/network/anti-cheat/persistence/support stays primary; only unrelated optional later behaviour is a separately declared extension. | cp_function; complete function/event/calendar/support ledger | Matched profile resource and annual/cohort result | itu-l1410-2024 |
| calendar_pool_reconciliation | selected online-game profile; shared release/content/ICT calendar resources | Independently declare a finite calendar production/service scope S with actual start/end and all disjoint holding/service time slices, supported by release/retention/reservation records; it need not be a calendar year and must not be shortened to request activity. For every resource/stage pool p, include all actual holding before the first request and between requests within S: initial-content game-release-service equivalents from content_attribution, reserved capital/capacity, storage/replicas/cache, standby/power and support. Keep direct request work separate to avoid duplication. Partition the complete pool over mutually exclusive tracked request cohorts/actual game availability instances and actual other compatible outputs/functions using complete supported physical drivers for that pool, including its baseline (e.g. attributable reservation/capacity-time or maintained storage/availability); active bytes/time alone cannot delete baseline. For each pool and slice, Q_total_p=sum(Q_assigned_to_each_cohort_p)+Q_other_outputs_p+Q_unresolved_p. Record drivers, shares, units and boundaries so every resource portion appears exactly once; sum the slice ledger back to the full S pool. Proven other outputs require actual functional owners and driver evidence, not a bucket for unexplained target burden. For the selected actual service cohort/profile, add its assigned calendar quantities, even those predating its request entry, to its nonoverlapping direct-event and declared post-delivery resource quantities; normalize this matched total once by its selected-profile U. Zero-output pools and unsupported/zero-driver allocations stay explicit unresolved quantities: never invent future deliveries, force a year, renormalize only onto active windows, or discard idle stock. If any target-relevant pool lacks evidenced positive attribution or has unresolved quantity, full lifecycle supply normalization is unavailable even when selected-profile U>0; disclose the gap and only clearly bounded partial/period results. | cp_function; cp_content; actual calendar S; complete baseline/resource/driver ledger; all cohort/other-output IDs | Conserved calendar pools and matched disjoint cohort resource totals before normalize_service | itu-l1410-2024 |
| normalize_service | all inventory rows except game_service | Per-reference exchange=already attributed Q_scope/U for the selected functional profile/quality/result kind. Do not apply sharing or life fraction again. Fixed game_service remains1 Item(s), never allocated/divided. Invalid/zero U triggers unavailable normalization/manual review; do not remove annual/idle/failed burdens or create a zero-impact service. Per-item labelling does not promote a period-throughput mean to complete-cohort lifecycle or equate availability-term results to session-service hours. | profile_denominator U; attributed Q_scope | Quantity per1 Item(s) selected functional profile, quality and result kind (complete cohort, bounded period or actual availability term within declared scope) | itu-l1410-2024 |
| asset_attribution | all equipment input and hardware waste rows | Partition actual stock changes into nonoverlapping pieces j. a=max(actual holding entry,resource_window_start); b=min(actual holding exit,resource_window_end), or window_end for documented ongoing assets. overlap_h=max(0,b-a). Raw input equivalent=q_stock,j*overlap_h/L_h with finite evidenced positive total calendar life consistent with known age; include idle/off/repair. Sum disjoint windows, never duplicate overlapping cohort windows. Default modelled EOL equivalent uses same phi and measured kg/Item(s), while kg stock stays unchanged; complete treatment/retention fractions apply once. Actual retirement mass/date/storage/treatment ledger is separate. An explicitly justified observed-EOL model uses events inside its matching scope and replaces the same supplier/modelled EOL, not adds. Own/provider/assembly components exclude each other. Physical sharing then normalization each once. | cp_assets; actual dates/stock; measured mass; L_h; EOL mode | Date-supported raw equipment/EOL equivalents | itu-l1410-2024 |
| content_attribution | game_production, package_artwork, game_build_test, software_creation and associated own production resources; game_update | Assign every production job to actual initial game/software cohort or actual current update, with disjoint stage coverage. For own initial production, first build the complete historical job inventory: measure its original project energy/work and attribute its equipment/manufacture/EOL/capital stages over that actual production window with equipment life and sharing; then treat that complete job inventory as q_complete_cohort. Do not also count those historical production assets as current release-operation assets. The two life factors concern distinct objects (production equipment service and subsequent game-content service), each applied once. Initial raw annual content-stage equivalent=q_complete_cohort*overlap_h/evidenced_total_content_life_h for actual released/held version slices, before still-unapplied allocation across streaming/downloads/physical-release/formats/channels. No infinite life, invented lifetime player/session count or zero legacy burden. Reconcile known age/withdrawal and update/version replacement, avoid allocating the same creation twice via initial job plus own work or via each rendition. Current update job resources are observed in their matched scope and not multiplied by an initial-content life factor; content-staged substantial new game version may use a separately evidenced new cohort. Lifetime alternatives require explicit supported denominator and sensitivity; incomplete historic data remains gap. Then allocation_partition and normalize_service once. | cp_content; content stage dates/life/reuse and supplier map | Content-production resource equivalents and actual update resources | itu-l1410-2024 |
| continuous_operations_attribution | actual game continuous operations and game_update | Inventory actual game-event/live-operations/patch rollout/security/anti-cheat/matching/persistence and cleanup work over real preparation/operation/wrap-up windows, including standby/no-player/failed work. Equipment service uses actual windows and its own life once. Do not re-amortize the same current operational work with an invented initial-game lifetime. If new reusable code/assets arise, partition their actual development from runtime and apply separately evidenced version/reuse/calendar allocation across all real beneficiaries. No imagined future players/levels or repeated original per match. Complete supplier runtime replaces included own compute/network/energy/device stages. | cp_content; cp_function; actual operation/production ledger | Actual operations and distinct reusable-content shares | itu-l1410-2024; playfab-server-lifecycle-archive |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | Initial full stage quantity for cohort j times phi_j=overlap_h/L_h from asset_attribution; do not multiply a full-cohort shipment/job again by installed count. Split shared loads/jobs once by complete measured chargeable mass/volume/work drivers, then each cohort phi. Native tkm=(actual carried kg/1000)*actual attributable km only with matching LCI; vehicle-km/person-km retain actual routes/return/occupancy scope. No default mass/distance/occupancy or worker-hour factor. EOL lifetime stage uses same phi; observed-EOL hauling uses actual matching event/date with retirement/storage/haul carry-in/out bridge and no second phi. Complete supplier/treatment transport excludes overlapping own stage. Then physical allocation/normalization once; maintenance remains observed-period cp_support. | cp_capital; cohort phi/native stages | Native-unit capital and EOL stage equivalents | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | On a water-only kg basis, total release=opening water+external water in-closing water-external liquid/other water out. Each volume uses actual finite positive density times finite water mass fraction in[0,1]; kg water stays same mass basis. Separately determine vapour and droplet drift from measured/supportable observations; close all other streams/storage including chemicals water. Negative/unexplained residual is error/review, not automatic evaporation. Wastewater treatment is not direct water-to-air release. | cp_cooling; storage/density/composition and releases | Separate water-only mass flows | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | For the whole installed-equipment plus store boundary: release=opening contained mass+external bulk in+precharged equipment in-closing contained mass-external recovered product/waste out-charged equipment out-other evidenced external out. Internal equipment/store charging/recovery transfers cancel. Do not double-count factory charge as bulk purchase or charged exit as recovered export. For species s, mass_s=whole release*actual released-mixture fraction_s; fractions finite nonnegative<=1 and all actual constituents close to1 with uncertainty. Do not silently normalize away missing species or assume leakage composition equals factory blend where fractionation matters. Add other real species as separate atomic rows. Offsite reclamation/destruction emissions are not onsite leakage. | cp_cooling; complete stock/equipment/constituent ledger | Actual chemical mass by released species | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Direct species mass is measured stack mass or actual diesel burned*applicable engine/load/control-specific kg species/kg diesel factor, once. Preserve fuel tests/outages; factor uncertainty/units and any carbon-toCO2 conversion evidence are required. No invented universal combustion factors or duplicate upstream electricity generation emissions. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_fuel; actual burn and species evidence | Separate direct emission mass | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | functional profile and annual/cohort results | Complete reference qualifiers, selected game/mode/quality/profile, qualified endpoint state or actual homogeneous term and U. Valid service, participation, completed matches and rights stay distinct; zero-play availability remains. Annual full resources/outputs/failed/in-progress/idle/calendar pools conserve; open members/support or relevant unresolved pools block complete lifecycle. | cp_function; profile_denominator; session_accounting; scope_matching; calendar_pool_reconciliation |
| dq_resources | client/server states and endpoints | Match actual client/server functionality, clocks and mode quality; heartbeat/Active alone does not establish play. Deduplicate connections/tracks/device continuation; qualify real distinct users/services, no bot/test output inflation. Queue/failed/invalid disconnect and all unresolved resources remain; score/payment is not energy proxy. | cp_function; actual state/identity/quality/resource logs |
| dq_content | content/software production | Content original/update/format/channel stages have no overlap and no automatic legacy-zero. Evidenced life/reuse/withdrawal matches actual version age and holding; missing historical resources/forecast life uncertainty is explicit sensitivity. | cp_content; supplier/project and version ledger |
| dq_hardware | devices/capital/EOL | Actual stock-change time pieces, measured mass, total calendar life and stage coverage support hardware and freight/install/EOL values. Empty date intersections are valid zero overlap; actual entry/exit dates remain ordered. Distinguish modelled lifetime waste from observed handling and storage carry-in/out. | cp_assets; cp_capital; actual register/haul/treatment |
| dq_supplier | provider/user overlap | Each stage has one owner/native unit and exact included resources; complete services replace included hardware/power/content/user/EOL, uncovered segments remain gaps. Retain fixed capacity and actual player endpoint input/compute/rendering/required support in the primary scope and separately declared optional later behaviour; unknown human participation remains explicit. | cp_supplier; cp_energy; full supplier matrix |
| dq_identity | identities/quantity uncertainty | Exact reference and nonverified flow identities remain unresolved until direct confirmation. Count/energy support is not service applicability or scientific approval. Do not invent category-wide amounts/lives/participation rates; specific actual studies must disclose measured amounts, uncertainty, calibration and representativeness. | Manifest gaps; actual records and identity receipts outside canonical content |
| dq_actual_releases | actual releases and compartments | Actual evidenced species/amount/receiving compartment is included even if accidental or unauthorized; permission/compliance separate. Reconcile treatment-bound waste versus actual direct release, instantiate known releases atomically, keep unknown mass/compartment as gap rather than zero/freshwater, and resolve before complete coverage claim. | cp_cooling; actual meters/stock/event/recipient records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_profile | One game/mode/quality/profile and compatible positive U; SESSION_SERVICE is valid player-endpoint wall-time hours, not connections/tracks/avatars/bots/attention/matches, AVAILABILITY only homogeneous real native term. Fixed game_service1 Item(s). For complete_cohort, verify every member actual terminal state and actual fulfilment/closure of all required promised support; supplier LCI substitutes only resource evidence for already fulfilled outsourced support and cannot establish closure or make forecast future obligations completed. Cutoff/unknown is not completion/failure; open support requires bounded partial/period or separately labelled estimated scenarios, never an observed fulfilled complete-cohort claim or invented future outputs. Legitimate modeled equipment lifetime/EOL is unaffected by this functional-closure test. | unsd-cpc30-games; itu-l1410-2024 |
| validation_conservation | Reconcile resources/versions, recipient/range/duplicate counters, cohort temporal bridge, supplier stage matrix, complete sharing drivers, calendar_pool_reconciliation equality and stock/water/species mass balances. Relevant unresolved calendar pools block complete lifecycle delivery results, including when selected-profile U is positive; an unproven other-output bucket cannot hide target-applicable baseline. Do not add both ends of transfer or included supplier/assembly stages. | itu-l1410-2024; rfc8831-datachannels; rfc9111-cache |
| validation_numeric | All amounts, dates/durations, powers, loads, counters, lives, weights, densities and factors must be finite; quantities/weights nonnegative; every used denominator U,L_h,actual full native-term duration,clock/time-unit conversion,total sharing driver, conversion density or intensity counter is strictly positive. Fractions are finite in[0,1]; complete species/destination mixtures close to1. Invalid negative residuals, missing measurements, unmatched unit/temporal scopes or unknown denominators trigger error/manual review. Empty date overlap may be zero without deleting valid annual/idle resources. | itu-l1410-2024; rfc8831-datachannels; rfc9111-cache |
| validation_scope | All physical extra devices/fuels/chemicals/media and constituents are specific atomic exchanges if actually present; omission is evidenced, not assumed from illustrative inventory. Official low-voltage flow only for actual compatible end-use supply. No invented UUID, range, generic intensity, game-completion or scientific-approval claim. Actual evidenced releases cannot be filtered by permission/compliance; unknown mass or receiving compartment stays unresolved, never zero/freshwater. | itu-l1410-2024; rfc8831-datachannels; rfc9111-cache |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024; rfc8831-datachannels; rfc9111-cache |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Profile-specific online-game service inventory including development/ICT/user/support lifecycle |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching game/version/mode/profile/quality, qualified endpoint/term and actual use/cohort/calendar scope |
| excluded_use | Universal impact per player/score/purchase/virtual item, human enjoyment or match-completion inference, unlike session/availability comparison or omitted mandatory support |
| required_metadata | All reference qualifiers; endpoint/state/term/clock and lifecycle allocation; calendar/cohort conservation; actual release/receiving-compartment records |
| required_quality_disclosure | Player/state/sample gaps, historic software/provider/asset uncertainty, pending identities/pools/support, actual versus estimated use and unauthorized/unknown releases |
| update_trigger | Game/version/mode/profile/term/quality/architecture/patch/anti-cheat or supplier/device/energy/use/release/evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-games | official_guidance | UNSD CPC3.0 Explanatory Notes30June2025,printed441–442,84391; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete Internet-play game category and examples/subscription/pay-per-play; gambling exclusion, no quantity/quality factor |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service where applicable, actual use, software/ICT/user/service lifecycle and allocation. Specific game session/term, historical/development/calendar and actual-release implementation is author method with foreground evidence, not prescribed game factors |
| rfc8831-datachannels | standard | IETF RFC8831 WebRTC Data Channels,January2021,1,3.1–3.2; https://www.rfc-editor.org/rfc/rfc8831.txt | Conditional real-time game reliable/unreliable state/control and parallel non-media/media architecture; not a mandatory protocol, energy intensity or proof of valid play |
| playfab-server-lifecycle-archive | handbook | Microsoft PlayFab Lifecycle of a multiplayer server,archived Learn snapshot accessed2026-12-07,States section; https://learn.microsoft.com/en-us/gaming/playfab/multiplayer/servers/multiplayer-game-server-lifecycle | Bounded historical supplier example of initializing/standby/active/terminating/crash states. Archived warning retained; no maximum/minimum server time, defaults or universal lifecycle/energy factor adopted |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | Actual patch/asset-cache partial/integrity/validator context only; no zero cache burden or functional gameplay proof |
