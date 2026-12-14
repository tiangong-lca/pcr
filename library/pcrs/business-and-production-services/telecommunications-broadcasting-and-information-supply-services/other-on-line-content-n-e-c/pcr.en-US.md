---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-on-line-content-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Other on-line content n.e.c.

## 1. Scope and Applicability

UN CPC3.0 84399 includes statistics or other information, including streamed news, and other online content not included above such as greeting cards, jokes, cartoons, graphics and maps. Cover these complete actual content functions across providers, formats and free/paid/ad-funded routes, not one platform or one kind of file. Its residual nature requires checking the complete neighbouring definitions; it is not a catch-all for every byte, web page or digital product. Source: `unsd-cpc3-2025`, PDF442.

Do not absorb online books/atlases84311, newspapers/periodicals/emailed headlines/newsletters84312, directories/mailing lists/databases84313, specified audio/video/software downloads or streams84321–84342, online games84391, online software84392, adult content84393 or web-search portal content84394. A standalone map is different from an atlas/book; statistical information is explicitly included but a supplied collection/database must be assessed against84313. Periodicity, tabular storage or a browser alone does not decide the supplied product. Streamed news remains an explicit84399 example: do not exclude it solely because it has audio/video. Assess actual news-information function and whole neighbouring audio/video definitions; unresolved mixed cases stay semantic review. Distinguish news-agency supply84410/84420 and archive operation84520; actual acquired inputs/old content are not automatically the final product.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-on-line-content-n-e-c |
| classification_refs | CPC3.0 84399; `unsd-cpc3-2025` |
| covered_products | Actual residual statistical/other information, streamed news, greeting cards, jokes, cartoons, graphics, maps and other evidenced n.e.c. content functions |
| excluded_products | Products assigned by complete specific8431–84394 notes, standalone news agency/archive/software/platform/infrastructure functions; unresolved overlaps require review |
| representative_product | One specified semantic content object/set delivered, technically presented, received feed-window, or homogeneous actual content-access term |
| production_route | Actual source observation/reporting/artwork/cartography → analysis/editing/version/correction → origin/cache/mail/feed/network → declared actual endpoint/presentation/access; required support and physical lifecycle |
| market_state | Actual content scope/version/rights/quality and endpoint or feed-window under a declared supplied function |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One profile_object_delivery, profile_presentation, profile_information_stream or profile_term_access, with one homogeneous content/function/quality scope |
| How much | 1 profile-specific Item(s), not one byte/request; D is matching eligible object/presentation/window count or actual term-equivalent access |
| How well | Exact work/object/set/version/rendition, statistics variables/units/time/coverage, map extent/CRS/layers/resolution/legend, card/cartoon/text scope, or feed sources/updates/latency/window completeness, rights/support and endpoint |
| How long or cycle | Actual object/request/cohort and support closure; fixed declared feed-window convention/duration; homogeneous offered access term/calendar and real UTC boundaries |
| reference_flow_link | `residual_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Residual online information or content service, declared functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile/temporal mode; actual supplied content versus specific neighbour assessment; work/object/set/version/rendition/member manifest; scope/fidelity/statistics/geography/time metadata; recipient/technical completion/presentation checkpoint; feed/source events/sequence/corrections/window/latency; repeat/retry/prefetch/cache rule; actual rights/support/retention closure; homogeneous offered window/term/calendar; W/cohort/resource windows; original/update reuse/idle pools; provider/client/presentation/optional-human-use and life/fate gaps |

Declare each qualifier in metadata or an equivalent package field. Verified Count only establishes the measuring scale; it does not establish this residual-content product identity, make one map equal one statistical table, or prove human reading.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| profile_object_delivery | residual_service | Number of items | Item(s) | One complete declared semantic content object or set/version/rendition received at the named technical endpoint. D counts unique eligible object-version-scope-recipient completions under actual repeat policy, not files/tiles/cells/requests. Required text/images/layers/data/metadata/rights resources in the declared set must be complete and usable to the promised function; a HTML shell, preview, link or SMTP handoff alone is insufficient. Define a statistical result/table with variables/units/period/coverage, a map with extent/CRS/scale or resolution/layers/legend, or the exact card/joke/cartoon/graphic object. Parent set and constituent panels/tiles/cells cannot count as equivalent outputs; partial scope is a different declared function. Receipt is not rendering or human reading. |
| profile_presentation | residual_service | Number of items | Item(s) | Explicit extension: one declared content object/version actually technically presented at a specified client viewport/representation/quality checkpoint, with all promised required layers/resources and rights. D counts evidenced unique eligible presentation outcomes; network receipt, page-open or an impression/pixel alone does not establish it. Specify map viewport/zoom/extent/layers and graphic/text completeness; do not call one viewport the entire underlying global dataset or atlas. Delivery and required client rendering are included once. Arbitrary later scrolling, printing, analysis or human reading/attention is a separately evidenced scenario, never inferred or an equivalent output. |
| profile_information_stream | residual_service | Number of items | Item(s) | One specified recipient-feed window of streamed news/other information satisfying its complete source coverage, update/correction sequence, endpoint and latency/freshness predicate. Declare homogeneous feed/function/window-duration/calendar convention and actual UTC start/end; D counts unique fully observed qualifying recipient windows, not events/packets/bytes or partial-window fractions as full windows. Verify required source items and corrections against actual publisher/event records and client reception. A no-new-event window can qualify only for an explicitly promised continuous coverage/readiness function with evidenced source/recipient coverage and no missing required updates; unknown source state is not zero news. Failed/incomplete windows remain numerator, never silently discarded. For actual AV news specify required tracks/timestamps/quality without excluding84399 merely by format; neighbour applicability still assessed on supplied function. No human consumption inferred. |
| profile_term_access | residual_service | Number of items | Item(s) | Conditional one actual content-access/readiness term for the same content scope/catalogue, rights, seat/capacity/quality and homogeneous sold-term/calendar definition. It is not automatically a directory/database, standalone copyright licence or completed consumption. D=sum same-entitlement eligible interval unions inside W/actual offered-term duration with real UTC endpoints. No month/year mixing as equal1 or fixed365day year; natural calendar variation within the same convention is preserved. Include valid reserved idle/outages and due mandatory support, not achieved-uptime substitution or assumed deliveries. Numerator matches eligible W intervals plus attributed original/update share, not whole-contract resources over fractional D. |
| event_temporal_modes | object, presentation and stream-window cohorts | Profile-specific count | Item(s) | Select complete_cohort or period_throughput. Complete C includes every admitted eligible request/window started in W or an explicitly bounded population, including failed/no-output attempts; D uses its own eligible completions across all periods, numerator matched all-period original/update/preparation/holding/delivery/client and mandatory support. Every member needs a real evidenced terminal and all promised required support/retention closed; cutoff/disclosure is not success/failure or fulfilment. Unknown/open/censored outcomes or unclosed support allow only partial/period/scenario results. Same-W throughput uses only same-W resource inventory and completions with carry-in/out/in-progress/failed-work bridge and is labelled partial period ratio, not complete per-request lifecycle. Never annual numerator over multi-period D. |
| measurement_identity | all content functions | Scope/version/quality strata | Item(s) | One profile, actual semantic content family/object/set/edition/version/rendition and homogeneous quality/endpoint/window/term scope per dataset. Statistics, maps, cards, jokes, cartoons, graphics and streamed-news windows are not one additive count. Declare equivalent variants only with actual information/fidelity evidence; format similarity or common Count is insufficient. Source collection/database/input layer is distinct from final supplied object. Deduplicate retry/range/cache/alternate-format copies of the same promised outcome, retain all work. No parent-plus-part, delivery-to-presentation, access-to-consumption or time-to-reading conversion without a separately evidenced function and denominator. |
| measurement_units | actual traffic and electricity | Physical quantities | GB; kWh | 1GB=10^9bytes;GiB=2^30bytes;1byte=8bits. Keep original interface/layer/up/down/headers/compression/retry/reset; cache fill/refresh and path copies are work, not unique output. Stored GB-month, provider jobs and km2 survey are separate native inputs with actual scope, not content counts. Actual AC end-use voltage/geography/mix; native MJ1,kWh3.6 once. No universal kWh/GB/page/map/news-window or byte-to-reading factor, no duplicate device/facility/grid/generator energy. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual residual content function, semantic object or information stream, rights/quality/endpoint and selected profile/resource windows |
| starting_condition_role | Foreground information/content supply linked to original/update and actual delivery/receiving lifecycle |
| product_classification_scope | CPC3.0 84399 |
| recursive_input_rule | Actual acquired same-category content enters once with work/version/stage scope; no recreated original or duplicate supplier/own work |
| upstream_dataset_requirement | Actual source observation/reporting/artwork/cartography and processing, native platform/storage/CDN/mail/access, physical assets/utilities/transport and matched EOL |
| disclosure | Residual versus specific-category assessment, exact content/fidelity/stream/window or term, historical work/reuse/idle pools, provider/client/required-support versus optional use, physical and fulfilment gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_residual` | whole n.e.c. scope | Retain all UN examples, including streamed news. Check actual supplied content against books/atlases, periodicals/emailed headlines/newsletters, databases/directories, specific audio/video/software, games, adult and portal definitions. A table or map format, update frequency or AV modality alone is not an absolute exclusion/inclusion test. Preserve unresolved semantic overlap rather than inventing a universal taxonomy. Identical actual function/stage cannot be duplicated as two final outputs under alternative applicable methods; genuine distinct outputs require explicit segmentation and one full resource allocation. | `unsd-cpc3-2025` |
| `boundary_creation` | source and original/update content | Include actual statistical observation/acquisition/curation/analysis, source validation, reporting/editing/corrections, artwork/text/layout and cartographic surveying/layer processing/design. Trace source scope/quality/period/geography and licences; acquired database/layer/agency inputs do not erase creation or dictate final classification. Historical original/incremental B_c first uses true production-window meters, dated asset stock/calendar life/EOL/travel before allocating across all beneficiaries/products/versions. Old/free/licensed content is not zero, nor full original recreated per access. | `itu-l1410-2024` |
| `boundary_technical` | identity, variants and delivery work | Conditional NewsML-G2 persistent news work/version/rendition and DCAT dataset/distribution/service concepts support metadata separation, not CPC classification or mandatory implementation. Distinguish source information, its lower-fidelity graphic/rendition, access URL and actual recipient event. Include actual source/origin/API/mail/cache, replication/refresh, failed/retried/corrupt/prefetch/bot/ad and zero-output work as attributable. Include attributable publishing/rendering/feed software creation, updates/security and operation through actual own records or compatible supplier lifecycle; do not duplicate the same shared pipeline as multiple original inventories. Cache/304/HTTP/SMTP or a link is not full object/window/presentation or human reading; cache hit is not zero burden. | `iptc-newsml-g2-235`; `w3c-dcat3-2024`; `rfc9111-2022` |
| `boundary_support` | required support versus optional downstream use | Main scope includes rights, actual promised endpoint/presentation/stream coverage, necessary metadata/layers and required corrections/retention/help during the declared function. Complete cohorts require actual terminals and fulfilment of those duties even after initial transfer. Supplier LCI may replace resource evidence for actually fulfilled support, never establish fulfilment itself or turn forecast future support into completed facts. Reasoned equipment life/modelled physical EOL is a separate inventory convention, not support-closure proof. Arbitrary later reading, interpretation, printing, analysis or user work is an explicitly evidenced extension, no inferred comprehension or productivity. | `itu-l1410-2024` |
| `boundary_pools` | pre-request/inter-request and idle pools | Include held source/work/renditions, repositories, storage/cache refresh, feed availability, rights/security/control and reserved zero-use capacity. Partition each mutually exclusive calendar pool across actual cohorts/entitlements, other functions and explicit unfinished/future/unresolved buckets by complete evidenced physical/content/reservation-time weights. Assigned baseline enters unit numerator before D once even at zero variable activity; unresolved material residual prevents complete claims, not erased by invented future copies/windows or infinite content life. | `itu-l1410-2024` |
| `boundary_supply` | provider and actual physical routes | Choose compatible whole source/content/processing/platform/storage/CDN/mail/access resource lifecycle OR documented disjoint stages; retain native units, idle, actual supplier duties and client endpoint. Whole packages replace embedded own capital/energy/cooling/network/support/EOL once without replacing actual fulfilment proof. All actual omitted devices/source collection materials/fuels/chemicals/wastes/pollutants/medium need separate atomic cards. Actual releases enter balances regardless of permission; unknown quantities/media remain gaps, not zero/freshwater. No fixed content weight/life/reuse/energy factor or automatic avoided-media/travel/recycling credit. | `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `creation` | Original information, reporting, artwork and cartography | required | Actual original/acquired and incremental content cohorts | Foreground or compatible provider lifecycle | per reference flow |
| `preparation` | Analysis, editorial verification and content preparation | required | Actual statistics/graphic/map/news processing and corrections | Foreground or compatible provider lifecycle | per reference flow |
| `delivery` | Actual object and information-stream delivery | required | Actual content supply, endpoint and access profile | Foreground or compatible provider lifecycle | per reference flow |
| `client` | Actual receiving and declared content presentation | required | Actual endpoint consistent with object/stream/extension/access profile | Foreground or compatible provider lifecycle | per reference flow |
| `facilities` | Facilities, cooling and maintenance | conditional | Actual attributable offices/sites and own cooling/power not embedded in provider supply | Foreground or compatible provider lifecycle | per reference flow |
| `retirement` | Matched content-system physical retirement | conditional | Actual owned asset/stage fate not already in supplied lifecycle | Foreground or compatible provider lifecycle | per reference flow |

### Process: Original information, reporting, artwork and cartography (`creation`)

#### Inputs

##### Product flows

###### Residual online content creation electricity (`creation_electricity`)

Actual AC end-use in the true creation/service/support window; non-overlapping interval/mode measurements include attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_creation_electricity)
  - Upper: max(H_creation_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Information and graphics production workstation (`creator_workstation`)

Actual statistics/cartography/editing/design workstation, not one computer per software role. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Information and graphics production workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Information reporting laptop computer (`reporter_laptop`)

Actual separate reporting/curation device and content share. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Information reporting laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital artwork drawing tablet (`drawing_tablet`)

Actual separate greeting-card/cartoon/graphic input device, not mandatory for all content. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Digital artwork drawing tablet
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital news and information camera (`news_camera`)

Actual distinct image capture for news or graphic/map source; exclude included phone cameras. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Digital news and information camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### GNSS cartographic survey receiver (`survey_receiver`)

Conditional actual mapping field-survey instrument, not a universal device per map. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: GNSS cartographic survey receiver
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Licensed statistical source dataset supply service (`statistical_source`)

One actual source dataset/version with observation period, variables/units/coverage and upstream collection/processing lifecycle. Source database input does not turn the final product automatically into84313; calc_content.

- Selected flow: Licensed statistical source dataset supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Licensed cartographic vector layer supply service (`cartographic_source`)

One actual layer/version with geographic extent, coordinates/CRS, features/resolution and source lifecycle; not every layer a final full map; calc_content.

- Selected flow: Licensed cartographic vector layer supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Licensed news manuscript supply service (`news_manuscript`)

Actual identified news work/version and rights with reporting/editing lifecycle; agency supply can be upstream without becoming a second final84399 output; calc_content.

- Selected flow: Licensed news manuscript supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Licensed news photograph supply service (`news_photo`)

Actual image/version and upstream production, distinct from manuscript and own camera work; calc_content.

- Selected flow: Licensed news photograph supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Licensed greeting-card illustration supply service (`card_artwork`)

Actual identified artwork/version/rights, original-plus-update allocation not a zero-burden licence fee; calc_content.

- Selected flow: Licensed greeting-card illustration supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Licensed cartoon artwork supply service (`cartoon_artwork`)

Actual identified cartoon strip/panel set/version, with full work scope; do not count panels and parent as equivalent outputs; calc_content.

- Selected flow: Licensed cartoon artwork supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Licensed joke text supply service (`joke_text`)

Actual identified humorous work/version and rights; not a generic bundle of all text types; calc_content.

- Selected flow: Licensed joke text supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Aerial cartographic survey service (`aerial_survey`)

Only actual provider-native mapped area with resolution/geography/survey period and complete mission lifecycle. No universal area-to-energy factor or mandatory aerial survey for all maps; calc_sources.

- Selected flow: Aerial cartographic survey service
- Flow property / unit: Survey area / km2
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_aerial_survey)
  - Upper: max(H_aerial_survey)
  - Unit: km2
  - Basis: Per reference flow, independently screened by qa_matched_records for aerial_survey
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger rail transport service (`creation_rail`)

Actual attributable collection/reporting/creation journey, not a journey per object; calc_transport.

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

###### Passenger car transport service (`creation_road`)

Actual propulsion/occupancy/route with no full transport plus embedded fuel duplicate; calc_transport.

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
  - Lower: min(H_creation_road)
  - Upper: max(H_creation_road)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_road
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Analysis, editorial verification and content preparation (`preparation`)

#### Inputs

##### Product flows

###### Online information preparation electricity (`preparation_electricity`)

Actual AC end-use in the true creation/service/support window; non-overlapping interval/mode measurements include attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_preparation_electricity)
  - Upper: max(H_preparation_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for preparation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online information processing server (`preparation_server`)

Actual analysis/cartography/render/validation/packaging hardware. Shared software roles do not multiply physical servers. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online information processing server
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
  - Lower: min(H_preparation_server)
  - Upper: max(H_preparation_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for preparation_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online source content storage appliance (`preparation_storage`)

Actual separate content/source/rendition storage, not drives already within complete server assemblies. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online source content storage appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reserved information-processing virtual-machine service (`reserved_compute`)

Actual native instance-hours/configuration/region for content analysis/rendering, including idle and failed work. Complete provider supply replaces embedded hardware/power/cooling/EOL; calc_sources.

- Selected flow: Reserved information-processing virtual-machine service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_reserved_compute)
  - Upper: max(H_reserved_compute)
  - Unit: instance-h
  - Basis: Per reference flow, independently screened by qa_matched_records for reserved_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual object and information-stream delivery (`delivery`)

#### Inputs

##### Product flows

###### Residual online content delivery electricity (`delivery_electricity`)

Actual AC end-use in the true creation/service/support window; non-overlapping interval/mode measurements include attributable standby/idle/cooling/power losses once; calc_energy.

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

###### Online content origin server (`origin_server`)

Actual distinct origin/access/rights/feed server, not duplicate preparation server roles. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content origin server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content cache server (`cache_server`)

Actual separate edge/mirror cache outside complete CDN package. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content cache server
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
  - Lower: min(H_cache_server)
  - Upper: max(H_cache_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cache_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online content site router (`delivery_router`)

Actual owned network device outside complete supplied network scope. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content site router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content site Ethernet cable (`site_cable`)

Actual physical installed cable configuration and length, not route distance. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content site Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Hosted content object storage service (`hosted_storage`)

Actual native stored GB-month with class/replicas/retention and real calendar/partial-month convention, not transferred GB; calc_sources.

- Selected flow: Hosted content object storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### CDN information content delivery service (`cdn_delivery`)

Actual native egress GB/layer/region with requests/cache-fill/idle lifecycle. Source/CDN transfer is not final recipient object/stream completion; calc_sources.

- Selected flow: CDN information content delivery service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Reserved information publishing and feed platform service (`reserved_platform`)

Actual native platform-hours/capacity including no-output readiness and required support, full or disjoint provider lifecycle; calc_sources.

- Selected flow: Reserved information publishing and feed platform service
- Flow property / unit: Platform reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Greeting-card email transmission execution service (`mail_execution`)

Actual provider-native message attempts/retries with specified payload scope; notification/link/SMTP acceptance is not automatically receipt of the complete card; calc_sources.

- Selected flow: Greeting-card email transmission execution service
- Flow property / unit: Execution count / execution
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Online information Internet transit transport service (`transit`)

Actual native transit outside overlapping CDN/hosting/access coverage; no sum of path copies as unique content; calc_sources.

- Selected flow: Online information Internet transit transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Online information Internet link reservation service (`reserved_link`)

Actual link-hours and endpoint/bandwidth/quality, retaining reserved idle and disjoint from full network service; calc_sources.

- Selected flow: Online information Internet link reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Residual online information or content service, declared functional profile (`residual_service`)

One selected complete semantic object delivery, declared technical presentation extension, information-stream window, or homogeneous actual access term. Profiles and content families are distinct functions.

- Selected flow: Residual online information or content service, declared functional profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_function`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

