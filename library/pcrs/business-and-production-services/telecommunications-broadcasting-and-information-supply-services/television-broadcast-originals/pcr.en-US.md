---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-broadcast-originals
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Television broadcast originals

## 1. Scope and Applicability

This PCR covers original television content protectable as intellectual property, actually produced for transmission over the air. It applies across programme genres, studios and locations, independent/in-house/commissioned production, recorded, live/real-time and hybrid production. Neither a registered copyright, commercial release nor a particular fixed file, codec or master medium is a prerequisite. Real live original production is within scope, with actual editorial/cue/output evidence rather than an invented recording requirement.

The declared output is an original programme or explicit original increment, at its actual editorial/technical completion and agreed required delivery/support boundary. Daily channel assemblies, selection/scheduling/broadcasting, home distribution and online content supply are different actual functions. Segment combined contracts and unresolved overlaps transparently; one identical function cannot be reported twice as separate whole outputs. Viewer reception/actual viewing is not inferred from production completion.

All formulas are authored attribution methods using actual foreground evidence. EBU production-only guidance supports process/resource context, not its dated carbon totals/savings/life examples as universal factors. No default programme energy, shooting ratio, device/set life or future replay/viewer count.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-broadcast-originals |
| classification_refs | CPC3.0 84612; unsd-cpc3-2025 |
| covered_products | Protectable original television content for over-air transmission, all actual genres and studio/location/live/recorded routes; specified original versions with explicit base relationship |
| excluded_products | Daily television channel assemblies84622, scheduling/selection/combined broadcasting84631, home programme distribution and online video functions8433 as separate supplied outputs; acquired upstream inputs are not excluded from original lifecycle |
| representative_product | One completed specified homogeneous original programme/episode or explicit creative increment, not one airing/view/minute by assumption |
| production_route | Research/writing/rights → preparation/sets/crew → studio/location/live production → edit/graphics/sound/QC → actual required original delivery/retention/support → matched physical fates |
| market_state | Actual work/episode/part/genre/version, protectable scope, language/accessibility, editorial/technical quality, live/recorded duration, commissioning/right/acceptance and support agreement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One selected profile_original or profile_increment, explicit whole-work versus increment-only scope |
| How much | 1 Item(s) of the specified completed original/version; optional programme-minute intensity separately converted with full metadata |
| How well | Defined editorial extent/genre, base/version/rights, language/accessibility, image/sound/creative quality, actual live/recorded timeline, technical endpoint/acceptance and required correction/retention/support |
| How long or cycle | Actual production life and final editorial running time; actual required support/retention term and all-member closure for complete cohorts; labelled partial W throughput separate |
| reference_flow_link | tv_original |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Television broadcast original, declared programme profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile and whole/increment scope; protectable original and intended over-air function; genre/work/episode/part/base/version; actual editorial extent/language/accessibility/image/sound quality and rights; live/recorded actual timeline/non-overlapping seconds; real completion/acceptance/technical endpoint and required corrections/retention/support; full cohort versus partial W and D; historic source/work/reuse shares and all idle/holding pools; native supplier/OB/facility/client coverage; calendar life/native mass/EOL and water/chemical balances; optional minute or downstream broadcast/viewing boundaries; all gaps |

