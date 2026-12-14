---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-pay-per-view
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Home programme distribution services, pay-per-view

## 1. Scope and Applicability

This PCR covers providing subscribers the actual ability to view a specific programme, such as a movie or event, at home for a fee separate from and additional to the monthly basic or discretionary programming fee. It retains the full analogue/digital cable, satellite and wireless-terrestrial parent context, across brands, programme genres and actual delivery technologies. Neither OTT, a particular file/codec nor a transaction processor defines the category.

The reference is one actually provided specified household programme capability, under a homogeneous scheduled-programme or finite access-window profile. Payment, authorization metadata, future prepaid rights, nominal availability and actual completed human watching are different objects. Actual received/decrypted technical quality and promised-window availability, outages/restoration and mandatory support establish the supplied ability; no claim that anyone watched. Zero viewing leaves actual enabling/baseline burdens.

All reference/profile, cohort/period, historical-content, calendar-pool and native physical formulas are authored methods requiring real foreground evidence. UN supports category meaning, ETSI supports conditional DVB metadata only, ITU supports scoped ICT lifecycle/allocation, EBU supports conditional programme production only and EPA supports chemical stock context. None establishes actual fulfilled PPV capability, full route conformity or universal energy/mass/life/viewing factors.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-pay-per-view |
| classification_refs | CPC3.0 84634; unsd-cpc3-2025 |
| covered_products | Actual subscriber home ability to view one specific programme for additional PPV fee, all actual analogue/digital cable/satellite/wireless-terrestrial routes; scheduled and finite-window profiles separately |
| excluded_products | Basic/discretionary packages84632/33, standalone originals84611/12, lineups84621/22, broadcasting84631, technical hosting83152 and streamed content84322/32 as separate final outputs, payment/future grant alone, inferred human watching; actual upstream lifecycle retained |
| representative_product | One actually fulfilled specified household movie/event/programme capability with declared version/rights/quality/technical endpoint/window/support |
| production_route | Actual source creation/acquisition → preparation/encoding/holding → specific programme entitlement/control → actual cable/satellite/terrestrial distribution → required home reception/decryption/quality availability → actual restoration/support and matched fates |
| market_state | Specific programme/movie/event/version/rights, extra PPV versus base/add-on fee, household/territory/devices/concurrency/replay, actual scheduled or finite calendar window, quality/availability/endpoint, fulfilment/support duties |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Actual household ability to view one specified programme, selected scheduled or finite access-window profile |
| How much | 1 Item(s) of the specified actually fulfilled homogeneous household programme capability, not a viewing count |
| How well | Programme/version/extent/rights and extra-fee context, permitted device/territory/concurrency/replay, received/decrypted image/audio/accessibility quality and availability threshold at actual home technical endpoint; measured/modelled/sampled uncertainty explicit |
| How long or cycle | Actual scheduled programme extent/window OR finite access start/expiry/activation/calendar/timezone/DST, mandatory outage restoration/make-good/support actually closed, cohort/partial period convention explicit |
| reference_flow_link | ppv_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Home programme pay-per-view capability, declared specific programme profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | specific programme/version/extent/rights and household extra fee versus basic/add-on; scheduled or finite-window profile and actual calendar/timezone/DST; actual home reception/decryption/quality/availability/route/endpoint and outage/support/terminal evidence; D/P/W/C and full cohort versus partial mean; historical Y_c/content reuse and all calendar pools across base/add-on/PPV/other/residual; full native provider scope or space/launch/ground gaps; own physical assets/stock/life/mass/fate/water/chemical balances; optional viewing extension; all identity/evidence gaps |

