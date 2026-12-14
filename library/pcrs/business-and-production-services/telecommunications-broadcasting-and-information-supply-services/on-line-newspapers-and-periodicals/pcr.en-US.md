---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-newspapers-and-periodicals
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-line newspapers and periodicals

## 1. Scope and Applicability

This category covers Internet publications whose main content is updated at fixed intervals, usually daily, weekly or monthly, on subscription or single-copy sale; it also covers portions such as newspaper headlines emailed daily or more often and periodic newsletters. Include paid, free, advertising-supported, web/app/file and email delivery where this recurring publication function is met. A constantly updated article within a recurring newspaper is not excluded simply because a correction is asynchronous. Digital archive operation is excluded84520; distinguish streamed news/other online content84399 and news-agency manuscript/photo supply84410 or audiovisual-media supply84420. Acquired agency content is an upstream input when used to produce this publication, not another final 84312 reference output. Source: `unsd-cpc3-2025`, PDF440,442–443.

Select one explicit functional profile and its quality/content/rights/endpoint stratum per dataset. Subscription access, one issue entitlement, delivery of an issue or a portion, periodic newsletter delivery and human reading are different functions. The profiles and formulas below are authored operational methods informed by ICT lifecycle guidance, not CPC-prescribed environmental coefficients or a claim that every publisher implements NewsML-G2 or a particular HTTP/email protocol.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-newspapers-and-periodicals |
| classification_refs | CPC3.0 84312; `unsd-cpc3-2025` |
| covered_products | Recurring Internet newspapers/periodicals and identified portions, emailed headlines and periodic newsletters; subscription and single-copy routes |
| excluded_products | Standalone digital archive operation84520; streamed-news supply84399; standalone news-agency output84410/84420; standalone access/hosting and printed-paper sale |
| representative_product | One declared profile-specific publication entitlement or complete technical-delivery unit, never a generic web request/read |
| production_route | Reporting/acquired content → editing/issue assembly/versioning → rights/origin/cache/email → actual access/receiving endpoint; consistent maintenance and retirement |
| market_state | Actual recurring publication rights, issue/portion sales or technically evidenced newsletter/content delivery in the declared observation window |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One selected function from profile_entitlement, profile_single, profile_issue, profile_portion or profile_newsletter; quality/term/edition/endpoint declared |
| How much | 1 profile-specific unit; D is the corresponding eligible count/equivalent count. Common Item(s) does not make unlike profiles additive or interchangeable |
| How well | Publisher/title, schedule, complete issue versus exact portion, language/accessibility/rendition, correction policy, rights/users/devices and technical completion evidence; no inferred reading |
| How long or cycle | Actual offered subscription term or single-issue right duration; identified publication date/edition/cycle and delivery window for event profiles. Observation dates/timezone and partial-period convention explicit |
| reference_flow_link | `publication_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | On-line newspaper or periodical service, declared functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | selected profile; title/publisher/periodicity; issue/portion/message/work identity and correction/version; content completeness/format/language; term/rights/user and devices; observation UTC/local boundaries; recipient and exact technical endpoint/event predicate; failed/retry/cache/prefetch treatment; D; content reuse allocation; provider/network/receiving/human-use boundary; calendar-life/EOL modes and gaps |

Declare every required qualifier in the dataset metadata or equivalent package field. A service-product UUID is unresolved; verified Count/property/unit identities establish only the measuring scale. No conversion from a grant/request/byte/click to human reading is permitted without independent matching evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| profile_entitlement | publication_service | Number of items | Item(s) | One actual-term subscription entitlement for one specified eligible account/seat and title/bundle/quality stratum. Term is the actual sold/offered year/month/week or other declared calendar term, not a forced year. D=sum_e duration(union(valid same-entitlement same-stratum intervals[e]) intersect W)/duration(T_e), where T_e is that contract term with actual UTC endpoints; collect disjoint stock/time slices and fractional periods. Use homogeneous term convention, rights and bundle; disclose differing actual term durations. Retain reserved idle and valid-contract outages; remove time after effective cancellation, retain failed work. Sessions/devices do not create extra seats. This is term-equivalent access readiness, not a delivered issue count, achieved uptime or reading. |
| profile_single | publication_service | Number of items | Item(s) | One accepted single-copy entitlement grant to one identified complete issue/edition and specified recipient/licence, with actual access/retention term. D=count unique accepted eligible issue-entitlement grants in W, net actual revoked/refunded grants under disclosed rule. Grant is not successful delivery or reading. Allocate coherent full grant-term support/lifecycle to the sold grant cohort; an arbitrary annual account count cannot stand in for one single sale, nor can incomplete future support be claimed complete. |
| profile_issue | publication_service | Number of items | Item(s) | One complete identified issue/edition/version delivered to one specified technical recipient endpoint in its declared completion window. D=count unique eligible issue-version-recipient completion events in W, by predeclared repeat-delivery policy. Validate all required resources or agreed equivalent rendition, not just HTML shell or response200. Retries/ranges reconstruct one unit, alternative formats are not automatically extra issues, and304 alone is not a new full-body delivery. No access entitlement or human reading is implied. |
| profile_portion | publication_service | Number of items | Item(s) | One specified article, headline set, section or other exact newspaper/periodical portion/version delivered to one declared technical endpoint. D=count unique eligible portion-version-recipient completions in W. A headline set must state its members/completeness and periodicity; it is not the whole newspaper. Do not add portions and their parent issue as equivalent outputs; different portion scopes/quality stay separate. |
| profile_newsletter | publication_service | Number of items | Item(s) | One identified periodic newsletter/headline message issue/version completely received at one declared recipient endpoint. D counts unique message-issue-version-recipient events satisfying a declared evidenced completion predicate within W. Specify actual scope (recipient mailbox server, complete client copy or another testable endpoint); an origin SMTP accept/queue, tracking pixel, click, resend or open event alone is neither proof of this complete endpoint nor human reading. Missing final evidence stays incomplete/unknown, not completed by assumption. Use one-off delivery count, not invented annual rights; if choosing an SMTP-handoff-only intermediate study, label its different partial function and do not claim this final profile. |
| event_temporal_modes | profile_issue; profile_portion; profile_newsletter | Declared event temporal mode | Item(s) | Declare one event mode. complete_cohort: C is the exact eligible completed-event cohort selected by completion dates in W, D=count(C); numerator includes all-period attributable original/incremental content production, preparation/holding, failed/retried work, delivery and declared endpoint/support scope for C, including periods before or after W as the function requires. W selects completions, not a clip on historic production. period_throughput: D counts completions in W and numerator is only actual same-W resource inventory, including unfinished/carry-in/carry-out work; label the result a period resource/completion ratio with carry-over/in-progress stocks, not complete lifecycle per delivered item. Never combine the two modes, hide missing historical production or infer causal per-delivery burden from the period ratio. Reconcile every shared pre-request, inter-event holding/cache and idle/reserved pool across completed cohorts, incomplete/future cohorts and other beneficiaries; report residual/unknown allocation, no silent disappearance or forced allocation only to successful requests. |
| measurement_strata | all profiles | Profile-specific count | Item(s) | Choose exactly one profile/content/quality/rights/endpoint/term stratum per dataset. Heterogeneous profiles, complete issues and portions, publication titles with unmatched scope or different endpoint milestones are not one additive denominator. Profile-specific secondary indicators require independently matched cohorts and full definitions; report each separately. |
| measurement_bytes | technical workload | Data quantity | GB | 1GB=10^9 bytes;GiB=2^30 bytes;1byte=8bits. Keep original interface/layer/up/down/headers/reset/compression and retry semantics. Account origin/cache-fill/replication/validation/failed/prefetch traffic as actual workload, not all as final publication output; do not sum path copies as a unique payload. No universal kWh/GB or bytes-to-reading factor. |
| measurement_energy | electricity cards | Net calorific value | kWh | Actual AC end-use only, declared voltage/geography/mix. Native energy MJ;1kWh=3.6MJ once on linking. Meter hierarchy distinguishes IT equipment, charging, facility cooling/power and grid versus generated supply; no electricity duplication by server role. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared recurring publication/content cohort, rights/delivery profile and actual provider/owned resources in observation window W |
| starting_condition_role | Foreground activity boundary with traceable upstream content and ICT lifecycle |
| product_classification_scope | CPC3.0 84312 |
| recursive_input_rule | Same-category acquired issue/portion service enters once with exact rights/content/stage scope; do not recursively rebuild or add embedded editorial/hosting work |
| upstream_dataset_requirement | Compatible reporting/licensed content, equipment/civil manufacture, actual hosting/CDN/email/access, electricity/utilities, maintenance and matching EOL treatment |
| disclosure | Selected profile, window/cohort, content creation/reuse/corrections, owned/provider network/receiving and optional reading boundary, native units, idle/allocation and gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_content` | content lifecycle | Include attributable reporting/research, acquired manuscript/photo creation, verification, editing/layout, software/access operation, issue assembly, corrections and actual support/travel. Link an existing content cohort to its original creation plus incremental updates by evidenced reuse/allocation across digital, print, archive and other outputs. Existing/licensed/free content is not zero; do not re-charge full original creation to every access. State excluded stages as incomplete, never call access-only operation a complete publication lifecycle. | `itu-l1410-2024`; `unsd-cpc3-2025` |
| `boundary_delivery` | all profiles | Include actual origin/API/cache/mail/rights/storage processing, failed/retried/partial requests, prefetch, bot/security traffic, cache fill/replication and retained idle resources in the attributable numerator even when not eligible output. Separate legitimate publication work from unrelated site services by full resource allocations. HTTP variants/validators support traceability; cache hit is not zero lifecycle burden, and no protocol status alone proves all required publication resources or human use. | `rfc9111-2022`; `itu-l1410-2024` |
| `boundary_receiving` | network and terminals | Include actual delivery path and technical receiving endpoint work consistent with selected function, including mailbox-provider stage where that is the endpoint. Access entitlement uses an evidenced actual or explicitly modelled opportunity/use scenario while retaining no-use access/hosting baseline; do not impute a successful download. Keep subsequent human reading/playback/scrolling separate and include only with declared measured/modelled time/content scenario, allocating other/offline use. Comparing studies must match this boundary; absence of a reading measurement is not proof of zero or reading completion. | `itu-l1410-2024` |
| `boundary_supplier` | owned and purchased systems | Choose a full compatible hosting/CDN/mail/access provider lifecycle OR documented disjoint resource/stage components. Cover capital/manufacture, operation including idle/cooling/power, software/support and EOL once; bills and money alone are not lifecycle inventories. Provider native h/instance-h/GB-month/GB/execution must retain class and scope. Variable activity cannot erase zero-use reserved subscriptions; no fabricated conversion from cost, stored GB or send attempts to completed outputs. Actual fixed, mobile and satellite access belong to the real provider network lifecycle, not mandatory all routes at once. | `itu-l1410-2024` |
| `boundary_material` | actual facilities and fate | Include actual attributed offices/facilities, equipment manufacture, backup, cooling, transport/maintenance and matched retirement; complete supplied stages substitute once. Cards below are conditional physical exchanges. Add separate atomic cards for each actually used omitted fuel/refrigerant/terminal/chemical, pollutant and receiving compartment; no generic mixed stream. Missing water chemistry, material fate or provider stages remain review, not assumed zero. | `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `editorial` | Content acquisition, reporting and editing | required | Attributable original content and each correction/reuse cohort, owned or purchased | Foreground or compatible provider lifecycle | per reference flow |
| `publication` | Issue assembly, rights and correction operation | required | Actual assembly, account/rights, subscription/single sale and revision activities | Foreground or compatible provider lifecycle | per reference flow |
| `delivery` | Origin, cache and email delivery | required | Actual owned delivery resources or compatible disjoint purchased packages | Foreground or compatible provider lifecycle | per reference flow |
| `receiving` | Access network and technical receiving | required | Actual network and receiving endpoint consistent with selected profile; optional human-use scenario separate | Foreground or compatible provider lifecycle | per reference flow |
| `facilities` | Facilities, cooling and maintenance | conditional | Actual attributable offices/sites and own cooling/power not embedded in provider supply | Foreground or compatible provider lifecycle | per reference flow |
| `retirement` | Matched asset retirement and external treatment | conditional | Every actual owned asset lifecycle and fate not embedded in a supplier package | Foreground or compatible provider lifecycle | per reference flow |

### Process: Content acquisition, reporting and editing (`editorial`)

#### Inputs

##### Product flows

###### Editorial workplace electricity (`editorial_electricity`)

Actual AC end-use electricity. Non-overlapping interval/mode meters include attributable baseline, idle, backup and cooling/power losses only once; calc_energy.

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
  - Lower: min(H_editorial_electricity)
  - Upper: max(H_editorial_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for editorial_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Editorial laptop computer (`editorial_laptop`)

Actual reporting/writing/editing equipment; integrated hardware is counted once. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Editorial laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Editorial desktop computer (`editorial_desktop`)

Actual distinct editing/layout workstation; a software role is not another physical machine. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Editorial desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital news camera (`editorial_camera`)

Actual separate camera used for the selected publication content; not repeated when a phone performs photography. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Digital news camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital interview audio recorder (`editorial_recorder`)

Actual separate interview recorder, not a duplicate phone feature. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Digital interview audio recorder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Editorial smartphone (`editorial_phone`)

Actual mobile reporting/capture hardware and publication share. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Editorial smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Licensed news manuscript supply service (`acquired_manuscript`)

One identified externally supplied manuscript/version and licence scope, with upstream reporting/editorial lifecycle. Purchased rights alone are not evidence of zero creation burden; calc_content.

- Selected flow: Licensed news manuscript supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

###### Licensed news photograph supply service (`acquired_photo`)

One identified external news photograph/version and licence scope; separate from a manuscript and from own camera activities; calc_content.

- Selected flow: Licensed news photograph supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_content`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