##### Waste flows

##### Elementary flows

### Process: Actual receiving and declared content presentation (`client`)

#### Inputs

##### Product flows

###### Online information client electricity (`client_electricity`)

Actual AC end-use in the true creation/service/support window; non-overlapping interval/mode measurements include attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_client_electricity)
  - Upper: max(H_client_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for client_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online content receiving desktop computer (`client_desktop`)

Actual declared technical receiving/presentation, not assumed human reading. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content receiving desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content receiving laptop computer (`client_laptop`)

Actual client and measured content share versus other/offline use. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content receiving laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content receiving smartphone (`client_phone`)

Actual mobile or fixed-Wi-Fi endpoint with correct real access route. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content receiving smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content receiving tablet computer (`client_tablet`)

Actual compatible tablet and presentation scope. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content receiving tablet computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online information API receiving server (`machine_client`)

Actual machine/feed/data recipient, with no human reader presumed. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online information API receiving server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content premises router (`client_router`)

Actual CPE outside a complete access lifecycle; no full router per object. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Online content premises router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online content fixed Internet access reservation service (`fixed_access`)

Actual connection-hours/class/route/lifecycle with justified content share and idle baseline; complete access replaces included CPE/network/EOL; calc_sources.

- Selected flow: Online content fixed Internet access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Online content mobile data transport service (`mobile_access`)

Actual native mobile GB/interface/layer/quality and lifecycle, not allowance or content-consumption count; calc_sources.

- Selected flow: Online content mobile data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Online content mobile access reservation service (`mobile_reservation`)

Conditional native access-hours retaining reserved coverage/capacity/readiness; disjoint from full mobile data lifecycle; calc_sources.

- Selected flow: Online content mobile access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sources`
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

###### Structural steel for online content facilities (`site_steel`)

Actual facility structural net stock, not complete-building duplicate. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Structural steel for online content facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for online content foundations (`site_concrete`)

Actual attributable foundation net stock. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Concrete for online content foundations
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

Only actual lead-acid backup chemistry/net stock; other chemistries need distinct cards. Use measured stock and evidenced calendar life at the actual resource window; calc_assets.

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

###### Tap water for online content cooling (`cooling_water`)

Actual external makeup water, preserve whole solution mass and evidenced water-component fraction; calc_cooling.

- Selected flow: Tap water for online content cooling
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

Actual evidenced direct release to surface freshwater in water-component kg, irrespective of permission/compliance status, including unauthorized or accidental releases. Record compliance separately if relevant. Unknown amount or receiving compartment stays an explicit unresolved release/balance gap, never zero or automatically this freshwater flow. Other receiving bodies and actual solutes/pollutants need separate elementary cards; external wastewater treatment transfer remains a waste flow; calc_cooling.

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

### Process: Matched content-system physical retirement (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired information and graphics production workstation (`retired_creator_workstation`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired information and graphics production workstation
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
  - Lower: min(H_retired_creator_workstation)
  - Upper: max(H_retired_creator_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_creator_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired information reporting laptop computer (`retired_reporter_laptop`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired information reporting laptop computer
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
  - Lower: min(H_retired_reporter_laptop)
  - Upper: max(H_retired_reporter_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reporter_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired digital artwork drawing tablet (`retired_drawing_tablet`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired digital artwork drawing tablet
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
  - Lower: min(H_retired_drawing_tablet)
  - Upper: max(H_retired_drawing_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_drawing_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired digital news and information camera (`retired_news_camera`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired digital news and information camera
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
  - Lower: min(H_retired_news_camera)
  - Upper: max(H_retired_news_camera)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_news_camera
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired gNSS cartographic survey receiver (`retired_survey_receiver`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired gNSS cartographic survey receiver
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
  - Lower: min(H_retired_survey_receiver)
  - Upper: max(H_retired_survey_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_survey_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online information processing server (`retired_preparation_server`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online information processing server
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
  - Lower: min(H_retired_preparation_server)
  - Upper: max(H_retired_preparation_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_preparation_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online source content storage appliance (`retired_preparation_storage`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online source content storage appliance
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
  - Lower: min(H_retired_preparation_storage)
  - Upper: max(H_retired_preparation_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_preparation_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online content origin server (`retired_origin_server`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content origin server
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

###### Retired online content cache server (`retired_cache_server`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content cache server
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

###### Retired online content site router (`retired_delivery_router`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content site router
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

###### Retired online content site Ethernet cable (`retired_site_cable`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content site Ethernet cable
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

###### Retired online content receiving desktop computer (`retired_client_desktop`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content receiving desktop computer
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
  - Lower: min(H_retired_client_desktop)
  - Upper: max(H_retired_client_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online content receiving laptop computer (`retired_client_laptop`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content receiving laptop computer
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
  - Lower: min(H_retired_client_laptop)
  - Upper: max(H_retired_client_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online content receiving smartphone (`retired_client_phone`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content receiving smartphone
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
  - Lower: min(H_retired_client_phone)
  - Upper: max(H_retired_client_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online content receiving tablet computer (`retired_client_tablet`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content receiving tablet computer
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
  - Lower: min(H_retired_client_tablet)
  - Upper: max(H_retired_client_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online information API receiving server (`retired_machine_client`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online information API receiving server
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
  - Lower: min(H_retired_machine_client)
  - Upper: max(H_retired_machine_client)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_machine_client
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online content premises router (`retired_client_router`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired online content premises router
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
  - Lower: min(H_retired_client_router)
  - Upper: max(H_retired_client_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired structural steel for online content facilities (`retired_site_steel`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired structural steel for online content facilities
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

###### Retired concrete for online content foundations (`retired_site_concrete`)

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

- Selected flow: Retired concrete for online content foundations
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

Matched actual physical asset/cohort, measured native mass and one coherent model/event fate mode; calc_retirement.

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
| `allocation_content` | original/update/source and reuse | Direct work/source/version records first. Historical B_c is complete actual collection/reporting/artwork/cartography/analysis/editing/support physical inventory before reuse. Resource-to-work and work-to-product/version/beneficiary partitions each apply once on their own complete totals; final combined attribution divided by matched D once. Content reuse is not hardware life. Acquired complete sources/works replace identical owned creation, not added twice. Fees, cells, pixels, tiles, file size or hits are not default creation-effort/environmental factors; justified proxies require uncertainty/sensitivity. | `itu-l1410-2024` |
| `allocation_pools` | readiness, failed delivery and holding | Partition complete source/content/replica/refresh/feed/readiness/rights/control/idle calendar pools to all actual request/window/access cohorts, other functions and explicit unfinished/future/unresolved buckets with full evidenced weights. Assigned baseline enters unit numerator once at zero variable use; preserve failed/retried/prefetch/bot/ad work as attributable, not completed output. Do not allocate only successful bytes or invent future readers/copies/news to absorb resources. | `itu-l1410-2024`; `rfc9111-2022` |
| `allocation_lifecycle` | supplier, client and physical fate | Whole supplier resources replace covered capital/energy/cooling/network/software/support/EOL once, not actual fulfilment evidence. Client receiving/presentation and optional human-use shares use actual scenario versus all other/offline work; no device=reader default. Physical capital uses actual calendar intersections/life distinct from content reuse. Same asset/stage modeled lifecycle EOL and actual-period disposal are coherent alternatives, never summed; deleting content or expired rights is not physical retirement. No automatic avoided print/travel/recycling/productivity credits. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | delivery; client | object, presentation, feed-window or access outcomes | contract/content manifest and source/client/rights/support logs | actual supplied category/profile/mode; work/object/set/member/version/rendition; statistics variables/units/period/coverage/quality; map extent/CRS/layers/resolution/legend; exact text/card/cartoon/graphic scope; recipient/endpoint/checkpoint; source/feed event/correction sequence and actual full window/latency; repeat/retry/cache/prefetch/partial resources; presentation viewport/quality; same offered term/seat/catalogue/calendar and W/UTC; all admitted attempts incl failed/open/censored; every real terminal and mandatory support/retention closure; D | Validate complete semantic set and exact metadata/fidelity at promised endpoint, not HTML/link/SMTP/HTTP alone. Compare stream required source events/corrections with actual client reception and full observed window; zero events needs real coverage evidence. Presentation requires actual renderer/viewport evidence, not human reading. Complete cohorts require real member terminals and actual mandatory-support closure; supplier LCI/forecast/cutoff cannot substitute. Access W unions use one homogeneous term definition | Item(s); actual calendar time | each request/object/state/update/window/support/term event | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_content` | creation; preparation; delivery | source/original/incremental content and reuse | source/work/version and dated production records | source provider/collection method/period/geography/units/uncertainty; raw versus curated/analysed/graphic outputs; map survey/layers/CRS/extent/resolution; news work/corrections; text/art/cartoon/card members; original/incremental content and publishing-software production windows/meters/asset dates/life/EOL/travel; upstream supplied lifecycle and actual acquisition; all products/versions/beneficiaries/weights | First build original/increment B_c at actual historical creation dates and actual source collection/processing scope, then allocate work reuse once. Database/agency/map-layer source is not final semantic identity or zero by licence. Actual acquired work/service fulfilment needs records, not just model LCI. Separate whole acquired creation and same owned work; effort/fees metadata is not an emission or energy unit | Item(s); effort-h; physical source units | each original/source/update/reuse and true creation window | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_energy` | creation; preparation; delivery; client | actual creation/server/client/facility electricity | calibrated interval/mode and resource records | resource/site/device/AC supply; true historic creation or selected profile windows; interval kWh/mode-time/population; source processing/render/feed/client/charging/cooling/backup scope; complete held/idle/refresh/prefetch/failure pools, all beneficiaries and shares | Reconcile non-overlapping device/site/grid/generator/provider meters and representative actual modes. Historic source/creation energy uses actual windows before reuse, not current delivery W. Include full fixed/variable/client overhead and idle, not only successful request CPU or nominal power | kWh; h | interval/mode/season at true resource windows | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_assets` | creation; preparation; delivery; client; facilities | physical stock, calendar life and shares | asset/configuration/cohort/engineering records | asset/model/assembly; native Item(s)/kg/physical m; actual installation/retirement/hold and disjoint stock slices; actual historic production or profile resource window; in-service calendar intersection T/evidenced life L; provider/constituent scope and all beneficiary shares | Reconcile installed/reused/rented physical stock, assemblies and shared roles. Calendar includes powered-off/sleep/idle, not active hours/historical age. Historic B_c hardware factor uses actual source window before content reuse; later content deletion does not retire assets. Model equipment life/EOL is an inventory convention, not proof that required provider support actually occurred | Item(s); kg; m; calendar time | every stock change and actual source/service window | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_sources` | creation; preparation; delivery; client | native source/survey/processing/delivery supply | primary provider lifecycle, contracts, acquisition/delivery and counters | specific supplier/service/stage/version and actual fulfilled source/support record; native survey km2 with geography/resolution/period/mission, compute instance-h/configuration, GB-month class/replicas/calendar, CDN/transit GB layer, platform/link h capacity, message execution scope; actual source/resource windows, idle/holding/failure pools and all weights; whole/partial collection/creation/hardware/energy/cooling/network/client/support/EOL | Verify each actual native unit and full lifecycle/stage scope, then whole supplied resources OR disjoint baseline/variable/stages. Actual acquired survey/data/work and promised recipient/support fulfilment require separate records; complete supplier LCI is resource evidence only, future forecasts are not completed facts. Preserve pre/inter-request and zero-use pools; no cost/area/byte/job-to-content equivalence. Other native units require specific atomic cards/evidence | km2; instance-h; GB-month; GB; h; execution | each actual acquisition/reservation/use/message/month and full pool | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_transport` | creation; facilities | source/creation/support journeys and physical deployment/repair/recovery | dated journeys/work orders and matched asset routes | stage/date/source/work/asset/cohort; native passenger/vehicle distance and route/occupancy; true historic/current resource window; initial/recovery lifetime route and linked T/L; actual repair versus replacement deployment; provider inclusion and share | Actual source/creation/support/repair direct in their true windows, not re-amortized. Initial capital and annual-equivalent recovery follow associated asset/cohort T/L; actual event recovery needs coherent manufacture/EOL mode. Passenger versus vehicle distance and full transport versus embedded fuel stay distinct | passenger-km; vehicle-km | each dated journey/stage | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_utilities` | facilities | backup fuel and emissions | fuel stock, generator meter and stack/carbon evidence | opening/receipts/closing/external transfers; diesel kg; generated electricity boundary; fossil carbon fraction/oxidation or measured stack kg; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile all stock transfers and measured use, no assumed emission/carbon fractions. Generated electricity is not added again as purchased supply Reconcile source-specific releases with the net total on the same boundary. | kg; kWh | each fuel/use event and matched resource-window balance | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_cooling` | facilities | water-component and chemical stocks | meters, composition/density and whole-system charge/transfer records | all inlets/outlets/stocks; solution kg or original m3; actual temperature/composition/density kg/m3; water fraction; water-component kg; vapour/drift/blowdown/direct freshwater and pollutants; equipment+cylinder R134a opening/closing, separately purchased bulk versus equipment-contained precharge, equipment LCI charge coverage/gaps, charge-inside-equipment imports/exports versus recovered bulk usable/waste batches and recipient, internal recovery; share | One complete equipment-plus-store boundary. Convert m3 to solution kg once by evidenced finite positive density, then water kg by evidenced finite water fraction[0,1]; balances use water-component kg, waste solution flow retains full mass. Equipment-contained charge included in equipment LCI enters stock reconciliation only, not a second bulk purchase. Trace each exported batch as charge still inside equipment OR separately recovered usable/waste bulk, never both. Internal chemical recovery/recharge cancels, never subtract twice | kg | each transfer/service; monthly/W balance | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |
| `cp_retirement` | retirement | asset/cohort mass and fate | calibrated net weights, cohort and treatment ledgers | asset/cohort/model/configuration; count or actual physical cable m; matched measured kg/Item(s) or kg/m; native structural/battery kg; net batch weighing; packaging/contained parts; annual-equivalent T/L or actual dated resource-window events; external waste/usable/in-situ/unknown fate fractions; destination/treatment and supplier coverage; share | Match each waste card to its asset and choose one measured native mass bridge. Keep modelled lifecycle EOL versus actual resource-window event ledger separate and coherent with manufacturing/cohort time. Unknown/unrecovered fate not silently collected waste or zero | kg; Item(s); physical m; calendar time | each measured batch/event and matched cohort | True source/creation and selected profile windows: complete all-period cohort, partial same-W ratio or eligible access intervals; disclose sampling/gaps | All selected source/work/profile and actual provider/owned/recipient resources | per reference flow | Original content/source/fulfilment logs, calibrated records, complete provider/pool/cohort reconciliation and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | residual_service | D counts eligible unique complete declared object/set delivery, evidenced technical presentations, or fully qualifying recipient-feed windows under the selected homogeneous profile and repeat policy. No constituent tiles/panels/cells/requests, incomplete window fractions or human-reading inference. For homogeneous access term D=sum same-entitlement eligible W interval unions/actual offered-term duration, no mixed month/year or fixed365days. Complete cohort uses entire admitted population including failed/no-output, all-period completions and matched resources, with real terminal and actual required support closure per member; unknown/open/censored/cutoff/forecast support is partial/period/scenario only. Period ratio uses same-W inventory and completions with carry-over/in-progress bridge. Output fixed1Item(s). | cp_function | one declared content function | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_content` | actual source/work inputs and creation resources | First build each source/original/increment B_c from actual historic collection/reporting/artwork/cartography/analysis/editing/support meters, physical stock×true source-window calendar T/L, travel and matched EOL before service D. Resource-to-work and work-to-all-product/version/beneficiary partitions each apply once on complete totals, final combined attribution/D once. Actual full acquired sources/works and identical own creation are alternatives. Complete cohort includes matched all-period B_c/actual support; access assigns evidenced work share to eligible W; partial throughput only same-W creation and historic omission disclosed, never full lifecycle. Do not re-amortize B_c hardware or double already-covered current meters. | cp_content; cp_assets; cp_energy; cp_function | specific work/physical inputs per reference flow | `itu-l1410-2024` |
| `calc_energy` | creation_electricity; preparation_electricity; delivery_electricity; client_electricity | Each electricity row=sum(non-overlapping measured interval kWh×one final attributable share)/D; measured mode power×actual population/state hours may precede sharing. Use true historic B_c windows before reuse, all-period complete cohort/delivery/support/holding windows, eligible W access intervals or W-only partial ratio. Complete fixed/variable preparation, storage/cache/feed/control/failure/prefetch/idle/client pools reconcile to all beneficiaries/residuals and assigned baseline enters numerator once even zero outputs. No current-W clipping of history, duplicate B_c/whole-provider/IT/client/facility or grid/generator energy. | cp_energy; cp_content; cp_function | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | creator_workstation; reporter_laptop; drawing_tablet; news_camera; survey_receiver; preparation_server; preparation_storage; origin_server; cache_server; delivery_router; site_cable; client_desktop; client_laptop; client_phone; client_tablet; machine_client; client_router; site_steel; site_concrete; backup_battery | Input=sum_s(net physical Item(s)/kg/m stock in disjoint slice s×T_s/L_s×one final attributable share)/D. T_s is in-service calendar intersection with true historic source/creation, all-period cohort/required-support windows, eligible W access or partial same-W period; L_s evidenced calendar life in identical units. Include off/sleep/idle, not historical age/active hours. Reconcile reused/rented/complete assemblies and changes; content reuse separate from equipment life, built B_c not amortized again. Same asset/stage modeled lifecycle EOL and actual-period disposal are coherent alternatives, never added; content deletion is not hardware retirement. Reasoned life/EOL inventory modeling never proves actual promised service support fulfilled. | cp_assets; cp_content; cp_function | native physical input per reference flow | `itu-l1410-2024` |
| `calc_sources` | actual native source/processing/delivery/access cards | Each specific native km2/instance-h/GB-month/GB/h/execution input=actual matching-window quantity×one attributable share/D. Retain survey resolution/extent/period/mission, native compute/storage/network/platform/message quality/class/replica/calendar scope and full supplier lifecycle. Actual source acquisition and required recipient/support fulfilment need separate real evidence; supplier full LCI replaces only resource evidence, not actual closed duties or future forecast as completed. Reconcile complete pre/inter-request holding/idle/reservation pools to all beneficiaries, no zero-use erasure. Whole package OR disjoint stages, no embedded owned assets/energy/cooling/network/support/EOL twice. No cost/area/bytes/messages-to-semantic-output conversion; other native units need specific cards/evidence. | cp_sources; cp_function | native supplied input per reference flow | `itu-l1410-2024` |
| `calc_transport` | creation_rail; creation_road; maintenance_transport | Actual dated source/creation/support/repair journeys in true source/service windows×one share/D, no second T/L. Initial capital deployment uses matching lifetime route×associated asset/cohort calendar T/L×share/D; replacement deployment follows replacement asset. Recovery uses matching lifetime route×annual-equivalent T/L OR actual dated route under coherent manufacture/actual-event EOL mode, not both. Actual return/mobilization once, native passenger/vehicle distance distinct, no full transport plus embedded fuel duplication. | cp_transport; cp_assets; cp_retirement; cp_function | native distance per reference flow | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | Fuel use=opening+external receipts-closing-external transfers - pre-combustion leakage and discard, reconciled to actual generator use. Diesel input=(fuel use + pre-combustion losses)×one share/D. FossilCO2=(measured stack kg OR fuel kg×evidenced fossil-carbon mass fraction×evidenced oxidation fraction×44/12)×one share/D; choose one method.44/12 follows CO2/C molecular-mass balance, not a sourced ITU default emission factor. Other actual combustion pollutants require separate cards/evidence. No fuel-plus-purchased-generated-electricity overlap. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | kg per reference flow | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | For every water inlet/outlet/stock convert measured m3 once to solution kg by actual evidenced temperature/composition density>0, then component-water kg=solution kg×evidenced water fraction[0,1]. Water balance: component opening+all component inputs=component closing+vapour+liquid drift+water in treatment blowdown+direct-water discharge+other evidenced water outlets; all terms kg. Waste solution product/waste amount retains whole solution kg, not only water. Record every actual water/pollutant release irrespective of permit/compliance status, including unauthorized or accidental releases; compliance is separate metadata and cannot remove physical balance terms. Unknown amount/medium remains an explicit unresolved release/balance gap, never zero or an assumed freshwater destination. Pollutant/solute outputs and actual other receiving bodies need separate elementary cards; external-treatment wastewater is a waste transfer, not direct freshwater discharge. R134a release=opening equipment+cylinder stock+all external receipts/precharged imports-closing stock-external precharged exports-waste exports-usable-product exports-other evidenced external transfers. Factory precharge already represented in equipment manufacture LCI appears only as contained-charge stock movement, never a second R134a purchase; independently modelled missing charge must have evidence of equipment-stage non-overlap. External precharged equipment exports include only charge still inside equipment; separately recovered gas goes to usable-product OR waste bulk export once, not also that equipment export. Internal recovery/recharge cancels; classify every physical batch once. Each actual exchange×one share/D; negative/unclosed/unknown residual remains review, no default loss fractions/credits. | cp_cooling; cp_function | specific kg exchange per reference flow | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | First match asset/cohort and choose one mutually exclusive net-mass bridge: direct calibrated net batch kg; equipment Item(s)×matched measured kg/Item(s); physical site-cable m×matched measured kg/m; native steel/concrete/lead-acid stock kg directly. No fixed device weights, route/strand length substitute or double contained parts. Annual-equivalent lifecycle EOL: sum(net stock mass×actual resource-window calendar T/L×evidenced external-waste fate fraction×one share)/D, same slices/life as manufacture; it models eventual fate, not actual resource-window disposal. Keep usable recovery, in-situ/unrecovered and unknown fates separate, fractions reconciled to full stock fate. Actual dated W retirement ledger enters only with explicit coherent manufacturing/cohort/temporal reconciliation and measured event mass×fate×one share/D, no second T/L. Never add both modes or supplier-included EOL; zero actual retirements does not erase modelled lifetime EOL. Treatment destination and usable versus waste status require evidence. | cp_retirement; cp_assets; cp_function | each matched waste kg per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | residual_service | Actual supplied function must support residual applicability without swallowing specific neighbours; retain all UN examples including streamed news irrespective of AV format alone. One homogeneous profile/content family/semantic object or window/version/scope/fidelity/quality/rights/endpoint/term. Statistics/maps/cards/jokes/cartoons/graphics/news and delivery/presentation/window/access are non-additive, not one byte/request count. Equivalent representations need actual information/fidelity evidence and matched denominator/resource allocation. No inferred reading, comprehension or full map from one tile/viewport. | `unsd-cpc3-2025`; `w3c-dcat3-2024`; `iptc-newsml-g2-235` |
| quality_windows | historical work and actual support closure | B_c uses true source/creation meters, dated assets/calendar/EOL before reuse, never current delivery W. Complete cohorts include all actual attempts and real member terminal/support/retention fulfilment; supplier full LCI is only resource evidence for fulfilled duties and cannot prove actual support or make forecast future support completed. Unknown/open/censored/cutoff is partial/period/scenario only. Reasoned equipment life/model EOL is a distinct inventory convention. Partial same-W ratios keep carry-over/in-progress bridge; access uses eligible W and content share, not full-term numerator over fractional D. Mandatory support main, arbitrary downstream use separate. | `itu-l1410-2024` |
| quality_accounts | complete pools, providers and physical balances | Reconcile all source/work/replica/storage/refresh/feed/control/idle/reservation calendar pools with all cohort/other/unfinished/residual shares; assigned baseline enters unit numerator once even at no variable use. Verify actual acquired source/provider fulfilment independently from lifecycle resource model, native unit/scope and whole-versus-component non-overlap. Measured/modelled/absent/missing distinct; actual stock/life/native mass/fate modes and water/chemical balances traceable. Same asset/stage model EOL and actual-period disposal never add. All actual releases count regardless of permission; unknown amount/medium remains gap not zero/freshwater. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | identity and evidence limits | Official direct type/name/property/unit responses and local integrity receipts support only compatible UUID use, not new online authentication or scientific approval. Count/energy identities do not establish residual content product identity or universal per-map/page/news/GB coefficients. Metadata/specification or published source does not prove actual recipient/presentation/use/support closure. Keep semantic classification, endpoint/stream, source/holding/provider and physical parameter gaps explicit; unknown is not default/pass. | Official direct evidence and actual primary study/fulfilment records |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | reference and content profiles | Require fixed1Item(s), residual supplied-function evidence against complete specific neighbours and all reference qualifiers, one homogeneous profile/content/scope/fidelity/quality/endpoint/window/term. All examples including streamed news retained, not blanket AV exclusion. Validate full object/member/metadata, actual technical presentation or full recipient stream source/correction/latency coverage; link/HTML/HTTP/SMTP/source egress is insufficient and no human reading inferred. Term access homogeneous actual calendar/seat/catalogue/quality, no month/year mixing or fixed365days. Unlike types/profiles and parent/parts retain separate functions/D; one actual function not duplicated across classifications. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | cohorts, fulfilment and historic work | Complete cohort requires every real terminal and actual fulfilment of mandatory support/retention, including after transfer. Supplier full LCI or source publication can replace resource evidence, not actual recipient/use/support records, and future forecast support is not fulfilled fact. Unknown/open/censored/cutoff is partial/period/scenario only; inventory equipment life/model EOL is distinct. Match all-period numerator/D versus same-W partial ratio with carry-over/in-progress, access eligible W/content share. Historic B_c uses true source windows before reuse; all pre/inter-request holding/idle/feed pools reconcile to all beneficiaries/residuals, no invented future outputs or repeated asset factors. | `itu-l1410-2024` |
| `validate_finite` | all physical calculations | Raw physical quantities finite nonnegative; all resource/reuse/water/carbon/oxidation/fate shares finite[0,1], full weights/fates reconcile. D, all actual source/window/term/month/year durations, useful calendar lives, measured density/kg-per-item/kg-per-m bridges, allocation totals and every divisor finite strictly positive. Missing/nonfinite/zero-negative denominator or unsupported unit/mass/time/function conversion fails or remains explicit review, never default/pass. | `itu-l1410-2024` |
| `validate_lifecycle` | supplier, assets and physical balances | Verify compatible full-provider resource substitution once and separate actual fulfilment proof, true capital window/native mass and EOL mode; same asset/stage model EOL versus actual-period disposal never sum. Initial deployment, actual repair and matched recovery distinct. Include all actual water/pollutant releases irrespective of permission, including unauthorized/accidental; compliance separate, unknown quantity/medium not zero or assumed freshwater. Water-component kg versus whole solution, vapour/drift/direct receiving medium and external-treatment waste distinct. Full R134a equipment-plus-store stock: equipment-LCI precharge only stock not second bulk input, inside-equipment export versus separately recovered usable/waste gas exclusive, internal recovery cancels. Negative/unclosed/unknown balances do not pass; no universal content/GB/window factor, automatic avoided-print/recycling/productivity or scientific approval. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_fuel_draw | backup_diesel | PCR-defined check. Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional residual online content/information service for one declared profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual residual content/function, object/window or term scope/version/fidelity/quality/endpoint/support and temporal/lifecycle boundary |
| excluded_use | Generic web byte/request averaging across types; automatic inclusion of specific neighbouring products or AV-news exclusion; mixed delivery/presentation/stream/access/human-use functions, unsupported fulfilled-support or full-life claim |
| required_metadata | All qualifiers, classification rationale, object/member/version/fidelity and actual receiver/stream/presentation/support ledger, profile/D/windows, historic work/reuse/idle pools, provider native scope and actual physical life/mass/fate |
| required_quality_disclosure | Actual/modelled/partial source/receiver/support scope; open/censored/failure/retry/prefetch/cache/idle, semantic/stream/variant gaps, pool/provider residuals, distinct inventory life/EOL model and physical balance/UUID uncertainty |
| update_trigger | Content classification/function/family, source/work/version/metadata/fidelity/extent, recipient/window/quality/rights/support, new cohort/W/term, provider/native units, physical life/fate/allocation |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF440–443. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole84399 statistics/other information/streamed news/card/joke/cartoon/graphic/map examples and complete8431–84394/agency/archive neighbours, not format-only taxonomy |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service/goods lifecycle, realistic scenarios, calendar and shared allocation. Object/window/cohort/holding/support/source/native physical formulas are authored methods, no default factors or actual fulfilment proof |
| iptc-newsml-g2-235 | standard | IPTC NewsML-G2 Specification2.35,§§2.1–2.3. https://iptc.org/std/NewsML-G2/2.35/specification/NewsML-G2-2.35-specification.html | Conditional news work identity/rendition/update-version context only; no mandatory implementation, CPC classification or actual recipient-use/support proof |
| w3c-dcat3-2024 | standard | W3C Data Catalog Vocabulary(DCAT)Version3,22August2024,§§6.6,6.8,6.9 scoped definitions. https://www.w3.org/TR/2024/REC-vocab-dcat-3-20240822/ | Dataset, different-fidelity distribution and access-service metadata distinctions, not automatic CPC database classification, actual access event or environmental factor |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional cache/variant/partial/range/304 semantics, not semantic object/window/presentation, human reading or energy proof |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition record principles only; actual contained-charge/precharge and water-component methods authored, no default leakage/GWP factors |
