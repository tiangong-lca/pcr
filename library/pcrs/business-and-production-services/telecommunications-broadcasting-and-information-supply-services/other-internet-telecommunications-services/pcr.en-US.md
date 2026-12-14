---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-internet-telecommunications-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other Internet telecommunications services

## 1. Scope and Applicability

This PCR covers telecommunications functions supplied over the Internet other than Internet access. Internet fax, telephony, audio conferencing and video conferencing are the non-exhaustive examples in `unsd-cpc3-2025`. An additional function requires evidence that the actual output is Internet telecommunications, plus an explicitly defined normative functional profile; neither digital content, software hosting nor a file transfer label alone establishes this category. Retail Internet access and underlying fixed/mobile carrier services remain distinct outputs even when used as inputs.

The primary reference is one configuration-specific annual profile service, retaining its availability, effective usage, quality and boundary. Fax recipient-pages, complete voice call-session minutes, conference session minutes, participation-instance minutes, endpoints, streams and human persons are different measures. Do not combine heterogeneous profiles or use a single universal per-minute factor. The known fax/voice/audio/video profiles and the admission gate for other functions are normative System Boundary rules and therefore project with stable rule IDs.

Internet fax includes actual store-and-forward and real-time/gateway routes; paper, printers and PSTN legs are conditional rather than universal. RFC2305 and RFC3362 provide route examples, not a requirement that every modern fax service use their specific format/version. For actual RTP media, `ietf-rfc7667-2015` distinguishes point-to-point, relay/translator, mixing/switching and selective-forwarding topologies; it is Informational, not a power model or a mandatory protocol for fax or every Internet communication.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-internet-telecommunications-services |
| classification_refs | CPC 3.0: 84290 |
| covered_products | Internet fax, telephony, audio/video conferencing; other evidenced non-access Internet telecommunications only after an explicit normative profile is defined |
| excluded_products | Internet access as final output; content authoring/distribution or software/storage hosting alone; unqualified additional digital functions; standalone underlying carrier service |
| representative_product | One annual profile-specific Internet communications service of a declared customer/cohort, capacity, quality and delivery boundary |
| production_route | Profile-specific control, fax handling or real-time media topology; actual networks/gateways; conditional endpoints/printing; supporting lifecycle resources |
| market_state | Commissioned accepted service entitlement including outage, with separately verified quality and effective usage; not a license invoice, queued fax, raw stream or inferred person count |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the explicitly selected non-access Internet telecommunications function and its declared acceptance boundary |
| How much | 1 Item(s): one qualified annual profile service; retain profile-specific effective U_p and availability Q_p rather than an unqualified mixed service count |
| How well | Declare fax page format/size/resolution/colour and recipient receipt level, or voice/media codec/quality, latency/loss, participant-state rules, topology, network/endpoint scope, capacity/concurrency and achieved versus required service quality |
| How long or cycle | W=[t0,t1), one specified consecutive UTC observation year with actual H_ref hours; effective fax/page or connected participation/session intervals remain distinct from annual entitlement including idle/outage time |
| reference_flow_link | annual_profile_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual profile-specific Internet telecommunications service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional profile; customer/cohort and capacity; annual H_ref/Q_p; accepted-use U_p and exact unit; success/receipt endpoint; fax page specification; logical communication/participation/endpoint/stream mapping; hold/mute/camera-off eligibility; topology/codec/quality; network/gateway ownership/stages; endpoint/printing/recording boundary; actual retention; shared-resource allocation; observed asset-held slices/calendar life |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| annual_reference | annual_profile_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One count means one explicit homogeneous functional profile/configuration for the declared year, not one fax page, call, participant, device, stream or person. Different profiles remain separate datasets/results. |
| annual_availability | Profile service provision | Time | h | Define W=[t0,t1), the actual consecutive UTC observation year; H_ref=duration(W) in hours, not assumed8760. For unique homogeneous service instance j, C_j is its commissioned accepted service-entitlement interval, including idle, outage and repair while that entitlement remains in force, until expiry/decommissioning. Q_p=sum_j duration(W intersect union C_j)/H_ref. This primary denominator is entitlement, not uptime/delivered-ready hours; record outage and delivered quality separately, never silently remove them from Q_p. One j is the declared customer/cohort/capacity package, not each account/member/port; merge its aliases, not genuinely independent j. Zero use does not erase entitlement. |
| usage_units | Profile-specific U_p | Exact declared use quantity | recipient-page; call-session-min; participation-instance-min | Use only the unit defined by the selected normative profile. No page-to-minute, session-to-participant or endpoint-to-person conversion is assumed. Keep conference session duration and membership occupancy separately; audio/video units with the same name still represent different profiles. |
| electricity_unit | Electricity cards | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh*3.6=MJ at measured AC point of use; supplier/voltage/geography/supply mix remain unspecified by this flow. Endpoint battery measurements need an evidenced wall-energy/charging bridge, not assumed100% efficiency. |
| storage_basis | Temporary message/recording storage | Capacity-time | GB*h | 1GB=10^9 bytes; use actual stored bytes and elapsed retention hours with logical/physical-copy basis matched to supplier LCI. GiB/month billing needs an explicit byte/calendar bridge; no fixed bytes per page/minute or assumed replication factor. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One commissioned accepted functional-profile entitlement/configuration, including outage, and observation W, with service/usage identity graph and owner/stage map |
| starting_condition_role | Annual capability plus effective communication output; idle/failure resources and existing hardware lifecycle are retained |
| product_classification_scope | Non-access Internet telecommunications; four examples plus source-backed additional profiles after explicit normative definition, not all online content/hosting |
| recursive_input_rule | Bound purchased processing/storage/network/carrier/application modules by exact function, reference unit/quality, ownership and covered lifecycle stages; stop recursion there while retaining upstream LCI. Unknown or mismatched modules are gaps, not zero |
| upstream_dataset_requirement | Matched power, equipment/facility manufacture, transport/maintenance/retirement and actual network/cloud/carrier modules; conditional paper/toner and documented downstream fate for included printing |
| disclosure | Provider-only versus endpoint-inclusive delivery; fax receipt level and print boundary; media topology and logical identity mapping; profile allocation, retention, supplier overlaps and lifecycle omissions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_profile_fax | profile_fax | For Internet fax retain annual commissioned entitlement including outage and U_fax=successful recipient-page copies with fixed page-format/size/resolution/colour and declared destination acceptance level: recipient fax-protocol processing confirmation or evidenced readable stored delivery, with printing only if explicitly included. SMTP accepted/queued status is not proof of final fax processing/printing. Deduplicate the same job-recipient-page success across logs/retries; a separately requested redelivery or another confirmed recipient is distinct. Whole-message all-or-nothing acceptance requires the complete document to succeed; partial pages count only with supported page-level confirmation. Gateway/PSTN legs and actual endpoint/printing are conditional and failures remain resource burdens. Annual U counts declared endpoint confirmations completed in W; the same-year resource/completion ratio is not a complete cross-year job-cohort footprint. | `unsd-cpc3-2025`; `ietf-rfc2305-1998`; `ietf-rfc3362-2002` |
| sb_profile_voice | profile_voice | For Internet telephony U_voice is connected complete logical call-session minutes at the declared delivered quality and hold/mute rules. A call with two ends or several SIP/carrier/media legs is counted once over its eligible connected timeline, not once per endpoint/stream/leg. Unanswered, failed setup and retry resources remain in the annual numerator but create no completed-call use. Declare call shape; a genuine escalation to an audio/video conference is segmented into the corresponding profile without double counting the same functional interval. First verify simultaneous eligibility of all required end-to-end parties/paths and quality, then intersect with W and deduplicate the complete-call timeline; never union arbitrary connected child legs. | `unsd-cpc3-2025`; `ietf-rfc7667-2015`; `itu-l1410-2024` |
| sb_profile_audio | profile_audio | For audio conferencing U_audio is eligible connected logical participation-instance minutes, not human person-minutes. A participation key is one explicitly mapped application/session membership; combine multiple endpoint connections only with a verified membership map, otherwise the participation unit remains unresolved rather than inferred from device/SSRC count. Measure conference session duration separately and record N(t). A room instance may serve many people and one person may hold several memberships. Permitted mute/listening/hold states require explicit eligibility rules; lobby/failed joins do not create effective participation but their resources remain. Intersect all timed intervals with explicit observation W. | `unsd-cpc3-2025`; `ietf-rfc7667-2015` |
| sb_profile_video | profile_video | For video conferencing U_video uses the same verified logical participation-instance timing method but is a separate video-quality profile: declare delivered/received video resolution/frame rate, audio, screen share, camera-off states, codec/layers, layout and actual topology. Audio/video streams within one membership and recordings are not new participants; a video meeting's audio track is not simultaneously another full audio-conference output. Endpoint and human occupancy are separately measured. | `unsd-cpc3-2025`; `ietf-rfc7667-2015` |
| sb_profile_other | profile_other_admission | The four examples are not exhaustive. Admit another function only with source-backed non-access Internet telecommunications applicability and an added explicit normative profile defining delivered function, quality, availability, success, identities and a dimensionally specific usage unit. Do not automatically map content/software/storage hosting or undocumented functions to this category or borrow fax/call/conference denominators. | `unsd-cpc3-2025` |
| sb_topology | Actual media path | For RTP where used, distinguish actual peer-to-peer, translator/relay, media mixer/switcher and SFM/SFU implementations. Measure real endpoint/server forwarding, replication, decode/mix/transcode/encryption work; endpoint/RTP-session/SSRC counts are not communication-session or human counts. RFC7667 describes topology, not a fixed stream-per-participant or energy-saving factor. Do not impose RTP topology on a store-and-forward fax route. | `ietf-rfc7667-2015` |
| sb_lifecycle | Physical lifecycle | Include attributable manufacture, facility scope, deployment/transport, actual operation/idle/failure support, software, repair/replacement and retirement. Asset non-use stages are separate from measured use; disaggregate/substitute use-stage energy already inside a complete lifecycle supplier package. A co-hosted physical device is inventoried once across roles/profiles. | `itu-l1410-2024` |
| sb_supplier | Nested modules and gateway legs | Match each cloud/storage/network/fixed/mobile module to its own qualified unit and interface; unlike capacities, media quality, retention or geographies are separate instances. Complete modules replace covered owned hardware, power and upstream stages. A legacy call leg/minute is not another complete Internet call or fax page; reserved trunk stages are retained once, including zero-use availability. | `itu-l1410-2024`; `ietf-rfc2305-1998`; `ietf-rfc3362-2002` |
| sb_endpoints_print | Delivery endpoints and print | Declare provider-only versus endpoint-inclusive scope. A complete user communication adds actual endpoint devices/power and subscriber access exactly once, with all functional uses apportioned. Fax receipt at a mailbox/decoder is distinct from a printed sheet: paper/toner/printing and stated retention/end-of-life are included only when actually required by the chosen printed endpoint/study; otherwise disclose the downstream boundary. No device/person/page-to-sheet ratio is assumed. Measure at AC wall or PoE PSE input with evidenced PD/cable/converter boundary; losses and delivered endpoint energy count once. A network/site meter already including PoE replaces covered endpoint supply rather than being added again. Actual standalone IP desk phones, separate ATAs and analogue phones use their own asset cards; integrated or complete packages substitute covered components. | `itu-l1410-2024`; `ietf-rfc2305-1998` |
| sb_atomic_extensions | Actual additional physical streams | Cards are concrete common exchanges, not a closed bill of materials. Add separate actual desktop/display/camera/headset, other printer/ink/paper, transport/fuel/refrigerant, treatment/waste and elementary-species cards where not covered by complete supplier modules. Do not invent per-page/per-minute power, toner, emission or density factors; actual unrepresented stages remain incomplete. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| service_control | Service control and support | required | Actual availability, signalling and operator support for the selected functional profile | Annual functional-profile module | 1 Item(s) |
| fax_service | Internet fax handling | conditional | Actual Internet-fax profile/route, including store-and-forward or real-time/gateway variants | Annual functional-profile module | 1 Item(s) |
| realtime_media | Real-time voice and conferencing | conditional | Actual voice/audio/video profile and topology; central media processing only if present | Annual functional-profile module | 1 Item(s) |
| network_gateway | Transport and telephone interworking | required | Actual communication transport; telephone gateways/legs are conditional on the actual route | Annual functional-profile module | 1 Item(s) |
| user_endpoints | Conditional user-endpoint module | conditional | Included endpoint/study boundary; paper/toner only for actual printing inside that boundary | Annual functional-profile module | 1 Item(s) |
| site_utilities | Cooling and backup utilities | conditional | Actual site cooling/backup technologies not already in supplier stages | Annual functional-profile module | 1 Item(s) |
| service_delivery | Annual functional-profile delivery | required | One homogeneous profile, customer/cohort/capacity and annual interval | Annual functional-profile module | 1 Item(s) |

