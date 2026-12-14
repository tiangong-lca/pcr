---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-directories-and-mailing-lists
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# On-line directories and mailing lists

## 1. Scope and Applicability

This PCR covers the supplied online content of directories, mailing lists, telephone books and other factual-information collections, across brands and actual access/query/recordset/complete-version distribution modes. It is not restricted to a downloadable CSV or a telephone-only dataset. An online mailing list is the supplied list information; sending campaign messages, reading them or proving address reachability is not the same output.

The functional profiles are different products: commissioned annual content access, a complete query-result transaction, a bounded recordset delivery and a complete specified-version delivery. Each reference is1 Item(s) of its own qualified function. Their denominators are separately normative, so a one-off delivery needs no fictitious annual subscription. Retain actual annual scenario resources and effective usage without claiming a download or HTTP receipt is human reading.

Classification follows the supplied content and contractual function. Explicitly assess the consumption-content versus productive-data ownership/control boundary, client-data processing and hosted infrastructure; neither business use nor database/API/file format settles it. Web-search-portal content is excluded. DCAT3 provides broad technical dataset/distribution/service/version concepts, not the CPC boundary or a compulsory usage unit. RFC9111 applies only to actual HTTP caching and supplies no energy factor.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-directories-and-mailing-lists |
| classification_refs | CPC 3.0: 84313 |
| covered_products | Online directories/mailing lists/telephone books and other factual-information databases as supplied online content |
| excluded_products | Web-search portal content; client-data compilation or productive-data ownership products as separately defined; hosting/storage/application infrastructure alone; campaign transmission or inferred reading |
| representative_product | One explicitly qualified annual-access, query-result, bounded-recordset or whole-version supply unit |
| production_route | Acquisition/curation/update, database/index, origin/CDN/cache/network, conditional endpoint/use/printing, lifecycle support |
| market_state | Actual commissioned content entitlement or verified completed scoped information transaction, not just a license bill/HTTP response |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the declared directory/list/factual-information content function at its acceptance boundary |
| How much | 1 Item(s) of one selected normative profile; D_p=Q_p for annual access, N_query for complete query, N_set for bounded set, or N_full for whole-version delivery; never pooled |
| How well | Declare corpus/entity/field scope, version/as-of, update scenario, coverage/completeness/accuracy evidence, schema/language/representation, query function and result completeness, recipient endpoint, capacity/latency and achieved quality |
| How long or cycle | Actual UTC annual W=[t0,t1) for scenario/resource observation; annual commissioned entitlement only for access. Event profiles are one completed transaction/delivery cycle, including carry-in/out disclosure; local retention/use is separately scoped |
| reference_flow_link | profile_content_supply |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Profile-specific online directory/list information supply |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | normative profile and D_p definition; W/H_ref and annual scenario; actual supplied object/contract; corpus/key/field/schema/coverage/version/as-of/update; access entitlement or transaction identity; query/result/record completeness and zero handling; representation/strong validator; recipient acceptance endpoint; quality/capacity; content production/reuse boundary; supplier stages; endpoint/local retention/printing; all-use allocation; observed stock/life/EOL basis |


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_profile | profile_content_supply | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One Item(s) means exactly one qualified unit of the selected annual-access/query/recordset/snapshot profile, not a universal information item. D_p is defined by that profile; annual rights are not imposed on event delivery. |
| observation | Annual base and events | Time | h | W=[t0,t1) is the actual consecutive UTC observation year; H_ref is its elapsed hours, not assumed8760. Intersect entitlement/operation/storage/use with W; count eligible event completions by final endpoint timestamp in W. Outage remains in commissioned access entitlement while rights persist; delivered-ready quality is separate. |
| identity_units | Queries, records and versions | Explicit event identity | query; record-copy; delivery | Zero-result complete query can be one query and zero records. Paging/field fragments and federated subqueries do not create new logical events or records; a new independent recipient/job may create another delivered copy. Corpus entities, record versions, field cells, bytes, deliveries and people are distinct. |
| electricity | Electricity cards | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured AC kWh*3.6=MJ. The use-point flow does not identify voltage, geography, provider or generation mix; require matched supply LCI. DC/battery/PoE measurements need an evidenced supply-loss bridge once. |
| digital_activity | Storage and supplier transfer | Information and capacity-time | GB; GB*h | 1GB=10^9 bytes on the declared layer; integrate actual stored bytes through elapsed hours in W on matched logical/physical-copy basis. GiB/month/compression conversions require actual evidence and dates. No records-to-bytes or GB-to-energy default. |
| mass_bridge | Hardware and paper | Mass | kg | Measure matching whole-device kg/Item(s), or sheet area and g/m2 or kg/sheet; no per-device mass, life or page-to-sheet default. Water balances use stream-specific density/composition and water-component mass, not one density applied to mixed residual volume. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One explicit supplied-content profile, identity/ownership/stage map and W; no universal annual entitlement for event outputs |
| starting_condition_role | Content production and updating plus actual availability/delivery, retaining legacy/failure/idle resources |
| product_classification_scope | Whole UNSD online directory/list/factual-information content category with neighbouring function boundaries |
| recursive_input_rule | Exact same-content or technical supplier module only with matched content/unit/quality/stages; complete stages substitute covered foreground |
| upstream_dataset_requirement | Matched content-production, power, ICT goods/transport/maintenance/retirement, hosting/CDN/network, conditional consumables/treatment |
| disclosure | Profile-specific function/denominator, annual scenario, content/version quality, provider versus endpoint use, creation/reuse and supplier/EOL scope |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_category | Final supplied function | Cover online directories, mailing lists, telephone books and other online factual-information collections under UNSD84313. Exclude web-search-portal content84394. Determine productive-use data ownership/control83710, client-data processing83720 and hosting/application/storage83152/83159 by the supplied object and contractual function; business audience, API, CSV, database technology or a search box alone does not decide. An online consumption directory/list is not reclassified solely because a customer uses it at work; unresolved mixed bundles require semantic review. | `unsd-cpc3-2025` |
| sb_profile_access | profile_access | One reference Item(s) is one qualified reference-year of commissioned content-access entitlement for a fixed corpus/coverage, field scope, update scenario, user/cohort, capacity and quality. D_p=Q_p, including idle/outage while the commissioned entitlement persists; actual delivered-ready quality is separately measured. For open public access j may be one commissioned public-corpus service/cohort with declared capacity; never invent per-human subscriptions or use anonymous requests as subscriber counts. Event queries, record copies and full-version deliveries remain separate usage metrics, not extra annual outputs. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| sb_profile_query | profile_query | One reference Item(s) is one completed logical query-result transaction at the declared corpus/version/as-of, predicates, fields, ordering, completeness and response endpoint. D_p=N_query completed in W. A valid complete zero-match result may complete a query but delivers zero records; errors/timeouts/incomplete pagination do not. Pages, federated subqueries, retries and validation requests are not additional logical queries. An independently requested changed query is a new transaction under explicit identity rules, not inferred from HTTP count or tabs. No annual entitlement is presumed. | `unsd-cpc3-2025`; `w3c-dcat3-2024` |
| sb_profile_recordset | profile_recordset | One reference Item(s) is one accepted delivery of an explicitly bounded requested factual record set to the declared recipient endpoint, with key/version, field schema, coverage, as-of and completion criteria. D_p=N_set completed in W. Deduplicate record/version/field fragments inside that logical delivery across pages and sources; do not multiply by serialized copies. An empty query response is not automatically a record-set product. A deliberately agreed valid empty set remains a zero-record set, not one record. No annual right is required. | `unsd-cpc3-2025`; `w3c-dcat3-2024` |
| sb_profile_snapshot | profile_snapshot | One reference Item(s) is one accepted complete distribution of the specified corpus edition/version and representation to its declared recipient endpoint. D_p=N_full completed in W. Require the agreed version/record-and-field manifest, content/schema integrity and readable delivery evidence; different-fidelity representations are not presumed equivalent. A checksum validates specified bytes, not factual accuracy or human use. Retry/range/cache assembly counts once per logical delivery only with consistent version/strong-validator and completeness proof. No annual entitlement is invented. | `unsd-cpc3-2025`; `w3c-dcat3-2024`; `ietf-rfc9111-2022` |
| sb_content_lifecycle | Creation, legacy content and updates | Include attributable collection/acquisition, verification, deduplication, editing, software/schema/index work, correction/deletion, storage and continuing updates. Existing/open/licensed data is not zero merely because its production predates W or payment is zero. Separate content-production batches from actual operation; each uses a single supported dedicated-cohort or reuse-window allocation and exact upstream supplier scope. An unavailable historical production inventory/life remains a gap. Do not count current production directly and amortize the same batch again. | `itu-l1410-2024`; `w3c-dcat3-2024` |
| sb_cache | Origin, CDN and endpoint cache | Keep real origin/CDN/cache fill, background refresh, invalidation, validation, failed work, prefetch, duplicated transfer and idle resources. HTTP304 is validation, not a new body; 200 can be incomplete and206 partial. A recipient reuse may satisfy an explicitly defined application transaction only with evidenced valid local content and that transaction identity. Cache freshness is transport reuse policy, not proof of factual currency, completeness, reading or zero lifecycle burden. | `ietf-rfc9111-2022`; `w3c-dcat3-2024` |
| sb_full_lifecycle | Provider and endpoint boundary | Include actual content/provider software/support and attributable ICT manufacture, initial deployment/transport, use/idle, repair and modeled lifecycle retirement; disclose optional facility construction scope. Provider-only results stop at their declared interface and cannot claim complete user use. Endpoint-inclusive results add actual subscriber access, devices, local storage/use and conditional printing once. Ordinary receipt/access time does not establish human reading, business success or mailing-list address reachability. | `itu-l1410-2024` |
| sb_supplier | Nested and complete supplier packages | Match every content/hosting/storage/CDN/network module to its exact unit, version/coverage, capacity, geography, quality, ownership and lifecycle stages. Complete supplier stages substitute separately inventoried hardware, power, storage and retirement once. Count licenses/h/GB/GB*h are not money-to-energy or record-to-byte factors. Other actual devices, inks, paper types, travel/transport, site materials, waste and elementary species require separate atomic cards where missing; unknown scope remains incomplete. | `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content_curation | Content acquisition, creation and updates | required | Actual content production, legacy contribution and ongoing updates, owned or matched upstream | Selected-profile module | 1 Item(s) |
| database_operation | Database and index operation | conditional | Actual hosted database/index/query or retained storage resources | Selected-profile module | 1 Item(s) |
| distribution | Origin, cache and Internet distribution | required | Actual provision and delivery path; individual owned/CDN modules conditional | Selected-profile module | 1 Item(s) |
| user_endpoints | Conditional endpoint and printing | conditional | Explicit endpoint/use/printed boundary; digital delivery does not presume printing | Selected-profile module | 1 Item(s) |
| asset_support | Conditional asset deployment and repairs | conditional | Actual initial deployment freight and W-repair outside complete supplier stages; retirement transport coverage must be evidenced or remains a gap | Selected-profile module | 1 Item(s) |
| site_utilities | Cooling and backup utilities | conditional | Actual technologies and stages outside complete supplier packages | Selected-profile module | 1 Item(s) |
| content_delivery | Profile-specific information supply | required | Select one explicit homogeneous functional profile and D_p | Selected-profile module | 1 Item(s) |


### Process: Content acquisition, creation and updates (`content_curation`)

#### Inputs

##### Product flows

###### Content collection and editorial electricity (`curation_electricity`)

Measure actual acquisition, verification, deduplication, record correction/deletion, editorial/software/index preparation and support work, including failed/rejected records. Dedicated batch-production energy represented by a reusable content-stock allocation is removed from the direct operational pool before that stock share is added.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_curation_electricity)
  - Upper: max(H_curation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for curation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Curation laptop manufacture share (`curation_laptop`)

Only actual laptop use for collecting, maintaining and publishing the scoped content; not one laptop per record or editor. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Curation desktop computer manufacture share (`curation_desktop`)

Only actual desktop system units; external monitors are separate unless included in a complete workstation dataset. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Desktop computer system unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Curation display manufacture share (`curation_display`)

Only actual separate displays outside the selected computer package. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_curation_display)
  - Upper: max(H_curation_display)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for curation_display
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased factual-directory content (`acquired_content`)

For actual upstream supplied content define the collection/version, fields, coverage, rights, update period and included creation/maintenance resources. A license price or free access is not an environmental inventory. A complete matched content-production module replaces covered in-house batch resources; existing or open content is not assumed burden-free.

- Selected flow: Licensed factual-directory information content
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Conditional content-collection rail travel (`rail_travel`)

Only actual relevant collection/verification/support journeys: measured passenger-km and provider/geography/class. Do not add travel covered by complete supplied content; other actual transport modes need their own cards.

- Selected flow: Passenger rail transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Curation laptop retirement share (`curation_laptop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_curation_laptop_waste)
  - Upper: max(H_curation_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for curation_laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Curation desktop computer retirement share (`curation_desktop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Desktop computer system unit
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_curation_desktop_waste)
  - Upper: max(H_curation_desktop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for curation_desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Curation display retirement share (`curation_display_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_curation_display_waste)
  - Upper: max(H_curation_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for curation_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Database and index operation (`database_operation`)

#### Inputs

##### Product flows

###### Database and index operation electricity (`database_electricity`)

Meter database/index queries, ingestion, rebuilds, scheduled refresh, backups and retained old versions, including idle capacity and unsuccessful work. Shared physical hosts cannot reappear as full origin/content servers.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_database_electricity)
  - Upper: max(H_database_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for database_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Database server manufacture share (`database_server`)

Only actual owned database/index server stock; one co-hosted physical server is divided across roles and all functions. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Database server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased database storage (`database_storage`)

Match the supplier logical/physical-copy basis, storage class, geography, redundancy and actual retention. Integrate stored bytes during W, including carry-in, backups and failed artifacts where in scope. Do not add this service to an already complete hosted database package.

- Selected flow: Managed digital-data storage service
- Flow property / unit: Capacity-time / GB*h
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_database_storage)
  - Upper: max(H_database_storage)
  - Unit: GB*h
  - Basis: Per reference flow, independently screened by qa_matched_records for database_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased managed database processing (`hosted_database`)

Only qualified actual database-processing classes with capacity/load, query/update function, time and covered asset/power/storage stages; hosted technical infrastructure is an upstream input, not proof of this PCR final-content classification.

- Selected flow: Managed database processing service
- Flow property / unit: Time / h
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosted_database)
  - Upper: max(H_hosted_database)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosted_database
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Database server retirement share (`database_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Database server computer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_database_server_waste)
  - Upper: max(H_database_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for database_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Origin, cache and Internet distribution (`distribution`)

#### Inputs

##### Product flows

###### Owned content-distribution electricity (`delivery_electricity`)

Measure actual owned origin, cache and network resources for query/result or version delivery, cache warm-up, validation, retries and prefetch. Reconcile nonoverlapping meters; a cache hit does not remove cache/endpoint/network or allocated content burdens.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_electricity)
  - Upper: max(H_delivery_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Origin server manufacture share (`origin_server`)

Only actual owned origin-serving stock, with separately counted database/control co-hosting shares rather than duplicate servers. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Content-origin server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Cache server manufacture share (`cache_server`)

Only actual owned intermediate/cache hardware not covered by a CDN package; invalidation and warming resources remain. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Content-cache server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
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

###### Owned distribution router manufacture share (`owned_router`)

Only actual owned router stock outside complete network modules. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Internet-protocol router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased CDN distribution (`cdn_distribution`)

Use the matched supplier egress-GB unit and exact cache/origin/fill/processing/energy/hardware scope; measured billing interfaces and byte layer must match the dataset. Count actual charged/fill/retry activity as supplied, not a default GB per record. Complete CDN stages replace owned covered rows.

- Selected flow: Content delivery network distribution service
- Flow property / unit: Digital information / GB
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cdn_distribution)
  - Upper: max(H_cdn_distribution)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for cdn_distribution
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased Internet transport (`provider_transport`)

Match actual reserved capacity, geography, availability and supplier time unit/lifecycle. h is not a generic GB-to-energy bridge; do not add transport already included in an exact complete CDN/access module.

- Selected flow: Qualified Internet transport service
- Flow property / unit: Time / h
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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

#### Outputs

##### Waste flows

###### Origin server retirement share (`origin_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Content-origin server computer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_origin_server_waste)
  - Upper: max(H_origin_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for origin_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cache server retirement share (`cache_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Content-cache server computer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cache_server_waste)
  - Upper: max(H_cache_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cache_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Owned distribution router retirement share (`owned_router_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Internet-protocol router
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_owned_router_waste)
  - Upper: max(H_owned_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for owned_router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional endpoint and printing (`user_endpoints`)

#### Inputs

##### Product flows

###### Conditional endpoint electricity (`endpoint_electricity`)

For endpoint-inclusive delivery/use measure actual device/display/printer wall energy and supported all-use shares. Charging, external adapters and PoE supply losses are counted once at a declared AC supply boundary, with documented DC-to-AC bridge if needed; site/router supply already including the endpoint replaces covered energy. No HTTP/body receipt proves human reading.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_electricity)
  - Upper: max(H_endpoint_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### User laptop manufacture share (`endpoint_laptop`)

Only the actual separate device in the declared endpoint/use boundary; integrated or complete computer/printing packages substitute covered components. A logical user/request is not another physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### User desktop computer manufacture share (`endpoint_desktop`)

Only the actual separate device in the declared endpoint/use boundary; integrated or complete computer/printing packages substitute covered components. A logical user/request is not another physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Desktop computer system unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### User display manufacture share (`endpoint_display`)

Only the actual separate device in the declared endpoint/use boundary; integrated or complete computer/printing packages substitute covered components. A logical user/request is not another physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### User smartphone manufacture share (`endpoint_smartphone`)

Only the actual separate device in the declared endpoint/use boundary; integrated or complete computer/printing packages substitute covered components. A logical user/request is not another physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional printer manufacture share (`endpoint_printer`)

Only the actual separate device in the declared endpoint/use boundary; integrated or complete computer/printing packages substitute covered components. A logical user/request is not another physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Office laser printer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional subscriber access (`subscriber_access`)

Only for the declared complete endpoint delivery/use boundary. Use actual access capacity/technology/location and commissioned time, including idle/outage burden, with a matching supplier reference. It is not another directory-content output or duplicated provider/CDN leg.

- Selected flow: Qualified retail Internet access service
- Flow property / unit: Time / h
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Conditional directory printing paper (`print_paper`)

Only actual printing inside the selected endpoint/study. Record sheets, physical sheet area, grammage and moisture/composition basis or measured kg/sheet. A duplex sheet has one physical area; failed prints consume real sheets. Digital query results/records are not sheets.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `itu-l1410-2024`

###### Conditional black toner (`black_toner`)

Only an actual black-laser-print route, using measured stock/charge balance. Other actual inks/colours/paper types are separate exchanges; no toner per record or per query is assumed.

- Selected flow: Black laser-printer toner
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### User laptop retirement share (`endpoint_laptop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_laptop_waste)
  - Upper: max(H_endpoint_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### User desktop computer retirement share (`endpoint_desktop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Desktop computer system unit
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_desktop_waste)
  - Upper: max(H_endpoint_desktop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### User display retirement share (`endpoint_display_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_display_waste)
  - Upper: max(H_endpoint_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### User smartphone retirement share (`endpoint_smartphone_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Smartphone
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_smartphone_waste)
  - Upper: max(H_endpoint_smartphone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_smartphone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional printer retirement share (`endpoint_printer_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL, not a claim the device was physically discarded in W; actual W-disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Office laser printer
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_printer_waste)
  - Upper: max(H_endpoint_printer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_printer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional printed-directory paper EOL (`printed_paper_waste`)

Select one labeled basis: actual disposal in W with measured mass/composition and source cohort, or future modeled EOL of the represented consumption cohort with retention and fate/time evidence. They are mutually exclusive for the same cohort/stage. Future treatment is not actual W-disposal; complete paper supplier EOL substitutes covered stages.

- Selected flow: Waste printed office paper
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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

### Process: Conditional asset deployment and repairs (`asset_support`)

#### Inputs

##### Product flows

###### Conditional initial hardware road freight (`initial_hardware_freight`)

Only actual initial equipment deployment not included in a complete supplier package. Record matching vehicle/route/geography and measured shipment tonnes*km with device-to-shipment shares. This capital deployment activity follows the same observed-held/calendar-life allocation as its assets, not every annual repair; no assumed distance or load factor.

- Selected flow: Road freight transport service
- Flow property / unit: Transport performance / tonne*km
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_initial_hardware_freight)
  - Upper: max(H_initial_hardware_freight)
  - Unit: tonne*km
  - Basis: Per reference flow, independently screened by qa_matched_records for initial_hardware_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional actual equipment repair (`hardware_repair`)

Only actual qualified repair jobs performed in W, with equipment/job identity, repaired function and covered replacement parts, crew travel, energy and treatment. Use matched native repair unit; a job count is not a generic environmental factor. Complete repair stages substitute covered separately modeled replacement components/travel once. This observed activity is not multiplied by the manufacture amortization factor.

- Selected flow: Electronic equipment repair service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hardware_repair)
  - Upper: max(H_hardware_repair)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for hardware_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cooling and backup utilities (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Include actual fuel use for tests, outages and standby support from mass stock balance, with measured density/temperature for litre conversion. Do not add internally generated electricity as another purchased input.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Usable R134a product returned outside (`r134a_return`)

P_out records usable product actually exported/returned, distinct from recovered waste and air loss. It closes the balance and creates no automatic avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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
- Amount rule: Final attributable amount of this exchange for one selected-profile unit; per declared reference flow.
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

### Process: Profile-specific information supply (`content_delivery`)

#### Outputs

##### Product flows

###### Profile-specific information supply (`profile_content_supply`)

One Item(s) of the explicitly selected annual-access, query-result, bounded-recordset-delivery or whole-version-delivery profile. These functions have different denominators and are not comparable merely because all use Count.

- Selected flow: Profile-specific online directory/list information supply
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_profile`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_physical | Shared physical pools | Separate direct processes before allocation. Partition each common host/site/content batch once across all relevant products/users/roles, including non-directory functions. Use measured physical reservations/work relationships; unlike queries/records/bytes/annual entitlements are not additive drivers. All finite fractions lie in[0,1] and reconcile to one with separately disclosed out-of-scope share. | `itu-l1410-2024` |
| al_idle | Idle and failed work | Retain commissioned idle/outage/redundancy, failed queries, empty results, prefetch, cache warm and updates. Demonstrate baseline reservation/availability commitments and variable CPU/I/O/storage/network load relationships with complete pool denominators. Free content, zero traffic or a cache hit does not zero fixed burdens; a missing driver requires another supported partition or review. | `itu-l1410-2024` |
| al_content | Content batches and versions | Use a declared causal allocation for initial acquisition and every update batch over its actual reuse functions/version/cohort/time window. Record-count or file size alone is not a universal proxy for collection difficulty, update work or factual quality. Dedicated one-off content may be attributed to its delivered cohort; reused legacy content needs supported production resources/window/shares or an explicit gap. All batch allocations across versions/functions reconcile, including retired and failed content. | `itu-l1410-2024`; `w3c-dcat3-2024` |
| al_endpoints | Shared endpoint use | Allocate actual endpoint goods/energy by supported active service use relative to all relevant active/offline/concurrent uses, consistent with the ITU scenario; justified dedicated reservation alternatives are disclosed. Do not infer people or devices from accounts/requests. Retain held/idle hardware lifecycle; overlapping uses cannot each receive a full device. | `itu-l1410-2024` |
| al_eol | Retirement and recycling | Use the selected supplier recycling convention after assessing ITU7.3.3.6; modeled lifecycle retirement is distinct from actual W-waste. For the same asset/cohort/stage use one represented treatment basis or complete supplier stage, not both. Retained assets/paper are not presumed immediately discarded; no automatic avoided mailing/printing or recycling credit. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_profile | content_delivery | Reference profile and completion | Profile/rights/acceptance records | profile p; supplied object/contractual function; content/corpus/version/schema/field/coverage/as-of; recipient/cohort/capacity/quality; UTC W=[t0,t1), H_ref; unique entitlement j and C_j/outage/expiry for access only; logical query/delivery IDs and completion timestamps for event profiles; provider/endpoint/print boundary | Verify actual commissioned entitlement or actual accepted transaction under its own profile, never use invoices or technical formats as function proof. Keep annual operation/scenario totals for all profiles; do not invent annual rights for a one-off delivery. | h; Item(s) | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_content | content_curation | Content creation and update | Batch/provenance/resource accounts | collection/batch/update IDs; observed verification/edit/index/deletion work; initial production Y_c and creation W_prod,c, historical equipment/energy/freight scope; complete dedicated-cohort membership/outcome and D_C; disjoint alpha_c,b by profile/event/outcome/period, including failed/abandoned/pending/future/residual shares and carry-in/out reconciliation; actual reuse window H_c hours and alternate version/function shares; failed/rejected work; upstream module scope; software/support/travel; non-personalized aggregate evidence | Reconcile full-cohort Y_c, supported annual subset allocations, carry-in/out/residuals and ongoing operations; never assign all dedicated Y_c to a partial-year successful subset or repeat it across years. Keep historical production equipment in its creation period, removing production already represented by batch/stock/supplier shares from current operation. Collect legacy production evidence rather than treating pre-existing/free content as zero. Preserve actual contract/content boundary and all reuse functions; no real personal mailing-list payload is needed for this PCR. | batch; resource units; h; passenger*km | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_query | database_operation | Logical query and records | Non-personalized event/lineage counters | logical request/result ID; retry/federated/page child links; predicates/field schema/order; dataset version/as-of/consistency; expected result boundaries/continuation; complete/zero/error/timeout states; completion t; record key/version/field-fragment map; independent-request rule | Verify the declared complete result, including supported zero matches. Deduplicate subrequests/pages/retries within one logical query; distinguish independent new transactions. Count distinct delivered record identities inside each result, not HTTP requests or serialized duplicates; unknown completion/version stays unresolved. | query; record-copy; s; bytes | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_delivery | distribution | Recordset or whole-version delivery | Manifest/recipient/integrity graph | logical job/recipient ID; profile/edition/version/representation; requested record keys/field scope/expected manifest; file/range/chunk offsets and strong validators; retries/cache local state; schema/parse/content checksum/coverage; declared readable receipt endpoint and completion timestamp | Reconcile the complete scoped information at the target endpoint, not only a transport status or byte count. Merge repeated byte ranges/version fragments once for completeness but retain actual transfer work. Independent recipient requests may be distinct; duplicate job logs are not. Do not infer reading or address reachability. | delivery; record-copy; bytes; s | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_usage | user_endpoints | Observed access/use | Device/use-state evidence | pseudonymous entitlement/device/session mapping; observed active/idle/offline/concurrent use intervals; W clipping; sampling and unknown states; local retention; actual human reading evidence only if independently measured | Measure technical access and device states with explicit confidence. A session/download/HTTP receipt is not proof of reading, people count or business utilization. Missing active-use denominator blocks that allocation rather than creating a default. | s; device; h | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_capacity | content_curation; database_operation; distribution; user_endpoints; asset_support; site_utilities | Shared physical pools | Reservation/work/meter reconciliation | unique host/pool/role; all relevant functions/users; baseline/variable states; physical reservations; CPU/I/O/query/update/storage/network measured work; workload class; idle/failure/prefetch/cache fill; complete driver totals | Reconcile each physical pool and supported load relationship once; do not sum heterogeneous queries/record counts/GB as one driver or equate cloud bills to power. | resource-specific work; h | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_energy | content_curation; database_operation; distribution; user_endpoints | Actual electricity | Meters and calibrated state tests | nonoverlapping AC meter hierarchy; wall kWh; baseline/variable load; coverage/calibration; all roles/functions; cooling/PUE boundary; adapter/charging/PoE bridge; supplier overlap | Reconcile facility and submeter totals over W; measured facility total already includes its overhead. Attribute content batches once and do not re-add endpoint supply already in router/site meters. | kWh; h | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_assets | content_curation; database_operation; distribution; user_endpoints; asset_support; site_utilities | Observed assets and transport | Stock/model/life/treatment records | unique model/component inventory; observation W/H_ref; actual held/in-service bounds and disjoint stock-change slices; evidenced calendar useful life/year bridge; kg per complete matching unit; all-use shares; initial deployment shipment tonnes, actual km/route and device-to-shipment shares; actual W-repair job identity/parts/travel/energy/covered stages; retirement collection/transport/treatment supplier coverage or separate measured gap; EOL modeled versus actual W-treatment basis; supplier scopes | Count physical stock once across roles/users; include held idle/off/outage/protection. Use observed-year intersection, not historical age or powered hours. Measure item-to-kg and actual initial freight bridge; initial capital deployment follows the same lifecycle share, while real W-repairs are separate operational activity. | Item(s); kg; h; year; tonne*km | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_supplier | content_curation; database_operation; distribution; user_endpoints | Upstream modules | Qualified unit/stage/ownership matrix | content or technical SKU/function; version/coverage; capacity/load/retention; exact native unit and conversion; logical/physical copies; storage/egress metering layer and interface; geography/quality; owned versus supplier stages; all hardware/energy/EOL overlaps | Bind matched content, hosting, storage, CDN, access or transport units and replace covered stages. Actual h/GB/GB*h has its own capacity/interface scope; no generic factor from money, records or technical name. | Item(s); h; GB; GB*h; supplier unit | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_endpoints | user_endpoints | Printing and actual endpoints | Meter/print/stock/fate records | physical device/membership map; wall/charging/PoE supply and all-use states; sheet count/area_m2/size/duplex/fails; grammage_g_m2 and moisture/composition or measured kg/sheet; opening/receipt/closing/unused return stocks; toner balance; actual W-disposal/source cohort OR future consumption-cohort fate/time/retention | Measure actual physical printing/device use, not records-to-paper or accounts-to-devices. Choose sheet-area-grammage or kg/sheet once. Paper actual W-disposal and future same-cohort lifecycle scenario are mutually exclusive; future fate is not called current-year disposal. | kWh; sheets; m2; g/m2; kg | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |
| cp_utilities | site_utilities | Fluid/fuel/elementary balances | Stocks/meters/recovery tests | diesel stock/density and calibrated load-specific CO2 kg/h/h; R134a installed/storage B0/B1, external product P_in/P_out, recovered waste W_out, equipment charge I_asset/O_asset and internal recycling; each water stream V_i/m_i/phase/temperature/composition/rho_i/f_water,i; vapor/drift water kg; storage and transfers | Close actual represented equipment plus associated storage and common water-component mass boundaries. Preserve calibrated measurements and recovery/treatment evidence. Unknown emissions/streams do not become zero. | kg; kg/h; h; m3; kg/m3; kg/kg | Event/state; monthly reconciliation | Same explicit W; observed operation/integrations clipped; content/asset lifecycle timing separately labeled | All represented content/users/hosts/suppliers, with complete shared denominators | per declared reference flow | Raw event/resource/stage identities, unit bridges, positive finite denominators and uncertainties before allocation/normalization |


### Calculation Rules

All quantities and weights are finite. Every used D_p,H_ref, useful life/reuse window, conversion and allocation/all-use denominator is positive finite. Fractions lie in[0,1]; an unknown or zero denominator cannot be filled with a default. Hardware/content amortization, endpoint calculations and utility formulas expand one final attribution/normalization, not repeated allocation.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | profile_content_supply | Define W=[t0,t1) as the actual consecutive UTC observation year and H_ref=duration(W) hours. For profile_access only, Q_p=sum_j duration(W intersect union commissioned entitlement C_j)/H_ref; C_j includes idle/outage/repair until actual expiry/decommissioning. D_p=Q_p. For profile_query, D_p=N_query of eligible logical queries completed in W. For profile_recordset, D_p=N_set accepted bounded-set deliveries completed in W. For profile_snapshot, D_p=N_full accepted complete version deliveries completed in W. Event profiles do not require or invent annual rights. Dedicated-batch Y_c enters this annual result only through the supported annual subset/carry bridge in calc_content; a separately labeled complete-cohort footprint instead uses matched all-period resources and D_C, never silently annual D_p. All output reference amounts are exactly1 Item(s) of their own profile, not D_p; unlike profiles stay separate. Observed operations/storage/use are clipped to W; attributed historical/future content/hardware stages retain their actual modeled timing. D_p=0/unknown prevents normalized production, while annual resources/failures remain reportable. | cp_profile; W; H_ref; C_j; cp_query; cp_delivery | D_p and 1 Item(s) reference | `itu-l1410-2024` |
| calc_query | profile_query; record-copy metrics | Construct one logical result transaction from requested function, predicates/fields/version/as-of and its parent-child retry/page/federation graph. Apply declared completeness and quality before counting completion t in W. A verified complete zero-match result contributes1 to N_query and0 record copies. Each independent result transaction is counted once; internal searches/pages/retries do not increment N_query. Within transaction k, R_k is the cardinality of distinct agreed record keys/versions after merging field fragments and duplicated pages/sources. Sum R_k only as delivered record copies, not unique people/corpus records; the same record in two independently requested deliveries can be two copies. Preserve unknown/failed result resources and do not infer missing pages or record counts. | cp_query; W; logical graph; version/key/field scope; complete-result evidence | N_query; separately R_k | `unsd-cpc3-2025`; `w3c-dcat3-2024` |
| calc_delivery | profile_recordset; profile_snapshot | For each canonical job-recipient delivery, compare actual readable delivered information against its declared bounded-set or whole-version manifest, requested fields, schema, version/as-of and acceptance endpoint. Count an eligible completion in W once into its own N_set or N_full, never both for the same function. Union duplicate byte ranges/record fragments for completeness only when version/strong-validator and application content scope agree; retain every real transmission attempt in resources. HTTP status, advertised length, an isolated checksum or a304 alone does not establish final complete information. A validated local copy may satisfy a separately defined application delivery without another full network body; it is not automatic new delivery on every cache hit. Cross-year carry-in/out jobs mean X(W)/N(W) is a same-year operational ratio, not a complete job-cohort footprint. Dedicated production in the annual ratio must follow the matched complete-cohort subset/carry-in/out bridge in calc_content. A separate full-cohort footprint needs all-period resources, complete membership/failure/abandonment outcomes and its own matched D_C; it does not borrow annual N(W). | cp_delivery; W; manifest; version/validators; receipt/completion | N_set or N_full | `w3c-dcat3-2024`; `ietf-rfc9111-2022` |
| calc_content | Content acquisition/production and updates | For every unique initial/update batch c retain its production inventory Y_c, creation period W_prod,c and complete dedicated cohort C_c or documented reuse functions/time window H_c>0 hours. Two reporting bases are distinct. A complete dedicated-cohort footprint may include the entire Y_c only with all-period cohort resources, full membership/outcome identity and matched complete-cohort successful denominator D_C; include failed/abandoned work and report total only when D_C=0/unknown. It is a separately labeled cohort result, never Y_c divided by annual D_p for a partially completed cohort. For the annual X(W)/D_p result, use supported disjoint complete-cohort allocation buckets b linked to actual represented profile/event/outcome subsets and periods, including failure/abandonment and pending/future/remaining allocations. Audited alpha_c,b are finite in[0,1], sum to1 over the entire represented cohort, and carry-in/out/residual allocations reconcile without repetition. Dedicated production attributed to p,W is Y_c*sum(alpha_c,b assigned to p,W), not automatically all Y_c in its production year or every year. Shares assigned to failed/abandoned service in W remain in that profile annual numerator even if successful D_p=0; retain unserved/future/residual shares and their timing explicitly rather than deleting them. Missing cohort/shares/outcomes remains a gap, not a default alpha or annual denominator. For a genuine reusable stock, Y_c*duration_hours(W intersect actual reuse interval_c)/H_c*supported function share is a separate alternative, with total version/function/time shares bounded by represented Y_c. Choose one method per batch, and substitute complete supplied-content stages. Historical creation equipment/energy/freight inside Y_c belongs to W_prod,c and its actual production-stage use/life allocation, not current-W operating hardware. Remove production already inside any batch/stock/supplier share from direct current curation pools before adding that share. Actual current operations and new updates outside represented batches remain separate W-activity. Divide the final annual profile-attributed row by its D_p once; do not redivide a separately reported full-cohort result by annual D_p. | cp_content; Y_c; W_prod,c; complete C_c/D_C; alpha_c,b; actual event/outcome subsets; carry-in/out/residuals; H_c; reuse shares; supplier scopes; D_p | Annual row-unit burden per declared reference flow; separate full-cohort result only | `itu-l1410-2024`; `w3c-dcat3-2024` |
| calc_attribution | All non-reference exchanges | Build each unique nonoverlapping raw physical/resource pool b over W, retaining failed/retry/prefetch/cache-fill/idle and all other functions. X_x,p=sum_b(X_x,b*w_b,p) after the documented content-stock/supplier substitution. Dedicated share is1; shared fractions are supported and reconcile across all relevant uses. A_x,p=X_x,p/D_p for the selected profile. Energy/assets/endpoints/utilities formulas are expansions of this same attribution/normalization, not additional rounds. The fixed1 Item(s) output is excluded. | cp_capacity; X_x,b; w_b,p; content/supplier scope; D_p | Row-unit amount per declared reference flow | `itu-l1410-2024` |
| calc_energy | All electricity rows | Convert measured AC kWh*3.6=MJ. For each actual pool separate measured baseline B_b and variable V_b, reconciling B+V to total. Attribute baseline by supported comparable reservation r_b,p/sum r_b,all and variable energy by measured work/load relation d_b,p/sum d_b,all. All driver totals must be positive finite when used; missing/zero totals require another supported split or manual review, not deletion of positive metered energy. Include actual endpoint charging/adapter/PoE boundary once and no duplicate PUE. Content production already represented by batch/supplier allocation is removed from this direct pool. Divide by D_p once. | cp_energy; cp_capacity; measured baseline/variable relationship; D_p | MJ per declared reference flow | `itu-l1410-2024` |
| calc_assets | Hardware manufacture/initial deployment and modeled retirement | For every unique physical asset g split disjoint stock-change slices s. T_g,s=duration(W intersect actual in-service/held interval_g intersect slice_s)/H_ref, not historical age; held idle/off/outage/protection remains. Slices per physical asset sum at most one observation year. L_g is positive finite actual/evidenced calendar useful life in the same declared year convention, not powered years or assumed8760. Raw annual-equivalent manufacture=sum_s N_g,s*T_g,s/L_g; actual initial deployment freight attributable to that asset uses the same factor: shipment tonnes*actual route km under a matched supplier reference, partitioning a shared shipment once. Actual W-repair jobs/maintenance use their qualified native unit directly, separately from capital amortization; covered replacement parts/travel substitute separate stages. Modeled lifecycle EOL kg uses the same factor times measured/certified kg_per_matching_unit and supported treatment fraction in[0,1], with all fates reconciled. This amortized EOL is not actual W-waste; choose one representation per asset/stage or substitute complete supplier stages. Verify EOL collection/transport/treatment coverage explicitly; initial deployment freight does not cover retirement transport. Any uncovered EOL freight needs its own actual flow, distance/mass and lifecycle allocation, and remains an explicit gap until supported. Apply all-use/function share and D_p once, with no duplicate physical stock across roles. | cp_assets; W; H_ref; N_g,s; T_g,s; L_g; measured kg/unit; freight; treatment fractions; D_p | Item(s), kg or freight-unit per declared reference flow | `itu-l1410-2024` |
| calc_storage | database_storage; actual local storage | For each matched storage class, raw activity=integral over W stored_bytes_p(t)/10^9 dt_hours. Include relevant carry-in objects/backups/versions and retain carry-out only through t1; future storage is outside the observed annual activity. Match logical versus physical replication basis to supplier LCI, so copies are counted once. GiB/month requires an explicit byte/calendar bridge; no fixed bytes per record or fixed month/replication. Attribute once and divide by D_p, unless replaced by a complete hosted module. | cp_supplier; cp_usage; W; storage timelines; replica basis; D_p | GB*h per declared reference flow | `itu-l1410-2024`; `w3c-dcat3-2024` |
| calc_transfer | cdn_distribution; network work drivers | Retain measured actual bytes per specified supplier interface/direction/layer, including retry, fill, prefetch, validation and overhead under that matched unit. GB=10^9 bytes only on the same layer; compressed/uncompressed bodies, application records and wire/framing bytes are different. Reconcile one transfer graph so origin and recipient observations of the same handoff are not summed as extra whole deliveries, while genuinely different resource-consuming network legs remain. Traffic drives only a supported matched supplier/load relationship, never a universal energy-per-GB factor. | cp_supplier; cp_delivery; interface/direction/layer; actual byte counters; D_p | Matched GB or work driver per declared reference flow | `itu-l1410-2024`; `ietf-rfc9111-2022` |
| calc_endpoints | endpoint_electricity; print_paper; black_toner; printed_paper_waste | Use actual device-state energy and supported active/all-use shares, partitioning concurrency once. For paper consumed in W, sum_i sheets_i*area_i_m2*grammage_i_g_m2/1000 OR sum_i sheets_i*measured_kg_per_sheet_i, not both. Bridge area/mass positive finite, moisture/composition matched; a duplex sheet has one physical area and failed prints consume actual sheets. Reconcile opening+receipts-closing-unused returns/exports. Toner follows measured stock/charge balance. Paper EOL is either actual W-disposal with source cohort or explicit future fate of the represented consumption cohort, mutually exclusive for the same cohort/stage; future treatment is not called W-disposal. Consumables/fate are outside hardware/L amortization. Attribute/divide D_p once. | cp_usage; cp_endpoints; W; sheets/area/grammage or kg/sheet; stocks; toner; fate/cohort; D_p | MJ or kg per declared reference flow | `itu-l1410-2024` |
| calc_utilities | site_utilities rows | Diesel uses actual stock/mass bridge; fossil CO2=sum calibrated load-specific kg/h*actual matched h including tests/startups. For represented equipment plus associated fresh/recovered storage, R134a air loss E=B0+P_in+I_asset-B1-P_out-W_out-O_asset: installed/storage stocks B0/B1, external products P_in, usable product exported P_out, recovered waste exported W_out, equipment-contained charge I_asset/O_asset. Internal recovery/recharge cancels and is not new production; charge inside a complete acquired asset is not another standalone input. Each external outgoing kg has one class; drained charge is not also O_asset. Investigate negative/unclosed balances. Water uses common water-component kg: W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage. For each liquid stream separately W_i=V_i*rho_i*f_water,i using its own temperature/composition rho_i>0 finite and finite water fraction in[0,1]; native liquid mass uses m_i*f_water,i, while native water-component vapor/drift kg is already W_i. Evaluate both storage states under their own conditions. Keep native input/blowdown m3 and water-component elementary kg in separate exchanges; convert applicable quantities once only, never add raw volumes then one density or allocate unexplained residual to vapor. Other carried solutes need their own species. Attribute each raw row and divide D_p once. | cp_utilities; calibrated CO2; B0/B1/P_in/P_out/W_out/I_asset/O_asset; stream quantities/rho/f_water/storage; D_p | kg or m3 per declared reference flow | `itu-l1410-2024` |
| calc_optional_use | Within-profile supplementary intensities | Keep annual scenario resources X_x,p, actual profile denominator D_p and all usage units separately. Optional J_x,p=X_x,p/U_p is allowed only for a verified positive finite same-scope/same-period U_p with an explicit query/record-copy/delivery/technical-use unit; equivalently J=A_x,p/(U_p/D_p). Do not divide already normalized query/delivery A again by its annual event count or infer records from queries, people from accounts, reading from seconds or interchangeable versions from byte size. U_p=0/unknown leaves that derived value unavailable without erasing resources. Profiles with different fields/coverage/version/quality/rights are not compared by unqualified Item(s) or per-record results. | X_x,p; A_x,p; D_p; cp_query; cp_delivery; cp_usage; U_p | Explicit supplementary unit only | `itu-l1410-2024`; `w3c-dcat3-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | Reference and category | Match function/profile/content contract, version/fields/quality and actual receipt boundary before comparison; technical format alone is insufficient. | cp_profile; System Boundary profiles |
| dq_identity | Events and records | Retain logical parent/child and record/version/field graphs; incomplete/unknown success is not assumed complete. Use only aggregate/non-personalized evidence required for counts. | cp_query; cp_delivery |
| dq_lifecycle | Resources and coverage | Collect actual creation/update/legacy inventory, physical pools, observed stock/life/mass, exact suppliers and fluid balances; disclose missing stages and confidence. | cp_content; cp_assets; cp_supplier; cp_utilities |
| dq_no_defaults | First inventory production | No generic energy per query/record/GB, records per user, human reading rate, power/PUE, hardware mass/life, content reuse life or fluid factor is supplied. Foreground requirements and explicit gaps govern. | Declared collection protocols |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_profile | Applicability and reference | Require actual final-content function, one explicit normative profile, all version/coverage/quality/endpoint qualifiers, its own D_p>0 finite and exactly1 Item(s). No annual Q in event-profile normalization and no unqualified cross-profile comparison. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_success | Logical events and records | Verify complete application result/delivery before W-completion count. Accept valid zero-match queries without inventing a record. Reject page/subquery/retry/HTTP/count-to-human shortcuts; unknown final completion/version remains unresolved. | `w3c-dcat3-2024`; `ietf-rfc9111-2022` |
| vr_allocation | Resources and finite denominators | All quantities/weights finite; every used D_p,H_ref,life,reuse window,conversion and allocation/all-use denominator positive finite. Fractions finite in[0,1] and complete pool shares/fates reconcile. Preserve failed/idle/preload/update burdens; attribute/normalize once. | `itu-l1410-2024` |
| vr_lifecycle | Content, assets, suppliers and fluids | Reconcile legacy and update production without duplicate direct/stock/supplier shares, observed held-stock slices, initial freight versus actual repairs, modeled versus actual EOL, supplier substitutions, native units and full refrigerant/common-water-mass balances. Missing stages/identities are not zero. | `itu-l1410-2024` |
| vr_claims | Result claims | Provider-interface delivery does not establish full endpoint use, reading, recipient reachability, factual accuracy or scientific approval. A same-year operational event ratio is not a cross-year job-cohort footprint. Unverified reference/supplier UUIDs remain explicit and production completeness is not claimed. | `itu-l1410-2024`; `ietf-rfc9111-2022` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Profile-specific online factual-directory/list inventory; annual scenario and qualified event reference reported separately |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matching content function/profile/coverage/version/quality and provider or explicit endpoint boundary |
| excluded_use | Unqualified cross-profile comparison; web search/hosting/client processing substitution; inferred reading/people/reachability; marginal or avoided campaigns/printing |
| required_metadata | Profile/D_p/W/H_ref; annual scenario and event success; corpus/keys/fields/schema/version/as-of/update and completeness; recipient boundary; content production/reuse and supplier stages; endpoint/retention/printing; asset stock/life/EOL and allocation evidence |
| required_quality_disclosure | Matched versus missing identities/stages, measured/modelled resources, content factual confidence, event/receipt completeness and human-use uncertainty; zero-derived-unit limitations |
| update_trigger | Content/function/rights/profile/version schema/coverage change; update/retention/query/completeness/receipt change; cache/CDN/endpoint/supplier/asset/energy boundary change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025: PDF440–441 subclass84313; PDF442 subclass84394; PDF431 subclass83710/83720 and PDF418–419 subclass83152/83159. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole class and neighbouring supplied-function distinctions, not LCA factors |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual scenario plus optional specific functional units, ICT/service lifecycle and allocation; profile/count/content-stock/fluid methods are declared author protocols, not source-prescribed universal factors or full-conformity proof |
| w3c-dcat3-2024 | standard | W3C Data Catalog Vocabulary(DCAT) Version3,Recommendation22August2024;6.6–6.6.2,6.8 introduction,6.8.9–12,6.9–6.9.2 and11–11.1.1 before example. https://www.w3.org/TR/vocab-dcat-3/ | Conditional broad dataset/distribution/service/version context; availability is not actual delivery, variants may differ in fidelity, versioning discussion is non-normative. Does not establish CPC scope, factual quality or mandatory query unit |
| ietf-rfc9111-2022 | standard | IETF RFC9111, HTTP Caching,2022;2,3.3–3.4,4.2 introduction,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional HTTP cache/partial-body/strong-validator/304 technical evidence, no application success, human reading or environmental factors |
