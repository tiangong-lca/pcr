---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.surface-surveying-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Surface surveying services

## 1. Scope and Applicability

This category covers gathering information on the shape, position and/or boundaries of the earth's surface for map preparation through transit, photogrammetric, hydrographic and other surface-survey methods; satellite data collection; and land surveying including property and boundary marking. Terrestrial observations/control, crewed or uncrewed aerial acquisition, hydrographic acquisition, satellite acquisition and physical marking are functional strata of the full category. No provider, brand, GNSS technique, office workflow or exemplar below limits the category. State which strata and combinations actually occur. [un-cpc3-2025]

Geological surface mapping/surveying within geological/geophysical consulting belongs to 83411; preparation and revision of maps using survey results/other maps/information belongs to 83422. A survey's necessary observation processing, quality control and information handover are included as contracted; separately purchased or bundled cartographic preparation needs an explicit nonoverlap boundary. Client construction, land development and later operation require their own goal/scope-appropriate study. Do not credit hypothetical avoided client impacts without a separately justified counterfactual/consequence assessment.

The detailed cards, ledgers and finite-event procedures below are authored candidate modelling policy and foreground collection requirements. UNSD establishes classification only. GHG Product Standard supports service function/quality/duration, transparent boundary/exclusions and allocation hierarchy, not a surveying recipe, default asset life, empirical resource amount, disposal mandate or full multi-impact compliance. No universal accuracy, resolution, duration, dose, mass, emissions factor, yield or lifetime is supplied. [ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.surface-surveying-services |
| classification_refs | CPC 3.0 83421 |
| covered_products | Transit/other terrestrial surface surveying; photogrammetric acquisition; hydrographic surveying; satellite data collection; property/land/boundary marking |
| excluded_products | Geological surface mapping/surveying 83411; separately scoped map preparation/revision 83422; client construction and operation; unrelated publishing |
| representative_product | One accepted topographic survey commission with actual observation, information handover and finite clarification; example only, also physical marking and other strata |
| production_route | Scope/control planning → actual surface acquisition → actual marking where contracted → processing/QC/handover → finite follow-up and waste settlement |
| market_state | Delivered defined surface-survey function, with actual controlled and purchased scope disclosed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the declared surface shape/position/boundary information or actual land/property/boundary marking function |
| How much | One accepted functionally specified commission; original compatible cohort Q accepted commissions |
| How well | Contract-defined accuracy, resolution, spatial coverage, datums, observation epoch, marking integrity and acceptance as applicable; no universal threshold |
| How long or cycle | Actual declared acquisition/delivery interval and finite follow-up end; no default service or asset life |
| reference_flow_link | survey_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted surface surveying commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | provider and contractual responsibility; terrestrial/aerial/hydrographic/satellite/physical marking stratum; shape/position/boundary function and intended information; survey extent or boundary length and marks; method and actual controlled/purchased scopes; horizontal datum and reference frame; vertical datum and tide/motion corrections where applicable; observation epoch and acquisition period; accuracy/resolution/coverage and acceptance evidence; deliverable and rights; geography and operating environment; original compatible cohort Q; failed/rework/idle responsibility and asset/stock histories; finite follow-up end and actual/pending versions |

Declare each required qualifier in the concrete foreground package. Count support provides counting only, not surface-survey product-flow identity; unverified UUIDs remain blank.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | survey_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Output exactly 1; original Q finite positive accepted compatible commissions. Allocate cohort responsibility before expansion and divide original Q once. Points/hectares/line-km/flight-hours are descriptors or drivers, never automatic interchangeable outputs. |
| measure_energy | plan_power; field_power; mark_power; processing_power; follow_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh ×3.6 = MJ; measured W × h /1000 = kWh, then ×3.6. Separate charging, stored battery energy and later discharge so one electricity input is not counted twice. |
| measure_mass | diesel; jet_fuel; steel_pin; timber_stake; concrete_marker; steel_waste; timber_waste; concrete_waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net weighing, exact grade and physical state; convert litres using actual compatible density/temperature. Newly discarded waste gross mass is distinct from carbon content, installed mass or nonwaste returns. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual scope/control/rights, existing observations, horizontal/vertical reference systems and opening asset, stock and custody histories |
| starting_condition_role | Collection baseline; not a burden-free or already-paid cut-off |
| product_classification_scope | CPC 3.0 83421 with all declared functional strata |
| recursive_input_rule | Purchased same-category acquisition is a separately scoped provider input. Pin its compatible supplier and inclusions, resolve reused source allocation and stop recursion at that verified boundary; never include its fuel/platform again. |
| upstream_dataset_requirement | Finite positive compatible native supplier reference S, actual configuration, method, geography, period, quality, rights and entry/exit scope; name/count support alone is insufficient. |
| disclosure | Actual/pending/uncovered acquisition, data reuse, resources, supplier inclusions, capital and shared overhead policy, original Q, stock/manufacture histories and finite duties |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_function | complete commission | Preserve all contracted strata, field/marine/airborne operations, marking and necessary processing/QC. Inventory examples are conditional; add every actual uncovered material, fuel, emission, travel/accommodation, water, cooling chemical, network/cloud or waste as a specific atomic card with an owned protocol. Unknown scope is a gap, not zero. | un-cpc3-2025; ghg-product-2011 |
| boundary_provider | purchased scope | Choose the actual controlled-resource boundary or purchased inclusive service for each portion. Satellite acquisition does not automatically charge the manufacture of an entire satellite, launch or ground station. Actual provider capital attribution requires evidence and compatible service S. Count support never establishes service identity. | ghg-product-2011 |
| boundary_client | client system | Separate surveying information/marks from client development, construction, later operation and unrelated map preparation/publication. Disclose shared boundaries and required interfaces; no automatic avoided-impact credit. | un-cpc3-2025; ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| plan | Scope/control planning | required | Actual contract, existing control and observation planning | foreground | same original Q; only deliver outputs 1 |
| acquire | Surface acquisition and mobilization | conditional | Actual terrestrial/aerial/hydrographic/satellite stratum; controlled and purchased portions distinguished | foreground | same original Q; only deliver outputs 1 |
| mark | Land/property/boundary marking | conditional | Actual physical marking or replacement contracted | foreground | same original Q; only deliver outputs 1 |
| deliver | Processing, QC and accepted handover | required | Actual information or marking acceptance; digital processing only where present | foreground | same original Q; only deliver outputs 1 |
| settle | Finite duties and waste settlement | conditional | Actual finite follow-up, discard, treatment or retirement event | foreground | same original Q; only deliver outputs 1 |

### Process: Scope/control planning (`plan`)

#### Inputs

##### Product flows

###### Alternating current (`plan_power`)

Mandatory quantity determination: Actual scoping workstation and office circuit; native meter energy under cp_plan_power, calc_energy and calc_once; no provider-inclusive duplication.

This row records Alternating current at the declared process boundary. Submeter scoping workstation and office circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_plan_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_plan_power)
  - Upper: max(H_plan_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for plan_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Survey processing desktop computer (`desktop`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual processor, memory, storage, graphics, display and included peripherals. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Survey processing desktop computer at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture measured reserved compute-hours across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Survey processing desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

#### Outputs

### Process: Surface acquisition and mobilization (`acquire`)

#### Inputs

##### Product flows

###### Alternating current (`field_power`)

Mandatory quantity determination: Actual total station, GNSS receiver, UAV charger and sounder circuits, each separately tagged; native meter energy under cp_field_power, calc_energy and calc_once; no provider-inclusive duplication.

This row records Alternating current at the declared process boundary. Submeter total station, GNSS receiver, UAV charger and sounder circuits, each separately tagged; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_field_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_power)
  - Upper: max(H_field_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for field_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electronic total station (`total_station`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual angle/distance instrument, battery, tribrach and included prism. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Electronic total station at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture recorded instrument-hours across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Electronic total station
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_total_station`
- Sources: `ghg-product-2011`

###### Rotary-wing photogrammetric survey UAV (`survey_uav`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual airframe, propulsion, batteries, camera and included controller. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Rotary-wing photogrammetric survey UAV at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture recorded platform-hours including attributable standby across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Rotary-wing photogrammetric survey UAV
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_uav`
- Sources: `ghg-product-2011`

###### Multibeam echo sounder (`sounder`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual transducer, motion sensor and included processor. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Multibeam echo sounder at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture recorded instrument-hours across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Multibeam echo sounder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sounder`
- Sources: `ghg-product-2011`

###### Diesel-powered hydrographic survey boat (`survey_boat`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual hull, propulsion and included navigation equipment, excluding separately counted sounder. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Diesel-powered hydrographic survey boat at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture recorded vessel-hours including allocated mobilization across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Diesel-powered hydrographic survey boat
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_boat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_boat)
  - Upper: max(H_survey_boat)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_boat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Turboprop survey aircraft (`survey_aircraft`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual airframe, engines and actual included imaging instruments. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Turboprop survey aircraft at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture recorded aircraft-hours including allocated positioning across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Turboprop survey aircraft
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_aircraft`
- Sources: `ghg-product-2011`

###### Diesel-powered survey van (`survey_van`)

Mandatory quantity determination: Conditional controlled asset manufacture draw only; actual complete actual vehicle excluding separately counted portable instruments. Apply calc_asset and calc_once to native-eligible D; carried/finalized portions cause zero new manufacture calls. Physical use is a nonexpandable log.

This row records Diesel-powered survey van at the declared process boundary. Read asset register, manufacturer configuration and custody record; capture measured vehicle-km with actual empty legs across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw.

- Selected flow: Diesel-powered survey van
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_van`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_van)
  - Upper: max(H_survey_van)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Terrestrial topographic survey acquisition service (`terrestrial_service`)

Mandatory quantity determination: Only purchased accepted compatible scope under cp_terrestrial_service, calc_pool and calc_once; transit/total-station and actual GNSS/control network scope. Supplier S is its finite positive native reference quantity; no automatic entire satellite/platform manufacture or repeated provider resources.

This row records Terrestrial topographic survey acquisition service at the declared process boundary. Match supplier acceptance/delivery records to exact transit/total-station and actual GNSS/control network scope; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count.

- Selected flow: Terrestrial topographic survey acquisition service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_terrestrial_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_terrestrial_service)
  - Upper: max(H_terrestrial_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for terrestrial_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerial photogrammetric acquisition service (`aerial_service`)

Mandatory quantity determination: Only purchased accepted compatible scope under cp_aerial_service, calc_pool and calc_once; actual crewed or uncrewed platform, flight/control/processing inclusions. Supplier S is its finite positive native reference quantity; no automatic entire satellite/platform manufacture or repeated provider resources.

This row records Aerial photogrammetric acquisition service at the declared process boundary. Match supplier acceptance/delivery records to exact actual crewed or uncrewed platform, flight/control/processing inclusions; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count.

- Selected flow: Aerial photogrammetric acquisition service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_aerial_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_aerial_service)
  - Upper: max(H_aerial_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for aerial_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrographic acquisition service (`hydro_service`)

Mandatory quantity determination: Only purchased accepted compatible scope under cp_hydro_service, calc_pool and calc_once; actual water area, soundings, tidal/motion corrections, vessel inclusions. Supplier S is its finite positive native reference quantity; no automatic entire satellite/platform manufacture or repeated provider resources.

This row records Hydrographic acquisition service at the declared process boundary. Match supplier acceptance/delivery records to exact actual water area, soundings, tidal/motion corrections, vessel inclusions; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count.

- Selected flow: Hydrographic acquisition service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hydro_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydro_service)
  - Upper: max(H_hydro_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for hydro_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Satellite surface-data collection service (`satellite_service`)

Mandatory quantity determination: Only purchased accepted compatible scope under cp_satellite_service, calc_pool and calc_once; actual sensor/tasking, acquisition date, footprint, ground segment and processing inclusions. Supplier S is its finite positive native reference quantity; no automatic entire satellite/platform manufacture or repeated provider resources.

This row records Satellite surface-data collection service at the declared process boundary. Match supplier acceptance/delivery records to exact actual sensor/tasking, acquisition date, footprint, ground segment and processing inclusions; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count.

- Selected flow: Satellite surface-data collection service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_satellite_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_service)
  - Upper: max(H_satellite_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fossil diesel fuel (`diesel`)

Mandatory quantity determination: Actual controlled Fossil diesel fuel supply portions physically consumed or irreversibly lost, including unused loss and allocated mobilization/idle/rework. Under cp_diesel, calc_stock, calc_pool and calc_once, only unexpanded native-eligible consumed plus lost kg calls a compatible upstream fuel supplier. Exclude already-posted and carried manufacture from q_native; carried vector posts directly once and those physical movements are nonexpandable. Reconcile consumed, actually combusted, unused irreversible loss, returned and closing quantities separately. Combustion and direct species use only actually combusted fuel, never supply loss. Purchased-provider fuel already included is excluded.

This row records Fossil diesel fuel at the declared process boundary. Use tank/refuelling mass balances and calibrated meters/scales by equipment and trip; record consumed, actually combusted, unused irreversibly lost, returned and closing kg separately. Trace each supply portion to native-eligible, already-posted or carried manufacture; record loss destination or explicit unknown-fate gap. Convert litres only with actual grade density/temperature. Only actually combusted fuel enters combustion/species calculations; loss is not assumed combustion or air. No assumed rate, density, carbon fraction or fuel type.

- Selected flow: Fossil diesel fuel
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_diesel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Jet A-1 aviation turbine fuel (`jet_fuel`)

Mandatory quantity determination: Actual controlled Jet A-1 aviation turbine fuel supply portions physically consumed or irreversibly lost, including unused loss and allocated mobilization/idle/rework. Under cp_jet_fuel, calc_stock, calc_pool and calc_once, only unexpanded native-eligible consumed plus lost kg calls a compatible upstream fuel supplier. Exclude already-posted and carried manufacture from q_native; carried vector posts directly once and those physical movements are nonexpandable. Reconcile consumed, actually combusted, unused irreversible loss, returned and closing quantities separately. Combustion and direct species use only actually combusted fuel, never supply loss. Purchased-provider fuel already included is excluded. Record batch-specific fossil/biogenic carbon origin under cp_jet_fuel; Jet A-1 grade alone does not establish all-fossil fuel (easa-saf-qualification).

This row records Jet A-1 aviation turbine fuel at the declared process boundary. Use tank/refuelling mass balances and calibrated meters/scales by equipment and trip; record consumed, actually combusted, unused irreversibly lost, returned and closing kg separately. Trace each supply portion to native-eligible, already-posted or carried manufacture; record loss destination or explicit unknown-fate gap. Convert litres only with actual grade density/temperature. Only actually combusted fuel enters combustion/species calculations; loss is not assumed combustion or air. No assumed rate, density, carbon fraction or fuel type.

- Selected flow: Jet A-1 aviation turbine fuel
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_jet_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_jet_fuel)
  - Upper: max(H_jet_fuel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for jet_fuel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Mandatory quantity determination: Actual controlled-combustion fossil-origin CO2 only, partitioned by origin under cp_fossil_co2 and calc_emission before calc_once; no supplier call and no fuel-supply direct-emission duplication. Do not infer fossil origin from fuel grade or assign total CO2 to this row. Biogenic CO2 and other species/fates require separate atomic cards/protocols; unresolved origins and identities remain explicit completeness gaps.

This row records Carbon dioxide, fossil, to air at the declared process boundary. Integrate compatible species concentration and exhaust volume, or use an actual species/engine/fuel-specific documented model. This row is fossil CO2 only. A measured total-CO2 concentration/flow integral requires an evidenced fossil share of the net CO2 after capture; a model uses origin-specific fuel carbon, conversion and capture under calc_emission. Do not assume equal origin-specific oxidation/capture or subtract capture again from measured net exhaust. Unknown origin is a gap, not an assumed zero or all-fossil value. Total NOx cannot establish species-specific NO2 and CO2 carbon balance is not a formula for NO2. Unknown fuel loss is not assumed air emission.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_fossil_co2`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen dioxide, to air (`no2_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Mandatory quantity determination: Actual controlled-combustion NO2 only, under cp_no2_air, calc_emission and calc_once; no supplier call and no fuel-supply direct-emission duplication. Other species and fates require individual cards.

This row records Nitrogen dioxide, to air at the declared process boundary. Integrate compatible species concentration and exhaust volume, or use an actual species/engine/fuel-specific documented model. NO2 is not total NOx and CO2 carbon balance is not a formula for NO2. Unknown fuel loss is not assumed air emission.

- Selected flow: nitrogen dioxide `08a91e70-3ddc-11dd-96e5-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_no2_air`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_no2_air)
  - Upper: max(H_no2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for no2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Land/property/boundary marking (`mark`)

#### Inputs

##### Product flows

###### Alternating current (`mark_power`)

Mandatory quantity determination: Actual electric drilling tool charging circuit; native meter energy under cp_mark_power, calc_energy and calc_once; no provider-inclusive duplication.

This row records Alternating current at the declared process boundary. Submeter electric drilling tool charging circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mark_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mark_power)
  - Upper: max(H_mark_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for mark_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated carbon-steel boundary pin (`steel_pin`)

Mandatory quantity determination: Only actual Uncoated carbon-steel boundary pin installed/irreversibly consumed/lost under cp_steel_pin, calc_stock and calc_once; record returned reusable stock separately. Marking is within scope even without a digital map.

This row records Uncoated carbon-steel boundary pin at the declared process boundary. Weigh actual grade batches net of packaging; reconcile installation map, stock ledger and disposal records. Physical presence after installation is not a second manufactured output. Add distinct actual coating, cement, paint or other material cards when used.

- Selected flow: Uncoated carbon-steel boundary pin
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_steel_pin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_pin)
  - Upper: max(H_steel_pin)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_pin
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Untreated sawn softwood survey stake (`timber_stake`)

Mandatory quantity determination: Only actual Untreated sawn softwood survey stake installed/irreversibly consumed/lost under cp_timber_stake, calc_stock and calc_once; record returned reusable stock separately. Marking is within scope even without a digital map.

This row records Untreated sawn softwood survey stake at the declared process boundary. Weigh actual grade batches net of packaging; reconcile installation map, stock ledger and disposal records. Physical presence after installation is not a second manufactured output. Add distinct actual coating, cement, paint or other material cards when used.

- Selected flow: Untreated sawn softwood survey stake
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timber_stake`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_timber_stake)
  - Upper: max(H_timber_stake)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for timber_stake
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Precast concrete boundary marker (`concrete_marker`)

Mandatory quantity determination: Only actual Precast concrete boundary marker installed/irreversibly consumed/lost under cp_concrete_marker, calc_stock and calc_once; record returned reusable stock separately. Marking is within scope even without a digital map.

This row records Precast concrete boundary marker at the declared process boundary. Weigh actual grade batches net of packaging; reconcile installation map, stock ledger and disposal records. Physical presence after installation is not a second manufactured output. Add distinct actual coating, cement, paint or other material cards when used.

- Selected flow: Precast concrete boundary marker
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_concrete_marker`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_marker)
  - Upper: max(H_concrete_marker)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_marker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Processing, QC and accepted handover (`deliver`)

