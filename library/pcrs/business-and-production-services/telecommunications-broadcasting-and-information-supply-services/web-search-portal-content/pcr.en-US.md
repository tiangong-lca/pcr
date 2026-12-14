---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.web-search-portal-content
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Web search portal content

## 1. Scope and Applicability

This PCR covers content provided on web search portals: extensive databases of Internet addresses and content in an easily searchable format, the full UN CPC3.0 84394 note in `unsd-cpc30-search`. Cover actual general/specialized, multilingual/regional, desktop/mobile/accessible and human/API-requested portal modes; actual crawled, supplied or federated indexes, retrieval/ranking/display and advertising-supported operation. No brand, search algorithm, index size, query count, crawl rate, result count or energy intensity is prescribed.

Distinguish84313 directories/databases as separate products, technical hosting/telecom inputs and the actual web-search-portal function. A searchable collection becomes this category only on its real Internet-address/content portal function, not merely because it has a search box. Independent third-party pages and their subsequent user consumption, ads/click-through destinations, unrelated general chat/AI software and news/content products are not silently the search output. Actual snippets, answer panels, maps/images/video search or model-assisted features included in the portal must have defined scope/resources; do not treat every generated answer as web-search content without functional evidence.

A complete promised query response, one result/link, a click, a destination-page load, user attention and successful learning are different facts. Real zero-result responses can complete a query but are not one result. Declare query/page/set/pagination scope and final/partial status: timeout, known missing shard/page/result or abandoned progressive response is not automatically successful zero results. Cache hits may fulfil a query, but not with zero cache/index/platform lifecycle; retries/duplicate observations do not create extra logical queries. Optional later pagination/clicking is not silently included or discarded as part of an unbounded query.

Exactly one functional profile is selected per homogeneous service/quality dataset: QUERY_RESPONSE, one actual complete usable response within the explicitly promised query/page/set scope, or AVAILABILITY, one real finite homogeneous portal-access/publication term/capacity. These are not interchangeable. Zero-query availability remains in scope. Include actual historical platform/software/index/model construction, ongoing crawl/robots/index-refresh/cache/replica and result-serving work, source fetch/network costs, required client display/accessibility and actual support, plus full equipment/energy/capital/EOL. Pre-query/inter-query corpus holding and no-request reserved work must be conserved and attributed, not merely reported as annual idle totals.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.web-search-portal-content |
| classification_refs | CPC3.0 84394 Web search portal content; descriptive category context is not an accepted mapping |
| covered_products | Actual web search portal content/searchable extensive Internet-address and content databases across real scope, interface and index/provider modes |
| excluded_products | Separate directories/databases84313, technical hosting/telecom alone, third-party destination consumption, unrelated content/software/general chat without this portal function |
| representative_product | One complete promised query response or actual homogeneous availability-term package with defined corpus/query/locale/interface/quality scope |
| production_route | Platform/index/model development → discovery/crawl/feed/robots and source processing → parsing/index/refresh/storage/cache → query interpretation/retrieval/ranking/result composition and client usable delivery; own or complete-provider stages |
| market_state | Actually supplied bounded searchable portal response or availability commitment, not a result entry, click, advertisement impression, destination-page use or knowledge claim |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the explicitly defined web-search-portal content function in one profile |
| How much | QUERY_RESPONSE: one completed usable response for declared query/page/finite result-set scope, including genuine zero results; AVAILABILITY: one actual finite homogeneous native portal service term/capacity. Do not equate profiles. |
| How well | Corpus/geographic/language/index/version/time scope, query type/filters/normalization, interface/accessibility, promised response/page/result fields and known-missing status, latency/error/availability and declared relevance/freshness quality. No claim of complete web coverage or user knowledge. |
| How long or cycle | Actual matched query cohort and independent index/platform resource calendar, or real native availability term/calendar convention. Query completion and actual attention/click/destination use remain separate. |
| reference_flow_link | portal_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Profile-defined web search portal content supply service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile ID; portal/corpus/index/version/time/geographic/language scope; query/filters/normalization and requester/interface; promised page/finite set/pagination/final fields; zero/partial/error/missing-shard/page status; acceptance endpoint/method and actual usable quality; cache/retry/dedup/speculative requests; result-entry/click/destination/knowledge separation; ad/snippet/model-assisted component scope; native homogeneous availability term/calendar/rights/audience/capacity; matched full-cohort or period-throughput and actual terminal/support closure; crawl/robots/source/index/refresh states and no-query calendar S; historical platform/index/model/content provenance; provider/native unit/lifecycle/third-party source processing; actual clients/equipment/energy/stock/life/mass/EOL; actual releases and receiving-compartment gaps; allocation and uncertainty |