Item(s) is only a verified scale, not a confirmed PPV product UUID or equivalence between licence, receipt, actual capability and human watching. All qualifiers must be declared in the study metadata.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `profile_scheduled` | ppv_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One actual household ability to view one specified scheduled programme/movie/event, with real version/rights, scheduled start/end, programme extent, home reception/decryption endpoint and quality/availability obligations actually met. Preserve early tuning, outage, recovery, actual make-good and support evidence. A programme in a schedule, reserved channel, payment/grant or refund alone is not fulfilled capability. Actual audience watching not required or inferred; unplayed but actually available programme can qualify. |
| `profile_access_window` | ppv_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One actual household ability to view a specified programme/version under a stated finite access window and actual allowed start/replay/concurrency/device/territory/quality rules, requiring actual ready delivery/decryption throughout that window and required support closed. Window availability is the function, not completed viewing or future prepaid licence. Declare real start/expiry/timezone/DST and native calendar definition, including any actual activation-dependent expiry; no arbitrary 30-day month or month/year equivalence. Aggregate only homogeneous actual terms, programme extent and quality; scheduled and access-window profiles stratified, not converted by label. |
| `measurement_temporal` | full capability cohorts and partial period means | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Complete cohort C contains every admitted order/service attempt with actual success/failure/cancel/refund/retry terminal and actual mandatory fulfilment/support closed, with full-life resources and own fulfilled D. Cutoff/unknown/open or predicted support cannot establish completeness. Same-W observed throughput is explicitly partial N_W/D_completed,W with opening/closing in-process, historical source and later support bridge, never W-only numerator/multi-period denominator. Signal/byte/transport success not human viewing proof. |
| `measurement_native` | native quantities and identity | Physical quantities | GB; h; channel h; MHz h; m; kg; kWh | 1GB=10^9bytes;GiB=2^30bytes;1byte=8bits;1h=3600s. Preserve original protocol/layer/up/down/copy/cache/retry and real calendar. GB transfer, reserved h, channel h, MHz h, vCPU h, GB month and physical item/m are different exchanges, not conversions to successful PPV or viewers. Count property/group confirms Item(s) only; energy MJ1/kWh3.6 once, actual AC voltage/geography/mix. Physical item→kg and cable m→kg require measured configuration-specific factors; no universal equipment mass/life/energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual subscriber-specific programme/version/rights/extra-fee context, household technical endpoint and selected actually fulfilled scheduled or finite window |
| starting_condition_role | Foreground actual home PPV capability with compatible historical content and enabling reception/distribution lifecycle, no inferred human consumption |
| product_classification_scope | CPC3.0 84634 |
| recursive_input_rule | Same-category outsourced PPV segment enters once with actual household/programme/window/native stage coverage, excluding included own stages; not another full final service. Basic/add-on shared resource contribution assigned once, not whole package per PPV |
| upstream_dataset_requirement | Actual source programme creation/rights, preparation/software/storage/control, route-specific network/space/ground/native provider and required household enabling chain, sites/utilities/repair/logistics and matched EOL; gaps explicit |
| disclosure | All qualifiers, actual capability/quality/term/closure versus payment/metadata/viewing, actual route/technology, cohort/period and historic/shared full-pool/native physical boundaries, source/provider/UUID gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_category` | whole home PPV category and adjacent services | Supply actual ability to view a specific programme at home for a fee additional to basic/discretionary monthly package. Retain whole 8463 analogue/digital cable/satellite/wireless-terrestrial context; not OTT-only, arbitrary file type, every à-la-carte channel or just fee processing. Basic84632 and discretionary84633 packages, standalone originals84611/12, channel lineups84621/22, broadcasting84631, technical streaming83152 and streamed content84322/32 are distinct final functions; actual upstream inputs remain. Subscription/payment identity is necessary contract context, not actual fulfilled capability proof. | `unsd-cpc3-2025` |
| `boundary_capability` | actual specified household programme availability | Include source rights/versions and preparation/encoding/hosting/cache, access control/software/customer support and actual distribution/reception/decryption chain through required household technical ability-to-view endpoint, with real quality windows, outage recovery/make-good and required support. SI/CAT/EMM metadata only describes conditional digital configuration, not actual availability, programme completeness or human viewing; analogue and other actual routes use native contract/configuration/measurements, no full ETSI conformity claim. Optional autonomous viewing/extended display use is separately declared actual function/resources/result; never hide a required reception device or mandatory support as optional. | `etsi-en300468-2025`; `itu-l1410-2024` |
| `boundary_history` | historical content before finite conserved reuse | Original own source creation and increments require true Y_c production windows and complete original energy, dated physical stock/calendar capital/initial transport/model EOL/material/staff/operation inventory before finite evidenced reuse. Historical assets are not clipped to current delivery window. Acquired full originals preserve compatible creation burden; old/free/licensed not zero. Content reuse and physical asset shares distinct each once, no original recreated per PPV or invented future sales/infinite life. Conditional original-production cards are examples; every actual omitted specific input/waste/emission needs its own atomic card. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_calendar` | full basic/discretionary/PPV shared resource pools | Retain pre-request/inter-request content holding/storage/cache fill, failed/retry/preload/control, site/headend/transmitter/satellite/link/home enabling idle/standby/reserved baseline. Partition every mutually exclusive full calendar resource pool across all actual basic/discretionary/PPV/other/unfinished/unresolved beneficiaries with complete physical/reservation/capacity/time keys conserving sum1. Assigned PPV baseline enters N before D once even zero viewing/variable traffic. Do not add the whole basic package per PPV or allocate all network capital twice. Explicit unassigned material residual blocks complete claims; no future output invented to erase it. | `itu-l1410-2024` |
| `boundary_supply` | complete providers versus owned actual route stages | Compatible full source/cloud/storage/link/carriage/CPE rental/installation providers replace included own capital/energy/software/utilities/transport/EOL stages once with native quantities and actual fulfilled function independently evidenced. Satellite full scope requires assigned manufacture/launch/in-orbit/space end fate plus ground uplink/downlink/antenna/energy/EOL or documented excluded own stages; missing space/launch/ground scope explicit, never complete from MHz h. Actual owned transmitter/headend/cable/optical/antenna/router/CPE assets only when operated or excluded from provider scope. Complete providers are resource evidence for already fulfilled support, not future support completion. All cards are conditional candidate exchanges, not an exhaustive bill. Add every actual omitted route-specific asset/material/chemical/waste/emission as an atomic exchange, including owned spacecraft manufacture/launch/in-orbit/end-fate stages when no compatible full satellite provider covers them; missing stages block a complete lifecycle claim. | `itu-l1410-2024` |
| `boundary_physical` | native balances and all actual releases | Retain actual initial capital deployment versus direct operating repair and coherent calendar-stock/evidenced-life accounting. Same asset/stage model EOL versus actual-period disposal alternative, not added. Every water term common component kg via native solution kg×f_water OR volume×rho×f_water once; wastewater external-treatment output native full solution kg, material/food/stock water transfer not evaporation. Whole equipment/store refrigerant precharge embedded in LCI stock only, contained export not also separate recovered product/waste; internal transfers cancel. Every actual emission including unauthorized/accidental enters inventory regardless compliance; unknown amount/medium/residual not zero/vapour/freshwater. | `itu-l1410-2024`; `epa-refrigerant-2020` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `creation` | Conditional original programme creation and increments | conditional | Actual own source creation/increment stages not included in compatible acquired programme lifecycle | Foreground or compatible whole provider lifecycle | per reference flow |
| `preparation` | Specific programme acquisition, preparation and access control | required | Actual source rights/version, ingest, encoding, scheduling, authorization, technical support and holding | Foreground or compatible whole provider lifecycle | per reference flow |
| `distribution` | Actual cable, satellite or terrestrial home distribution | required | Actual required distribution/conditional access chain or compatible complete suppliers, route-specific physical assets conditional | Foreground or compatible whole provider lifecycle | per reference flow |
| `home` | Household reception, decoding and actual PPV capability | required | Actually required household enabling chain and complete specific-programme quality/window/closure evidence | Foreground or compatible whole provider lifecycle | per reference flow |
| `facilities` | Sites, power, maintenance and physical balances | conditional | Actual attributable own facilities/utilities outside compatible complete provider lifecycle | Foreground or compatible whole provider lifecycle | per reference flow |
| `retirement` | Matched physical assets and material fate | required | Actual model lifecycle stages or actual-period fates with consistent manufacture/use history | Foreground or compatible whole provider lifecycle | per reference flow |

### Process: Conditional original programme creation and increments (`creation`)

#### Inputs

##### Product flows

###### Television programme development electricity (`development_electricity`)

Actual AC end-use only in this stage: Conditional original programme creation and increments, in its actual historic-source or selected-service calendar window, including attributed idle/ready/standby/cooling/power losses once; reconcile stage and full-site meters and full suppliers; calc_energy.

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

###### Television studio and location production electricity (`production_electricity`)

Actual AC end-use only in this stage: Conditional original programme creation and increments, in its actual historic-source or selected-service calendar window, including attributed idle/ready/standby/cooling/power losses once; reconcile stage and full-site meters and full suppliers; calc_energy.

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

###### PPV service camera body (`production_camera`)

Actual distinct camera bodies for multicamera/studio/location/live production; contained phone/assembly components not counted again. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV service camera body
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### PPV service microphone (`microphone`)

Actual sound capture microphone, independent of complete embedded assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV service microphone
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

###### PPV service LED luminaire (`led_light`)

Actual LED route only, not replacement of other lighting by assumed savings. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV service LED luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Uncoated paper for PPV service documents (`script_paper`)

Actual script/call-sheet/research paper mass, not universal paper per minute. Actual net physical quantity and once-only reuse/production share; calc_materials.

