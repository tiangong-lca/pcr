---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.weather-forecasting-and-meteorological-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Weather forecasting and meteorological services

## 1. Scope and Applicability

This category covers providing meteorological analysis of the atmosphere and predicting weather processes and conditions across public, commercial and institutional providers, not just a consumer forecast channel. Distinguish analysis/diagnosis, nowcasting, deterministic or ensemble prediction, and tailored meteorological interpretation by variables, spatial domain, lead time, update cycle and delivery quality. These are functional strata within the category, not mandatory technologies or interchangeable outputs. Surface, upper-air, radar and satellite observations may be acquired or operated; numerical, statistical, AI-assisted and expert methods require their actual resource boundaries. `unsd-cpc30-2025` establishes category identity only.

The illustrative helium-filled radiosonde route and specific equipment cards do not restrict category coverage. Add specific atomic cards and owned protocols for any actual additional technology/resource/chemical/platform; disclose unresolved coverage instead of assigning zero. Separate surface surveying/map-making, technical material testing and independent equipment manufacture. Customer construction, transport, agriculture or hazard-response studies require their own goal/scope method. No avoided damage, saved lives or avoided-emission credit is deducted from this service inventory.

`mss-forecasting` supports the observation, communication, analysis, prediction and dissemination process concept, not universal operating parameters. `ghg-product-2011` supports general service unit, boundary disclosure and allocation principles, not this candidate's detailed stock, capacity, duty or custody formulas. Those are explicitly authored candidate accounting policies requiring review and actual data. No empirical recipe, default intensity, lifetime, skill target or material composition is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.weather-forecasting-and-meteorological-services |
| classification_refs | CPC 3.0 83430 |
| covered_products | Atmospheric analysis; prediction of weather processes and conditions; meteorological interpretation across providers, horizons and delivery forms |
| excluded_products | Separate surface surveying/map-making; material-property testing; standalone equipment manufacture; client avoided-loss credits |
| representative_product | One accepted contract-qualified atmospheric analysis/forecast delivery, not an industry average |
| production_route | Observation/data acquisition → analysis and prediction → quality checks → dissemination; actual finite follow-up duties and residuals |
| market_state | Accepted meteorological information service; may recur at contracted intervals |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Analyze the atmosphere and/or predict weather processes and conditions within the declared functional stratum |
| How much | One accepted contract-qualified delivery; actual accepted count Q of its cohort must be finite and positive |
| How well | Declare variables, spatial grid/coverage, lead time, skill verification, uncertainty and availability; perfect prediction is not assumed |
| How long or cycle | Declare analysis time, validity period, update cycle and start/end and fulfilment conditions of finite archive/correction/help duties |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Weather forecasting and meteorological service delivery |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and variables; geographic domain and spatial/vertical resolution; analysis time and validity/lead time; update/delivery cycle and accepted quantity; quality/skill verification and uncertainty; observation/model sources and provider boundaries; actual resource and shared-pool allocation scope; finite archive/correction/support duties and original cohort; actual/scenario status and exclusions |

Every qualifier must appear in the data package. Count support does not establish service flow identity, functional comparability, or equivalent forecast skill. A complete regional forecast cycle may be one delivery; requests, individual variables and ensemble members are not additional deliveries unless independently defined and accepted.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is fixed at 1 Item(s); original cohort Q is finite positive. Every card is ultimately per reference flow; calc_reference divides by original Q once. |
| energy_conversion | obs_power; compute_power; quality_power; delivery_power; support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh = W*h/1000; MJ = kWh*3.6. Electricity quantity does not imply supply mix or emission factor. |
| supplier_basis | eligible upstream product/service inputs | Compatible native measurement property | row-specific | Supplier S must be finite positive and compatible in property, configuration, period and boundary with the eligible native input; S differs from carried vector V. Waste generation, direct emissions and reference output make no supplier calls. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared actual observation/data state, configured equipment original accounts, stock and contracts through accepted delivery and actual finite follow-up duties and residual handling |
| starting_condition_role | Foreground collection starting point, not a cut-off for upstream burden |
| product_classification_scope | CPC 3.0 83430: atmospheric meteorological analysis and prediction of weather processes/conditions across providers and strata |
| recursive_input_rule | Purchased same-category model/analysis/observation services require compatible supplier and inclusions; supplier-contained stages are not foreground-expanded again; missing binding is a gap, not recursive auto-selection or zero |
| upstream_dataset_requirement | Each eligible native input requires an upstream dataset compatible in property, configuration, location, period and supply boundary; satellite observation data does not acquire an entire satellite manufacture/launch programme |
| disclosure | Disclose study boundary, supplier coverage, all shared beneficiaries, finite duties, actual/scenario state, exclusions and unresolved routes; this is not certification of full lifecycle compliance |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_attribution | all inventory rows | Include attributable observation, data acquisition, computation, quality, delivery and actual finite contractual duties. Client use and intervention consequences require their own study boundary and are not automatically consequential. | `ghg-product-2011` |
| boundary_routes | all inventory rows | Verify scope for every actual energy, cooling water/heat, refrigerant, standby fuel, transport, infrastructure, calibration and consumable. Existing cards are concrete examples; missing card or data does not prove absence. | `ghg-product-2011` |
| boundary_release | helium; helium_air; sonde_waste; balloon_waste | Use helium-sounding cards only for the actual route; hydrogen, other balloons or platforms need separate verification. Distinguish whole manufacture, gas supply, physical release and actual discard; unretrieved electronics are not air emissions. | `ghg-product-2011` |
| boundary_duty | support | Internal corrections, verification and help are a nonexchange duty-event register linked to actual performing staff, support_power and workstation resource protocols and original Q; purchased support sessions cannot substitute. Finite archive/treatment duties receive no asset-lifetime fraction. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| observation | Observation and data acquisition | required | Actual observation/acquisition route | foreground service production | original delivery cohort; ultimately per reference flow |
| analysis | Atmospheric analysis and prediction | required | Actual analysis/prediction method | foreground service production | original delivery cohort; ultimately per reference flow |
| quality | Quality verification and calibration | required | Actual release quality checks; calibration conditional on owned instrument | foreground service production | original delivery cohort; ultimately per reference flow |
| delivery | Dissemination and acceptance | required | Actual delivery channel and accepted reference | foreground service production | original delivery cohort; ultimately per reference flow |
| support | Finite archive and internal support | conditional | Actual finite contractual archive/correction/help duty | foreground service production | original delivery cohort; ultimately per reference flow |
| residual | Physical residual custody and treatment | conditional | Actual newly designated waste and treatment responsibility | foreground service production | original delivery cohort; ultimately per reference flow |