Declare all qualifiers in study metadata. Item(s) is a scale only, not a verified television-original product UUID or an equivalence between original, version, broadcast and viewer.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `profile_original` | tv_original | Number of items | Item(s) | One specified original television programme/episode or editorially complete original part, protectable as intellectual property and actually produced for over-air transmission. D counts unique completed original works at the declared production/technical acceptance gate, not files, copies, broadcasts, viewers or authoring hours. Cover news/current affairs, factual/documentary, drama, comedy, sport/event, entertainment, educational/children, animation and other actual programme genres; studio, location, live/real-time and prerecorded routes. Protectable does not require registration, commercial publication or a fixed-file format. Live production can be evidenced by actual production/cue/timeline/output records without imposing a prerecorded master. Declare title/work/episode/edition, editorial scope, language/accessibility, actual duration/quality/rights, completion and all required technical delivery/correction/retention/support duties. |
| `profile_increment` | tv_original | Number of items | Item(s) | One specified actually completed original incremental version, with its distinct editorial/creative scope, actual changed material and acceptance/support gate. D counts unique eligible incremental versions, not every encode/copy/correction or replay. Separate whole-version result including an evidenced allocation of original base B_w plus actual incremental B_v from increment-only results explicitly linked to the base. An increment-only result cannot stand for the complete new programme. Unchanged technical transcodes/dubs/accessibility work have actual resources/quality but are not automatically a separate new protectable original. Distinct profiles/base and increments are not unconditionally aggregated; record all version relationships and no double original output. |
| `measurement_minutes` | optional original intensity | Number of items | Item(s) | Programme-minute is only an optional conversion for homogeneous original scope/profile, genre/editorial and technical/accessibility quality, gate and full resource boundary: D_min=sum eligible unique non-overlapping editorial programme duration in seconds/60. Retain all whole-programme metadata and original counts. Actual final programme running time excludes repeats, overlapping simultaneous feeds, ad breaks outside the defined work and duplicated language/encode copies unless genuinely distinct editorial works with separately assigned resources. Never substitute shooting/editing/crew hours, source footage, elapsed project time or audience viewing minutes. Normalise the same matched numerator by D_min once; do not divide an already per-original value by the cohort total again. No universal per-minute environmental coefficient or equality of programme genres/lengths. |
| `event_temporal_modes` | production cohorts and period means | Number of items | Item(s) | Choose complete admitted production/version cohort C with all actual successful, failed, cancelled and restarted projects, true member terminals and actual fulfilment of required completion/delivery/correction/retention/support, using resources across its whole matched life and own D. Open/censored projects, a due date/cutoff or disclosure do not make a complete cohort; future predicted support/resource LCI is not fulfilled fact. Alternatively report a clearly partial same-W throughput mean: all attributable production/holding/support resources observed in W divided by originals completed in W, with opening/closing work-in-progress, historic original/borrowed resource contributions and later support bridge. Never claim it a completed-original lifetime footprint or divide W-only numerator by multi-period D. Optional later broadcasts/viewing are separate functions; their forecasts are not mandatory-support evidence. |
| `measurement_identity` | function, quality and units | Number of items | Item(s) | An original, increment, acquired source second, rendered frame, technical copy, rights grant, daily channel assembly, broadcast and viewing event/minute are different objects. Aggregate only the same declared original profile, comparable editorial extent/genre/quality/gate and lifecycle/temporal conventions with transparent duration and work distribution; otherwise stratify. Technical acceptance/playability validation is not actual transmission or human viewing. Optional full broadcast/viewer extensions require their own actual function and resources and separate result/D, never merged with original output. Count UUIDs establish only Item(s), not a television original identity. |
| `measurement_units` | physical and supplier quantities | Physical quantities | GB; kWh | 1GB=10^9bytes,GiB=2^30bytes,1byte=8bits. Preserve original interface/layer/up/down/compression/retry and every copy workload, not unique original count. Native frames/seconds/minutes/room-nights/meals/m2 h/vCPU h/GB month and reservation h retain actual contractual scope and calendar; never silently replace with financial expenditure, allowance or another unit. AC end-use needs actual voltage/geography/mix; native energy MJ1,kWh3.6 once. All actual densities, life and native mass/time/unit bridges require evidence, not a universal kWh/programme-minute/GB or fixed device weight. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual protectable original television work/base/version, studio/location/live/recorded route, declared production/acceptance/required-support gate |
| starting_condition_role | Foreground original-content creation linked to actual historic inputs and full production lifecycle, not downstream audience delivery |
| product_classification_scope | CPC3.0 84612 |
| recursive_input_rule | Acquired same-category original enters once with actual work/rights/stage coverage and source lifecycle; source input not duplicate finished final original output |
| upstream_dataset_requirement | Actual writing/source/music/footage and production, set/costume/equipment/premises lifecycle, crew logistics/accommodation/catering, post/software/cloud/storage/link, utilities and matched fates |
| disclosure | Original versus channel/broadcast/online function, whole/increment/profile/quality/duration/gate; actual closure/temporal modes, historic work/reuse and full idle pools, supplier/native stage and physical gaps; optional downstream uses |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_original` | whole television-original category | Apply the whole protectable original television-content category produced for over-air transmission, across actual genres and live/recorded routes. Distinguish channel daily line-up84622, selection/scheduling/combined broadcasting84631, home distribution and streamed/downloaded online video8433 by actual supplied function and contract. A file format, codec, registration or commercial publication is not the category boundary. Combined production/broadcast contracts segment real original and downstream functions with one allocation, not two full outputs for the same function. | `unsd-cpc3-2025` |
| `boundary_creation` | development to accepted original | Include actual research/development, writing, rights/source acquisition, preproduction/casting/planning, studio/location/set/wardrobe/props, cast/crew travel/accommodation/catering, rehearsal/failed takes/retakes, live production/mixing and capture where required, editing/graphics/VFX/animation/sound/grade/accessibility/QC and actual technical delivery. Conditional route examples do not bound the whole category; add specific actual omitted resources. EBU provides production activity/measurement context only and explicitly excludes distribution; its dated case percentages/emission totals/equipment life are not defaults. | `ebu-tech3367-2014` |
| `boundary_history` | original base, sources and reuse | Build each historical own original B_w and actual creative increment B_v in its true production window using original energy, dated equipment/stock calendar capital and model EOL/transport, before any content reuse allocation. Acquired script/music/footage has compatible source creation/rights lifecycle, not zero because old/free/licensed. Trace base/work/version/supplier/own coverage once; physical device share and work/content reuse share are different factors applied once each. A new original-production dataset contains its assigned full creation burden, not divided by invented future replays/viewers or infinite content life. Repeated broadcast does not recreate the same original; actual downstream reuse across works/versions or airings needs a separate complete evidenced beneficiary/stage allocation and explicit linkage to the original, not a second full original output per replay. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_support` | holding, technical endpoint and required duties | Include actual source/master/metadata/rights repositories, transcodes/replicas/cache fills/checks/retries and failed transfers, reserved idle, required corrections, agreed retention and actual delivery/support through the declared original gate. A technical acknowledgement or file/transport byte is not a complete editorial original or human viewing. Full supplier resource LCI can replace compatible resources for actually fulfilled duties, not prove fulfilment or turn predicted future support into closed fact. Reasoned physical equipment life/model EOL is a separate inventory convention. Autonomous later scheduling/broadcast/distribution/viewing is a separately declared downstream function/extension, not the basic original; do not hide a genuinely required technical delivery as optional. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_pools` | complete calendar resources | Keep development waiting, unused/failed/rehearsal takes, held sets/costumes/masters, pre/inter-production storage, site/OB/IT reservations and idle/standby capacity. Partition each mutually exclusive calendar pool among all admitted production/version cohorts, other functions and explicit unfinished/unresolved/residual buckets with complete physical/reservation/time/capacity keys. Assigned baseline enters the selected numerator before D once, even at zero variable shooting/transfer. No successful-minute-only allocation that erases closed days or holding; material unknown/residual prevents complete claims, not invented future originals. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_supply` | full supplier versus disjoint physical stages | Compatible complete studio/location/OB/sets/wardrobe/travel/accommodation/catering/post/cloud/storage/link lifecycle replaces its embedded capital, energy, materials, staff logistics and EOL once, with native unit/scope and actual fulfilment independent. Otherwise record documented disjoint stages, including own ICT/software creation/maintenance and physical assets. No full OB vehicle plus all embedded equipment or complete transport plus own fuel duplication. Every actual omitted material/chemical/fuel/prop/device/waste/emission and receiving medium needs a specific atomic card. Actual releases, including accidental/unauthorized, enter inventory regardless of compliance; unknown quantity/media remains gap, not zero/freshwater. No automatic avoided-travel/media/recycling credits or generic production factors. | `ebu-tech3367-2014`; `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `development` | Programme development, research and original work | required | All actually undertaken original/acquired and incremental work | Foreground or compatible whole provider lifecycle | per reference flow |
| `production` | Studio, location, live and recorded production | required | Actual genre and capture/real-time production route | Foreground or compatible whole provider lifecycle | per reference flow |
| `postproduction` | Editing, sound, visual effects and original acceptance | required | Actual postproduction/real-time completion and technical endpoint | Foreground or compatible whole provider lifecycle | per reference flow |
| `holding` | Original masters, required retention and technical delivery | required | Actual record/hold/transfer/support duties for the selected original, live records where required | Foreground or compatible whole provider lifecycle | per reference flow |
| `facilities` | Production premises, utilities, cooling and maintenance | conditional | Actual attributable facilities and own utilities outside complete studio/location/provider supply | Foreground or compatible whole provider lifecycle | per reference flow |
| `retirement` | Matched equipment, set-material and medium fates | required | Actual inventory lifecycle stages and treatment/reuse destinations | Foreground or compatible whole provider lifecycle | per reference flow |

### Process: Programme development, research and original work (`development`)

#### Inputs

##### Product flows

###### Television programme development electricity (`development_electricity`)

Actual AC end-use in the true development, production, post-production or holding/support window, including attributable idle, lighting, cooling and power losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_development_electricity)
  - Upper: max(H_development_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for development_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television scriptwriting workstation (`writer_workstation`)

Actual script/research/editing computer, not a new computer per software role. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television scriptwriting workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television programme research laptop (`research_laptop`)

Actual separate research/preproduction device and complete project share. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television programme research laptop
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Uncoated paper for television production documents (`script_paper`)

Actual script/call-sheet/research paper mass, not universal paper per minute. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Uncoated paper for television production documents
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`

###### Original television script supply (`acquired_script`)

Actual specified acquired script/edition and included research/writing rights/lifecycle; no duplicate own full creation; calc_content.

- Selected flow: Original television script supply
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-tech3367-2014`

###### Licensed archival video sequence supply (`archive_sequence`)

Actual uniquely identified source sequence and native seconds/rights/quality, retaining historical production lifecycle and exact licence scope; source seconds are not finished programme duration; calc_content.

- Selected flow: Licensed archival video sequence supply
- Flow property / unit: Sequence duration / s
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-tech3367-2014`

###### Licensed recorded music sequence supply (`music_recording`)

Actual recorded track/segment/rights and compatible creation lifecycle, no assumption free/old content is zero or source duration equals output; calc_content.