Count native Item(s) is a configured functional package, not information quantity or evidence of relevance/learning. The single portal_service output stays1 Item(s). Completed-query and availability denominators are explicitly separate; monthly/year/event or differently scoped rights are not all equivalent1. Real calendar months need not be replaced by fixed day counts. ITU-T L.1410 supports annual service use where applicable plus specific units; these query/term profiles are author methods requiring actual records. Annual/calendar total function/resources and zero-request service remain visible; unknown/zero query output does not erase crawl/index or historical platform burden.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| configured_reference | portal_service/all exchanges | Number of items | Item(s) | One profile/corpus/query-scope/quality, fixed output1 Item(s); other exchanges divide by compatible positive U once. No query/result/click/knowledge/rights conversion. |
| observation_windows | query/resource/rights clocks | Time | s; h | W=[start,end) and independent calendar S use actual timestamps/timezone/positive finite durations. Query deadlines, crawler/index snapshot times, robots cache and source-content age are distinct. |
| query_integrity | response ledger | Transaction count | Item(s) | Use query_accounting for bounded complete usable responses, actual zero results and explicit partial/error status. Transport/HTTP acknowledgement alone is not contract completion; one result entry or click is not one query. |
| traffic_units | crawl/index/query/network activity | Data quantity | octet; GB | GB=10^9 eight-bit bytes, GiB=2^30bytes. Fix layer/headers/compression/direction/handover; actual requests and returned content are distinct, sender/receiver observations of one transfer not added. Retain failures/robots/cache/prefetch traffic, no bytes-to-energy factor. |
| electrical_units | electricity | Energy | MJ | MJ=3.6*kWh; actual measured/labelled interval/configuration/state power-time only. Provider power/cooling/UPS and included distribution losses counted once. |
| electricity_identity | platform_power, creation_power, user_power, support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; actual<1kV end-use only with compatible place/year/consumption mix/delivery-loss scope. Other supply identities separate. |
| asset_units | hardware/EOL | Number of items; Mass | Item(s); kg | Actual stock-change pieces and observed holding intersections include idle/off/repair, finite evidenced calendar life, measured kg/Item(s); kg stock unchanged. Same-asset/same-stage modeled EOL and observed disposal do not add. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined web-search portal/corpus/query/availability profile and quality with actual cohort/calendar S, from attributable platform/index/model construction through source collection, current serving and required client/support |
| starting_condition_role | Functional scope, not a zero-impact gate for existing index/platform/source content or suppliers |
| product_classification_scope | Internet-address/content search portal function84394; separate directory/database products, hosting and destination use not silently included |
| recursive_input_rule | Complete external index/query/content/cloud/network services linked once at native interfaces; stop where compatible supplier stages already include development/crawl/index/compute/client/EOL, preserve uncovered gaps |
| upstream_dataset_requirement | Actual historical/current software/index/model/content, equipment/material/energy, source/provider/network/client/treatment inventories with native units/quality/dates/stage coverage |
| disclosure | Query/response scope and zero/partial status, available-term/corpus quality, crawl/index/robots freshness distinction, historical and no-query pools, providers/source/client/post-click boundaries, terminal/support/release gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_platform | Include attributable platform/UI/algorithm/software, initial corpus/index creation, actual ranking-model training/validation only where used, data curation and ongoing revision/security/abuse detection. Historical own work uses original project resource/equipment/capital/EOL windows before separately evidenced reusable-version attribution; no initial platform per query. Complete providers replace covered own work, real beneficiaries/platforms/functions conserve. Existing/source/licensed/free material is not automatically zero; no invented lifetime query count. | unsd-cpc30-search; itu-l1410-2024 |
| boundary_crawl_index | Include actual discovery/crawl/robots fetch/parse/redirect/failure/cache handling, source retrieval/rendering/network and attributable source-server processing, feed ingestion/parsing/dedup/indexing/ranking-data refresh, replicas/backup/cache/retention and deletions. These have independent actual calendars and may occur without queries; conserve them into appropriate cohorts/availability/other outputs or explicit unresolved pools. Crawling/indexing/result serving are distinct stages in one official provider example, not a required universal architecture. | rfc9309-robots; google-search-works; itu-l1410-2024 |
| boundary_robots | RFC9309 robot rules are not access authorization. Record actual robots and page/content-index events separately: robots cache validity does not establish index-content freshness, response completeness or factual accuracy. No default crawl frequency, refresh rate, traffic/energy intensity or universal cache period is introduced by this PCR. Actual protocol failures, redirected/unused attempts and cached work stay resources, not successful queries. | rfc9309-robots |
| boundary_query_client | Include actual query interpretation/retrieval/ranking/cache lookup/aggregation/final composition/response transport, necessary client/UI/input/display/accessibility and all required support. Actual ad selection/insertion and snippet/answer/model-assisted modules are inside the declared function or disjoint proved other outputs; do not inflate organic-query counts with ad impressions or duplicate entries. If actual source-content production is material to supplied index/snippets, obtain attributable upstream records or a gap, not every entire website per query or automatic zero. | itu-l1410-2024 |
| boundary_destination | Result entries, a click and target-site consumption/attention/knowledge are not the portal reference output. Ordinary later destination reading/streaming is separately bounded downstream use, not silently attributed as query completion. Required portal-side preview/cached-page/answer functionality and crawler-induced source/network work remain primary where actually part of the promised portal scope; a post-click label cannot remove them. | unsd-cpc30-search; itu-l1410-2024 |
| boundary_supply_support | Zero-query availability, pre-query/inter-query index/content/model/platform holding, idle/standby/outage/failures and speculative prefetch remain. Complete cohorts require actual terminal outcomes and actual fulfilment/closure of all promised required support; supplier LCI substitutes resources for already fulfilled outsourcing, never closure or predicted future obligations. Cutoff/unknown/disclosure is not completion/failure; use bounded partial/period or separately labelled estimated scenarios. Legitimate modeled equipment lifetime/EOL is a separate inventory convention. | itu-l1410-2024 |
| boundary_actual_releases | Include every actually evidenced environmental release, including accidental or unauthorized discharges/emissions, irrespective of permission/compliance metadata. Treatment-bound waste and direct release are distinct; identify chemical mass and real receiving compartment/site/time atomically. Unknown mass/compartment remains unresolved, not zero or assumed freshwater. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | Portal/index/model construction and revision | required | Actual historical/current software/corpus/model/content work, provider or disjoint own | Original construction and actual current work | Per reference flow |
| platform | Search portal operation | required | Actual crawl/index/query/cloud/network/external sources and availability | All operation and sole configured portal output | 1 Item(s) |
| assets | ICT capital and EOL stages | required | Actual own/leased cohorts and uncovered freight/install/EOL stages for linked processes | Actual-date lifetime equivalents or explicit observed EOL | Per reference flow |
| user | Search-client operation | required | Actual input/browser/display/access/required support outside provider coverage | Usable endpoint response and device energy | Per reference flow |
| support | Search portal support | required | Attributable provisioning/billing/technical support/offices and maintenance | Observed work/travel/compute | Per reference flow |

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

###### Search portal platform development service (`portal_development`)

Actual complete configured portal software/architecture/UI/search implementation job, with included development/test/tool stages. Whole supplier job replaces covered own code/resources/other jobs. Historical own platform work first uses its original production windows and equipment/energy/capital/EOL, then separately evidenced finite version reuse; no new platform per query.