### Process: Service control and support (`service_control`)

#### Inputs

##### Product flows

###### Service-control and support electricity (`control_electricity`)

Meter provisioning, authentication, signalling, queuing, monitoring, software development, operations and customer support, including idle availability. Use nonoverlapping wall/site meters; do not add a cooling/PUE factor when the same facility overhead is already included.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_control_electricity)
  - Upper: max(H_control_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for control_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Signalling-server manufacture share (`signalling_server`)

Only actual physical server stock attributable to control/signalling. Fax, media and control roles co-hosted on one server divide its lifecycle share rather than each creating a whole server; retain model, component scope and calendar useful life.

- Selected flow: Communications signalling server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased hosted communications processing (`hosted_processing`)

For actual externally supplied homogeneous processing classes, retain capacity/topology, service unit and covered control/fax/media/power/asset stages. A complete supplier module substitutes covered owned processing and hardware; billed cloud hours/prices are not electricity or a physical server count.

- Selected flow: Hosted Internet-communications processing service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosted_processing)
  - Upper: max(H_hosted_processing)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosted_processing
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Application-server retirement share (`server_waste`)

When selected server LCIs exclude retirement, use measured/certified kg per physical unit and the same observation-period/calendar-life share and recovery scenario. Distinct role records for the same server do not multiply retired mass; complete supplier end-of-life replaces this stage.