Each card is conditional on the actual named exchange; required processes still need actual resource coverage when any exemplar is absent. Units describe native physical/activity amounts, not already expanded environmental vectors. Source references on these cards support general principles only; route quantities/configuration are foreground requirements and authored candidate policy.

### Process: Observation and data acquisition (`observation`)

#### Inputs

##### Product flows

###### Alternating current (`obs_power`)

Mandatory quantity determination: Apply calc_energy then calc_expand and calc_reference using cp_obs_power.

Submeter actual station and radar electricity and reconcile grid invoices; separate outsourced observations.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_obs_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_obs_power)
  - Upper: max(H_obs_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for obs_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Automatic surface weather station (`station`)

Mandatory quantity determination: Conditional on actual owned/leased equipment responsibility; calc_asset, calc_expand and calc_reference using cp_station. Eligible native draw alone is expandable; physical use of finalized/carried manufacture makes zero new supplier calls.

Reconcile procurement configuration, operational telemetry and original manufacturing account; no assumed station mass or life.

- Selected flow: Automatic surface weather station
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_station`
- Sources: `ghg-product-2011`

###### Doppler weather radar (`radar`)

Mandatory quantity determination: Conditional on actual owned/leased equipment responsibility; calc_asset, calc_expand and calc_reference using cp_radar. Eligible native draw alone is expandable; physical use of finalized/carried manufacture makes zero new supplier calls.

Read radar logs and configuration bill; allocate only attributable share through calc_asset, with historical records retained.

- Selected flow: Doppler weather radar
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_radar`
- Sources: `ghg-product-2011`

###### Atmospheric observation data acquisition service (`observation_data`)

Mandatory quantity determination: When actually acquired; allocate actual compatible service quantum to responsible cohort then calc_expand and calc_reference using cp_observation_data.

Reconcile actual access/acquisition records against supplier boundary; a data download does not acquire the entire satellite programme.

- Selected flow: Atmospheric observation data acquisition service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_observation_data`
- Sources: `ghg-product-2011`

###### Radiosonde with integral battery (`radiosonde`)

Mandatory quantity determination: Only actual helium-filled radiosonde route; calc_stock then calc_expand and calc_reference using cp_radiosonde. Include eligible consumed and irreversibly lost unused stock; exclude prior posted/carried manufacture.

Reconcile whole-unit purchases and issue/launch records; component battery consumption cannot infer whole radiosonde manufacture.

- Selected flow: Radiosonde with integral battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_radiosonde`
- Sources: `ghg-product-2011`

###### Natural rubber sounding balloon (`balloon`)

Mandatory quantity determination: Only actual helium-filled radiosonde route; calc_stock then calc_expand and calc_reference using cp_balloon. Include eligible consumed and irreversibly lost unused stock; exclude prior posted/carried manufacture.

Weigh the actual natural-rubber balloon product on a calibrated balance; substitute materials require a distinct card and matched supplier.

- Selected flow: Natural rubber sounding balloon
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_balloon`
- Sources: `ghg-product-2011`

###### Compressed helium gas (`helium`)

Mandatory quantity determination: Only actual helium-filled radiosonde route; calc_stock then calc_expand and calc_reference using cp_helium. Include eligible consumed and irreversibly lost unused stock; exclude prior posted/carried manufacture.

Use calibrated mass/pressure-temperature-volume records with actual gas state and cylinder tare; reconcile supply and balloon compartments; no default gas factor or recovered-gas remanufacture.

- Selected flow: Compressed helium gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_helium`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Helium to air (`helium_air`)

Mandatory quantity determination: Species-specific measured/modelled atmospheric release from balloon and supply compartments using calc_gas and calc_reference; no supplier call. Unknown disappearance is a fate gap, not air.

Use actual release measurements or validated species-specific model with uncertainty; distinguish balloon-contained, recovered, air and unknown portions.

- Selected flow: Helium to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_helium_air`
- Sources: `ghg-product-2011`

### Process: Atmospheric analysis and prediction (`analysis`)

#### Inputs

##### Product flows

###### Alternating current (`compute_power`)

Mandatory quantity determination: Apply calc_energy then calc_expand and calc_reference using cp_compute_power.

Integrate calibrated job power traces, W*h/1000 kWh, and reconcile facility submeter totals including evidenced cooling allocation; cloud-included power is not charged again.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_compute_power)
  - Upper: max(H_compute_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for compute_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack server (`server`)

Mandatory quantity determination: Conditional on actual owned/leased equipment responsibility; calc_asset, calc_expand and calc_reference using cp_server. Eligible native draw alone is expandable; physical use of finalized/carried manufacture makes zero new supplier calls.

Match actual server configuration and scheduler telemetry to its own original stage account; do not add manufacture already included by cloud supplier.

- Selected flow: Rack server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_server`
- Sources: `ghg-product-2011`

###### Numerical weather prediction model output acquisition service (`nwp_data`)

Mandatory quantity determination: When actually acquired; allocate actual compatible service quantum to responsible cohort then calc_expand and calc_reference using cp_nwp_data.

Match purchased model-output product and delivery records; do not assume every provider runs a new global simulation for each client.

- Selected flow: Numerical weather prediction model output acquisition service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_nwp_data`
- Sources: `ghg-product-2011`

###### Cloud computing job service (`cloud_job`)

Mandatory quantity determination: When actually acquired; allocate actual compatible service quantum to responsible cohort then calc_expand and calc_reference using cp_cloud_job.

Reconcile scheduler logs with metered supplier activity and a compatible job service quantum; unsupported monetary-only charges are unresolved.

- Selected flow: Cloud computing job service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cloud_job`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Quality verification and calibration (`quality`)

#### Inputs

##### Product flows

###### Alternating current (`quality_power`)

Mandatory quantity determination: Apply calc_energy then calc_expand and calc_reference using cp_quality_power.

Submeter the actual review workstations; reconcile issue logs and causal allocation of unsuccessful checks.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_quality_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_quality_power)
  - Upper: max(H_quality_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for quality_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer (`workstation`)

Mandatory quantity determination: Conditional on actual owned/leased equipment responsibility; calc_asset, calc_expand and calc_reference using cp_workstation. Eligible native draw alone is expandable; physical use of finalized/carried manufacture makes zero new supplier calls.

Use configured asset inventory and actual workstation occupancy logs, including cp_duty work, rather than assumed computer mass or service life.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation`
- Sources: `ghg-product-2011`

###### Air thermometer calibration service (`calibration`)

Mandatory quantity determination: When actually acquired; allocate actual compatible service quantum to responsible cohort then calc_expand and calc_reference using cp_calibration.

Verify traceable thermometer certificates and actual event scope; other sensor calibrations need separate specific cards.

- Selected flow: Air thermometer calibration service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_calibration`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Dissemination and acceptance (`delivery`)

#### Inputs

##### Product flows

###### Alternating current (`delivery_power`)

Mandatory quantity determination: Apply calc_energy then calc_expand and calc_reference using cp_delivery_power.

Use delivery-system submeter records and event logs; remove power included in purchased transmission before expansion.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_power)
  - Upper: max(H_delivery_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Meteorological data transmission service (`transmission`)

Mandatory quantity determination: When actually acquired; allocate actual compatible service quantum to responsible cohort then calc_expand and calc_reference using cp_transmission.

Use provider telemetry and release acknowledgements with the same payload/time quantum; free publication is still an attributable resource use.

- Selected flow: Meteorological data transmission service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transmission`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Weather forecasting and meteorological service delivery (`reference_service`)

Count accepted contract-qualified deliveries without counting variables, ensemble members or downloads again unless each is separately the declared reference quantum.

- Selected flow: Weather forecasting and meteorological service delivery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_reference_service`
- Sources: `ghg-product-2011`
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

### Process: Finite archive and internal support (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_power`)

Mandatory quantity determination: Apply calc_energy then calc_expand and calc_reference using cp_support_power.

Meter actual internal corrections, archive verification and help work; link each resource interval to cp_duty and original delivery cohort rather than a purchased support session.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Meteorological data archival service (`archive`)

Mandatory quantity determination: When actually acquired; allocate actual compatible service quantum to responsible cohort then calc_expand and calc_reference using cp_archive.

Reconcile actual archive service periods with finite contractual duty and supplier boundary; unperformed future periods stay pending or separately scenario-labelled.

- Selected flow: Meteorological data archival service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_archive`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Physical residual custody and treatment (`residual`)

#### Inputs

##### Product flows

###### Completed manual dismantling of battery-containing radiosonde (`sonde_treatment`)

Mandatory quantity determination: Conditional on actual licensed operator completion: recovered whole radiosonde input through battery isolation and manual separation of circuit board and housing; completed input kg only. Excludes downstream battery/board/housing processing unless supplier proves inclusion; no assumed yield/credit. Apply calc_custody, calc_expand and calc_reference.

Match completion certificate and mass reconciliation to actual manual-dismantling supplier boundary, not a receipt-only or received-input dataset. Downstream route gaps remain explicit.

- Selected flow: Completed manual dismantling of battery-containing radiosonde
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sonde_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sonde_treatment)
  - Upper: max(H_sonde_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sonde_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded battery-containing radiosonde (`sonde_waste`)

Mandatory quantity determination: Newly discarded material only using calc_custody and calc_reference, assigned to original generating cohort. Opening waste is not generated again. Unrecovered material has explicit fate gap; no treatment or recycling credit without completion.

Reconcile actual weighed recovery, discard and operator custody records; retained usable equipment is nonwaste custody.

- Selected flow: Discarded battery-containing radiosonde
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sonde_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sonde_waste)
  - Upper: max(H_sonde_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sonde_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded natural rubber sounding balloon (`balloon_waste`)

Mandatory quantity determination: Newly discarded material only using calc_custody and calc_reference, assigned to original generating cohort. Opening waste is not generated again. Unrecovered material has explicit fate gap; no treatment or recycling credit without completion.

Reconcile actual weighed recovery, discard and operator custody records; retained usable equipment is nonwaste custody.

- Selected flow: Discarded natural rubber sounding balloon
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_balloon_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_balloon_waste)
  - Upper: max(H_balloon_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for balloon_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

The following ledgers are authored candidate rules informed by general allocation principles, not source-prescribed universal asset lives or recipes.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_pool | all inventory rows | Subdivide and directly attribute before allocating shared native quantities by evidenced causal drivers. Positive pools require finite nonnegative drivers and finite positive total; known zero pools bypass division; unknown is not zero. Include failed, repeated and idle responsibility and reach actual responsible output cohorts; a zero-output intermediate account is not a final sink. | `ghg-product-2011` |
| asset_history | station; radar; server; workstation | For each original stage validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled finalized histories; each carried V component is a finite signed environmental amount. Stage manufacture is mutually exclusively finalized, eligible unexpanded native, or already expanded carried. Fully expanded stages have native R=0 and cannot copy another stage R. Physical movement/use does not itself create manufacture. | `ghg-product-2011` |
| asset_draw | station; radar; server; workstation | After validation d=0 bypasses division and preserves R,V,C and history even when C=0 with burden remaining. Positive d requires C>0. Native D=R*d/C, R_next=R-D; or carried D_V=V*d/C, V_next=V-D_V, mutually exclusively; C_next=C-d. Known zero burden bypasses division but valid positive use still decrements C. Environmental vectors may be signed and are not nonnegative physical counts. | `ghg-product-2011` |
| asset_revision | station; radar; server; workstation | Evidenced prospective capacity revision changes C only, preserving N0, finalized history, R and every V component. Exhausted capacity with burden and proposed positive use requires revision or retirement settlement first; settle retirement residual to evidenced original responsible cohorts or disclose a gap; never erase history. | `ghg-product-2011` |
| stock_history | radiosonde; balloon; helium | Physical opening+new+return-in = consumption+unused irreversible loss+return-out+closing, with paired transfers separate. Each manufacture portion is mutually exclusively previously posted, eligible native, or expanded carried. Only eligible native consumed+irreversibly lost unused quantity expands; posted physical movements make zero calls; carried vectors post directly once. Preserve historical physical consumption and manufacture history independently of payment. Whole supplier quantities cannot be inferred from battery/gas components. | `ghg-product-2011` |
| settle_once | all inventory rows | Allocate cohort-native quantities first; expand only eligible upstream product/service inputs by q_native/S; add direct emissions and carried cohort vectors; divide original Q once. Waste generation and reference output do not expand. Per-reference display is equivalent reporting, not another normalization. Actual replaces matched scenario, or posts a versioned delta once, never both totals. | `ghg-product-2011` |
| no_credit | all inventory rows | Apply no avoided-weather-damage or recycling credits in this service inventory; cofunction allocation and client intervention consequences require explicit functions and independent justification. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_obs_power | observation | obs_power | foreground measurement/record and reconciliation | station/radar IDs; meter start/end kWh; UTC interval; sensor uptime; ancillary load; failed observation cycles; beneficiary drivers; supplier S MJ | Submeter actual station and radar electricity and reconcile grid invoices; separate outsourced observations. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kWh; MJ | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_compute_power | analysis | compute_power | foreground measurement/record and reconciliation | job ID; CPU/GPU type and count; CPU/GPU hours; memory; power trace W; elapsed hours; facility meter kWh; cooling inclusions; failed/repeated jobs; idle pool; driver ledger; supplier S MJ | Integrate calibrated job power traces, W*h/1000 kWh, and reconcile facility submeter totals including evidenced cooling allocation; cloud-included power is not charged again. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kWh; MJ | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_quality_power | quality | quality_power | foreground measurement/record and reconciliation | analyst workstation ID; start/end kWh; verification interval; forecast release ID; rework/failed checks; occupied workstation hours; supplier S MJ | Submeter the actual review workstations; reconcile issue logs and causal allocation of unsuccessful checks. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kWh; MJ | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_delivery_power | delivery | delivery_power | foreground measurement/record and reconciliation | publication server ID; meter kWh; release timestamp; actual transmission jobs; standby interval; shared clients; provider inclusions; supplier S MJ | Use delivery-system submeter records and event logs; remove power included in purchased transmission before expansion. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kWh; MJ | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_support_power | support | support_power | foreground measurement/record and reconciliation | duty ID; original cohort/Q; actual internal worker/task; workstation ID; incremental/metered kWh; dated work interval; pending version; matched scenario/replacement ID; supplier S MJ | Meter actual internal corrections, archive verification and help work; link each resource interval to cp_duty and original delivery cohort rather than a purchased support session. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kWh; MJ | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_station | observation | station | foreground measurement/record and reconciliation | asset/stage ID; model; sensor suite; housing/power/communications inclusions; original N0; finalized/native/carried mode; remaining R or signed V; original histories; finite remaining C station-hours; actual d; all beneficiaries; retirements; supplier S Item(s) | Reconcile procurement configuration, operational telemetry and original manufacturing account; no assumed station mass or life. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s); equipment-hours | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_radar | observation | radar | foreground measurement/record and reconciliation | radar/stage ID; band; antenna/transmitter/receiver configuration; buildings excluded/included; N0; posting mode; R or V; history; finite C scan-hours; actual d; failed/idle beneficiaries; capacity revision; supplier S Item(s) | Read radar logs and configuration bill; allocate only attributable share through calc_asset, with historical records retained. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s); equipment-hours | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_server | analysis | server | foreground measurement/record and reconciliation | server/stage ID; CPU/GPU model/count; memory; disk capacity; rack/chassis inclusions; N0; finalized/native/carried mode; R or V; history; finite C resource-hours; actual d; failed/idle/rework beneficiary assignment; supplier S Item(s) | Match actual server configuration and scheduler telemetry to its own original stage account; do not add manufacture already included by cloud supplier. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s); equipment-hours | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_workstation | quality | workstation | foreground measurement/record and reconciliation | computer/stage ID; CPU; memory; storage; monitor/peripheral inclusions; N0; posting mode; R or V; finalized history; C workstation-hours; d by quality/internal-support cohort; retirements; supplier S Item(s) | Use configured asset inventory and actual workstation occupancy logs, including cp_duty work, rather than assumed computer mass or service life. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s); equipment-hours | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_observation_data | observation | observation_data | foreground measurement/record and reconciliation | supplier; contract quantum; data streams; observing platforms; region; UTC period; quality flags; actual delivered units; supplier S Item(s); satellite/radar/ground manufacturing/operations inclusions; own-resource overlap | Reconcile actual access/acquisition records against supplier boundary; a data download does not acquire the entire satellite programme. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_nwp_data | analysis | nwp_data | foreground measurement/record and reconciliation | supplier; model/version; domain/grid; lead times; ensemble members; update cycle; contract quantum; delivered units; S Item(s); training/compute/observation inclusions; exclusions | Match purchased model-output product and delivery records; do not assume every provider runs a new global simulation for each client. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_cloud_job | analysis | cloud_job | foreground measurement/record and reconciliation | supplier; CPU/GPU/memory/storage configuration; contract job duration; run ID; actual jobs; failed jobs; idle reservation; supplier S Item(s); electricity/cooling/manufacture/training inclusions | Reconcile scheduler logs with metered supplier activity and a compatible job service quantum; unsupported monetary-only charges are unresolved. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_calibration | quality | calibration | foreground measurement/record and reconciliation | instrument serial; temperature range; uncertainty; calibration method; actual certificate date; calibration events; original beneficiaries; supplier S Item(s); transport inclusions | Verify traceable thermometer certificates and actual event scope; other sensor calibrations need separate specific cards. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_transmission | delivery | transmission | foreground measurement/record and reconciliation | supplier; network boundary; payload bytes; release IDs; transfer interval; redundancy; actual contract-defined transfers; S Item(s); data-centre power inclusions | Use provider telemetry and release acknowledgements with the same payload/time quantum; free publication is still an attributable resource use. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_archive | support | archive | foreground measurement/record and reconciliation | duty ID; original cohort/Q; payload size; replica count; actual storage start/end; access events; deletion evidence; contract-period quantum; actual units; pending/scenario version; supplier S Item(s); power/manufacture inclusions | Reconcile actual archive service periods with finite contractual duty and supplier boundary; unperformed future periods stay pending or separately scenario-labelled. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_radiosonde | observation | radiosonde | foreground measurement/record and reconciliation | lot/model; battery chemistry and included housing; complete-unit count; opening physical stock; receipts; launches; failed units; unused irreversible loss; returns; closing stock; prior posted/native/carried manufacture; supplier S Item(s); original stage manufacture N0; prior physical consumption and manufacturing history; finalized/native R/carried V for each physical portion; matching consumed/lost/returned portions | Reconcile whole-unit purchases and issue/launch records; component battery consumption cannot infer whole radiosonde manufacture. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_balloon | observation | balloon | foreground measurement/record and reconciliation | lot; actual elastomer formulation; uninflated measured kg; opening stock; receipts; launches; unused irreversible loss; returns; closing stock; posted/native/carried manufacture; supplier S kg; original stage manufacture N0; prior physical consumption and manufacturing history; finalized/native R/carried V for each physical portion; matching consumed/lost/returned portions | Weigh the actual natural-rubber balloon product on a calibrated balance; substitute materials require a distinct card and matched supplier. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kg | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_helium | observation | helium | foreground measurement/record and reconciliation | lot/purity; opening cylinder gas kg; new supplied kg; recovered charge kg; filled balloon kg; supply leak kg and fate; recovered/returned kg; closing cylinder kg; unused irreversible loss; native/carried/posted manufacture; S kg; original stage manufacture N0; prior physical consumption and manufacturing history; finalized/native R/carried V for each physical portion; matching consumed/lost/returned portions | Use calibrated mass/pressure-temperature-volume records with actual gas state and cylinder tare; reconcile supply and balloon compartments; no default gas factor or recovered-gas remanufacture. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kg | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_helium_air | observation | helium_air | foreground measurement/record and reconciliation | launch ID; gas species; balloon charge; evidenced release interval and compartment; supply leak/fate measurement; gas still contained; recovery; unknown fate; model calibration and uncertainty | Use actual release measurements or validated species-specific model with uncertainty; distinguish balloon-contained, recovered, air and unknown portions. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kg | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_sonde_waste | residual | sonde_waste | foreground measurement/record and reconciliation | device/lot; included battery; measured gross kg; actual discard/release designation; initial onsite/transit/operator stock; new generation; dispatch; receipt; completed treatment; return; unretrieved device location/fate; original cohort/Q | Reconcile actual weighed recovery, discard and operator custody records; retained usable equipment is nonwaste custody. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kg | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_balloon_waste | residual | balloon_waste | foreground measurement/record and reconciliation | balloon lot; gross discarded kg; actual waste designation; recovered/unretrieved split; onsite/transit/operator opening; new generation; dispatch; receipt; actual completion; return; known location/fate; unknown fraction; original cohort/Q | Reconcile actual weighed recovery, discard and operator custody records; retained usable equipment is nonwaste custody. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kg | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_sonde_treatment | residual | sonde_treatment | foreground measurement/record and reconciliation | operator permit; route technology; original cohort/Q; batch; onsite/transit/operator opening; dispatch; receipt; completion date/gross input kg; separated battery/board/housing destinations; pending kg; scenario/version; replacement ID; completed-input supplier S kg | Match completion certificate and mass reconciliation to actual manual-dismantling supplier boundary, not a receipt-only or received-input dataset. Downstream route gaps remain explicit. Mandatory aggregation calculation: retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | kg | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | per declared reference flow | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_reference_service | delivery | reference_service | foreground measurement/record and reconciliation | contract; delivery ID; function stratum; atmospheric variables/processes; domain/grid; lead time; update schedule; accepted delivery count Q; skill/uncertainty/availability; issue/acceptance times; archive/support deadlines; failures/rework allocation | Count accepted contract-qualified deliveries without counting variables, ensemble members or downloads again unless each is separately the declared reference quantum. | Item(s) | each actual event and period close | actual UTC interval and original cohort | actual operating site and named supplier | retain native totals and original cohort; applicable calculation rules ultimately per reference flow, dividing original Q once | original ledger, calibration/certificate, configuration, boundary, version and completeness reconciliation |
| cp_duty | support | nonexchange finite-duty event | event register, not inventory exchange | duty ID; original cohort/Q; contract deadline; actual staff/task/interval; cp_support_power readings; cp_workstation use d; cp_archive record; completed/pending status; scenario/actual version and replacement ID | Reconcile internal work logs with actual performing resources; unperformed portions remain pending duties, without inventing purchased support sessions | event; h | each fulfilment event | finite contract start/end and actual work intervals | original delivery responsibility | link original Q and performing resources; no new product exchange or lifetime duty share | contract, task log, resource records and version replacement chain |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | obs_power; compute_power; quality_power; delivery_power; support_power | E_MJ=3.6*E_kWh; power method E_kWh=sum(W*h)/1000. Attribute actual stage submeters/drivers first and remove supplier overlap. | measured kWh; W; h; stage and shared drivers; supplier inclusions | cohort native MJ | `ghg-product-2011` |
| calc_asset | station; radar; server; workstation | Apply every condition of asset_history, asset_draw and asset_revision. Only eligible native D enters calc_expand; carried D_V posts directly once; finalized manufacture tracks use with zero calls. | original N0; remaining R; signed V; remaining capacity C; actual d; history; prospective revision and retirement responsibility | cohort native manufacturing draw or carried vector | `ghg-product-2011` |
| calc_stock | radiosonde; balloon; helium | Reconcile physical and manufacturing portions separately under stock_history, preserving prior physical consumption. Attribute eligible native consumed and unused irreversibly lost manufacture to responsible cohorts; carried vector posts directly; posted manufacture makes zero new expansion. | physical opening; new receipts; consumption; unused loss; paired returns/transfers; physical closing; prior manufacture and consumption histories; native/carried mode | eligible native stock manufacture or carried vector and fate gaps | `ghg-product-2011` |
| calc_gas | helium_air | Close supply and balloon compartments separately: supply opening+new+recovered charge = balloon fill+evidenced supply release+return+supply closing+supply unknown; balloon fill = evidenced balloon air release+recovered gas+still contained+unknown. Unknown is not air; non-CO2 species do not use a CO2 combustion formula. | supply opening; new supply; recovered charge; balloon fill; supply release; return; supply closing; supply unknown; balloon air release; recovered gas; still contained gas; balloon unknown | evidenced helium air release kg; unknown fates separate | `ghg-product-2011` |
| calc_custody | sonde_waste; balloon_waste; sonde_treatment | Per original generating cohort: onsite close=onsite opening+new generation-dispatch; transit close=transit opening+dispatch-receipt; operator pending close=operator opening+receipt-completion; actual returns/transfers/losses separate. Verify each compartment; receipt is not completion. Old waste may receive current actual treatment with original Q and no regeneration; final completion of received material does not redispatch it. | onsite opening; transit opening; operator opening; new generation; dispatch; receipt; completion; returns/transfers/losses; original generating cohort/Q; actual/scenario version | waste and each custody compartment, and actual completed treatment input kg | `ghg-product-2011` |
| calc_expand | eligible upstream product/service inputs | Only eligible upstream product/service cohort inputs use q_native/S times compatible supplier vector B per S. S is finite positive with matching unit/boundary. Carried V, direct emissions, waste generation and reference output make zero supplier calls. | eligible cohort native q_native; compatible supplier S; supplier vector B per S; configuration/boundary evidence | expanded cohort vector | `ghg-product-2011` |
| calc_reference | all inventory rows | I_ref=(sum((q_native/S)*B)+sum(D_V)+direct)/Q; Q is finite positive accepted deliveries of the same original responsible cohort. Complete native allocation first; divide Q once; reference output is fixed at 1. Physical inventory amounts report on the same Q without re-expanding carried quantities. This sum is the cumulative inventory of the original cohort: retain previously finalized contributions assigned to this same Q exactly once; reconcile later incremental updates with, rather than substitute them for, that history. Do not add finalized history again when already included in a sum term. Contributions assigned to other cohorts stay outside Q. | expanded cohort vector; carried D_V; direct cohort vector; original accepted deliveries Q; matched actual/scenario replacement chain | inventory/vector per reference flow | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | all inventory rows | Original records must bind specific process, actual configuration/species, unit, original cohort and time; missing evidence cannot become zero. | Original ledger, meter calibration and supplier inclusions |
| quality_skill | reference_service | Retain verification, observing sources, error/skill metrics, horizon and uncertainty; do not claim equivalence across unequal delivery quality. | Acceptance specification and verification archive |
| quality_completeness | all inventory rows | Disclose actual covered, pending, scenario, unknown and missing routes together; measurement checking is not scientific approval. | Coverage matrix, duty version chain and fate evidence |

### Synthetic non-unit accounting example

All numbers are synthetic arithmetic demonstrations, not operating recipes or factors. Q=4 accepted deliveries of one explicitly identical contract quantum. One illustrative environmental component x has the declared abstract unit u_x; signed examples are allowed because x is an accounting vector component, not a physical count.

A compute electricity pool is 20 kWh=72 MJ. It contains 16 kWh successful jobs, 2 kWh failed reruns and 2 kWh idle. Actual causal beneficiaries are A=12 kWh and B=8 kWh, including failure/idle assigned to their responsible delivery cohorts. A has Q=4; B is a separate real output cohort, not a zero-output sink. Supplier reference S=36 MJ with B_x=10 u_x per S gives A=43.2/36*10=12 u_x, B=28.8/36*10=8 u_x; total 20 u_x conserved. A reports 3 u_x per delivery once.

An eligible native server stage has original N0=2 Item(s), finalized prior manufacture 0.5 and remaining R=1.5; C=30 resource-hours, d_A=6. D_A=0.3 Item(s), R_next=1.2, C_next=24. Matched manufacture supplier S=2 Item(s), B_x=40 u_x yields 6 u_x for A. A separate carried station stage has N0=1, all original manufacture already expanded, native R=0, V_x=12 u_x, C=12 station-hours, d_A=3; D_V=3 u_x, V_next=9, C_next=9, zero supplier calls. A separately declared signed component y in abstract units u_y starts V_y=-4, draws -1 and leaves -3; it is not a physical count. A C-only prospective revision from 9 to 18 preserves N0=1, R=0, V=(9 u_x,-3 u_y) and all history; next d=6 for other beneficiaries draws (3 u_x,-1 u_y), leaving V=(6 u_x,-2 u_y),C=12, never borrowing server R. A reports only its first carried draw, including -1/4=-0.25 u_y per delivery; the later other-beneficiary draw is outside A. A valid d=0 with C=0,R=0.2 preserves the account without division; positive use is blocked pending evidenced revision or retirement. At retirement the remaining R/V is settled to evidenced responsible cohorts or recorded as an unresolved gap.

Whole radiosonde stock: original 10 complete units, historical physical consumption 2 and already-finalized manufacture for 6 units (including those 2); opening physical stock 8 consists of 4 previously posted and 4 eligible native units. Current use 4 (2 posted+2 native), irreversible unused loss 1 native, return 1 posted and closing 2 (1 posted+1 native): 8=4+1+1+2. Manufacturing closes separately: posted history 6 unchanged, native current draw 3 and remaining native 1; supplier S=2 complete units with B_x=8 u_x gives 12 u_x once for A, including the unused loss. Whole-unit manufacture cannot be inferred from battery mass; loss location/fate remains unknown, not air.

Helium supply: opening 1 kg, new 2, recovered charge 0 = fill 2+measured supply air release 0.1+return 0.2+closing 0.7+unknown 0. Balloon compartment: fill 2=measured/model-validated air release 1.5+recovered 0.2+still contained 0.1+unknown 0.2. Evidenced air is 1.6 kg (0.4 kg/delivery); 0.2 kg is an explicit fate gap, not air. The recovered 0.2 is paired custody, not new manufacture; whole supply conservation does not close that fate gap. For this synthetic gas account original N0=3 kg manufacture is already posted, eligible R=0 and carried V=0, with no earlier physical consumption: opening 1 kg plus new physical receipt 2 kg whose manufacture was already posted. Manufacture history remains 3 kg posted regardless of physical movement or payment; no new upstream helium call is added.

Radiosonde waste (gross mass independently weighed, not inferred from the stock unit example): onsite opening 0.4 kg+new generation 0.6-dispatch 0.7=onsite closing 0.3; transit opening 0.1+dispatch 0.7-receipt 0.6=transit closing 0.2; operator opening 0.2+receipt 0.6-completion 0.5=operator pending 0.3. New generation alone reports 0.6 kg, not the opening stocks. Supplier S=2 kg completed manual-dismantling input with B_x=4 u_x gives 1 u_x for current 0.5 kg completion, all bound here to original A Q=4. Scenario 0.8 kg completion (1.6 u_x) is replaced by actual 0.5 kg plus pending 0.3 kg, not added. Final operator completion 0.3 kg adds 0.6 u_x once; no redispatch or regeneration. Separate onsite 0.3 and transit 0.2 remain explicit pending custody, and battery/board/housing downstream routes remain unresolved; partial operator completion is not total final waste closure. Physical total is conserved: 0.4+0.1+0.2+0.6=1.3 kg initially, then 0.3+0.2+0.3+0.5=1.3, and after the final operator event 0.3+0.2+0.8=1.3; returns/transfers/losses in this synthetic custody example are zero. Different historical generating cohorts retain their own original Q.

A finite internal correction duty for original A is first scenario 2 kWh then actual 1 kWh (3.6 MJ) in cp_support_power with its real worker/workstation interval in cp_duty; actual replaces matched scenario, leaves a separately identified unperformed duty pending, and calls the compatible electricity supplier S=36 MJ,B_x=10 once for 1 u_x. Its original workstation stage has N0=1 Item(s), fully finalized manufacture history 1, R=0,V=0,C=10 workstation-hours. The actual internal task uses d=0.5 h in its recorded first interval and leaves C=9.5, making zero manufacture calls after valid-state checks and zero-burden bypass. At final completion the second actual 1 kWh replaces the pending forecast, contributing another 1 u_x once. Its disjoint second actual 0.5 h interval within the same finite contract deadline leaves workstation C=9; manufacture history, R=0,V=0 remain unchanged and the duty is settled. It is not a purchased support session or an asset-lifetime obligation.

For the explicitly covered initial component only, A has compute 12+server manufacture 6+carried station 3+stock manufacture 12+completed treatment 1+actual internal support 1=35 u_x; I_ref=35/4=8.75 u_x/delivery. Final operator completion adds 0.6 and final internal duty adds 1, so the covered total is 36.6/4=9.15 u_x/delivery. Helium direct emission is a separately named species/compartment component, never added to abstract x. Other real observation/dissemination/archive burdens and unresolved fates are outside this arithmetic example, not declared zero or complete service results.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | reference_service | Require all nine semantically matched qualifiers, finite positive original Q, unique reference output and actual acceptance; count support cannot stand in for service identity. | `ghg-product-2011` |
| validate_ledgers | all inventory rows | Check finiteness/nonnegativity/capacity bounds before every asset branch, original stage histories, stock use/loss and exclusive manufacturing modes, preventing native/carried/finalized duplication. Known zero may bypass division; unknown must block. | `ghg-product-2011` |
| validate_routes | all inventory rows | Check one specific exchange per card, process-owned protocol and compatible unit; add cards for actual extra routes. Each supplier S is finite positive and boundary-compatible; only eligible product/service inputs expand. Actual waste treatment requires completion evidence and original Q. | `ghg-product-2011` |
| validate_fate_duty | helium_air; sonde_waste; balloon_waste; sonde_treatment; support_power; archive | Verify gas, onsite/transit/operator compartments and finite duties separately; air releases need species/fate evidence and unknown is not air. Match actual/scenario replacement or versioned delta once and bind internal duties to actual resources; retain all pending and unresolved downstream scope. | `ghg-product-2011` |
| validate_truth | all inventory rows | Checks, projection and bilingual alignment do not establish acceptance, scientific/translation approval or publication; missing evidence and inconclusive relationships remain review-required. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | A named meteorological service input only after functional/boundary compatibility and actual/scenario verification |
| allowed_use | Service modelling with compatible function, domain, horizon, quality and responsibility |
| excluded_use | Universal industry average, perfect prediction, avoided-loss credit, whole satellite-programme charging or unsupported lifecycle compliance |
| required_metadata | Nine qualifiers; original Q, period, location, configuration, supplier S/boundary, version and responsible cohort |
| required_quality_disclosure | Actual covered, pending, scenario, unverified UUIDs, unresolved routes, unknown fates, verification and uncertainty |
| update_trigger | Contract/quality/method/supplier/configuration change, new actual duty or treatment completion, and evidenced prospective capacity revision |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, complete PDF pages 426–429: https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category, parent and neighboring identity only; no inventory factors, lifetimes, allocation or consequential-method rules. |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), complete PDF pages 30,33,38,44,64,65 (printed 28,31,36,42,62,63): https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, boundary/exclusion disclosure and allocation principles; GHG scope does not replace multi-impact LCA, detailed ledgers are authored candidate policy with no empirical factors. |
| mss-forecasting | official_guidance | Meteorological Service Singapore, Forecasting, sections Preparing the Weather Forecast through Challenges in Forecasting Tropical Weather, official HTML snapshot 2026-12-07: https://www.weather.gov.sg/forecasting-2/ | Process concept of observation, communication, analysis, prediction, dissemination and quality limits; not universal grids, timesteps, intensities, asset lives or skill requirements. |
