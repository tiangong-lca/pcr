---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-design-and-development-services-for-applications
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# IT design and development services for applications

## 1. Scope and Applicability

This candidate methodology concerns contract delivery of application development across providers and implementation routes. Screen website/database, custom application, adaptation/integration and AI-tool strata. Technical function and acceptance define the reference; developer hours, software copies, claimed business gains or brands do not substitute. Accounting/conservation requirements are authored here; SCI supports only bounded software-resource aspects, and UN supports classification only. Neither supplies actual service environmental intensities.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-design-and-development-services-for-applications |
| classification_refs | CPC 3.0 83141 |
| covered_products | Website/database structure/code/creation/implementation; custom applications; modifying/configuring/installing/integrating applications; AI applications/tools including text/image/audio/synthetic-data generation |
| excluded_products | Bundled hosting 83151/83152; ongoing database management 83159; software originals 83143; network/system design 83142; standalone consulting 83131 or support 83132 |
| representative_product | One specification-accepted contract application-development service handed over; not a fixed category recipe |
| production_route | Requirements/structure→code or adaptation→build/test/rework→integration/installation/acceptance; actual applicable AI steps |
| market_state | Delivered under finite client contract, including declared finite correction duties |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Technical delivery implementing the specified application function in the client environment |
| How much | 1 service item (Item(s)); batch Q counts accepted service items of compatible function, quality and duration |
| How well | Declare functionality/performance/security/data/interface requirements and acceptance tests/results; no assumed pass rate |
| How long or cycle | Record requirements start through accepted handover and finite correction window; customer downstream operation is not automatically included |
| reference_flow_link | application_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Application design and development service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | application stratum; client environment; functional specification; deliverable version; accepted quantity Q; acceptance criteria/results; service start/end; actual compute/AI stages; provider boundary; finite correction duties; failed/rework responsibility; geographic/temporal scope; UUID gaps |

Count support verifies countable units only; it does not establish service-product identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q finite positive; aggregate only compatible accepted service items; collect native units then divide by Q once |
| m_energy | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; energy unit group 93a60a57-a3c8-11da-a746-0800200c9a66 does not change native time/data units of other rows |
| m_supplier | native supplier expansion | actual row property | row-native unit | q and S require compatible dimensions/configuration/boundary, S finite positive; Item(s), instance h, core h, GB, GB·h and completed kg cannot be interchanged by default |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contract function/client environment, actual starting state, inherited software/data and asset histories |
| starting_condition_role | foreground_gate_with_disclosed_upstream |
| product_classification_scope | CPC 3.0 83141 with explicit exclusions |
| recursive_input_rule | Purchased same-category development uses compatible independent boundary-terminated supplier inventory; never recursively expand this output or assume prior work is burden-free |
| upstream_dataset_requirement | For each eligible upstream input verify identity/S/function/configuration/space/time/stages/coverage; carried vectors separately retain units and covered stages |
| disclosure | Disclose actual routes, supplier-package boundaries, original asset stages/history, failures, finite duties, pending wastes and all gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| b_scope | Cover structure, code, creation and implementation of websites/databases, custom applications, modification/configuration/installation/integration of existing applications and AI application/tools (including generated text, images, audio and synthetic data) across providers. Contract function determines inclusion, not brand or this exemplar inventory. Bundled website hosting is 83151; application hosting plus ongoing management is 83152; database design plus ongoing holdings management is 83159. Own-account software originals 83143 and network/system design 83142 are outside this service reference. | un-cpc-3-83141 |
| b_resources | Include actual requirements/design/programming, client coordination, builds, tests, failed experiments, rework, integration/migration/installation and acceptance. Assess actual AI data preparation, training/fine-tuning, evaluation, test and inference/generation only where performed or supplier-attributable; no universal training architecture, run count, hardware or factor. Include attributable developer/end-user test devices, compute, memory, storage/backup, network, reserved/idle/failover resources and facilities. A service package may already cover hardware, electricity, cooling, water and network: map coverage before adding foreground rows. | gsf-sci-1-1 |
| b_extensions | The cards are a collectable starting inventory, not an exhaustive exemption. Screen actual routes and add one specific process-owned card/protocol for each uncovered exchange (e.g. each refrigerant species and fate, cooling chemical, wastewater, fuel, paper, replacement part, accommodation or transport mode). Prove absence before not_applicable. Unknown identity, amount, supplier boundary or missing actual route remains a completeness gap. Do not convert a supplier GHG-only score into an all-impact environmental vector. | gsf-sci-1-1 |
| b_followup | Separate the development service ending in accepted handover from downstream customer operation/hosting. Retain actual finite contractual correction/retest duties with original cohort/Q, scope, deadline and pending state in a nonexchange event register. Internal performance posts its own native device/compute/facility resource rows; it is not purchased support. Scenario and later actual settlement replace once or post a versioned delta once; no extra output, perpetual support or asset-lifetime fraction. | un-cpc-3-83141 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Requirements, structure and application implementation | required | All covered application strata; actual failed/reworked work included | foreground | 1 Item(s) qualified application-development service |
| compute | Build, test, AI and delivery computing | conditional | Actual builds, tests, migration, training, fine-tuning, evaluation, inference or generation; local or purchased resources | foreground | Recorded jobs attributed to original service Q |
| site | Supporting facilities and travel | conditional | Actual attributable facilities, material use or site attendance | foreground | Attributed site period and original service Q |
| followup | Finite acceptance correction duties | conditional | Contract has a finite correction/test obligation attributable to this original delivery cohort | foreground | Original accepted service Q, never new service output |
| treatment | Generation, custody and completed treatment | conditional | Actual waste generated by development activities or retirement event; completion separately evidenced | foreground | Original generating cohort Q and actual completed kg |