- Selected flow: Waste communications application server
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_waste)
  - Upper: max(H_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Internet fax handling (`fax_service`)

#### Inputs

##### Product flows

###### Fax processing electricity (`fax_electricity`)

Only actual Internet-fax route: account image conversion, store/forward queues, validation, real-time fax relay/gateway processing and all retries/failures. A direct real-time route need not contain a mail queue; do not duplicate processing already in control/media meters or a supplier module.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fax_electricity)
  - Upper: max(H_fax_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for fax_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fax-server manufacture share (`fax_server`)

Include actual owned fax-processing server stock using its physical host and observation/calendar-life allocation. A logical fax channel, document, page or cloud instance is not another whole physical server.

- Selected flow: Internet facsimile server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Temporary fax-message storage (`fax_storage`)

Only actual message/image storage outside another complete hosted module. Use stored bytes and actual retention duration with logical/physical-copy basis matched to the supplier; pages are not bytes and failed/retried messages still consume storage.

- Selected flow: Temporary facsimile message-storage service
- Flow property / unit: Storage capacity-time / GB*h
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

### Process: Real-time voice and conferencing (`realtime_media`)

#### Inputs

##### Product flows

###### Real-time media processing electricity (`media_electricity`)

For actual voice/audio/video routes, measure encode/decode, relay, selective forwarding, mixing, transcoding and encryption work at its actual location. Peer-to-peer media can omit a central media processor but retains endpoint/network/control resources; no topology label supplies a power factor.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_media_electricity)
  - Upper: max(H_media_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for media_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Media-server manufacture share (`media_server`)

Only the physical media server actually used; retain CPU/GPU/model and co-host allocation. An RTP stream, SSRC, participant membership or mixer process is not a separate physical machine. Use the same observed calendar interval and supplier stage scope as its retirement.

- Selected flow: Real-time communications media server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional communications-recording storage (`recording_storage`)

Only recording/retention actually included in the declared communication service. Retain compression, copies and duration; do not automatically include indefinite content archives, create another conference participant from a recording stream, or add storage already in a complete hosted module.

- Selected flow: Communications recording-storage service
- Flow property / unit: Storage capacity-time / GB*h
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

### Process: Transport and telephone interworking (`network_gateway`)

#### Inputs

##### Product flows

###### Owned network/gateway electricity (`network_electricity`)

Include actual separately metered connectivity/relay and protocol-interworking equipment; exclude NIC/gateway work already inside host-server or supplier meters. Failed joins, ringing and fax attempts remain resource loads even without a successful usage unit.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_electricity)
  - Upper: max(H_network_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for network_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Network-router manufacture share (`network_router`)

Only actual separately owned routing hardware not already covered by complete provider/host network data; map physical asset IDs and capacity shares rather than count one router per session.

- Selected flow: Communications network router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Internet/telephone gateway manufacture share (`protocol_gateway`)

Conditional on an actual owned fax/voice telephone-network interworking appliance. Record fixed/mobile interface and codec/fax role; a function already inside a complete fax/media server or carrier module is not an extra appliance.

- Selected flow: Internet-to-telephone-network gateway appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Provider Internet transport (`provider_transport`)

Use actual provider-network capacity/time and handoffs with a matched supplier lifecycle module; instantiate unlike geographies/capacities separately. An hour or byte charge cannot imply energy, and a complete transport module substitutes its covered router/asset/power stages.

- Selected flow: Provider-side Internet data-transport service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_provider_transport)
  - Upper: max(H_provider_transport)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for provider_transport
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional subscriber Internet access (`subscriber_access`)

Include only when an endpoint-inclusive service/study requires the actual subscriber access leg outside provider transport. Declare location, technology/capacity, ownership and upstream stages; do not count a last-mile/backbone stage twice through overlapping supplier packages.

- Selected flow: Subscriber Internet-access service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Conditional fixed-network telephone leg (`fixed_call_leg`)

Only actual fax/voice origination or termination through a fixed-network gateway. Retain leg/direction and actual connected duration without billing rounding; supplier minutes are resource inputs, not additional successful fax pages or complete-call minutes. Include or separately identify reserved/idle trunk coverage.

- Selected flow: Fixed-network telephone call service
- Flow property / unit: Time / min
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Conditional mobile-network telephone leg (`mobile_call_leg`)

Only actual mobile carrier interworking for an Internet communication. Record the leg/interface and actual supplier unit; the final Internet service does not convert all mobile access/terminal activity into its own output. Preserve failed/idle coverage without duplicate supplier stages.

- Selected flow: Mobile-network telephone call service
- Flow property / unit: Time / min
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Conditional telephone-trunk availability (`trunk_availability`)

Only a separately supplied reserved/idle gateway-trunk stage absent from call-service modules. Retain line/capacity and real ready interval; zero connected minutes do not erase it. A complete whole-trunk supplier package substitutes covered availability and call-stage inputs.

- Selected flow: Telephone-gateway trunk-availability service
- Flow property / unit: Time / h
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_trunk_availability)
  - Upper: max(H_trunk_availability)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for trunk_availability
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Network-router retirement share (`router_waste`)

If not covered upstream, use actual router kg per item, observation-period/calendar-life factor and recovery/treatment scenario. No virtual network/session count creates another retired router.

- Selected flow: Waste communications network router
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_router_waste)
  - Upper: max(H_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Telephone-gateway retirement share (`gateway_waste`)

Only a separately modelled actual appliance outside complete supplier end-of-life coverage; use measured/certified item mass and the same calendar-life/share basis.

- Selected flow: Waste Internet-to-telephone-network gateway appliance
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gateway_waste)
  - Upper: max(H_gateway_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gateway_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional user-endpoint module (`user_endpoints`)

#### Inputs

##### Product flows

###### Conditional endpoint electricity (`endpoint_electricity`)

In an endpoint-inclusive profile/study measure actual device/media-state energy including evidenced charging losses. One participation instance is not one device; concurrent functions and other uses share measured resources once. Measure at AC wall or PoE PSE input with evidenced PD/cable/converter boundary; losses and delivered endpoint energy count once. A network/site meter already including PoE replaces covered endpoint supply rather than being added again. Actual standalone IP desk phones, separate ATAs and analogue phones use their own asset cards; integrated or complete packages substitute covered components.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_electricity)
  - Upper: max(H_endpoint_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop manufacture share (`laptop`)

Only the actual laptop route inside the declared endpoint module; retain unique physical stock, model/life and all relevant use allocation. Do not multiply manufacture by RTP streams or infer it from participants.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Smartphone manufacture share (`smartphone`)

Only an actual smartphone Internet-communication endpoint. Its access, charging and other applications require explicit scope/shares; Internet telephony/conference activity is not automatically the entire mobile-phone lifecycle.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### IP desk-telephone manufacture share (`ip_desk_phone`)

Conditional on an actual endpoint-inclusive IP desk-telephone route. Use unique physical model/components, observation-held slices, evidenced calendar life and all-use shares. Integrated ATA/handset/electronics and complete supplier modules are not added again. The network interworking gateway is another role, not this endpoint. AC/PoE supply losses follow the once-only endpoint-energy boundary.

- Selected flow: IP desk telephone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ip_desk_phone)
  - Upper: max(H_ip_desk_phone)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ip_desk_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Analogue telephone-adapter manufacture share (`analogue_adapter`)

