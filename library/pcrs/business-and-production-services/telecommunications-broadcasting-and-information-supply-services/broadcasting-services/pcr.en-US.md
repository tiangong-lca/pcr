---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadcasting-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Broadcasting services

## 1. Scope and Applicability

This PCR covers selection, scheduling and actual broadcasting of television and radio programmes, including actual combined programme production and broadcasting. It covers analogue and digital cable, satellite and wireless-terrestrial delivery contexts with the actual technical signal handoff, coverage, reception mode and quality declared. It is not limited to online content or standalone originals and does not require a subscription commercial model.

The supplied function is qualified signal service, not a claim of actual human reception/listening/viewing. Choose one homogeneous signal-hour or programme-broadcast-event profile, retaining programme/content/rights, technical quality and combined-production scope. Originals, daily lineups supplied for distribution by others, home subscriber packages, technical streaming hosting and streamed content are distinct supplied functions; actual upstream stages remain in the broadcasting lifecycle.

All accounting formulas are authored foreground methods. UN supports category meaning; EBU supports conditional production activities only; ITU-T L.1410 supports scoped ICT lifecycle/allocation context; the DTT handbook supports conditional digital-terrestrial signal-chain and statistical coverage context. None supplies universal programme/channel energy, RF/quality thresholds, device mass/life, satellite launch factors or proof of actual fulfilled delivery.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadcasting-services |
| classification_refs | CPC3.0 84631; unsd-cpc3-2025 |
| covered_products | Radio/TV selection, scheduling and broadcasting and actual combined programme-production/broadcasting services across evidenced analogue/digital terrestrial/cable/satellite routes |
| excluded_products | Standalone originals84611/12, lineups for distribution by others84621/22, home packages84632–34, technical streaming83152 and streamed content84322/32 as separate final supplied functions; upstream resource lifecycle not excluded |
| representative_product | One declared qualified channel-service hour or completed specified programme-broadcast event; profiles separate |
| production_route | Actual source/combined production → programme selection/scheduling → playout/encoding/contribution → terrestrial/cable/satellite signal chain → declared technical handoff/coverage/QC → required support and matched fates |
| market_state | Actual channel/programme/version/rights/combined scope, analogue/digital route, reception/handoff, coverage statistics/quality, calendar/duration and fulfilment contract |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One selected signal-function profile with actual selection/scheduling/broadcasting duties |
| How much | 1 Item(s) representing one qualified channel-service hour OR one completed programme-broadcast event, explicitly separate conventions |
| How well | Programme/channel/content/rights and combined-production scope; actual signal interface/footprint/reception mode and declared measured/modelled quality/availability/statistical thresholds with uncertainty |
| How long or cycle | Actual unique qualified seconds for an hour profile, actual full programme duration and all-member actual support closure for complete event cohorts; partial period throughput separately labelled |
| reference_flow_link | broadcast_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Broadcasting service, declared signal-function profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | signal-hour/event profile and D; programme/channel/version/rights and actual selection/scheduling; combined production/source lifecycle; analogue/digital actual route and signal endpoint/coverage/reception mode; quality thresholds/time-spatial statistics/measured-modelled limits; actual qualified intervals/outages/support/closure and P/W/C/carryover; historic content/full calendar pools; supplier native stage coverage including satellite space/launch/ground gaps; assets/life/mass/fate; water/chemical balances; optional downstream audience boundary; all unresolved UUID/evidence gaps |

Item(s) is a verified scale only; no compatible broadcasting product UUID is confirmed. Signal hours/events/originals/subscribers/viewers are not interchangeable identities.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `profile_signal_hour` | broadcast_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One channel signal-service hour with an actual selected/scheduled programme function and specified technical endpoint or coverage/reception-mode/quality stratum. D_h is the unique union of qualified actual seconds/3600, with real outages and fractional hours. One channel relayed by multiple transmitters is not multiple output hours. Declare programme/rights/combined-production scope, RF or cable/satellite handoff, reception installation, quality metrics/thresholds, time/spatial statistics and measured versus predicted evidence. A scheduled hour or powered transmitter is not proof of supplied qualified signal. |
| `profile_programme_event` | broadcast_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One actual completed specified programme-broadcast event with its actual duration, selected content/version/rights, technical coverage/handoff/quality and mandatory make-good/correction/support duties fulfilled. D_event counts eligible events in a complete admitted cohort, retaining all failed/cancelled/restarted events in its resource numerator; different programme durations/genres/quality are stratified or transparently reported, never unconditionally equivalent. An original work or repeated content is not a fresh original per broadcast. |
| `event_temporal_modes` | signal periods and event cohorts | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | For signal hours use all assigned resources in actual service period P plus matched historical content/capital contributions and required support, explicitly disclose carryover and unfinished obligations. For complete event cohort C include all admitted members with true actual terminal outcomes and actual required support closure, and resources across each full life with its own D. Open/censored/cutoff/forecast support is partial/scenario, not complete by disclosure. A labelled same-W throughput mean N_W/D_completed,W needs opening/closing work-in-progress, historical content and later-support bridge; it is not a lifetime event result or W-only numerator divided by multi-period D. |
| `measurement_identity` | technical signal and neighbouring functions | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Do not convert covered population/area, subscribers, channel count, radiated watts, source minutes, channel lineups, originals or audience reception/viewing into one another without actual function-specific evidence. Signal-hour and event profiles are separate Item(s) conventions, not unconditional equivalents. Customer reception/viewing is an optional declared downstream extension with its own actual function/resources/D; technical monitoring receivers are included where needed to supply the broadcasting function. DTT coverage is statistical and route-specific; no universal C/N, field strength or location percentage. |
| `measurement_units` | physical and native supplier quantities | Physical quantities | h; MHz h; m; kg; GB; kWh | 1GB=10^9bytes; GiB=2^30bytes;1byte=8bits;1h=3600s. Preserve interface/layer/direction/replicas/retries. Native channel h and MHz h retain real reserved channel/bandwidth, calendar, orbit/beam/coverage/quality; not viewers or energy factors. Actual cable m×measured kg/m and device items×measured configuration kg/item bridge physical mass once. AC actual voltage/geography/mix and energy MJ1/kWh3.6 verified; all density/life/contract months and unit bridges require evidence. No universal kWh/hour/channel/GB or fixed asset mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual radio/TV broadcasting function, acquired source/lineup versus own combined-production coverage, selected signal profile/route/handoff/quality and actual support duties |
| starting_condition_role | Foreground selection/scheduling/actual signal supply with compatible original and physical lifecycle contributions |
| product_classification_scope | CPC3.0 84631 |
| recursive_input_rule | Same-category outsourced broadcast segment enters once with its exact channel/time/quality/native stage coverage, not another full final broadcast output; own stages exclude embedded supplier stages once |
| upstream_dataset_requirement | Actual original/lineup creation, playout/software/storage/network, route-specific signal chain/ground/space where actual, energy/sites/maintenance/transport and matched EOL; missing stages explicit |
| disclosure | All reference qualifiers, actual function/combined/route/quality/coverage and measured-modelled evidence, complete versus partial temporal mode, historical source/reuse/full pools, provider/physical and identity gaps, audience extension separately |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_function` | whole broadcasting service category | Include television/radio selection, scheduling and actual broadcasting, and actual combined programme production/broadcasting across analogue/digital cable, satellite and wireless-terrestrial contexts. Originals84611/12 and daily lineups for distribution by others84621/22 are upstream or separately supplied functions; technical streaming hosting83152, streamed audio/video content84322/32 and home subscriber packages84632–34 are distinct functions. Subscription is not a prerequisite for this subclass. Map actual contracts and segment combined packages without losing required stages or two full outputs for one function. | `unsd-cpc3-2025` |
| `boundary_chain` | selection to actual technical signal supply | Include actual programme acquisition/creation and selection/scheduling, rights/metadata, playout/control/encoding/multiplexing/contribution, actual transmitter/cable/satellite signal chain, technical monitoring, power/cooling/site/network and maintenance, required retention/correction/make-good/support and matched physical fates. DTT source coding/multiplex/transport/physical RF/reception planning is conditional route context, not a mandatory universal architecture or full conformity proof. Other actual routes use their evidenced contract/configuration/measurements. Household receivers/viewing outside basic signal handoff unless actually included required supply; technical receivers remain included. | `itu-dtt-handbook-2021`; `itu-l1410-2024` |
| `boundary_history` | source originals, lineups and combined creation | First establish full historical original/increment B_w/B_v at actual creation dates and windows, including original energy, stock/calendar capital, transport/materials and matched EOL. Then finite evidenced content reuse shares across all actual beneficiaries, other functions and unresolved residual sum to1. Own physical asset share differs from content reuse share, each once. Compatible acquired full originals/lineups replace only included creation/selection stages; old/free/licensed sources not zero. Repeated broadcasts do not recreate full original; no invented future airings or infinite life. Current playout/transmission resources are retained separately. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_pools` | all calendar pools before normalization | Retain waiting, failed/retry feeds, scheduled but interrupted output, content holding/storage, pre/inter-event readiness, transmitter/headend/uplink/cooling/site reserved/idle/standby baseline. Partition every mutually exclusive full calendar pool across all cohorts/functions/unfinished/residual with complete measured physical/reservation/capacity/time weights summing1. Assigned baseline enters selected N before D once, even zero variable traffic/on-air output. Unexplained material pools prevent complete claims, no hypothetical future output to erase burdens. | `itu-l1410-2024` |
| `boundary_supply` | provider stage coverage and actual resources | Full suppliers replace included own physical stages only once with actual native scope and independently fulfilled function. Satellite coverage requires assigned spacecraft manufacture/launch/in-orbit operation/end fate plus ground uplink/downlink/antenna/energy/capital/EOL, or mapped disjoint own stages. Missing launch/space/ground data remains explicit gap, not full LCI inferred from MHz h. Terrestrial/cable packages similarly map actual transmitter/antenna/tower/headend/cable/optical/amplifier/ground/power/EOL. Own route assets required only when actually operated or excluded from supplier scope. Conditional cards are not an exhaustive universal bill; add every actual omitted atomic exchange and receiving compartment, including accidental/unauthorized releases regardless compliance. Unknown amount/medium is gap, not zero/freshwater. | `itu-l1410-2024` |
| `boundary_support` | real support closure and downstream use | Actual required corrections/make-good/retention/support belong to the selected broadcasting function; optional later autonomous viewing or unrelated reuse is separate. Complete suppliers are resource evidence for fulfilled duties only, not proof of actual signal delivery or future support closure. Reasoned asset lifetime/model EOL is a separate inventory convention. No automatic avoided travel/media/recycling credits. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `development` | Conditional programme research and original development | conditional | Actual own or combined programme-production stage not already in compatible original/lineup/provider input | Foreground or compatible whole provider lifecycle | per reference flow |
| `production` | Conditional studio, location and live programme production | conditional | Actual own or combined programme-production stage not already in compatible original/lineup/provider input | Foreground or compatible whole provider lifecycle | per reference flow |
| `postproduction` | Conditional original editing, sound and visual postproduction | conditional | Actual own or combined programme-production stage not already in compatible original/lineup/provider input | Foreground or compatible whole provider lifecycle | per reference flow |
| `playout` | Programme selection, scheduling, playout and contribution | required | Actual radio/TV selection/scheduling and signal playout/contribution duties | Foreground or compatible whole provider lifecycle | per reference flow |
| `transmission` | Actual radio/TV signal carriage and technical coverage | required | Actual terrestrial/cable/satellite routes or compatible complete suppliers; disjoint signal chain stages | Foreground or compatible whole provider lifecycle | per reference flow |
| `facilities` | Production premises, utilities, cooling and maintenance | conditional | Actual attributable facilities and own utilities outside complete studio/location/provider supply | Foreground or compatible whole provider lifecycle | per reference flow |
| `retirement` | Matched broadcasting assets and material fates | required | Actual lifecycle stages and specific treatment/reuse destinations | Foreground or compatible whole provider lifecycle | per reference flow |