- Selected flow: Licensed recorded music sequence supply
- Flow property / unit: Sequence duration / s
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-tech3367-2014`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Studio, location, live and recorded production (`production`)

#### Inputs

##### Product flows

###### Television studio and location production electricity (`production_electricity`)

Actual AC end-use in the true development, production, post-production or holding/support window, including attributable idle, lighting, cooling and power losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_electricity)
  - Upper: max(H_production_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for production_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television production camera body (`production_camera`)

Actual distinct camera bodies for multicamera/studio/location/live production; contained phone/assembly components not counted again. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television production camera body
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television camera interchangeable lens (`camera_lens`)

Only physically separate lens outside camera-body supply scope. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television camera interchangeable lens
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television camera tripod (`camera_tripod`)

Actual separate camera support, not assumed one per programme. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television camera tripod
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television production video switcher (`video_switcher`)

Actual live/studio mixing equipment and attributable idle reservation. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television production video switcher
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television production LED luminaire (`led_light`)

Actual LED route only, not replacement of other lighting by assumed savings. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television production LED luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television production HMI luminaire (`hmi_light`)

Conditional actual separate HMI lighting; no generic factor from EBU examples. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television production HMI luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television production microphone (`microphone`)

Actual sound capture microphone, independent of complete embedded assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television production microphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television location sound recorder (`sound_recorder`)

Actual discrete recorder and true source-work share. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television location sound recorder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television wireless microphone receiver (`wireless_receiver`)

Actual separate wireless reception device when present. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television wireless microphone receiver
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television outside-broadcast production vehicle (`ob_vehicle`)

Actual vehicle-body and installed-equipment capital coverage mapped; complete vehicle LCI versus separate switcher/IT excludes overlap. Operation fuel/travel treated separately, not full broadcast network. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television outside-broadcast production vehicle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ob_vehicle)
  - Upper: max(H_ob_vehicle)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ob_vehicle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium-ion television production battery (`production_battery`)

Actual specified chemistry net stock outside included camera/vehicle supply. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Lithium-ion television production battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Plywood for television sets (`set_plywood`)

Actual set material from procurement/stock/reuse records; components already in complete set-supply lifecycle excluded. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Plywood for television sets
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`

###### Steel sections for television sets (`set_steel`)

Actual distinct net steel material, source/retained/reused stock and physical fate. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Steel sections for television sets
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`

###### Cotton fabric for television costumes (`costume_cotton`)

Actual cotton fabric production/alteration stock, not mixed costume materials; complete rented wardrobe versus own fabric disjoint. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Cotton fabric for television costumes
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`

###### Water-based acrylic paint for television sets (`acrylic_paint`)

Actual prepared paint mass/composition and residual balance; no generic chemical or water substitution. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Water-based acrylic paint for television sets
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_acrylic_paint)
  - Upper: max(H_acrylic_paint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for acrylic_paint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television filming location reservation service (`location_reservation`)

Actual specified location usable area×reserved hours, conditions and included facility/cleaning/power scope; retain reserved idle and avoid whole-site duplication; calc_suppliers.

- Selected flow: Television filming location reservation service
- Flow property / unit: Area-time / m2 h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_location_reservation)
  - Upper: max(H_location_reservation)
  - Unit: m2 h
  - Basis: Per reference flow, independently screened by qa_matched_records for location_reservation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television production catering meal service (`catering_meal`)

Actual specified meal recipe/service and native served/ordered meal scope, including actual unused/food-waste coverage; no universal catering per programme minute; calc_suppliers.

- Selected flow: Television production catering meal service
- Flow property / unit: Meal count / meal
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_catering_meal)
  - Upper: max(H_catering_meal)
  - Unit: meal
  - Basis: Per reference flow, independently screened by qa_matched_records for catering_meal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production crew hotel room-night service (`hotel_room`)

Actual room nights, occupancy/site/class and lifecycle scope; not person-night without real occupancy conversion; calc_suppliers.

- Selected flow: Production crew hotel room-night service
- Flow property / unit: Room-night / room-night
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

###### Production crew passenger rail transport service (`crew_rail`)

Actual attributable crew/cast travel by rail, itinerary and purpose share; not a fixed trip per original; calc_transport.

- Selected flow: Production crew passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ebu-tech3367-2014`

###### Production crew passenger air transport service (`crew_air`)

Actual crew/cast air travel and class/route, with supplier boundary declared, no automatic avoided-flight credits; calc_transport.

- Selected flow: Production crew passenger air transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ebu-tech3367-2014`

###### Production crew car transport service (`crew_car`)

Actual vehicle-km, occupants/other-purpose allocation and included fuel/vehicle lifecycle, not passenger-km by assumption; calc_transport.

- Selected flow: Production crew car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_crew_car)
  - Upper: max(H_crew_car)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for crew_car
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Editing, sound, visual effects and original acceptance (`postproduction`)

#### Inputs

##### Product flows

###### Television postproduction electricity (`post_electricity`)

Actual AC end-use in the true development, production, post-production or holding/support window, including attributable idle, lighting, cooling and power losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_post_electricity)
  - Upper: max(H_post_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for post_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television editing workstation (`edit_workstation`)

Actual edit/graphics/software-production computer, shared roles not separate full machines. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television editing workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television colour grading monitor (`grading_monitor`)

Actual separate critical monitoring/acceptance display and declared technical quality. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television colour grading monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television sound monitoring loudspeaker (`audio_monitor`)

Actual independent loudspeaker outside full studio supply. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television sound monitoring loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television rendering server (`render_server`)

Actual own rendering/graphics server, disjoint from compatible full cloud task lifecycle. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television rendering server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television visual effects frame-processing service (`vfx_frames`)

Actual specified frame/version/task complexity/resolution and supplier lifecycle, not frames inferred from entire programme runtime; calc_suppliers.

- Selected flow: Television visual effects frame-processing service
- Flow property / unit: Processed frame count / frame
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

###### Television programme audio mixing service (`audio_mix`)

Actual native mixed-programme minutes with channels/versions/accepted job and revisions, not audience listening or automatically same as original output; calc_suppliers.

- Selected flow: Television programme audio mixing service
- Flow property / unit: Mixed programme duration / min
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_audio_mix)
  - Upper: max(H_audio_mix)
  - Unit: min
  - Basis: Per reference flow, independently screened by qa_matched_records for audio_mix
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television rendering compute reservation service (`cloud_render`)

Actual specified instance/vCPU capacity×reserved h and execution/idle split, included energy/capital/cooling/network lifecycle; native provider contract required; calc_suppliers.

- Selected flow: Television rendering compute reservation service
- Flow property / unit: vCPU reservation duration / vCPU h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_render)
  - Upper: max(H_cloud_render)
  - Unit: vCPU h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_render
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Television broadcast original, declared programme profile (`tv_original`)

Exactly one declared complete homogeneous original programme or specified incremental original version, with actual production/acceptance/mandatory support; not a broadcast, viewing event, rights grant or channel day.

