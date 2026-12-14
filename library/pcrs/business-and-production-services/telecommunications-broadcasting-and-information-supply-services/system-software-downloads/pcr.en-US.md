---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.system-software-downloads
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# System software downloads

## 1. Scope and Applicability

CPC3.0 84341 covers electronic files containing system software downloadable and storable on a local device for later execution/installation. It is not limited to operating systems. Use the neighbouring4781 functional descriptions as semantic context: low-level published software managing computer resources and supporting production/execution of applications without being application-specific, including client/network operating systems, integrated network management/server/security/encryption/middleware software, DBMS and development tools/programming languages. Binary/source/buildable distributions, images and full or incremental updates qualify by actual function, not packaging, vendor or price. Drivers, runtimes, hypervisors or firmware require that functional assessment rather than automatic inclusion by name.

Distinguish application downloads84342, software intended for online execution84392 and technical hosting/application provisioning83152.47829 places specific-task utility applications such as standalone anti-virus/compression/viewer tools among applications, while47812 includes integrated network security software; assess function and bundle rather than classify every security label as system software. A simple user-facing database application is not automatically a DBMS. Physical packaged products4781, standalone copyright licensing or custom development are distinct supplied products; their actual contributions may be upstream. A cloud client component can be a local system download without converting its entire SaaS server service into this reference. Unresolved mixed contracts stay review. Sources: `unsd-cpc3-2025`, PDF262–263,418–419,441–442.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.system-software-downloads |
| classification_refs | CPC3.0 84341; `unsd-cpc3-2025` |
| covered_products | Local-storable published system-software distributions across OS, network/middleware, DBMS and development/runtime functions, actual full and incremental releases |
| excluded_products | Application-only files84342; online-executed software84392; standalone hosting83152, physical media and standalone IP licensing/custom development |
| representative_product | One specified full or baseline-dependent package successfully stored, with its actual rights/support; installation/access term are distinct declared profiles |
| production_route | Original/acquired code → build/test/sign/release → repository/rights/cache/network → local complete storage → mandatory support; declared installation/execution extensions separately |
| market_state | Published electronic system-software files, specified version/architecture/edition/licence and declared dependencies |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One selected profile_full_download, profile_increment_download, profile_installed_extension or profile_term_access; full/delta, rights, installation and runtime are not interchangeable |
| How much | 1 profile-specific service unit; D is unique eligible completed packages/install states or homogeneous term-equivalent access |
| How well | System function, exact release/source/binary/build/architecture/edition/language, digest/manifest, dependencies and delta baseline, local endpoint integrity, rights/activation and promised support, installed/use scope |
| How long or cycle | Declared request/cohort outcome and mandatory support closure, actual support term; access uses actual calendar term/W; execution only as specified extension scenario |
| reference_flow_link | `software_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | System-software download service, declared functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile/temporal mode; system function and application/online boundary; package/version/architecture/edition/format/digest/manifest; exact required prerequisites versus optional components; baseline and patch target; recipient/local storage endpoint; completion/dedup rule; rights/keys/activation and mandatory support scope/term; offered-term/calendar stratum; W/cohort/resource windows; original/update reuse and idle pools; install/use/virtualization/hardware/workload boundary; lifecycle/fate gaps |

Declare every qualifier in metadata or an equivalent package field. Verified Count property/group only supplies the scale; it does not establish a compatible system-software service UUID or make different profiles equivalent.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| profile_full_download | software_service | Number of items | Item(s) | One complete declared full-release distribution set stored at the named local endpoint and verified against the trusted release manifest/integrity evidence, with necessary rights/key/download support fulfilled. D counts unique package-version-architecture-edition-recipient eligible completions under declared repeat policy. A multi-file/source/image/container package is one declared set, not one output per file, chunk or mirror. Declare exact functional scope and required pre-existing prerequisites versus supplied dependencies; do not call a partial component the entire OS/DBMS. Installation/execution is not inferred from storage. |
| profile_increment_download | software_service | Number of items | Item(s) | One complete identified delta/patch/update package at local storage, with integrity/rights/support and evidenced specified baseline/version/configuration prerequisite for the promised target. D counts eligible unique increment-baseline-target-recipient completions. It is not a full-release copy and download does not prove application/upgrade. Multi-stage update sets and required prerequisite downloads are traced once; no invented byte-ratio conversion to a full release. Unknown/unavailable baseline blocks the promised usable-update claim, not assumed compatible. |
| profile_installed_extension | software_service | Number of items | Item(s) | Explicit extension: one specified full release installed, or one specified increment applied to a validated baseline, at a named actual hardware/VM configuration and successful agreed usable-state checkpoint, including required local build, restart, activation/dependencies/support. Keep full-install versus patch-apply strata distinct. D counts unique evidenced target installed-state outcomes; installer start/exit or file receipt alone is insufficient, failed/rollback/retry work remains numerator. Installation is not indefinite execution; required acceptance operation belongs here, arbitrary later workload is a separate declared use scenario. This extended function cannot be compared with a download-only unit. |
| profile_term_access | software_service | Number of items | Item(s) | Conditional actual download-access/readiness bundle, not standalone copyright licensing or SaaS: one seat/catalogue/quality offer with one homogeneous actual sold-term definition and duration/calendar convention. D=sum eligible same-seat same-term interval unions inside W/actual contract term duration. Do not mix month/year offers as equal1; natural calendar-month/year date-length differences within the same convention retain actual endpoints, no fixed365days. Include reserved no-download readiness and mandatory support due for these eligible W intervals. Numerator matches the same W intervals plus attributed development share, not whole-contract resources over fractional D. Downloads/installations are separate functions, not assumed. |
| event_temporal_modes | event profiles | Profile-specific count | Item(s) | Declare complete_cohort or period_throughput. Complete cohort C contains all admitted eligible requests/grants started in W or a fully specified bounded cohort, including failed/no-output attempts; D is its own total eligible completions across all periods and numerator its matched original/update, pre-request holding, delivery/local and mandatory promised-support resources. Every member needs a real evidenced terminal outcome and every mandatory support obligation within the promised function must close. Cutoff is not failure/completion; open/censored/unknown outcomes or unclosed required support permit only explicitly partial/period/scenario results, never complete by disclosure. Period throughput uses only same-W resource inventory and completions, with carry-in/out/in-progress and failed work bridge; label partial period ratio, not complete lifecycle per request. Never annual numerator/multi-period D. |
| measurement_identity | all profiles | Function/version/quality strata | Item(s) | Choose one profile and homogeneous system function/scope, full versus increment, baseline/target, architecture/edition/rights/endpoint and temporal convention. No generic file count across unlike products, no HTTP200/304/cache hit as local complete set or installed state. Reassemble retries/range chunks with version/validator/integrity consistency; keep actual failed/prefetch/mirror/replica work. Installation/runtime quantities require independent records, not bytes or licence counts. |
| measurement_units | traffic and energy | Actual physical quantities | GB; kWh | 1GB=10^9bytes,GiB=2^30bytes,1byte=8bits. Preserve native layer/interface/headers/compression/retry/reset; stored GB-month is not traffic GB. Actual AC end-use voltage/geography/mix qualified; energy native MJ1,kWh3.6 converted once. No universal kWh/GB, code-line/build-count/installed-copy or runtime-energy factor; do not duplicate IT/device/charging/facility or grid/generator boundaries. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Specified system-software function/release, baseline, rights and request/access profile with actual provider/owned resources |
| starting_condition_role | Foreground download service linked to full development, distribution and declared local lifecycle |
| product_classification_scope | CPC3.0 84341 |
| recursive_input_rule | Actual same-category acquired component enters once with version/stage/scope; no duplicated owned original or provider development |
| upstream_dataset_requirement | Compatible code/component development, build/test/sign, hosting/CDN/access, physical hardware/facilities, electricity/utilities, maintenance and matched retirement |
| disclosure | Profile/baseline/mandatory support and optional installed/use boundaries; historic original/update and idle pools; ownership/native units/calendar/fate and gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_development` | original and incremental software | Include actual design/coding/review, acquired/reused components, build/test/security verification, signing/packaging, documentation, release/update/remediation and support infrastructure/travel. First build each historical original/increment B_c using its true development-window meters, dated asset stock/calendar life/EOL and activities, then allocate across all versions/products/beneficiaries. Old/free/open-source software is not zero; do not multiply full original development by each download, code line or target architecture. | `itu-l1410-2024` |
| `boundary_release` | release practices | NIST SSDF1.1 supplies contextual practices for release integrity/provenance and archiving, reused components, build tools, testing and vulnerability response. Use actual release records to identify work and mandatory promises; this PCR does not assert SSDF certification, require one signing protocol or adopt security/energy factors from it. | `nist-ssdf11-2022` |
| `boundary_support` | required versus optional local use | Main scope always includes support/resources necessary to fulfil the selected promised function: rights/key/activation or prerequisite delivery and contracted update/help obligations as applicable, even after file transfer. Their missing closure blocks complete claims. Download-only does not promise installation/execution; declared installed extension adds required build/install/reboot/acceptance operation. Arbitrary subsequent execution, user workloads and retention are separately labelled extensions with actual period/hardware/workload/idle scenario; they cannot hide required support outside the main result. System software and applications share hardware/power: justify allocation versus all other workloads, no default100%OS or zero system burden, and distinguish integrated-computing function from download. | `itu-l1410-2024` |
| `boundary_pools` | pre-request and inter-request resources | Include held source/releases/patches, repositories/mirrors, cache fill/refresh, build infrastructure, rights/update availability and idle/reserved capacity. Partition every disjoint calendar pool conservatively to actual request/access cohorts, other functions and explicit unfinished/future/unresolved buckets by complete evidenced capacity/content/reservation-time weights. Assigned baseline enters the selected numerator before D once; zero downloads do not erase it. Unresolved material residual blocks completeness, not moved outside all results or eliminated by invented future downloads/infinite software life. Failed/retried/corrupt/unused-prefetch work stays attributable numerator, not completed packages. | `itu-l1410-2024`; `rfc9111-2022` |
| `boundary_supply` | supplied stages and actual assets | Choose compatible full development/component/hosting/CDN/access lifecycle OR documented disjoint stages/resources, retaining native units and idle. Full packages substitute embedded local hardware, energy/cooling/software/network/EOL once; invoices are not lifecycle inventories. Capture actual OS/network/DBMS/toolchain test routes and compatible receiving devices, not every example for all products. Add one atomic card per actual omitted device/chemical/fuel/waste/pollutant and medium. Cooling/backup and physical retirement remain when owned; no unsupported complete-life or avoided-hardware/recycling claim. | `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `development` | System-software design, development and maintenance | required | Actual original/reused/update development, owned or acquired | Foreground or compatible provider lifecycle | per reference flow |
| `build_test` | Build, compatibility test and release preparation | required | Actual source/binary/delta release route and test matrix | Foreground or compatible provider lifecycle | per reference flow |
| `distribution` | Release rights, hosting and download delivery | required | Actual distribution and selected reference service | Foreground or compatible provider lifecycle | per reference flow |
| `receiving` | Local receiving, required support and declared installation/use | required | Actual receiving endpoint and selected extension, with mandatory promised support in main scope | Foreground or compatible provider lifecycle | per reference flow |
| `facilities` | Facilities, cooling and maintenance | conditional | Actual attributable offices/sites and own cooling/power not embedded in provider supply | Foreground or compatible provider lifecycle | per reference flow |
| `retirement` | Matched equipment and facility retirement | conditional | Actual owned lifecycle fate outside supplied packages | Foreground or compatible provider lifecycle | per reference flow |

### Process: System-software design, development and maintenance (`development`)

#### Inputs

##### Product flows

###### System-software development electricity (`development_electricity`)

Actual AC end-use, matched true development/service window and non-overlapping interval/mode measurements; include attributable standby/idle/cooling/power losses once; calc_energy.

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

###### Software developer laptop computer (`developer_laptop`)

Actual design/coding/review/documentation workstation; no extra machine per software role. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software developer laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software developer desktop computer (`developer_desktop`)

Actual separate desktop, shared with other products by evidenced use. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software developer desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Licensed system-software kernel component supply service (`kernel_component`)

One identified component/version and licence scope with upstream development/build/support; free/open-source is not zero burden. Only actual kernel route; calc_software.

- Selected flow: Licensed system-software kernel component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Licensed network middleware component supply service (`middleware_component`)

Actual identified network/middleware component/version, not an alternative name for an entire OS; calc_software.

- Selected flow: Licensed network middleware component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Licensed database-engine component supply service (`database_component`)

Actual identified DBMS engine component/version, separately from unrelated stored user data; calc_software.

- Selected flow: Licensed database-engine component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Licensed programming-language runtime component supply service (`runtime_component`)

Actual identified compiler/runtime/development-tool component/version and function; full acquired development is not duplicated locally; calc_software.

- Selected flow: Licensed programming-language runtime component supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software`
- Sources: `itu-l1410-2024`