Conditional on an actual separate ATA connecting analogue endpoints to the Internet service. Retain actual model/ports/components, observed held slices, calendar life and all-use shares; ports/registrations do not multiply physical devices. Router/telephone-integrated ATA or a complete endpoint/supplier package replaces covered separate ATA manufacture. Actual AC/USB/PoE source and losses count once.

- Selected flow: Analogue telephone adapter (ATA)
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analogue_adapter)
  - Upper: max(H_analogue_adapter)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for analogue_adapter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Analogue telephone manufacture share (`analogue_telephone`)

Conditional on an actual separate analogue telephone behind the ATA. Retain model/handset/base/component and supply boundary, observed held slices, evidenced calendar life and all-use allocation. Do not assume one phone per participant or zero electricity: power supplied via ATA/line or another adapter counts once. Integrated telephone/ATA packages replace covered separate components.

- Selected flow: Analogue telephone appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analogue_telephone)
  - Upper: max(H_analogue_telephone)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for analogue_telephone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fax-terminal manufacture share (`fax_terminal`)

Only actual Internet-aware or interworked recipient/sender fax equipment in scope. Record whether scanner/printer functions are integrated; a paper-free mailbox route does not require a fictitious fax machine, scanner or printer.

- Selected flow: Facsimile terminal appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Room-conferencing terminal share (`conference_terminal`)

Only the actual complete room endpoint, with included display/camera/audio components specified. One physical room device may represent many humans; do not derive persons from its count or add included peripherals again.

- Selected flow: Room video-conferencing endpoint appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional fax printing paper (`print_paper`)

Only actual printing inside the chosen fax endpoint/study. Collect physical sheet area/size, grammage basis and moisture/composition, or measured kg per sheet. For each paper class m_paper=sum(sheets_i*area_i_m2*grammage_i_g_m2/1000), or sum(sheets_i*measured_kg_per_sheet_i), never both. Physical sheet area is counted once even for duplex; actual failed/wasted prints consume sheets. Reconcile opening+receipts-closing-unused returns/exports to consumed sheets/mass in W. Successful recipient-pages and image sides are not sheets; thermal/other paper needs its own card.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `itu-l1410-2024`

###### Conditional black toner (`black_toner`)

Only the actual black laser-print route; use cartridge/toner mass balance and printing records, not a default toner-per-fax-page factor. Other inks/colours require separate chemical/product-specific cards; an integrated printer is not an extra whole fax terminal.

- Selected flow: Black laser-printer toner
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Laptop retirement share (`laptop_waste`)

When absent from supplier lifecycle data, use actual kg per unit, the same held-observation fraction/life and documented recovery/treatment.