#### Inputs

##### Product flows

###### Alternating current (`processing_power`)

Mandatory quantity determination: Actual photogrammetric and bathymetric processing workstation and archive circuit; native meter energy under cp_processing_power, calc_energy and calc_once; no provider-inclusive duplication.

This row records Alternating current at the declared process boundary. Submeter photogrammetric and bathymetric processing workstation and archive circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_processing_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_processing_power)
  - Upper: max(H_processing_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for processing_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted surface surveying commission (`survey_output`)

This row records Accepted surface surveying commission at the declared process boundary. Count accepted functionally compatible commissions from signed contract/delivery/acceptance; reconcile full scope including land/property marking, failed acquisitions and rework responsibility.

- Selected flow: Accepted surface surveying commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_survey_output`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite duties and waste settlement (`settle`)

#### Inputs

##### Product flows

###### Alternating current (`follow_power`)

Mandatory quantity determination: Actual actual reprocessing workstation and internal clarification office circuit; native meter energy under cp_follow_power, calc_energy and calc_once; no provider-inclusive duplication.

This row records Alternating current at the declared process boundary. Submeter actual reprocessing workstation and internal clarification office circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_follow_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_follow_power)
  - Upper: max(H_follow_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for follow_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical sorting and cold-shearing treatment of uncoated carbon-steel pins (`steel_treatment`)

Mandatory quantity determination: Conditional on actual operator acceptance: completed-input kg for mechanical sorting and cold shearing at plant gate through separated sheared steel and collected fines. Receipt is not completion. Apply calc_custody and calc_once. Actual downstream melting and fines management remain explicit gaps until evidenced; no assumed yield or avoided credit.

This row records Mechanical sorting and cold-shearing treatment of uncoated carbon-steel pins at the declared process boundary. Inspect operator sorting/shearing batch completion records and compatible supplier boundary; receipt alone cannot establish treatment. Verify each separated outlet and unresolved downstream route independently.

- Selected flow: Mechanical sorting and cold-shearing treatment of uncoated carbon-steel pins
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_steel_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_treatment)
  - Upper: max(H_steel_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded uncoated carbon-steel boundary pins (`steel_waste`)

Mandatory quantity determination: Newly designated discarded steel-pin gross mass only; retained installed marks and returned nonwaste stock are not waste. calc_custody and calc_once preserve original generating Q; output makes zero supplier calls.

This row records Discarded uncoated carbon-steel boundary pins at the declared process boundary. Weigh steel-pin waste at new discard designation; link consignment, receipts and actual completion separately; retain opening waste without generating it again; distinguish nonwaste archive/return and any unmeasured fate.

- Selected flow: Discarded uncoated carbon-steel boundary pins
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_steel_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_waste)
  - Upper: max(H_steel_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded untreated softwood survey stakes (`timber_waste`)

Mandatory quantity determination: Newly designated discarded untreated-softwood gross mass only; retained installed marks and returned nonwaste stock are not waste. calc_custody and calc_once preserve original generating Q; output makes zero supplier calls.

This row records Discarded untreated softwood survey stakes at the declared process boundary. Weigh untreated-softwood waste at new discard designation; link consignment, receipts and actual completion separately; retain opening waste without generating it again; distinguish nonwaste archive/return and any unmeasured fate.

- Selected flow: Discarded untreated softwood survey stakes
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_timber_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_timber_waste)
  - Upper: max(H_timber_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for timber_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded precast concrete boundary markers (`concrete_waste`)

Mandatory quantity determination: Newly designated discarded concrete-marker gross mass only; retained installed marks and returned nonwaste stock are not waste. calc_custody and calc_once preserve original generating Q; output makes zero supplier calls.

This row records Discarded precast concrete boundary markers at the declared process boundary. Weigh concrete-marker waste at new discard designation; link consignment, receipts and actual completion separately; retain opening waste without generating it again; distinguish nonwaste archive/return and any unmeasured fate.

- Selected flow: Discarded precast concrete boundary markers
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_concrete_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_waste)
  - Upper: max(H_concrete_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_pool | all shared inputs | First subdivide actual controlled and purchased scopes. Allocate cohort-native resources using evidenced physical drivers representing actual use/reservation/coverage, including failed, rework, mobilization and idle responsibility. For a positive pool all drivers are finite nonnegative and their sum is finite positive; known-zero pool bypasses division after state validation; unknown is not zero. Unsupported physical relationships require justified alternatives and sensitivity, not an invented equal split. | ghg-product-2011 |
| allocate_failure | failed/idle activity | Attach final responsibility to actual accepted-output cohorts using causally supported records, even if the failed acquisition itself has zero output. An intermediate zero-output account is not a final sink. If no responsible output or evidenced separate final responsibility can be established, retain a gap; do not hide it in Q or discard it. | ghg-product-2011 |
| allocate_manufacture | each asset or stock manufacture portion | Each original manufacture stage/portion is exclusively finalized/posting-complete, native-eligible unexpanded or already-expanded carried vector. Payment status is irrelevant. Physical asset movement and stock consumption/return logs for finalized/carried portions cause zero new manufacture calls. Do not sum alternate representations of the same manufacture. | ghg-product-2011 |
| allocate_asset | desktop; total_station; survey_uav; sounder; survey_boat; survey_aircraft; survey_van | Before every branch validate finite nonnegative original N0, native remaining R, capacity C and actual driver d, 0≤R≤N0, 0≤d≤C, reconciled original histories and finite signed carried vector V. d=0 preserves R,V,C and history without division, including C=0 with remaining burden. Positive d requires C>0. For an eligible native portion D=R*d/C, R_next=R-D; for an alternative carried portion D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden/vector bypasses division after validation but positive use still decrements capacity. Every driver includes all responsible beneficiaries. | ghg-product-2011 |
| allocate_revision | asset phases and retirement | Record evidenced prospective capacity revision by changing C only, preserving N0, finalized history, remaining R and every signed V component. Positive use at zero capacity with remaining burden needs revision before draw or retirement settlement. Retirement allocates remaining R or V to evidenced original beneficiaries and Q, including failures/idle, without rewriting earlier shares. Unknown responsibility remains a gap. Actual retirement/waste/treatment is separately recorded; no default life or lifetime waste-obligation fraction. | ghg-product-2011 |
| allocate_stock | diesel; jet_fuel; steel_pin; timber_stake; concrete_marker | Physical opening = original receipts minus historically physically consumed, lost and returned quantities, not minus merely finalized manufacture. Reconcile opening + receipts = installed/consumed + newly discarded/lost + returns/transfers + closing on the same material basis. Split each consumed or irreversibly lost portion into finalized, native-eligible or carried manufacture histories; native eligible quantity may call a compatible supplier once; carried vector posts directly once. Count unused irreversible loss; do not recreate manufacture already posted. Unknown fate stays explicit and is not automatically air. | ghg-product-2011 |
| allocate_once | all inventory rows | Allocate native quantities to responsible cohorts first. Only eligible upstream product/service INPUTS expand as (q_native/S)*E_S with finite positive compatible native supplier reference S and environmental vector E_S per S. Direct elementary emissions and waste-generation outputs call no supplier. Actual treatment is a separate specific product input. Add direct and carried cohort vectors, then divide original finite positive accepted Q exactly once. S and signed carried V are distinct; normalized display is equivalent reporting, never a second division. | ghg-product-2011 |
| allocate_waste | waste and treatment | Preserve original generating cohort/Q through storage, dispatch, receipt and completion, including historically stored waste. Same-period onsite closing = onsite opening + new generation - dispatch; transit closing = transit opening + dispatch - receipt; operator pending closing = operator opening + receipt - actual completion. Record other actual returns/transfers/losses separately. Receipt alone does not prove completed treatment; completed-input supplier S cannot scale received/pending input. No generic durable lifetime fraction for operational waste. | ghg-product-2011 |
| allocate_duty | finite internal follow-up and actual treatment events | Keep a nonexchange event register with original cohort/Q, contractual scope, finite end, responsible provider, actual performing resource row/protocol ids, resource quantities, evidence and version. Internal work uses actual internal electricity/asset/fuel/travel rows, never a purchased support-session proxy. Pending forecasts remain separately labelled; matched actuals replace forecast records or post one versioned delta once. Future duties are finite events, not asset-lifetime fractions. Do not add forecast plus actual or transfer responsibility to new unrelated Q. | ghg-product-2011 |
| allocate_outlets | marking remnants and recycling | No automatic co-product value, disposal yield or avoided steel/material credit. Preserve actual outlet ownership, properties and downstream routes; disclose justified allocation/recycling choices and sensitivity. Physical custody closure alone does not establish environmental completeness. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_plan_power | plan | Alternating current | foreground_record | meter id; opening kWh; closing kWh; timestamp intervals; equipment id; operating and idle state; cohort Q; supplier inclusions; calibration; shared driver history | Submeter scoping workstation and office circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | MJ | each activity/event | original cohort and all linked later intervals | plan: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_field_power | acquire | Alternating current | foreground_record | meter id; opening kWh; closing kWh; timestamp intervals; equipment id; operating and idle state; cohort Q; supplier inclusions; calibration; shared driver history | Submeter total station, GNSS receiver, UAV charger and sounder circuits, each separately tagged; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | MJ | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_mark_power | mark | Alternating current | foreground_record | meter id; opening kWh; closing kWh; timestamp intervals; equipment id; operating and idle state; cohort Q; supplier inclusions; calibration; shared driver history | Submeter electric drilling tool charging circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | MJ | each activity/event | original cohort and all linked later intervals | mark: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_processing_power | deliver | Alternating current | foreground_record | meter id; opening kWh; closing kWh; timestamp intervals; equipment id; operating and idle state; cohort Q; supplier inclusions; calibration; shared driver history | Submeter photogrammetric and bathymetric processing workstation and archive circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | MJ | each activity/event | original cohort and all linked later intervals | deliver: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_follow_power | settle | Alternating current | foreground_record | meter id; opening kWh; closing kWh; timestamp intervals; equipment id; operating and idle state; cohort Q; supplier inclusions; calibration; shared driver history | Submeter actual reprocessing workstation and internal clarification office circuit; reconcile whole supply against tagged intervals; power-time estimates require measured W and hours, uncertainty and no overlap. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | MJ | each activity/event | original cohort and all linked later intervals | settle: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_desktop | plan | Survey processing desktop computer | foreground_record | asset serial; processor, memory, storage, graphics, display and included peripherals; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in measured reserved compute-hours; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture measured reserved compute-hours across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | plan: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_total_station | acquire | Electronic total station | foreground_record | asset serial; angle/distance instrument, battery, tribrach and included prism; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in recorded instrument-hours; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture recorded instrument-hours across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_survey_uav | acquire | Rotary-wing photogrammetric survey UAV | foreground_record | asset serial; airframe, propulsion, batteries, camera and included controller; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in recorded platform-hours including attributable standby; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture recorded platform-hours including attributable standby across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_sounder | acquire | Multibeam echo sounder | foreground_record | asset serial; transducer, motion sensor and included processor; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in recorded instrument-hours; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture recorded instrument-hours across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_survey_boat | acquire | Diesel-powered hydrographic survey boat | foreground_record | asset serial; hull, propulsion and included navigation equipment, excluding separately counted sounder; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in recorded vessel-hours including allocated mobilization; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture recorded vessel-hours including allocated mobilization across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_survey_aircraft | acquire | Turboprop survey aircraft | foreground_record | asset serial; airframe, engines and actual included imaging instruments; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in recorded aircraft-hours including allocated positioning; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture recorded aircraft-hours including allocated positioning across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_survey_van | acquire | Diesel-powered survey van | foreground_record | asset serial; complete actual vehicle excluding separately counted portable instruments; original N0 Item(s); phase; finalized manufacture history; native remaining R; signed carried V components and units; remaining capacity C in measured vehicle-km with actual empty legs; actual draw d; all beneficiaries including failed and idle; prospective revisions; retirement responsibility; supplier S and scope | Read asset register, manufacturer configuration and custody record; capture measured vehicle-km with actual empty legs across all beneficiaries; reconcile original manufacture portions, capacity/history and mutually exclusive native/carried/finalized states before every draw. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_terrestrial_service | acquire | Terrestrial topographic survey acquisition service | foreground_record | contract id; provider; accepted service quantity; supplier S; native reference function; transit/total-station and actual GNSS/control network scope; accuracy/resolution; horizontal and vertical datum; accepted extent; temporal coverage; rights; provider capital and energy boundary; cohort Q; excluded overlap | Match supplier acceptance/delivery records to exact transit/total-station and actual GNSS/control network scope; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_aerial_service | acquire | Aerial photogrammetric acquisition service | foreground_record | contract id; provider; accepted service quantity; supplier S; native reference function; actual crewed or uncrewed platform, flight/control/processing inclusions; accuracy/resolution; horizontal and vertical datum; accepted extent; temporal coverage; rights; provider capital and energy boundary; cohort Q; excluded overlap | Match supplier acceptance/delivery records to exact actual crewed or uncrewed platform, flight/control/processing inclusions; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_hydro_service | acquire | Hydrographic acquisition service | foreground_record | contract id; provider; accepted service quantity; supplier S; native reference function; actual water area, soundings, tidal/motion corrections, vessel inclusions; accuracy/resolution; horizontal and vertical datum; accepted extent; temporal coverage; rights; provider capital and energy boundary; cohort Q; excluded overlap | Match supplier acceptance/delivery records to exact actual water area, soundings, tidal/motion corrections, vessel inclusions; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_satellite_service | acquire | Satellite surface-data collection service | foreground_record | contract id; provider; accepted service quantity; supplier S; native reference function; actual sensor/tasking, acquisition date, footprint, ground segment and processing inclusions; accuracy/resolution; horizontal and vertical datum; accepted extent; temporal coverage; rights; provider capital and energy boundary; cohort Q; excluded overlap | Match supplier acceptance/delivery records to exact actual sensor/tasking, acquisition date, footprint, ground segment and processing inclusions; verify extent, quality and supplier reference conversion; allocate reused acquisition across all actual consuming cohorts using evidenced physical coverage/usage, with no universal reuse count. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Item(s) | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_diesel | acquire | Fossil diesel fuel | foreground_record | fuel grade; batch; controlled vehicle/vessel/aircraft/generator id; opening tank kg; receipts kg; consumed kg; actually combusted kg; unused irreversibly lost kg; returned kg; closing tank kg; measured refuels; loss destination or unknown fate; density and temperature if litres; engine hours; distance; operating states; original Q; original manufacture quantity and history; consumed and lost native-eligible kg; consumed and lost already-posted kg; consumed and lost carried kg; signed carried V components and units; remaining manufacture portions; supplier S and included boundary; fossil/biogenic origin evidence; total/fossil carbon kg per kg actual fuel; blend composition without equating volume share to carbon share | Use tank/refuelling mass balances and calibrated meters/scales by equipment and trip; record consumed, actually combusted, unused irreversibly lost, returned and closing kg separately. Trace each supply portion to native-eligible, already-posted or carried manufacture; record loss destination or explicit unknown-fate gap. Convert litres only with actual grade density/temperature. Only actually combusted fuel enters combustion/species calculations; loss is not assumed combustion or air. No assumed rate, density, carbon fraction or fuel type. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_jet_fuel | acquire | Jet A-1 aviation turbine fuel | foreground_record | fuel grade; batch; controlled vehicle/vessel/aircraft/generator id; opening tank kg; receipts kg; consumed kg; actually combusted kg; unused irreversibly lost kg; returned kg; closing tank kg; measured refuels; loss destination or unknown fate; density and temperature if litres; engine hours; distance; operating states; original Q; original manufacture quantity and history; consumed and lost native-eligible kg; consumed and lost already-posted kg; consumed and lost carried kg; signed carried V components and units; remaining manufacture portions; supplier S and included boundary; fossil/biogenic origin evidence; total/fossil carbon kg per kg actual fuel; blend composition without equating volume share to carbon share | Use tank/refuelling mass balances and calibrated meters/scales by equipment and trip; record consumed, actually combusted, unused irreversibly lost, returned and closing kg separately. Trace each supply portion to native-eligible, already-posted or carried manufacture; record loss destination or explicit unknown-fate gap. Convert litres only with actual grade density/temperature. Only actually combusted fuel enters combustion/species calculations; loss is not assumed combustion or air. No assumed rate, density, carbon fraction or fuel type. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_steel_pin | mark | Uncoated carbon-steel boundary pin | foreground_record | batch and material specification; actual dimensions; calibrated net mass; opening physical stock; receipts; installed mass and location; unused return; newly discarded mass and reason; stock closing; previously physically consumed mass; finalized/native/carried manufacture portions; original Q | Weigh actual grade batches net of packaging; reconcile installation map, stock ledger and disposal records. Physical presence after installation is not a second manufactured output. Add distinct actual coating, cement, paint or other material cards when used. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | mark: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_timber_stake | mark | Untreated sawn softwood survey stake | foreground_record | batch and material specification; actual dimensions; calibrated net mass; opening physical stock; receipts; installed mass and location; unused return; newly discarded mass and reason; stock closing; previously physically consumed mass; finalized/native/carried manufacture portions; original Q | Weigh actual grade batches net of packaging; reconcile installation map, stock ledger and disposal records. Physical presence after installation is not a second manufactured output. Add distinct actual coating, cement, paint or other material cards when used. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | mark: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_concrete_marker | mark | Precast concrete boundary marker | foreground_record | batch and material specification; actual dimensions; calibrated net mass; opening physical stock; receipts; installed mass and location; unused return; newly discarded mass and reason; stock closing; previously physically consumed mass; finalized/native/carried manufacture portions; original Q | Weigh actual grade batches net of packaging; reconcile installation map, stock ledger and disposal records. Physical presence after installation is not a second manufactured output. Add distinct actual coating, cement, paint or other material cards when used. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | mark: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_steel_waste | settle | Discarded uncoated carbon-steel boundary pins | foreground_record | original generating cohort and Q; waste designation date; grade and contamination; net gross-waste mass; onsite opening; new generation; dispatch; transit opening; receipt; operator opening; actual completion; actual returns/transfers/losses; closing compartments; pending version; destination ids | Weigh steel-pin waste at new discard designation; link consignment, receipts and actual completion separately; retain opening waste without generating it again; distinguish nonwaste archive/return and any unmeasured fate. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | settle: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_timber_waste | settle | Discarded untreated softwood survey stakes | foreground_record | original generating cohort and Q; waste designation date; grade and contamination; net gross-waste mass; onsite opening; new generation; dispatch; transit opening; receipt; operator opening; actual completion; actual returns/transfers/losses; closing compartments; pending version; destination ids | Weigh untreated-softwood waste at new discard designation; link consignment, receipts and actual completion separately; retain opening waste without generating it again; distinguish nonwaste archive/return and any unmeasured fate. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | settle: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_concrete_waste | settle | Discarded precast concrete boundary markers | foreground_record | original generating cohort and Q; waste designation date; grade and contamination; net gross-waste mass; onsite opening; new generation; dispatch; transit opening; receipt; operator opening; actual completion; actual returns/transfers/losses; closing compartments; pending version; destination ids | Weigh concrete-marker waste at new discard designation; link consignment, receipts and actual completion separately; retain opening waste without generating it again; distinguish nonwaste archive/return and any unmeasured fate. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | settle: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_steel_treatment | settle | Mechanical sorting and cold-shearing treatment of uncoated carbon-steel pins | foreground_record | steel_waste consignment; grade and contamination; received mass; completed shear-input mass; batch date; included sorting and cutting energy; separated sheared steel and collected fines masses; operator reference S on completed-input kg; downstream destinations; original generating Q; actual/scenario match id | Inspect operator sorting/shearing batch completion records and compatible supplier boundary; receipt alone cannot establish treatment. Verify each separated outlet and unresolved downstream route independently. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | settle: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_fossil_co2 | acquire | Carbon dioxide, fossil, to air | foreground_record | equipment id; fuel batch and origin evidence; actual combusted fuel kg; stack/engine test; measured CO2 concentration and dry/wet basis; exhaust flow; interval and correction conditions; compatible species-specific model if used; total/fossil carbon mass fractions; fraction of fossil carbon forming CO2 before capture; origin-specific formed/captured/net CO2; net exhaust fossil share if measured; capture boundary and remaining carbon fates; air compartment; original Q; uncertainty | Integrate compatible species concentration and exhaust volume, or use an actual species/engine/fuel-specific documented model. This row is fossil CO2 only. A measured total-CO2 concentration/flow integral requires an evidenced fossil share of the net CO2 after capture; a model uses origin-specific fuel carbon, conversion and capture under calc_emission. Do not assume equal origin-specific oxidation/capture or subtract capture again from measured net exhaust. Unknown origin is a gap, not an assumed zero or all-fossil value. Total NOx cannot establish species-specific NO2 and CO2 carbon balance is not a formula for NO2. Unknown fuel loss is not assumed air emission. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_no2_air | acquire | Nitrogen dioxide, to air | foreground_record | equipment id; fuel batch; actual consumed fuel; stack or engine test; measured NO2 concentration and dry/wet basis; exhaust flow; interval; correction conditions; species-specific compatible factor if modelled; carbon fraction and oxidation/capture only for CO2; air compartment; original Q; uncertainty | Integrate compatible species concentration and exhaust volume, or use an actual species/engine/fuel-specific documented model. NO2 is not total NOx and CO2 carbon balance is not a formula for NO2. Unknown fuel loss is not assumed air emission. Mandatory aggregation calculation: Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | kg | each activity/event | original cohort and all linked later intervals | acquire: actual site/equipment/provider boundary | per declared reference flow | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_survey_output | deliver | Accepted surface surveying commission | foreground_record | contract and acceptance id; provider; function stratum; acquisition method; footprint or boundary length; actual control/marks; accuracy; resolution; horizontal datum; vertical datum; observation epoch; delivered information; acceptance period; finite duty end; original cohort Q | Count accepted functionally compatible commissions from signed contract/delivery/acceptance; reconcile full scope including land/property marking, failed acquisitions and rework responsibility. | Item(s) | each activity/event | original cohort and all linked later intervals | deliver: actual site/equipment/provider boundary | Retain native cohort amounts; allocate then report per reference flow via calc_once; finalized/carried physical logs are nonexpandable | Original records/calibration; boundary and completeness reconciliation; unknowns explicit gaps |
| cp_events | settle | finite internal follow-up retirement and treatment event register | nonexchange_event_register | event id; original cohort Q; contractual duty and finite end; performing staff/equipment intervals; actual resource row and protocol ids; native quantities; S; forecast/actual match ids; retirement and generating responsibility; remaining scope | Reconcile signed finite contract, actual performing logs and completion/settlement evidence; distinguish internal work from purchase; replace matched forecast once; the event itself is no product exchange. | event | each event/version | original interval through finite duty closure and actual events | settle: original generating/responsible cohorts | Link actual resource rows and original Q; aggregate actual/pending separately, no lifetime fractions | Contract, logs, original versions and once-only settlement evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool | all inventory rows | q_cohort = q_pool*d_cohort/sum(d_all); positive pools require finite nonnegative drivers and finite positive sum; validated known zero bypasses division. Preserve final output responsibility and original Q. | q_pool; d_cohort; d_all; cp_events | cohort-native quantities | ghg-product-2011 |
| calc_energy | plan_power; field_power; mark_power; processing_power; follow_power | q_MJ = (closing_kWh-opening_kWh)*3.6, or integral(W*h)/1000*3.6 with measured intervals; allocate native MJ before calc_once. | opening_kWh; closing_kWh; W; h; tagged intervals; calibration | native MJ | ghg-product-2011 |
| calc_asset | desktop; total_station; survey_uav; sounder; survey_boat; survey_aircraft; survey_van | Apply allocate_asset domain guards and zero-draw branch first; positive native D=R*d/C or alternative carried D_V=V*d/C; update remaining burden and C-d. Revision changes C only; actual retirement settles conserved residual to original responsible beneficiaries. | N0; R; V; C; d; finalized history; beneficiary history; cp_events | native D or carried D_V and conserved remaining state | ghg-product-2011 |
| calc_stock | diesel; jet_fuel; steel_pin; timber_stake; concrete_marker | Reconcile physical opening+receipts-consumed-installed-discarded-lost-returned-transferred=closing; preserve each mutually exclusive manufacture state and material basis; eligible q_native and carried draw are separate. | physical opening; receipts; consumed; installed; discarded; lost; returns; transfers; closing; manufacture portions; original Q | physical balance plus eligible native quantity or carried vector | ghg-product-2011 |
| calc_emission | fossil_co2; no2_air | Integrate species-specific measured concentration times compatible exhaust flow with unit/condition conversion, or use an actual documented species-specific compatible factor times matching activity. For fossil CO2 only, q_fossil_air = m_combusted*w_C_fossil*f_fossil_to_CO2*44/12 - captured_fossil_CO2: m_combusted is actual combusted fuel kg, w_C_fossil is evidenced fossil-carbon kg per kg actual fuel, and f_fossil_to_CO2 is the evidenced fraction of that fossil carbon forming CO2 before capture. Require 0<=w_C_fossil<=w_C_total<=1 and 0<=f_fossil_to_CO2<=1; matched captured_fossil_CO2 is between zero and formed fossil CO2 for the same equipment/interval. Alternatively use measured net exhaust CO2 times its evidenced fossil-origin share, without a second capture deduction or assuming this share equals the fuel-carbon share. Reconcile fossil/biogenic CO2, other species, residues/non-air carbon and capture separately. Add a separate atomic biogenic-CO2 card/protocol where applicable and disclose unresolved identity. Unknown origin or conversion remains a gap; invent neither zero nor an all-fossil default. Never apply this CO2 equation to NO2. | species identity; concentration; exhaust flow; conditions; interval; activity; compatible species factor; carbon basis; capture; uncertainty | kg of specified species to specified air compartment | ghg-product-2011 |
| calc_custody | steel_waste; timber_waste; concrete_waste; steel_treatment | Track each original cohort through separate onsite, transit and operator accounts using allocate_waste; actual completion alone scales a compatible completed-input S. Replace matched scenarios once; separately record outlets and remaining route gaps. | original Q; onsite opening; new generation; dispatch; transit opening; receipt; operator opening; completion; returns; transfers; losses; outlet masses; version ids | generation, custody and actual completed-treatment quantities | ghg-product-2011 |
| calc_once | all inventory rows | E_cohort=sum((q_native/S)*E_S for eligible upstream inputs)+E_direct+V_carried; E_reference=E_cohort/Q_original. Never expand direct emissions or waste generation; reference output remains exactly 1. | q_native; S; E_S; E_direct; V_carried; Q_original; cp_survey_output | inventory per 1 accepted compatible commission | ghg-product-2011 |
| calc_duty | follow_power; desktop; field_power; diesel; jet_fuel | Record actual internal event resources with owned row/protocols and original Q; partial actual plus remaining forecast is a versioned scenario, final actual replaces the corresponding forecast once; apply calc_asset/calc_once to eligible actual resources only. | event id; contract end; original Q; performing row ids; actual native resources; supplier S; pending scope; scenario id; actual id | actual settled inventory and explicitly separate pending scope | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic conservation and non-unit reference examples

All numbers below are synthetic arithmetic demonstrations, not defaults, observed factors or a complete inventory. Each account is independently bounded; do not add unrelated examples as a supposed dataset. Environmental pairs use explicitly abstract signed component units (U_a, U_b), not physical item counts, emission factors or LCIA scores. Actual data require identified species/compartments and units. Original cohorts are A with Q_A=2 accepted compatible commissions, B with Q_B=1 and historical H with Q_H=1.

Shared acquisition account: 180 MJ electricity, drivers A=6 and B=3 actual tagged equipment-hours, including A's 2 failed/rework/idle hours and B's 1 idle hour already linked to those accepted outputs. A receives120 MJ and B60 MJ; 120+60=180 and no zero-output sink remains. Compatible electricity supplier S=10 MJ, E_S=(2 U_a,-0.5 U_b) gives A's vector(24,-6), then /Q_A=(12,-3); B's vector(12,-3), then /Q_B=(12,-3). Native outputs remain1 commission each. If independently evidenced direct fossil CO2 assigned to A is4 kg, report4/2=2 kg CO2/commission and zero supplier calls; this is separate from the abstract vector. A fuel loss with unknown fate is an explicit gap, never added to air CO2 or NO2 by conservation alone.

Asset account in Item(s), alternative representations of ONE manufacture: N0=1; historical finalized0.2 to H, native R=0.8, C=80 instrument-hours. A's d=20 gives D=0.2, R=0.6,C=60. A prospective evidenced revision C=60→30 preserves N0, finalized0.4 and R=0.6. B's d=10 gives D=0.2,R=0.4,C=20. At actual retirement allocate remaining0.4 as0.3 to A and0.1 to B from recorded final responsibility. Total manufacture H0.2+A0.5+B0.3=1, remaining0. Native supplier S=0.5 Item(s), E_S=(10,-2) yields H(4,-0.8), A(10,-2), B(6,-1.2), sum(20,-4); A per-reference=(5,-1). Alternative already-expanded opening history H(4,-0.8), remaining V=(16,-3.2), C80: A draw(4,-0.8), remaining(12,-2.4),C60; revise C30 only; B draw(4,-0.8), remaining(8,-1.6),C20; retirement A(6,-1.2), B(2,-0.4). Same conserved totals and zero manufacture supplier calls for carried movements. NEVER add both representations. For valid d=0,C=0,R>0 the state is simply preserved; no draw/division is made. Positive use would require an evidenced revision first.

Steel stock account: original receipt10 kg, historical physically consumed2 kg finalized, physical opening8 kg. Its remaining manufacture states are finalized3 kg, carried2 kg with V=(6,-2), native-eligible3 kg. No new receipt. Install4 kg=(finalized1+carried1+native2); newly discard2 kg=(finalized1+carried0.5+native0.5); closing2 kg=(finalized1+carried0.5+native0.5). Physical8=4+2+2, original10=historically consumed2+current8. Current native2.5 kg expands once against compatible S=5 kg,E_S=(10,-2), giving(5,-1); closing native0.5 kg is retained. Carried draw1.5/2 of V=(4.5,-1.5), remainder(1.5,-0.5); finalized physical movements2 kg cause no new manufacture. A's additional manufacturing vector=(9.5,-2.5)/Q_A=(4.75,-1.25); earlier finalized postings remain in their original history. All2 kg newly discarded pins retain A/Q_A, even unused losses. No unmeasured stock loss is silently called air.

Fuel stock account, synthetic fossil diesel example only: opening10 kg=(native-eligible6+carried3+already-posted1), receipts0. Actual consumption4 kg, all4 actually combusted, comprises native2+carried1+already-posted1. Unused irreversible loss2 kg comprises native1+carried1; returns0; physical closing4 kg=(native3+carried1). Physical10+0=4+2+0+4; native6=consumed2+lost1+closing3; carried3=consumed1+lost1+closing1; already-posted1 is physically consumed with zero new manufacture calls and its original posting retained. Supplier-eligible upstream native quantity is consumed2+lost1=3 kg, not consumption alone and not all6 kg supply draw. Compatible fuel supplier S=5 kg and synthetic E_S=(10 U_a,-2 U_b) give3/5*E_S=(6,-1.2). Opening carried V=(6 U_a,-3 U_b) over3 kg: consumed1+lost1 draws2/3*V=(4,-2) directly once, closing carried1 kg retains V=(2,-1); 4+2=6 and -2-1=-3 conserve the signed components. Remaining native3 kg is unexpanded. Additional cohort vector(6,-1.2)+(4,-2)=(10,-3.2), then divide original Q_A=2 once to report(5,-1.6) per reference flow. The2 kg unused loss has an explicitly unknown physical fate: no air, soil, water, waste or recovery route is inferred; completeness remains blocked until actual evidence and appropriate specific fate cards are supplied. Only the4 kg actually combusted may supply a compatible combustion/species model, never the6 kg supply draw or2 kg unused loss. No direct CO2/NO2 quantity is inferred here because species/carbon/model evidence is absent. No density, carbon fraction, loss-to-air or emissions default is introduced. The same ledger logic applies to actual Jet A-1 records; these synthetic values are not transferred to that fuel.

Waste account, separate source ledger: opening onsite H1 kg, transit H0.5 kg, operator H0.25 kg, plus A new steel waste2 kg. Period1 dispatch A2 kg, receive H0.5+A1=1.5 kg, complete H0.5+A0.25=0.75 kg. Closing onsite H1; transit A1; operator H0.25+A0.75=1 kg. Total opening1.75+new2-completed0.75=3 kg =1+1+1; each compartment closes separately. Period2 dispatch ONLY onsite H1; receive transit A1 plus newly dispatched H1=2; complete existing operator1 plus newly received2=3. All three closing compartments0; material already received is never redispatched. Total completed H1.75+A2=3.75 kg. Synthetic measured separated sheared steel H1.68+A1.92=3.60 kg and collected fines H0.07+A0.08=0.15 kg close3.75 kg. Downstream melting and fines fate are explicitly unresolved: custody/plant mass closure does not make the full environmental route complete. No assumed recovery credit. Compatible sorting/cold-shearing supplier S=5 kg completed input,E_S=(10,-2): period1 only0.75/5 supplier units actual, period2 additional3/5 actual. H vector(3.5,-0.7)/Q_H; A vector(4,-0.8)/Q_A=(2,-0.4). The3 kg remaining scenario after period1 is replaced by period2 actual3 once, not added; prior opening waste retains H's original Q and is not generated again.

Finite INTERNAL clarification account for A/Q_A=2, contractual events t0–t2: cp_events records actual internal staff/equipment intervals and links follow_power/cp_follow_power and desktop/cp_desktop. At t0 pending forecast electricity60 MJ and desktop driver10 h, separately labelled, no actual booking. By t1 actual18 MJ and2 h replace their matched forecast portions, remaining scenario42 MJ and8 h. By finite end t2 actual additional12 MJ and3 h replace that remaining scenario, pending0; final actual30 MJ and5 h, not60+18+12 or18+42+12. With electricity S=10 MJ,E_S=(2,-0.5), final power vector(6,-1.5). Independently native-eligible desktop N0=R=1,C=100 h, finalized0, draws2 then3 h: first D=0.02,R0.98,C98; second D=0.03,R0.95,C95. Manufacture S=0.5 Item(s),E_S=(10,-2) gives total(1,-0.2); draw0.05+remaining0.95=1 and used5+remaining95=100. Final actual event vector(7,-1.7)/Q_A=(3.5,-0.85), original Q unchanged. Future asset remainder stays for its actual beneficiaries; it is not a forecast duty fraction. No purchased support session is substituted for internal work. If actual follow-up requires a site revisit, link real field, vehicle/fuel/travel and asset protocols as applicable; uncovered resources remain pending gaps rather than assumed zero.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | whole inventory | All contracted functional strata, actual/pending coverage and every material resource/route must be assessed. Explicit UUID/factor/route/qualifier gaps block a complete claim. No default zero for unknown or cut-off by payment. | Scope matrix, signed acceptance, supplier inclusions and gap register |
| dq_identity | all references | Service identity remains unresolved until direct official verification; count support is not a service UUID. Match native units/properties and supplier S, dates, geography, exact grade/configuration and boundaries. | Direct official objects and compatible supplier documentation |
| dq_history | assets stock custody duties | Retain original N0, manufacturing states, physical consumption history, remaining capacity, all beneficiaries, original Q, custody compartments, finite duty end and matched versions. Signed environmental vectors are conserved separately from nonnegative physical operands. | Original registers, evidence for revisions, weighbridge/custody/completion and event records |
| dq_measurement | all protocols | Record calibration, interval completeness, datum/epoch/accuracy/resolution checks, fuel/emission species conditions, material grade and uncertainty. No invented performance, life, intensity, emission factor or treatment yield. | Calibration, control/check observations, supplier evidence and uncertainty analysis |

Synthetic carbon-origin diagnostic only (not a fuel factor): actually combusted fuel=1 kg, total carbon=0.8 kg, fossil share of that carbon=0.75, all carbon forms CO2, captured fossil CO2=0.22 kg and biogenic capture=0. Then w_C_fossil=0.6, formed fossil CO2=2.2 kg, net fossil CO2=1.98 kg and uncaptured biogenic CO2=0.733333 kg; net total=2.713333 kg. A measured net-exhaust route must reproduce that partition using its evidenced net fossil share, with no second capture deduction. Unknown origin or capture exceeding formed fossil CO2 blocks a complete result; do not clamp a negative result to zero.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | complete dataset | Require all qualifiers, original finite positive compatible Q and exactly one survey_output of1 Item(s). Preserve functional strata and signed acceptance. Identity gaps remain explicit; no claim of scientific or methodology approval. | ghg-product-2011 |
| validate_once | complete dataset | Verify input-only eligible q_native/S expansion, non-unit S compatibility, original Q once, and no output supplier calls. Separate carried vectors, finalized histories and nonexpandable physical movements; avoid provider-inclusive overlaps. | ghg-product-2011 |
| validate_conservation | complete dataset | Check domains before every zero/native/carried branch, conserved N0/R/V histories and capacity revisions, positive-use limits, retirement responsibility, failed/idle final allocation and physical stock portions including irreversible unused loss. Unknown/negative/nonfinite physical states block completeness. | ghg-product-2011 |
| validate_events | complete dataset | Independently close onsite/transit/operator accounts with nonzero opening where present; preserve generating Q. Receipt is not completion. Link finite internal events to actual resource protocols, pending scope and once-only actual replacements. Missing waste technology/outlet fates, unmeasured emissions and missing identity or evidence remain incomplete. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Function-qualified surface surveying service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible survey-service consumption with matched quality, scope, period and resource boundary |
| excluded_use | Generic commission comparisons without functional equivalence; automatic entire satellite/aircraft/system lifecycle; client construction/operation; mapping/publishing attribution outside scope; legal or scientific approval and avoided-impact claims |
| required_metadata | All qualifiers; original Q; acquisition/marking scope; controlled/purchased coverage; native quantities and supplier S; capital/stock/custody/duty histories; scenarios and actuals |
| required_quality_disclosure | Identity/evidence/route gaps, actual/pending scope, included capital/overheads, datums and uncertainty, allocation sensitivity and no approval claim |
| update_trigger | Scope/method/quality or supplier change; new actual acquisition/marking/follow-up/treatment; capacity revision/retirement; identity or fate evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30 June2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete PDF426–428: parent834/8342, full83421 and83411/83422 neighbours. Classification only, not LCA boundary formulas, inventory recipe, quantities, factors or law. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf  Also PDF p.88, section11.2, origin-separated reporting.| Full selected PDF29–31,33,38–40,44,62–66: function/quality/duration, boundary/exclusion/capital disclosure, allocation hierarchy and recycling transparency. GHG principles only, not all-impact compliance, surveying technical standards, defaults or prescribed treatment. Detailed cards/protocols and conservation algorithms are authored candidate policy.  Supports separate biogenic/non-biogenic reporting; origin-specific stoichiometry is an authored candidate calculation, not a source emission factor or proof of fuel origin.|
| easa-saf-qualification | official_guidance | EASA, What are Sustainable Aviation Fuels?, section Standardisation process for qualification of new SAF production pathways; https://www.easa.europa.eu/en/domains/environment/eaer/sustainable-aviation-fuels/what-are-sustainable-aviation-fuels | Qualified ASTM D7566 blends can be redeclared ASTM D1655 Jet A/Jet A-1. Fuel grade alone does not prove fossil-carbon origin; no blend share, emission factor or oxidation/capture rate is prescribed. |
