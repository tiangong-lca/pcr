---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-software
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-line software

## 1. Scope and Applicability

UN CPC3.0 84392 includes software intended to be executed online, except game software; it excludes software downloads84341/84342, online games84391 and online gambling96921. Cover actual non-game online software functions across supported productivity, business, professional, education, analytical, development and other uses where the selected supplied product is evidenced as84392. No brand, browser, subscription, architecture, programming language or file-size restriction is imposed. A thin client/API or hybrid component needs its actual execution/dependency boundary; network connection alone does not convert an offline downloaded product into this category.

UN83152 expressly includes centralized hosted leased applications with or without customization/integration, including office suites, and SaaS/FaaS, in addition to technical streaming infrastructure.83159 includes collocation/storage/data management and cloud infrastructure/PaaS/IaaS. Therefore the source does not establish a universal software-versus-hardware split or classify every SaaS/terminal application as84392. Inspect the actual supplied function, contract, rights, operational responsibility and bundled stages against all relevant notes. A centralized hosted rental/SaaS bundle may overlap83152 even if its user performs online software work. Preserve unresolved mixed/overlapping classification for semantic review, rather than narrowing all84392 away or swallowing83152. This methodology models a selected online software function; it does not accept a classification mapping. Sources: `unsd-cpc3-2025`, PDF418–419,441–442.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-software |
| classification_refs | CPC3.0 84392; `unsd-cpc3-2025` |
| covered_products | Actual online-executed non-game software functions with supported84392 applicability, free/paid/ad-funded and interactive/batch/API routes |
| excluded_products | Downloads84341/84342, online games84391, online gambling96921; no automatic adoption of overlapping83152/83159 hosted/leased/infrastructure supply |
| representative_product | One homogeneous task outcome, logical-workspace execution-hour or actual offered-term online-function access unit |
| production_route | Original/reused software → build/release/update → real backend execution/state/storage and interface/access → declared result endpoint or supported execution/access; mandatory support and physical lifecycle |
| market_state | Actual product/version/feature/workload and quality/rights with declared endpoint, service period and classification assessment |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Exactly one profile_task, profile_execution_hour or profile_term_access; requests, provider invocations, user-hours and task outcomes are different functions |
| How much | 1 profile-specific Item(s), with D eligible unique outcomes, evidenced workspace execution seconds/3600 or homogeneous term equivalents |
| How well | Product/function/version, input complexity/size/workload, output/commit/delivery checkpoint, quality/precision/freshness/latency/availability, workspace capacity/concurrency, rights/support and classification evidence |
| How long or cycle | Actual task/request/cohort outcome and support closure, declared execution state/window or offered term/calendar convention, with real UTC/timezone boundaries |
| reference_flow_link | `online_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Online non-game software service, declared functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | selected profile and temporal mode; actual supplied product/contract and84392 versus83152/83159/download/game assessment; function/version/features; input/output/workload/quality class; semantic completion or execution-state predicate and endpoint; request/task/workspace/idempotency keys; concurrency/retry/cache/background/cancellation; homogeneous offered term/seat/capacity/calendar; W/cohort/resource windows; promised support/retention closure; actual backend/provider/client and optional downstream-use scope; original/update reuse, full idle pools, life/mass/fate gaps |

Every qualifier must be stated in metadata or equivalent fields. Count is the scale for one declared service unit, not a verified online-software product identity or time-unit UUID.3600seconds/hour is an exact time definition, not an energy or productivity factor.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| profile_task | online_service | Number of items | Item(s) | One homogeneous declared software task/result, e.g. a specified saved document operation, committed transaction or completed analytical job, with exact input/workload/precision and promised output endpoint. D counts unique real task-id/idempotency outcomes satisfying the predeclared semantic checkpoint, not frontend requests, HTTP200, queue admission, CPU exit or nested function calls. Server commit versus delivered usable result are different endpoints/strata; if delivery/persistence is promised, fulfil it. Deduplicate retry of the same semantic result; evidenced intentional new tasks count under actual policy. A partial workflow is not a full workflow unless itself the declared function. No human reading, approval or business productivity inferred. |
| profile_execution_hour | online_service | Number of items | Item(s) | One logical software workspace/instance hour of evidenced eligible online execution states for a specified feature/workload/capacity/quality class. D=sum_workspace duration(union(eligible real execution intervals))/3600 using actual wall-clock seconds; overlapping tabs/connections in the same workspace do not multiply hours. Declare interaction/processing/background and idle/paused/abandoned state rules using application/client/server evidence, not just logged-in/page-open time or CPU time. Excluded idle still remains in resource numerator. Distinct concurrent workspaces require actual identities/capacity, not invented users. This is technical workspace time, not human work/attention, outcome count or provider vCPU-hours. |
| profile_term_access | online_service | Number of items | Item(s) | One actual online-function access/readiness term for homogeneous offered term/calendar definition, seat/workspace/capacity/catalogue/quality and supported classification; not a standalone licence. D=sum same-entitlement eligible interval unions inside W/actual offered term duration with UTC endpoints. Do not mix month/year offers as equal1; natural calendar date-length variation within the same convention is retained, no fixed365day year. Preserve valid reserved idle/outages and due support; remove effectively cancelled intervals, never replace by achieved uptime or assume executions. Numerator covers matching eligible W resource intervals plus software share, not full-term resources over fractional observed D. |
| event_temporal_modes | task and execution cohorts | Profile-specific count | Item(s) | Select complete_cohort or period_throughput. Complete C includes every admitted eligible task/session started in W or fully specified finite cohort, including failed/no-output attempts; D uses its own eligible outcome/time across all periods, numerator all matched historical software, preparation/holding, execution/client/result and promised required support. Every member has a real evidenced terminal outcome and all mandatory support/retention obligations in the promised function are closed. Cutoff is not failure/completion; unknown/open/censored outcomes or unclosed support allow only partial/period/scenario reporting, never complete by disclosure. Period-throughput uses only same-W resources and output/time with carry-in/out/in-progress/failed-work bridge; label partial period ratio, not complete per-task lifecycle. No annual numerator over multi-period D. |
| measurement_comparability | all profiles | Function/quality/profile strata | Item(s) | Select one profile and homogeneous feature/function/version, input/output complexity, result precision/freshness, endpoint, capacity/concurrency, rights/support and temporal mode. Unlike tasks/apps or task count/workspace-hours/term rights are non-additive; no unconditional request-to-result, invocation-to-task or time-to-human-work conversion. Separate indicators use separate D and reconciled resource attribution; comparison requires matched function/quality/workload and client/support/lifecycle boundaries. Cache reuse may satisfy a result only with the actual required state/freshness/endpoint evidence, not zero burden. |
| measurement_units | traffic and electricity | Physical quantities | GB; kWh | 1GB=10^9bytes;GiB=2^30bytes;1byte=8bits. Retain actual layer/interface/up/down/compression/retry/reset; source/CDN/request copies are not unique results. Stored GB-month, reserved instance-h and provider execution are distinct native inputs, not user tasks. AC end-use needs actual voltage/geography/mix; native MJ1,kWh3.6 converted once. No global kWh/GB/request/user-hour/function-call efficiency factor or duplicate IT/client/facility/grid/generator energy. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual non-game online function, contract/classification assessment, feature/version and selected profile/cohort |
| starting_condition_role | Foreground online software function with original/update and actual execution/support lifecycle |
| product_classification_scope | CPC3.0 84392 |
| recursive_input_rule | Actual acquired same-function component enters once with scope/version/stage, no recursive recreation or duplicated owned development/runtime |
| upstream_dataset_requirement | Compatible software/component creation, build/update/support, native compute/storage/platform/network, actual clients/utilities/physical manufacture and EOL |
| disclosure | Functional/classification overlap and profile, semantic/technical outcome, all resource windows/idle pools, provider/owned/client and required versus optional support/use, parameters/gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_applicability` | online function and hosting overlap | Use complete UN notes for online non-game software and explicit83152 hosted leased applications/SaaS/FaaS and83159 services. The same office or browser label is insufficient; preserve contract/function evidence, mixed supply segmentation and unresolved semantic review. Method applicability does not independently accept84392 or reclassify all83152 supply as mere hardware. An identical actual supplied function/stage cannot become two final outputs under this method and application-service-provisioning merely because applicability overlaps. Genuinely distinct contracted outputs require explicit functional segmentation and one complete resource allocation; otherwise retain one selected reference and alternative or unresolved applicability. | `unsd-cpc3-2025` |
| `boundary_software` | original/reused and updated software | Include actual design/coding/review, acquired components, build/test/sign/release, deployment/security remediation, documentation and support/travel. Historical original/incremental B_c first uses real production-window meters, dated physical stock/calendar life/EOL and activities before allocation across all versions/products/beneficiaries. Old/free/open-source code is not zero; full original is not repeated per request, tenant or line of code. NIST SSDF1.1 supplies scoped development/release evidence context only, not mandatory certification/protocol or environmental factors. | `itu-l1410-2024`; `nist-ssdf11-2022` |
| `boundary_execution` | actual application work and state | Include actual backend/API/database/worker/accelerator/frontend/client activities and data upload/state/replication/result delivery/retention within the promised function, plus failed/retried/cancelled/queued and background/system work as attributable. A provider invocation is a resource attempt, not automatically a business task. Actual input preparation or downstream user work beyond the promised software function is separately declared; no productivity/reading/approval claim. Machine clients have no presumed human user. | `itu-l1410-2024` |
| `boundary_support` | mandatory support and optional continuation | Main result includes all resources needed to fulfil the selected promised function: access/authentication, execution/commit, actual promised result endpoint and required persistence/retention, availability/help/update obligations as applicable. Complete cohorts require real outcomes and closure of those obligations even after execution returns. Arbitrary later user editing, offline analysis or unrelated future operation is an explicit extension, not a place to hide required support. Ongoing access profile uses its actual eligible W intervals/due support, not entire-contract resources over a fractional term denominator. | `itu-l1410-2024` |
| `boundary_pools` | pre-request/inter-request and idle pools | Include held code/releases, warm instances, storage/cache replicas and refresh, connection/security/control and zero-use workspace/capacity reservations. Partition every mutually exclusive calendar pool to actual cohorts/entitlements, other functions and explicit unfinished/future/unresolved buckets by complete evidenced physical/reservation-time weights. Assigned baseline enters selected numerator before D once, never erased at zero tasks. Material residual blocks complete claims; no invented future tasks/infinite software life or successful-traffic-only allocation. | `itu-l1410-2024`; `rfc9111-2022` |
| `boundary_supply` | owned and purchased lifecycle | Choose full compatible component/development/compute/database/platform/storage/CDN/access lifecycle OR documented disjoint stages/resources. Native provider units/class/region and idle remain; bills alone are not LCI. Complete packages replace embedded hardware/energy/cooling/network/software/support/EOL once; VMs/function roles do not multiply physical assets. Add one atomic card per actual omitted device/chemical/fuel/waste/pollutant/medium. Real releases enter physical balances regardless of permission, unknown quantities/media stay gaps; no default life/weight/energy or recovery credits. | `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `development` | Online software creation, build and maintenance | required | Actual original, component and update software lifecycle, owned or acquired | Foreground or compatible provider lifecycle | per reference flow |
| `execution` | Actual online application execution and persistence | required | Owned execution resources or compatible disjoint supplied stages | Foreground or compatible provider lifecycle | per reference flow |
| `delivery` | Client interface, access control and result delivery | required | Actual admitted software function and promised result endpoint | Foreground or compatible provider lifecycle | per reference flow |
| `client` | Actual client operation and contract-required support | required | Client/network and required support consistent with selected function | Foreground or compatible provider lifecycle | per reference flow |
| `facilities` | Facilities, cooling and maintenance | conditional | Actual attributable offices/sites and own cooling/power not embedded in provider supply | Foreground or compatible provider lifecycle | per reference flow |
| `retirement` | Matched physical asset retirement | conditional | Actual owned lifecycle fate not embedded in supplied services | Foreground or compatible provider lifecycle | per reference flow |

### Process: Online software creation, build and maintenance (`development`)

#### Inputs

##### Product flows

###### Online software development electricity (`development_electricity`)

Actual AC end-use, matched true development/execution/support window and non-overlapping mode/interval measurements; attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_development_electricity)
  - Upper: max(H_development_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for development_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online software developer laptop (`developer_laptop`)

Actual design/code/review/documentation workstation, shared product use allocated. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software developer laptop
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software developer desktop (`developer_desktop`)

Actual separate workstation, not another machine per developer software role. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software developer desktop
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software build and test server (`build_server`)

Actual CI/build/test hardware; containers/runners/virtual machines share physical stock. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software build and test server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software client test smartphone (`test_phone`)

Actual mobile/browser compatibility hardware outside other counted client stock. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software client test smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software signing hardware security module (`signing_module`)

Only actual distinct signing/security device, not duplicate hosted signing. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software signing hardware security module
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Licensed document-processing software component supply service (`document_component`)

Actual identified component/version and rights with upstream development/support; not presumed for every app; calc_software.

- Selected flow: Licensed document-processing software component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Licensed database-engine software component supply service (`database_component`)

Actual component/version distinct from provider database operation and user stored data; calc_software.

- Selected flow: Licensed database-engine software component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Licensed numerical-solver software component supply service (`solver_component`)

Conditional actual numerical/professional/analytical component with upstream creation and update scope; calc_software.

- Selected flow: Licensed numerical-solver software component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Licensed identity-middleware software component supply service (`identity_component`)

Actual authentication/identity component/version; complete acquired code lifecycle substitutes overlapping own creation; calc_software.

- Selected flow: Licensed identity-middleware software component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Contracted online software development service (`contract_development`)

Actual provider-native development hours and project/team/resource lifecycle, not cost-to-electricity conversion; calc_suppliers.

- Selected flow: Contracted online software development service
- Flow property / unit: Development service duration / h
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
  - Lower: min(H_contract_development)
  - Upper: max(H_contract_development)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for contract_development
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger rail transport service (`development_rail`)

Actual development/support journey scope, not a trip per execution; calc_transport.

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

###### Passenger car transport service (`development_road`)

Actual propulsion/occupancy/route, no complete transport plus fuel duplicate; calc_transport.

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
  - Lower: min(H_development_road)
  - Upper: max(H_development_road)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for development_road
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual online application execution and persistence (`execution`)

#### Inputs

##### Product flows

###### Online application execution electricity (`execution_electricity`)

Actual AC end-use, matched true development/execution/support window and non-overlapping mode/interval measurements; attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_execution_electricity)
  - Upper: max(H_execution_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for execution_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online application execution server (`application_server`)

Actual web/API/worker/database roles on physical servers; virtual roles do not multiply a machine. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online application execution server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Graphics-processing accelerator board (`accelerator_board`)

Conditional actual separate GPU board for supported workload, excluded if already in the chosen complete server assembly. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Graphics-processing accelerator board
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online application persistent storage appliance (`execution_storage`)

Actual separate storage assembly with user/task state, replicas and retention; no embedded-drive duplicate. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online application persistent storage appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online execution site router (`execution_router`)

Actual owned application network device outside a complete provider package. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online execution site router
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
  - Lower: min(H_execution_router)
  - Upper: max(H_execution_router)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for execution_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online software site Ethernet cable (`site_cable`)

Actual physical cable length/configuration, not route or strand distance. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software site Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reserved online application virtual-machine service (`hosted_compute`)

Actual native instance-h with vCPU/memory/region/configuration, preserving zero-use capacity and complete/disjoint lifecycle; calc_suppliers.

- Selected flow: Reserved online application virtual-machine service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Managed application database instance service (`managed_database`)

Actual provider-native database instance-hours, storage/replication/availability and stage coverage. Exclude already included compute/storage; calc_suppliers.

- Selected flow: Managed application database instance service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Hosted function execution service (`function_execution`)

Actual provider-native function invocation unit, memory/runtime/region and cold-start/idle lifecycle scope. Attempts/retries/nested functions are resource workload, not one completed user task each; calc_suppliers.

- Selected flow: Hosted function execution service
- Flow property / unit: Execution count / execution
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Hosted online application object storage service (`hosted_storage`)

Actual native stored GB-month with replica/class/retention and true partial-calendar-month convention, not traffic GB; calc_suppliers.

- Selected flow: Hosted online application object storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Reserved online application platform service (`reserved_platform`)

Actual platform-hours/capacity with native lifecycle and zero-use readiness; classify supplied contract under actual83152/83159 overlap rules, not automatically this reference; calc_suppliers.

- Selected flow: Reserved online application platform service
- Flow property / unit: Platform reservation duration / h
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

### Process: Client interface, access control and result delivery (`delivery`)

#### Inputs

##### Product flows

###### Online software interface and result delivery electricity (`delivery_electricity`)

Actual AC end-use, matched true development/execution/support window and non-overlapping mode/interval measurements; attributable standby/idle/cooling/power losses once; calc_energy.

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

###### Online software frontend server (`frontend_server`)

Actual separate frontend/rights/result server only; not duplicate application-server roles. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software frontend server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software interface cache server (`cache_server`)

Actual separate edge/session cache outside full CDN/provider scope. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software interface cache server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### CDN online software interface delivery service (`cdn_delivery`)

Actual native egress GB/layer/region and request/cache/idle coverage. UI asset delivery is not application-task completion; calc_suppliers.

- Selected flow: CDN online software interface delivery service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Online software Internet transit transport service (`transit`)

Actual native transit outside overlapping frontend/hosting/CDN/access packages, not a sum of unique result copies; calc_suppliers.

- Selected flow: Online software Internet transit transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Online software Internet link reservation service (`reserved_link`)

Actual link-hours and endpoints/bandwidth/quality including reserved idle, disjoint from full network supply; calc_suppliers.

- Selected flow: Online software Internet link reservation service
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

###### Online non-game software service, declared functional profile (`online_service`)

One selected homogeneous completed-task result, logical-workspace execution-hour, or actual-term function access unit. Profiles and output checkpoints are distinct; requests, provider invocations and user work are not equivalent.

- Selected flow: Online non-game software service, declared functional profile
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

### Process: Actual client operation and contract-required support (`client`)

#### Inputs

##### Product flows

###### Online software client operation electricity (`client_electricity`)

Actual AC end-use, matched true development/execution/support window and non-overlapping mode/interval measurements; attributable standby/idle/cooling/power losses once; calc_energy.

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

###### Online software client desktop computer (`client_desktop`)

Actual client rendering/control/data transfer and required result use, not automatically a full user-work day. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software client desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software client laptop computer (`client_laptop`)

Actual compatible client and other/offline workload share. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software client laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software client smartphone (`client_phone`)

Actual mobile/web client; network class follows actual fixed-Wi-Fi/mobile service. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software client smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software client tablet computer (`client_tablet`)

Conditional actual tablet for supported application interface. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software client tablet computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software API client server (`client_machine_server`)

Actual machine-to-machine/API client hardware outside complete provider scope; no human user presumed. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software API client server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Online software client premises router (`client_router`)

Actual CPE not embedded in complete access package, no one router per request. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Online software client premises router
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
  - Lower: min(H_client_router)
  - Upper: max(H_client_router)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for client_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online software fixed Internet access reservation service (`fixed_access`)

Actual fixed connection-hours/class/route and life, with justified software share/idle baseline; full package replaces embedded CPE/network; calc_suppliers.

- Selected flow: Online software fixed Internet access reservation service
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
  - Lower: min(H_fixed_access)
  - Upper: max(H_fixed_access)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for fixed_access
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Online software mobile data transport service (`mobile_access`)

Actual provider-native mobile GB/layer/quality and lifecycle, not a purchased allowance or completed task; calc_suppliers.

- Selected flow: Online software mobile data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Online software mobile access reservation service (`mobile_reservation`)

Conditional native access-hours preserving actual reserved capacity/coverage/readiness; only disjoint from full mobile data lifecycle; calc_suppliers.

- Selected flow: Online software mobile access reservation service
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

###### Structural steel for online software facilities (`site_steel`)

Actual facility structural net stock, not complete-building duplicate. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Structural steel for online software facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for online software foundations (`site_concrete`)

Actual attributable foundation net stock. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

- Selected flow: Concrete for online software foundations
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

Only actual lead-acid backup chemistry/net stock; other chemistries need distinct cards. Use measured actual stock and evidenced calendar life at the matching resource window; calc_assets.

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

###### Tap water for online software cooling (`cooling_water`)

Actual external makeup water, preserve whole solution mass and evidenced water-component fraction; calc_cooling.

- Selected flow: Tap water for online software cooling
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

### Process: Matched physical asset retirement (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired online software developer laptop (`retired_developer_laptop`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software developer laptop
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
  - Lower: min(H_retired_developer_laptop)
  - Upper: max(H_retired_developer_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_developer_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software developer desktop (`retired_developer_desktop`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software developer desktop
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
  - Lower: min(H_retired_developer_desktop)
  - Upper: max(H_retired_developer_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_developer_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software build and test server (`retired_build_server`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software build and test server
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
  - Lower: min(H_retired_build_server)
  - Upper: max(H_retired_build_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_build_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software client test smartphone (`retired_test_phone`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software client test smartphone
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
  - Lower: min(H_retired_test_phone)
  - Upper: max(H_retired_test_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_test_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software signing hardware security module (`retired_signing_module`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software signing hardware security module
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
  - Lower: min(H_retired_signing_module)
  - Upper: max(H_retired_signing_module)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_signing_module
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online application execution server (`retired_application_server`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online application execution server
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
  - Lower: min(H_retired_application_server)
  - Upper: max(H_retired_application_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_application_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired graphics-processing accelerator board (`retired_accelerator_board`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired graphics-processing accelerator board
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
  - Lower: min(H_retired_accelerator_board)
  - Upper: max(H_retired_accelerator_board)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_accelerator_board
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online application persistent storage appliance (`retired_execution_storage`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online application persistent storage appliance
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
  - Lower: min(H_retired_execution_storage)
  - Upper: max(H_retired_execution_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_execution_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online execution site router (`retired_execution_router`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online execution site router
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
  - Lower: min(H_retired_execution_router)
  - Upper: max(H_retired_execution_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_execution_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software site Ethernet cable (`retired_site_cable`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software site Ethernet cable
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

###### Retired online software frontend server (`retired_frontend_server`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software frontend server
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
  - Lower: min(H_retired_frontend_server)
  - Upper: max(H_retired_frontend_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_frontend_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software interface cache server (`retired_cache_server`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software interface cache server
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

###### Retired online software client desktop computer (`retired_client_desktop`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software client desktop computer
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

###### Retired online software client laptop computer (`retired_client_laptop`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software client laptop computer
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

###### Retired online software client smartphone (`retired_client_phone`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software client smartphone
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

###### Retired online software client tablet computer (`retired_client_tablet`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software client tablet computer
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

###### Retired online software API client server (`retired_client_machine_server`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software API client server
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
  - Lower: min(H_retired_client_machine_server)
  - Upper: max(H_retired_client_machine_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_machine_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired online software client premises router (`retired_client_router`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired online software client premises router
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

###### Retired structural steel for online software facilities (`retired_site_steel`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired structural steel for online software facilities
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

###### Retired concrete for online software foundations (`retired_site_concrete`)

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

- Selected flow: Retired concrete for online software foundations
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

Matched physical asset/cohort only; measured native mass and coherent lifecycle/event mode; calc_retirement.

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
| `allocation_software` | original/update and reusable components | Direct project/version records first. Historical B_c contains real development/build/test/support physical resources before reuse. Resource-to-project and project-to-version/product/beneficiary partitions each apply once on complete totals; final combined attribution divided by matched D once. Software reuse is not hardware calendar life. Acquired complete code/development replaces overlapping own creation; fees/lines of code/request counts are not default environmental drivers, and justified proxies need uncertainty/sensitivity. | `itu-l1410-2024` |
| `allocation_execution` | tenant/task and fixed/variable resources | Use direct resource traces/meters first, then justified workload/capacity-time/retention or reservation keys with all beneficiaries. Partition each complete warm/idle/pre-request/inter-request storage/control/compute pool to selected cohorts/entitlements, other functions and explicit unresolved/in-progress buckets; assigned baseline enters unit numerator even with no variable activity. Retain failed/retried/queued/cancelled/background work, not just successful tasks. Unresolved material pools prevent complete claims; no invented future results to absorb them. | `itu-l1410-2024` |
| `allocation_supply` | provider, client and hardware fate | Whole supplied stages replace included hardware/power/cooling/network/software/support/EOL once; native stages and shared client/VM hardware remain disjoint. Calendar capital uses actual resource-window intersections, while task/session use is a separate evidenced share versus all other/offline work. Task cancellation, software deletion or expired account is not physical hardware retirement; modeled lifecycle EOL and actual-period disposal of the same asset/stage are alternative coherent modes, never summed. No automatic recovery/recycling/avoided-travel/productivity credit. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | execution; delivery; client | semantic task, execution state or access interval | contract/app/client/server outcome and state records | actual supplied product and83152/83159 overlap assessment; profile/mode; app/function/version/features; input size/complexity and result quality/freshness/precision/endpoint; task/idempotency/attempt/commit/delivery keys; real success/failure/cancellation/open/censored outcomes; workspace/instance/concurrency; actual eligible execution/idle/background states/timestamps; homogeneous offered term/seat/catalogue/capacity/calendar and W/UTC intervals; mandatory support/retention obligations and per-member closure; D | Validate semantic outcome and promised endpoint/persistence, not HTTP/queue/CPU completion alone. Deduplicate retries/nested invocations and same-workspace overlaps; retain all resource attempts. Execution intervals need actual application-state evidence, not human attention. Complete cohort requires every real terminal and required support closed; cutoff is not failure, unresolved is partial/scenario. Access uses actual eligible same-term W unions | Item(s); wall s; calendar time | every request/state/outcome/support event and term change | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_software` | development; execution; delivery | historic original/update and reuse beneficiaries | project/component/version and dated physical activity records | original/reused/increment project/version; actual historic design/build/test/release/security/support windows; meters, asset service dates/stock/life/EOL/travel; acquired component/provider stages; all versions/products/beneficiaries and effort/reuse shares; required promised support versus unrelated future work | Build physical B_c at true production dates before assigning reuse shares; current service W never clips historic creation. Resource-to-project and project-to-beneficiary are separate complete partitions, not repeated hardware amortization; whole acquired development versus own work alternatives. Effort and money are records/proxies, not physical emissions/energy | Item(s); effort-h; physical units | each project/version/update and source resource window | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_energy` | development; execution; delivery; client | actual backend/client/facility energy and shares | calibrated interval/mode and execution resource records | site/device/resource/AC supply; profile resource windows; interval kWh/mode-time/population; historic production; backend/client/GPU/database/control/charging/facility/backup boundaries; failed/retry/queue/background/prefetch/cache/idle pools; all workload/tenant/task/reservation weights and share | Reconcile non-overlapping device/site/grid/generator/provider measurements and representative actual modes; integrate power/time only with real state/population evidence. Meter/trace whole fixed and variable pools, not only foreground request CPU, and no historical-to-current window substitution or nameplate assumption | kWh; h | interval/mode/season in true matched windows | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_assets` | development; execution; delivery; client; facilities | real physical stock and calendar life | asset/configuration/cohort and engineering records | asset/model/assembly; net native Item(s)/kg/physical m; install/retire/hold dates and disjoint stock slices; true historic production or actual profile resource window; calendar in-service intersection T/evidenced life L; complete provider/constituent scope and all beneficiary shares | Reconcile installed/rented/reused stock and actual physical host sharing, no one machine per VM/function/tenant. In-service calendar includes off/sleep/idle; active use is a separate share, not life. Historic software B_c uses its own production-window hardware factor before reuse. Software/account/task exit is not hardware EOL | Item(s); kg; m; calendar time | every stock change and true resource window | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_suppliers` | development; execution; delivery; client | native compute/platform/database/network and idle | primary provider lifecycle, contracts/reservations and counters | provider/region/product/stage with83152/83159 assessment; native development h/instance-h/platform h/function execution/GB-month/GB/access h; vCPU/memory/runtime/database/storage/class/concurrency/replicas; cold-start/idle and true calendar month; all attempts/traffic layer; whole or partial development/hardware/energy/cooling/network/client/support/EOL; all holding pools/beneficiaries/weights and window | Verify native resource unit/class and complete provider stage scope; choose whole supply OR documented disjoint stages/baseline/variable components. Retain idle/reserved/cold-start/failure resources with complete pool weights. Bills, invocations, instance-hours and bytes do not establish semantic task or user work; other native units need specific atomic cards and conversion evidence | h; instance-h; execution; GB-month; GB | each contract/reservation/invocation/use/month and full pool | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_transport` | development; facilities | development/support, deployment, repairs and recovery | dated journey/work orders and matched asset routes | stage/date/job/asset/cohort; native passenger/vehicle distance/route/occupancy; actual historic/current resource window; initial deployment/recovery lifetime route and associated T/L; real repair versus replacement deployment; provider coverage and share | Actual development/support/repair journeys direct in true windows, not re-amortized. Capital deployment and annual-equivalent recovery use matched asset/cohort T/L; actual event recovery needs coherent manufacture/EOL mode. Keep passenger/vehicle units and full transport/fuel non-overlap | passenger-km; vehicle-km | each dated journey/stage | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_utilities` | facilities | backup fuel and emissions | fuel stock, generator meter and stack/carbon evidence | opening/receipts/closing/external transfers; diesel kg; generated electricity boundary; fossil carbon fraction/oxidation or measured stack kg; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile all stock transfers and measured use, no assumed emission/carbon fractions. Generated electricity is not added again as purchased supply Reconcile source-specific releases with the net total on the same boundary. | kg; kWh | each fuel/use event and matched resource-window balance | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_cooling` | facilities | water-component and chemical stocks | meters, composition/density and whole-system charge/transfer records | all inlets/outlets/stocks; solution kg or original m3; actual temperature/composition/density kg/m3; water fraction; water-component kg; vapour/drift/blowdown/direct freshwater and pollutants; equipment+cylinder R134a opening/closing, separately purchased bulk versus equipment-contained precharge, equipment LCI charge coverage/gaps, charge-inside-equipment imports/exports versus recovered bulk usable/waste batches and recipient, internal recovery; share | One complete equipment-plus-store boundary. Convert m3 to solution kg once by evidenced finite positive density, then water kg by evidenced finite water fraction[0,1]; balances use water-component kg, waste solution flow retains full mass. Equipment-contained charge included in equipment LCI enters stock reconciliation only, not a second bulk purchase. Trace each exported batch as charge still inside equipment OR separately recovered usable/waste bulk, never both. Internal chemical recovery/recharge cancels, never subtract twice | kg | each transfer/service; monthly/W balance | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |
| `cp_retirement` | retirement | asset/cohort mass and fate | calibrated net weights, cohort and treatment ledgers | asset/cohort/model/configuration; count or actual physical cable m; matched measured kg/Item(s) or kg/m; native structural/battery kg; net batch weighing; packaging/contained parts; annual-equivalent T/L or actual dated resource-window events; external waste/usable/in-situ/unknown fate fractions; destination/treatment and supplier coverage; share | Match each waste card to its asset and choose one measured native mass bridge. Keep modelled lifecycle EOL versus actual resource-window event ledger separate and coherent with manufacturing/cohort time. Unknown/unrecovered fate not silently collected waste or zero | kg; Item(s); physical m; calendar time | each measured batch/event and matched cohort | True historic software and selected profile windows: complete all-period cohort, partial same-W ratio or eligible term intervals; sampling/gaps explicit | All selected project/function/profile and actual provider/owned/client resources | per reference flow | Original state/contract records, calibrated measurements, complete provider/pool/cohort scope and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | online_service | For profile_task D=count unique eligible semantic task outcomes at specified commit/result endpoint with promised support; retries/nested invocations are not new tasks. For profile_execution_hour D=sum logical-workspace union eligible actual execution wall seconds/3600, no overlapping-tab duplicates or CPU/user-hour substitution. For homogeneous profile_term_access D=sum same-entitlement eligible W interval unions/actual offered-term duration, no mixed month/year equivalence or fixed365days. Complete cohort uses its entire admitted population, all-period outcome/time and matched resources with real terminal plus required support/retention closure for every member; unknown/open/censored/cutoff is partial/period/scenario only. Partial period ratio uses same-W numerator/D and carry-over/in-progress bridge. Output fixed1Item(s). | cp_function | one selected functional unit | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_software` | document_component; database_component; solver_component; identity_component; development resources | Build each original/incremental B_c from actual historic design/build/test/support meters, physical stock×true source-window calendar T/L, travel and matching EOL before service D. Resource-to-project and project-to-all-version/product beneficiaries each partition complete totals once; final combined attribution/D once. Acquired full components/development versus identical own work are alternatives. Complete cohort includes matched all-period B_c/required support; access assigns evidenced software share to eligible W function; partial throughput only same-W production with explicit historic omission, not full lifecycle. Do not re-amortize B_c hardware or add already-covered current measurements. | cp_software; cp_assets; cp_energy; cp_function | specific software/physical input per reference flow | `itu-l1410-2024` |
| `calc_energy` | development_electricity; execution_electricity; delivery_electricity; client_electricity | Each electricity row=sum(non-overlapping measured interval kWh×one final attributable share)/D; measured mode-power×actual state/population hours may precede share. Use true historic B_c windows before reuse, all-period complete cohort/execution/support/holding windows, eligible W access intervals or W-only partial throughput as applicable. Reconcile fixed/variable warm, idle, cache, storage, control, failed/retry/background and client pools to all beneficiaries/residuals; assigned baseline enters numerator once, not just successful request CPU. No current-W clipping of history, duplicate B_c/whole-provider/client/facility or grid/generator energy. | cp_energy; cp_software; cp_function | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | developer_laptop; developer_desktop; build_server; test_phone; signing_module; application_server; accelerator_board; execution_storage; execution_router; site_cable; frontend_server; cache_server; client_desktop; client_laptop; client_phone; client_tablet; client_machine_server; client_router; site_steel; site_concrete; backup_battery | Input=sum_s(net physical Item(s)/kg/m stock in disjoint slice s×T_s/L_s×one final attributable share)/D. T_s is actual in-service calendar intersection with true historic software window, all-period execution/required-support cohort window, eligible W access intervals or partial same-W period. L_s evidenced calendar life in identical units; include off/sleep/idle, not historical age or active hours. Reconcile hosts/VMs/tenant roles/integrated constituents and changes; software reuse is separate from hardware life, already-built B_c not amortized again. Same-asset same-stage modeled EOL and actual-period disposal are coherent alternatives, never added; account closure/deletion is not hardware retirement. | cp_assets; cp_software; cp_function | native physical input per reference flow | `itu-l1410-2024` |
| `calc_suppliers` | contract_development; execution; delivery; fixed_access; mobile_access; mobile_reservation | Each specific native h/instance-h/execution/GB-month/GB input=actual matching-window quantity×one attributable share/D. Keep native configuration/capacity/region/concurrency/replica/calendar and full lifecycle/classification stage scope. Provider invocation/retry/cold-start is workload, not semantic outcome; reserved idle/persistent-state/support calendar pools reconcile with all beneficiaries, not erased at zero tasks. Choose full package OR disjoint baseline/variable/stage parts without included owned compute/database/storage/client/network/energy/EOL duplicates. No cost/byte/instance/function-to-user-work or result conversion; other native units need separate atomic card/evidence. | cp_suppliers; cp_function | native supplier input per reference flow | `itu-l1410-2024` |
| `calc_transport` | development_rail; development_road; maintenance_transport | Actual dated development/support/repair journey distance in true source/service windows×one share/D, no second T/L. Initial capital deployment uses matched lifetime route×associated asset/cohort calendar T/L×share/D; replacement follows replacement asset. Recovery uses matched lifetime route×annual-equivalent T/L OR actual dated route under coherent manufacturing/actual-event EOL mode, never both. Actual return/mobilization once, passenger/vehicle units distinct, no full supplier transport plus embedded fuel. | cp_transport; cp_assets; cp_retirement; cp_function | native distance per reference flow | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | Fuel use=opening+external receipts-closing-external transfers - pre-combustion leakage and discard, reconciled to actual generator use. Diesel input=(fuel use + pre-combustion losses)×one share/D. FossilCO2=(measured stack kg OR fuel kg×evidenced fossil-carbon mass fraction×evidenced oxidation fraction×44/12)×one share/D; choose one method.44/12 follows CO2/C molecular-mass balance, not a sourced ITU default emission factor. Other actual combustion pollutants require separate cards/evidence. No fuel-plus-purchased-generated-electricity overlap. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | kg per reference flow | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | For every water inlet/outlet/stock convert measured m3 once to solution kg by actual evidenced temperature/composition density>0, then component-water kg=solution kg×evidenced water fraction[0,1]. Water balance: component opening+all component inputs=component closing+vapour+liquid drift+water in treatment blowdown+direct-water discharge+other evidenced water outlets; all terms kg. Waste solution product/waste amount retains whole solution kg, not only water. Record every actual water/pollutant release irrespective of permit/compliance status, including unauthorized or accidental releases; compliance is separate metadata and cannot remove physical balance terms. Unknown amount/medium remains an explicit unresolved release/balance gap, never zero or an assumed freshwater destination. Pollutant/solute outputs and actual other receiving bodies need separate elementary cards; external-treatment wastewater is a waste transfer, not direct freshwater discharge. R134a release=opening equipment+cylinder stock+all external receipts/precharged imports-closing stock-external precharged exports-waste exports-usable-product exports-other evidenced external transfers. Factory precharge already represented in equipment manufacture LCI appears only as contained-charge stock movement, never a second R134a purchase; independently modelled missing charge must have evidence of equipment-stage non-overlap. External precharged equipment exports include only charge still inside equipment; separately recovered gas goes to usable-product OR waste bulk export once, not also that equipment export. Internal recovery/recharge cancels; classify every physical batch once. Each actual exchange×one share/D; negative/unclosed/unknown residual remains review, no default loss fractions/credits. | cp_cooling; cp_function | specific kg exchange per reference flow | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | First match asset/cohort and choose one mutually exclusive net-mass bridge: direct calibrated net batch kg; equipment Item(s)×matched measured kg/Item(s); physical site-cable m×matched measured kg/m; native steel/concrete/lead-acid stock kg directly. No fixed device weights, route/strand length substitute or double contained parts. Annual-equivalent lifecycle EOL: sum(net stock mass×actual resource-window calendar T/L×evidenced external-waste fate fraction×one share)/D, same slices/life as manufacture; it models eventual fate, not actual resource-window disposal. Keep usable recovery, in-situ/unrecovered and unknown fates separate, fractions reconciled to full stock fate. Actual dated W retirement ledger enters only with explicit coherent manufacturing/cohort/temporal reconciliation and measured event mass×fate×one share/D, no second T/L. Never add both modes or supplier-included EOL; zero actual retirements does not erase modelled lifetime EOL. Treatment destination and usable versus waste status require evidence. | cp_retirement; cp_assets; cp_function | each matched waste kg per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | online_service | Require actual supplied function/contract and documented classification assessment including explicit83152 leased-app/SaaS/FaaS and83159 overlap, not brand/UI labels. One homogeneous profile/function/version/workload/quality/endpoint/capacity/right/support stratum; task result, technical workspace-hour, access term and human work are non-additive. Validate semantic outcome/eligible states/actual term separately, no unconditional HTTP/request/invocation/time conversion; comparisons match full function and client/support/lifecycle. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| quality_windows | historic software, cohort and mandatory support | Build historical B_c with true software production meters/assets/calendar/EOL before reuse, not current W. Complete cohort covers entire admitted population including failed/no-output and all-period matched resources, every real terminal and mandatory support/retention evidenced closed. Open/censored/unknown/cutoff is partial/period/scenario only. Partial same-W throughput retains carry-over/in-progress bridge; ongoing access uses eligible W intervals/content share, no whole-term numerator over fractional D. Mandatory promised support main, arbitrary downstream use extension separate. | `itu-l1410-2024` |
| quality_accounts | calendar pools, providers and physical fate | Reconcile all fixed/variable warm/idle/storage/cache/control/reservation pools with complete tenant/task/cohort/other/unfinished/residual shares; assigned baseline enters unit numerator once even at no variable use. Verify full-provider versus component disjoint scope, real native units, actual capital windows/life and mass/fate modes. Measured/modelled/absent/missing distinct; no same-asset/stage modeled EOL plus actual-period disposal. Actual water/pollutant releases enter regardless of permission/compliance; unknown quantities/media are explicit balance gaps, not zero/freshwater. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | identity and claim limits | Official direct identity/type/property/unit responses and local integrity receipt support only compatible UUID use, not new online authentication or scientific approval. Count/energy do not establish this online software product or universal per-request/GB/user-hour factors. UI/commit/queue success alone does not prove the promised endpoint, human productivity or attention. Keep unsupported classification, outcome/support, pool/provider, physical parameter and unverified identity gaps explicit; missing is not default/pass. | Official direct evidence and study original records |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | online_service and profiles | Require fixed1Item(s), actual supplied function/contract and non-game applicability with explicit83152/83159 overlap review, one homogeneous profile and all qualifiers. Verify semantic task/result/persistence endpoint, evidenced logical workspace execution intervals or same-term eligible W access union as selected. No requests/nested invocations/HTTP/CPU/time-as-human-work inference. Unlike tasks, workspace-hours and term rights retain separate D/resource shares; actual term/calendar/seat/capacity/quality homogeneous, no month/year mixing or forced365days. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | software, support and calendar pools | Complete cohort requires every real member terminal plus closure of all mandatory promised support/retention, including after result return; arbitrary cutoff/disclosure is not success/failure/completeness. Unknown/open/censored/unclosed support allows partial/period/scenario only. Match all-period cohort numerator/D versus partial same-W resources/output with carry-over/in-progress; entitlement matches W intervals and software share. Historical B_c uses real source windows before reuse and no repeated asset factor. Entire pre/inter-request warm/idle/holding pools reconcile to all beneficiaries/residuals; material unresolved amount blocks complete claims, no invented future tasks. | `itu-l1410-2024` |
| `validate_finite` | all calculations | Raw physical quantities finite nonnegative; all resource/reuse/water/carbon/oxidation/fate shares finite[0,1] with full weights/fates reconciled. D, actual windows/term/month/year durations, calendar useful lives, measured density/kg-per-item/kg-per-m bridges, all allocation totals and every divisor finite strictly positive. Missing/nonfinite/zero-negative denominators or unsupported unit/time/mass/functional conversion fail or remain explicit review, never default/pass. | `itu-l1410-2024` |
| `validate_lifecycle` | provider, assets and physical balances | Verify full provider substitution once, actual physical capital window/native mass and coherent EOL mode; same asset/stage modeled EOL and actual-period disposal never sum. Initial capital deployment, true repair and matched recovery stay distinct. All actual water/pollutant releases count irrespective of permission, including unauthorized/accidental; compliance separate, unknown amount/medium not zero or assumed freshwater. Separate water-component kg/solution, vapour/drift/receiving medium and external-treatment wastewater. Whole equipment-plus-store R134a balance: equipment-LCI factory precharge only stock not another bulk input, inside-equipment export versus separately recovered usable/waste bulk mutually exclusive, internal recovery cancels. Negative/unclosed/unknown balances do not pass; no universal task/GB/time factor, automatic avoided-product/recycling/productivity or scientific approval claim. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_fuel_draw | backup_diesel | PCR-defined check. Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional selected online non-game software function inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual product/contract/function/profile/quality/workload/endpoint/support and resource/lifecycle scope, classification overlap disclosed |
| excluded_use | Automatic SaaS/FaaS/hosted-app mapping, games/download substitution, mixed task/time/entitlement D, request-as-user-work or generic per-GB/task/user-hour factors |
| required_metadata | All qualifiers and classification assessment, real task/state/access and support ledgers, temporal mode/D/windows, original/update reuse and entire idle pools, native provider/client and physical capital/fate |
| required_quality_disclosure | Measured/modelled/partial classification and semantic outcome, background/failure/retry/queue/idle and open/censored/support coverage, historical and pool/provider residuals, life/mass/utility/identity gaps |
| update_trigger | Supplied contract/function/classification, version/feature/workload/quality/result endpoint or support/retention change; new cohort/window/term, provider/hardware/native unit/life/fate/allocation |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF418–419,441–442. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 84392 non-game online execution and download/game/gambling exclusions; full83152 centralized leased apps including noncustom office/SaaS/FaaS and83159 infrastructure/storage/PaaS/IaaS overlap, no universal software/hardware split |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT software/service/goods lifecycle and realistic scenarios, calendar and shared allocation. Task/state/term/cohort/pool/support/native physical formulas are authored application, no universal coefficients |
| nist-ssdf11-2022 | official_guidance | NIST SP800-218 SSDF1.1,February2022,PS.2–PS.3,PW.4.1,PW.6,PW.8,RV.1.1. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf | Scoped creation/build/test/release/response evidence context only, no classification, certification, compulsory protocol or environmental factor |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional cache/variant/partial/range/304 semantics, not semantic task outcome, user work or energy factor |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Only chemical stock/acquisition/disposition records; actual contained-charge/precharge and water-component methods authored, no default leakage/GWP factors |