- Selected flow: Uncoated paper for PPV service documents
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3367-2014`

###### Television postproduction electricity (`post_electricity`)

Actual AC end-use only in this stage: Conditional original programme creation and increments, in its actual historic-source or selected-service calendar window, including attributed idle/ready/standby/cooling/power losses once; reconcile stage and full-site meters and full suppliers; calc_energy.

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

###### PPV service catering meal service (`catering_meal`)

Actual specified meal recipe/service and native served/ordered meal scope, including actual unused/food-waste coverage; no universal catering per programme minute; calc_suppliers.

- Selected flow: PPV service catering meal service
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

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Specific programme acquisition, preparation and access control (`preparation`)

#### Inputs

##### Product flows

###### PPV programme preparation and access-control electricity (`preparation_electricity`)

Actual AC end-use only in this stage: Specific programme acquisition, preparation and access control, in its actual historic-source or selected-service calendar window, including attributed idle/ready/standby/cooling/power losses once; reconcile stage and full-site meters and full suppliers; calc_energy.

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
  - Lower: min(H_preparation_electricity)
  - Upper: max(H_preparation_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for preparation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### PPV programme entitlement-control server (`rights_server`)

Actual physical access-control server outside full supplier scope, shared roles not one server per entitlement. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV programme entitlement-control server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### PPV programme preparation workstation (`preparation_workstation`)

Actual content/rights/QC computer and share, not a copy of the same own creation workstation. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV programme preparation workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### PPV programme encoder (`encoder`)

Actual configured separate encoder; native programme version/quality and included assembly scope. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV programme encoder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### PPV programme origin storage server (`origin_server`)

Actual origin/master/metadata server and retained idle calendar baseline. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV programme origin storage server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### PPV programme solid-state storage drive (`storage_drive`)

Actual physically separate drive outside complete server/provider assembly. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV programme solid-state storage drive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Radio programme source supplied for home PPV (`radio_programme`)

Actual named programme/base/version/rights and full historical original lifecycle assigned to real PPV use pool; not new original per subscriber; calc_content.

- Selected flow: Radio programme source supplied for home PPV
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Television programme source supplied for home PPV (`tv_programme`)

Actual movie/event/other specific television programme/version and rights with compatible historical creation coverage versus disjoint own creation; calc_content.

- Selected flow: Television programme source supplied for home PPV
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### PPV programme hosted storage service (`hosted_storage`)

Actual native reserved/used GB and real provider calendar-month fraction, replication/quality and full storage lifecycle or explicit gaps; zero access retains baseline; calc_suppliers.

- Selected flow: PPV programme hosted storage service
- Flow property / unit: Storage capacity-time / GB month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### PPV access-control compute reservation service (`cloud_compute`)

Actual specified vCPU/instance capacity and reserved hours, full energy/capital/cooling/software support coverage mapped or gaps; actual access fulfilment separate; calc_suppliers.

- Selected flow: PPV access-control compute reservation service
- Flow property / unit: vCPU reservation duration / vCPU h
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
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: vCPU h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual cable, satellite or terrestrial home distribution (`distribution`)

#### Inputs

##### Product flows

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
- Sources: `itu-l1410-2024`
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

This card covers only the actual analogue/digital cable headend modulator assembly and delivered signal interface. Required household reception/decryption remains within this PCR's overall capability boundary and is inventoried once under home or a compatible complete provider, regardless of this modulator supplier's scope. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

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
- Sources: `itu-l1410-2024`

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

###### Home PPV distribution network electricity (`network_electricity`)

Actual AC end-use only in this stage: Actual cable, satellite or terrestrial home distribution, in its actual historic-source or selected-service calendar window, including attributed idle/ready/standby/cooling/power losses once; reconcile stage and full-site meters and full suppliers; calc_energy.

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
  - Lower: min(H_network_electricity)
  - Upper: max(H_network_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for network_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Home PPV distribution router (`distribution_router`)

Actual physical router count/configuration outside full network provider, not GB, logical route or one per programme. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV distribution router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV edge cache server (`edge_server`)

Actual physical edge server and full cache fill/holding/idle/retry workload, not a server per copy. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV edge cache server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV data transit service (`delivery_transit`)

Actual native protocol-layer up/down GB including retry, failed, signalling/cache/replica traffic and supplier lifecycle scope. GB not physical router count or programme capability proof; fixed reservation separately retained or whole supplier coverage once; calc_suppliers.

- Selected flow: Home PPV data transit service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Home PPV distribution link reservation service (`link_reservation`)

Actual endpoints/bandwidth/quality and reserved h including zero traffic; disjoint full link lifecycle or fixed-capacity component versus variable traffic, never whole LCI twice; calc_suppliers.

- Selected flow: Home PPV distribution link reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Household reception, decoding and actual PPV capability (`home`)

#### Inputs

##### Product flows

###### Home PPV enabling reception equipment electricity (`home_electricity`)

Actual AC end-use only in this stage: Household reception, decoding and actual PPV capability, in its actual historic-source or selected-service calendar window, including attributed idle/ready/standby/cooling/power losses once; reconcile stage and full-site meters and full suppliers; calc_energy.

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
  - Lower: min(H_home_electricity)
  - Upper: max(H_home_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for home_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Home PPV conditional-access set-top box (`set_top_box`)

Actual required household decoder/receiver lifecycle and standby/reservation share, outside full rental/supplier scope; integrated TV assembly not repeated. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV conditional-access set-top box
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV residential gateway (`home_gateway`)

Actual required separate home gateway and baseline across all services, not a gateway per PPV. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV residential gateway
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV receiving parabolic antenna (`home_dish`)

Only actual required household satellite dish outside complete subscription/rental/installation supplier lifecycle; upstream ground dish distinct. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV receiving parabolic antenna
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV terrestrial receiving antenna (`home_antenna`)

Actual required separate terrestrial receiving antenna, no assumption for cable/satellite route. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV terrestrial receiving antenna
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV conditional-access smart card (`access_card`)

Actual independent physical card and reuse/life, not logical authorization count. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV conditional-access smart card
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV coaxial receiving cable (`home_coax`)

Actual installed physical cable metres/configuration, measured mass bridge; not a GB exchange. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV coaxial receiving cable
- Flow property / unit: Physical cable length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Home PPV receiving display (`home_display`)

Only actual required display/receiver resources included in declared technical ability-to-view endpoint, including attributable ready/standby/technical checks; no assumed completed human viewing or universal screen/time. Optional autonomous viewing extension separately modelled, no overlap. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Home PPV receiving display
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Home programme pay-per-view capability, declared specific programme profile (`ppv_service`)

Exactly one actual fulfilled household specific-programme ability-to-view service for its declared scheduled programme or finite access window, quality/rights/endpoint and mandatory support. Payment, prepaid future rights or access-control metadata alone is not output; neither is human viewing; calc_function.

- Selected flow: Home programme pay-per-view capability, declared specific programme profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_function`
- Sources: `unsd-cpc3-2025`; `etsi-en300468-2025`

##### Waste flows

##### Elementary flows

### Process: Sites, power, maintenance and physical balances (`facilities`)

#### Inputs

##### Product flows

###### Structural steel for PPV service facilities (`site_steel`)

Actual facility structural net stock; whole building/studio supply versus components mapped once. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Structural steel for PPV service facilities
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for PPV service foundations (`site_concrete`)

Actual attributable foundation stock and covered construction phases. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: Concrete for PPV service foundations
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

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
- Sources: `itu-l1410-2024`

###### PPV service water chiller (`production_chiller`)

Actual separate chiller outside complete premises/provider lifecycle and charge coverage. Use actual stock/calendar-window intersections and evidenced life; calc_assets.

- Selected flow: PPV service water chiller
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
  - Lower: min(H_production_chiller)
  - Upper: max(H_production_chiller)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_chiller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hot-water district heat for PPV service (`purchased_heat`)

Actual purchased heat/interface/temperature and supplier lifecycle; not also own boiler fuel; calc_utilities.