###### Contracted system-software development service (`contract_development`)

Only actual provider-native development hours with project/team/resource and full lifecycle scope; do not convert fees to electricity or add embedded local development resources; calc_suppliers.

- Selected flow: Contracted system-software development service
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

Actual attributable development/support travel, not one journey per download; calc_transport.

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

Actual vehicle route/propulsion/occupancy, no full transport plus embedded fuel duplication; calc_transport.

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

### Process: Build, compatibility test and release preparation (`build_test`)

#### Inputs

##### Product flows

###### System-software build and test electricity (`build_electricity`)

Actual AC end-use, matched true development/service window and non-overlapping interval/mode measurements; include attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_build_electricity)
  - Upper: max(H_build_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for build_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Software build and test server (`build_server`)

Actual CI/build/test server assembly; virtual runners/containers do not each create a physical server. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software build and test server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### System-software network test switch (`test_switch`)

Actual separate network/security/middleware compatibility test hardware. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software network test switch
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Database and system-software test storage appliance (`test_storage`)

Actual separate database/storage test assembly, not drives already in complete server inventory. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Database and system-software test storage appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Embedded system-software test board (`test_board`)

Conditional actual hardware/driver/firmware test platform satisfying the system-software function; not every release requires it. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Embedded system-software test board
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### System-software test smartphone (`test_phone`)

Actual mobile OS/runtime test device, not the same developer or receiving phone counted twice. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software test smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software code-signing hardware security module (`signing_module`)

Actual separate signing device only; hosted signing package substitutes embedded hardware. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software code-signing hardware security module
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
  - Lower: min(H_signing_module)
  - Upper: max(H_signing_module)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for signing_module
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Release rights, hosting and download delivery (`distribution`)

#### Inputs

##### Product flows

###### System-software distribution electricity (`distribution_electricity`)

Actual AC end-use, matched true development/service window and non-overlapping interval/mode measurements; include attributable standby/idle/cooling/power losses once; calc_energy.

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
  - Lower: min(H_distribution_electricity)
  - Upper: max(H_distribution_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for distribution_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Software distribution origin server (`origin_server`)

Actual self-managed repository/rights/activation/update server; shared roles do not multiply stock. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software distribution origin server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software distribution cache server (`cache_server`)

Actual separate mirror/edge cache outside a complete CDN package. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software distribution cache server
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

###### Software release storage appliance (`release_storage`)

Actual separately inventoried release/source/patch archive storage, excluding embedded drives. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software release storage appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software distribution site router (`distribution_router`)

Actual own network device not embedded in provider lifecycle. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software distribution site router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software distribution site Ethernet cable (`site_cable`)

Actual physical cable length/configuration, not route distance or strand-length sum. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software distribution site Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reserved software-distribution virtual-machine service (`hosted_compute`)

Actual native instance-h and vCPU/memory/region/class, preserving idle and full or disjoint lifecycle; calc_suppliers.

- Selected flow: Reserved software-distribution virtual-machine service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Hosted software release object storage service (`hosted_storage`)

Actual native GB-month, replica/retention/class and true partial-calendar-month convention; pre-request holding is retained, not transferred GB; calc_suppliers.

- Selected flow: Hosted software release object storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### CDN software file delivery service (`cdn_delivery`)

Actual native CDN GB/layer/region and cache-fill/requests/idle scope; source egress is not completed local download; calc_suppliers.

- Selected flow: CDN software file delivery service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Software build execution service (`build_execution`)

Actual provider-native build/sign/test job unit and configuration, including failed/rerun work, disjoint from whole compute package; calc_suppliers.

- Selected flow: Software build execution service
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
  - Lower: min(H_build_execution)
  - Upper: max(H_build_execution)
  - Unit: execution
  - Basis: Per reference flow, independently screened by qa_matched_records for build_execution
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reserved software delivery and support platform service (`reserved_platform`)

Actual platform-hours and capacity, including zero-download rights/activation/update readiness and mandatory support; calc_suppliers.

- Selected flow: Reserved software delivery and support platform service
- Flow property / unit: Platform reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Software distribution Internet transit transport service (`transit`)

Actual native transit data only outside overlapping hosting/CDN/access stages; calc_suppliers.

- Selected flow: Software distribution Internet transit transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Software distribution Internet link reservation service (`reserved_link`)

Actual native reserved link-hours with endpoint/bandwidth/quality and idle baseline; calc_suppliers.

- Selected flow: Software distribution Internet link reservation service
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

###### System-software download service, declared functional profile (`software_service`)

One selected full-release download, baseline-specific incremental download, explicitly extended installed result, or homogeneous download-access term. These are distinct functions under the normative profiles.

- Selected flow: System-software download service, declared functional profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_package`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

##### Waste flows

##### Elementary flows

### Process: Local receiving, required support and declared installation/use (`receiving`)

#### Inputs

##### Product flows

###### Software local receiving and declared installation electricity (`receiving_electricity`)

Actual AC end-use, matched true development/service window and non-overlapping interval/mode measurements; include attributable standby/idle/cooling/power losses once; calc_energy.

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

###### System-software client desktop computer (`client_desktop`)

Actual receiving/installation/use endpoint as declared; no full computer per file. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software client desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### System-software client laptop computer (`client_laptop`)

Actual laptop and matching configuration, separating unrelated use. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software client laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### System-software client server (`client_server`)

Actual server/VM-host hardware for server OS/DBMS/network/runtime; virtual machines share real stock. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software client server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### System-software client smartphone (`client_phone`)

Actual mobile system-software endpoint, distinct from unrelated application downloads. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software client smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### System-software embedded client computer (`client_embedded`)

Conditional actual embedded system endpoint, with hardware/function classification evidence. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: System-software embedded client computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software download external solid-state storage drive (`external_drive`)

Only actual separate local storage, not duplicated internal/complete-device storage. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software download external solid-state storage drive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software receiving premises router (`client_router`)

Actual CPE outside complete purchased access lifecycle, no duplicate device per session. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Software receiving premises router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Software fixed Internet access reservation service (`fixed_access`)

Actual fixed connection-hours/capacity/quality with justified software share and idle baseline; full package replaces embedded CPE/network/EOL; calc_suppliers.

- Selected flow: Software fixed Internet access reservation service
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

###### Software mobile data transport service (`mobile_access`)

Actual mobile provider-native GB/interface/quality and lifecycle, not allowance or completed package count; calc_suppliers.

- Selected flow: Software mobile data transport service
- Flow property / unit: Data quantity / GB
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
  - Lower: min(H_mobile_access)
  - Upper: max(H_mobile_access)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for mobile_access
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Software mobile access reservation service (`mobile_reservation`)

Conditional native access-hours with actual reserved capacity/coverage/readiness; only disjoint from full mobile data lifecycle; calc_suppliers.

- Selected flow: Software mobile access reservation service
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

###### Structural steel for software facilities (`site_steel`)

Actual facility structural net stock, not complete-building duplicate. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Structural steel for software facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for software foundations (`site_concrete`)

Actual attributable foundation net stock. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

- Selected flow: Concrete for software foundations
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

Only actual lead-acid backup chemistry/net stock; other chemistries need distinct cards. Use measured physical stock and evidenced calendar life at the actual resource window; calc_assets.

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

###### Tap water for software cooling (`cooling_water`)

Actual external makeup water, preserve whole solution mass and evidenced water-component fraction; calc_cooling.

- Selected flow: Tap water for software cooling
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

### Process: Matched equipment and facility retirement (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired software developer laptop computer (`retired_developer_laptop`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software developer laptop computer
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

###### Retired software developer desktop computer (`retired_developer_desktop`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software developer desktop computer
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

###### Retired software build and test server (`retired_build_server`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software build and test server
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

###### Retired system-software network test switch (`retired_test_switch`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software network test switch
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
  - Lower: min(H_retired_test_switch)
  - Upper: max(H_retired_test_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_test_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired database and system-software test storage appliance (`retired_test_storage`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired database and system-software test storage appliance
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
  - Lower: min(H_retired_test_storage)
  - Upper: max(H_retired_test_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_test_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired embedded system-software test board (`retired_test_board`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired embedded system-software test board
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
  - Lower: min(H_retired_test_board)
  - Upper: max(H_retired_test_board)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_test_board
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired system-software test smartphone (`retired_test_phone`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software test smartphone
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

###### Retired software code-signing hardware security module (`retired_signing_module`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software code-signing hardware security module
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

###### Retired software distribution origin server (`retired_origin_server`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software distribution origin server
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

###### Retired software distribution cache server (`retired_cache_server`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software distribution cache server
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

###### Retired software release storage appliance (`retired_release_storage`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software release storage appliance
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
  - Lower: min(H_retired_release_storage)
  - Upper: max(H_retired_release_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_release_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired software distribution site router (`retired_distribution_router`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software distribution site router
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
  - Lower: min(H_retired_distribution_router)
  - Upper: max(H_retired_distribution_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_distribution_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired software distribution site Ethernet cable (`retired_site_cable`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software distribution site Ethernet cable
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

###### Retired system-software client desktop computer (`retired_client_desktop`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software client desktop computer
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

###### Retired system-software client laptop computer (`retired_client_laptop`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software client laptop computer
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

###### Retired system-software client server (`retired_client_server`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software client server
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
  - Lower: min(H_retired_client_server)
  - Upper: max(H_retired_client_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired system-software client smartphone (`retired_client_phone`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software client smartphone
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

###### Retired system-software embedded client computer (`retired_client_embedded`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired system-software embedded client computer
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
  - Lower: min(H_retired_client_embedded)
  - Upper: max(H_retired_client_embedded)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_client_embedded
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired software download external solid-state storage drive (`retired_external_drive`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software download external solid-state storage drive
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
  - Lower: min(H_retired_external_drive)
  - Upper: max(H_retired_external_drive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_external_drive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired software receiving premises router (`retired_client_router`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired software receiving premises router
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

###### Retired structural steel for software facilities (`retired_site_steel`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired structural steel for software facilities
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

###### Retired concrete for software foundations (`retired_site_concrete`)

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

- Selected flow: Retired concrete for software foundations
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

Matched asset/cohort only; measured native mass bridge and coherent calendar/event fate mode; calc_retirement.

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
| `allocation_development` | original, reusable and incremental code | Use direct project/version work records first. Historical B_c is actual development/build/test/support physical inventory before reuse allocation. Resource-to-project and project-to-version/product/beneficiary partitions each use their own complete totals once; combined attribution enters each final physical row and D once. Software reuse shares are not hardware life fractions. Purchased whole components/development replace overlapping owned work. Code lines, file size, fees and download counts do not alone measure development effort or environmental burden; any justified proxy needs uncertainty/sensitivity. | `itu-l1410-2024` |
| `allocation_pools` | readiness, failure and mandatory support | Partition complete pre-request/inter-request source/release holding, mirrors, cache, build, rights/activation/update and idle pools across all actual cohorts/other functions/unfinished or unresolved buckets. Assigned baseline remains in numerator at zero variable use; preserve failed/rerun/retry/corrupt/prefetch and support work. Do not allocate only successful download bytes, invent future copies or silently discard residuals. Main obligatory support is not optional runtime. | `itu-l1410-2024` |
| `allocation_lifecycle` | provider, device and physical fate | Full supplied stages substitute embedded hardware/energy/cooling/network/software/EOL once. Physical stock uses actual in-service calendar intersections and evidenced life, while use/virtualization/workload shares are distinct justified partitions versus all other work. Installed software deletion is not physical hardware retirement; actual assets follow measured mass/fate modes, no automatic one computer discarded per uninstall. Internal recovered refrigerant cancels, no automatic recovered-product/recycling/avoided-physical-media credit. Match profiles and mandatory/optional support/use boundaries before comparison. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_package` | distribution; receiving | download, baseline, installed and term outcome | trusted release manifests, local package/installation logs and rights/support records | profile/mode; functional system scope; package/version/architecture/edition/format; manifest/digest/validator; required dependencies and actual pre-existing baseline; recipient/local store; all admitted requests including failure/open/censoring; reassembly/retry/prefetch; installation/build/restart/activation/rollback/acceptance state if selected; promised support obligations and real closure per member; homogeneous sold-term/calendar/seat/catalogue/quality and actual intervals; W/UTC; D | Reconcile complete local distribution sets with manifest/trusted integrity evidence and prerequisite/version records; deduplicate chunk/mirror/range copies but retain work. Record true installation checkpoint separately. All member outcomes and required support must be evidenced closed for complete cohorts; cutoff is not failure, unknown/open is partial/scenario only. Actual access W interval unions use one offered-term stratum | Item(s); actual calendar time | each request/transfer/state/support event and term change | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_software` | development; build_test; distribution | historical software original/update and beneficiaries | project/code/component/release and dated resource records | original/reused/update component/project/version; actual development/build/test/sign/security/support window; meters/asset dates/stock/life/EOL/travel; source/binary/architecture test matrices and failed builds; acquired component/provider lifecycle; all products/versions/reuse beneficiaries and weights; effort versus physical units | Build B_c at actual historic production windows before reuse assignment, never clip to current download W. Separate original plus increment, third-party whole component and own work, required promised maintenance versus unrelated future development. Effort-hours and money are records/proxies, not emissions/energy | Item(s); effort-h; physical units | each project/component/build/release/update and source window | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_energy` | development; build_test; distribution; receiving | electricity and actual optional execution | calibrated interval/mode metering and hardware/workload records | resource/device/site/AC supply; actual profile resource windows; kWh/mode-hours/stock; historical development meters; local download/build/install/restart/mandatory acceptance; optional execution scenario boot/idle/application mix/period/virtualization; other beneficiaries, idle pools and share; charging/cooling/backup inclusion | Reconcile non-overlapping device/site/grid/generator/provider meters and actual mode samples. Required support/acceptance stays main scope; arbitrary later use separate. Account shared OS/app/hypervisor workloads on complete physical bases, not default whole-system assignment or nameplate energy | kWh; h | interval/mode/season over true matched windows | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_assets` | development; build_test; distribution; receiving; facilities | physical stock and calendar life | asset/configuration/cohort/engineering records | asset/model/assembly; native Item(s)/kg/physical m; installation/retirement/hold dates; disjoint stock changes; actual historic development or profile resource window; calendar in-service intersection T and evidenced life L; all beneficiaries/shares; complete provider overlap | Reconcile actual installed stock, reused/rented resources and assemblies; VMs/runners do not create additional physical units. Calendar includes powered-off/sleep/idle, not active hours or historic age. Historical B_c equipment uses true development dates; software reuse is separate from hardware life | Item(s); kg; m; calendar time | every stock change and true source/service window | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_suppliers` | development; distribution; receiving | native supplied lifecycle and holding baseline | primary provider inventory/contracts/reservations and counters | specific provider/stage/version/project/region; native development h/instance-h/GB-month/GB/platform h/execution; capacity/quality/replica and actual calendar month; original layer/interface/retries; whole/partial development/hardware/energy/cooling/network/support/EOL; zero-use/pre-request/inter-request pools and all weights; actual resource window | Verify actual provider-native units and stage lifecycle, then whole supply OR disjoint baseline/variable/stages. Preserve contracted idle/support and all holding pools, not only successful bytes. Bills alone do not establish inventory; other native units need a specific atomic card/conversion evidence | h; instance-h; GB-month; GB; execution | each contract/reservation/use/month and full pool | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_transport` | development; facilities | development, deployment, repairs and recovery | dated travel/work orders and matched asset routes | stage/date/asset/cohort; native passenger/vehicle-km; route/class/occupancy/propulsion; historic/current actual resource windows; initial lifetime deployment/recovery and associated T/L; true maintenance versus replacement deployment; supplier overlap/share | Actual development/support and repair journeys direct in their true windows; initial capital and annual-equivalent recovery follow associated asset/cohort T/L; actual event recovery needs consistent manufacture/EOL mode. Keep passenger/vehicle units distinct, no complete transport plus fuel duplicate | passenger-km; vehicle-km | each dated journey/stage | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_utilities` | facilities | backup fuel and emissions | fuel stock, generator meter and stack/carbon evidence | opening/receipts/closing/external transfers; diesel kg; generated electricity boundary; fossil carbon fraction/oxidation or measured stack kg; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile all stock transfers and measured use, no assumed emission/carbon fractions. Generated electricity is not added again as purchased supply Reconcile source-specific releases with the net total on the same boundary. | kg; kWh | each fuel/use event and matched resource-window balance | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_cooling` | facilities | water-component and chemical stocks | meters, composition/density and whole-system charge/transfer records | all inlets/outlets/stocks; solution kg or original m3; actual temperature/composition/density kg/m3; water fraction; water-component kg; vapour/drift/blowdown/direct freshwater and pollutants; equipment+cylinder R134a opening/closing, separately purchased bulk versus equipment-contained precharge, equipment LCI charge coverage/gaps, charge-inside-equipment imports/exports versus recovered bulk usable/waste batches and recipient, internal recovery; share | One complete equipment-plus-store boundary. Convert m3 to solution kg once by evidenced finite positive density, then water kg by evidenced finite water fraction[0,1]; balances use water-component kg, waste solution flow retains full mass. Equipment-contained charge included in equipment LCI enters stock reconciliation only, not a second bulk purchase. Trace each exported batch as charge still inside equipment OR separately recovered usable/waste bulk, never both. Internal chemical recovery/recharge cancels, never subtract twice | kg | each transfer/service; monthly/W balance | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |
| `cp_retirement` | retirement | asset/cohort mass and fate | calibrated net weights, cohort and treatment ledgers | asset/cohort/model/configuration; count or actual physical cable m; matched measured kg/Item(s) or kg/m; native structural/battery kg; net batch weighing; packaging/contained parts; annual-equivalent T/L or actual dated resource-window events; external waste/usable/in-situ/unknown fate fractions; destination/treatment and supplier coverage; share | Match each waste card to its asset and choose one measured native mass bridge. Keep modelled lifecycle EOL versus actual resource-window event ledger separate and coherent with manufacturing/cohort time. Unknown/unrecovered fate not silently collected waste or zero | kg; Item(s); physical m; calendar time | each measured batch/event and matched cohort | True historical development and selected profile windows: complete all-period cohort or partial same-W throughput/eligible term intervals; disclose samples/gaps | All selected project/product/profile and actual owned/provider/client resources | per reference flow | Original records, definitions, calibrated measurements, complete pool/cohort and provider scope reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_package` | software_service | D counts eligible unique full-release sets, baseline-specific increments, or selected extended installed-state outcomes; do not mix profiles/versions/functional scope. For homogeneous access term, D=sum same-seat eligible W interval unions/actual offered-term duration with true calendar endpoints, no mixed month/year equivalents or fixed365days. Event complete_cohort uses all admitted attempts including failed/no-output, its own all-period completions/resources and real terminal plus mandatory-support closure per member; unresolved/censored/cutoff is partial/period/scenario only. Period throughput uses same-W inventory and completions with carry-over/in-progress bridge, never full per-request lifecycle. Output fixed1Item(s). | cp_package | one declared functional unit | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_software` | kernel_component; middleware_component; database_component; runtime_component; development/build resources | Build each original/increment B_c first using actual historic development/build/test/support meters, dated physical stock×true source-window calendar T/L, travel and matching EOL, before current service D. Partition resource-to-project and project-to-all reuse beneficiaries once each on complete totals; final combined attribution/D once. Whole acquired development/components versus identical owned work are alternatives. Complete cohort includes matched all-period B_c and required support; term access assigns evidenced content share to eligible W function; period-throughput only same-W resources and explicit historic omission, not full lifecycle. No second hardware amortization or duplicate B_c-covered current meter. | cp_software; cp_assets; cp_energy; cp_package | specific software/physical inputs per reference flow | `itu-l1410-2024` |
| `calc_energy` | development_electricity; build_electricity; distribution_electricity; receiving_electricity | Each row=sum(non-overlapping actual interval kWh×one final attributable share)/D; measured mode power×actual population/mode hours may precede sharing. Use true historic B_c windows before reuse, all-period complete request/support/holding windows, eligible W access intervals or same-W partial throughput as applicable. Assigned pre-request/inter-request idle pools, failures/retries/build reruns and mandatory activation/support enter main numerator once. Installation/acceptance only as required/selected; arbitrary later runtime scenario separately with actual hardware/workload/idle/software-layer allocation. No current-W clipping of historic production, duplicate B_c meters or grid/provider/facility losses. | cp_energy; cp_software; cp_package | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | developer_laptop; developer_desktop; build_server; test_switch; test_storage; test_board; test_phone; signing_module; origin_server; cache_server; release_storage; distribution_router; site_cable; client_desktop; client_laptop; client_server; client_phone; client_embedded; external_drive; client_router; site_steel; site_concrete; backup_battery | Input=sum_s(net physical Item(s)/kg/m stock in disjoint slice s×T_s/L_s×one final attributable share)/D. T_s is in-service calendar intersection with actual historic development window, full event/mandatory-support resource windows, eligible W access intervals or same-W partial throughput; L_s is evidenced calendar useful life in identical units. Include off/sleep/idle, not historical total age/active hours. Reconcile stock changes/integrated kits/VM shared hosts. Software reuse/life is not equipment life; B_c already contains its asset factor, never re-amortize. Software uninstall does not retire hardware. | cp_assets; cp_software; cp_package | native asset input per reference flow | `itu-l1410-2024` |
| `calc_suppliers` | contract_development; distribution; fixed_access; mobile_access; mobile_reservation | Each specific native h/instance-h/GB-month/GB/execution input=actual quantity in matching windows×one attributable share/D. Retain actual provider resource class/capacity/region/calendar-month and content/support stages. Reconcile whole calendar holding/idle/reserved pools and zero-variable baselines to all beneficiaries; full package OR disjoint components, no embedded own energy/hardware/cooling/network/EOL again. Provider bill/jobs/traffic/cost do not prove package completion, installed state or runtime. Other native units need a separate atomic card and evidence, no arbitrary conversion. | cp_suppliers; cp_package | native supplier input per reference flow | `itu-l1410-2024` |
| `calc_transport` | development_rail; development_road; maintenance_transport | Actual development/support/repair native journey distance in true source/service windows×one share/D, no second T/L. Initial capital deployment=lifetime matched route×associated asset/cohort calendar T/L×share/D; replacement deployment follows replacement asset. Recovery uses matched lifetime route×annual-equivalent T/L OR actual dated route under coherent manufacture/actual-event EOL mode, not both. Count actual return/mobilization once, no complete transport plus embedded fuel; passenger/vehicle distance remain distinct. | cp_transport; cp_assets; cp_retirement; cp_package | native distance per reference flow | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | Fuel use=opening+external receipts-closing-external transfers - pre-combustion leakage and discard, reconciled to actual generator use. Diesel input=(fuel use + pre-combustion losses)×one share/D. FossilCO2=(measured stack kg OR fuel kg×evidenced fossil-carbon mass fraction×evidenced oxidation fraction×44/12)×one share/D; choose one method.44/12 follows CO2/C molecular-mass balance, not a sourced ITU default emission factor. Other actual combustion pollutants require separate cards/evidence. No fuel-plus-purchased-generated-electricity overlap. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_package | kg per reference flow | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | For every water inlet/outlet/stock convert measured m3 once to solution kg by actual evidenced temperature/composition density>0, then component-water kg=solution kg×evidenced water fraction[0,1]. Water balance: component opening+all component inputs=component closing+vapour+liquid drift+water in treatment blowdown+direct-water discharge+other evidenced water outlets; all terms kg. Waste solution product/waste amount retains whole solution kg, not only water. Record every actual water/pollutant release irrespective of permit/compliance status, including unauthorized or accidental releases; compliance is separate metadata and cannot remove physical balance terms. Unknown amount/medium remains an explicit unresolved release/balance gap, never zero or an assumed freshwater destination. Pollutant/solute outputs and actual other receiving bodies need separate elementary cards; external-treatment wastewater is a waste transfer, not direct freshwater discharge. R134a release=opening equipment+cylinder stock+all external receipts/precharged imports-closing stock-external precharged exports-waste exports-usable-product exports-other evidenced external transfers. Factory precharge already represented in equipment manufacture LCI appears only as contained-charge stock movement, never a second R134a purchase; independently modelled missing charge must have evidence of equipment-stage non-overlap. External precharged equipment exports include only charge still inside equipment; separately recovered gas goes to usable-product OR waste bulk export once, not also that equipment export. Internal recovery/recharge cancels; classify every physical batch once. Each actual exchange×one share/D; negative/unclosed/unknown residual remains review, no default loss fractions/credits. | cp_cooling; cp_package | specific kg exchange per reference flow | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | First match asset/cohort and choose one mutually exclusive net-mass bridge: direct calibrated net batch kg; equipment Item(s)×matched measured kg/Item(s); physical site-cable m×matched measured kg/m; native steel/concrete/lead-acid stock kg directly. No fixed device weights, route/strand length substitute or double contained parts. Annual-equivalent lifecycle EOL: sum(net stock mass×actual resource-window calendar T/L×evidenced external-waste fate fraction×one share)/D, same slices/life as manufacture; it models eventual fate, not actual resource-window disposal. Keep usable recovery, in-situ/unrecovered and unknown fates separate, fractions reconciled to full stock fate. Actual dated W retirement ledger enters only with explicit coherent manufacturing/cohort/temporal reconciliation and measured event mass×fate×one share/D, no second T/L. Never add both modes or supplier-included EOL; zero actual retirements does not erase modelled lifetime EOL. Treatment destination and usable versus waste status require evidence. | cp_retirement; cp_assets; cp_package | each matched waste kg per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | software_service | Choose one homogeneous profile/function/release scope/rights/quality/architecture/endpoint/baseline and actual term convention where relevant. Full release, increment, installed extension and term access are non-additive functions; neither installed nor entitlement counts may merge with download D or convert unconditionally to delivered copies. Compare only matched function, version/target/prerequisites, rights/support, quality, temporal mode and local/use boundary. Separate indicators have separate denominators and reconciled resource attribution, not one common Item(s) pool. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| quality_windows | historical software, cohort and support | Historical B_c uses real development meters/assets/life/EOL before reuse, never current delivery W. Complete cohorts need every real outcome and required promised support evidenced closed; unknown/open/censored/cutoff or support gaps allow only partial/period/scenario reporting. Partial same-W throughput retains carry-in/out/in-progress/failed resources; access uses only eligible W intervals plus content share, no whole term numerator over fractional D. Required support remains main, arbitrary later use explicitly separate. | `itu-l1410-2024` |
| quality_accounts | resource pools, utilities and fate | Reconcile complete resource/project/reuse and calendar idle/holding/reservation pools with all beneficiaries and unresolved residuals; assigned baseline enters unit numerator once. Distinguish measured/modelled/absent/missing. Whole provider stages, native units and actual stock/window/life/mass/EOL modes must be traceable. Water-component versus solution and full actual equipment-plus-store chemical charges require closed physical accounts; unknown is not zero or a complete result. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | identity and evidence scope | Direct official identity/type/property/unit responses and local integrity receipts permit compatible UUID use only, not new online authentication or scientific approval. Count does not establish this software service identity. Download integrity is not proof of installation, secure operation, efficiency or overall software certification. Keep unverified flows, unsupported parameters and promised-support/optional-runtime gaps explicit; no default software life/reuse/weight/energy factor. | Official direct evidence and study primary records |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | software_service and profiles | Require fixed1Item(s), one non-additive profile and all reference qualifiers. Verify system versus application/online function, full package set and local trusted integrity, baseline/target eligibility, or actual installed checkpoint as selected. No chunks/files/mirrors/HTTP/bytes/license-to-download/install inference. Term access requires homogeneous sold-term/calendar/seat/catalogue/quality and actual eligible W unions/term denominator, no mixed month/year equivalents or fixed365days. Separate profiles/extended functions retain their own D and matched comparison conditions. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | cohort, support and original work | Every complete-cohort member needs a real terminal outcome and required promised support closed, not arbitrary cutoff or disclosure as failure/completion. Unknown/censored/open/support gaps are partial/period/scenario only. Match all-period numerator/D versus same-W partial ratio; keep carry-in/out/in-progress. Historical B_c first uses actual original/update windows and physical life factors, then reuse once; no current-W clipping or duplicate amortization. Reconcile every pre-request/inter-request calendar pool to all beneficiaries/residuals; material unresolved pool prevents complete claims. | `itu-l1410-2024` |
| `validate_finite` | all calculations | All raw physical quantities finite nonnegative; every resource/reuse/water/carbon/oxidation/fate share finite[0,1] and complete totals reconcile. D, all actual windows/terms/months/years, useful calendar lives, measured density and kg/Item(s) or kg/m bridges, allocation weight totals and every divisor finite strictly positive. Missing/nonfinite/zero-negative divisors or unsupported mass/unit/time/functional conversion fail or remain explicit review, never default/pass. | `itu-l1410-2024` |
| `validate_lifecycle` | supplier, hardware, utility and claims | Verify full supplier substitution once, actual capital calendar intersection and native measured EOL mass/cohort/time mode, initial deployment versus true repair/recovery, no uninstall-as-e-waste. Keep water component kg versus whole solution, vapour/drift/direct receiving water/pollutants versus external-treatment waste distinct. Actual evidenced releases are included regardless of permit/compliance, including unauthorized/accidental events; compliance metadata cannot filter the inventory. Unknown amount/medium remains an unresolved balance/flow gap, not zero or automatically surface freshwater. Whole R134a equipment-plus-store balance counts factory precharge embodied in equipment LCI only as stock, not second bulk input; equipment-contained export and recovered usable/waste bulk are mutually exclusive, internal transfer cancels. Negative/unclosed/unknown balances do not pass. No universal kWh/GB/LOC/copy, automatic avoided media/hardware/recycling or scientific approval from mechanical checks. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_fuel_draw | backup_diesel | PCR-defined check. Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional system-software download/readiness or explicitly extended installation inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched system function/release/baseline/rights/quality/profile and temporal/support/local-use boundary |
| excluded_use | Application/SaaS/standalone licence substitution; mixing full/increment/install/access outputs; generic byte/code/copy-energy factors, unsupported complete support/runtime |
| required_metadata | All qualifiers, actual package/manifest/baseline and outcome/support ledger, temporal mode/D, historic original/update reuse and idle pools, native supplier/hardware life/fate and installation/use scope |
| required_quality_disclosure | Actual/modelled/partial resource/support/optional-runtime coverage; failed/open/censored outcomes, cache/prefetch/rerun/idle, provider overlaps, native mass/life/chemical balance and unverified identities |
| update_trigger | Function/release/version/baseline/architecture/dependency/right/support change; new cohort/window/term; provider/hardware/use or life/fate/allocation change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF262–263,418–419,441–442. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 84341 whole definition and adjacent online/application/hosting boundaries;4781/4782 functional semantic context, not physical-packaged identity substitution |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT software/service/goods lifecycle, actual scenarios, calendar capital and allocation. Package/cohort/holding/support/native physical formulas are authored application; no supplied global factors |
| nist-ssdf11-2022 | official_guidance | NIST SP800-218 SSDF Version1.1,February2022,PS.2–PS.3,PW.4.1,PW.6,PW.8,RV.1.1. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf | Scoped development/release record context only, no security certification, mandatory implementation protocol or LCA coefficient |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional cache/variant/range/incomplete/304 semantics, not local full package/install/runtime proof or energy factor |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition record principles only; full actual contained-stock/precharge and water-component methods authored, no default leak/GWP factors |