- Selected flow: Search portal platform development service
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
  - Lower: min(H_portal_development)
  - Upper: max(H_portal_development)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for portal_development
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Search portal revision production service (`portal_revision`)

Actual software/schema/security/ranking-pipeline revision and validation job with version/changed scope, including failed deployment/rollback. Distinguish observed current maintenance from a separately evidenced reusable new version; do not repeat full initial platform construction.

- Selected flow: Search portal revision production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Search corpus and index construction service (`search_index_creation`)

Actual defined corpus/index acquisition, ingestion or initial construction job outside complete platform/index supplier coverage. Bind corpus/version/snapshot/size and native complete stage scope; current crawl/refresh work is treated as current operation under crawl_index_refresh_attribution, not automatic repeated initial index per query.

- Selected flow: Search corpus and index construction service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Search ranking model production service (`ranking_model_production`)

Only an actual trained ranking/query-understanding model version and configured data-curation/training/evaluation job not included elsewhere. Record measured training resources and finite reuse/beneficiaries; a portal need not use such a model, and no retraining frequency or model energy factor is prescribed.

- Selected flow: Search ranking model production service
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
  - Lower: min(H_ranking_model_production)
  - Upper: max(H_ranking_model_production)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ranking_model_production
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Search portal content curation service (`search_content_curation`)

Actual manual/source/snippet/directory curation, safety/spam review or required content-support job outside complete provider scope, with exact function/period/native unit and upstream sources. Money, number of indexed pages or absence of licence fee is not an environmental factor.