### Process: Conditional programme research and original development (`development`)

#### Inputs

##### Product flows

###### Television programme development electricity (`development_electricity`)

Actual AC end-use only in this process stage: Conditional programme research and original development. Match the actual source-production or selected broadcast service calendar window, including attributed idle/standby/lighting/cooling/power losses once. Reconcile disjoint stage meters with the whole-site total; full supplier and cooling/overhead coverage not repeated; calc_energy.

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

###### Uncoated paper for broadcast production documents (`script_paper`)

Actual script/call-sheet/research paper mass, not universal paper per minute. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Uncoated paper for broadcast production documents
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

### Process: Conditional studio, location and live programme production (`production`)

#### Inputs

##### Product flows

###### Television studio and location production electricity (`production_electricity`)

Actual AC end-use only in this process stage: Conditional studio, location and live programme production. Match the actual source-production or selected broadcast service calendar window, including attributed idle/standby/lighting/cooling/power losses once. Reconcile disjoint stage meters with the whole-site total; full supplier and cooling/overhead coverage not repeated; calc_energy.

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

###### Broadcast production camera body (`production_camera`)

Actual distinct camera bodies for multicamera/studio/location/live production; contained phone/assembly components not counted again. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast production camera body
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

###### Broadcast production video switcher (`video_switcher`)

Actual live/studio mixing equipment and attributable idle reservation. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast production video switcher
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast production LED luminaire (`led_light`)

Actual LED route only, not replacement of other lighting by assumed savings. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast production LED luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast production HMI luminaire (`hmi_light`)

Conditional actual separate HMI lighting; no generic factor from EBU examples. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast production HMI luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast production microphone (`microphone`)

Actual sound capture microphone, independent of complete embedded assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast production microphone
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

###### Lithium-ion broadcast production battery (`production_battery`)

Actual specified chemistry net stock outside included camera/vehicle supply. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Lithium-ion broadcast production battery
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

###### Broadcast production catering meal service (`catering_meal`)

Actual specified meal recipe/service and native served/ordered meal scope, including actual unused/food-waste coverage; no universal catering per programme minute; calc_suppliers.

- Selected flow: Broadcast production catering meal service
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

###### Radio programme production audio console (`audio_production_console`)

Actual independent studio/location/live audio production console; not duplicate the playout console when one physical asset serves both roles. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Radio programme production audio console
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Conditional original editing, sound and visual postproduction (`postproduction`)

#### Inputs

##### Product flows

###### Television postproduction electricity (`post_electricity`)

Actual AC end-use only in this process stage: Conditional original editing, sound and visual postproduction. Match the actual source-production or selected broadcast service calendar window, including attributed idle/standby/lighting/cooling/power losses once. Reconcile disjoint stage meters with the whole-site total; full supplier and cooling/overhead coverage not repeated; calc_energy.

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

##### Waste flows

##### Elementary flows

### Process: Programme selection, scheduling, playout and contribution (`playout`)

#### Inputs

##### Product flows

###### Broadcast programme repository and delivery electricity (`holding_electricity`)

Actual AC end-use only in this process stage: Programme selection, scheduling, playout and contribution. Match the actual source-production or selected broadcast service calendar window, including attributed idle/standby/lighting/cooling/power losses once. Reconcile disjoint stage meters with the whole-site total; full supplier and cooling/overhead coverage not repeated; calc_energy.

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

###### Broadcast programme repository server (`repository_server`)

Actual masters/metadata/rights/corrections repository, not a server per copy or idle ignored. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast programme repository server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast programme solid-state storage drive (`storage_drive`)

Actual separate drive only outside full server/storage provider assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast programme solid-state storage drive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast programme LTO magnetic tape cartridge (`archive_tape`)

Actual physical master/backup cartridge and reuse/life, no required fixed file format or tape route for all originals. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast programme LTO magnetic tape cartridge
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast programme delivery router (`repository_router`)