### Process: Requirements, structure and application implementation (`design`)

#### Inputs

##### Product flows

###### Alternating current (`dev_electricity`)

Attributed office/dev-device kWh × 3.6 / Q; exclude separately posted compute/follow-up electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributed office/dev-device kWh × 3.6 / Q; exclude separately posted compute/follow-up electricity
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_dev_electricity`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_dev_electricity)
  - Upper: max(H_dev_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for dev_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Portable computer (`dev_laptop`)

Native-eligible manufacture draw only: n_draw / Q; physical laptop movement is nonexpandable if manufacture already finalized or carried.

- Selected flow: Portable computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native-eligible manufacture draw only: n_draw / Q; physical laptop movement is nonexpandable if manufacture already finalized or carried
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_dev_laptop`
- Sources: `gsf-sci-1-1`

###### Contract application development service (`outsourced_app`)

Actual externally delivered compatible service items / Q; supplier reference S must cover the purchased function and stage; no internal double posting.

- Selected flow: Contract application development service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual externally delivered compatible service items / Q; supplier reference S must cover the purchased function and stage; no internal double posting
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_outsourced_app`
- Sources: `un-cpc-3-83141`

###### Software development tool licence service (`tool_license`)

Compatible actual licence-period items / Q; document tool-period definition, creation/operation boundary and allocation; fees are not physical quantities.

- Selected flow: Software development tool licence service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Compatible actual licence-period items / Q; document tool-period definition, creation/operation boundary and allocation; fees are not physical quantities
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_tool_license`
- Sources: `gsf-sci-1-1`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Application design and development service (`application_output`)

Q accepted qualified service items / Q = 1 Item(s); do not count failed builds or software copies as additional service.

- Selected flow: Application design and development service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_application_output`
- Sources: `un-cpc-3-83141`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

### Process: Build, test, AI and delivery computing (`compute`)

#### Inputs

##### Product flows

###### Alternating current (`compute_electricity`)

On-premise attributed compute/facility electricity kWh × 3.6 / Q; only uncovered boundary; no energy addition over all-inclusive purchased compute.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: On-premise attributed compute/facility electricity kWh × 3.6 / Q; only uncovered boundary; no energy addition over all-inclusive purchased compute
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_compute_electricity`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_compute_electricity)
  - Upper: max(H_compute_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for compute_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CPU computation service (`cpu_compute`)

Actual billed/reserved CPU-instance hours / Q; match instance configuration, region and S; not interchangeable with core-hours.

- Selected flow: CPU computation service
- Flow property / unit: Time / h
- Amount rule: Actual billed/reserved CPU-instance hours / Q; match instance configuration, region and S; not interchangeable with core-hours
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_cpu_compute`
- Sources: `gsf-sci-1-1`

###### GPU computation service (`gpu_compute`)

Actual GPU-instance hours / Q when GPU used; no required AI training recipe; use compatible hardware, precision, stage and S.

- Selected flow: GPU computation service
- Flow property / unit: Time / h
- Amount rule: Actual GPU-instance hours / Q when GPU used; no required AI training recipe; use compatible hardware, precision, stage and S
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_gpu_compute`
- Sources: `gsf-sci-1-1`

###### Data storage service (`storage`)

Integrated actual stored GB over h / Q using declared decimal GB; include checkpoints, datasets, backups and failed artifacts until deletion.

- Selected flow: Data storage service
- Flow property / unit: Data volume × time / GB·h
- Amount rule: Integrated actual stored GB over h / Q using declared decimal GB; include checkpoints, datasets, backups and failed artifacts until deletion
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_storage`
- Sources: `gsf-sci-1-1`

###### Data transmission service (`data_transfer`)

Actual boundary-crossing GB / Q; same payload can cross distinct evidenced links; no universal kWh/GB default.

- Selected flow: Data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Actual boundary-crossing GB / Q; same payload can cross distinct evidenced links; no universal kWh/GB default
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_data_transfer`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_data_transfer)
  - Upper: max(H_data_transfer)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for data_transfer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack server (`server_asset`)