- Selected flow: Television broadcast original, declared programme profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_function`
- Sources: `unsd-cpc3-2025`; `ebu-tech3367-2014`

##### Waste flows

##### Elementary flows

### Process: Original masters, required retention and technical delivery (`holding`)

#### Inputs

##### Product flows

###### Television original repository and delivery electricity (`holding_electricity`)

Actual AC end-use in the true development, production, post-production or holding/support window, including attributable idle, lighting, cooling and power losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_holding_electricity)
  - Upper: max(H_holding_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for holding_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television original repository server (`repository_server`)

Actual masters/metadata/rights/corrections repository, not a server per copy or idle ignored. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television original repository server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television original solid-state storage drive (`storage_drive`)

Actual separate drive only outside full server/storage provider assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television original solid-state storage drive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television original LTO magnetic tape cartridge (`archive_tape`)

Actual physical master/backup cartridge and reuse/life, no required fixed file format or tape route for all originals. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television original LTO magnetic tape cartridge
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television original delivery router (`repository_router`)

Actual separate physical router equipment with its measured count and specified configuration, outside complete network/connection service coverage; logical route counts or bytes are not equipment counts. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television original delivery router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Copper Ethernet cable for television original production (`repository_cable`)

Actual physical installed cable metres, not virtual link or delivered byte count. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Copper Ethernet cable for television original production
- Flow property / unit: Physical cable length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television original hosted storage service (`hosted_storage`)

Actual reserved/used logical capacity and real contract month/calendar, replicas/durability and covered lifecycle, including idle baseline; no physical drive duplication; calc_suppliers.

- Selected flow: Television original hosted storage service
- Flow property / unit: Storage capacity-time / GB month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

###### Television original technical transfer data service (`delivery_transit`)

Actual native up/down/protocol-layer supplier data and all failed/retry/validation copies, not unique successful original count; complete reserved baseline separately retained; calc_suppliers.

- Selected flow: Television original technical transfer data service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

###### Television original delivery link reservation service (`delivery_reservation`)

Actual endpoints/bandwidth/quality/availability and reserved h, preserving zero-use baseline; disjoint whole-link lifecycle or fixed/variable decomposition with traffic card; calc_suppliers.

- Selected flow: Television original delivery link reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Production premises, utilities, cooling and maintenance (`facilities`)

#### Inputs

##### Product flows

###### Structural steel for television production facilities (`site_steel`)

Actual facility structural net stock; whole building/studio supply versus components mapped once. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Structural steel for television production facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Concrete for television production foundations (`site_concrete`)

Actual attributable foundation stock and covered construction phases. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Concrete for television production foundations
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Stationary lead-acid production backup battery (`backup_battery`)

Actual lead-acid chemistry net stock; batteries included in complete facility supply excluded. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Stationary lead-acid production backup battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Television production water chiller (`production_chiller`)

Actual separate chiller outside complete premises/provider lifecycle and charge coverage. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Television production water chiller
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_chiller)
  - Upper: max(H_production_chiller)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_chiller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hot-water district heat for television production (`purchased_heat`)

Actual purchased heat/interface/temperature and supplier lifecycle; not also own boiler fuel; calc_utilities.

- Selected flow: Hot-water district heat for television production
- Flow property / unit: Energy / MJ
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_heat)
  - Upper: max(H_purchased_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas fuel for television production (`natural_gas`)

Actual evidenced natural-gas mass; if original volume, actual temperature/pressure/composition density conversion once; calc_utilities.

- Selected flow: Natural gas fuel for television production
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_natural_gas)
  - Upper: max(H_natural_gas)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for natural_gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television equipment deployment and maintenance van transport service (`maintenance_transport`)

Actual initial capital deployment, current operational repair and matched recovery tracked separately; production logistics trips not duplicate; calc_transport.

- Selected flow: Television equipment deployment and maintenance van transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ebu-tech3367-2014`

###### Diesel fuel for television production generator and own vehicles (`production_diesel`)

One actual diesel exchange with disjoint generator/own-vehicle fuel balances; full transport or generated-electricity supplier inputs replace included fuel once; calc_utilities.

