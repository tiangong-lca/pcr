---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-books
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-line books

## 1. Scope and Applicability

This PCR covers the complete online-book category in `unsd-cpc30-books`, including school textbooks, general reference books, atlases and other books of maps or charts, dictionaries and encyclopedias. Maps/charts belong here in a book/publication context; do not classify every independent online map, graphic, database or search result as a book. Newspapers/periodicals, independent directories/databases, standalone audio/video/software and physical printed books are separate products. An evolving dictionary or encyclopedia is not excluded merely because it uses a database: establish the actual publication/editorial product and version/time scope. Mixed products require documented component boundaries.

Cover actual browser reading, web-based reference consultation, packaged or multi-resource download, fixed/reflowable layout, PDF/EPUB/HTML or other real formats, paid/free/open access, individual/site/library licences, rental/subscription and single-purchase delivery. EPUB is conditional technical evidence, not the definition of all books. A complete work, volume/edition, explicitly licensed portion and incomplete preview are different content extents. Alternative formats/renditions or multiple HTTP requests for the same content do not create additional works. Include attributable illustrations, maps, fonts, scripts, accessibility resources and embedded/remote media required by the declared publication; unrelated outward links are outside that content package and disclosed.

Supply/rights, successful delivery and actual reading are different functions. Do not invent annual entitlements for a one-off download, infer reading from receipts, assume a whole book was read, or assume a cached/offline copy has zero burden. Keep failures, retries, previews, prefetch, cache fill/refresh/eviction, idle/standby and service outages. The lifecycle includes content origination and updates, publication conversion/software, origin/storage/CDN, actual access/transport networks and user equipment/use, with supplier coverage reconciled once. Existing, reused, public-domain or royalty-free content is not automatically burden-free.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-books |
| classification_refs | CPC3.0 84311 On-line books; category context does not establish an accepted mapping |
| covered_products | Online books including school textbooks, general reference books, atlases and books of maps/charts, dictionaries and encyclopedias; actual access and download modes |
| excluded_products | Independent online maps/graphics outside a book; newspapers/periodicals; unrelated databases/directories/search results; standalone audio/video/software; physical printed-book supply |
| representative_product | One profile-defined online-book supply unit with explicit work/edition/content extent, quality, rights or delivery endpoint and use scenario |
| production_route | Origination/update and digital publication production through origin/storage/cache/CDN/network and actual user rendering/offline use; own resources or disjoint complete suppliers |
| market_state | Traceable licensed or open online publication, with actual access conditions and content/version scope; not a file extension, price or inferred reading outcome |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the explicitly defined online-book publication service in exactly one declared functional profile |
| How much | One profile unit: actual-duration access entitlement, completed delivery of specified content, or declared-duration open publication availability; profiles never add or substitute for one another |
| How well | Defined title/work/volume/edition or versioned reference content, licensed portion/fullness, language/layout/accessibility, usable resources, permitted users/concurrency, endpoint and quality; dissimilar profiles/qualities are separate datasets |
| How long or cycle | Actual contractual duration T for access; actual successful delivery event and associated resource observation scope for delivery; actual declared T for open availability. T is not automatically a year. Retain annual service/usage report where applicable. |
| reference_flow_link | book_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Profile-defined online book supply service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile ID; complete work/volume/edition or explicit licensed portion; version/update interval and resource manifest; format/renditions; language/layout/accessibility and functional quality; actual rights/duration T or delivery acceptance endpoint; user/site/library concurrency and audience; observation dates/timezone; annual service/usage and zero-use report; successful/partial/failed/retry/cache/preload events; data layer/byte scope; actual user/offline-use scenario; content-production and software boundary; supplier/native unit/lifecycle overlaps; asset dates/lives/mass and EOL mode; allocation and uncertainty |