###### Passenger rail transport service (`reporting_rail`)

Actual attributable reporting/editorial rail journeys with passenger distance, class and geography; calc_transport.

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

###### Passenger air transport service (`reporting_air`)

Only actual reporting air travel, evidenced route/class and passenger distance; do not assume air travel for every issue; calc_transport.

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

###### Passenger car transport service (`reporting_road`)

Actual reporting road vehicle travel, specifying propulsion/occupancy and avoiding fuel-plus-complete-transport duplication; calc_transport.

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
  - Lower: min(H_reporting_road)
  - Upper: max(H_reporting_road)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for reporting_road
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Issue assembly, rights and correction operation (`publication`)

#### Inputs

##### Product flows

###### Publication production and rights electricity (`publication_electricity`)

Actual AC end-use electricity. Non-overlapping interval/mode meters include attributable baseline, idle, backup and cooling/power losses only once; calc_energy.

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
  - Lower: min(H_publication_electricity)
  - Upper: max(H_publication_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for publication_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Publication production server (`production_server`)

Actual self-managed rendering/CMS/account server; shared roles/virtual instances do not multiply physical stock. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication production server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication production storage appliance (`production_storage`)

Actual separately inventoried storage assembly, not drives already inside a complete server package. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication production storage appliance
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
  - Lower: min(H_production_storage)
  - Upper: max(H_production_storage)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### On-line newspaper or periodical service, declared functional profile (`publication_service`)

Exactly one selected profile: actual-term subscription entitlement, single-issue entitlement, complete-issue delivery, specified-portion delivery, or periodic newsletter delivery. The function and denominator follow profile_entitlement/profile_single/profile_issue/profile_portion/profile_newsletter, never the same function merely because units are Item(s).

- Selected flow: On-line newspaper or periodical service, declared functional profile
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

### Process: Origin, cache and email delivery (`delivery`)

#### Inputs

##### Product flows

###### Publication origin and delivery electricity (`delivery_electricity`)

Actual AC end-use electricity. Non-overlapping interval/mode meters include attributable baseline, idle, backup and cooling/power losses only once; calc_energy.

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

###### Publication origin server (`origin_server`)

Actual separate origin/API/web/mail server hardware; not an invented appliance for every protocol or duplicated CMS. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication origin server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication cache server (`cache_server`)

Only actual owned edge/application cache; stored copies, validation and idle remain in resource accounting. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication cache server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication site router (`delivery_router`)

Actual own site network device outside complete supplier packages. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication site router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication site Ethernet cable (`site_cable`)

Actual physical installed cable length and configuration, not data path distance. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication site Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reserved publication virtual-machine service (`hosted_compute`)

Provider-native reserved instance-h with actual vCPU/memory/region/class; keep idle. Whole hosting lifecycle replaces included server/energy/cooling/retirement; calc_suppliers.

- Selected flow: Reserved publication virtual-machine service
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

###### Hosted publication object storage service (`hosted_storage`)

Native stored GB-month with actual calendar/partial-month convention, replication, retention and storage class. Not transferred GB; calc_suppliers.

- Selected flow: Hosted publication object storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### CDN publication data delivery service (`cdn_delivery`)

Actual supplier-native CDN egress GB/layer/region. Specify inclusion of cache-fill/storage/requests, idle and full lifecycle; add disjoint components only when not already included; calc_suppliers.

- Selected flow: CDN publication data delivery service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Reserved newsletter delivery platform service (`mail_platform`)

Specified platform capacity, sender/recipient scope and native reserved hours including zero-send readiness; whole provider package or disjoint baseline only; calc_suppliers.

- Selected flow: Reserved newsletter delivery platform service
- Flow property / unit: Platform reservation duration / h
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
  - Lower: min(H_mail_platform)
  - Upper: max(H_mail_platform)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for mail_platform
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Newsletter email transmission execution service (`mail_execution`)

Provider-native actual send execution/attempts, including failed/retried executions. This is supplier workload, not completed newsletter output; exclude executions embedded in a whole platform package; calc_suppliers.

- Selected flow: Newsletter email transmission execution service
- Flow property / unit: Execution count / execution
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
  - Lower: min(H_mail_execution)
  - Upper: max(H_mail_execution)
  - Unit: execution
  - Basis: Per reference flow, independently screened by qa_matched_records for mail_execution
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Publication Internet transit transport service (`origin_transit`)

Actual native transit GB by interface and layer, not repeated CDN/native recipient copies. Only disjoint from CDN/hosting/network packages; calc_suppliers.

- Selected flow: Publication Internet transit transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Publication Internet uplink reservation service (`reserved_link`)

Actual reserved link-hours with endpoints/bandwidth/availability; keep idle zero-traffic baseline. Separate variable transit only when evidence proves non-overlap; calc_suppliers.

- Selected flow: Publication Internet uplink reservation service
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

### Process: Access network and technical receiving (`receiving`)

#### Inputs

##### Product flows

###### Publication receiving endpoint electricity (`receiving_electricity`)

Actual AC end-use electricity. Non-overlapping interval/mode meters include attributable baseline, idle, backup and cooling/power losses only once; calc_energy.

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

###### Publication receiving laptop computer (`reader_laptop`)

Actual technical receiving/declared use; allocate publication activity versus other/offline work. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication receiving laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication receiving desktop computer (`reader_desktop`)

Actual desktop endpoint, not mandatory when a different terminal receives the content. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication receiving desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication receiving smartphone (`reader_phone`)

Actual mobile or fixed-Wi-Fi receiving hardware; network category follows actual access, not phone label. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication receiving smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication receiving tablet computer (`reader_tablet`)

Actual tablet endpoint and partial receiving/use share. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication receiving tablet computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication electronic reading device (`reader_ereader`)

Only actual compatible e-reader for declared rendition; no universal e-reader assumption. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication electronic reading device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication receiving premises router (`reader_router`)

Actual CPE only when not already inside the selected whole access provider lifecycle. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Publication receiving premises router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Publication fixed Internet access reservation service (`fixed_access`)

Actual fixed subscriber connection-hours, capacity/quality and technology, with full access lifecycle and baseline retained; publication share justified separately, no complete connection per download; calc_suppliers.

- Selected flow: Publication fixed Internet access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Publication mobile data transport service (`mobile_access`)

Actual mobile provider-native data GB and network layer/quality/lifecycle. Baseline allocated within full provider service or a documented disjoint reservation card, never assumed zero for idle; calc_suppliers.

- Selected flow: Publication mobile data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Publication mobile access reservation service (`mobile_reservation`)

Conditional native access-hours with actual coverage/capacity/quality and idle readiness; only disjoint from complete mobile transport, preserving subscription baseline at zero publication bytes; calc_suppliers.

- Selected flow: Publication mobile access reservation service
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

###### Structural steel for publication facilities (`site_steel`)

Actual facility structural net stock, not complete-building duplicate. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Structural steel for publication facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for publication foundations (`site_concrete`)

Actual attributable foundation net stock. Measured physical stock and matching actual-resource-window calendar-life share; calc_assets.

- Selected flow: Concrete for publication foundations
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

###### Tap water for publication cooling (`cooling_water`)

Actual external makeup water, preserve whole solution mass and evidenced water-component fraction; calc_cooling.

- Selected flow: Tap water for publication cooling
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

### Process: Matched asset retirement and external treatment (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired editorial laptop computer (`retired_editorial_laptop`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired editorial laptop computer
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
  - Lower: min(H_retired_editorial_laptop)
  - Upper: max(H_retired_editorial_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_editorial_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired editorial desktop computer (`retired_editorial_desktop`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired editorial desktop computer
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
  - Lower: min(H_retired_editorial_desktop)
  - Upper: max(H_retired_editorial_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_editorial_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired digital news camera (`retired_editorial_camera`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired digital news camera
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
  - Lower: min(H_retired_editorial_camera)
  - Upper: max(H_retired_editorial_camera)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_editorial_camera
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired digital interview audio recorder (`retired_editorial_recorder`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired digital interview audio recorder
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
  - Lower: min(H_retired_editorial_recorder)
  - Upper: max(H_retired_editorial_recorder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_editorial_recorder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired editorial smartphone (`retired_editorial_phone`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired editorial smartphone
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
  - Lower: min(H_retired_editorial_phone)
  - Upper: max(H_retired_editorial_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_editorial_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired publication production server (`retired_production_server`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication production server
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
  - Lower: min(H_retired_production_server)
  - Upper: max(H_retired_production_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired publication production storage appliance (`retired_production_storage`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication production storage appliance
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
  - Lower: min(H_retired_production_storage)
  - Upper: max(H_retired_production_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired publication origin server (`retired_origin_server`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication origin server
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

###### Retired publication cache server (`retired_cache_server`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication cache server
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

###### Retired publication site router (`retired_delivery_router`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication site router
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

###### Retired publication site Ethernet cable (`retired_site_cable`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication site Ethernet cable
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

###### Retired publication receiving laptop computer (`retired_reader_laptop`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication receiving laptop computer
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

###### Retired publication receiving desktop computer (`retired_reader_desktop`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication receiving desktop computer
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

###### Retired publication receiving smartphone (`retired_reader_phone`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication receiving smartphone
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

###### Retired publication receiving tablet computer (`retired_reader_tablet`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication receiving tablet computer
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

###### Retired publication electronic reading device (`retired_reader_ereader`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication electronic reading device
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
  - Lower: min(H_retired_reader_ereader)
  - Upper: max(H_retired_reader_ereader)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reader_ereader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired publication receiving premises router (`retired_reader_router`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired publication receiving premises router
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

###### Retired structural steel for publication facilities (`retired_site_steel`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired structural steel for publication facilities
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

###### Retired concrete for publication foundations (`retired_site_concrete`)

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

- Selected flow: Retired concrete for publication foundations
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

Only this matched physical asset/cohort. Mutually exclusive measured net kg, count×measured kg/Item(s), actual cable m×measured kg/m, or native material kg; calc_retirement.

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
| `allocation_hierarchy` | shared editorial/ICT resources | Use dedicated content/resource records first; subdivide separable work, then justified physical drivers with complete resource denominators. Separate title/issue/content creation from delivery and fixed readiness from load-driven work. Allocate one resource total among publication profiles, other services, print/archives and unused commitments as evidenced. Include all beneficiaries in weight totals, apply one service/cohort share and divide by matching D once. Revenue/cost can be a disclosed sensitivity fallback only when physical linkage is unavailable, not a universal default. | `itu-l1410-2024` |
| `allocation_content` | reused and corrected content | Maintain an original-work/version/reuse cohort ledger: assign original creation and each incremental correction once across all licensed/print/digital/archive beneficiaries using evidenced production effort, content scope or other justified driver. Separate work identity from rendition and parent issue/portion. Original acquisition and owned production of the same work are alternatives; a licence price does not replace upstream burden. Future reuse totals/lives need evidence and uncertainty; no assumed infinite reuse, full recreation per download or zero existing content. | `iptc-newsml-g2-235`; `itu-l1410-2024` |
| `allocation_idle` | baseline, failure and user devices | Keep failed/retried/robot/prefetch/correction/cache-fill work in the selected service numerator as attributable, not completed output. Allocate reserved platform/storage/link idle by evidenced entitlement/capacity/time; zero traffic does not erase reserved burden. Receiving devices use justified technical receiving and optional human-use shares versus all other/offline work. Full supplier packages replace embedded equipment, energy and retirement, not added to them. | `itu-l1410-2024`; `rfc9111-2022` |
| `allocation_life` | capital, recovery and claims | Use observation-window in-service calendar intersections, not historical age or powered-on hours, and evidenced useful lives. Retirement matches the same asset/cohort/time mode and measured mass bridge. Internal recovered chemical transfers cancel; usable recovered product and waste are distinct batches, no automatic recycling/avoided-paper/travel credits. A digital publication cannot claim an avoided print edition without a separate matched comparative system. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | publication | profile denominator and endpoint | contracts, issue/version manifest and endpoint logs | profile and event_temporal_modes; selected completed cohort and all-period resource windows versus W; title/schedule; complete issue/portion members; work/version/rendition; recipient/rights/seat; contract term/start/end; W/timezone/UTC; grants/cancellation/refund; cache/range/retry/prefetch/304; actual endpoint receipt/completeness predicate; failures/unknown; D | Reconcile unique profile-specific contract/grant/completion ledger and independent content integrity/resource list. Deduplicate fragments/attempts/representations without losing workload. Count only the declared predicate, never infer full receipt or reading from an HTTP/SMTP status or click | Item(s); actual calendar time | every grant/change/completion, window reconciliation | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_content` | editorial; publication | content creation, acquisition and reuse | work orders, licences and original work/version ledger | work/issue/portion/version; author/supplier; original versus increment; actual production start/end/window and historical reporting/editing/layout meters, asset service dates/stock/life and other physical inputs/hours; acquired manuscript/photo count/licence; all print/digital/archive/reuse beneficiaries and weights; provenance/lifecycle; share | Trace each content creation/correction cohort and all reuse scope. Link purchased content to supplier primary lifecycle or explicit upstream gap. Effort-hours are allocation/activity records, not a physical emission flow, and rights fee is not an energy unit | Item(s); effort-h | each original/update/reuse contract | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_energy` | editorial; publication; delivery; receiving | electricity and allocation | calibrated meter/mode records | resource/site/device/meter; AC voltage/mix; interval kWh and modes/population; idle/standby/charging/cooling; provider scope; shares/complete weight total | Use non-overlapping interval meter hierarchy and representative actual mode samples. Reconcile site/grid/generator/IT/facility balances; nameplate power is not annual measured consumption | kWh; h | interval/season/mode, full applicable resource window | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_assets` | editorial; publication; delivery; receiving; facilities | physical stock and calendar life | asset/configuration and engineering records | asset/cohort/model; actual count/net kg/physical m; assembly/constituents; installation/retirement and profile-specific actual resource window (including historical production); disjoint stock-change slices; calendar useful life and evidence; corresponding intersection T; beneficiary/share | Reconcile actual stock and integrated kits, new/reused/rented assets and one physical unit across virtual roles. Calendar in-service includes powered-off/sleep/idle; active use only a separately evidenced allocation key | Item(s); kg; m; calendar time | every stock change, full applicable resource window | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_suppliers` | delivery; receiving | native supplier resources and baseline | primary provider inventory, contracts and counters | provider/stage/region; actual native instance-h/GB-month/GB/h/execution; instance/platform/link/mail/storage capacity/class/replication; original calendar month partial rule; traffic layer; attempts/failures; reserved idle; content/energy/capital/cooling/network/terminal/EOL coverage; overlaps; share | Verify native unit with actual capacity/endpoints and lifecycle; choose whole package or disjoint baseline/variable/stage components. Preserve reserved no-use/failed workload. If supplier uses another native unit, author a specific atomic card and evidenced conversion rather than force these example units | instance-h; GB-month; GB; h; execution | each reservation/usage/month; full W | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_transport` | editorial; facilities | reporting, capital deployment, repair and recovery | dated journeys, work orders and matched cohort routes | stage/date/job/asset/cohort; passenger/vehicle-km; actual route/class/occupancy; capital deployment/recovery lifetime route; W/calendar T/L; actual-year maintenance versus replacement deployment; provider coverage; share | Keep native passenger versus vehicle distances distinct. Reporting and actual W repairs use observed journeys directly; initial capital deployment and annual-equivalent recovery follow linked asset/cohort calendar mode. Avoid complete transport plus embedded fuel duplication | passenger-km; vehicle-km | each journey/stage and life/cohort plan | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_utilities` | facilities | backup fuel and emissions | fuel stock, generator meter and stack/carbon evidence | opening/receipts/closing/external transfers; diesel kg; generated electricity boundary; fossil carbon fraction/oxidation or measured stack kg; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile all stock transfers and measured use, no assumed emission/carbon fractions. Generated electricity is not added again as purchased supply Reconcile source-specific releases with the net total on the same boundary. | kg; kWh | each fuel/use event and W balance | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_cooling` | facilities | water-component and chemical stocks | meters, composition/density and whole-system charge/transfer records | all inlets/outlets/stocks; solution kg or original m3; actual temperature/composition/density kg/m3; water fraction; water-component kg; vapour/drift/blowdown/direct freshwater and pollutants; equipment+cylinder R134a opening/closing, separately purchased bulk versus equipment-contained precharge, equipment LCI charge coverage/gaps, charge-inside-equipment imports/exports versus recovered bulk usable/waste batches and recipient, internal recovery; share | One complete equipment-plus-store boundary. Convert m3 to solution kg once by evidenced finite positive density, then water kg by evidenced finite water fraction[0,1]; balances use water-component kg, waste solution flow retains full mass. Equipment-contained charge included in equipment LCI enters stock reconciliation only, not a second bulk purchase. Trace each exported batch as charge still inside equipment OR separately recovered usable/waste bulk, never both. Internal chemical recovery/recharge cancels, never subtract twice | kg | each transfer/service; monthly/W balance | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |
| `cp_retirement` | retirement | asset/cohort mass and fate | calibrated net weights, cohort and treatment ledgers | asset/cohort/model/configuration; count or actual physical cable m; matched measured kg/Item(s) or kg/m; native structural/battery kg; net batch weighing; packaging/contained parts; annual-equivalent T/L or actual dated events; external waste/usable/in-situ/unknown fate fractions; destination/treatment and supplier coverage; share | Match each waste card to its asset and choose one measured native mass bridge. Keep modelled lifecycle EOL versus actual W event ledger separate and coherent with manufacturing/cohort time. Unknown/unrecovered fate not silently collected waste or zero | kg; Item(s); physical m; calendar time | each measured batch/event and matched cohort | Complete profile-specific resource windows: eligible W entitlement intervals, full single-grant term, W-only period throughput or matched all-period event cohort; explicit sampling/gaps | All selected title/profile resources and actual technical endpoints | per reference flow | Original logs, contracts, calibration, definitions, provider scope and reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | publication_service | Calculate D by the selected normative profile in section4 only: term-equivalent interval union for profile_entitlement; unique accepted/reconciled issue grants for profile_single; unique complete issue/portion/message-version-recipient events for profile_issue/profile_portion/profile_newsletter. Use actual local-to-UTC calendar boundaries, partial periods and predeclared deduplication/milestone policy. D must be finite positive. Apply event_temporal_modes: W selects completed events; complete_cohort uses matched all-period resources, period_throughput uses same-W resources and is explicitly a partial throughput ratio. Ongoing profile_entitlement uses only actual resource intervals matching its eligible W-intersected entitlement intervals and their attributed content share; profile_single uses its coherent complete grant-term cohort. Output=1Item(s). Do not sum heterogeneous profiles or count failed/prefetch/range/304/SMTP handoff as completed units by default. | cp_function | one specified functional unit | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_content` | acquired_manuscript; acquired_photo; editorial resources | First build each historical original/correction work inventory B_c from its actual production-window meters, dated asset stock/calendar T/L and other physical activities, before beneficiary allocation; current delivery W must not clip this historical production window. Distinct resource-to-work allocation and work-to-beneficiary reuse allocation each partition their own complete totals once; use their combined attribution for each final physical row, with one division by matching D. Then assign B_c and purchased-work lifecycle/count to evidenced matching beneficiaries; own creation versus purchased original are alternatives. Do not rerun calendar amortization or add current editorial meters already represented by B_c. In complete_cohort include all-period matched B_c and updates; period_throughput includes only production resources in W and discloses historical-content omission, never a complete lifecycle claim. Original-plus-incremental creation is allocated across all traceable reuse beneficiaries; do not multiply the whole original by every view, licence or rendition. For single-issue rights use coherent full grant-term production/support; for W-based ongoing entitlements use documented cohort temporal share once, not a second life fraction. Physical ICT inputs still use their own meter/calendar rules; content effort-hours are not added as emissions. | cp_content; cp_function | specific work/physical inputs per reference flow | `itu-l1410-2024`; `iptc-newsml-g2-235` |
| `calc_energy` | editorial_electricity; publication_electricity; delivery_electricity; receiving_electricity | Each electricity card=sum(non-overlapping measured interval kWh×one attributable resource/profile share)/D. Integrate representative measured mode power×actual mode/population hours before share. Include fixed readiness, failures/retries/prefetch and attributable cooling/power losses once. Select the actual resource time window by profile and event_temporal_modes: complete_cohort covers its associated all-period work; period_throughput covers W only. Historical editorial B_c uses actual historic production meters before reuse allocation, never current-W clipping or a duplicate current meter charge. For ongoing profile_entitlement, meters/models and content shares match the eligible entitlement intervals inside W used in D; do not divide full-contract consumption by a fractional observed entitlement denominator. Only profile_single uses complete grant-term meter/model coverage, with an explicit incomplete-stage flag if missing. Reconcile pre-request/inter-event/cache/idle pools across all cohorts including incomplete/future work; unknown shares block completeness, not silently zero. | cp_energy; cp_function | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | editorial_laptop; editorial_desktop; editorial_camera; editorial_recorder; editorial_phone; production_server; production_storage; origin_server; cache_server; delivery_router; site_cable; reader_laptop; reader_desktop; reader_phone; reader_tablet; reader_ereader; reader_router; site_steel; site_concrete; backup_battery | Each physical asset input=sum_s(net physical stock count/kg/m in disjoint slice s×T_s/L_s×one attributable share)/D. T_s is calendar in-service duration intersected with the relevant actual resource window: eligible W-intersected entitlement-resource intervals for ongoing profile_entitlement (matching its fractional D), coherent full grant-term for profile_single, W for period_throughput, and all associated work periods for complete_cohort; historical original-content B_c uses its actual production window before content reuse allocation, not present delivery W. No second amortization of already built B_c; L_s is evidenced calendar useful life in identical units. Powered-off/sleep/idle included; never historical total age or powered-on hours. Reconcile changes/integrated kits and use the same temporal basis in lifecycle EOL. Missing life/stock does not default to one or zero. | cp_assets; cp_function | each asset native input per reference flow | `itu-l1410-2024` |
| `calc_suppliers` | delivery; fixed_access; mobile_access; mobile_reservation | Each supplier card=actual native instance-h/GB-month/GB/h/execution in matched W/cohort×one attributable share/D. Sum compatible intervals only; preserve actual calendar month convention and finite positive durations. Reserved baseline remains at zero traffic/send count. Whole package OR documented disjoint baseline/variable/stage parts; included owned energy/capital/cooling/network/EOL removed. Count supplier attempts as workload, never newsletter completed outputs. No invented conversion among stored GB, traffic, reservation hours, money and delivered units. Unknown lifecycle/stage/quantity remains review. | cp_suppliers; cp_function | each native supplier input per reference flow | `itu-l1410-2024` |
| `calc_transport` | reporting_rail; reporting_air; reporting_road; maintenance_transport | Actual reporting/support and W maintenance/repair journeys: sum observed native passenger-km or vehicle-km×one attributable share/D, no second T/L. Initial asset deployment: matched lifetime deployment route×associated stock/cohort calendar T/L×one share/D; replacement deployment follows replacement asset/cohort, not ordinary repair. Recovery uses either lifetime route×matching annual-equivalent T/L OR actual dated W recovery route with an explicitly reconciled actual-event EOL/manufacturing mode, never both. Include actual return/mobilization once, preserve vehicle versus passenger units, no full supplier stage or complete transport plus embedded fuel duplicate. | cp_transport; cp_assets; cp_retirement; cp_function | native distance per reference flow | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | Fuel use=opening+external receipts-closing-external transfers - pre-combustion leakage and discard, reconciled to actual generator use. Diesel input=(fuel use + pre-combustion losses)×one share/D. FossilCO2=(measured stack kg OR fuel kg×evidenced fossil-carbon mass fraction×evidenced oxidation fraction×44/12)×one share/D; choose one method.44/12 follows CO2/C molecular-mass balance, not a sourced ITU default emission factor. Other actual combustion pollutants require separate cards/evidence. No fuel-plus-purchased-generated-electricity overlap. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | kg per reference flow | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | For every water inlet/outlet/stock convert measured m3 once to solution kg by actual evidenced temperature/composition density>0, then component-water kg=solution kg×evidenced water fraction[0,1]. Water balance: component opening+all component inputs=component closing+vapour+liquid drift+water in treatment blowdown+direct-water discharge+other evidenced water outlets; all terms kg. Waste solution product/waste amount retains whole solution kg, not only water. Pollutant/solute outputs and actual other receiving bodies need separate elementary cards. R134a release=opening equipment+cylinder stock+all external receipts/precharged imports-closing stock-external precharged exports-waste exports-usable-product exports-other evidenced external transfers. Factory precharge already represented in equipment manufacture LCI appears only as contained-charge stock movement, never a second R134a purchase; independently modelled missing charge must have evidence of equipment-stage non-overlap. External precharged equipment exports include only charge still inside equipment; separately recovered gas goes to usable-product OR waste bulk export once, not also that equipment export. Internal recovery/recharge cancels; classify every physical batch once. Each actual exchange×one share/D; negative/unclosed/unknown residual remains review, no default loss fractions/credits. | cp_cooling; cp_function | specific kg exchange per reference flow | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | First match asset/cohort and choose one mutually exclusive net-mass bridge: direct calibrated net batch kg; equipment Item(s)×matched measured kg/Item(s); physical site-cable m×matched measured kg/m; native steel/concrete/lead-acid stock kg directly. No fixed device weights, route/strand length substitute or double contained parts. Annual-equivalent lifecycle EOL: sum(net stock mass×observed calendar T/L×evidenced external-waste fate fraction×one share)/D, same slices/life as manufacture; it models eventual fate, not actual W disposal. Keep usable recovery, in-situ/unrecovered and unknown fates separate, fractions reconciled to full stock fate. Actual dated W retirement ledger enters only with explicit coherent manufacturing/cohort/temporal reconciliation and measured event mass×fate×one share/D, no second T/L. Never add both modes or supplier-included EOL; zero actual retirements does not erase modelled lifetime EOL. Treatment destination and usable versus waste status require evidence. | cp_retirement; cp_assets; cp_function | each matched waste kg per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | publication_service | One profile and homogeneous quality/rights/content/endpoint/term stratum, unique ledger and actual term/cycle. Complete issue versus portion versus newsletter and work versus version/rendition remain distinct. No SMTP/HTTP/open/click status alone establishes reading or unspecified final completeness. | `unsd-cpc3-2025`; `rfc9111-2022`; `iptc-newsml-g2-235` |
| quality_cohort | all inventories | Declare event_temporal_modes and match D and resource windows: ongoing entitlement uses eligible W intervals/content shares, single grant uses full grant term, events follow their selected mode; match beneficiaries across content creation/reuse, meters, native supplier units, calendar assets and EOL. Historical B_c is first built from its true production dates/meters/assets, then assigned once; reconcile all pre-request/inter-event/idle pools with complete, unfinished/future and other cohorts. Period-throughput ratios disclose carry-in/out/in-progress and historical omission, never full event lifecycle. Distinguish measured/modelled/sampled/absent/missing and disclose representative seasonal coverage. Do not claim full future single-sale support from a partial observed year. | `itu-l1410-2024` |
| quality_accounts | resource and material accounts | One resource total, complete allocation weights, one share and D once; whole package versus component and active/idle/failure workload reconcile. All finite nonnegative physical quantities, fractions in[0,1], positive finite durations/lives/density/weight totals and other divisors. Unknown/zero denominator, mass bridge or unclosed water/chemical/fate balance fails or requires explicit review, never defaults to pass. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | UUID and claim scope | Official direct responses and local integrity receipts establish only actual identity/type/property/unit evidence, not authentication, methodology approval or study completeness. Service and unverified rows remain explicit semantic candidates; no universal content weight, lifetime, reuse count, network factor or human-reading rate. | Official direct evidence and original study records |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | reference and profiles | Require1Item(s) reference with one selected normative profile, all qualifiers, matched positive finite D and window/cohort. Count property does not validate a generic hosting/telecom flow as this publication. Check subscription valid-interval unions and actual term denominators; single-sale accepted grants and coherent full-term support; event delivery completeness/unique-recipient policies. No heterogeneous sum, duplicate session, parent-plus-portion or unknown receipt promoted to complete. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_finite` | all calculations | All raw physical quantities finite nonnegative, all shares/composition/carbon/oxidation/fate fractions finite[0,1]; allocation totals reconcile across every beneficiary. D, every actual W/year/month/term duration, calendar useful life, measured density, kg/Item(s) or kg/m bridge, allocation-weight sum and every other divisor must be finite strictly positive. Missing/nonfinite/zero-negative denominators and unsupported conversion fail or remain explicit review; no default ones/zeros or pass. | `itu-l1410-2024` |
| `validate_lifecycle` | content, supplier, asset and material accounts | Require one declared event temporal mode and coherent all-period cohort versus same-W partial-ratio resources; original/incremental B_c must retain actual historical production dates/meters/calendar assets before reuse allocation, without present-W clipping/double amortization. Reconcile pre-request/inter-event/cache/idle pools across complete, unfinished/future and other beneficiaries with residuals explicit. Require content/reuse evidence, complete provider scope and no package/constituent duplication. Keep failed/idle/cache work numerator separate from completed output. Match observed capital calendar T/L and measured native EOL mass bridges/mode; distinguish real W maintenance from initial deployment and recovery. Verify water-component versus solution, vapour/drift and receiving media, waste-treatment transfer, and whole R134a stocks/external batches with internal cancellation, no equipment-LCI factory-charge plus bulk-purchase duplication or equipment-export plus recovered-bulk duplication. Unknown/negative/unclosed accounts do not pass. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `validate_claims` | comparisons and status | Comparisons require matched profile, title/content scope, quality, term/version/rights, endpoint, usage scenario and lifecycle. No universal kWh/GB, request-to-reading or automatic avoided-print/recycling credit. Report incomplete supplier/content/receipt/retirement and UUID gaps. A mechanical PCR check is not TIDAS validation, scientific approval, authentication or permission to publish. | `itu-l1410-2024` |
| verify_fossil_origin | combustion_co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | `itu-l1410-2024` |
| verify_fuel_draw | backup_diesel | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | `itu-l1410-2024` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional recurring online publication service for one declared profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched title/content/quality/term/rights/endpoint profile and bounded cohort/lifecycle, with actual platform/access route |
| excluded_use | Interchanging entitlement, delivery and reading; heterogeneous item counts; streamed news/archive/agency substitution; universal traffic factors or unsupported full lifecycle |
| required_metadata | All reference qualifiers, unique profile denominator/cohort, work/issue/version/rendition, real native supplier units, content and calendar allocation, endpoint receipt and optional use scenario |
| required_quality_disclosure | Measured/modelled scope, original content and reuse, failures/cache/prefetch/idle, receiving versus reading, provider overlap/gaps, capital/EOL modes, utility balances, unverified identities |
| update_trigger | Publication schedule/content/rights or endpoint change; new term/year/cohort; correction/reuse or platform/network/device migration; life, provider unit or fate change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF440,442–443. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full recurring-publication/portion/newsletter and subscription/single-sale scope; archive exclusion and adjacent news/agency distinctions |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT lifecycle including provider/software/support/network/terminal, specific functional units where relevant, calendar goods and allocation/idle cautions. Profile/cohort/endpoint/content formulas are authored application, no default factors |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional HTTP cache/variant/incomplete/range/304 technical semantics; no human-reading, universal complete-publication guarantee or energy factor |
| iptc-newsml-g2-235 | standard | IPTC NewsML-G2 Specification2.35,§§2.1–2.3. https://iptc.org/std/NewsML-G2/2.35/specification/NewsML-G2-2.35-specification.html | Conditional newsItem identity, alternative renditions and update version; no mandatory publisher implementation, reuse/life/energy factor |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/transfer record principles only; complete site and water-component balance are authored application, no default leakage/GWP factor |