- Selected flow: Diesel fuel for television production generator and own vehicles
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_diesel)
  - Upper: max(H_production_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for non-cooling television production use (`sanitary_water`)

Actual sanitation/cleaning/conservation water excluding cooling and provider-covered input; full/submeter reconciliation; calc_water.

- Selected flow: Tap water for non-cooling television production use
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_water)
  - Upper: max(H_sanitary_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for television production cooling (`cooling_water`)

Actual external makeup solution and evidenced water fraction; calc_cooling.

- Selected flow: Tap water for television production cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a refrigerant supplied in bulk (`r134a_input`)

Actual external bulk R134a supply only. Factory precharge already in equipment LCI enters contained stock not duplicate bulk purchase; calc_cooling.

- Selected flow: R134a refrigerant supplied in bulk
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Usable recovered R134a returned as product (`r134a_product`)

Actual measured separately recovered usable chemical product leaving the boundary; not waste or charge still exported inside equipment; no avoided-production credit; calc_cooling.

- Selected flow: Usable recovered R134a returned as product
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Television production sanitary wastewater to external treatment (`sanitary_wastewater`)

Actual characterized full wastewater solution sent externally as waste output/transfer; not direct environmental discharge or assumed all inlet water; calc_water.

- Selected flow: Television production sanitary wastewater to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_wastewater)
  - Upper: max(H_sanitary_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television cooling blowdown to external treatment (`cooling_blowdown`)

Actual full blowdown solution transferred to external treatment only; direct receiving-water releases use separate elementary cards; calc_cooling.

- Selected flow: Television cooling blowdown to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste R134a refrigerant to external recovery treatment (`r134a_waste`)

Actual separately extracted waste R134a handed to treatment; not usable product or same contained charge exported in retired equipment; calc_cooling.

- Selected flow: Waste R134a refrigerant to external recovery treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Water vapour to air from non-cooling television production use (`noncooling_vapour`)

Only actual evidenced non-cooling evaporation to air. Material-contained water is a separate stock/transfer in cp_water/calc_water, not vapour unless it actually evaporates; calc_water.

- Selected flow: Water vapour to air from non-cooling television production use
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_noncooling_vapour)
  - Upper: max(H_noncooling_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for noncooling_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon dioxide, fossil, to air (`combustion_co2`)

Actual fossil combustion emission or evidenced fuel-carbon balance;44/12 is derived CO2/C mass stoichiometry, not EBU/ITU default factor; other actual pollutants require own cards; calc_utilities.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_combustion_co2)
  - Upper: max(H_combustion_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for combustion_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water vapour to air from television production cooling (`water_vapour`)

Only actual evidenced evaporation water to air, no liquid drift/contained-water transfer mixed; calc_cooling.

- Selected flow: Water vapour to air from television production cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid cooling-water drift to air (`water_drift`)

Actual liquid drift and water-component fraction distinct from vapour, dissolved/suspended pollutants separately identified; calc_cooling.

- Selected flow: Liquid cooling-water drift to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_drift)
  - Upper: max(H_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling water directly released to freshwater (`water_discharge`)

Only evidenced actual direct freshwater release, regardless of permission/compliance, including accidental or unauthorized releases. Other actual compartments/pollutants need their own cards; unknown medium/amount remains gap, never assumed freshwater or zero; calc_cooling.

- Selected flow: Cooling water directly released to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_discharge)
  - Upper: max(H_water_discharge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_discharge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a refrigerant released to air (`r134a_air`)

Actual measured or fully reconciled loss to air, not stock purchases as leakage, all actual releases regardless permission; calc_cooling.

- Selected flow: R134a refrigerant released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

### Process: Matched equipment, set-material and medium fates (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired television scriptwriting workstation to treatment (`retired_writer_workstation`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television scriptwriting workstation to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_writer_workstation)
  - Upper: max(H_retired_writer_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_writer_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television programme research laptop to treatment (`retired_research_laptop`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television programme research laptop to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_research_laptop)
  - Upper: max(H_retired_research_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_research_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television production camera body to treatment (`retired_production_camera`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television production camera body to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_camera)
  - Upper: max(H_retired_production_camera)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_camera
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television camera interchangeable lens to treatment (`retired_camera_lens`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television camera interchangeable lens to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_camera_lens)
  - Upper: max(H_retired_camera_lens)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_camera_lens
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television camera tripod to treatment (`retired_camera_tripod`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television camera tripod to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_camera_tripod)
  - Upper: max(H_retired_camera_tripod)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_camera_tripod
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television production video switcher to treatment (`retired_video_switcher`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television production video switcher to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_video_switcher)
  - Upper: max(H_retired_video_switcher)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_video_switcher
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television production LED luminaire to treatment (`retired_led_light`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television production LED luminaire to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_led_light)
  - Upper: max(H_retired_led_light)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_led_light
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television production HMI luminaire to treatment (`retired_hmi_light`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television production HMI luminaire to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_hmi_light)
  - Upper: max(H_retired_hmi_light)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_hmi_light
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television production microphone to treatment (`retired_microphone`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television production microphone to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_microphone)
  - Upper: max(H_retired_microphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_microphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television location sound recorder to treatment (`retired_sound_recorder`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television location sound recorder to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_sound_recorder)
  - Upper: max(H_retired_sound_recorder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_sound_recorder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television wireless microphone receiver to treatment (`retired_wireless_receiver`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television wireless microphone receiver to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_wireless_receiver)
  - Upper: max(H_retired_wireless_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_wireless_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television outside-broadcast production vehicle to treatment (`retired_ob_vehicle`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television outside-broadcast production vehicle to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_ob_vehicle)
  - Upper: max(H_retired_ob_vehicle)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_ob_vehicle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired lithium-ion television production battery to treatment (`retired_production_battery`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired lithium-ion television production battery to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_battery)
  - Upper: max(H_retired_production_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television editing workstation to treatment (`retired_edit_workstation`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television editing workstation to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_edit_workstation)
  - Upper: max(H_retired_edit_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_edit_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television colour grading monitor to treatment (`retired_grading_monitor`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television colour grading monitor to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_grading_monitor)
  - Upper: max(H_retired_grading_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_grading_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television sound monitoring loudspeaker to treatment (`retired_audio_monitor`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television sound monitoring loudspeaker to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_audio_monitor)
  - Upper: max(H_retired_audio_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_audio_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television rendering server to treatment (`retired_render_server`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television rendering server to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_render_server)
  - Upper: max(H_retired_render_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_render_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television original repository server to treatment (`retired_repository_server`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television original repository server to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_repository_server)
  - Upper: max(H_retired_repository_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_repository_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television original solid-state storage drive to treatment (`retired_storage_drive`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television original solid-state storage drive to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_storage_drive)
  - Upper: max(H_retired_storage_drive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_storage_drive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television original LTO magnetic tape cartridge to treatment (`retired_archive_tape`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television original LTO magnetic tape cartridge to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_archive_tape)
  - Upper: max(H_retired_archive_tape)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_archive_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television original delivery router to treatment (`retired_repository_router`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television original delivery router to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_repository_router)
  - Upper: max(H_retired_repository_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_repository_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired copper Ethernet cable for television original production to treatment (`retired_repository_cable`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired copper Ethernet cable for television original production to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_repository_cable)
  - Upper: max(H_retired_repository_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_repository_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired structural steel for television production facilities to treatment (`retired_site_steel`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired structural steel for television production facilities to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_site_steel)
  - Upper: max(H_retired_site_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_site_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired concrete for television production foundations to treatment (`retired_site_concrete`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired concrete for television production foundations to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_site_concrete)
  - Upper: max(H_retired_site_concrete)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_site_concrete
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired stationary lead-acid production backup battery to treatment (`retired_backup_battery`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired stationary lead-acid production backup battery to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_backup_battery)
  - Upper: max(H_retired_backup_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_backup_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television production water chiller to treatment (`retired_production_chiller`)

Actual specified physical asset/assembly to external treatment, compatible material/chemistry and measured mass. Model calendar-equivalent EOL and actual-period event disposal are alternative coherent modes for the same asset/stage; reuse/retained/unknown fate is not assumed waste; calc_retirement.

- Selected flow: Retired television production water chiller to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_chiller)
  - Upper: max(H_retired_production_chiller)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_chiller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste uncoated production paper (`waste_paper`)

Actual chemically/physically specified waste from material balance and measured outgoing mass; kept/reused stock not automatically waste, whole supplier waste stages not repeated; calc_materials.

- Selected flow: Waste uncoated production paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste television set plywood (`waste_plywood`)

Actual chemically/physically specified waste from material balance and measured outgoing mass; kept/reused stock not automatically waste, whole supplier waste stages not repeated; calc_materials.

- Selected flow: Waste television set plywood
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_plywood)
  - Upper: max(H_waste_plywood)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_plywood
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste television set steel sections (`waste_set_steel`)

Actual chemically/physically specified waste from material balance and measured outgoing mass; kept/reused stock not automatically waste, whole supplier waste stages not repeated; calc_materials.

- Selected flow: Waste television set steel sections
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_set_steel)
  - Upper: max(H_waste_set_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_set_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste television costume cotton fabric (`waste_cotton`)

Actual chemically/physically specified waste from material balance and measured outgoing mass; kept/reused stock not automatically waste, whole supplier waste stages not repeated; calc_materials.

- Selected flow: Waste television costume cotton fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cotton)
  - Upper: max(H_waste_cotton)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cotton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste water-based acrylic set paint (`waste_paint`)

Actual chemically/physically specified waste from material balance and measured outgoing mass; kept/reused stock not automatically waste, whole supplier waste stages not repeated; calc_materials.

- Selected flow: Waste water-based acrylic set paint
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paint)
  - Upper: max(H_waste_paint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_work` | original, versions and distinct products | Use direct project/stage records first. Distinct actual original works, increments, acquired sources and combined broadcast/online functions have explicit full beneficiary and coverage matrix. B_w/B_v true historical resource inventory precedes work-reuse shares; resource/asset and content shares different objects each once. No allocation of original creation over invented future airings or by successful files alone, and no full recreation per broadcast. Full original versus increment-only and optional minute conversion never treated as the same product. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_pools` | studio, set, crew, ICT and holding baseline | Direct measurement before physical/reservation/capacity/time allocation. Each full mutually exclusive calendar pool covers all admitted cohorts/other functions/unfinished/residual buckets; weights and assignment reconcile to one complete total. Assign idle/standby/reservation/held sets/masters and source-work readiness before D once, including zero shooting/GB. Failed takes/cancelled projects consume resources and remain in matched cohort/period; no output at zero D leaves inventory, not zero impact. Material unexplained pools prevent complete claim. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_lifecycle` | provider packages, durable reuse and EOL | Compatible full supplier lifecycle versus disjoint foreground resources is selected per actual stage/native function and excludes shared components once. Set/wardrobe/device/OB capital reuse follows evidenced stock life/service and all real beneficiaries, not assumed free reuse or new capital each use. Same asset/stage model EOL and actual-period disposal are alternative coherent inventories, not summed; actual reuse/retained/unknown/waste fates distinct, no automatic avoided production/recycling credit. Mandatory actual production/support fulfilment independent of resource model. | `ebu-tech3367-2014`; `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | development; production; postproduction; holding | original completion and actual endpoint | editorial/production/version/acceptance and support ledger | work/episode/part/genre/profile; protectable scope and intended over-air route; actual live/recorded timeline and editorial seconds; technical/creative quality/language/accessibility/rights; base/version relationships; cohort admissions/all outcomes/real terminals; technical transfer/acceptance and required corrections/retention/support; W/carryover/D | Reconcile unique actual completed editorial originals against production/contract/QC/live cue records, not files/replays/viewers. Complete cohorts require all member terminals and actual mandatory fulfilment; open/censored/cutoff is partial/scenario only. Same-W throughput bridge keeps historic work and unfinished/support obligations; optional minutes use actual nonoverlapping final programme seconds, no production hours. | Item(s); s; actual calendar time | each real production/version/acceptance/support event and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_content` | development; production; postproduction; holding | original work, acquired sources and increments | source/rights/BOM and historic production records | B_w/B_v/script/footage/music identity, source seconds/rights/native unit; historic raw energy/asset dates/stock/life/transport/materials and full supplier coverage; actual beneficiary works/versions/reuse shares; actual fulfilled acquisition/support | Establish original complete historic production inventory before reuse; do not clip assets to current acceptance W or infer zero from old/free/licensed sources. Track full work versus physical resource/stage shares and suppliers separately. Original production is not multiplied per replay; complete downstream reuse pool and unassigned buckets explicit, no forecast future airings to erase original. | Item(s); source s; native source units | each original/source/version and historic-window reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_assets` | development; production; postproduction; holding; facilities | physical stock and calendar capital | asset/cohort and deployment/BOM/life records | asset/model/assembly/chemistry; actual count/net kg/physical cable m; stock/date changes/source-production or observation window intersections; calendar life; embedded provider/OB/camera parts; every resource/function share | Use stock slices and in-service calendar time including idle/off/sleep within the relevant real source or service window, not powered hours or historical total age. Evidence physical life, assembly scope and historical reuse, not financial depreciation. Full package and same embedded part are mutually exclusive; missing life/stock/history remains gap. | Item(s); kg; m; calendar time | each stock/deployment change and source/observation period | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_materials` | development; production; retirement | paper, sets, costumes, paint and waste | procurement/stock/reuse and measured waste records | specific material/grade/composition; opening/purchases/embedded supply/closing/retained/reused/external waste/product outputs; measured net kg/density if volume; all actual project/material shares and complete supply scope | Reconcile actual material stock/flows, not paper/set/costume mass per minute. For durable/reused sets establish distinct item/cohort manufacturing inventory and evidenced calendar/service allocation, not full new production every appearance or free reuse. Keep incurred preparation/offcuts/failed takes, embodied stock water distinct from evaporation; specific fates measured. | kg; actual native units | each receipt/use/reuse/disposal and period stock reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_energy` | development; production; postproduction; holding; facilities | actual electricity and full calendar pools | calibrated meters/submeters/mode and provider records | meter boundary/window/voltage/geography/mix; intervals/kWh or measured W×h; idle/standby/lighting/cooling/losses; grid/generator/provider coverage; all production/other/unresolved shares | Reconcile total/submeter disjoint intervals and all production/holding calendar pools, historical creation before reuse versus current operation. Nameplate/peak watts not average consumption. Assigned idle/reservation baseline enters numerator, not erased by zero shooting/traffic; generator fuel versus generated-electricity supply mutually exclusive. | kWh; W; h | continuous/interval capture and complete period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_suppliers` | production; postproduction; holding | native supplier services and reserved baseline | contracts/native usage/reservation and supplier lifecycle records | location area/h; meals/recipe/waste; room nights/occupancy; VFX frames/task/quality; mixed minutes; specified vCPU capacity/h; storage GB/actual month/replicas; data interface/up/down/retry; link endpoint/bandwidth/h; fulfilled scope/idle/fixed-variable and lifecycle coverage | Collect native actual contracted quantity and fulfilled functions. Reserve capacity/time survives zero use; choose complete compatible package OR evidenced mutually exclusive fixed-baseline/variable components, not zero GB as all network resources. Match native supplier functional unit and full energy/capital/EOL/utility coverage before replacing own cards once; no assumed equivalence or expense conversion. | native meal; room-night; frame; min; m2 h; vCPU h; GB month; GB; h | each job/contract/reservation/use and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_transport` | production; facilities | actual crew, production and asset logistics | itinerary/occupancy/cargo and lifecycle-stage records | passenger/vehicle mode/class/route/km/occupancy/purpose; capital initial dispatch/cohort, operating travel/repair dates, actual recovery/EOL mode; included vehicle/fuel/packaging/provider scope | Map actual routes and native passenger-km versus vehicle-km, not automatic one trip per original/minute. Capital initial delivery/deployment follows associated stock/cohort/window/life, annual actual operational crew/location/repair events enter directly without second amortisation; recovery follows selected asset EOL mode. Whole travel/vehicle supplier lifecycle excludes embedded own fuel/capital once. | passenger-km; vehicle-km; kg km if specified | each actual trip and stage/cohort reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_utilities` | facilities; production | fuels, heat and combustion | supplier heat, fuel stock and emissions records | carrier/site/interface; opening/purchase/closing fuel; own vehicle/generator/boiler use; original volume/temperature/pressure/composition/density; heat MJ; carbon/oxidation/retention; measured pollutants/media and all shares Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings.  Record carbon origin per fuel lot, capture by source, net stack CO2 and the evidenced fossil share of net emissions for the same interval. | Retain actual fuels/heat and disjoint routes, no fixed diesel/production-minute or generator efficiency. Convert actual volume to mass once with evidenced finite positive density. Direct emissions measured or evidenced species-specific carbon/oxidation balance, not all purchases as combustion; additional pollutants require separate actual cards and medium. | kg; m3; MJ | each stock/use and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_water` | facilities; production | non-cooling water and external waste transfer | whole/submeter, solution/composition and stock records | non-overlapping subsystem inlet/outlet/stock; original m3/solution kg, actual temperature/density/water fraction; mains/material-contained/reused inputs; complete external wastewater solution kg, actual vapour/material transfers/direct release/pollutants/medium | Convert m3 once using evidenced finite positive density to solution kg, then evidenced water fraction[0,1] to component kg. Sanitary wastewater remains full solution kg as waste output/transfer to external treatment. Material-bound water remains separate stock/transfer, not vapour unless actual evaporation. Reconcile whole/subsystem cooling/provider coverage, all actual releases regardless permission; unknown quantity/medium remains gap not zero/freshwater. | kg; m3 | each actual transfer and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_cooling` | facilities | cooling water and R134a whole stock | meters/chemical charging/recovery and equipment records | water original m3/solution kg/actual temperature-density/water fraction; external makeup, stock, vapour/drift/contained/direct/external treatment; R134a equipment+store opening/closing, bulk/contained incoming, contained export, separate usable/waste recovery, internal transfers and air loss; supplier/precharge coverage | All water-balance terms component kg, volume converted once by actual finite positive density and evidenced fraction[0,1]; waste treatment transfer uses full solution kg. Vapour/liquid drift/direct recipient medium/pollutants distinct, actual permission irrelevant to inventory. Whole refrigerant stock includes contained equipment and stores; factory precharge covered by equipment LCI is stock only, not second bulk purchase; contained export and separately recovered product/waste mutually exclusive, internal recovery cancels. Unknown leakage/fates do not pass by setting zero. | kg; m3 | each charge/stock/recovery/release and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_retirement` | retirement; facilities | physical fate and native mass bridge | dated stock/BOM and weighed treatment/reuse records | matching asset/cohort/stage/count/physical m/net kg; actual kg/item or kg/m with measured tare/assembly scope; calendar T/L; fate fractions/reused/retained/unknown; treatment technology/location; model versus actual-period mode and transport coverage | Count×measured kg/item, physical cable m×measured kg/m, native steel/concrete/battery kg directly OR net outgoing weighing, mutually exclusive. No invented per-device mass. Model EOL uses matched stock mass×observed calendar T/L and specific external-treatment fraction OR actual dated disposal events with coherent manufacture/use allocation; same asset/stage never both. Removed components and complete assemblies exclusive, reusables and unknown not assumed waste/credit. | kg; Item(s); m; calendar time | each actual stock/fate event and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected original/versions and own/provider production/facility/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | tv_original; optional minutes | Choose one homogeneous profile/temporal mode and matched resource numerator N. D counts eligible unique completed originals/versions with actual member terminal and mandatory duties fulfilled; full cohort C retains all admitted failure/cancel/retry workload and its complete life. Same-W ratio uses N_W/D_completed,W only as partial throughput with historic/carryover/support bridge. Optional D_min=sum unique non-overlapping final editorial seconds/60 with original metadata, not crew/shooting/source/viewing time. q_original=1Item(s) fixed; each raw resource is attributed once then divided by selected D exactly once. No complete intensity at zero D; retain inventory/pools as no-output/partial, not zero impact. | cp_function | fixed output and profile-specific denominator | `unsd-cpc3-2025`; `ebu-tech3367-2014` |
| `calc_content` | acquired_script; archive_sequence; music_recording; original histories | Build B_w and each B_v from true historical production windows and physical capital/energy/material/transport/EOL before content allocation. Native acquired quantity q_source×compatible full source lifecycle or disjoint own stages enters once; source duration is not output duration. For selected whole original/version, N_content=sum B_k×evidenced actual work/beneficiary share a_k plus actual increments, full shares+other/residual=1; original dataset not divided by predicted future broadcasts. Resource/asset share and content reuse share are different objects, each once. Increment-only versus whole-version scope explicit. Apply /D only after all assigned base/increments and matched holding/support once. | cp_content; cp_assets; cp_function | assigned source/original contributions per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_assets` | all cp_assets rows | For each stock slice j in the relevant real source-production window or selected full-cohort/W period, Q_equiv=sum native stock n_j×T_j/L_j×resource share_j. T_j is in-service calendar intersection with that window, including idle/off; L_j same time unit, not historical age or powered hours. Changed stock sliced. Historical B_w/B_v asset inventory built before separate content share; current holding assets use their own matched window, not full source plus current duplicate. Native item, kg and physical cable m remain distinct. Calendar life, n/T and actual source coverage evidenced; q=Q_equiv/D after any distinct work share once. | cp_assets; cp_content; cp_function | native capital equivalent per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_materials` | specific paper/set/costume/paint inputs and waste | Reconcile opening+external input=closing+retained/external reusable product+specific external waste+actual emissions/other transfers in native mass/composition, internal reuse cancels. Single-use materials use actual consumed/incurred production share, not all purchases or only successful takes. Durable set/costume manufacturing capital uses evidenced stock/service life and full beneficiary coverage once, not a free reused set or new whole set per appearance; actual operational cleaning/repair/alteration separate. Each material/waste actual kg×one production/reuse share/D; complete supplier fabrication/waste stages replace covered own inputs once. Unknown fate/composition remains gap. | cp_materials; cp_content; cp_function | specific input/waste kg per reference flow | `ebu-tech3367-2014` |
| `calc_energy` | actual AC rows and all calendar pools | E_window=sum disjoint measured kWh or sum measured mean W×actual h/1000, including assigned lighting/IT/cooling/idle/power losses. Separate historical source energy before B allocation, complete cohort resources, or same-W throughput current energy with bridge; no current-only meter divided by multi-period D. For each complete calendar pool p, a_p=selected evidenced weight/sum all beneficiary+other+unfinished/residual weights; sum a=1, include assigned fixed baseline before D. q=sum(E_p×a_p)/D, no double source/content or facility/PUE/generator/provider factor, no nameplate or EBU savings as measured power. | cp_energy; cp_content; cp_function | kWh per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_suppliers` | native contracted service rows | Use actual compatible native q: specified m2×reserved h; actual meal count; actual room nights; accepted/failed VFX frame work and mix minutes; specified vCPU capacity×reserved h; GB×actual provider month fraction; actual protocol-layer GB; link reserved h/quality. q_attributed=q×one matched share/D, with actual fixed reservation retained at zero variable usage. Full link/package OR evidenced disjoint fixed-capacity and variable-traffic resource components, not both whole lifecycles. Do not convert unlike native functions by unit label alone. Full supplier lifecycle replaces only included own capital/energy/utilities/transport/EOL once, actual fulfilment/quality independently evidenced. | cp_suppliers; cp_function | native supplier quantity per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_transport` | crew and stage-matched asset logistics | Actual native passenger-km=sum persons×route km with class/purpose share, vehicle-km=sum real route km×vehicle/purpose share, never multiply a full vehicle service by passengers again. Initial capital deployment Q_initial×associated stock/cohort T/L×one resource share, and matched model recovery on that asset EOL basis OR actual dated recovery events in actual-fate mode. Actual production/crew/location/repair trips in relevant window enter directly, not amortised again. Complete transport lifecycle versus own vehicle/fuel excludes overlap; historical source trips enter B before content reuse. Sum assigned disjoint stages/D once. | cp_transport; cp_assets; cp_retirement; cp_function | native travel/logistics per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_utilities` | heat; natural gas; diesel; combustion_co2 | Consumed fuel=opening+actual external receipts-closing-other evidenced transfers - pre-combustion leakage and discard, matched to generator/vehicle/boiler actual scope; q_fuel=(attributed feed kg + attributed pre-combustion loss kg)/D, q_heat=actual MJ×share/D. Original fuel volume→kg once using evidenced actual density>0. For combustion_co2 use net fossil CO2 measured directly, or multiply mixed net stack CO2 by its evidenced net fossil share in [0,1]. Never use a fuel blend ratio as a proxy. Alternatively multiply the kg of fossil carbon actually oxidized to CO2 in burner feed by 44/12, excluding retained carbon and other carbon species, then subtract corresponding captured CO2 once. Do not deduct capture from net readings. Report biogenic CO2 separately. Assign each net release once and divide the attributed sum by D once. 44/12 is chemical mass stoichiometry not EBU/ITU factor. Other actual gases/particles need separate emission/medium cards; unknown not zero. Exclude fuel/heat embedded in complete providers, no generic generator efficiency. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | specific kg/MJ exchange per reference flow | `ebu-tech3367-2014` |
| `calc_water` | sanitary_water; sanitary_wastewater; noncooling_vapour | For each disjoint non-cooling subsystem use component-water kg throughout: actual m3×evidenced temperature/composition density kg/m3 once→solution kg, ×evidenced water fraction[0,1]→water kg. Opening+all external component-water inputs=closing+water in externally treated wastewater+actual vapour+material-contained/exported/other evidenced outlets; internal reuse cancels. Material-bound stock/transfer is not vapour except actual evidenced evaporation. External-treatment waste output retains complete solution kg, not water only and not all inlet water assumed drain. Whole/submeter/cooling/provider overlap excluded. Actual direct releases/pollutants require specific compartment/card regardless permission, unknown amount/medium remains gap. Each actual exchange×one share/D. | cp_water; cp_function | specific water/solution kg per reference flow | `ebu-tech3367-2014` |
| `calc_cooling` | cooling water and R134a rows | Cooling water-component kg: opening+external makeup/other actual inputs=closing+water in treatment blowdown+vapour+liquid drift+direct specified-medium releases+other actual exports; internal reuse cancels. Original m3 converts once by evidenced finite positive actual density to solution kg, then evidenced fraction[0,1] to component-water kg; waste transfer full solution kg, pollutants separately. Whole R134a equipment+store stock: opening+external bulk+contained incoming=closing+contained export+separately recovered usable product+waste+actual air loss+other evidenced outlets. Equipment-LCI factory precharge enters contained stock only, not bulk purchase again; gas still in exported equipment cannot also be separate recovered product/waste. Internal recovery cancels; include unauthorized/accidental releases. Missing amount/medium/unclosed negative loss is unresolved not default zero. Each distinct actual exchange×one share/D. | cp_cooling; cp_function | specific kg water/chemical exchange per reference flow | `ebu-tech3367-2014`; `epa-refrigerant-2020` |
| `calc_retirement` | all retired_asset rows | Native stockmass: actual count×measured configuration-specific kg/item; physical cable m×measured kg/m; native steel/concrete/battery kg directly, OR measured net outgoing weighing, never sum these alternative bridges. Include actual assembly/tare/chemistry. Model lifecycle EOL Q_waste=sum stockmass_j×observed in-service calendar T_j/L_j×specific external-treatment fate fraction×resource share OR actual dated net disposal event kg×coherent assigned share in actual-period mode with matching manufacturing/use history. Same asset/stage model and actual disposal never add, failed/reused/retained/unknown fates reconcile, whole assembly versus removed parts exclusive. Recovery transport follows same mode. Historical source EOL enters B before content share; q=assigned kg/D once. | cp_retirement; cp_assets; cp_function | specific waste kg per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_function` | original editorial scope and actual completion | Keep whole UN protectable television-original scope and live/recorded/genre routes, not one format or registered commercial master only. Separate whole original, incremental version, source second, technical copy, channel day, broadcast/viewing and grant. Match profile/extent/quality/gate/rights/required duties; programme-minute uses real unique non-overlapping editorial duration with all whole-work metadata, never production hours. No unconditional aggregation across genres/length/quality/temporal conventions or full versus increment-only result. | `unsd-cpc3-2025`; `ebu-tech3367-2014` |
| `quality_temporal` | cohorts, historic work and mandatory support | Complete original/version cohort includes all admitted outcomes, each true member terminal and actual required delivery/correction/retention/support fulfilled. Open/censored/cutoff/forecast is partial/scenario, not completed by disclosure. Full supplier LCI substitutes resource evidence for fulfilled duties only; equipment life/model EOL is a different inventory convention. Same-W production mean remains partial with work-in-progress/historic/support bridge. B_w/B_v starts in true historical source-production window before content reuse, never current acceptance window only. Optional autonomous broadcasts/viewing distinct. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `quality_accounts` | complete pools and native lifecycle balances | Reconcile all waiting/rehearsal/failed/retake/held set/master/storage/idle/reserved calendar pools to all cohorts/other/unfinished/residual shares, baseline in unit numerator once. Native supply/actual fulfilment and complete versus own components verified; no full OB+embedded devices/fuel duplicate. Measured stock/calendar life/native mass/EOL modes and actual travel, materials, water-component versus solution, whole refrigerant precharge/export/recovery balances traceable. All actual releases regardless permission; unknown amount/medium/fate not zero/default. | `ebu-tech3367-2014`; `itu-l1410-2024`; `epa-refrigerant-2020` |
| `quality_identity` | identity and evidence limits | State100 official direct type/name/property/group/unit and local integrity receipts support compatible UUID use only, not new online authentication or scientific approval. Count/energy does not establish television-original identity. EBU production activity guidance/old examples, ICT lifecycle standard and chemical stock guidance provide scoped context, not actual completion/usage proof or generic minute/GB/travel/lighting/life factors. Actual records needed; measured/modelled/absent/missing distinct, unsupported relationship remains review/fail. | Official direct responses, actual production/contract/QC/fulfilment and resource evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | reference original and optional intensity | Require fixed1Item(s), one homogeneous actual original or explicit increment profile, protectable original scope produced for over-air use, whole metadata and all qualifiers/actual editorial gate. No registration/fixed-file prerequisite; real live timeline allowed. Original/source/copy/grant/channel/broadcast/viewing functions not conflated; actual completion and mandatory delivery/support not HTTP/file/transmitter/audience assumptions. Optional programme-minute uses actual unique nonoverlapping final editorial seconds/60 with same matched full numerator, not shooting/work/source/viewing time or another /D. | `unsd-cpc3-2025`; `ebu-tech3367-2014` |
| `validate_history` | cohort, source and calendar integrity | Match complete all-member production/required-support life numerator with own D or labelled same-W throughput with W-completed denominator and historic/unfinished/later-support bridge. Unknown/open/forecast cannot be complete by cutoff/disclosure; supplier LCI is resources not actual fulfilment proof, equipment lifetime/EOL distinct. Historic B_w/B_v uses real source windows/energy/assets before content reuse, not current-period clipping or original recreated per replay. Full pre/interproduction/held/idle/reserved pools assigned once to all beneficiaries/residuals before D; no invented future outputs. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `validate_finite` | every raw value, share and divisor | All raw physical quantities finite nonnegative, all resource/content/fate/water/carbon/oxidation fractions finite[0,1] and full allocation weights/fate totals reconcile. Every D/D_min, complete/observed/source window duration, actual calendar month/year/term duration if used, useful life L, density and measured kg/item or kg/m bridge, all allocation total and other denominator finite strictly positive. Missing, nonfinite, zero/negative divisor or unsupported unit/time/mass/function bridge fails or remains explicit review, never default pass. Zero-output resources remain disclosed inventory, no zero intensity. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `validate_physical` | native suppliers, assets and all releases | Verify actual native supplier scope/full lifecycle substitution once and independently fulfilled function; capital observed/source calendar intersections, measured native mass bridges and alternative same-asset/stage model-EOL versus actual disposal, initial deployment versus direct actual repair/recovery. Balance material and solution versus component water, vapour versus liquid drift/material transfers, full external waste treatment versus direct specific-medium releases. Include actual unauthorized/accidental releases regardless compliance, unknown quantities/media unresolved. Whole R134a store+equipment precharge already in equipmentLCI only stock not second bulk purchase; contained export and separately extracted product/waste mutually exclusive, internal recovery cancels. Negative/unclosed balances do not pass; no unsupported default factors or scientific approval. | `ebu-tech3367-2014`; `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fuel_draw | natural_gas; production_diesel | PCR-defined check. For natural gas and diesel separately, reconcile stock movements, supply, burner feed and pre-combustion losses on a common mass basis. Reject cross-fuel offsets and leave unexplained differences unresolved. |  |
| verify_fossil_origin | combustion_co2 | PCR check under calc_utilities. Reject unpartitioned mixed CO2 as fossil. Missing origin evidence leaves the fossil amount unresolved. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional television-original production, one declared homogeneous work/version profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched protectable original work/profile/whole-increment scope, editorial/technical/accessibility quality, actual gate/support and temporal/resource boundary; optional matched programme-minute intensity |
| excluded_use | Audience broadcast/viewing/channel/rental/online-content substitution, mixed original and increment-only comparison, generic production-hour/GB/minute factors or assumed complete future support |
| required_metadata | All reference qualifiers, actual original/genre/episode/part/base/version and final duration, production/live/QC/gate/support records, cohort/W/D, historic source/reuse/pools, supplier-native stage coverage and physical stock/life/mass/fate |
| required_quality_disclosure | Measured/modelled/partial actual production/support, unfinished/failed/retry/retake/idle and baseline allocation, historic work and provider/physical/UUID gaps; inventory equipment life/EOL distinct from actual fulfilment |
| update_trigger | Work/genre/version/rights/editorial or technical quality/gate/duration/support, production route/source/provider/native unit, observation/cohort/allocation, physical life/material/fate or chemical/water balance change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444,8461–8463. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole protectable television original category and neighbouring radio/channel/broadcast/distribution definitions, not file/registration rules or quantitative parameters |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production–Overview,November2014,Scope/glossary and§§1–3.1,PDF5–8. https://tech.ebu.ch/docs/tech/tech3367.pdf | Production-only stages/resources, travel/accommodation/catering/lighting/technology and energy/transport/water/waste monitoring context. Explicitly not distribution; dated GHG totals, savings, vehicle/light/life case parameters and target/offset claims not adopted. All profile/cohort/history/pool/native allocation formulas authored |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT goods/software/network/service lifecycle, scenario/calendar and shared-resource allocation context only; not complete production physical factors or proof of actual original/support completion |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition principles only; actual contained-precharge/export/recovery and water-component formulas authored, no default leakage/GWP factor |