The Count unit is a configured service-package count, not a page, byte, reader or proof of reading. One fixed output book_service remains1 Item(s). Select one normative profile below before calculation; the same Item(s) does not make different profiles comparable. A single-sale contract can supply a delivery profile without any subscription. For annual access/open supply, T is the actual declared annual duration; otherwise retain the real T, never fabricate annual rights. ITU-T L.1410 clauses7.2.2.3–7.2.2.4 support annual service use where applicable and additional specific units, not a mandatory one-book or one-download unit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| configured_reference | book_service and all inventory | Number of items | Item(s) | Exactly one selected profile/quality/content scope per dataset; fixed reference output1 Item(s). All other exchanges are per reference flow with the matching explicit U denominator. |
| observation_windows | all profiles/resources | Time | h | Define each actual observation window W=[start,end) with timestamps/timezone and positive duration H. Use disjoint annual/resource slices; delivery cohorts retain their complete declared multi-window scope. Historical initial-production resources use their original project windows before content-lifetime attribution, not a fictional current-year production event. |
| content_identity | supply and delivery ledger | Publication identity | version; resource ID | Record full work/volume/edition or licensed portion and its versioned required resources. Alternative formats, range requests, retries and duplicate observations do not multiply the work. Previews never silently become full-work outputs. |
| traffic_units | actual transfers | Data quantity | octet; GB | Fix layer, headers/compression, sender/receiver handover and direction. GB=10^9 eight-bit bytes; GiB=2^30bytes. Do not add two observations of one transfer; separate content bytes from wire/control/attempt traffic. |
| electrical_units | measured electricity | Energy | MJ | MJ=3.6*kWh. Meter boundary and supplier electricity/loss coverage govern; no duplicate UPS/cooling or included grid losses. |
| electricity_identity | platform_power, creation_power, user_power, support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; actual below1kV end-use consumption mix only with compatible place/year/mix/delivery-loss scope. Other voltage requires a separate verified flow. |
| asset_units | equipment/capital/EOL | Number of items; Mass | Item(s); kg | Observe actual in-service/holding dates including idle/off/repair. Measured kg/Item(s) converts count to EOL mass; kg stock stays on the same mass basis. Modelled lifecycle EOL and actual-year physical waste are distinct models/ledgers. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined content/work/version/rights or delivery profile and actual observation/use scenario, from content origination/update through user access/rendering and retained/offline use |
| starting_condition_role | Functional starting condition, not a zero-burden gate for inherited content/equipment or external providers |
| product_classification_scope | Entire online-book category; maps/charts in book/publication context; no file-format restriction or automatic inclusion of unrelated content |
| recursive_input_rule | Link purchased book/content/hosting/CDN/network stages at exact handovers; stop expansion where a compatible complete supplier dataset already includes those stages; do not re-add them |
| upstream_dataset_requirement | Actual content/software production, equipment/material/energy, provider access/storage/delivery and treatment inventories with exact native unit/quality/lifecycle coverage; uncovered stages remain gaps |
| disclosure | Functional profile/U, content/format/remote resources, rights/endpoint, actual use and annual scenario, content/ICT/user lifecycles, supplier matrix, allocation, omissions and uncertainty |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_content | Include attributable original writing/editing, reference/cartographic research and artwork, translation/digitization/typesetting/accessibility, software/DRM production and actual updates as relevant. Existing public-domain/licensed content is not zero merely because purchase price is zero. Use supplier full content production or disjoint own inputs; shared print/other-language/format/channel work is allocated once with complete scope. Unknown historic creation stays a disclosed gap/sensitivity, not invented hours. | itu-l1410-2024; unsd-cpc30-books |
| boundary_ict | Include origin/replica/backup/archive retention, storage, CDN and cache, authentication/payment/licensing, network access/transport, required user devices/rendering/offline storage/reading, power/cooling/backup, manufacture/delivery/installation/maintenance and EOL. Actual additional devices/materials/fuels/chemicals/emissions require separate atomic cards; no default architecture. Physical user printing is an explicitly separate actual-use scenario including paper/ink/printer stages, never an assumed reading mode. | itu-l1410-2024 |
| boundary_resource | Publication scope follows actual required resource/version manifest. For EPUB include necessary container and remote publication resources; outward linked unrelated web pages are not automatically part of the publication. Other formats require equivalent actual completeness criteria, not forced EPUB structure. | w3c-epub33 |
| boundary_supply | Retain reservation/availability, failed/partial/corrupt requests, retries, speculative prefetch and refresh/eviction, cache operation, zero-use and outages. A cache hit reduces particular origin work only where observed; it does not remove cache/server/network/user lifecycle. HTTP200/206/304 or transport receipt alone cannot establish whole publication delivery or human reading. | rfc9111-cache; itu-l1410-2024 |
| boundary_supplier | Either use a complete native supplier stage or expand its resource inventory, not both. Separate baseline reserved compute/storage/network and variable work only when physically disjoint and complete; empty traffic does not eliminate baseline. Provider-included CDN/origin/network/user/content/EOL must be marked. Missing provider stages, including actual satellite space/launch/ground or mobile access, require supplementation or a disclosed gap rather than zero. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | Content origination and publication production | required | Actual content/updates/software stage; own resources or disjoint supplier production | Initial content, annual updates and conversion | Per reference flow |
| platform | Origin, storage and content delivery | required | Actual origin/cache/cloud/network supply outside supplier-included stages | Operation and fixed configured service output | 1 Item(s) |
| assets | ICT capital and EOL stages | required | Actual own/leased cohorts and uncovered freight/install/EOL stages for linked processes | Actual-date lifetime equivalents or explicit observed EOL | Per reference flow |
| user | User access and rendering | required | Actual reading-system/access devices and observed/scenario use outside supplier packages | Device/calendar attribution and online/offline power | Per reference flow |
| support | Publishing service support | required | Attributable provisioning/billing/technical support/offices and maintenance | Observed work/travel/compute | Per reference flow |