Native-eligible manufacturing stage draw n_draw / Q; include actual memory/storage/accelerator configuration; carried stages post vector directly.

- Selected flow: Rack server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native-eligible manufacturing stage draw n_draw / Q; include actual memory/storage/accelerator configuration; carried stages post vector directly
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_server_asset`
- Sources: `gsf-sci-1-1`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Supporting facilities and travel (`site`)

#### Inputs

##### Product flows

###### District heat (`heat`)

Actual attributable purchased heat MJ / Q, only if used and outside included service packages.

- Selected flow: District heat
- Flow property / unit: Energy / MJ
- Amount rule: Actual attributable purchased heat MJ / Q, only if used and outside included service packages
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_heat`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_heat)
  - Upper: max(H_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`tap_water`)

Actual facility/cooling tap water attributable m3 / Q; distinguish supplier-inclusive cooling, discharge and evaporation.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Actual facility/cooling tap water attributable m3 / Q; distinguish supplier-inclusive cooling, discharge and evaporation
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_tap_water`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rail passenger transport service (`rail_trip`)

Actual attributable passenger·km / Q; actual route and supplier boundary; other modes need separate specific cards.

- Selected flow: Rail passenger transport service
- Flow property / unit: Passenger-distance / passenger·km
- Amount rule: Actual attributable passenger·km / Q; actual route and supplier boundary; other modes need separate specific cards
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_rail_trip`
- Sources: `un-cpc-3-83141`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Finite acceptance correction duties (`followup`)

#### Inputs

##### Product flows

###### Portable computer (`correction_laptop`)

Native-eligible manufacture draw only: n_draw / Q; physical laptop movement is nonexpandable if manufacture already finalized or carried.