Actual separate physical router equipment with its measured count and specified configuration, outside complete network/connection service coverage; logical route counts or bytes are not equipment counts. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast programme delivery router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Copper Ethernet cable for broadcast programme production (`repository_cable`)

Actual physical installed cable metres, not virtual link or delivered byte count. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Copper Ethernet cable for broadcast programme production
- Flow property / unit: Physical cable length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast programme hosted storage service (`hosted_storage`)

Actual reserved/used logical capacity and real contract month/calendar, replicas/durability and covered lifecycle, including idle baseline; no physical drive duplication; calc_suppliers.

- Selected flow: Broadcast programme hosted storage service
- Flow property / unit: Storage capacity-time / GB month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

###### Broadcast programme technical transfer data service (`delivery_transit`)

Actual native up/down/protocol-layer supplier data and all failed/retry/validation copies, not unique successful original count; complete reserved baseline separately retained; calc_suppliers.

- Selected flow: Broadcast programme technical transfer data service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `ebu-tech3367-2014`

###### Broadcast contribution link reservation service (`delivery_reservation`)

Actual contribution endpoints/bandwidth/latency/quality and reserved h; preserve zero-use baseline, full link versus fixed-variable split mutually exclusive, not household viewing; calc_suppliers.

- Selected flow: Broadcast contribution link reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Broadcast programme selection and scheduling workstation (`schedule_workstation`)

Actual selection/schedule/traffic-control computer and software lifecycle, shared roles not separate machines. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast programme selection and scheduling workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Radio programme playout sound console (`radio_console`)

Actual separate radio/audio playout console and technical control, not a viewer listening device. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Radio programme playout sound console
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Broadcast programme audio-video encoder (`programme_encoder`)

Actual dedicated programme encoder configuration, when separate from full playout/transport supplier and server assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast programme audio-video encoder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Radio programme original supplied for broadcasting (`radio_programme`)

Actual source work/version/rights and full creation lifecycle assigned to its real use pool; not a new original output per airing and not free because old; calc_content.

- Selected flow: Radio programme original supplied for broadcasting
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-tech3367-2014`

###### Television programme original supplied for broadcasting (`tv_programme`)

Actual source television work/version/rights and full original production coverage versus disjoint own combined-production stages; calc_content.

- Selected flow: Television programme original supplied for broadcasting
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-tech3367-2014`

###### Daily channel programme lineup supplied for broadcasting (`channel_lineup`)

Actual specified radio/TV daily line-up input including its selection/assembly/content scope; do not repeat included own scheduling or original work; calc_content.

- Selected flow: Daily channel programme lineup supplied for broadcasting
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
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

### Process: Actual radio/TV signal carriage and technical coverage (`transmission`)

#### Inputs

##### Product flows

###### Radio and television signal transmission electricity (`transmission_electricity`)

Actual AC end-use only in this process stage: Actual radio/TV signal carriage and technical coverage. Match the actual source-production or selected broadcast service calendar window, including attributed idle/standby/lighting/cooling/power losses once. Reconcile disjoint stage meters with the whole-site total; full supplier and cooling/overhead coverage not repeated; calc_energy. Include actual RF chain/ground station/headend/amplifier electricity; radiated RF output watts are not electrical input.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transmission_electricity)
  - Upper: max(H_transmission_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for transmission_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### AM radio broadcast transmitter (`am_transmitter`)

Actual analogue AM radio transmitter configuration and measured idle/operating consumption. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: AM radio broadcast transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### FM radio broadcast transmitter (`fm_transmitter`)

Actual analogue FM radio transmitter, not universal radio hardware. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: FM radio broadcast transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital radio broadcast transmitter (`digital_radio_transmitter`)

Actual digital radio standard/configuration and signal service quality, no assumed equal coverage or wattage to FM/AM. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Digital radio broadcast transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Analogue television broadcast transmitter (`analogue_tv_transmitter`)

Conditional actual analogue television route, not silently erased by digital assumptions. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Analogue television broadcast transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital terrestrial television transmitter (`digital_tv_transmitter`)

Actual DTT modulation/multiplex/quality and transmitter configuration, RF output power not wall-plug electrical use. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Digital terrestrial television transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`; `itu-dtt-handbook-2021`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_digital_tv_transmitter)
  - Upper: max(H_digital_tv_transmitter)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for digital_tv_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### AM radio mast radiator (`am_mast`)

Actual AM radiating structure outside full tower/transmitter supply; net assembly scope distinct from structural site steel. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: AM radio mast radiator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### VHF-UHF broadcast panel antenna (`panel_antenna`)

Actual specified VHF/UHF antenna configuration and feed boundaries, not arbitrary route-count conversion. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: VHF-UHF broadcast panel antenna
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Broadcast radio-frequency bandpass filter (`rf_filter`)

Actual separate configured RF filter outside complete transmitter/antenna assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast radio-frequency bandpass filter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Broadcast technical signal monitoring receiver (`signal_monitor`)

Actual technical receiver for measured field/transport/quality validation, not a count of audience receivers or human use. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast technical signal monitoring receiver
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Broadcast contribution microwave relay unit (`microwave_relay`)

Actual separate contribution/backhaul relay, with included antenna/lifecycle components mapped. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast contribution microwave relay unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Broadcast satellite uplink high-power amplifier (`satellite_hpa`)

Actual ground uplink HPA outside complete satellite-carriage package. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast satellite uplink high-power amplifier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_hpa)
  - Upper: max(H_satellite_hpa)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_hpa
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Broadcast satellite ground-station parabolic antenna (`satellite_dish`)

Actual ground terminal dish/feed outside complete uplink/downlink supplier lifecycle. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast satellite ground-station parabolic antenna
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Satellite broadcast integrated receiver-decoder (`satellite_ird`)

Actual professional ground receiver/decryption/decoder for the declared broadcast handoff, not subscriber TV by assumption. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Satellite broadcast integrated receiver-decoder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Cable television headend RF modulator (`cable_modulator`)

Actual analogue/digital cable headend configuration and delivered signal interface; home subscriber package outside unless actual supply includes it. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Cable television headend RF modulator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cable_modulator)
  - Upper: max(H_cable_modulator)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cable_modulator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Broadcast fibre-optic transmission unit (`optical_transmitter`)

Actual separate optical transport unit outside complete carriage supplier, not an entire router per channel. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast fibre-optic transmission unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Coaxial radio-frequency broadcast feeder cable (`rf_feeder`)

Actual installed physical feeder length and specified diameter/material, outside complete antenna/line package. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Coaxial radio-frequency broadcast feeder cable
- Flow property / unit: Physical cable length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rf_feeder)
  - Upper: max(H_rf_feeder)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for rf_feeder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical fibre cable for broadcast transport (`broadcast_fibre`)

Actual installed physical cable m/configuration, not GB or a virtual wavelength. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Optical fibre cable for broadcast transport
- Flow property / unit: Physical cable length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Terrestrial broadcast channel carriage service (`terrestrial_carriage`)

Actual channel/bandwidth/coverage/reception-mode/quality and reserved h, with complete transmitter/antenna/tower/ground/utilities/maintenance/EOL lifecycle or explicit disjoint gaps; not audience-hour; calc_suppliers.

- Selected flow: Terrestrial broadcast channel carriage service
- Flow property / unit: Channel reservation duration / channel h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`; `itu-dtt-handbook-2021`

###### Satellite broadcast transponder capacity reservation service (`satellite_capacity`)

Actual specified orbit/beam/transponder-bandwidth×reserved hours/link quality. Compatible lifecycle must include assigned spacecraft manufacture/launch/in-orbit operation/end fate and ground uplink/downlink/antenna/utilities/EOL, or explicitly exclude mapped own ground stages. Missing launch/space/ground scope remains gap, never assumed complete or inferred from MHz h; calc_suppliers.

- Selected flow: Satellite broadcast transponder capacity reservation service
- Flow property / unit: Bandwidth-time / MHz h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Cable broadcast channel carriage service (`cable_carriage`)

Actual channel/signal/handoff/bandwidth/quality and reserved duration, complete compatible headend/cable/optical/amplification/ground-energy/capital/EOL or mapped disjoint stages; no conversion to subscribers/watchers; calc_suppliers.

- Selected flow: Cable broadcast channel carriage service
- Flow property / unit: Channel reservation duration / channel h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cable_carriage)
  - Upper: max(H_cable_carriage)
  - Unit: channel h
  - Basis: Per reference flow, independently screened by qa_matched_records for cable_carriage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Broadcasting service, declared signal-function profile (`broadcast_service`)