### Process: Content origination and publication production (`content`)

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

###### Online book origination and editorial production service (`initial_content`)

Configured whole-content production job: writing/research/editorial/illustration/cartography only as actually covered. Alternative disjoint stage inputs and own resources replace covered work, not add. Initial edition cohort is lifetime-attributed by content_attribution.

- Selected flow: Online book origination and editorial production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Online book editorial update production service (`update_content`)

Actual versioned update job during observation scope; disjoint from original edition and other purchased content stages. Ongoing dictionary/encyclopedia revisions retain timestamps/resources.

- Selected flow: Online book editorial update production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Book cartographic artwork production service (`cartographic_content`)

Only actual book/atlas cartographic stage not inside complete content job; primary geographic-data capture/licensing and artwork lifecycle coverage documented, no assumed per-map count.

- Selected flow: Book cartographic artwork production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Digital book conversion and accessibility production service (`publication_conversion`)

Actual configured format/accessibility conversion, OCR/digitization/typesetting or remediation job with exact scope. Multiple formats share underlying production once.

- Selected flow: Digital book conversion and accessibility production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Online book reading-system software development service (`software_creation`)

Attributable application/DRM/accessibility software development job, separate from runtime compute and generic platform-included software. Actual versions/reuse/life and device execution boundary are retained.

- Selected flow: Online book reading-system software development service
- Flow property / unit: Number of items / Item(s)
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

One package is1GB at exact provider edge egress layer; actual transfer includes partial/retry/prefetch where billed/physical scope does. This is not count of completed books.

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

Actual network handover/layer and complete route;1GB package of measured transport, not a book. Exclude provider-included CDN/hosting/network segments and include actual fixed/mobile/satellite route stages.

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

###### Configured digital book licensing and authentication service (`licence_runtime`)

Actual reserved licence/authentication platform hour with user/concurrency scope and included stages; separate runtime from content rights price and initial software production.

- Selected flow: Configured digital book licensing and authentication service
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

###### Profile-defined online book supply service (`book_service`)

Fixed output for the one explicitly selected profile/content/quality. Access/open-duration or successful-delivery U is not a second co-product.

- Selected flow: Profile-defined online book supply service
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

###### Rack-mounted publication server (`server_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Rack-mounted publication server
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

###### Waste rack-mounted publication server (`waste_server`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste rack-mounted publication server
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


### Process: User access and rendering (`user`)

#### Inputs

##### Product flows

###### User online/offline low-voltage electricity (`user_power`)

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

###### Electronic book reader (`ereader_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Electronic book reader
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

###### Waste electronic book reader (`waste_ereader`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste electronic book reader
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
  - Lower: min(H_waste_ereader)
  - Upper: max(H_waste_ereader)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ereader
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


### Process: Publishing service support (`support`)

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

###### Configured publishing support virtual-machine service (`support_compute`)

Actual billing/helpdesk/management compute outside complete platform packages; exact VM unit/configuration.