- Selected flow: Search portal content curation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`


###### Passenger-car portal-production travel (`production_travel`)

Actual portal-production-project person-km with measured occupancy/routes and matched service LCI. Historic initial trips enter the original production job before portal-content attribution; current revisions use actual resources. Not annual maintenance or capital freight; supplier-included trips excluded.

- Selected flow: Passenger-car portal-production travel
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

### Process: Search portal operation (`platform`)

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

One package is1GB at exact provider edge egress layer; actual transfer includes partial/retry/prefetch where billed/physical scope does. This is not count of complete search queries.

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

Actual network handover/layer and complete route;1GB package of measured transport, not a search query. Exclude provider-included CDN/hosting/network segments and include actual fixed/mobile/satellite route stages.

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

###### Configured search portal licensing and authentication service (`licence_runtime`)

Actual reserved licence/authentication platform hour with user/concurrency scope and included stages; separate runtime from content rights price and initial software production.

- Selected flow: Configured search portal licensing and authentication service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured crawler execution service (`crawl_compute`)

Actual native configured execution hour for fetch/robots/render/parse work, including unused/failed attempts and CPU/GPU/memory/region/quality scope. Complete service stages replace included power/hardware/network; no requests-to-energy default.

- Selected flow: Configured crawler execution service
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
  - Lower: min(H_crawl_compute)
  - Upper: max(H_crawl_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for crawl_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured search-query serving service (`query_serving_hosting`)

Actual configured native serving hour/capacity, including reservation/idle and exact retrieval/ranking/composition and full lifecycle coverage. Disjoint with general cloud/own/provider resources already included; not one physical server per query.

- Selected flow: Configured search-query serving service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured external search-index availability service (`licensed_search_index`)

Only actual native hour-based index availability with defined corpus/version/freshness/capacity/quality and included acquisition/crawl/refresh/storage/history stages. A licence price is not a physical amount. Other native supplier units need their own exact configured exchange, not forced hours.

- Selected flow: Configured external search-index availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured search abuse-detection service (`search_abuse_detection`)

Actual native configured fraud/spam/automation-safety detection hour with included model/runtime/hardware stages and capacity. Preserve false/rejected/failed work and full baseline; provider/own overlapping compute or model creation is not added.

- Selected flow: Configured search abuse-detection service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured search advertising selection service (`advertising_delivery`)

Actual native ad-selection/insertion service-hour and lifecycle/resource scope outside complete portal/provider package. Ad impressions, clicks and revenue remain separate; reconcile main-query/ad shared resources and never count each ad as a completed search.

- Selected flow: Configured search advertising selection service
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
  - Lower: min(H_advertising_delivery)
  - Upper: max(H_advertising_delivery)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for advertising_delivery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### External complete search-query response service (`external_query_service`)

Only a matched native supplier unit per completed bounded query response, with corpus/quality/endpoints and included historic development/crawl/index/cache/network scope. Federated/proxy portals may replace covered own stages with the complete supplier input, never force HTTP calls or result entries into that unit. Exclude overlapping index/hosting stages and retain missing coverage gaps.

- Selected flow: External complete search-query response service
- Flow property / unit: Number of items / Item(s)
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

###### Profile-defined web search portal content supply service (`portal_service`)

Fixed output1 Item(s) for exactly one QUERY_RESPONSE or AVAILABILITY corpus/query-scope/quality. Never allocate/divide fixed output; query response, result entry, click, destination consumption and knowledge are distinct.

- Selected flow: Profile-defined web search portal content supply service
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


### Process: Search endpoint operation (`user`)

#### Inputs

##### Product flows

###### Search endpoint operation low-voltage electricity (`user_power`)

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

###### External computer monitor (`user_monitor_asset`)

Actual separate search-client display with documented panel/configuration, held dates, measured mass and shared use outside complete desktop/laptop/provider package. Integrated displays are not duplicate external monitors; required actual UI/display states included without attention assumptions.

- Selected flow: External computer monitor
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
  - Lower: min(H_user_monitor_asset)
  - Upper: max(H_user_monitor_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for user_monitor_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Computer keyboard (`keyboard_asset`)

Actual standalone search-client input device not included in complete computer/assembly/provider inventory. Measure actual configuration/mass/holding/use, allocate shared functions once and do not assume one new peripheral per query.

- Selected flow: Computer keyboard
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Computer pointing mouse (`mouse_asset`)

Actual standalone search-client input device not included in complete computer/assembly/provider inventory. Measure actual configuration/mass/holding/use, allocate shared functions once and do not assume one new peripheral per query.

- Selected flow: Computer pointing mouse
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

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

###### Waste external computer monitor (`waste_user_monitor`)

Same actual standalone monitor configuration lifecycle EOL equivalent, measured kg/Item(s) once; actual retirement/storage/treatment ledger separate, same-asset/same-stage modeled and observed disposal exclusive.

- Selected flow: Waste external computer monitor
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
  - Lower: min(H_waste_user_monitor)
  - Upper: max(H_waste_user_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_user_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste computer keyboard (`waste_keyboard`)

Same actual configuration modelled EOL equivalent with measured kg/Item(s) once; actual disposal separate and not added to modeled same-asset/stage EOL.

- Selected flow: Waste computer keyboard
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
  - Lower: min(H_waste_keyboard)
  - Upper: max(H_waste_keyboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_keyboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste computer pointing mouse (`waste_mouse`)

Same actual configuration modelled EOL equivalent with measured kg/Item(s) once; actual disposal separate and not added to modeled same-asset/stage EOL.

- Selected flow: Waste computer pointing mouse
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
  - Lower: min(H_waste_mouse)
  - Upper: max(H_waste_mouse)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_mouse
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


### Process: Search portal support (`support`)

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

###### Configured search-portal support virtual-machine service (`support_compute`)

Actual billing/helpdesk/management compute outside complete platform packages; exact VM unit/configuration.

- Selected flow: Configured search-portal support virtual-machine service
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
| allocation_lifecycle | Apply date/lifetime or actual-event attribution first to raw asset/content/capital stages, then only the still-unapplied physical sharing, then divide once by U. Already supplier-allocated/content-specific stage data is not allocated again. Track scope/driver/factor ledger at each step. Fixed portal_service is never allocated/normalized. No automatic recycling, avoided-production or substitution credit. Any treatment, avoided-production or substitution claim requires its own separately evidenced and explicitly declared scenario. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | complete query response or actual portal availability | raw query/response/terms/resource records | profile/portal/corpus/index snapshot/time/locale; normalized query/filters; requested page/set/pagination/final fields; logical request/retry/provider/shard IDs; zero/partial/truncated/error/missing status; receiving/API usability/quality evidence; cache/speculation; entries/clicks/destination separated; native availability term/calendar/rights/capacity; actual terminal/support fulfilment; index calendar/pools/annual totals | Apply profile_denominator/query_accounting with actual final scoped response and receiving/API validation or qualified sample. Record known missing shards/pages/fields; real zero results differ from partial/error, no knowledge claim. Deduplicate backend fan-out/retries/pagination within promised scope. Real homogeneous terms only, no equal month/year rights. Complete cohorts require actual terminal outcomes and required support fulfilled/closed; supplier inventory only quantifies already fulfilled outsourcing, not closure/forecast proof. Reconcile direct query and independently assigned no-query crawl/index/platform pools; gaps stay unresolved. | Item(s); s; h; octet | Every request/state/scope/rights/index change and period closure | Complete actual query cohort/native term and calendar S | Actual portal/API/client/provider/availability instances | per reference flow | Request scope/finality/receiving acceptance/missing/terms/fulfilment and conservation |
| cp_energy | all | electricity | meters/state telemetry and provider LCI | meter/topology; voltage/mix/loss; interval kWh; active/idle/off/standby; PUE components; device time states; shared functions; provider coverage | Integrate actual interval meters; unmetered state estimates need measured configuration-specific power/time evidence. Never apply a generic kWh/GB factor or infer user attention from powered time. Separate total-facility from IT meters/PUE; count each cooling/UPS component once | kWh; MJ; h | Interval or monthly plus configuration changes | Same resource windows as profile; annual totals retained | Actual sites/content work and user population | per reference flow | Meter calibration; state samples; complete meters/provider overlap map |
| cp_supplier | platform | cloud/storage/CDN/network/authentication | native contracts/counters and supplier LCI | configuration; native unit; replicas/cache layers; reserved vsvariable scope; regions; handovers/layers; actual GB/h/requests; all manufacture/use/EOL/content/user stages; supplier segments | Match actual native units and configuration/quality. Storage1GB-hour package=sum(reserved bytes*hours)/10^9; transfer1GB package=matching measured octets/10^9. Distinguish reserved/used capacity and complete-vs-disjoint baseline/variable models. Trace actual fixed/mobile/satellite access, all lifecycle stages or explicit gaps; do not expand already included segments | h; Item(s); octet; GB | Monthly and supplier/configuration changes | All profile resource windows with zero-use baseline | Actual bounded provider segments | per reference flow | Native invoices/counters and exact stage/segment/replica matrix |
| cp_content | content | platform/index/model/content construction and revision | actual original project/version/provenance/provider records | platform/software/schema/index/corpus/model/content IDs and versions; original project and current revision dates; actual development/build/test/curation/training/evaluation; source data/provenance and upstream included scope; historical own power/device/capital/EOL/travel; actual finite reuse/life and all query/API/index/licensing/other beneficiaries; calendar S and residual | Construct historical own platform/index/model/content inventory over real original project windows, including energy/device/manufacture/capital/EOL, then distinct reusable-version attribution. Complete supplier creation/feed/index jobs replace included own inputs. Current crawl/refresh/curation is measured operation, not automatic new initial corpus per query; substantial new reusable versions require stage/date/life evidence. Record actual source-content contribution or upstream gap without charging an entire site per query. All stored corpus/model/platform holding before/between queries enters complete calendar pools; unknown historic resources/life/positive allocation remains gap. | Item(s); h; kWh; kg; person-km | Every project/construction/version/beneficiary change | Historical original window distinct from current service/index calendar | Actual historical construction and all real beneficiaries | per reference flow | Project/original-version/source-data/provider LCI/device/resource and attribution ledger |
| cp_assets | assets; user | each hardware/EOL cohort | physical register and actual treatment records | uniqueID/configuration; measured stock Item(s)/kg; actual install/exit; time slices/stock changes; ongoing proof; total life hours; kg/Item(s); all uses; supplier stages; EOL mode; retirement/storage/treatment masses/dates | Use actual stock-change pieces and half-open observed holding intersection including idle/off/repair. No hypothetical year-end stock*full year. Measure mass per configuration; integrated device/components exclusive. Preserve actual retirement ledger separately from modelled lifetime EOL; use one model per cohort/stage. Add each actual extra host/access-device type as its own specific atomic row, not a combined equipment selector | Item(s); kg; h | Every install/exit/stock change; annual reconciliation | Actual resource windows with dated lifetime evidence | Actual platform/content/user devices outside suppliers | per reference flow | Registers; actual weighing/specification and life evidence; retirement/storage/treatment balance |
| cp_capital | assets | initial freight/install and EOL transport | bills of lading/install/collection records | stage/cohort; native LCI/mode; actual loads/routes/km/return legs; packaging boundary; configured jobs/hours/tools/energy; actual crew/occupancy; covered supplier stages; asset phi; EOL mode/date/carry-in-out | Require complete supplier delivery/install/EOL transport coverage or measured disjoint native stages. Road tkm vsvehicle-km and installationjob vsinstallerhour alternatives are mutually exclusive for one stage; job/hour requires exact configured service LCI. Apply capital_attribution to linked cohort; annual maintenance stays cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | Each delivery/install/haul | Actual initial stages may precede observed windows; EOL event/date bridge explicit | Linked asset/cohort stages outside supplier coverage | per reference flow | Loads/routes/occupancy and job logs; native unit/LCI/stage ledger |
| cp_cooling | platform | water/refrigerant and releases | whole-boundary meters/stores/equipment ledger | water in/out/storage; density/water fractions; evaporation/drift; actual direct-release mass/species/receiving compartment/site/time including accidents/unauthorized release; compliance separate; species; installed+store gas opening/closing; bulk/precharged-equipment in; charged-equipment out; recovered external product/waste; transfers; mixture fractions | Close whole-boundary water and installed-plus-store refrigerant balances with actual data. Internal charging/recovery transfers cancel. Factory precharge enters stock but is not second bulk purchase; charged exits and recovered bulk exports are distinct. Separate all actual direct releases from offsite treatment regardless of permission; unknown quantity/compartment remains gap, never zero/freshwater default. Unknown residual is unresolved, not assumed evaporation or fixed leakage rate | kg; m3; h | Each event plus monthly/yearly stock closure | Same resource windows; opening/closing on exact dates | Actual water-cooled/R410A systems only; other chemicals/species own cards | per reference flow | Meters; densities/composition; service/weighing and precharge/exit records; conservation checks |
| cp_fuel | platform | diesel and combustion species | fuel stock/meter and stack/engine records | opening/in/out/closing kg; actual tests/load/hours; species-specific measured mass or factors; control/engine scope; upstream included emissions Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile actual diesel burned and test/outage operation. Each direct species uses measured emission or applicable species-specific factor times actual fuel once; no carbon mass toCO2e shortcut or duplicated upstream generation Reconcile source-specific releases with the net total on the same boundary. | kg; h | Each fuel/operating event; annual closure | Same resource windows | Actual diesel generator only | per reference flow | Fuel mass balance; stack/engine/control-specific evidence |
| cp_support | support | office/management/maintenance | dated provider/work/travel records | task/configuration; compute hours; office power; actual maintenance trip mode/persons/km/occupancy; supplier inclusions; all supported functions | Attribute actual support to content/platform/user functions with complete drivers. Maintenance person-km preserves actual occupancy/route; never substitute it for initial capital freight. Own/provider complete stages mutually exclusive | h; kWh; person-km | Monthly and event based | Same profile resource windows | Attributable search-portal/support activities | per reference flow | Work/trip and supplier records; complete sharing ledger |
| cp_index | platform | crawl/index/refresh and no-query pools | actual scheduler/source/robots/index/resource records | job/corpus/snapshot/source IDs; actual discovery/fetch/robots status/redirect/error/parse/cache events; source host/render/network scope; source/index/robots timestamps separately; bytes/replicas/storage-time; successful/failed/unused refreshes; index changes/retention/deletion; measured resources; all query/availability/other beneficiaries and residual | Reconcile whole independent calendar S pipeline work to resource metering (including applicable electricity meters)/provider-native units and source/network stages, even when no query occurs. Do not infer content freshness from robots cache or query completeness from crawl success. Partition complete pipeline/corpus/replica/stage pools without duplicate historical/current or supplier/own work, then calendar_pool_reconciliation; unknown state/coverage remains gap | Item(s); h; octet; GB; kWh | Every crawl/refresh/snapshot/configuration change; period reconciliation | Whole actual crawl/index calendar S; historical initial stages separately dated | Actual pipeline/source/provider stages | per reference flow | Scheduler/status/index/version/resource logs; source/provider stage and pool reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | portal_service | Select exactly one homogeneous corpus/query scope/interface/quality profile. QUERY_RESPONSE: U=N_complete from query_accounting, one actual completed usable promised response, including genuine complete zero-result responses. It is not result-entry/click/knowledge count or every backend call. AVAILABILITY: real finite native portal-access/publication term/calendar convention with corpus/features/audience/capacity; U_i=union(valid in-force commitment intervals in observation scope)/actual complete native-term duration_i. Sum only homogeneous actual term/calendar/quality/capacity instances; month/year/event/different corpus rights are not all equal1 and calendar months need not be fixed days. Aliases/logins of one service commitment unioned; real separate services remain distinct. Zero queries/idle/outage remain promised supply while in force, actual dated suspension/cancellation differs from fault/refund. Public/free availability uses a real defined portal/publication instance and capacity, not fictional licences per visitor. Fixed portal_service stays1 Item(s). U finite>0 required for normalization; zero/unknown query completions retain full resources without a successful query-unit result, positive actual availability remains reportable under its own profile. No summing unlike profiles. | cp_function; query_accounting; actual responses/terms/intervals | Compatible positive U of selected profile | unsd-cpc30-search; itu-l1410-2024 |
| query_accounting | QUERY_RESPONSE | Before counting, specify one logical requested query transaction: corpus/index snapshot and geographic/language/time scope, query/filter/normalization, response/interface and promised bounded page/finite set/pagination/final fields. A one-page response may be a valid unit only when explicitly promised as that page; a promised multi-page/set request is complete only when all required pages/fields/status are delivered usable at the declared endpoint. Pagination/refinement follow-up counts separately only under documented new logical request/unit scope; do not count both aggregate request and its internal pages. Deduplicate retries, cache revalidation, shard/provider fan-out, repeated logs, auto-prefetch and backend speculative calls for one requested response. Genuine distinct user/API/machine-initiated completed requests may count with actual IDs and declared requester profile; not every HTTP call/keystroke/autocomplete/entry is a full query. A genuine final no-matches response for the declared corpus/filters can count once; timeout/error, known missing shard/page/required field, unclosed progressive response or abandonment is partial/failed/unresolved rather than success disguised as zero results. Log result-entry count, partial/truncated flags and final acceptance/quality evidence separately. Server HTTP success alone may not prove usable contracted response; use receiving/API validation or explicitly qualified representative sampling. Clicks, ad impressions, destination loads and user learning never increase N_complete. Cache-hit complete responses can count, while their whole index/cache/platform resources remain. If finality/completeness cannot be established, preserve the gap and no successful output claim, not invented user knowledge. | cp_function; logical requests/scope/pagination/status/receiving acceptance | Actual complete responses N_complete, not entries/clicks | unsd-cpc30-search; itu-l1410-2024 |
| scope_matching | all inventory except fixed portal_service | Declare selected profile and result_kind=complete_cohort or period_throughput with exact corpus/query scope/quality. A complete query/request/term cohort requires every member evidenced actual terminal fulfilled/failed/cancelled/expired outcome and actual fulfilment/closure of all promised required result-finalization/correction/availability/retention/other support within its scope. Supplier LCI replaces resource evidence only for already fulfilled outsourced support; procurement, inventory or forecast future work cannot prove closure. Cutoff/unknown/disclosed gap is not failure/completion. Open requests/required obligations prevent complete lifecycle claims; only bounded partial/period or separately labelled estimated scenarios, never invented future queries/resources. Legitimate modeled equipment lifetime/EOL is a separate inventory convention. Include all matched direct requests, later retries, finalization and assigned pre-query/inter-query crawl/index/platform calendar resources. Bridge cross-year opening/closing in-progress/crawl queues/index snapshots/cache/rights/support; never one-year numerator divided by multi-year cohort completions. period_throughput uses full attributed same-period resources and same-period compatible U, only a throughput mean. AVAILABILITY matches real homogeneous term/quality and includes zero-query supply; complete-term claims require actual term/support closure, otherwise bounded proportional-period scope. Keep annual/calendar basic stage-resource/output/use/idle/failure/unresolved totals. Historical construction uses original project windows then distinct finite reuse; current crawl/refresh is actual operation. Necessary client/UI/accessibility/support is primary, ordinary later third-party destination use separate. | cp_function; complete request/support/calendar-resource ledger | Matched profile resources and full-cohort/period result | itu-l1410-2024 |
| calendar_pool_reconciliation | selected search-portal profile; shared release/content/ICT calendar resources | Independently declare a finite calendar production/service scope S with actual start/end and all disjoint holding/service time slices, supported by release/retention/reservation records; it need not be a calendar year and must not be shortened to request activity. For every resource/stage pool p, include all actual holding before the first request and between requests within S: initial-content portal-release-service equivalents from content_attribution, reserved capital/capacity, storage/replicas/cache, standby/power and support. Keep direct request work separate to avoid duplication. Partition the complete pool over mutually exclusive tracked request cohorts/actual portal availability instances and actual other compatible outputs/functions using complete supported physical drivers for that pool, including its baseline (e.g. attributable reservation/capacity-time or maintained storage/availability); active bytes/time alone cannot delete baseline. For each pool and slice, Q_total_p=sum(Q_assigned_to_each_cohort_p)+Q_other_outputs_p+Q_unresolved_p. Record drivers, shares, units and boundaries so every resource portion appears exactly once; sum the slice ledger back to the full S pool. Proven other outputs require actual functional owners and driver evidence, not a bucket for unexplained target burden. For the selected actual service cohort/profile, add its assigned calendar quantities, even those predating its request entry, to its nonoverlapping direct-event and declared post-delivery resource quantities; normalize this matched total once by its selected-profile U. Zero-output pools and unsupported/zero-driver allocations stay explicit unresolved quantities: never invent future deliveries, force a year, renormalize only onto active windows, or discard idle stock. If any target-relevant pool lacks evidenced positive attribution or has unresolved quantity, full lifecycle supply normalization is unavailable even when selected-profile U>0; disclose the gap and only clearly bounded partial/period results. | cp_function; cp_content; actual calendar S; complete baseline/resource/driver ledger; all cohort/other-output IDs | Conserved calendar pools and matched disjoint cohort resource totals before normalize_service | itu-l1410-2024 |
| normalize_service | all inventory rows except portal_service | Per-reference exchange=already attributed Q_scope/U for the selected functional profile/quality/result kind. Do not apply sharing or life fraction again. Fixed portal_service remains1 Item(s), never allocated/divided. Invalid/zero U triggers unavailable normalization/manual review; do not remove annual/idle/failed burdens or create a zero-impact service. Per-item labelling does not promote a period-throughput mean to complete-cohort lifecycle or equate availability-term results to complete query responses. | profile_denominator U; attributed Q_scope | Quantity per1 Item(s) selected functional profile, quality and result kind (complete cohort, bounded period or actual availability term within declared scope) | itu-l1410-2024 |
| asset_attribution | all equipment input and hardware waste rows | Partition actual stock changes into nonoverlapping pieces j. a=max(actual holding entry,resource_window_start); b=min(actual holding exit,resource_window_end), or window_end for documented ongoing assets. overlap_h=max(0,b-a). Raw input equivalent=q_stock,j*overlap_h/L_h with finite evidenced positive total calendar life consistent with known age; include idle/off/repair. Sum disjoint windows, never duplicate overlapping cohort windows. Default modelled EOL equivalent uses same phi and measured kg/Item(s), while kg stock stays unchanged; complete treatment/retention fractions apply once. Actual retirement mass/date/storage/treatment ledger is separate. An explicitly justified observed-EOL model uses events inside its matching scope and replaces the same supplier/modelled EOL, not adds. Own/provider/assembly components exclude each other. Physical sharing then normalization each once. | cp_assets; actual dates/stock; measured mass; L_h; EOL mode | Date-supported raw equipment/EOL equivalents | itu-l1410-2024 |
| content_attribution | portal_development, search_index_creation, ranking_model_production, search_content_curation and associated own production resources; portal_revision | Assign every production job to actual initial portal/software cohort or actual current update, with disjoint stage coverage. For own initial production, first build the complete historical job inventory: measure its original project energy/work and attribute its equipment/manufacture/EOL/capital stages over that actual production window with equipment life and sharing; then treat that complete job inventory as q_complete_cohort. Do not also count those historical production assets as current release-operation assets. The two life factors concern distinct objects (production equipment service and subsequent portal-content service), each applied once. Initial raw content-stage equivalent within the declared resource window=q_complete_cohort*overlap_h/evidenced_total_content_life_h for actual released/held version slices, before still-unapplied allocation across actual query/API, index-licensing, presentation and other evidenced service channels. No infinite life, invented lifetime user/query count or zero legacy burden. Reconcile known age/withdrawal and update/version replacement, avoid allocating the same creation twice via initial job plus own work or via each rendition. Current update job resources are observed in their matched scope and not multiplied by an initial-content life factor; content-staged substantial new portal version may use a separately evidenced new cohort. Lifetime alternatives require explicit supported denominator and sensitivity; incomplete historic data remains gap. Then allocation_partition and normalize_service once. | cp_content; content stage dates/life/reuse and supplier map | Content-production resource equivalents and actual update resources | itu-l1410-2024 |
| crawl_index_refresh_attribution | actual crawl/index/refresh and portal_revision | Inventory actual discovery/robots fetching-parsing-redirect-error-cache handling, page/source retrieval/rendering, parse/dedup/index construction or refresh, snapshots/replicas/storage/deletion and query-cache warming over their whole real independent calendar S, including zero-query/no-use/failed/unused work. Separate robots status/cache age from source fetch age/index snapshot freshness: robots-cache validity is not content freshness. No default crawl/refresh rate or robots-cache duration becomes an energy driver. Current operation uses actual resource/service quantities before physical pool allocation; do not divide only by contemporaneous crawl hits or omit intervals without queries. Reusable initial portal/index/model creation is separately evidenced under content_attribution; the same construction/job is not both initial and current. Reconcile all corpus/index/query/availability/other-function beneficiaries and unresolved pools via calendar_pool_reconciliation, including attributable source-host/network work. Full provider stages replace included own stages; actual protocol-policy/permission status does not erase physical work. No invented future query count to allocate no-request indexing. | cp_index; cp_content; cp_function; actual jobs/corpus/resource ledger | Complete current crawl/index resources distinct from supported historic reuse | rfc9309-robots; itu-l1410-2024; google-search-works |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | Initial full stage quantity for cohort j times phi_j=overlap_h/L_h from asset_attribution; do not multiply a full-cohort shipment/job again by installed count. Split shared loads/jobs once by complete measured chargeable mass/volume/work drivers, then each cohort phi. Native tkm=(actual carried kg/1000)*actual attributable km only with matching LCI; vehicle-km/person-km retain actual routes/return/occupancy scope. No default mass/distance/occupancy or worker-hour factor. EOL lifetime stage uses same phi; observed-EOL hauling uses actual matching event/date with retirement/storage/haul carry-in/out bridge and no second phi. Complete supplier/treatment transport excludes overlapping own stage. Then physical allocation/normalization once; maintenance remains observed-period cp_support. | cp_capital; cohort phi/native stages | Native-unit capital and EOL stage equivalents | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | On a water-only kg basis, total release=opening water+external water in-closing water-external liquid/other water out. Each volume uses actual finite positive density times finite water mass fraction in[0,1]; kg water stays same mass basis. Separately determine vapour and droplet drift from measured/supportable observations; close all other streams/storage including chemicals water. Negative/unexplained residual is error/review, not automatic evaporation. Wastewater treatment is not direct water-to-air release. | cp_cooling; storage/density/composition and releases | Separate water-only mass flows | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | For the whole installed-equipment plus store boundary: release=opening contained mass+external bulk in+precharged equipment in-closing contained mass-external recovered product/waste out-charged equipment out-other evidenced external out. Internal equipment/store charging/recovery transfers cancel. Do not double-count factory charge as bulk purchase or charged exit as recovered export. For species s, mass_s=whole release*actual released-mixture fraction_s; fractions finite nonnegative<=1 and all actual constituents close to1 with uncertainty. Do not silently normalize away missing species or assume leakage composition equals factory blend where fractionation matters. Add other real species as separate atomic rows. Offsite reclamation/destruction emissions are not onsite leakage. | cp_cooling; complete stock/equipment/constituent ledger | Actual chemical mass by released species | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Direct species mass is measured stack mass or actual diesel burned*applicable engine/load/control-specific kg species/kg diesel factor, once. Preserve fuel tests/outages; factor uncertainty/units and any carbon-toCO2 conversion evidence are required. No invented universal combustion factors or duplicate upstream electricity generation emissions. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_fuel; actual burn and species evidence | Separate direct emission mass | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | functional profile and annual/cohort results | Complete reference qualifiers, corpus/query-scope/quality/profile, actual complete response or homogeneous availability term and U. Complete zero-result response differs from entries/clicks/knowledge; zero-query availability remains. Full annual resources/failed/in-progress/idle/crawl/index pools conserve; open members/support or relevant unresolved pool blocks full lifecycle. | cp_function; cp_index; profile_denominator; query_accounting; scope_matching; calendar_pool_reconciliation |
| dq_resources | query response scope/finality and index work | Evidence promised query/page/set/pagination/fields, actual zero/partial/error/missing and receiving acceptance. Keep logical query/backend calls/entries/clicks distinct. Robots cache/source/index freshness differ; no-query crawl/build/refresh retains resources. Availability/coverage/relevance/user learning do not prove each other. | cp_function; cp_index; actual scope/response/index/quality/resource logs |
| dq_content | content/software production | Content original/update/format/channel stages have no overlap and no automatic legacy-zero. Evidenced life/reuse/withdrawal matches actual version age and holding; missing historical resources/forecast life uncertainty is explicit sensitivity. | cp_content; supplier/project and version ledger |
| dq_hardware | devices/capital/EOL | Actual stock-change time pieces, measured mass, total calendar life and stage coverage support hardware and freight/install/EOL values. Empty date intersections are valid zero overlap; actual entry/exit dates remain ordered. Distinguish modelled lifetime waste from observed handling and storage carry-in/out. | cp_assets; cp_capital; actual register/haul/treatment |
| dq_supplier | provider/user overlap | Each stage has one owner/native unit and exact included resources; complete services replace included hardware/power/content/user/EOL, uncovered segments remain gaps. Retain fixed capacity and actual search-client input/browser/display/required support in the primary scope and separately declared optional later behaviour; unknown user attention remains explicit. | cp_supplier; cp_energy; full supplier matrix |
| dq_identity | identities/quantity uncertainty | Exact reference and nonverified flow identities remain unresolved until direct confirmation. Count/energy support is not service applicability or scientific approval. Do not invent category-wide amounts/lives/user-attention rates; specific actual studies must disclose measured amounts, uncertainty, calibration and representativeness. | Manifest gaps; actual records and identity receipts outside canonical content |
| dq_actual_releases | actual releases and compartments | Actual evidenced species/amount/receiving compartment is included even if accidental or unauthorized; permission/compliance separate. Reconcile treatment-bound waste versus actual direct release, instantiate known releases atomically, keep unknown mass/compartment as gap rather than zero/freshwater, and resolve before complete coverage claim. | cp_cooling; actual meters/stock/event/recipient records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_profile | One corpus/query-scope/quality/profile and compatible positive U; QUERY_RESPONSE is complete usable finite promised response, genuine zero results not one entry, missing page/shard/field not zero success; AVAILABILITY homogeneous actual native term. Fixed portal_service1 Item(s). Complete cohort requires each member actual terminal outcome and actual required-support fulfilment/closure; supplier LCI only already fulfilled resources, not closure/forecast evidence, legitimate modeled equipment lifetime/EOL separate. Otherwise bounded partial/period or labelled estimate, no invented future query/knowledge. | unsd-cpc30-search; itu-l1410-2024 |
| validation_conservation | Reconcile resources/versions, recipient/range/duplicate counters, cohort temporal bridge, supplier stage matrix, complete sharing drivers, calendar_pool_reconciliation equality and stock/water/species mass balances. Relevant unresolved calendar pools block complete lifecycle delivery results, including when selected-profile U is positive; an unproven other-output bucket cannot hide target-applicable baseline. Do not add both ends of transfer or included supplier/assembly stages. | itu-l1410-2024; rfc9309-robots; rfc9111-cache |
| validation_numeric | All amounts, dates/durations, powers, loads, counters, lives, weights, densities and factors must be finite; quantities/weights nonnegative; every used denominator U,L_h,actual full native-term duration,clock/time-unit conversion,total sharing driver, conversion density or intensity counter is strictly positive. Fractions are finite in[0,1]; complete species/destination mixtures close to1. Invalid negative residuals, missing measurements, unmatched unit/temporal scopes or unknown denominators trigger error/manual review. Empty date overlap may be zero without deleting valid annual/idle resources. | itu-l1410-2024; rfc9309-robots; rfc9111-cache |
| validation_scope | All physical extra devices/fuels/chemicals/media and constituents are specific atomic exchanges if actually present; omission is evidenced, not assumed from illustrative inventory. Official low-voltage flow only for actual compatible end-use supply. No invented UUID, range, generic intensity, completed-query, user-knowledge-success or scientific-approval claim. Actual evidenced releases cannot be filtered by permission/compliance; unknown mass or receiving compartment stays unresolved, never zero/freshwater. | itu-l1410-2024; rfc9309-robots; rfc9111-cache |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024; rfc9309-robots; rfc9111-cache |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Profile-specific web-search-portal content inventory including historical/current platform/index/client/support lifecycle |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching corpus/query/page-scope/interface/quality/profile, actual term and cohort/calendar; optional target consumption separately bounded |
| excluded_use | Universal per-link/click/knowledge impact, undefined complete-web search, unlike query/availability equivalence or omitted crawl/index/support pools |
| required_metadata | All reference qualifiers, query scope/finality/zero/missing evidence, historical and no-request pools, robots/source/index freshness, provider/client/source boundaries |
| required_quality_disclosure | Unknown receiver/completeness/index/history/provider allocation, unresolved pools/support/identities, actual releases/compartments and uncertainty |
| update_trigger | Corpus/index/snapshot/query/quality/profile/term/UI/model/crawl/refresh/ad/provider/device/resource/evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-search | official_guidance | UNSD CPC3.0 Explanatory Notes30June2025,printed442,84394; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full searchable Internet-address/content portal category, no LCA quantity/quality/coverage factor |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service where applicable, actual use and software/ICT/user lifecycle/allocation. Query/term/calendar/corpus/history/closure implementations are author methods requiring foreground evidence, not prescribed search factors |
| rfc9309-robots | standard | IETF RFC9309 Robots Exclusion Protocol,September2022,1,2.1,2.3–2.4,3; https://www.rfc-editor.org/rfc/rfc9309.txt | Conditional robots fetch/rules/redirect/error/cache technical work and non-authorization/security context; not index freshness, crawl rate or energy factor |
| google-search-works | handbook | Google Search Central In-depth guide to how Google Search works,page last-updated2025-12-18,snapshot2026-12-07,crawling/indexing/serving sections; https://developers.google.com/search/docs/fundamentals/how-search-works | Only one official provider example separating crawling, indexing and result serving; not universal architecture/coverage/algorithm or quantity/LCA default |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional cache/partial/validator context only, no cache-hit zero lifecycle or query/user-success proof |