- Selected flow: Waste laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_waste)
  - Upper: max(H_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Smartphone retirement share (`smartphone_waste`)

Only retirement not covered upstream, with measured/certified item mass and matching device-use/service share; a reconnect does not retire another phone.

- Selected flow: Waste smartphone
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_smartphone_waste)
  - Upper: max(H_smartphone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for smartphone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### IP desk-telephone retirement share (`ip_desk_phone_waste`)

Only for the actual separate device when its complete supplier package excludes retirement. Use measured/certified kg per matching complete unit, the same observed held/calendar-life/all-use share and evidenced recovery/treatment. Do not duplicate integrated components or network interworking gateways; no default mass or lifetime.

- Selected flow: Waste IP desk telephone
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ip_desk_phone_waste)
  - Upper: max(H_ip_desk_phone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ip_desk_phone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Analogue telephone-adapter retirement share (`analogue_adapter_waste`)

Only for the actual separate device when its complete supplier package excludes retirement. Use measured/certified kg per matching complete unit, the same observed held/calendar-life/all-use share and evidenced recovery/treatment. Do not duplicate integrated components or network interworking gateways; no default mass or lifetime.

- Selected flow: Waste analogue telephone adapter (ATA)
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analogue_adapter_waste)
  - Upper: max(H_analogue_adapter_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for analogue_adapter_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Analogue telephone retirement share (`analogue_telephone_waste`)

Only for the actual separate device when its complete supplier package excludes retirement. Use measured/certified kg per matching complete unit, the same observed held/calendar-life/all-use share and evidenced recovery/treatment. Do not duplicate integrated components or network interworking gateways; no default mass or lifetime.

- Selected flow: Waste analogue telephone appliance
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analogue_telephone_waste)
  - Upper: max(H_analogue_telephone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for analogue_telephone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fax-terminal retirement share (`fax_terminal_waste`)

Use physical terminal stock/life and measured kg per unit if not covered in a complete device package; do not count its integrated scanner/printer separately again.

- Selected flow: Waste facsimile terminal appliance
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fax_terminal_waste)
  - Upper: max(H_fax_terminal_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fax_terminal_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Room-terminal retirement share (`conference_terminal_waste`)

Only separately required end-of-life for the actual complete room endpoint; use measured mass, same observed calendar-life share and recovery scenario, without multiplying by occupants.

- Selected flow: Waste room video-conferencing endpoint appliance
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_conference_terminal_waste)
  - Upper: max(H_conference_terminal_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for conference_terminal_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional printed-fax paper end-of-life (`printed_paper_waste`)

Choose and label one mutually exclusive attribution basis for this paper stream: actual disposal occurring in W (with measured mass/composition and originating cohort, including old retained documents), or modeled eventual end-of-life of the paper-consumption cohort represented by this annual study. For the latter, track consumed cohort, retained stock, evidenced future fate/time and toner/composition bridge; it is a future scenario, not observed annual disposal. Do not add both for the same cohort/stage or assume all new paper is immediately discarded. A complete paper-LCI end-of-life package replaces covered stages.

- Selected flow: Waste printed office paper
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual profile; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_paper_waste)
  - Upper: max(H_printed_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cooling and backup utilities (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Include actual fuel use for tests, outages and standby support from mass stock balance, with measured density/temperature for litre conversion. Do not add internally generated electricity as another purchased input.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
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

###### External R134a product receipt (`r134a_receipt`)

Only actual R134a systems: P_in is external product received into represented equipment plus associated fresh/recovered on-site storage, with virgin/regenerated/returned routes separated. Internal recovery/recharge cancels and is not new production; charge inside acquired equipment is I_asset, not a second standalone receipt.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`

###### Cooling make-up water (`cooling_water`)

Only actual water-cooled/evaporative systems: retain native make-up m3 and its source/conditions. Reconcile every water-bearing inlet, blowdown, vapour, liquid drift, other transfer and storage on a common water-component mass basis using that stream's evidenced temperature/composition-specific density and water mass fraction. Other sources need their own atomic identity; do not add raw volumes at unlike conditions.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead-acid backup-battery share (`backup_battery`)

Only the actual lead-acid route; retain model/capacity, stock, replacement history and calendar useful life including idle/protection. Other chemistries require separate cards and supplier LCIs.

- Selected flow: Lead-acid stationary battery
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Usable R134a product returned outside (`r134a_return`)

P_out records usable product actually exported/returned, distinct from recovered waste and air loss. It closes the balance and creates no automatic avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_return)
  - Upper: max(H_r134a_return)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_return
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Lead-acid battery retirement share (`spent_battery`)

When not covered by upstream lifecycle data, use the same calendar stock/life share, measured battery mass and actual qualified treatment/recycling route. Do not double count a complete battery-package end-of-life stage.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_battery)
  - Upper: max(H_spent_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown sent to treatment (`cooling_blowdown`)

Meter actual blowdown in its native m3 with its own temperature, composition, density and water mass fraction; send to documented treatment. Use its water-component mass only for the balance, without converting the native exchange twice. Direct water discharge requires separately matched receiving-compartment/pollutant cards; collected liquid drift sent to treatment is not an air emission.

- Selected flow: Cooling-water blowdown
- Flow property / unit: Volume / m3
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a sent outside (`recovered_r134a`)

W_out is recovered waste leaving the equipment/storage boundary for external regeneration or treatment, with weights and destinations. It is neither internal recovery nor a direct air emission; avoid treatment overlap with complete supplier packages.

- Selected flow: Recovered 1,1,1,2-Tetrafluoroethane refrigerant waste
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r134a)
  - Upper: max(H_recovered_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Diesel fossil CO2 to air (`diesel_co2`)

Integrate calibrated load-state-specific CO2 kg/h over matched actual generator operating hours including tests/startups, with fossil provenance. Missing test/load coverage is not a zero factor; other actual combustion species need separate supported cards.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a loss to air (`r134a_air`)

Close the complete represented-equipment plus associated on-site storage mass balance under calc_utilities; account external product/waste/charged-equipment movements once. Purchases and internal recovery do not by themselves equal air losses.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling-water evaporation to air (`water_evaporation`)

Record water-vapour component kg, not humid-air or mixed-exhaust total mass. A balance-derived value is permitted only when all other water-mass terms including liquid drift, transfers and storage are supported; otherwise the vapour amount remains unresolved. Inventory kg is not converted again. Do not turn an unexplained volume residual or all make-up into evaporation.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_evaporation)
  - Upper: max(H_water_evaporation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_evaporation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid cooling-water drift to air (`water_liquid_drift`)

Conditional on actual liquid droplets leaving the cooling system into air: the elementary amount is water-component kg W_drift, obtained from measured droplet solution mass times its evidenced water mass fraction or a once-only volume/density bridge. Vapour is a separate exchange; salts/other carried species require their own cards. Captured drift returned internally is not an air output; a different actual receiving compartment needs a separately matched elementary flow.

- Selected flow: Water, liquid aerosol, to air
- Flow property / unit: Mass / kg
- Amount rule: Final attributable exchange amount per declared annual service; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_liquid_drift)
  - Upper: max(H_water_liquid_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_liquid_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Annual functional-profile delivery (`service_delivery`)

#### Outputs

##### Product flows

###### Annual profile-specific service (`annual_profile_service`)

The primary output is one declared annual functional profile and configuration. Fax pages, voice sessions and audio/video participation units remain profile-specific derived use metrics; no profile or metric is silently pooled with another.

- Selected flow: Annual profile-specific Internet telecommunications service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_service`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_profiles | Functional profiles and mixed hosts | Split directly metered profile resources first; otherwise allocate each actual shared physical pool by supported reservation/processing/use relationships. Fax pages and call/conference minutes are not additive workload drivers. Co-hosted server and client-device role shares sum to one across all relevant profiles/functions, including non-communications use. | `itu-l1410-2024` |
| al_baseline | Idle availability and variable load | Retain provisioned idle/failed/redundant capacity, signalling, queues and backup. Allocate baseline by demonstrated comparable hardware/resource reservations or commissioned service-entitlement commitments; variable work uses actual CPU/GPU/media/network/storage activity under measured load relationships. Seat/channel/license counts or cloud bills are not power without a validated bridge. Zero effective use does not erase availability burden. | `itu-l1410-2024` |
| al_media_work | Media topology | Attribute actual decode/encode/mix/transcode, selected forwarding copies, encryption and relay/storage work where it occurs. Multiple transport legs/SSRCs may perform real work but never create extra logical calls or participants; a P2P path has endpoint/network load even without central media work. No universal mixer/SFU factor is assumed. | `itu-l1410-2024`; `ietf-rfc7667-2015` |
| al_endpoints | Shared user devices | Use measured active service-use time and other relevant uses for end-user goods where appropriate under ITU guidance; overlapping uses need a supported partition rather than two full shares. Annual held/idle lifecycle is not removed by short use. Dedicated reserved endpoints may need another demonstrated availability driver; zero/unknown denominator requires review. Never infer persons from room devices or participants from raw endpoints/streams. | `itu-l1410-2024` |
| al_lifecycle | Non-use stages and paper fate | Use matching asset observation-held/calendar-life shares for included hardware stages and preserve supplier recycling conventions, assessing ITU7.3.3.6 before claiming alignment. Consumable paper/toner use is actual annual consumption, not hardware amortization. Returned products/recovered waste or avoided printing/travel do not automatically earn extra credits; complete supplier stages replace separately modelled copies. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | service_delivery | Annual profile and quality | Provision/acceptance and service specification | unique service-instance key j and aliases; customer/cohort/capacity package; profile/configuration/quality; UTC W=[t0,t1)/H_ref; commissioned accepted entitlement intervals C_j including outage/repair; separately delivered-ready intervals and quality; completion/usage timestamps and carry-in/out job links; success endpoint; exact U unit; provider/endpoint/print/record boundary; actual protocols | Validate actual commissioned capability and declared quality/boundary, not payment alone; keep profile/cohort/configuration changes separate and retain failed/no-use resources | h; Item(s); profile-specific units | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_fax | fax_service | Confirmed recipient-pages | Job/recipient/page and receipt logs | canonical job/request ID; recipient; page ordinal; document page count/format/size/resolution/colour; route/version; attempts/duplicates; queued/SMTP/processing/fax-protocol/print statuses and timestamps; actual receipt endpoint and proof; partial/all-or-nothing rule; print mapping | Reconcile receiver/gateway completion to the claimed endpoint; deduplicate same job-recipient-page success; unsupported final receipt makes successful-page U unknown rather than queued pages. Preserve every failed/retry resource | recipient-page; document; actual seconds/bytes | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_voice | realtime_media | Complete voice-call timing | Logical call/session and leg graph | logical communication ID; request/fork/reconnect graph; all required end-to-end parties/path/quality map; endpoint and SIP/carrier/media leg IDs; connected/hold/mute/failed/unknown intervals; direction; codec/quality; actual profile transitions; W and raw ringing/retry work | First verify all required end-to-end parties/paths and quality, intersect the qualified whole-call timeline with W, then union its duplicate representations, not arbitrary connected child legs; child legs/streams are resource records, not more complete calls. Segment real conference escalation without duplicating the same functional interval | s; call-session-min | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_conference | realtime_media | Logical conference participation | Session/membership/endpoint state graph | logical communication-session ID; participation-instance key; verified membership-to-endpoint/reconnect map; joined/left/eligible media states; lobby/mute/camera-off rules; actual N(t); distinct session duration; endpoint/SSRC/media-source/layer map; codec/resolution/frame rate/layout/topology; human occupancy only if directly observed | Intersect session and membership intervals with W, then union overlapping eligible intervals for the same verified membership; retain distinct memberships, streams, endpoints and people separately. Missing membership mapping blocks participation U; raw endpoint/SSRC count is not a fallback | s; participation-instance-min; session-min | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_capacity | service_control; fax_service; realtime_media; network_gateway | Shared resource commitments and work | Physical host/resource and workload records | unique device/pool; all profile/function reservations; actual CPU/GPU/codec/relay/mix/storage/network work; idle/variable state; host-role overlap; comparable driver units; measured load relation; all other users/functions | Partition measured physical pools once; do not combine page/minute/participant dimensions as one driver or infer power from labels, bills or licenses. Keep actual fan-out processing without multiplying functional use | resource-specific units; h; bytes | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_energy | service_control; fax_service; realtime_media; network_gateway | Measured electricity and overhead | Meters and media-state/load tests | meter/host hierarchy; wall kWh; profile/site; measured baseline/variable power; codec/state/topology; cooling/PUE boundary; idle/failure/backup; temporal coverage; supplier overlap | Reconcile total and nonoverlapping submeters across actual load/media states, with calibrated coverage. Do not add PUE/cooling again to a facility-total meter or use a codec-name power factor | kWh; h | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_assets | service_control; fax_service; realtime_media; network_gateway; user_endpoints; site_utilities | Observed hardware lifecycle | Asset/model, use and supplier-stage records | unique physical stock/model/components; observation UTC bounds/H_ref; asset service-held start/end and disjoint stock slices; calendar life/year bridge; kg per complete device; recovered fraction/treatment; host/profile/function/endpoint-use shares including other uses; complete supplier stages | Count each physical asset once across co-hosted roles and all endpoint memberships; use observation/held-time intersection rather than total age or powered hours. Measure item-mass conversions and retain actual treatment/in-situ scenarios | Item(s); kg; h; year | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_supplier | service_control; fax_service; realtime_media; network_gateway | Purchased processing/storage/network/carrier | Qualified supplier activity and stage matrix | supplier SKU/function; actual unit and supported conversion; capacity/topology/codec; logical/physical stored bytes and retention; network/telephone handoffs and leg direction; actual connected seconds versus billed; reserved trunk coverage; geography/quality; asset/use/retirement scope; owner-stage overlaps | Bind each matched complete/partial supplier module and separate unlike classes. Service h/GBh/call-min are not unqualified money, energy or final user success; retain zero-use supplier availability and substitute covered owned stages | h; GB*h; min; supplier reference unit | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_endpoints | user_endpoints | Actual endpoint energy/printing/fate | Device-use, wall-meter and print/stock/fate records | physical device/model/component boundary and verified membership map; wall/PoE PSE/PD/charging meter hierarchy and losses; all active/concurrent/offline uses; print endpoint; physical sheets/area_m2/size/duplex/failed prints; grammage_g_m2 with moisture/composition basis or measured kg/sheet; opening/receipt/closing/unused return stocks; toner balance; paper EOL basis actual disposal in W with source cohort OR future consumed-cohort scenario/time/retention/fate; supplier overlap | Measure actual device and print activity with all-use shares. Use sheet-area-grammage or measured mass bridge once, reconcile stock and failed/duplex printing. Keep actual observation-year disposal distinct from future consumption-cohort EOL, mutually exclusive for the same cohort/stage. Match PoE supply/charging loss boundaries once; no device/person/page-to-sheet default. | kWh; s; sheets; kg; profile units | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |
| cp_utilities | site_utilities | Complete fluid and emission balances | Stocks/meters/recovery and measurement records | diesel stocks/density, calibrated CO2 kg/h and observed h; R134a installed/fresh/recovered B0/B1, source-specific P_in, usable P_out, waste W_out, equipment charge I_asset/O_asset and internal recovery; each water stream phase/native V_i or m_i, temperature/composition density rho_i and water fraction f_water,i; vapour/drift water kg, storage/transfers and carried solutes | Reconcile actual equipment-plus-storage and common water-component mass boundaries using evidenced conditions, signed recovery/treatment and calibrated coverage. Missing streams/factors stay missing, not zero | kg; kg/h; h; m3; kg/m3; kg/kg | Event/state records; monthly reconciliation | Same explicit observation W; clip event/quantity integration; sampling/extrapolation explicit | All represented profile users, hosts, endpoints and suppliers | per declared reference flow | Retain raw annual resources and success/identity/quality evidence, all positive denominators, observed slices, unit bridges and supplier scopes before normalization |

### Calculation Rules

Keep each profile p and its customer/cohort/capacity/quality class separate. A profile transition is segmented, not counted as multiple complete functions with full duplicate resources. Q_p represents commissioned accepted annual entitlement including outage, not delivered-ready uptime or usage U_p; failures, attempts, muted/idle availability and repairs remain in the appropriate annual resource numerator. Unknown or zero U_p leaves its derived intensity unavailable without removing annual resources.

All quantities and weights are finite. H_ref, Q_p, lifetimes, actual unit-conversion support and each used allocation/use denominator must be positive finite; water/recovery fractions are finite in[0,1]. A zero unknown participation, active-use or page-success denominator is not filled with a default. Retain observed uncertainty and unresolved identity/quality instead of claiming a complete usage result.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | annual_profile_service | W=[t0,t1) is the declared UTC observation year, H_ref=duration(W) hours. For each unique homogeneous profile/customer-or-cohort/capacity/quality service-instance j, C_j contains commissioned accepted entitlement intervals. Q_p=sum_j duration(W intersect union C_j)/H_ref. C_j retains outage/repair/idle while commissioned entitlement continues; it is not delivered-ready uptime, which is separately measured with quality failures. Merge aliases within j but keep genuinely independent j even when dates overlap. Primary output=1 Item(s), not Q_p. Raw observed annual operation/resource rows, use intervals and storage integrations use this same W. Attributed non-use stages and an explicitly selected consumed-paper future-EOL scenario retain their actual/modelled timing: annual attribution does not claim that future treatment occurred in W; failed/partial work and unknown-state resource burdens remain, without invented effective use. | cp_service; W; unique service-instance j; H_ref; commissioned entitlement intervals C_j; outage/quality records | Q_p | `itu-l1410-2024` |
| calc_fax_usage | profile_fax | U_fax=sum distinct confirmed (canonical request/job, recipient, page ordinal) completions at the declared eligible recipient-processing/storage/print level. Apply the actual page/document success rule before counting; whole-document failure does not yield completed pages unless a supported independent page-level success rule applies. Attempts/retries and intermediate SMTP acceptance do not create another success. Different separately requested deliveries/recipients remain distinct; no fixed document-to-page or page-to-sheet conversion. Count only confirmed completions whose declared endpoint completion timestamp lies in W; deduplicate carry-in jobs too. Annual resource X(W)/U_fax(completed in W) is a same-year operational ratio, not a job-cohort footprint: carry-in/carry-out processing and storage prevent that interpretation. A cross-year job-cohort footprint needs separately linked all-period resources and complete cohort outcomes, and must not be mixed with this annual denominator. | cp_fax; page specification; verified receipt scope; W; endpoint completion timestamp; carry-in/out job links | Confirmed recipient-pages | `ietf-rfc2305-1998`; `ietf-rfc3362-2002` |
| calc_voice_usage | profile_voice | For logical complete call c, first construct E_c from simultaneous presence of all required end-to-end parties and operative paths and evidenced delivered quality/eligible hold/mute states. A separately connected child leg is not E_c. Intersect E_c with W and its disjoint voice-profile interval, then union duplicate representations of that already qualified whole-call timeline. U_voice=sum_c duration(W intersect union E_c)/60 with duration in seconds. Never union arbitrary endpoint/SIP/PSTN/RTP connected legs to manufacture a complete call. Partial-leg, ringing, failed and unsupported/unknown-quality intervals retain resources; unknown eligibility stays unresolved. Do not sum both ends or concurrent duplicate logs; conference transitions are disjoint. | cp_voice; W; required parties/path and quality map; logical call graph; whole-call eligibility E_c | Connected call-session-min | `ietf-rfc7667-2015`; `itu-l1410-2024` |
| calc_conference_usage | profile_audio; profile_video | For eligible session interval I_s and verified logical membership k, A_s,k=W intersect I_s intersect union eligible connected membership intervals. U_p=sum_s,k duration(A_s,k)/60=sum_s integral over (W intersect I_s) N_s(t)dt/60, time in seconds. Separately S_p=sum_s duration(W intersect I_s)/60 is session-minutes, not U_p. Only verified mappings deduplicate endpoint/reconnect representations; preserve distinct real memberships. Unknown state/quality eligibility remains unresolved; its resources stay. No constant participant count, human occupancy or SSRC-to-member conversion is assumed; audio and video stay separate. | cp_conference; W; verified membership graph; eligibility windows I_s | Participation-instance-min U_p; separate session-min S_p | `ietf-rfc7667-2015` |
| calc_attribution | All non-reference exchanges | Form raw annual resource X_b for disjoint physical pool/state/slice b. Dedicated profile uses share1; shared pools use demonstrated w_b,p across all functions/users. X_p=sum(X_b*w_b,p); A_x,p=X_p/Q_p for atomic row x. Attribute and normalize once. The energy/asset/endpoint/utility formulas are expansions of this same A_x,p, not extra rounds; the fixed annual output is excluded. | cp_capacity; X_b; w_b,p; Q_p | A_x,p per declared reference flow | `itu-l1410-2024` |
| calc_energy | control_electricity; fax_electricity; media_electricity; network_electricity; endpoint_electricity | Measured kWh*3.6=MJ. X_p=direct energy+sum(B_b*r_b,p/sum r_b,all+V_b*d_b,p/sum d_b,all), with evidenced comparable reservation r for baseline and actual work d for measured load-dependent increments; reconcile B+V to meters across all users. Missing/zero driver totals require another justified baseline partition or review, never deletion of positive measured load. Use endpoint wall/charging bridge from cp_endpoints and no duplicate PUE. Divide by Q_p once. | cp_energy; cp_endpoints; cp_capacity; r_b,p; d_b,p; Q_p | MJ per declared reference flow | `itu-l1410-2024` |
| calc_assets | Hardware manufacture and separate hardware retirement; not paper/toner consumption | Split every unique physical server/router/gateway/endpoint/battery into disjoint stock-change slices s. T_g,s is only overlap of observation year, asset in-service/held-for-this-service interval and slice s, divided by H_ref; never total historical age. Idle/off/outage/protection time inside that intersection remains; slices per physical asset sum to at most one observation year. L_g uses the same evidenced reference-calendar-year convention (lifetime hours/H_ref through dates or a declared year bridge, not assumed8760). Raw annual-equivalent manufacture=sum_s(N_g,s*T_g,s/L_g). Separate hardware-retirement kg uses the same factor times measured/certified kg_per_item_g and evidenced recovered fraction f_rec,g in[0,1]; retained/nonrecovered scenarios are separately assessed without recovered-waste credit. Co-hosted physical stock is shared once across all role/profile/function weights, with endpoint use allocation supported by cp_endpoints. Apply its final slice share and Q_p once; complete supplier stages substitute separate manufacture/retirement. Paper/toner consumption and printed-paper fate are outside this asset formula. | cp_assets; cp_endpoints; observation/held bounds; disjoint slices; N_g,s; T_g,s; H_ref; L_g; kg_per_item_g; f_rec,g; role/profile weights; Q_p | Row-unit amount per declared reference flow | `itu-l1410-2024` |
| calc_storage | fax_storage; recording_storage | Raw storage activity=integral over W of stored_bytes_p(t)/10^9 dt_hours, on the supplier-verified logical/physical-copy basis. Include actual carry-in objects stored during W and carry-out retention only through t1; future storage is outside this annual total. Failed work and copies count once; GiB/month requires a documented byte/calendar bridge, not fixed month/replication. Apply matched profile share and Q_p once; complete hosted modules substitute covered storage. | cp_supplier; W; retention and stored-byte timeline; Q_p | GB*h per declared reference flow | `itu-l1410-2024`; `ietf-rfc2305-1998` |
| calc_endpoints | endpoint_electricity; print_paper; black_toner; printed_paper_waste | Physical-device energy and active/all-use shares are measured, with concurrent memberships not extra devices. Use AC wall/PSE supply including measured PoE/charging/adapter losses once; if already inside a network/site meter or complete package, substitute/disaggregate rather than add endpoint energy again. For paper class i consumed in W use sheets_i*area_i_m2*grammage_i_g_m2/1000 or sheets_i*measured_kg_per_sheet_i (mutually exclusive), with positive finite area/mass bridge and actual moisture/composition basis. A duplex sheet has one physical area; failed prints consume actual sheets. Reconcile opening+receipts-closing-unused returns/exports. Toner follows stock/charge balance. Paper EOL is either measured W-disposal with source cohort, or explicit future fate of represented consumed-paper cohort, not both for the same cohort/stage; future treatment is not claimed to occur in W. Consumables/fate are outside asset/L amortization. Apply profile share and Q_p once. | cp_endpoints; W; cp_capacity; measured physical sheets; area_m2; grammage_g_m2 or kg/sheet; stocks; toner; EOL basis/cohort/fate; Q_p | MJ or kg per declared reference flow, per row | `itu-l1410-2024` |
| calc_utilities | backup_diesel; r134a_receipt; r134a_return; recovered_r134a; r134a_air; diesel_co2; cooling_water; cooling_blowdown; water_evaporation; water_liquid_drift | Diesel use follows mass stock balance; fossil CO2 annual kg=sum(calibrated load-specific kg/h*matched h), including tests/startups. R134a boundary is represented network equipment plus associated on-site fresh/recovered storage: E=B0+P_in+I_asset-B1-P_out-W_out-O_asset. B0/B1 sum installed/storage stocks; P_in is external product by virgin/regenerated/returned route; P_out usable product exported; W_out recovered waste exported; I_asset/O_asset charge crossing inside equipment. Internal recovery/recharge cancels and is not new production; charge covered in acquired equipment is not another standalone receipt. Each outgoing kg has one class; drained charge is not also O_asset. Negative residuals require investigation. For water use one common water-component kg balance: W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage. For each liquid volume stream i separately, W_i=V_i*rho_i*f_water,i with its own evidenced temperature/composition density rho_i>0 finite and water mass fraction f_water,i finite in[0,1]. For a native liquid mass use W_i=m_i*f_water,i; native water-component vapour/drift kg is already W_i. Evaluate opening/closing storage water masses under their own conditions before taking delta_W_storage. Never add unlike raw m3 then apply one density to the residual, or allocate all unmeasured loss to vapour. Keep input/blowdown native m3 and elemental water kg in their respective exchanges; each applicable m3-to-kg bridge is used once for balance or supported output calculation, never repeated on an already converted quantity. Include other actual carried solutes as separate species. Attribute each raw annual row and divide by Q_p once. | cp_utilities; B0; B1; P_in; P_out; W_out; I_asset; O_asset; stream_i native V_i/m_i; temperature/composition; rho_i; f_water,i; water stocks; Q_p | kg or m3 per declared reference flow, per row | `itu-l1410-2024` |
| calc_usage_intensity | Optional within-profile intensity | For matched annual attributed resource X_p and verified same-period effective U_p>0, J_x,p=X_p/U_p; equivalently J_x,p=A_x,p/(U_p/Q_p). Do not divide an already annual-service-normalized A_x,p by whole-period U_p without the Q_p correction. Unit is row-unit/recipient-page for fax, /call-session-min for voice, or /participation-instance-min for the specific audio/video profile. U_p=0/unknown leaves J unavailable while annual A remains. No cross-profile conversion or combined sum is allowed. | X_p; A_x,p; U_p; Q_p; cp_fax; cp_voice; cp_conference | Profile-tagged use intensity; annual result retained | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_profile | Applicability and equivalence | Use an explicit normative profile, not a generic mixed telecom/hosting label. Match customer/cohort, capacity, success endpoint, media/page quality and boundary before comparison; additional functions need their own source-backed normative unit definition. | cp_service; System Boundary profile rules |
| dq_success_identity | Effective usage | Retain recipient completion proofs and logical call/membership graph. SMTP acceptance, billed minutes, RTP/SSRC counts or raw device counts do not establish successful fax pages, whole calls, human persons or logical participation. Missing proof stays unresolved. | cp_fax; cp_voice; cp_conference |
| dq_resources | Year/scope and physical completeness | Match raw resources, Q_p and U_p to the same observation/profile; disclose idle/failures, sampling and uncertainty. Verify actual asset lifecycle, endpoint/all-use shares, supplier unit/stage scope, printing/fate, storage retention and fluid balances; missing stage/UUID is not zero. | cp_assets; cp_endpoints; cp_supplier; cp_utilities |
| dq_no_defaults | First-dataset production | Collect actual page formats/receipts, media/identity/topology work, meter/asset data and component masses; no universal pages/minute, devices/person, streams/participant, per-minute watts, life, PUE, toner, density or emission factor is supplied. | Declared collection protocols |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_profile | Reference and profile | Require one normative function/configuration and all qualifiers, actual commissioned entitlement including outage, explicit W and positive finite H_ref/Q_p and exactly1 Item(s) output. Keep fax/voice/audio/video and any admitted additional function separate; content/hosting labels alone do not qualify. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_usage | Fax/call/participation identities | Verify the recipient receipt level, distinct successful job-recipient-pages, complete logical call timeline and mapped logical participation-instance intervals. Reject automatic SMTP/page, leg/call, SSRC/member, endpoint/person or sheet/page equivalence; failures remain numerator resources. Require U_p>0 only for its own derived use intensity. | `ietf-rfc2305-1998`; `ietf-rfc3362-2002`; `ietf-rfc7667-2015` |
| vr_physical_allocation | Shared resources and units | All physical-pool/profile/role fractions are finite in[0,1] and sum to one across all relevant users/functions. Reconcile baseline+variable to meters, preserve idle/failed/zero-use loads and separate unlike driver units; cloud bills or topology labels are not power factors. Normalize once and use matched U_p/Q_p for derived results. | `itu-l1410-2024` |
| vr_lifecycle_balances | Asset/supplier/fluid stages | Verify observation-held intersection and disjoint stock slices rather than age; positive finite life/conversion/density and finite water/recovery fractions in[0,1]. Check complete-supplier versus owned stages, endpoint/printing scope, per-stream common water mass/native units and complete refrigerant inventory/exports for omissions and double counting. | `itu-l1410-2024` |
| vr_claims | Readiness and interpretation | Unverified reference/supplier identities and success/participation evidence remain explicit. Provider-only results cannot claim full user/printed delivery; instance-minutes are not person-minutes. Structural checks do not establish scientific approval, protocol conformance or a complete production-ready LCI. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Annual profile/configuration-specific Internet telecommunications inventory; optional exact-profile effective-use intensity |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched Internet fax/voice/audio/video function or an explicitly admitted additional normative profile, with stated provider/endpoints/success boundary |
| excluded_use | Internet access itself; automatic content/hosting classification; mixed-profile universal per-minute factors; persons inferred from instances/devices; marginal/avoided impacts |
| required_metadata | All reference/profile qualifiers; H_ref/Q_p/U_p exact unit; success endpoint/page specs or call/membership identity map; media topology/quality; endpoint/print/recording/storage boundaries; stage/owner map; calendar life/observed slices; allocation and exact upstream dataset pins |
| required_quality_disclosure | Usage/identity/receipt confidence, measured versus missing/modelled quantities, idle/failure allocation, device/role shares, supplier scope and UUID gaps; per-use result unavailable for unsupported U |
| update_trigger | Function/profile or receipt endpoint change; participant/endpoint identity model, codec/topology/quality or capacity change; network/gateway/cloud/retention/printing boundary change; material energy/life/fate change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, original PDF440 subclass84290 and neighbouring Internet-access/content categories. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Non-access Internet telecommunications and non-exhaustive fax/telephony/audio/video examples; no LCA coefficient |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services;7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual ICT service, whole service/endpoint lifecycle and physical allocation; foreground profile/use/unit, observation, print/fluid methods implement declared data protocols without universal factors or full-conformity claim |
| ietf-rfc7667-2015 | official_guidance | IETF RFC7667, RTP Topologies,November2015, Informational;2.2,3.1,3.2.1,3.6.1,3.7. https://www.rfc-editor.org/rfc/rfc7667.txt | Conditional RTP endpoint/session/stream distinctions and relay/mixing/selective-forwarding workloads; not a power model, protocol mandate, human count or energy-saving coefficient |
| ietf-rfc2305-1998 | standard | IETF RFC2305, A Simple Mode of Facsimile Using Internet Mail,March1998;Summary,1,2.2.3–2.3.2,3–4. https://www.rfc-editor.org/rfc/rfc2305.txt | Store-and-forward Internet-fax example, multipart/processing failures and G3 offramp; distinguishes message transport from recipient processing, not a universal fax format or guaranteed print receipt |
| ietf-rfc3362-2002 | standard | IETF RFC3362, Real-time Facsimile(T.38) - image/t38 MIME Sub-type Registration,2002;3–3.1. https://www.rfc-editor.org/rfc/rfc3362.txt | Real-time IP-fax/gateway example distinct from email use; no universal deployed T.38 version, page rate, RTP requirement or environmental factor |