- Selected flow: Configured publishing support virtual-machine service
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
| allocation_partition | Subdivide direct work/meter/provider stages first. For each remaining homogeneous pool p and each mutually exclusive temporal slice, f_p=driver_target/sum(driver_all_functions) with a complete compatible physical denominator; Q_attributed=sum(raw_Q_p*f_p). Keep active/load-dependent and reserved/idle baseline pools distinct. Device active time, storage byte-hours, measured CPU/work, reserved capacity and packet traffic apply only to physically related pools, not one universal byte factor. Retain all other works/services/users/formats/channels in denominator. DELIVERY also applies calendar_pool_reconciliation to the complete declared calendar pool, including pre-request/inter-request holding, before cohort normalization; request-active windows never replace that calendar pool. No price-based free=zero assumption; justified fallback economic shares require sensitivity. | itu-l1410-2024 |
| allocation_lifecycle | Apply date/lifetime or actual-event attribution first to raw asset/content/capital stages, then only the still-unapplied physical sharing, then divide once by U. Already supplier-allocated/book-specific stage data is not allocated again. Track scope/driver/factor ledger at each step. Fixed book_service is never allocated/normalized. No automatic recycling/avoided-printing credit; treatment model and substitution claims are separately evidenced. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | configured book service | licence/publication/transaction records | profile; work/volume/version/portion; resource manifest/hash; formats; rights/recipient/concurrency; T; timestamps/timezone; cohort entry/cutoff; calendar scope S and time slices; pool/stage IDs; all mutually exclusive cohorts/other outputs; baseline drivers and unallocated residual; acceptance endpoint; all attempts/ranges/304/cache/preload; annual usage; consented use evidence | Choose exactly one profile using profile_denominator. Actual access rights differ from publication availability; permanent/unknown-term purchase does not invent annual entitlement. Match resources and U to complete same profile/cohort scope. Independently define calendar S from actual publication holding/service records, not request timestamps; measure all pre-request/inter-request baseline and reconcile its allocation to cohorts/other outputs/residual with calendar_pool_reconciliation. Prove required resources usable/accepted, not just HTTP status. Preserve annual totals and zero-use/failed/in-progress ledgers | Item(s); h; octet | Every contract/version/request event; annual reconciliation | Actual W slices and complete declared delivery cohort horizon | Declared publication/profile and intended recipients | per reference flow | Contracts/configuration; version/resource hashes; receiving validation; raw logs and boundary-in-progress bridge |
| cp_energy | all | electricity | meters/state telemetry and provider LCI | meter/topology; voltage/mix/loss; interval kWh; active/idle/off/standby; PUE components; device time states; shared functions; provider coverage | Integrate actual interval meters; unmetered state estimates need measured configuration-specific power/time evidence. Never apply a generic kWh/GB factor or infer reading from powered time. Separate total-facility from IT meters/PUE; count each cooling/UPS component once | kWh; MJ; h | Interval or monthly plus configuration changes | Same resource windows as profile; annual totals retained | Actual sites/content work and user population | per reference flow | Meter calibration; state samples; complete meters/provider overlap map |
| cp_supplier | platform | cloud/storage/CDN/network/authentication | native contracts/counters and supplier LCI | configuration; native unit; replicas/cache layers; reserved vsvariable scope; regions; handovers/layers; actual GB/h/requests; all manufacture/use/EOL/content/user stages; supplier segments | Match actual native units and configuration/quality. Storage1GB-hour package=sum(reserved bytes*hours)/10^9; transfer1GB package=matching measured octets/10^9. Distinguish reserved/used capacity and complete-vs-disjoint baseline/variable models. Trace actual fixed/mobile/satellite access, all lifecycle stages or explicit gaps; do not expand already included segments | h; Item(s); octet; GB | Monthly and supplier/configuration changes | All profile resource windows with zero-use baseline | Actual bounded provider segments | per reference flow | Native invoices/counters and exact stage/segment/replica matrix |
| cp_content | content | origination/update/conversion/software | dated creative/editorial/project and provider records | work/edition/version/resource IDs; initial/update job dates; writing/research/cartography/artwork/translation/digitization/accessibility/software scope; own work/energy/device/travel; supplier native job; print/format/language/channel reuse; actual holding/release/withdrawal; evidenced total life; edition-service calendar S; all cohort/other-output drivers; content-pool reconciliation; shares | Inventory actual own resource stages or complete supplier jobs, not royalty price or labour-hours as an environmental factor. Separate initial content/software cohort from current update jobs; apply content_attribution with actual life/reuse evidence. Create the edition-service resource pool over all actual declared S intervals, including pre-request/inter-request holding; map it to disjoint cohorts/other outputs with calendar_pool_reconciliation, never only to request-active time. Shared print/other channels remain in complete drivers; unknown historic creation is a gap. Future changes/withdrawal uncertainty require scenarios, no infinite life or assumed book count | configured Item(s); h; kWh; kg | Each edition/update/production job | Initial creation may precede observed use; record actual dates and life separately | Actual content and reading-system software production | per reference flow | Project logs; supplier complete-job LCI; measured resources; version/change and multi-channel allocation ledger |
| cp_assets | assets; user | each hardware/EOL cohort | physical register and actual treatment records | uniqueID/configuration; measured stock Item(s)/kg; actual install/exit; time slices/stock changes; ongoing proof; total life hours; kg/Item(s); all uses; supplier stages; EOL mode; retirement/storage/treatment masses/dates | Use actual stock-change pieces and half-open observed holding intersection including idle/off/repair. No hypothetical year-end stock*full year. Measure mass per configuration; integrated device/components exclusive. Preserve actual retirement ledger separately from modelled lifetime EOL; use one model per cohort/stage. Add each actual extra host/access-device type as its own specific atomic row, not a combined equipment selector | Item(s); kg; h | Every install/exit/stock change; annual reconciliation | Actual resource windows with dated lifetime evidence | Actual platform/content/user devices outside suppliers | per reference flow | Registers; actual weighing/specification and life evidence; retirement/storage/treatment balance |
| cp_capital | assets | initial freight/install and EOL transport | bills of lading/install/collection records | stage/cohort; native LCI/mode; actual loads/routes/km/return legs; packaging boundary; configured jobs/hours/tools/energy; actual crew/occupancy; covered supplier stages; asset phi; EOL mode/date/carry-in-out | Require complete supplier delivery/install/EOL transport coverage or measured disjoint native stages. Road tkm vsvehicle-km and installationjob vsinstallerhour alternatives are mutually exclusive for one stage; job/hour requires exact configured service LCI. Apply capital_attribution to linked cohort; annual maintenance stays cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | Each delivery/install/haul | Actual initial stages may precede observed windows; EOL event/date bridge explicit | Linked asset/cohort stages outside supplier coverage | per reference flow | Loads/routes/occupancy and job logs; native unit/LCI/stage ledger |
| cp_cooling | platform | water/refrigerant and releases | whole-boundary meters/stores/equipment ledger | water in/out/storage; density/water fractions; evaporation/drift; species; installed+store gas opening/closing; bulk/precharged-equipment in; charged-equipment out; recovered external product/waste; transfers; mixture fractions | Close whole-boundary water and installed-plus-store refrigerant balances with actual data. Internal charging/recovery transfers cancel. Factory precharge enters stock but is not second bulk purchase; charged exits and recovered bulk exports are distinct. Separate direct releases from offsite treatment. Unknown residual is unresolved, not assumed evaporation or fixed leakage rate | kg; m3; h | Each event plus monthly/yearly stock closure | Same resource windows; opening/closing on exact dates | Actual water-cooled/R410A systems only; other chemicals/species own cards | per reference flow | Meters; densities/composition; service/weighing and precharge/exit records; conservation checks |
| cp_fuel | platform | diesel and combustion species | fuel stock/meter and stack/engine records | opening/in/out/closing kg; actual tests/load/hours; species-specific measured mass or factors; control/engine scope; upstream included emissions Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile actual diesel burned and test/outage operation. Each direct species uses measured emission or applicable species-specific factor times actual fuel once; no carbon mass toCO2e shortcut or duplicated upstream generation Reconcile source-specific releases with the net total on the same boundary. | kg; h | Each fuel/operating event; annual closure | Same resource windows | Actual diesel generator only | per reference flow | Fuel mass balance; stack/engine/control-specific evidence |
| cp_support | support | office/management/maintenance | dated provider/work/travel records | task/configuration; compute hours; office power; actual maintenance trip mode/persons/km/occupancy; supplier inclusions; all supported functions | Attribute actual support to content/platform/user functions with complete drivers. Maintenance person-km preserves actual occupancy/route; never substitute it for initial capital freight. Own/provider complete stages mutually exclusive | h; kWh; person-km | Monthly and event based | Same profile resource windows | Attributable publishing/support activities | per reference flow | Work/trip and supplier records; complete sharing ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | book_service | Choose exactly one profile and retain its ID/quality in all rows. ACCESS: one actual licence/recipient/site service instance for explicitly agreed finite T hours; U=sum(unioned valid entitlement hours in scope)/T, with aliases/logins deduplicated and actual separate licences distinct. Fault/idle/off/zero reading remains in valid entitlement; only dated true contractual cancellation/suspension changes it. Permanent/unknown-term purchase cannot use invented T/year; use its explicit one-time delivery/supply object or a separately evidenced finite access arrangement. OPEN_AVAILABILITY: one named publication/version and explicit endpoint/audience/capacity available for declared finite T; U=sum(actual published-supply intervals)/T within scope; this is publication supply, not fictional user licences or readers. Record outages separately under declared availability quality; do not silently delete still-in-force promised supply. DELIVERY: one intended recipient transaction for complete declared work/volume/version or licensed portion, accepted/usable at the declared endpoint; U=N_complete from the matched complete cohort. Count once per logical promised delivery, union same-version ranges/resources with integrity/strong-validator evidence. Retries/multiple formats/304/duplicates/previews do not automatically add complete deliveries. A legitimately separately contracted repeated delivery must have a separate declared transaction. For every profile U finite>0 is required to normalize; U=0/unknown retains total inventory and no successful unit result. Profiles and contents are not summed or compared merely because Count unit matches. | cp_function; T; rights/resource/transaction logs | Matched profile U, not reading count | unsd-cpc30-books; w3c-epub33; rfc9111-cache; itu-l1410-2024 |
| scope_matching | all inventory except fixed output | ACCESS/OPEN resource windows and supply intervals must match. DELIVERY uses a declared submitted-request cohort with cutoff and completion/quality rules and all its direct request-event resources from entry through declared failure/completion deadline, including subsequent retries plus declared post-delivery support/retention/offline-use scenario; sum matching annual slices where it crosses years. Add the cohort share of the independently declared complete calendar publication/resource pool through calendar_pool_reconciliation, including before/between requests; direct-event windows are not the total lifecycle resource window. Never divide one-year resources by a cohort success count completed with other-year resources. Preserve opening/closing work-in-progress, carry-in/out retries, retained cached copies and future-support scope. If full cohort resources cannot be established, label the result only as a same-period completed-event throughput average with explicit unfinished-work boundary, never as full-cohort/single-event lifecycle footprint. For every initial-content cohort, use only the complete declared edition-service calendar S, including before/between requests, not its creation window or request-active time, for this second content-life factor. Its content-equivalent quantity enters the calendar pool before disjoint cohort allocation, without a second content-life factor. Annual total service/function resources, profile outputs, attempts/completions, reserved/idle capacity and observed/scenario use are retained even with zero successful delivery/use. Unknown post-delivery reading is not silently zero or assumed completion; bound scenarios separately. | cp_function; full temporal event/resource ledger | Consistent resource scope and annual reports | itu-l1410-2024; rfc9111-cache |
| calendar_pool_reconciliation | DELIVERY; shared publication/content/ICT calendar resources | Independently declare a finite calendar production/service scope S with actual start/end and all disjoint holding/service time slices, supported by publication/retention/reservation records; it need not be a calendar year and must not be shortened to request activity. For every resource/stage pool p, include all actual holding before the first request and between requests within S: initial-content edition-service equivalents from content_attribution, reserved capital/capacity, storage/replicas/cache, standby/power and support. Keep direct request work separate to avoid duplication. Partition the complete pool over mutually exclusive tracked request cohorts and actual other compatible outputs/functions using complete supported physical drivers for that pool, including its baseline (e.g. attributable reservation/capacity-time or maintained storage/availability); active bytes/time alone cannot delete baseline. For each pool and slice, Q_total_p=sum(Q_assigned_to_each_cohort_p)+Q_other_outputs_p+Q_unresolved_p. Record drivers, shares, units and boundaries so every resource portion appears exactly once; sum the slice ledger back to the full S pool. Proven other outputs require actual functional owners and driver evidence, not a bucket for unexplained target burden. For a delivery cohort, add its assigned calendar quantities, even those predating its request entry, to its nonoverlapping direct-event and declared post-delivery resource quantities; normalize this matched total once by its N_complete. Zero-output pools and unsupported/zero-driver allocations stay explicit unresolved quantities: never invent future deliveries, force a year, renormalize only onto active windows, or discard idle stock. If any target-relevant pool lacks evidenced positive attribution or has unresolved quantity, full lifecycle delivery normalization is unavailable even when N_complete>0; disclose the gap and only clearly bounded partial/period results. | cp_function; cp_content; actual calendar S; complete baseline/resource/driver ledger; all cohort/other-output IDs | Conserved calendar pools and matched disjoint cohort resource totals before normalize_service | itu-l1410-2024 |
| normalize_service | all inventory rows except book_service | Per-reference exchange=already attributed Q_scope/U for the exactly selected profile. Do not apply sharing or life fraction again. Fixed book_service remains1 Item(s), never allocated/divided. Invalid/zero U triggers unavailable normalization/manual review; do not remove annual/idle/failed burdens or create a zero-impact service. | profile_denominator U; attributed Q_scope | Quantity per1 Item(s) selected profile | itu-l1410-2024 |
| asset_attribution | all equipment input and hardware waste rows | Partition actual stock changes into nonoverlapping pieces j. a=max(actual holding entry,resource_window_start); b=min(actual holding exit,resource_window_end), or window_end for documented ongoing assets. overlap_h=max(0,b-a). Raw input equivalent=q_stock,j*overlap_h/L_h with finite evidenced positive total calendar life consistent with known age; include idle/off/repair. Sum disjoint windows, never duplicate overlapping cohort windows. Default modelled EOL equivalent uses same phi and measured kg/Item(s), while kg stock stays unchanged; complete treatment/retention fractions apply once. Actual retirement mass/date/storage/treatment ledger is separate. An explicitly justified observed-EOL model uses events inside its matching scope and replaces the same supplier/modelled EOL, not adds. Own/provider/assembly components exclude each other. Physical sharing then normalization each once. | cp_assets; actual dates/stock; measured mass; L_h; EOL mode | Date-supported raw equipment/EOL equivalents | itu-l1410-2024 |
| content_attribution | initial_content, cartographic_content, publication_conversion, software_creation and associated own production resources; update_content | Assign every production job to actual initial edition/software cohort or actual current update, with disjoint stage coverage. For own initial production, first build the complete historical job inventory: measure its original project energy/work and attribute its equipment/manufacture/EOL/capital stages over that actual production window with equipment life and sharing; then treat that complete job inventory as q_complete_cohort. Do not also count those historical production assets as current publication-operation assets. The two life factors concern distinct objects (production equipment service and subsequent content-edition service), each applied once. Initial raw annual content-stage equivalent=q_complete_cohort*overlap_h/evidenced_total_content_life_h for actual released/held version slices, before still-unapplied allocation across print/digital/format/language/users/profiles. No infinite life, invented lifetime reader/download count or zero legacy burden. Reconcile known age/withdrawal and update/version replacement, avoid allocating the same creation twice via initial job plus own work or via each rendition. Current update job resources are observed in their matched scope and not multiplied by an initial-edition life factor; content-staged substantial new edition may use a separately evidenced new cohort. Lifetime alternatives require explicit supported denominator and sensitivity; incomplete historic data remains gap. Then allocation_partition and normalize_service once. | cp_content; content stage dates/life/reuse and supplier map | Content-production resource equivalents and actual update resources | itu-l1410-2024 |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | Initial full stage quantity for cohort j times phi_j=overlap_h/L_h from asset_attribution; do not multiply a full-cohort shipment/job again by installed count. Split shared loads/jobs once by complete measured chargeable mass/volume/work drivers, then each cohort phi. Native tkm=(actual carried kg/1000)*actual attributable km only with matching LCI; vehicle-km/person-km retain actual routes/return/occupancy scope. No default mass/distance/occupancy or worker-hour factor. EOL lifetime stage uses same phi; observed-EOL hauling uses actual matching event/date with retirement/storage/haul carry-in/out bridge and no second phi. Complete supplier/treatment transport excludes overlapping own stage. Then physical allocation/normalization once; maintenance remains observed-period cp_support. | cp_capital; cohort phi/native stages | Native-unit capital and EOL stage equivalents | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | On a water-only kg basis, total release=opening water+external water in-closing water-external liquid/other water out. Each volume uses actual finite positive density times finite water mass fraction in[0,1]; kg water stays same mass basis. Separately determine vapour and droplet drift from measured/supportable observations; close all other streams/storage including chemicals water. Negative/unexplained residual is error/review, not automatic evaporation. Wastewater treatment is not direct water-to-air release. | cp_cooling; storage/density/composition and releases | Separate water-only mass flows | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | For the whole installed-equipment plus store boundary: release=opening contained mass+external bulk in+precharged equipment in-closing contained mass-external recovered product/waste out-charged equipment out-other evidenced external out. Internal equipment/store charging/recovery transfers cancel. Do not double-count factory charge as bulk purchase or charged exit as recovered export. For species s, mass_s=whole release*actual released-mixture fraction_s; fractions finite nonnegative<=1 and all actual constituents close to1 with uncertainty. Do not silently normalize away missing species or assume leakage composition equals factory blend where fractionation matters. Add other real species as separate atomic rows. Offsite reclamation/destruction emissions are not onsite leakage. | cp_cooling; complete stock/equipment/constituent ledger | Actual chemical mass by released species | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Direct species mass is measured stack mass or actual diesel burned*applicable engine/load/control-specific kg species/kg diesel factor, once. Preserve fuel tests/outages; factor uncertainty/units and any carbon-toCO2 conversion evidence are required. No invented universal combustion factors or duplicate upstream electricity generation emissions. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_fuel; actual burn and species evidence | Separate direct emission mass | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | profiles and annual report | Preserve selected profile, exact work/version/portion/resource completeness, quality/rights/T/recipient endpoint and U; access supply, download receipt and actual reading remain distinct. Annual report retains function/output counts, resource totals by stage, reserved/idle/failed work, and actual/scenario user-use scope, including zero-use and unavailable normalization. No summing profiles or fabricated annual rights. DELIVERY requires complete calendar-pool attribution/reconciliation, not merely disclosure of unallocated idle totals. Missing positive supported attribution to a relevant pool blocks a complete lifecycle delivery result. | cp_function; profile_denominator; scope_matching |
| dq_resources | publication and delivery | Resource manifest/hash/version and receiving acceptance reconcile complete declared objects; same-version ranges/duplicates/304/cache not counted as new full works. Remote resources and optional accessibility/media remain explicit. | cp_function; actual manifest/logs |
| dq_content | content/software production | Content original/update/format/channel stages have no overlap and no automatic legacy-zero. Evidenced life/reuse/withdrawal matches actual version age and holding; missing historical resources/forecast life uncertainty is explicit sensitivity. | cp_content; supplier/project and version ledger |
| dq_hardware | devices/capital/EOL | Actual stock-change time pieces, measured mass, total calendar life and stage coverage support hardware and freight/install/EOL values. Empty date intersections are valid zero overlap; actual entry/exit dates remain ordered. Distinguish modelled lifetime waste from observed handling and storage carry-in/out. | cp_assets; cp_capital; actual register/haul/treatment |
| dq_supplier | provider/user overlap | Each stage has one owner/native unit and exact included resources; complete services replace included hardware/power/content/user/EOL, uncovered segments remain gaps. Retain fixed capacity and actual online/offline user scenario; study results exclude no unobserved reading by assumption. | cp_supplier; cp_energy; full supplier matrix |
| dq_identity | identities/quantity uncertainty | Exact reference and nonverified flow identities remain unresolved until direct confirmation. Count/energy support is not service applicability or scientific approval. Do not invent category-wide amounts/lives/reading rates; specific actual studies must disclose measured amounts, uncertainty, calibration and representativeness. | Manifest gaps; actual records and identity receipts outside canonical content |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_profile | Exactly one profile, content extent/quality and compatible U must be machine-visible through reference qualifiers and profile_denominator. book_service stays1 Item(s). Missing profile, fabricated annual/permanent entitlement, mixed outputs or reading inference fails/manual review. | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| validation_conservation | Reconcile resources/versions, recipient/range/duplicate counters, cohort temporal bridge, supplier stage matrix, complete sharing drivers, calendar_pool_reconciliation equality and stock/water/species mass balances. Relevant unresolved calendar pools block complete lifecycle delivery results, including when N_complete is positive; an unproven other-output bucket cannot hide target-applicable baseline. Do not add both ends of transfer or included supplier/assembly stages. | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| validation_numeric | All amounts, dates/durations, powers, loads, counters, lives, weights, densities and factors must be finite; quantities/weights nonnegative; every used denominator T,U,L_h,total sharing driver, conversion density or intensity counter is strictly positive. Fractions are finite in[0,1]; complete species/destination mixtures close to1. Invalid negative residuals, missing measurements, unmatched unit/temporal scopes or unknown denominators trigger error/manual review. Empty date overlap may be zero without deleting valid annual/idle resources. | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| validation_scope | All physical extra devices/fuels/chemicals/printing and constituents are specific atomic exchanges if actually present; omission is evidenced, not assumed from illustrative inventory. Official low-voltage flow only for actual compatible end-use supply. No invented UUID, range, generic intensity, reading-completion or scientific-approval claim. | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024; w3c-epub33; rfc9111-cache |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Profile-specific online-book supply methodology and foreground inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching work/content/quality/profile/rights/endpoint/use and temporal scope; reuse full unit/ancestor conditions |
| excluded_use | Unqualified comparison of subscriptions/downloads/reading, print replacement savings, or different works/versions/profiles |
| required_metadata | All reference qualifiers, selected profile and denominator, annual/cohort report, actual resources and supplier/lifecycle allocation |
| required_quality_disclosure | Unverified identities, missing historic content/provider stages, actual vsestimated user reading/offline scope, zero-use/in-progress, quantity/life/mass uncertainty and sensitivities |
| update_trigger | Content/edition/licence/profile/format/resources, provider mix/configuration, actual life/stock/use, methodology or evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-books | official_guidance | UNSD CPC Version3.0 Explanatory Notes30June2025, printed440,84311 and adjacent84312/84313; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Entire online-book category including textbooks/reference/atlases and books of maps/charts/dictionaries/encyclopedias; not all standalone maps/databases |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), clauses7.2.2.3–7.2.2.4,7.2.3.5 and7.3.3; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual function where applicable, realistic use, lifecycle boundaries and physical allocation. Profile/content/date/stock implementations here are author methods requiring actual foreground evidence, not standard-prescribed book coefficients |
| w3c-epub33 | standard | W3C EPUB3.3 Recommendation13January2026,1.1–1.2,terminology and3.1–3.1.1; https://www.w3.org/TR/epub-33/ | Conditional publication resources, manifest/reading order, remote resources and linked content; not universal book format, energy factor or human reading proof |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,2,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | Cache variants/partial completeness/strong validators/304 validation; no cache-hit zero-burden or book-reading claim |