- Selected flow: Portable computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native-eligible manufacture draw only: n_draw / Q; physical laptop movement is nonexpandable if manufacture already finalized or carried
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_correction_laptop`
- Sources: `gsf-sci-1-1`

###### Alternating current (`correction_electricity`)

Actual internally performed finite correction/test electricity kWh × 3.6 / original Q; event register is nonexchange and no extra output.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual internally performed finite correction/test electricity kWh × 3.6 / original Q; event register is nonexchange and no extra output
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_correction_electricity`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_correction_electricity)
  - Upper: max(H_correction_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for correction_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Generation, custody and completed treatment (`treatment`)

The treatment cards below are conditional examples of specific physical routes, never defaults. laptop_treatment covers manual dismantling of battery-free portable computers, excluding subsequent treatment of separated fractions; battery_treatment covers identified LFP lithium-ion batteries in an integrated hydrometallurgical route including battery preprocessing. Use requires actual technology, input-boundary, completion and fate evidence. Other technologies or battery chemistries require distinct cards/protocols; these rows cannot act as generic selectors. Disclose uncovered separated fractions and downstream treatment gaps.

#### Inputs

##### Product flows

###### Manual dismantling treatment of discarded portable computer without battery (`laptop_treatment`)

Completed manual-dismantling input kg / original generating Q, only when this actual battery-free portable-computer route is evidenced; compatible supplier S is completed-input kg for manual dismantling, excluding later fraction treatment; received-only data requires completion yield and separate pending inventory.

- Selected flow: Manual dismantling treatment of discarded portable computer without battery
- Flow property / unit: Mass / kg
- Amount rule: Completed manual-dismantling input kg / original generating Q, only when this actual battery-free portable-computer route is evidenced; compatible supplier S is completed-input kg for manual dismantling, excluding later fraction treatment; received-only data requires completion yield and separate pending inventory
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_laptop_treatment`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_treatment)
  - Upper: max(H_laptop_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Integrated hydrometallurgical treatment of discarded lithium iron phosphate lithium-ion battery (`battery_treatment`)

Completed LFP lithium-ion battery input kg / original generating Q, only when actual LFP chemistry and an operator integrated hydrometallurgical route including battery preprocessing are evidenced; match completed battery-input S and complete included stages, never substitute a black-mass-only reference.

- Selected flow: Integrated hydrometallurgical treatment of discarded lithium iron phosphate lithium-ion battery
- Flow property / unit: Mass / kg
- Amount rule: Completed LFP lithium-ion battery input kg / original generating Q, only when actual LFP chemistry and an operator integrated hydrometallurgical route including battery preprocessing are evidenced; match completed battery-input S and complete included stages, never substitute a black-mass-only reference
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_battery_treatment`
- Sources: `gsf-sci-1-1`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded portable computer without battery (`laptop_waste`)

Actual generated kg / original generating Q; separate stored, dispatched, received and completed fractions; physical waste movement is not manufacturing.

- Selected flow: Discarded portable computer without battery
- Flow property / unit: Mass / kg
- Amount rule: Actual generated kg / original generating Q; separate stored, dispatched, received and completed fractions; physical waste movement is not manufacturing
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_laptop_waste`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_waste)
  - Upper: max(H_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded lithium iron phosphate lithium-ion battery (`battery_waste`)

Actual separated LFP lithium-ion battery kg / original generating Q, only if the identified battery chemistry is LFP; other chemistry requires its own distinct waste card.

- Selected flow: Discarded lithium iron phosphate lithium-ion battery
- Flow property / unit: Mass / kg
- Amount rule: Actual separated LFP lithium-ion battery kg / original generating Q, only if the identified battery chemistry is LFP; other chemistry requires its own distinct waste card
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_battery_waste`
- Sources: `gsf-sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_waste)
  - Upper: max(H_battery_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| a_pool | First subdivide direct work/jobs. For each remaining shared pool require finite nonnegative drivers d_i for all beneficiaries (including failed/reworked/idle work), D=sum d_i finite and positive when pool is positive; w_i=d_i/D and sum w_i=1. Known zero pool bypasses division. Unknown is not zero. Resource-specific causal evidence is required; hours, vCPU, fees and lines of code are not universally interchangeable. | gsf-sci-1-1 |
| a_assets | For each asset/manufacture stage retain original physical count N0, original capacity R0, original native eligible quantity N_initial or carried environmental vector V0 with component units, prior finalized postings, ownership and supplier boundary. Each stage/portion is exclusively finalized, native-eligible unexpanded quantity N, or already-expanded carried vector V; retain nonoverlapping portion histories. Physical transfer/count never re-expands finalized/carried manufacture. Native eligible draw alone calls a compatible manufacture supplier q/S; carried V is posted separately and directly with original species/directions/units once, never in an Item(s) amount or a manufacture supplier call. | gsf-sci-1-1 |
| a_asset_phases | At each stage retain remaining capacity C, native remainder N or carried vector V, actual reserved use u including idle/failed beneficiaries and complete history. Require known finite nonnegative physical N0/N/R0/C/u and finite 0<=u<=C. Native stage N_initial=prior native draws+N; carried V0=prior vector postings+V componentwise. V0/V/history components must be finite, may be signed and retain original units. Validate operands, exclusive states and histories before any zero branch. Known u=0 or known zero stage burden gives zero contribution without division. Nonzero remaining burden requires C>0; f=u/C in [0,1], native_draw=N*f, vector_draw=V*f, N_next=(1-f)*N, V_next=(1-f)*V, C_next=C-u. Only native_draw is constrained by nonnegative quantity/order guards; do not require signed V/vector_draw nonnegative or compare them to physical capacity. C=0 with N>0 or V nonzero blocks draw until evidenced prospective capacity revision or retirement settlement. A revision changes only future capacity, conserving all history and remaining N/V. Retirement assigns every residual once to evidenced responsible final service cohorts with original positive Q; zero-output intermediates are not final sinks, and unresolved responsibility remains a gap. | gsf-sci-1-1 |
| a_once | Allocate eligible upstream input native quantities and separately identified carried vectors before any supplier expansion; attribute physical outputs separately. Only an eligible upstream product/service input native quantity q in the same unit/boundary as supplier reference S (finite positive) calls q/S supplier units; multiply its supplier inventory once, then normalize the attributed total once by original finite positive Q. Generated waste outputs post physical mass once and link to distinct actual treatment inputs, with no supplier call on generation; the reference output remains 1 Item(s), and elementary outputs post species/compartment quantities directly. Do not divide again if already normalized. Failed/cancelled/idle development work reaches evidenced responsible output cohorts; a zero-output account cannot absorb burden permanently. If no such allocation is defensible, report unresolved scope, not zero intensity. No speculative avoided customer work, output copies or recycling credits. | gsf-sci-1-1 |
| a_stock | For existing stock consumption or irreversible loss, separate previously finalized, native-eligible unexpanded and already-expanded carried stages by serial/portion. Physical stock movement creates no manufacture exchange. Irreversible unused loss settles eligible native burden or carried vector through its own channel to evidenced final responsible cohorts; lack of useful use cannot delete that burden. Retain remaining physical stock and burden; never post full new manufacture over carried manufacture. | gsf-sci-1-1 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Every protocol attributes its row records to original Q and deduplicates/allocates before normalization. Expand only eligible upstream product/service input native quantities with compatible positive S; post carried vectors directly once. Generated waste outputs post physical mass once without a supplier call and link to separate actual treatment inputs; the reference output is 1 Item(s), and elementary outputs post species/compartment quantities directly. Divide attributed batch totals by original Q once; never divide an already normalized quantity again. Each tabulated aggregation basis means the 1 Item(s) service reference flow defined in section 3; original Q and native units remain in the protocol raw fields.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dev_electricity | design | dev_electricity | foreground_record | meter readings, interval, circuit, device load, work and beneficiary IDs, allocation drivers, Q | Read submeter/plug telemetry; reconcile to facility meter; retain work logs | MJ | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_dev_laptop | design | dev_laptop | foreground_record | asset serial, configuration, N0, R0, remaining capacity, native stages, carried vectors, prior finalized shares, phase use, beneficiaries, supplier S, Q | Asset register and acquisition/source inventory; device reservation logs and original history reconciliation | Item(s) | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_correction_laptop | followup | correction_laptop | foreground_record | original duty/event ID, original cohort Q, performing asset serial, configuration, N0, R0, remaining capacity, native stages, carried vectors, prior finalized shares, phase use, beneficiaries, supplier S, Q | Asset register and acquisition/source inventory; device reservation logs and original history reconciliation | Item(s) | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_outsourced_app | design | outsourced_app | foreground_record | contract, supplier, accepted scope, quantity/unit, S, exclusions, upstream inventory, internal overlap, Q | Read purchase and acceptance records and supplier boundary; unresolved scope is a gap | Item(s) | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_tool_license | design | tool_license | foreground_record | tool version, active licence period, beneficiaries, supplier reference S, creation/operation inclusion, Q | Licence ledger and provider primary activity inventory; do not infer environmental burden from price | Item(s) | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_application_output | design | application_output | foreground_record | delivery cohort, application stratum, client contract, quantity, functional specification, acceptance tests/results, duration, finite duty IDs, Q | Reconcile signed acceptance with actual delivered function and exclusions; retain unsuccessful work separately | Item(s) | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_compute_electricity | compute | compute_electricity | foreground_record | job ID, stage, start/end, device, power curve/measurements, reserved and idle resources, cooling inclusion, supplier overlap, Q | Job telemetry plus calibrated power measurements or disclosed validated model; sum actual reservations including failures | MJ | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_cpu_compute | compute | cpu_compute | foreground_record | job ID, stage, instance configuration, region, reservation h, shared pool and drivers, S, electricity/hardware/cooling coverage, Q | Reconcile cloud job and billing records with provider primary inventory and reserved idle capacity | h | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_gpu_compute | compute | gpu_compute | foreground_record | job ID, model/data version, actual training/fine-tune/test/inference/generation stage, GPU type/count, reserved h, failures, supplier S, Q | Read actual run manifests and reservation records; pretrained/API route discloses its own scope; no assumed training run | h | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_storage | compute | storage | foreground_record | object/version IDs, logical/physical definition, replication, GB, start/deletion, region, provider S and scope, Q | Storage snapshots and retention logs; align replication with supplier reference to avoid multiplying twice | GB·h | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_data_transfer | compute | data_transfer | foreground_record | link endpoints, traffic meter, ingress/egress, protocol overhead, decimal GB, S, stage, inclusion boundary, Q | Network counters by link and stage; supplier link inventory; reconcile overlap with compute/storage package | GB | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_server_asset | compute | server_asset | foreground_record | asset serial/configuration, N0, R0, original native stages and supplier S, prior finalized/carry history, phase capacities/reservations, beneficiaries, Q | Asset source inventory and run reservations; conserved prospective revisions; no invented server mass or lifespan | Item(s) | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_heat | site | heat | foreground_record | heat meter MJ, period, site beneficiaries, driver, supplier boundary, Q | Read heat meter/invoice physical unit; reconcile site share with occupied/reserved area-time evidence | MJ | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_tap_water | site | tap_water | foreground_record | meter, cooling technology, withdrawal m3, discharge/evaporation, beneficiaries, supplier boundary, Q | Meter and facility water balance; actual chemicals, wastewater and emissions need specific added cards before complete use | m3 | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_rail_trip | site | rail_trip | foreground_record | trip ID, route, passengers, km, purpose, shared beneficiaries, transport S, Q | Tickets plus actual route and attendance records; cancelled tickets alone do not prove transport | passenger·km | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_correction_electricity | followup | correction_electricity | foreground_record | duty/event ID, original cohort and Q, finite deadline/scope, performing staff/device/job, electricity kWh, prior scenario and actual version | Work-order closure linked to actual device telemetry and acceptance retest; no purchased support proxy for internal work | MJ | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_laptop_waste | treatment | laptop_waste | foreground_record | waste ID, asset history, original cohort/Q, battery removal, weigh kg, storage/dispatch/receipt/completion dates and masses, operator/route; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Calibrated weighing and custody chain; preserve historical generator Q; no default recycling credit For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_battery_waste | treatment | battery_waste | foreground_record | battery ID, confirmed LFP chemistry, kg, original Q, safety/storage, dispatch, receipt and actual completion, route and operator; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh separated battery and verify specialist operator completion; no route implied by waste label For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_laptop_treatment | treatment | laptop_treatment | foreground_record | waste ID, original Q, operator, manual-dismantling technology and downstream separated-fraction boundary, completed input kg, supplier reference S, yield, completion certificate, scenario version; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Match manual-dismantling completed-input evidence to the original battery-free computer lot, downstream separated-fraction boundary and supplier reference; custody receipt alone insufficient For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |
| cp_battery_treatment | treatment | battery_treatment | foreground_record | battery waste ID, confirmed LFP chemistry, original Q, integrated hydrometallurgical route/operator including battery preprocessing, completed battery input kg, supplier S, pending mass, scenario version; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Verify completed LFP battery inputs to integrated hydrometallurgy including battery preprocessing and lot reconciliation; reject other chemistries, black-mass-only inputs or other routes For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | per event and interval close | actual cohort start/end plus linked history/duty completion | actual performing sites and supplier boundaries | per declared reference flow | Retain originals/calibration/supplier boundary/responsible owner/native unit/original Q reconciliation; disclose gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | all resource rows | After process attribution normalize batch quantities once, x=x_batch/Q with finite Q>0. Only eligible upstream product/service input native quantities call x_batch/S with finite compatible S>0; carried vectors post directly once. Waste generation posts physical mass/Q and links to separate actual treatment inputs with no generation-row supplier call; reference output is Q/Q=1 Item(s); elementary outputs post species/compartment quantities/Q directly. | x_batch; Q; S | native per reference unit and separately carried vector | gsf-sci-1-1 |
| c_energy | electricity | E_kWh_batch=integral(P_W dt_h)/1000; E_MJ_batch=3.6*E_kWh_batch; E_MJ_ref=E_MJ_batch/Q after attribution, once only. If kWh is metered directly use it as E_kWh_batch. No PUE multiplication when facility overhead already included. | kWh; W; h; covered boundary | MJ by process and original Q | gsf-sci-1-1 |
| c_assets | asset native/carry stages | Apply the typed stage/history and zero-capacity guards in a_assets and a_asset_phases. For C>0 use f=u/C, native_draw=N*f and vector_draw=V*f; update N/V componentwise and C_next=C-u. Conserve each original native quantity and signed vector component against its own history/remainder. Only native input draw calls a supplier; carried V/Q posts separately once. Retirement residual goes to original responsible final cohorts. | N0; R0; N_initial; V0; C; N; V; u; Q; S; history | conserved stage burdens | gsf-sci-1-1 |
| c_duties | finite event register | Link actual performing resource rows and cp IDs to original Q; pending=finite obligations-completed-void evidenced obligations. Scenario->actual replace once or delta=actual-prior scenario once; status is not an exchange. | event; original Q; resource records; scenario version | settled and pending scope | gsf-sci-1-1 |
| c_waste | waste lots | For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Keep actual and pending/scenario states separate; actual evidence replaces its matched forecast or posts one delta, never adds both. Only evidenced completion calls a compatible treatment supplier using its own positive compatible reference quantity, then normalizes once by original Q. | G; custody kg; completed kg; fate; original Q; S; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | actual treatment plus explicit pending/scenario | gsf-sci-1-1 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_sources | all | UN classification only; SCI bounded software GHG-resource method only; remaining accounting requirements are authored candidate collection/conservation rules, not externally approved methodology | complete originals and supplier inventories |
| dq_coverage | all | Missing physical flows/UUIDs/suppliers/failure responsibility/duty quantities remain gaps; absence requires evidence | row coverage matrix and actual activity ledger |
| dq_temporal | all | Prospective capacity revision retains N0/R0/B0 and phase history; historical waste and later correction retain original Q | preserved originals and versioned settlements |

### Synthetic non-unit accounting example

Standalone dimensional test (also synthetic; do not add it to the following cohort totals): constant 240 W for 2.5 h, original Q=3. E_kWh_batch=240×2.5/1000=0.6 kWh; E_MJ_batch=3.6×0.6=2.16 MJ; E_MJ_ref=2.16/3=0.72 MJ/service. The power integral first yields kWh, then converts to MJ, with exactly one division by Q.

These are invented arithmetic test values, never defaults or actual observations. One cohort A contains Q_A=4 accepted development-service items with identical disclosed function/quality/duration; cohort B has Q_B=2. Over the same closed interval, design and compute consume 60 kWh. Complete job evidence assigns direct A=24 kWh, B=12 kWh and a 24 kWh shared pool with finite drivers A=3, B=1; A receives 18 and B 6, so totals are A=42, B=18 and 42+18=60. A's 42 includes 6 kWh of failed tests and 3 kWh reserved idle; B's 18 includes 2 kWh rework. These are final responsibility assignments, not zero-output sinks. A is 10.5 kWh=37.8 MJ per service; B is 9 kWh=32.4 MJ. A supplier reference S_e=3.6 MJ has illustrative inventory vector v_e per S_e; total supplier calls A=151.2/3.6=42 and B=64.8/3.6=18. Post 42v_e/4 and 18v_e/2 once, without also posting a supplier GHG score.

A server has original N0=2 Item(s) and R0=100 compatible reserved-capacity units. Its manufacture stages are mutually exclusive: finalized vector 20 U, carried expanded vector 30 U, and still-native eligible inventory 1 Item(s) covering a different documented stage. Phase 0 used 20 capacity units before this interval; it drew carried 6 U and native 0.2 Item(s), retained in history. Thus current C=80, carried V=24 U and native N=0.8 Item(s). Phase 1 use u=20 draws carried 6 U and native 0.2 Item(s), leaving C=60, 18 U and 0.6 Item(s). A/B reserved drivers 3:1 give A 4.5 U + 0.15 Item(s), B 1.5 U + 0.05 Item(s). A prospective evidence-backed capacity revision from remaining 60 to 40 changes no posted history or remaining burden. Phase 2 use u=10 draws carried 4.5 U and native 0.15 Item(s), leaving C=30, 13.5 U and 0.45 Item(s); A/B responsible shares 2:1 give A 3 U +0.10 Item(s), B 1.5 U +0.05 Item(s). Retirement assigns remaining 13.5 U and 0.45 Item(s) to final A/B responsibilities 2:1: A 9 U+0.30 Item(s), B 4.5 U+0.15 Item(s). Current A draws 16.5 U and 0.55 Item(s), B 7.5 U and 0.25 Item(s); with prior 6 U and 0.2 Item(s), carried 30 U and native 1 Item(s) close exactly. Finalized 20 U remains finalized. Only current native 0.8 Item(s) calls stage-compatible manufacture S_m=2 Item(s): 0.4 supplier units total, A=0.275 and B=0.125 before dividing by their Q. U is one illustrative environmental-vector component, not kilograms of machine or a direct emission. Physical N0 does not call whole manufacture again; C=0 with N>0 or nonzero V would block a draw.

A finite internal retest obligation for original A is recorded as one event, due within a documented 30-day window. At handover a provisional scenario is 8 kWh, with no new service output. Actual internal staff/device work later uses 6 kWh under correction_electricity/cp_correction_electricity; its power record is separate from the earlier 60 kWh. Actual compatible energy supplier calls are 6, and the provisional 8 are replaced (or one versioned delta -2 is posted), leaving actual 6v_e/4=1.5v_e per original service. Pending status before closure remains explicit; 30 days is an example contract term, not a PCR default. No support-session purchase substitutes for this internal work; any actual device/cooling share is separately attributed from its history.


This synthetic internal retest uses an offline portable device, with records confirming no additional cooling, network, cloud computation or material exchanges; any other actual positive resource needs its own row. The performing device has original N0=1 Item(s), a distinct native-eligible manufacture stage B0=0.20 Item(s), R0=10 h and no earlier draw. Actual reserved u=2 h draws 0.04 Item(s), leaving C=8 h and B=0.16 Item(s), with 0.04+0.16=0.20. cp_correction_laptop links this native share to original A and compatible manufacture S_d=2 Item(s): 0.04/2=0.02 supplier units, normalized 0.02/4=0.005 units/service. This native-eligible stage excludes any separately finalized manufacture. Handover device scenario was 0.06 Item(s); actual 0.04 replaces once (or delta -0.02 Item(s)), never adds atop the scenario. Energy/device actuals link to the same event; after accepted retest, the finite obligation has zero pending performance. Future device residual belongs to later asset beneficiaries, not an unperformed part of this duty.

Separately, a historical waste lot attributable to A has G=10 kg battery-free portable-computer waste: stored 2 kg and dispatched 8 kg; received 7 kg plus in transit 1 kg; received splits completed 5 kg and operator-pending 2 kg. These balances close 2+8=10, 7+1=8 and 5+2=7. Here the evidenced example route is manual dismantling only: the generated 10 kg posts 10/4=2.5 kg physical waste/service with no generation-row supplier call; downstream dismantled fractions retain explicit pending route scope until separate actual treatment is evidenced. The manual-dismantling supplier S_t=2 completed-input kg is called only 5/2=2.5 times, then divided by original Q_A=4: 0.625 supplier units/service. Pending 5 kg remains 2 stored+1 transit+2 at operator. An illustrative scenario covering all 10 kg would have called 5 supplier units: replace only the completed 5 kg part once with actual evidence and retain the other 5 kg as scenario/pending; never add actual 2.5 atop the full scenario 5. Custody receipt of 7 kg does not prove 7 kg completed. This operational waste has original A responsibility; no server-lifetime fraction is applied. Actual resource quantities and supplier environmental vectors remain study-specific; the evidenced manual-dismantling route applies only in this synthetic example, not as a default. A known zero LFP battery-waste quantity bypasses treatment division; unknown battery removal is a gap, not zero.

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

## 9. Validation Rules

| rule_id | Rule |
| --- | --- |
| v_reference | Verify service function, application stratum, quantity, quality/acceptance criteria, duration, client environment, deliverable version, actual route, duty window and classification exclusions. Q must be finite positive; failed runs and tool counts are not service units. Unconfirmed reference flow UUID blocks identity-complete reuse. |
| v_closure | Require per-row process ownership, protocol, native units, raw records, source role and actual presence/absence. Supplier S and supplier expansion apply only to eligible upstream product/service input native quantities; waste outputs, reference output and direct elementary outputs must not call suppliers, and carried vectors post directly once; check every numerator, driver, denominator, interval and capacity for finiteness and compatible dimensions. Reject negative physical/native draw, overcapacity, duplicate manufacture/energy or unknown treated as zero; finite signed vector components/draws are permitted and must obey a_asset_phases componentwise conservation, not nonnegative or scalar-size tests. Every positive shared pool has complete beneficiaries and a positive denominator. |
| v_duties_waste | Reconcile every finite duty and every waste lot from original cohort/Q to actual completion, scenario and pending status. Generation, storage, dispatch, receipt and treatment completion are distinct; received kg alone cannot call completed-input treatment. Actual replaces scenario or posts delta exactly once. Current operational treatment never acquires a generic durable lifetime share; historical stored waste retains original Q. |
| v_completeness | Disclose identity, route, quantity, supplier and responsibility gaps; scientific/methodology and translation review are separate. A parser/check success is not environmental validation. Candidate defaults, illustrative examples and SCI GHG-only results cannot substitute for actual data or whole-LCA coverage. For non-CO2 releases use species-specific measured/modelled chemistry and fates; CO2-equivalent is not a direct elementary CO2 exchange. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | qualified foreground application-development service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Reuse only with disclosed function/quality/duration/route/coverage compatibility |
| excluded_use | Bundled hosting/software originals, bare hours without accepted function, price or SCI score replacing environmental inventory |
| required_metadata | Q; functional specification; application stratum; client environment; acceptance; dates; provider/native/carry boundaries; N0/R0/B0/history; finite duties; waste lots; unresolved identities |
| required_quality_disclosure | actual/model/scenario distinctions; source scope; missing routes/UUIDs; pending obligations; uncertainty; supplier compatibility; no scientific or publication approval |
| update_trigger | Changes in actual acceptance/resources/scope/model/duty performance/waste completion/supplier evidence |

## 11. Data Sources

Sources on collection cards support their bounded contextual scope, not actual quantities, chemistry or treatment routes. Waste custody/completion accounting, historical stage conservation and finite duty registers are authored candidate collection rules here; SCI does not prescribe a complete waste or contractual-service methodology.

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-83141 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.416–419 (original acquired 2026-12-02). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full 8314/83141 and adjacent classification scope/exclusions only; no environmental intensity, life or allocation factors |
| gsf-sci-1-1 | standard | Green Software Foundation, Software Carbon Intensity Specification 1.1.0. https://sci.greensoftware.foundation/ (snapshot acquired 2026-12-03) | Bounded software GHG method for actual reserved compute/support infrastructure/energy/hardware time-resource shares/compatible functional units; not all-impact LCA; illustrative life/mass/shares not adopted as defaults |