- Selected flow: Hot-water district heat for PPV service
- Flow property / unit: Energy / MJ
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_heat)
  - Upper: max(H_purchased_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas fuel for PPV service (`natural_gas`)

Actual evidenced natural-gas mass; if original volume, actual temperature/pressure/composition density conversion once; calc_utilities.

- Selected flow: Natural gas fuel for PPV service
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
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
- Sources: `itu-l1410-2024`

###### Diesel fuel for PPV service generator and own vehicles (`production_diesel`)

One actual diesel exchange with disjoint generator/own-vehicle fuel balances; full transport or generated-electricity supplier inputs replace included fuel once; calc_utilities.

- Selected flow: Diesel fuel for PPV service generator and own vehicles
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_diesel)
  - Upper: max(H_production_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for non-cooling PPV service use (`sanitary_water`)

Actual sanitation/cleaning/conservation water excluding cooling and provider-covered input; full/submeter reconciliation; calc_water.

- Selected flow: Tap water for non-cooling PPV service use
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_water)
  - Upper: max(H_sanitary_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for PPV service cooling (`cooling_water`)

Actual external makeup solution and evidenced water fraction; calc_cooling.

- Selected flow: Tap water for PPV service cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`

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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_product)
  - Upper: max(H_r134a_product)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_product
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### PPV service sanitary wastewater to external treatment (`sanitary_wastewater`)

Actual characterized full wastewater solution sent externally as waste output/transfer; not direct environmental discharge or assumed all inlet water; calc_water.

- Selected flow: PPV service sanitary wastewater to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`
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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Water vapour to air from non-cooling PPV service use (`noncooling_vapour`)

Only actual evidenced non-cooling evaporation to air. Material-contained water is a separate stock/transfer in cp_water/calc_water, not vapour unless it actually evaporates; calc_water.

- Selected flow: Water vapour to air from non-cooling PPV service use
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`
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
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_combustion_co2)
  - Upper: max(H_combustion_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for combustion_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water vapour to air from PPV service cooling (`water_vapour`)

Only actual evidenced evaporation water to air, no liquid drift/contained-water transfer mixed; calc_cooling.

- Selected flow: Water vapour to air from PPV service cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`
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
- Sources: `itu-l1410-2024`; `epa-refrigerant-2020`

### Process: Matched physical assets and material fate (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired television scriptwriting workstation to external treatment (`retired_writer_workstation`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired television scriptwriting workstation to external treatment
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

###### Retired PPV service camera body to external treatment (`retired_production_camera`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV service camera body to external treatment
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

###### Retired PPV service microphone to external treatment (`retired_microphone`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV service microphone to external treatment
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

###### Retired television location sound recorder to external treatment (`retired_sound_recorder`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired television location sound recorder to external treatment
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

###### Retired PPV service LED luminaire to external treatment (`retired_led_light`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV service LED luminaire to external treatment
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

###### Retired television editing workstation to external treatment (`retired_edit_workstation`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired television editing workstation to external treatment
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

###### Retired PPV programme entitlement-control server to external treatment (`retired_rights_server`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV programme entitlement-control server to external treatment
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
  - Lower: min(H_retired_rights_server)
  - Upper: max(H_retired_rights_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_rights_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired PPV programme preparation workstation to external treatment (`retired_preparation_workstation`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV programme preparation workstation to external treatment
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
  - Lower: min(H_retired_preparation_workstation)
  - Upper: max(H_retired_preparation_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_preparation_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired PPV programme encoder to external treatment (`retired_encoder`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV programme encoder to external treatment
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
  - Lower: min(H_retired_encoder)
  - Upper: max(H_retired_encoder)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_encoder
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired PPV programme origin storage server to external treatment (`retired_origin_server`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV programme origin storage server to external treatment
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
  - Lower: min(H_retired_origin_server)
  - Upper: max(H_retired_origin_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_origin_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired PPV programme solid-state storage drive to external treatment (`retired_storage_drive`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV programme solid-state storage drive to external treatment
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

###### Retired AM radio broadcast transmitter to external treatment (`retired_am_transmitter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired AM radio broadcast transmitter to external treatment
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

###### Retired FM radio broadcast transmitter to external treatment (`retired_fm_transmitter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired FM radio broadcast transmitter to external treatment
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

###### Retired digital radio broadcast transmitter to external treatment (`retired_digital_radio_transmitter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired digital radio broadcast transmitter to external treatment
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

###### Retired analogue television broadcast transmitter to external treatment (`retired_analogue_tv_transmitter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired analogue television broadcast transmitter to external treatment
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

###### Retired digital terrestrial television transmitter to external treatment (`retired_digital_tv_transmitter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired digital terrestrial television transmitter to external treatment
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

###### Retired AM radio mast radiator to external treatment (`retired_am_mast`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired AM radio mast radiator to external treatment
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

###### Retired VHF-UHF broadcast panel antenna to external treatment (`retired_panel_antenna`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired VHF-UHF broadcast panel antenna to external treatment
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

###### Retired broadcast radio-frequency bandpass filter to external treatment (`retired_rf_filter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired broadcast radio-frequency bandpass filter to external treatment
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

###### Retired broadcast contribution microwave relay unit to external treatment (`retired_microwave_relay`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired broadcast contribution microwave relay unit to external treatment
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

###### Retired broadcast satellite uplink high-power amplifier to external treatment (`retired_satellite_hpa`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired broadcast satellite uplink high-power amplifier to external treatment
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

###### Retired broadcast satellite ground-station parabolic antenna to external treatment (`retired_satellite_dish`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired broadcast satellite ground-station parabolic antenna to external treatment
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

###### Retired satellite broadcast integrated receiver-decoder to external treatment (`retired_satellite_ird`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired satellite broadcast integrated receiver-decoder to external treatment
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

###### Retired cable television headend RF modulator to external treatment (`retired_cable_modulator`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired cable television headend RF modulator to external treatment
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

###### Retired broadcast fibre-optic transmission unit to external treatment (`retired_optical_transmitter`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired broadcast fibre-optic transmission unit to external treatment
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

###### Retired coaxial radio-frequency broadcast feeder cable to external treatment (`retired_rf_feeder`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired coaxial radio-frequency broadcast feeder cable to external treatment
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

###### Retired optical fibre cable for broadcast transport to external treatment (`retired_broadcast_fibre`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired optical fibre cable for broadcast transport to external treatment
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

###### Retired home PPV distribution router to external treatment (`retired_distribution_router`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV distribution router to external treatment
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
  - Lower: min(H_retired_distribution_router)
  - Upper: max(H_retired_distribution_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_distribution_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV edge cache server to external treatment (`retired_edge_server`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV edge cache server to external treatment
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
  - Lower: min(H_retired_edge_server)
  - Upper: max(H_retired_edge_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_edge_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV conditional-access set-top box to external treatment (`retired_set_top_box`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV conditional-access set-top box to external treatment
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
  - Lower: min(H_retired_set_top_box)
  - Upper: max(H_retired_set_top_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_set_top_box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV residential gateway to external treatment (`retired_home_gateway`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV residential gateway to external treatment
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
  - Lower: min(H_retired_home_gateway)
  - Upper: max(H_retired_home_gateway)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_home_gateway
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV receiving parabolic antenna to external treatment (`retired_home_dish`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV receiving parabolic antenna to external treatment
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
  - Lower: min(H_retired_home_dish)
  - Upper: max(H_retired_home_dish)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_home_dish
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV terrestrial receiving antenna to external treatment (`retired_home_antenna`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV terrestrial receiving antenna to external treatment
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
  - Lower: min(H_retired_home_antenna)
  - Upper: max(H_retired_home_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_home_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV conditional-access smart card to external treatment (`retired_access_card`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV conditional-access smart card to external treatment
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
  - Lower: min(H_retired_access_card)
  - Upper: max(H_retired_access_card)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_access_card
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV coaxial receiving cable to external treatment (`retired_home_coax`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV coaxial receiving cable to external treatment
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
  - Lower: min(H_retired_home_coax)
  - Upper: max(H_retired_home_coax)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_home_coax
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired home PPV receiving display to external treatment (`retired_home_display`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired home PPV receiving display to external treatment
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
  - Lower: min(H_retired_home_display)
  - Upper: max(H_retired_home_display)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_home_display
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired structural steel for PPV service facilities to external treatment (`retired_site_steel`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired structural steel for PPV service facilities to external treatment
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

###### Retired concrete for PPV service foundations to external treatment (`retired_site_concrete`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired concrete for PPV service foundations to external treatment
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

###### Retired stationary lead-acid production backup battery to external treatment (`retired_backup_battery`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired stationary lead-acid production backup battery to external treatment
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

###### Retired PPV service water chiller to external treatment (`retired_production_chiller`)

Actual specific physical asset/assembly, measured configuration mass and fate; model calendar EOL versus actual-period disposal are alternative modes for the same asset/stage, never added; calc_retirement.

- Selected flow: Retired PPV service water chiller to external treatment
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

###### Waste uncoated programme production paper (`waste_paper`)

Actual specific paper waste from stock balance and measured outgoing kg, not all purchased input assumed waste; calc_materials.

- Selected flow: Waste uncoated programme production paper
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

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_source` | original creation and real PPV content reuse | Direct actual source/stage records first; build full original/increment Y_c histories before finite content reuse across all real beneficiaries/other/residual. Distinct original/lineup/broadcast/basic/discretionary/PPV outputs have disjoint stage/resource assignment; no full original each PPV, no ungrounded future reuse. Physical asset and content shares distinct once each. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_shared` | whole basic/discretionary/PPV calendar pool | Direct metering before justified physical/reservation/capacity/time allocation; complete mutually exclusive pools and all actual functions/unfinished/residual keys conserve1. All idle/holding/cache/standby/failed/preload/reserved baseline assigned before D even no viewing. Native full provider package OR disjoint fixed/variable parts, not both whole LCI; never whole basic package per PPV or all capital in each tier. Missing material pool unresolved. | `itu-l1410-2024` |
| `allocation_assets` | calendar stock, logistics and physical fate | Actual changing stock/calendar intersections and evidenced life with native count/length/mass bridges; initial capital logistics on matched capital basis, actual operating maintenance direct. Same physical asset/stage model EOL and actual disposal are coherent alternatives never added, whole assemblies versus parts mutually exclusive; actual reuse/retained/waste/unknown fates reconcile. No automatic avoided production/recycling or baseline-zero credits. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | preparation; distribution; home | specific programme actual home capability and closure | Dated original contracts, physical logs and calibrated records | programme/movie/event/version/rights and extra PPV fee versus basic/discretionary package; household endpoint and required decoding/reception; scheduled or finite-window profile; actual start/end/calendar/timezone/DST; quality thresholds/availability/outages/restoration/support; all admitted outcomes/terminals; P/W/C/D; measured/modelled/sampled/gaps | Verify actual ability to receive/decrypt/view the specified programme at contracted quality throughout promised window with delivery/QC/outage/support evidence, not just payment/grant/metadata or actual human watching. Complete cohorts all actual member terminals and mandatory support fulfilled; cutoff/open partial. calc_function. | Item(s); s; h; actual calendar time | each event/stock change and complete actual calendar reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_content` | creation; preparation | full historical programme creation and finite real reuse | Dated original contracts, physical logs and calibrated records | source/programme/base/increment/version/rights; native count/seconds; actual historical Y_c; original energy/stock/mass/life/material/travel/EOL B_w/B_v; complete real beneficiaries/residual and one source versus physical share; acquired whole versus own stage coverage | Construct full actual historical creation inventory before finite conserved reuse; existing/old/free programme not zero, no imagined future sales; native rights/lifecycle compatible. calc_content. | Item(s); source s; actual native units | each event/stock change and complete actual calendar reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_assets` | creation; preparation; distribution; home; facilities | physical stock and calendar capital | asset/cohort and deployment/BOM/life records | asset/model/assembly/chemistry; actual count/net kg/physical cable m; stock/date changes/source-production or observation window intersections; calendar life; embedded provider/OB/camera parts; every resource/function share | Use stock slices and in-service calendar time including idle/off/sleep within the relevant real source or service window, not powered hours or historical total age. Evidence physical life, assembly scope and historical reuse, not financial depreciation. Full package and same embedded part are mutually exclusive; missing life/stock/history remains gap. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_assets. | Item(s); kg; m; calendar time | each stock/deployment change and source/observation period | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_materials` | creation; retirement | paper, sets, costumes, paint and waste | procurement/stock/reuse and measured waste records | specific material/grade/composition; opening/purchases/embedded supply/closing/retained/reused/external waste/product outputs; measured net kg/density if volume; all actual project/material shares and complete supply scope | Reconcile actual material stock/flows, not paper/set/costume mass per minute. For durable/reused sets establish distinct item/cohort manufacturing inventory and evidenced calendar/service allocation, not full new production every appearance or free reuse. Keep incurred preparation/offcuts/failed takes, embodied stock water distinct from evaporation; specific fates measured. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_materials. | kg; actual native units | each receipt/use/reuse/disposal and period stock reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_energy` | creation; preparation; distribution; home; facilities | actual electricity and full calendar pools | calibrated meters/submeters/mode and provider records | meter boundary/window/voltage/geography/mix; intervals/kWh or measured W×h; idle/standby/lighting/cooling/losses; grid/generator/provider coverage; all production/other/unresolved shares | Reconcile total/submeter disjoint intervals and all production/holding calendar pools, historical creation before reuse versus current operation. Nameplate/peak watts not average consumption. Assigned idle/reservation baseline enters numerator, not erased by zero shooting/traffic; generator fuel versus generated-electricity supply mutually exclusive. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_energy. | kWh; W; h | continuous/interval capture and complete period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_suppliers` | creation; preparation; distribution | native supplier services and reserved baseline | contracts/native usage/reservation and supplier lifecycle records | location area/h; meals/recipe/waste; room nights/occupancy; VFX frames/task/quality; mixed minutes; specified vCPU capacity/h; storage GB/actual month/replicas; data interface/up/down/retry; link endpoint/bandwidth/h; fulfilled scope/idle/fixed-variable and lifecycle coverage; terrestrial/cable channel h and signal endpoint/coverage; satellite orbit/beam/MHz h, assigned space manufacture/launch/in-orbit/end fate and ground scope; whole provider versus own components; actual channel h/MHz h/native GB/h reservation and physical stage coverage including satellite manufacture/launch/space end/ground | Collect native actual contracted quantity and fulfilled functions. Reserve capacity/time survives zero use; choose complete compatible package OR evidenced mutually exclusive fixed-baseline/variable components, not zero GB as all network resources. Match native supplier functional unit and full energy/capital/EOL/utility coverage before replacing own cards once; no assumed equivalence or expense conversion. Broadcast channel/carrier/satellite reservation has specified bandwidth/beam/footprint/quality and all baseline; supplier data lacking launch/space/ground/EOL remains incomplete rather than presumed from a service-unit label. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_suppliers. | native meal; room-night; frame; min; m2 h; vCPU h; GB month; GB; h | each job/contract/reservation/use and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_transport` | creation; distribution; home; facilities | actual crew, production and asset logistics | itinerary/occupancy/cargo and lifecycle-stage records | passenger/vehicle mode/class/route/km/occupancy/purpose; capital initial dispatch/cohort, operating travel/repair dates, actual recovery/EOL mode; included vehicle/fuel/packaging/provider scope | Map actual routes and native passenger-km versus vehicle-km, not automatic one trip per original/minute. Capital initial delivery/deployment follows associated stock/cohort/window/life, annual actual operational crew/location/repair events enter directly without second amortisation; recovery follows selected asset EOL mode. Whole travel/vehicle supplier lifecycle excludes embedded own fuel/capital once. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_transport. | passenger-km; vehicle-km; kg km if specified | each actual trip and stage/cohort reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_utilities` | facilities | fuels, heat and combustion | supplier heat, fuel stock and emissions records | carrier/site/interface; opening/purchase/closing fuel; own vehicle/generator/boiler use; original volume/temperature/pressure/composition/density; heat MJ; carbon/oxidation/retention; measured pollutants/media and all shares Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings.  Record carbon origin per fuel lot, capture by source, net stack CO2 and the evidenced fossil share of net emissions for the same interval. | Retain actual fuels/heat and disjoint routes, no fixed diesel/production-minute or generator efficiency. Convert actual volume to mass once with evidenced finite positive density. Direct emissions measured or evidenced species-specific carbon/oxidation balance, not all purchases as combustion; additional pollutants require separate actual cards and medium. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_utilities. | kg; m3; MJ | each stock/use and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_water` | facilities | non-cooling water and external waste transfer | whole/submeter, solution/composition and stock records | non-overlapping subsystem inlet/outlet/stock; original m3/solution kg, actual temperature/density/water fraction; mains/material-contained/reused inputs; complete external wastewater solution kg, actual vapour/material transfers/direct release/pollutants/medium; every stock/outlet common component-water kg; native solution kg or m3, rho, f_water; water in material/food/product/waste/stock transfers | Convert m3 once using evidenced finite positive density to solution kg, then evidenced water fraction[0,1] to component kg. Sanitary wastewater remains full solution kg as waste output/transfer to external treatment. Material-bound water remains separate stock/transfer, not vapour unless actual evaporation. Reconcile whole/subsystem cooling/provider coverage, all actual releases regardless permission; unknown quantity/medium remains gap not zero/freshwater. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_water. Native solution mass×f_water or volume×rho×f_water once, external treatment native full solution kg, unknown residual not evaporation. | kg; m3 | each actual transfer and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_cooling` | facilities | cooling water and R134a whole stock | meters/chemical charging/recovery and equipment records | water original m3/solution kg/actual temperature-density/water fraction; external makeup, stock, vapour/drift/contained/direct/external treatment; R134a equipment+store opening/closing, bulk/contained incoming, contained export, separate usable/waste recovery, internal transfers and air loss; supplier/precharge coverage; every stock/outlet common component-water kg; native solution kg or m3, rho, f_water; water in material/food/product/waste/stock transfers | All water-balance terms component kg, volume converted once by actual finite positive density and evidenced fraction[0,1]; waste treatment transfer uses full solution kg. Vapour/liquid drift/direct recipient medium/pollutants distinct, actual permission irrelevant to inventory. Whole refrigerant stock includes contained equipment and stores; factory precharge covered by equipment LCI is stock only, not second bulk purchase; contained export and separately recovered product/waste mutually exclusive, internal recovery cancels. Unknown leakage/fates do not pass by setting zero. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_cooling. Native solution mass×f_water or volume×rho×f_water once, external treatment native full solution kg, unknown residual not evaporation. | kg; m3 | each charge/stock/recovery/release and period balance | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |
| `cp_retirement` | retirement | physical fate and native mass bridge | dated stock/BOM and weighed treatment/reuse records | matching asset/cohort/stage/count/physical m/net kg; actual kg/item or kg/m with measured tare/assembly scope; calendar T/L; fate fractions/reused/retained/unknown; treatment technology/location; model versus actual-period mode and transport coverage | Count×measured kg/item, physical cable m×measured kg/m, native steel/concrete/battery kg directly OR net outgoing weighing, mutually exclusive. No invented per-device mass. Model EOL uses matched stock mass×observed calendar T/L and specific external-treatment fraction OR actual dated disposal events with coherent manufacture/use allocation; same asset/stage never both. Removed components and complete assemblies exclusive, reusables and unknown not assumed waste/credit. Actual household PPV context and disjoint basic/discretionary/PPV full calendar pools. calc_retirement. | kg; Item(s); m; calendar time | each actual stock/fate event and period reconciliation | True historic source and selected complete-cohort/observation/support windows, all carryover and samples/gaps explicit | All selected household programmes/windows/routes and own/provider creation/preparation/distribution/home enabling/sites; actual viewers not inferred | per reference flow | Original contracts/production/QC/fulfilment ledgers, calibrated physical records, complete pools/provider/stock/native unit reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | ppv_service | Select homogeneous scheduled-programme or finite-access-window profile and match numerator N. D counts unique actual fulfilled household-specific programme capabilities: contract/rights plus compatible required home delivery/decryption/quality available over the actual promised window and required restoration/make-good/support closed. No prepayment, future grant, metadata/CAT/HTTP success, scheduled transmission, refund alone or measured viewing required as substitute. Real unused but actually provided capability can qualify; failed/unprovided/partially unavailable outcomes remain resources and separately classified, not nominal successes. Complete admitted cohort C includes all outcomes with true member terminal and required actual fulfilment across their full lives; D only fulfilled members. Partial same-W throughput N_W/D_completed,W is labelled partial with opening/closing in-progress, historic content and later support bridge; never W-only N divided by multi-period D. q_service=1Item(s) fixed; each assigned resource divided once by chosen D. Zero D retains inventory, no intensity. | cp_function | fixed1Item(s) and matched capability D | `unsd-cpc3-2025`; `etsi-en300468-2025` |
| `calc_content` | radio_programme; tv_programme; acquired sources; own creation | First establish B_w and each B_v in true historical creation windows Y_c, including full original energy, dated physical stock/calendar manufacture/initial transport/model EOL, materials and actual staff/operation resources. Then allocate B across finite evidenced real content uses/versions/subscribers/other/unfinished/residual beneficiaries with shares summing1; unknown residual retained and blocks complete claims if material, no invented future PPV or infinite life. Own physical resource share and content reuse share are different factors each once. Compatible full acquired programme/source replaces only covered own creation stage, not current preparation/distribution/home enabling. Source input count/seconds retains actual rights/quality, never original recreated per PPV or zero old/free content. q=assigned source/creation contribution/D once; not current window-only creation divided by all historical uses. | cp_content; cp_assets; cp_function | assigned content contribution per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_assets` | all cp_assets rows | For each stock slice j in the relevant real source-production window or selected full-cohort/W period, Q_equiv=sum native stock n_j×T_j/L_j×resource share_j. T_j is in-service calendar intersection with that window, including idle/off; L_j same time unit, not historical age or powered hours. Changed stock sliced. Historical B_w/B_v asset inventory built before separate content share; current holding assets use their own matched window, not full source plus current duplicate. Native item, kg and physical cable m remain distinct. Calendar life, n/T and actual source coverage evidenced; q=Q_equiv/D after any distinct work share once. | cp_assets; cp_content; cp_function | native capital equivalent per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_materials` | specific paper/set/costume/paint inputs and waste | Reconcile opening+external input=closing+retained/external reusable product+specific external waste+actual emissions/other transfers in native mass/composition, internal reuse cancels. Single-use materials use actual consumed/incurred production share, not all purchases or only successful takes. Durable set/costume manufacturing capital uses evidenced stock/service life and full beneficiary coverage once, not a free reused set or new whole set per appearance; actual operational cleaning/repair/alteration separate. Each material/waste actual kg×one production/reuse share/D; complete supplier fabrication/waste stages replace covered own inputs once. Unknown fate/composition remains gap. | cp_materials; cp_content; cp_function | specific input/waste kg per reference flow | `ebu-tech3367-2014` |
| `calc_energy` | actual AC rows and all calendar pools | E_window=sum disjoint measured kWh or sum measured mean W×actual h/1000, including assigned lighting/IT/cooling/idle/power losses. Separate historical source energy before B allocation, complete cohort resources, or same-W throughput current energy with bridge; no current-only meter divided by multi-period D. For each complete calendar pool p, a_p=selected evidenced weight/sum all beneficiary+other+unfinished/residual weights; sum a=1, include assigned fixed baseline before D. q=sum(E_p×a_p)/D, no double source/content or facility/PUE/generator/provider factor, no nameplate or EBU savings as measured power. | cp_energy; cp_content; cp_function | kWh per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_suppliers` | native contracted service rows | Use actual compatible native q: specified m2×reserved h; actual meal count; actual room nights; accepted/failed VFX frame work and mix minutes; specified vCPU capacity×reserved h; GB×actual provider month fraction; actual protocol-layer GB; link reserved h/quality. q_attributed=q×one matched share/D, with actual fixed reservation retained at zero variable usage. Full link/package OR evidenced disjoint fixed-capacity and variable-traffic resource components, not both whole lifecycles. Do not convert unlike native functions by unit label alone. Full supplier lifecycle replaces only included own capital/energy/utilities/transport/EOL once, actual fulfilment/quality independently evidenced. Broadcast native channel h=specified reserved channels×actual h; satellite MHz h=specified reserved bandwidth MHz×actual h with orbit/beam/coverage/quality, not capacity used as audience output. Complete provider lifecycle covers assigned spacecraft manufacture/launch/operation/end fate and ground feed/antenna/utilities/EOL or explicitly mapped excluded own ground stages. Launch/space/ground missing scope blocks full claim; no universal payload/launch factor or implicit per-MHz conversion. Actual channel h=reserved channel count×actual hours; satellite MHz h=specified reserved MHz×actual hours with orbit/beam/quality. Full satellite lifecycle includes assigned spacecraft manufacture/launch/in-orbit/end fate and ground feed/antenna/energy/EOL or mapped excluded own stages; missing stages explicit, no launch factor inferred. GB traffic, h link reservation and physical device counts are separate quantities; full supplier OR disjoint fixed/variable components, not whole lifecycle twice. | cp_suppliers; cp_function | native supplier quantity per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_transport` | crew and stage-matched asset logistics | Actual native passenger-km=sum persons×route km with class/purpose share, vehicle-km=sum real route km×vehicle/purpose share, never multiply a full vehicle service by passengers again. Initial capital deployment Q_initial×associated stock/cohort T/L×one resource share, and matched model recovery on that asset EOL basis OR actual dated recovery events in actual-fate mode. Actual production/crew/location/repair trips in relevant window enter directly, not amortised again. Complete transport lifecycle versus own vehicle/fuel excludes overlap; historical source trips enter B before content reuse. Sum assigned disjoint stages/D once. Actual household-specific PPV activation, correction and support visits in the matched service window are direct operating travel, not initial-capital deployment amortised again; any basic connection contribution shares the one underlying resource pool once. | cp_transport; cp_assets; cp_retirement; cp_function | native travel/logistics per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_utilities` | heat; natural gas; diesel; combustion_co2 | Consumed fuel=opening+actual external receipts-closing-other evidenced transfers - pre-combustion leakage and discard, matched to generator/vehicle/boiler actual scope; q_fuel=(attributed feed kg + attributed pre-combustion loss kg)/D, q_heat=actual MJ×share/D. Original fuel volume→kg once using evidenced actual density>0. For combustion_co2 use net fossil CO2 measured directly, or multiply mixed net stack CO2 by its evidenced net fossil share in [0,1]. Never use a fuel blend ratio as a proxy. Alternatively multiply the kg of fossil carbon actually oxidized to CO2 in burner feed by 44/12, excluding retained carbon and other carbon species, then subtract corresponding captured CO2 once. Do not deduct capture from net readings. Report biogenic CO2 separately. Assign each net release once and divide the attributed sum by D once. 44/12 is chemical mass stoichiometry not EBU/ITU factor. Other actual gases/particles need separate emission/medium cards; unknown not zero. Exclude fuel/heat embedded in complete providers, no generic generator efficiency. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | specific kg/MJ exchange per reference flow | `ebu-tech3367-2014` |
| `calc_water` | sanitary_water; sanitary_wastewater; noncooling_vapour | Use common water-component kg for every stock/input/output term in each disjoint non-cooling subsystem. Native solution kg×evidenced finite f_water[0,1] once, OR native m3×actual finite positive density rho kg/m3×f_water once; native kg not reconverted by rho. Opening component water+all external component-water inputs=closing+water in external treatment wastewater+actual vapour to air+water contained in materials/food/products/waste/inventory and other actual transfers/direct specified-compartment releases. Internal reuse cancels. Material/food/stock-contained water is transfer, not evaporation unless actual release to air. Unknown residual not vapour/zero/freshwater. Wastewater output to treatment retains native full solution kg, not only water component or assumed all inlet water; tap-water native quantity preserved. All quantities finite nonnegative; negative/unclosed balances or unknown units/medium block completeness. Assign actual disjoint native exchanges once then /D; calc_water. | cp_water; cp_function | specific water/solution kg per reference flow | `ebu-tech3367-2014` |
| `calc_cooling` | cooling water and R134a rows | Cooling water-component kg: opening+external makeup/other actual inputs=closing+water in treatment blowdown+vapour+liquid drift+direct specified-medium releases+other actual exports; internal reuse cancels. Original m3 converts once by evidenced finite positive actual density to solution kg, then evidenced fraction[0,1] to component-water kg; waste transfer full solution kg, pollutants separately. Whole R134a equipment+store stock: opening+external bulk+contained incoming=closing+contained export+separately recovered usable product+waste+actual air loss+other evidenced outlets. Equipment-LCI factory precharge enters contained stock only, not bulk purchase again; gas still in exported equipment cannot also be separate recovered product/waste. Internal recovery cancels; include unauthorized/accidental releases. Missing amount/medium/unclosed negative loss is unresolved not default zero. Each distinct actual exchange×one share/D. For every water term use common water-component kg: native solution kg×finite evidenced f_water[0,1] OR volume m3×actual finite positive rho×f_water once, including stock/blowdown/exports; native kg not converted twice, external-treatment output full native solution kg. Any material/food/product/waste/stock-contained water is a transfer, not vapour; unknown residual is never evaporation/zero/default medium. | cp_cooling; cp_function | specific kg water/chemical exchange per reference flow | `ebu-tech3367-2014`; `epa-refrigerant-2020` |
| `calc_retirement` | all retired_asset rows | Native stockmass: actual count×measured configuration-specific kg/item; physical cable m×measured kg/m; native steel/concrete/battery kg directly, OR measured net outgoing weighing, never sum these alternative bridges. Include actual assembly/tare/chemistry. Model lifecycle EOL Q_waste=sum stockmass_j×observed in-service calendar T_j/L_j×specific external-treatment fate fraction×resource share OR actual dated net disposal event kg×coherent assigned share in actual-period mode with matching manufacturing/use history. Same asset/stage model and actual disposal never add, failed/reused/retained/unknown fates reconcile, whole assembly versus removed parts exclusive. Recovery transport follows same mode. Historical source EOL enters B before content share; q=assigned kg/D once. | cp_retirement; cp_assets; cp_function | specific waste kg per reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_capability` | specific programme actual home ability, not payment/viewing | Keep whole analogue/digital cable/satellite/wireless PPV category and real additional-fee/specific programme context. Evidence actual home receive/decrypt/view capability throughout matched scheduled or finite window, rights/version/extent/quality/endpoint and required support. Payment/prepaid future licence/metadata/transport bytes not fulfilment, watching not inferred. Windows real calendar/timezone/DST, heterogeneous terms/qualities stratified. | Actual contracts, delivery/decryption/QC/outage/support and endpoint evidence |
| `quality_temporal` | true terminal cohorts, support and history | Complete all-member cohort resources match own fulfilled D and actual required support closure; all failed/refunded/cancelled/retried resources retained. Cutoff/open/unknown/forecast remains partial/scenario, full supplier LCI not actual fulfilment. Same-W mean W-only D with in-progress/history/later-support bridge. Original Y_c complete B before finite reuse, not current delivery window clipping. | Dated all-member outcome/support and historical production ledgers |
| `quality_balances` | conserved baseline pools and native physical flows | All basic/discretionary/PPV/other/unfinished/residual calendar and content shares reconcile before D. Native GB/h/device exchanges match exact cards/calculations; provider launch/space/ground gaps explicit, full versus own stages once. Stock/calendar life/mass/EOL modes reconcile. All water terms common component kg with evidenced fractions and one conversion; waste-treatment output full solution, stock/material transfer not vapour. Whole refrigerant stock and all actual releases traceable, unknown/negative/unclosed gaps block completeness. | Calibrated physical/native unit, full pool and supplier stage records |
| `quality_identity` | identity/source applicability and uncertainty | Official direct response names/property/group/units and exact local reuse receipts support only compatible identities, not PPV final product identity, new online authentication or scientific approval. UN meaning, ETSI conditional digital metadata, ITU ICT lifecycle, EBU production-only and EPA stock context limited; actual records and authored formulas distinct, measured/modelled/sampled/absent/missing disclosed, no universal energy/mass/life/viewing factor. | Exact official raw responses and scoped original source/foreground evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | fixed PPV service and actual capability | Require fixed1Item(s) with one specified homogeneous actual scheduled-programme or finite-window home capability profile, extra-fee/rights/programme/version/quality/endpoint/term and mandatory duties. D fulfilled capabilities, not payments/future rights/orders/metadata/GB/channel or household counts alone or actual completed viewing. Distinct profiles/terms/native functions not unconditionally converted. Actual unused but fully supplied capability allowed with evidence; failed/partial/refund-only not success. | `unsd-cpc3-2025`; `etsi-en300468-2025` |
| `validate_history` | all-member life, full calendar and source inventory | Full C all true member terminals/mandatory actual support closed and full-life N with own D, or labelled partial same-W N/D with in-progress/historical/later support bridge. Cutoff/forecast/LCI not fulfilled fact. True historical creation Y_c/B and physical source assets precede finite real reuse, not recreated per PPV. Complete pre/inter-request holding/idle/reserved pools conserved across basic/discretionary/PPV/all other/residual before D once; no imagined future outputs. | `itu-l1410-2024` |
| `validate_finite` | every quantity, share and denominator | All actual raw N/resource/stock quantities finite nonnegative; all shares/f_water/fates/carbon fractions finite[0,1] and full totals conserve. Every actually used positive normalization/collection count N_c, D, useful life L, allocation total, density rho, conversion divisor, kg/item/kg/m factor and actual window/calendar duration divisor finite strictly positive. Empty stock/window intersection T may be0; it is never a positive divisor. Zero output retains inventory, no zero intensity. Missing/nonfinite/negative/unclosed balance, zero/negative divisor or unsupported unit/function bridge blocks relevant complete claims and requires review, no invented defaults. | `itu-l1410-2024` |
| `validate_physical` | providers, calendar assets and actual releases | Native quantity/card/protocol/calculation concordance; whole provider versus own lifecycle stages once, including satellite manufacture/launch/space end/ground/energy or explicit gaps. Observed stock/life/native mass bridge and same-asset model EOL versus actual disposal never add. Common water-component kg for every balance term via native kg×f_water or m3×rho×f_water once, native wastewater external output full solution kg; materials/food/products/waste/stock carry water as transfer, only actual vapour to air evaporation. Whole R134a embedded precharge stock not duplicate purchase, contained equipment export not separate recovered product/waste; internal transfers cancel. Include actual accidental/unauthorized releases, unknown medium/quantity/residual not freshwater/zero/vapour; negative/unclosed balance fails relevant completeness. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fuel_draw | natural_gas; production_diesel | PCR-defined check. For natural gas and diesel separately, reconcile stock movements, supply, burner feed and pre-combustion losses on a common mass basis. Reject cross-fuel offsets and leave unexplained differences unresolved. |  |
| verify_fossil_origin | combustion_co2 | PCR check under calc_utilities. Reject unpartitioned mixed CO2 as fossil. Missing origin evidence leaves the fossil amount unresolved. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional actual household specific-programme PPV capability, one declared homogeneous scheduled or finite-window profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched programme/version/rights/extent/extra-fee/household endpoint, actual quality/term/closure and native resource/source/shared-pool boundary; scheduled and finite-window cohorts separately |
| excluded_use | Payment/prepaid grant/metadata/nominal capacity as actual service, inferred actual watching, whole basic/add-on package substitution, unconditional term/profile/route equivalence or universal per-view/GB/hour energy/mass/life factors |
| required_metadata | All reference qualifiers and capability/QC/outage/actual support/terminal records, real calendar and D/P/W/C/carryover, historical Y_c/B/finite reuse, all calendar base/add-on/PPV pools/residuals, native provider stage/space/ground gaps and physical stock/life/mass/fate/balances |
| required_quality_disclosure | Actual measured/modelled/sampled capability and partial/open/failed outcomes, no watching inference, full supplier resources not fulfilment evidence; historical content, full baseline and UUID/native physical gaps, asset model EOL distinct from actual support |
| update_trigger | Programme/version/rights/extent/extra-fee/profile/term/calendar/quality/endpoint/support, route/provider/source/reuse/shared allocation, observed stock/life/mass/fate or water/chemical change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444–445,8461–84634. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole home specific-programme additional-fee PPV meaning and analogue/digital cable/satellite/wireless parent context and neighbour categories, not actual access/viewing proof or numeric factors |
| etsi-en300468-2025 | standard | ETSI EN300468 V1.19.1(2025-02),§1 PDF10;§3.1 PDF14/16;§4 PDF20–21;§5.2.2 opening PDF30. https://www.etsi.org/deliver/etsi_en/300400_300499/300468/01.19.01_60/en_300468v011901p.pdf | Conditional DVB SI/service/bouquet/conditional access/delivery-system and PSI/CAT/PMT/BAT/SDT/EIT metadata context only. Does not define UN basic/add-on/PPV boundaries or prove actual capability/viewing, all-route conformity or energy/life/mass; authored PPV profiles require actual evidence |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Scoped ICT goods/network/service lifecycle/scenario/calendar and shared-resource allocation context only, not universal PPV/satellite factor or actual fulfilled capability/support. Full historical/cohort/pool/native physical formulas authored |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production–Overview,November2014,Scope/glossary and§§1–3.1 PDF5–8. https://tech.ebu.ch/docs/tech/tech3367.pdf | Conditional actual source radio/TV production activities/resources/monitoring only, explicitly excludes broadcasting/distribution; old emissions/savings/vehicle/light/life/paper cases rejected as universal factors |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition record context only; contained precharge/export/recovery and water-component formulas authored, default leakage/GWP not adopted |