Exactly one selected homogeneous channel signal-service hour or completed programme-broadcast event with actual selection/scheduling/broadcasting duties, declared technical coverage/endpoint/quality and optional actual combined-production scope. Signal supply is not human reception/listening/viewing.

- Selected flow: Broadcasting service, declared signal-function profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_function`
- Sources: `unsd-cpc3-2025`; `itu-dtt-handbook-2021`

##### Waste flows

##### Elementary flows

### Process: Production premises, utilities, cooling and maintenance (`facilities`)

#### Inputs

##### Product flows

###### Structural steel for broadcast production facilities (`site_steel`)

Actual facility structural net stock; whole building/studio supply versus components mapped once. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Structural steel for broadcast production facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Concrete for broadcast production foundations (`site_concrete`)

Actual attributable foundation stock and covered construction phases. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Concrete for broadcast production foundations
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

###### Broadcast production water chiller (`production_chiller`)

Actual separate chiller outside complete premises/provider lifecycle and charge coverage. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Broadcast production water chiller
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

###### Hot-water district heat for broadcast production (`purchased_heat`)

Actual purchased heat/interface/temperature and supplier lifecycle; not also own boiler fuel; calc_utilities.

- Selected flow: Hot-water district heat for broadcast production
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

###### Natural gas fuel for broadcast production (`natural_gas`)

Actual evidenced natural-gas mass; if original volume, actual temperature/pressure/composition density conversion once; calc_utilities.

- Selected flow: Natural gas fuel for broadcast production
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

###### Diesel fuel for broadcast production generator and own vehicles (`production_diesel`)

One actual diesel exchange with disjoint generator/own-vehicle fuel balances; full transport or generated-electricity supplier inputs replace included fuel once; calc_utilities.

- Selected flow: Diesel fuel for broadcast production generator and own vehicles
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

###### Tap water for non-cooling broadcast production use (`sanitary_water`)

Actual sanitation/cleaning/conservation water excluding cooling and provider-covered input; full/submeter reconciliation; calc_water.

- Selected flow: Tap water for non-cooling broadcast production use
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

###### Tap water for broadcast production cooling (`cooling_water`)

Actual external makeup solution and evidenced water fraction; calc_cooling.

- Selected flow: Tap water for broadcast production cooling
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

###### Broadcast production sanitary wastewater to external treatment (`sanitary_wastewater`)

Actual characterized full wastewater solution sent externally as waste output/transfer; not direct environmental discharge or assumed all inlet water; calc_water.

- Selected flow: Broadcast production sanitary wastewater to external treatment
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

###### Water vapour to air from non-cooling broadcast production use (`noncooling_vapour`)

Only actual evidenced non-cooling evaporation to air. Material-contained water is a separate stock/transfer in cp_water/calc_water, not vapour unless it actually evaporates; calc_water.

- Selected flow: Water vapour to air from non-cooling broadcast production use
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

###### Water vapour to air from broadcast production cooling (`water_vapour`)

Only actual evidenced evaporation water to air, no liquid drift/contained-water transfer mixed; calc_cooling.

- Selected flow: Water vapour to air from broadcast production cooling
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

### Process: Matched broadcasting assets and material fates (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired television scriptwriting workstation to treatment (`retired_writer_workstation`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television scriptwriting workstation to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_writer_workstation)
  - Upper: max(H_retired_writer_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_writer_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television programme research laptop to treatment (`retired_research_laptop`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television programme research laptop to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_research_laptop)
  - Upper: max(H_retired_research_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_research_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast production camera body to treatment (`retired_production_camera`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast production camera body to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_camera)
  - Upper: max(H_retired_production_camera)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_camera
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television camera interchangeable lens to treatment (`retired_camera_lens`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television camera interchangeable lens to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_camera_lens)
  - Upper: max(H_retired_camera_lens)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_camera_lens
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television camera tripod to treatment (`retired_camera_tripod`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television camera tripod to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_camera_tripod)
  - Upper: max(H_retired_camera_tripod)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_camera_tripod
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast production video switcher to treatment (`retired_video_switcher`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast production video switcher to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_video_switcher)
  - Upper: max(H_retired_video_switcher)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_video_switcher
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast production LED luminaire to treatment (`retired_led_light`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast production LED luminaire to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_led_light)
  - Upper: max(H_retired_led_light)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_led_light
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast production HMI luminaire to treatment (`retired_hmi_light`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast production HMI luminaire to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_hmi_light)
  - Upper: max(H_retired_hmi_light)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_hmi_light
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast production microphone to treatment (`retired_microphone`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast production microphone to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_microphone)
  - Upper: max(H_retired_microphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_microphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television location sound recorder to treatment (`retired_sound_recorder`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television location sound recorder to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_sound_recorder)
  - Upper: max(H_retired_sound_recorder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_sound_recorder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television wireless microphone receiver to treatment (`retired_wireless_receiver`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television wireless microphone receiver to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_wireless_receiver)
  - Upper: max(H_retired_wireless_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_wireless_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television outside-broadcast production vehicle to treatment (`retired_ob_vehicle`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television outside-broadcast production vehicle to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_ob_vehicle)
  - Upper: max(H_retired_ob_vehicle)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_ob_vehicle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired lithium-ion broadcast production battery to treatment (`retired_production_battery`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired lithium-ion broadcast production battery to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_battery)
  - Upper: max(H_retired_production_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television editing workstation to treatment (`retired_edit_workstation`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television editing workstation to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_edit_workstation)
  - Upper: max(H_retired_edit_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_edit_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television colour grading monitor to treatment (`retired_grading_monitor`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television colour grading monitor to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_grading_monitor)
  - Upper: max(H_retired_grading_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_grading_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television sound monitoring loudspeaker to treatment (`retired_audio_monitor`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television sound monitoring loudspeaker to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_audio_monitor)
  - Upper: max(H_retired_audio_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_audio_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired television rendering server to treatment (`retired_render_server`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired television rendering server to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_render_server)
  - Upper: max(H_retired_render_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_render_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast programme repository server to treatment (`retired_repository_server`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast programme repository server to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_repository_server)
  - Upper: max(H_retired_repository_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_repository_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast programme solid-state storage drive to treatment (`retired_storage_drive`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast programme solid-state storage drive to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_storage_drive)
  - Upper: max(H_retired_storage_drive)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_storage_drive
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast programme LTO magnetic tape cartridge to treatment (`retired_archive_tape`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast programme LTO magnetic tape cartridge to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_archive_tape)
  - Upper: max(H_retired_archive_tape)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_archive_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast programme delivery router to treatment (`retired_repository_router`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast programme delivery router to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_repository_router)
  - Upper: max(H_retired_repository_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_repository_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired copper Ethernet cable for broadcast programme production to treatment (`retired_repository_cable`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired copper Ethernet cable for broadcast programme production to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_repository_cable)
  - Upper: max(H_retired_repository_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_repository_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast programme selection and scheduling workstation to treatment (`retired_schedule_workstation`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast programme selection and scheduling workstation to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_schedule_workstation)
  - Upper: max(H_retired_schedule_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_schedule_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired radio programme playout sound console to treatment (`retired_radio_console`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired radio programme playout sound console to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_radio_console)
  - Upper: max(H_retired_radio_console)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_radio_console
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast programme audio-video encoder to treatment (`retired_programme_encoder`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast programme audio-video encoder to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_programme_encoder)
  - Upper: max(H_retired_programme_encoder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_programme_encoder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired aM radio broadcast transmitter to treatment (`retired_am_transmitter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired aM radio broadcast transmitter to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_am_transmitter)
  - Upper: max(H_retired_am_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_am_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired fM radio broadcast transmitter to treatment (`retired_fm_transmitter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired fM radio broadcast transmitter to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_fm_transmitter)
  - Upper: max(H_retired_fm_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_fm_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired digital radio broadcast transmitter to treatment (`retired_digital_radio_transmitter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired digital radio broadcast transmitter to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_digital_radio_transmitter)
  - Upper: max(H_retired_digital_radio_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_digital_radio_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired analogue television broadcast transmitter to treatment (`retired_analogue_tv_transmitter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired analogue television broadcast transmitter to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_analogue_tv_transmitter)
  - Upper: max(H_retired_analogue_tv_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_analogue_tv_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired digital terrestrial television transmitter to treatment (`retired_digital_tv_transmitter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired digital terrestrial television transmitter to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_digital_tv_transmitter)
  - Upper: max(H_retired_digital_tv_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_digital_tv_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired aM radio mast radiator to treatment (`retired_am_mast`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired aM radio mast radiator to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_am_mast)
  - Upper: max(H_retired_am_mast)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_am_mast
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired vHF-UHF broadcast panel antenna to treatment (`retired_panel_antenna`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired vHF-UHF broadcast panel antenna to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_panel_antenna)
  - Upper: max(H_retired_panel_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_panel_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast radio-frequency bandpass filter to treatment (`retired_rf_filter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast radio-frequency bandpass filter to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_rf_filter)
  - Upper: max(H_retired_rf_filter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_rf_filter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast technical signal monitoring receiver to treatment (`retired_signal_monitor`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast technical signal monitoring receiver to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_signal_monitor)
  - Upper: max(H_retired_signal_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_signal_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast contribution microwave relay unit to treatment (`retired_microwave_relay`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast contribution microwave relay unit to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_microwave_relay)
  - Upper: max(H_retired_microwave_relay)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_microwave_relay
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast satellite uplink high-power amplifier to treatment (`retired_satellite_hpa`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast satellite uplink high-power amplifier to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_satellite_hpa)
  - Upper: max(H_retired_satellite_hpa)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_satellite_hpa
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast satellite ground-station parabolic antenna to treatment (`retired_satellite_dish`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast satellite ground-station parabolic antenna to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_satellite_dish)
  - Upper: max(H_retired_satellite_dish)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_satellite_dish
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired satellite broadcast integrated receiver-decoder to treatment (`retired_satellite_ird`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired satellite broadcast integrated receiver-decoder to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_satellite_ird)
  - Upper: max(H_retired_satellite_ird)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_satellite_ird
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired cable television headend RF modulator to treatment (`retired_cable_modulator`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired cable television headend RF modulator to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_cable_modulator)
  - Upper: max(H_retired_cable_modulator)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_cable_modulator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired broadcast fibre-optic transmission unit to treatment (`retired_optical_transmitter`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast fibre-optic transmission unit to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_optical_transmitter)
  - Upper: max(H_retired_optical_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_optical_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired coaxial radio-frequency broadcast feeder cable to treatment (`retired_rf_feeder`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired coaxial radio-frequency broadcast feeder cable to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_rf_feeder)
  - Upper: max(H_retired_rf_feeder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_rf_feeder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired optical fibre cable for broadcast transport to treatment (`retired_broadcast_fibre`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired optical fibre cable for broadcast transport to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_broadcast_fibre)
  - Upper: max(H_retired_broadcast_fibre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_broadcast_fibre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired structural steel for broadcast production facilities to treatment (`retired_site_steel`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired structural steel for broadcast production facilities to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Retired concrete for broadcast production foundations to treatment (`retired_site_concrete`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired concrete for broadcast production foundations to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Retired stationary lead-acid production backup battery to treatment (`retired_backup_battery`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired stationary lead-acid production backup battery to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Retired broadcast production water chiller to treatment (`retired_production_chiller`)

Actual specified physical asset/assembly to external treatment, measured native mass/chemistry. Same asset/stage model calendar EOL versus actual-period disposal are alternative coherent modes, not summed; reuse/retained/unknown not automatically waste; calc_retirement.

- Selected flow: Retired broadcast production water chiller to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_production_chiller)
  - Upper: max(H_retired_production_chiller)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_production_chiller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste uncoated production paper (`waste_paper`)

Actual specified production material waste and measured net destination, compatible complete supplier stages not duplicated; calc_materials.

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

###### Waste programme set plywood (`waste_plywood`)

Actual specified production material waste and measured net destination, compatible complete supplier stages not duplicated; calc_materials.

- Selected flow: Waste programme set plywood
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

###### Waste programme set steel sections (`waste_set_steel`)

Actual specified production material waste and measured net destination, compatible complete supplier stages not duplicated; calc_materials.

- Selected flow: Waste programme set steel sections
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

###### Waste programme costume cotton fabric (`waste_cotton`)

Actual specified production material waste and measured net destination, compatible complete supplier stages not duplicated; calc_materials.

- Selected flow: Waste programme costume cotton fabric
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

Actual specified production material waste and measured net destination, compatible complete supplier stages not duplicated; calc_materials.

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

###### Retired radio programme production audio console to treatment (`retired_audio_production_console`)

Actual specific physical audio console and measured configuration mass; alternative model-EOL versus actual disposal once; calc_retirement.

- Selected flow: Retired radio programme production audio console to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_audio_production_console)
  - Upper: max(H_retired_audio_production_console)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_audio_production_console
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_content` | historical and combined programme resources | Direct records first; actual separate originals, lineups, selection, broadcasting and downstream functions have disjoint stage/resource assignments. Historical creation windows and full original B precede finite conserved reuse. No full original per repeat or zero old content; complete combined production retains assigned creation plus current operations. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_calendar` | shared signal chain and holding baselines | Direct measurement, then evidenced physical/reservation/capacity/time keys. Each full calendar pool reconciles all channel/services/cohorts/other/unfinished/residual shares to1; operating, failed/retry, idle/reserved/holding baseline enters numerator before D once. Shared multiplex/transponder/tower is not duplicated whole for each channel. Zero D leaves inventory; unresolved material pools block complete claim. | `itu-l1410-2024` |
| `allocation_lifecycle` | native providers, physical stock and fate | Whole supplier or disjoint own stage once; actual stock changes and calendar-window intersection T/L with evidenced life, initial capital logistics versus direct operating repair. Asset count/length to mass measured, no fixed mass. Same asset/stage model EOL and actual-period disposal alternative coherent modes never added. Reuse/retained/waste/unknown reconcile, recovery transport follows mode, no automatic recycling credit. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | playout; transmission | actual selected/scheduled signal service and event completion | programme/schedule/as-run/transmission/coverage/QC and duty ledger | radio/TV/channel/version/content/rights; service profile/combined scope; actual network route and handoff/footprint/reception mode/quality thresholds; UTC timestamps; unique union of qualified on-air intervals/outages; event start/end/correction/make-good/support; measured versus predicted coverage, uncertainty; admitted outcomes/terminals; W/carryover/D | Reconcile real selection/schedules with as-run programme identity and calibrated signal-chain/quality observations, not schedule or transmitter status alone. Qualified time requires declared endpoint/spatial/quality conditions; preserve modelled coverage as modelled and gaps as unresolved, never prove every location or human viewing. Same channel relayed across transmitters is one declared service, overlapping paths not duplicate hours. Complete event cohorts require all true terminals and mandatory actual fulfilment; open/cutoff partial/scenario. | Item(s); s; actual calendar time | each schedule/as-run/signal/quality/outage/support event and complete period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_content` | development; production; postproduction; playout | acquired originals, lineups and combined production | rights/source/version/lineup coverage and historic production records | radio/TV work/base/version/script/music/footage/lineup identities; native source units/rights/period; full input coverage versus own selection/scheduling/production; B_w/B_v true historic energy/assets/life/material/transport/EOL; complete actual use/beneficiary weights and residual; production/holding versus actual broadcast duty windows | Build historic original/increment resource inventory at actual creation dates before content reuse. Map full original/lineup/provider coverage and disjoint own combined production/selection/scheduling once. Actual repeats reuse original, not recreate it or make old/free/licensed content zero; evidence complete reuse pools/residuals and matched windows, no invented future airings/infinite life. Original work/resource share and current broadcast operational share are distinct. | Item(s); source s; actual native units | each work/version/lineup and actual use/production-window reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_assets` | development; production; postproduction; playout; facilities; transmission | physical stock and calendar capital | asset/cohort and deployment/BOM/life records | asset/model/assembly/chemistry; actual count/net kg/physical cable m; stock/date changes/source-production or observation window intersections; calendar life; embedded provider/OB/camera parts; every resource/function share | Use stock slices and in-service calendar time including idle/off/sleep within the relevant real source or service window, not powered hours or historical total age. Evidence physical life, assembly scope and historical reuse, not financial depreciation. Full package and same embedded part are mutually exclusive; missing life/stock/history remains gap. | Item(s); kg; m; calendar time | each stock/deployment change and source/observation period | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_materials` | development; production; retirement | paper, sets, costumes, paint and waste | procurement/stock/reuse and measured waste records | specific material/grade/composition; opening/purchases/embedded supply/closing/retained/reused/external waste/product outputs; measured net kg/density if volume; all actual project/material shares and complete supply scope | Reconcile actual material stock/flows, not paper/set/costume mass per minute. For durable/reused sets establish distinct item/cohort manufacturing inventory and evidenced calendar/service allocation, not full new production every appearance or free reuse. Keep incurred preparation/offcuts/failed takes, embodied stock water distinct from evaporation; specific fates measured. | kg; actual native units | each receipt/use/reuse/disposal and period stock reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_energy` | development; production; postproduction; playout; facilities; transmission | actual electricity and full calendar pools | calibrated meters/submeters/mode and provider records | meter boundary/window/voltage/geography/mix; intervals/kWh or measured W×h; idle/standby/lighting/cooling/losses; grid/generator/provider coverage; all production/other/unresolved shares | Reconcile total/submeter disjoint intervals and all production/holding calendar pools, historical creation before reuse versus current operation. Nameplate/peak watts not average consumption. Assigned idle/reservation baseline enters numerator, not erased by zero shooting/traffic; generator fuel versus generated-electricity supply mutually exclusive. | kWh; W; h | continuous/interval capture and complete period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_suppliers` | production; postproduction; playout; transmission | native supplier services and reserved baseline | contracts/native usage/reservation and supplier lifecycle records | location area/h; meals/recipe/waste; room nights/occupancy; VFX frames/task/quality; mixed minutes; specified vCPU capacity/h; storage GB/actual month/replicas; data interface/up/down/retry; link endpoint/bandwidth/h; fulfilled scope/idle/fixed-variable and lifecycle coverage; terrestrial/cable channel h and signal endpoint/coverage; satellite orbit/beam/MHz h, assigned space manufacture/launch/in-orbit/end fate and ground scope; whole provider versus own components | Collect native actual contracted quantity and fulfilled functions. Reserve capacity/time survives zero use; choose complete compatible package OR evidenced mutually exclusive fixed-baseline/variable components, not zero GB as all network resources. Match native supplier functional unit and full energy/capital/EOL/utility coverage before replacing own cards once; no assumed equivalence or expense conversion. Broadcast channel/carrier/satellite reservation has specified bandwidth/beam/footprint/quality and all baseline; supplier data lacking launch/space/ground/EOL remains incomplete rather than presumed from a service-unit label. | native meal; room-night; frame; min; m2 h; vCPU h; GB month; GB; h | each job/contract/reservation/use and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_transport` | production; facilities; transmission | actual crew, production and asset logistics | itinerary/occupancy/cargo and lifecycle-stage records | passenger/vehicle mode/class/route/km/occupancy/purpose; capital initial dispatch/cohort, operating travel/repair dates, actual recovery/EOL mode; included vehicle/fuel/packaging/provider scope | Map actual routes and native passenger-km versus vehicle-km, not automatic one trip per original/minute. Capital initial delivery/deployment follows associated stock/cohort/window/life, annual actual operational crew/location/repair events enter directly without second amortisation; recovery follows selected asset EOL mode. Whole travel/vehicle supplier lifecycle excludes embedded own fuel/capital once. | passenger-km; vehicle-km; kg km if specified | each actual trip and stage/cohort reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_utilities` | facilities; production | fuels, heat and combustion | supplier heat, fuel stock and emissions records | carrier/site/interface; opening/purchase/closing fuel; own vehicle/generator/boiler use; original volume/temperature/pressure/composition/density; heat MJ; carbon/oxidation/retention; measured pollutants/media and all shares Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings.  Record carbon origin per fuel lot, capture by source, net stack CO2 and the evidenced fossil share of net emissions for the same interval. | Retain actual fuels/heat and disjoint routes, no fixed diesel/production-minute or generator efficiency. Convert actual volume to mass once with evidenced finite positive density. Direct emissions measured or evidenced species-specific carbon/oxidation balance, not all purchases as combustion; additional pollutants require separate actual cards and medium. | kg; m3; MJ | each stock/use and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_water` | facilities; production | non-cooling water and external waste transfer | whole/submeter, solution/composition and stock records | non-overlapping subsystem inlet/outlet/stock; original m3/solution kg, actual temperature/density/water fraction; mains/material-contained/reused inputs; complete external wastewater solution kg, actual vapour/material transfers/direct release/pollutants/medium | Convert m3 once using evidenced finite positive density to solution kg, then evidenced water fraction[0,1] to component kg. Sanitary wastewater remains full solution kg as waste output/transfer to external treatment. Material-bound water remains separate stock/transfer, not vapour unless actual evaporation. Reconcile whole/subsystem cooling/provider coverage, all actual releases regardless permission; unknown quantity/medium remains gap not zero/freshwater. | kg; m3 | each actual transfer and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_cooling` | facilities | cooling water and R134a whole stock | meters/chemical charging/recovery and equipment records | water original m3/solution kg/actual temperature-density/water fraction; external makeup, stock, vapour/drift/contained/direct/external treatment; R134a equipment+store opening/closing, bulk/contained incoming, contained export, separate usable/waste recovery, internal transfers and air loss; supplier/precharge coverage | All water-balance terms component kg, volume converted once by actual finite positive density and evidenced fraction[0,1]; waste treatment transfer uses full solution kg. Vapour/liquid drift/direct recipient medium/pollutants distinct, actual permission irrelevant to inventory. Whole refrigerant stock includes contained equipment and stores; factory precharge covered by equipment LCI is stock only, not second bulk purchase; contained export and separately recovered product/waste mutually exclusive, internal recovery cancels. Unknown leakage/fates do not pass by setting zero. | kg; m3 | each charge/stock/recovery/release and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_retirement` | retirement; facilities | physical fate and native mass bridge | dated stock/BOM and weighed treatment/reuse records | matching asset/cohort/stage/count/physical m/net kg; actual kg/item or kg/m with measured tare/assembly scope; calendar T/L; fate fractions/reused/retained/unknown; treatment technology/location; model versus actual-period mode and transport coverage | Count×measured kg/item, physical cable m×measured kg/m, native steel/concrete/battery kg directly OR net outgoing weighing, mutually exclusive. No invented per-device mass. Model EOL uses matched stock mass×observed calendar T/L and specific external-treatment fraction OR actual dated disposal events with coherent manufacture/use allocation; same asset/stage never both. Removed components and complete assemblies exclusive, reusables and unknown not assumed waste/credit. | kg; Item(s); m; calendar time | each actual stock/fate event and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All actual selected channels/programmes/routes and own/provider production/playout/transmission/site/technical endpoints, not audience by inference | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | broadcast_service | Choose one homogeneous technical signal profile and matched resource numerator N. D_h=sum unique union of actual qualified channel-service seconds/3600 for a declared channel/endpoint/coverage/quality stratum in P; no overlap from multiple transmitters/paths or viewers. Fractional actual hours allowed. D_event counts actual fulfilled complete programme-broadcast events in a matched full admitted cohort with all failures and mandatory support. Full event numerator spans all actual member life; labelled partial same-W mean uses N_W/D_completed,W with historic/carryover/later-support bridge. q_service=1Item(s) fixed; each actual resource attributed once then divided by the chosen D once. Coverage population/area/subscribers/radiated watts/nominal schedule not D or audience. Zero D retains inventory, no zero intensity. | cp_function | fixed output and profile-specific denominator | `unsd-cpc3-2025`; `itu-dtt-handbook-2021` |
| `calc_content` | radio_programme; tv_programme; channel_lineup; acquired sources; combined production | For each historical B_w/B_v first assemble true production-window energy/dated assets/calendar capital/EOL/materials/travel; then allocate evidenced content reuse across all actual distinct broadcast/use/other/unfinished/residual beneficiaries in a declared finite compatible accounting window. Shares sum1, unknown residual retained; no hypothetical future airings/infinite content life or old/free=zero. Compatible whole source/lineup lifecycle replaces included own original/selection/scheduling stages once; combined-production package retains full assigned actual creation plus current selection/playout/transmission. Device/resource share and work reuse share different factors each once. Match current technical hours P or complete event cohort content contribution and all holding/support, q=assigned source/creation contribution/D once. Do not import full original anew every airing or divide current W-only production by all historical airings. | cp_content; cp_assets; cp_function | assigned original/lineup/production contribution per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_assets` | all cp_assets rows | For each stock slice j in the relevant real source-production window or selected full-cohort/W period, Q_equiv=sum native stock n_j×T_j/L_j×resource share_j. T_j is in-service calendar intersection with that window, including idle/off; L_j same time unit, not historical age or powered hours. Changed stock sliced. Historical B_w/B_v asset inventory built before separate content share; current holding assets use their own matched window, not full source plus current duplicate. Native item, kg and physical cable m remain distinct. Calendar life, n/T and actual source coverage evidenced; q=Q_equiv/D after any distinct work share once. | cp_assets; cp_content; cp_function | native capital equivalent per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_materials` | specific paper/set/costume/paint inputs and waste | Reconcile opening+external input=closing+retained/external reusable product+specific external waste+actual emissions/other transfers in native mass/composition, internal reuse cancels. Single-use materials use actual consumed/incurred production share, not all purchases or only successful takes. Durable set/costume manufacturing capital uses evidenced stock/service life and full beneficiary coverage once, not a free reused set or new whole set per appearance; actual operational cleaning/repair/alteration separate. Each material/waste actual kg×one production/reuse share/D; complete supplier fabrication/waste stages replace covered own inputs once. Unknown fate/composition remains gap. | cp_materials; cp_content; cp_function | specific input/waste kg per reference flow | `ebu-tech3367-2014` |
| `calc_energy` | actual AC rows and all calendar pools | E_window=sum disjoint measured kWh or sum measured mean W×actual h/1000, including assigned lighting/IT/cooling/idle/power losses. Separate historical source energy before B allocation, complete cohort resources, or same-W throughput current energy with bridge; no current-only meter divided by multi-period D. For each complete calendar pool p, a_p=selected evidenced weight/sum all beneficiary+other+unfinished/residual weights; sum a=1, include assigned fixed baseline before D. q=sum(E_p×a_p)/D, no double source/content or facility/PUE/generator/provider factor, no nameplate or EBU savings as measured power. | cp_energy; cp_content; cp_function | kWh per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_suppliers` | native contracted service rows | Use actual compatible native q: specified m2×reserved h; actual meal count; actual room nights; accepted/failed VFX frame work and mix minutes; specified vCPU capacity×reserved h; GB×actual provider month fraction; actual protocol-layer GB; link reserved h/quality. q_attributed=q×one matched share/D, with actual fixed reservation retained at zero variable usage. Full link/package OR evidenced disjoint fixed-capacity and variable-traffic resource components, not both whole lifecycles. Do not convert unlike native functions by unit label alone. Full supplier lifecycle replaces only included own capital/energy/utilities/transport/EOL once, actual fulfilment/quality independently evidenced. Broadcast native channel h=specified reserved channels×actual h; satellite MHz h=specified reserved bandwidth MHz×actual h with orbit/beam/coverage/quality, not capacity used as audience output. Complete provider lifecycle covers assigned spacecraft manufacture/launch/operation/end fate and ground feed/antenna/utilities/EOL or explicitly mapped excluded own ground stages. Launch/space/ground missing scope blocks full claim; no universal payload/launch factor or implicit per-MHz conversion. | cp_suppliers; cp_function | native supplier quantity per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_transport` | crew and stage-matched asset logistics | Actual native passenger-km=sum persons×route km with class/purpose share, vehicle-km=sum real route km×vehicle/purpose share, never multiply a full vehicle service by passengers again. Initial capital deployment Q_initial×associated stock/cohort T/L×one resource share, and matched model recovery on that asset EOL basis OR actual dated recovery events in actual-fate mode. Actual production/crew/location/repair trips in relevant window enter directly, not amortised again. Complete transport lifecycle versus own vehicle/fuel excludes overlap; historical source trips enter B before content reuse. Sum assigned disjoint stages/D once. | cp_transport; cp_assets; cp_retirement; cp_function | native travel/logistics per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_utilities` | heat; natural gas; diesel; combustion_co2 | Consumed fuel=opening+actual external receipts-closing-other evidenced transfers - pre-combustion leakage and discard, matched to generator/vehicle/boiler actual scope; q_fuel=(attributed feed kg + attributed pre-combustion loss kg)/D, q_heat=actual MJ×share/D. Original fuel volume→kg once using evidenced actual density>0. For combustion_co2 use net fossil CO2 measured directly, or multiply mixed net stack CO2 by its evidenced net fossil share in [0,1]. Never use a fuel blend ratio as a proxy. Alternatively multiply the kg of fossil carbon actually oxidized to CO2 in burner feed by 44/12, excluding retained carbon and other carbon species, then subtract corresponding captured CO2 once. Do not deduct capture from net readings. Report biogenic CO2 separately. Assign each net release once and divide the attributed sum by D once. 44/12 is chemical mass stoichiometry not EBU/ITU factor. Other actual gases/particles need separate emission/medium cards; unknown not zero. Exclude fuel/heat embedded in complete providers, no generic generator efficiency. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | specific kg/MJ exchange per reference flow | `ebu-tech3367-2014` |
| `calc_water` | sanitary_water; sanitary_wastewater; noncooling_vapour | For each disjoint non-cooling subsystem use component-water kg throughout: actual m3×evidenced temperature/composition density kg/m3 once→solution kg, ×evidenced water fraction[0,1]→water kg. Opening+all external component-water inputs=closing+water in externally treated wastewater+actual vapour+material-contained/exported/other evidenced outlets; internal reuse cancels. Material-bound stock/transfer is not vapour except actual evidenced evaporation. External-treatment waste output retains complete solution kg, not water only and not all inlet water assumed drain. Whole/submeter/cooling/provider overlap excluded. Actual direct releases/pollutants require specific compartment/card regardless permission, unknown amount/medium remains gap. Each actual exchange×one share/D. | cp_water; cp_function | specific water/solution kg per reference flow | `ebu-tech3367-2014` |
| `calc_cooling` | cooling water and R134a rows | Cooling water-component kg: opening+external makeup/other actual inputs=closing+water in treatment blowdown+vapour+liquid drift+direct specified-medium releases+other actual exports; internal reuse cancels. Original m3 converts once by evidenced finite positive actual density to solution kg, then evidenced fraction[0,1] to component-water kg; waste transfer full solution kg, pollutants separately. Whole R134a equipment+store stock: opening+external bulk+contained incoming=closing+contained export+separately recovered usable product+waste+actual air loss+other evidenced outlets. Equipment-LCI factory precharge enters contained stock only, not bulk purchase again; gas still in exported equipment cannot also be separate recovered product/waste. Internal recovery cancels; include unauthorized/accidental releases. Missing amount/medium/unclosed negative loss is unresolved not default zero. Each distinct actual exchange×one share/D. | cp_cooling; cp_function | specific kg water/chemical exchange per reference flow | `ebu-tech3367-2014`; `epa-refrigerant-2020` |
| `calc_retirement` | all retired_asset rows | Native stockmass: actual count×measured configuration-specific kg/item; physical cable m×measured kg/m; native steel/concrete/battery kg directly, OR measured net outgoing weighing, never sum these alternative bridges. Include actual assembly/tare/chemistry. Model lifecycle EOL Q_waste=sum stockmass_j×observed in-service calendar T_j/L_j×specific external-treatment fate fraction×resource share OR actual dated net disposal event kg×coherent assigned share in actual-period mode with matching manufacturing/use history. Same asset/stage model and actual disposal never add, failed/reused/retained/unknown fates reconcile, whole assembly versus removed parts exclusive. Recovery transport follows same mode. Historical source EOL enters B before content share; q=assigned kg/D once. | cp_retirement; cp_assets; cp_function | specific waste kg per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_function` | signal function, quality and route | Keep whole radio/TV selection/scheduling/broadcasting and combined production scope. Verify actual as-run identity and technical endpoint/quality/coverage, measured/predicted and spatial/time uncertainty separately. DTT statistical limits apply only DTT; actual other-route contracts/measurements required. Do not infer every location reception or human viewing, no universal RF threshold. | Actual contracts/as-run/signal measurements and coverage model documentation |
| `quality_temporal` | periods, cohorts and true support closure | Match signal period P to complete assigned calendar resources and historic content contribution; complete event C includes all admitted terminals plus actual required support. Cutoff/forecast/open remains partial, supplier LCI is not fulfilment proof. Same-W mean has W-only D and carryover/history/later-support bridge. | Dated duty/outcome ledgers and all-member fulfilment reconciliation |
| `quality_accounts` | conserved pools, lifecycle and releases | All full calendar/content pools reconcile before one D; true historical source windows before reuse; native suppliers and satellite space/launch/ground gaps explicit. Stock/calendar life/mass/EOL mode and water-component/solution, whole refrigerant precharge/export/recovery balance traceable. Include actual accidental/unauthorized emissions; missing amounts/media remain gaps. | Calibrated physical/resource/stock/fate and supplier stage records |
| `quality_identity` | identity and evidence limits | Official direct response hashes/property/group/native units support only compatible identity; count/energy does not establish broadcasting product identity or quality. Local reused receipts are not new online authentication or scientific approval. EBU production only, ITU ICT lifecycle and DTT route coverage are scoped contexts, authored formulas require actual foreground data; no default energy/life/mass. | Official direct responses plus actual foreground evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | reference profile and qualified output | Require fixed1Item(s), selected signal-hour or programme-event convention with actual selection/scheduling/broadcasting and matched quality/rights/endpoint/route/combined scope. Qualified actual seconds union/3600 versus complete fulfilled events are separate D. No schedule-only output, transmitter count, coverage population, subscribers, RF power or viewing as denominator; no unconditional route/profile equivalence. | `unsd-cpc3-2025`; `itu-dtt-handbook-2021` |
| `validate_temporal` | all calendar/history/cohort resources | Match actual P or full all-member event/support life numerator and its D; partial same-W mean explicit with historic/carryover/future-required-support bridge. Open/cutoff/forecast not completed by disclosure; supplier LCI not actual fulfilment. Historical B uses original windows/capital before finite conserved content reuse; current operations separate. All baseline pools before D, no invented future output. | `itu-l1410-2024` |
| `validate_finite` | all raw values, shares and divisors | Raw quantities finite nonnegative; fractions finite[0,1] and complete allocation/fate totals conserve. Every D_h/D_event, actual window/calendar duration used, life L, density, kg/item or kg/m bridge and allocation total is finite strictly positive. Missing/nonfinite/zero/negative or unsupported unit/function/time/mass relationship fails or explicit review, never default pass. Zero D retains inventory no intensity. | `itu-l1410-2024` |
| `validate_physical` | native suppliers, stock and chemical balances | Verify native scope and full provider stage replacement once, satellite manufacture/launch/space end fate/ground/energy or honest gaps; no MHz h complete-lifecycle inference. Calendar stock intersection and actual life, mass bridges, initial transport versus actual repair and model versus actual same-asset EOL never add. Water-component balances distinguish full waste solution, vapour, liquid drift and specific direct medium. Whole R134a equipment/store precharge included only stock if embedded LCI, contained export not also separately recovered product/waste, internal transfers cancel. All actual releases regardless compliance, missing quantity/media and negative/unclosed balances remain unresolved. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fuel_draw | natural_gas; production_diesel | PCR-defined check. For natural gas and diesel separately, reconcile stock movements, supply, burner feed and pre-combustion losses on a common mass basis. Reject cross-fuel offsets and leave unexplained differences unresolved. |  |
| verify_fossil_origin | combustion_co2 | PCR check under calc_utilities. Reject unpartitioned mixed CO2 as fossil. Missing origin evidence leaves the fossil amount unresolved. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional broadcasting signal service with one declared homogeneous signal-hour or programme-event profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched radio/TV selection/scheduling/broadcasting function, combined-production/source scope, actual route/handoff/coverage/quality and period/cohort/support/resource boundary |
| excluded_use | Audience viewing/subscriber entitlement/original/lineup/online-streaming substitution; unconditional channel/event/route equivalence, universal RF/energy/life/mass factors or forecast support as fulfilled fact |
| required_metadata | All reference qualifiers, actual as-run/quality/coverage/uncertainty/support records and P/W/C/D, true historic content/reuse/calendar pools, actual native provider and route-specific space/ground stages, physical stock/life/mass/fate |
| required_quality_disclosure | Measured/predicted signal evidence, partial/unclosed support, failures/retries/outages and baseline allocation, historical content and satellite/other supplier gaps, unresolved UUIDs and physical balances; model EOL distinct from fulfilment |
| update_trigger | Function/profile/channel/programme/rights/combined scope, route/handoff/coverage/quality, calendar/cohort/support, source/reuse/provider stage/native unit, physical life/mass/fate or chemical/water balance change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444–445,8461–8463. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole selection/scheduling/broadcasting and combined production category, analogue/digital cable/satellite/wireless-terrestrial parent context and adjacent originals/lineups/home packages/streaming functions; no numerical factors |
| itu-dtt-handbook-2021 | official_guidance | ITU Handbook on digital terrestrial television broadcasting networks and systems implementation,2021,§1.5/Fig1.1 PDF19–20;§4.5 opening PDF45;§4.5.7 PDF51–52. https://www.itu.int/dms_pub/itu-r/opb/hdb/R-HDB-63-2021-PDF-E.pdf | Conditional DTT coding/multiplex/transport/physical/reception chain and statistical coverage/uncertainty only, not analogue/cable/satellite conformity or universal RF/CN/location threshold, energy factor or human viewing proof. Signal-hour/event and accounting formulas authored |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production–Overview,November2014,Scope/glossary and§§1–3.1,PDF5–8. https://tech.ebu.ch/docs/tech/tech3367.pdf | Conditional radio/TV programme production activities/resources/measurement only, explicitly excludes broadcasting/distribution. Dated emissions/savings/life/vehicle/light/paper cases not universal factors |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Scoped ICT goods/network/service lifecycle, calendar and shared-resource allocation context; no universal broadcasting/satellite factor or actual fulfilment proof. Historical-content/full-calendar/cohort/native physical formulas authored |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition context only; whole contained-precharge/export/recovery and water-component formulas authored; default leakage/GWP not adopted |
