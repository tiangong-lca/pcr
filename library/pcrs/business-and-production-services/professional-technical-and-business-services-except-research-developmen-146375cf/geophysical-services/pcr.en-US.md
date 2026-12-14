---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.geophysical-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Geophysical services

## 1. Scope and Applicability

This provider-independent category supplies information on subsurface earth formations using seismographic, gravimetric, magnetometric and other subsurface surveying methods. It includes the actual contracted acquisition, processing and information delivery strata; it is not confined to seismic work or one instrument brand. Land, marine and airborne operations are conditional actual routes, not mandatory additions to every engagement. UN classification supports category meaning only.

Separate advice, guidance and anomaly evaluation under 83411, own-account mineral exploration/evaluation information as an intellectual property original under 83413, and test drilling/boring under 54320. A purchased geophysical survey may be an input to consulting, with no duplicate supplier/internal scope. A combined contract needs function subdivision. Client resource extraction, construction or operation is a separately scoped study; no discovery success or avoided-impact credit is implicit.

The cards are authored candidate operational protocols, not empirical recipes. Before modelling an actual unrepresented route add its specific source/instrument, platform, fuel, each chemical, direct species, sample/consumable, refrigerant and waste/treatment cards. No explosive recipe, survey intensity, generic fuel consumption or service life is supplied. Unknown applicability remains a gap.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.geophysical-services |
| classification_refs | CPC 3.0 83412 |
| covered_products | Full subsurface-information category across seismic, gravity, magnetic and other methods |
| excluded_products | 83411 consulting; 83413 own-account IP original; 54320 test drilling; unrelated surface surveying/map-making |
| representative_product | One specified subsurface-information engagement |
| production_route | Contract qualification → actual acquisition → processing/interpretation → accepted delivery → finite closeout |
| market_state | Contracted information service, independent of discovery outcome |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Qualified geophysical subsurface-information engagement |
| How much | 1 completed engagement with explicit survey extent |
| How well | Declared method, depth sensitivity, spatial extent, resolution, accuracy, uncertainty and contract acceptance; no universal numeric threshold |
| How long or cycle | Actual acquisition/delivery interval and finite contractual follow-up deadline |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed geophysical subsurface-information engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract and function; seismic gravity magnetic or other method; land marine airborne or data-only route; area line-length depth and temporal extent; resolution accuracy uncertainty and acceptance; retained and purchased scope; platform and source specification; period and finite follow-up deadline; original completed cohort Q; supplier inclusions stocks capital custody and waste |

Declare every qualifier in dataset metadata or referenced scope records. Count support does not establish service identity or comparability.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `m_reference` | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is 1. Original Q must be finite positive compatible completed engagements; hours, line-km, area and discovery are qualifiers/drivers, not alternative denominators. |
| `m_energy` | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh = sum(W*h)/1000; MJ = kWh*3.6. Preserve actual meter and supplier delivery boundary. |
| `m_mass` | fuel paper waste and species | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure mass; volume conversions require actual density/temperature; treatment uses actual gross completed-input basis, never a constituent proxy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Qualified contract and documented opening stocks, prior data and assets |
| starting_condition_role | Observed foreground start; no automatic zero upstream history |
| product_classification_scope | All methods and actual routes in section 1 |
| recursive_input_rule | Purchased survey is one compatible upstream input; retain supplier scope and remove duplicate internal stages without unbounded recursion |
| upstream_dataset_requirement | Eligible input needs finite positive compatible supplier reference S, property/unit, geography, time, configuration/grade and included stages |
| disclosure | Disclose capital, shared/idle work, direct species, stocks, custody, pending duties, exclusions and uncertainty |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `b_category` | classification | Retain the complete category and separate 83411,83413,54320 by contractual function. | `unsd-cpc3-2025` |
| `b_service` | boundary | Candidate boundary includes actual contracted acquisition, mobilization, processing, delivery, upstream inputs, declared capital, failed/rework/idle resources and finite obligations. GHG source supports general functional scope and disclosure only; this detailed boundary is authored candidate policy. | `ghg-product-2011` |
| `b_route_gaps` | actual route | Before data production add every missing atomic route card/protocol; actual airgun/explosive/electromagnetic source details and emissions require evidence. Purchased inclusive platforms and internal resources cannot overlap. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `acquire` | Acquisition and field operations | conditional | actual contracted retained or purchased scope | foreground stage | original cohort Q engagements |
| `interpret` | Processing and interpretation | required | actual contracted retained or purchased scope | foreground stage | original cohort Q engagements |
| `closeout` | Delivery and finite settlement | required | actual contracted retained or purchased scope | foreground stage | original cohort Q engagements |

### Process: Acquisition and field operations (`acquire`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`field_power`)

Metered electricity for acquisition instruments and source equipment; allocate cohort-native MJ before supplier expansion. Exclude electricity already inside purchased packages.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered electricity for acquisition instruments and source equipment; allocate cohort-native MJ before supplier expansion. Exclude electricity already inside purchased packages.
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

###### Digital relative gravimeter (`gravimeter`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Digital relative gravimeter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_gravimeter`
- Sources: `ghg-product-2011`

###### Proton-precession magnetometer (`magnetometer`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Proton-precession magnetometer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_magnetometer`
- Sources: `ghg-product-2011`

###### Digital seismic recorder (`seismic_recorder`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Digital seismic recorder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_seismic_recorder`
- Sources: `ghg-product-2011`

###### Diesel survey road vehicle (`road_vehicle`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Diesel survey road vehicle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_road_vehicle`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_road_vehicle)
  - Upper: max(H_road_vehicle)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for road_vehicle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel survey vessel (`survey_vessel`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Diesel survey vessel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_vessel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_vessel)
  - Upper: max(H_survey_vessel)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_vessel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Turbine survey aircraft (`survey_aircraft`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Turbine survey aircraft
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_aircraft`
- Sources: `ghg-product-2011`

###### Diesel fuel (`diesel`)

Actual fuel withdrawn/consumed/lost by the retained compatible platform; stock portions follow a_stock; upstream supply excludes combustion which is separately species-specific. No fuel intensity default.

- Selected flow: Diesel fuel
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual fuel withdrawn/consumed/lost by the retained compatible platform; stock portions follow a_stock; upstream supply excludes combustion which is separately species-specific. No fuel intensity default.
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

###### Aviation turbine kerosene (`kerosene`)

Actual fuel withdrawn/consumed/lost by the retained compatible platform; stock portions follow a_stock; upstream supply excludes combustion which is separately species-specific. No fuel intensity default.

- Selected flow: Aviation turbine kerosene
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual fuel withdrawn/consumed/lost by the retained compatible platform; stock portions follow a_stock; upstream supply excludes combustion which is separately species-specific. No fuel intensity default.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_kerosene`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_kerosene)
  - Upper: max(H_kerosene)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for kerosene
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Contracted gravimetric subsurface survey (`purchased_gravity`)

Only the actual purchased gravity acquisition package with scope, area, depth sensitivity, resolution, acceptance and supplier reference S; exclude its included internal instruments/platform fuel. Other purchased methods need separate atomic cards.

- Selected flow: Contracted gravimetric subsurface survey
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only the actual purchased gravity acquisition package with scope, area, depth sensitivity, resolution, acceptance and supplier reference S; exclude its included internal instruments/platform fuel. Other purchased methods need separate atomic cards.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_purchased_gravity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_gravity)
  - Upper: max(H_purchased_gravity)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_gravity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`water`)

Conditional actual purchased potable tap water for field crew or cleaning; not cooling water or seawater. Split actual other grades and wastewater chemistry before modelling.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Conditional actual purchased potable tap water for field crew or cleaning; not cooling water or seawater. Split actual other grades and wastewater chemistry before modelling.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Actual fossil fuel combustion CO2 only, measured or fuel consumed × measured fossil carbon fraction × evidenced oxidized-to-CO2 fraction × 44/12. Fuel spills/losses are not automatically air. Zero supplier calls.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual fossil fuel combustion CO2 only, measured or fuel consumed × measured fossil carbon fraction × evidenced oxidized-to-CO2 fraction × 44/12. Fuel spills/losses are not automatically air. Zero supplier calls.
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

###### Nitrogen dioxide, to air (`nitrogen_dioxide`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Conditional actual NO2 species from controlled combustion; use species-resolved measurement or validated engine/load-specific model. A total NOx-as-NO2 figure cannot establish actual NO2 species mass. Zero supplier calls.

- Selected flow: nitrogen dioxide `08a91e70-3ddc-11dd-96e5-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual NO2 species from controlled combustion; use species-resolved measurement or validated engine/load-specific model. A total NOx-as-NO2 figure cannot establish actual NO2 species mass. Zero supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_nitrogen_dioxide`
- Sources: `ghg-product-2011`

### Process: Processing and interpretation (`interpret`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`compute_power`)

Metered electricity for processing and interpretation computers; allocate cohort-native MJ before supplier expansion. Exclude electricity already inside purchased packages.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered electricity for processing and interpretation computers; allocate cohort-native MJ before supplier expansion. Exclude electricity already inside purchased packages.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

###### Portable laptop computer (`laptop`)

Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.

- Selected flow: Portable laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual controlled asset only. Eligible unexpanded native manufacture draw D under a_asset; already-posted physical movements make zero calls, carried vector D_V posts directly once. Do not infer a complete platform for purchased acquisition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_laptop`
- Sources: `ghg-product-2011`

###### Uncoated woodfree office paper (`paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual printed delivery paper consumed or irreversibly lost; paper is chemical-pulp-based without assumed composition fractions; apply a_stock and exclude previously posted manufacture.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual printed delivery paper consumed or irreversibly lost; paper is chemical-pulp-based without assumed composition fractions; apply a_stock and exclude previously posted manufacture.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper)
  - Upper: max(H_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery and finite settlement (`closeout`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`followup_power`)

Metered electricity for actual internal correction and contractual follow-up; allocate cohort-native MJ before supplier expansion. Exclude electricity already inside purchased packages.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered electricity for actual internal correction and contractual follow-up; allocate cohort-native MJ before supplier expansion. Exclude electricity already inside purchased packages.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_followup_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_power)
  - Upper: max(H_followup_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Repulping of discarded uncoated office paper (`paper_recycling`)

Conditional actual hydropulping and screening of this waste at a verified mill, completed-input kg basis. Includes documented receiving-to-pulping/screening stages only; separated pulp, rejects and wastewater destinations require records, no assumed yield or substitution credit. Pending receipt is not completion; downstream routes remain gaps until evidenced.

- Selected flow: Repulping of discarded uncoated office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual hydropulping and screening of this waste at a verified mill, completed-input kg basis. Includes documented receiving-to-pulping/screening stages only; separated pulp, rejects and wastewater destinations require records, no assumed yield or substitution credit. Pending receipt is not completion; downstream routes remain gaps until evidenced.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_recycling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Completed geophysical subsurface-information engagement (`reference_service`)

1 Item(s) reference flow; original cohort Q contains only compatible completed engagements; failure, rework, idle and finite follow-up resources retain responsible cohort attribution.

- Selected flow: Completed geophysical subsurface-information engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_reference_service`
- Sources: `ghg-product-2011`

##### Waste flows

###### Discarded uncoated office paper (`wastepaper`)

Newly discarded paper only; opening stored waste is custody, not newly generated. Waste output has zero supplier calls; treatment is separate.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly discarded paper only; opening stored waste is custody, not newly generated. Waste output has zero supplier calls; treatment is separate.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wastepaper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastepaper)
  - Upper: max(H_wastepaper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastepaper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `a_pool` | all shared resources | Subdivide first. Assign directly attributable resources; otherwise finite nonnegative causal drivers cover every beneficiary, including unsuccessful, idle and follow-up work. Positive pools require a finite positive driver sum; known-zero pools bypass division, unknown is not zero. Failure/rework/idle must reach the responsible completed cohorts or remain an explicit unresolved gap; a zero-output holding account is not a final sink. Economic fallback needs justification and sensitivity. | `ghg-product-2011` |
| `a_expand` | eligible upstream inputs only | One operation: allocate cohort-native quantity, expand eligible unexpanded upstream product/service INPUT q_native/S using finite positive compatible supplier S, add direct and carried cohort vectors, then divide original finite positive Q once. V is a finite signed environmental vector, never supplier S. Direct elementary outputs and waste generation make zero calls. Per-reference display is equivalent reporting, never a second normalization. | `ghg-product-2011` |
| `a_asset` | each asset manufacture portion | Validate finite nonnegative original N0, remaining R, phase capacity C, use d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V before every branch. Each portion is mutually exclusive: finalized manufacture, eligible unexpanded native R, or already-expanded carried V. Valid d=0 preserves all state without division even C=0 with burden. Positive d needs C>0. Native D=R*d/C, R_next=R-D; carried D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden bypasses division after validation, positive use still decrements capacity. Already-posted/carried physical movement makes no manufacturing calls; only native D calls compatible manufacture supplier. Prospective evidence-based capacity revision changes C only, preserving N0, history, R and every V component. Before positive draw with C=0 and burden, revise prospectively or settle retirement residual to responsible original cohorts; do not erase history, omit residual or invent lifetime. | `ghg-product-2011` |
| `a_stock` | consumable stock | Reconcile opening physical + receipts = consumed + irreversibly lost + returned/transferred + closing on compatible mass basis. Opening physical excludes previously physically consumed stock. Manufacture posting/payment are separate facts. Native, finalized and carried portions remain exclusive; consumed and irreversible unused loss draw eligible native manufacture once or carried vector once; finalized movements have zero new manufacture. Unknown loss fate remains a gap, never automatic air. | `ghg-product-2011` |
| `a_custody` | waste and nonwaste custody | Separate new generation, onsite storage, dispatch, transit, receipt and actual completion. Onsite closing=opening+generation-dispatch; transit closing=opening+dispatch-receipt; operator pending closing=opening+receipt-completion, with actual returns/transfers/losses separately entered. Historical stored waste keeps original generating Q and is not generated again. Nonwaste retained/returned samples are custody only until actually waste-designated. Current operational treatment gets no automatic asset-lifetime share. Actual treatment input uses compatible completed-input S; receipt alone is insufficient. Match actual to scenario event once by replacement or versioned delta; never dispatch again material already received. | `ghg-product-2011` |
| `a_duty` | finite contractual obligations | Use a nonexchange event register linking original cohort Q, deadline, internal/purchased performer, resource-row IDs, actual intervals, pending/scenario version and final settlement. Internal follow-up uses actual followup_power and laptop resources, never a fabricated purchased support session. Actual treatment/support duties are event obligations, not durable lifetime fractions. At completion replace matched pending resource forecasts once; unresolved performing resources block completeness. | `ghg-product-2011` |

The detailed stock, capacity, custody and event policies above are authored candidate accounting controls; GHG supports functional scope, disclosure and general allocation principles, not these specific formulas or mandatory capital coverage. No universal cut-off, recovery yield or avoided-product credit is adopted.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_field_power` | `acquire` | field_power | traceable foreground ledger | meter ID; opening kWh; closing kWh; load W; interval h; included loads; supplier; all beneficiary drivers; duty ID | Read calibrated submeter for acquisition instruments and source equipment; reconcile shared bill and logged power-time intervals; W*h/1000 gives kWh, multiply 3.6 for MJ. | MJ | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_compute_power` | `interpret` | compute_power | traceable foreground ledger | meter ID; opening kWh; closing kWh; load W; interval h; included loads; supplier; all beneficiary drivers; duty ID | Read calibrated submeter for processing and interpretation computers; reconcile shared bill and logged power-time intervals; W*h/1000 gives kWh, multiply 3.6 for MJ. | MJ | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_followup_power` | `closeout` | followup_power | traceable foreground ledger | meter ID; opening kWh; closing kWh; load W; interval h; included loads; supplier; all beneficiary drivers; duty ID | Read calibrated submeter for actual internal correction and contractual follow-up; reconcile shared bill and logged power-time intervals; W*h/1000 gives kWh, multiply 3.6 for MJ. | MJ | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_gravimeter` | `acquire` | gravimeter | traceable foreground ledger | asset ID; sensor type; calibration range; included controller; battery; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_magnetometer` | `acquire` | magnetometer | traceable foreground ledger | asset ID; sensor; logger; tow or ground configuration; battery; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_seismic_recorder` | `acquire` | seismic_recorder | traceable foreground ledger | asset ID; channels; geophones included; storage; battery; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_laptop` | `interpret` | laptop | traceable foreground ledger | asset ID; CPU; memory; storage; display; battery; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_road_vehicle` | `acquire` | road_vehicle | traceable foreground ledger | asset ID; vehicle mass; engine; instrument fittings; included components; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_survey_vessel` | `acquire` | survey_vessel | traceable foreground ledger | asset ID; hull; engines; displacement; installed instruments; included components; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_survey_aircraft` | `acquire` | survey_aircraft | traceable foreground ledger | asset ID; airframe; engines; installed instruments; included components; original N0; finalized history; remaining R; signed V; phase capacity C; actual draw d; all beneficiaries; revisions; retirement owner | Read serial/configuration record, actual operating-hour or survey-use log and original manufacturing ledger; reconcile included instruments with separate cards, capacity history and all failed/idle responsibility. No default lifetime. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_diesel` | `acquire` | diesel | traceable foreground ledger | batch; actual diesel grade and density; opening physical stock; receipts; consumed; return; loss; closing; original manufacture state; platform hours; carbon fraction; oxidation evidence | Reconcile calibrated tank dip or mass meter, purchase delivery and platform fuel logs; convert volume only with measured compatible density and temperature; distinguish onboard generation and propulsion from purchased inclusive services. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_kerosene` | `acquire` | kerosene | traceable foreground ledger | batch; actual aviation kerosene grade and density; opening physical stock; receipts; consumed; return; loss; closing; original manufacture state; platform hours; carbon fraction; oxidation evidence | Reconcile calibrated tank dip or mass meter, purchase delivery and platform fuel logs; convert volume only with measured compatible density and temperature; distinguish onboard generation and propulsion from purchased inclusive services. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_purchased_gravity` | `acquire` | purchased_gravity | traceable foreground ledger | contract; survey extent; method; delivered package quantity; acceptance; supplier S; unit; included and excluded stages; original Q | Match signed acquisition contract and accepted data manifest to supplier package reference; check overlapping subcontractor records and internal acquisition logs. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_water` | `acquire` | water | traceable foreground ledger | water meter; grade; opening m3; closing m3; uses; supplier; all beneficiaries; wastewater destination | Read calibrated water meter or traceable supplied volume and issue records; reconcile use and wastewater route, never use an electricity meter. | m3 | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_paper` | `interpret` | paper | traceable foreground ledger | batch; grade; opening physical kg; receipts; print use; loss; returns; closing; prior physically consumed kg; finalized/native/carried portions | Weigh issued paper and rejects with calibrated scale; reconcile physical balance separately from manufacture posting and payment; weigh actual gross paper, not sheet count without measured conversion. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_wastepaper` | `closeout` | wastepaper | traceable foreground ledger | original cohort Q; waste batch; opening onsite; new generation; dispatch; transit opening; receipt; operator opening; completed; returns; transfers; closing compartments | Weigh newly waste-designated paper; reconcile dated transfer notes, operator receipts and actual completion certificates separately for each original batch. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_paper_recycling` | `closeout` | paper_recycling | traceable foreground ledger | waste batch; original Q; technology; completion date; completed input kg; supplier S kg; receiving scope; pulp kg; rejects kg; wastewater kg; moisture; output destinations; version replaced | Verify dated mill completion record and compatible completed-input supplier dataset; reconcile incoming waste and process outputs on documented water/moisture basis; preserve pending scenarios separately. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_fossil_co2` | `acquire` | fossil_co2 | traceable foreground ledger | platform; fuel batch; actual consumed kg; fossil carbon fraction; oxidized CO2 fraction; air compartment; monitoring; non-CO2 carbon; spill fate; uncertainty | Use calibrated exhaust measurement or fuel carbon balance specific to engine duty and composition; reconcile non-CO2 carbon separately; no factor or oxidation default. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_nitrogen_dioxide` | `acquire` | nitrogen_dioxide | traceable foreground ledger | engine; load intervals; NO2 concentration; dry/wet basis; exhaust volume; temperature; pressure; species model; air compartment; uncertainty | Integrate compatible NO2 concentration and calibrated exhaust flow over actual operating intervals or document validated species model; do not copy the CO2 carbon formula. | kg | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |
| `cp_reference_service` | `closeout` | reference_service | traceable foreground ledger | contract; method stratum; platform; extent; depth; resolution; accuracy; uncertainty; deliverable manifest; acceptance; completion period; original Q; finite duty deadline | Reconcile signed scope, accepted data/interpretation package and dated completion register; rejected attempts are not extra successful outputs; retain actual failed work responsibility. | Item(s) | each actual event and closing reconciliation | original cohort period plus finite actual settlement | actual performing site/platform/supplier | per declared reference flow | calibration; source records; versions; reconciliation; uncertainty |

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_duty` | `closeout` | finite internal obligation register | nonexchange event register | event ID; original cohort Q; deadline; performer; actual start/end; actual h; followup_power MJ; laptop asset ID and draw; resource protocol IDs; pending scope; scenario version; actual version; replaced event; final completion | Reconcile signed correction duty with dated internal work log, cp_followup_power meter intervals and cp_laptop capacity ledger; preserve unmatched pending tasks and replace matched resources once. | event; h; MJ; Item(s) | each event/version | original contract through finite deadline | actual internal performing office/site | nonexchange register; link actual resources then original Q once | contract; work log; resource records; unique replacement link |
| `cp_sample_custody` | `acquire` | actual retained or returned sample custody | nonexchange custody register | sample ID; owner; opening kg; acquired kg; returned kg; archived kg; transfer kg; newly waste-designated kg; actual chemistry; original Q; closure | Weigh actual samples and track signed custody movements; retained/returned nonwaste does not become waste merely by storage. New discarded samples require exact waste and route cards before modelling. | kg | each actual custody event | acquisition through actual return/discard/closure | named field/archive/operator | physical custody only; no supplier expansion; original Q retained | scale calibration; signed chain of custody; actual fate |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_energy` | field_power; compute_power; followup_power | E_MJ=3.6*E_kWh; E_kWh=sum(W*h)/1000 when power integration is used; reconcile meter delta and shared pool without double-counting. | meter delta; W; h; beneficiary drivers | E_MJ | `ghg-product-2011` |
| `c_inventory` | all inventory rows | For each cohort apply a_pool, a_asset/a_stock as relevant, then a_expand; only eligible INPUT q_native/S expands; add direct and carried vectors and divide original Q once. Reference output fixed 1. | native quantities; compatible supplier S; direct species; signed carried V; original Q | inventory per reference flow | `ghg-product-2011` |
| `c_closeout` | wastepaper; paper_recycling; followup_power | Apply a_custody and a_duty by original event ID and Q; distinguish actual completed quantities from pending versions and settle once. | opening compartments; new generation; dispatch; receipt; completion; event versions; performing resources; original Q | closed custody and finite duty ledger | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | service and routes | All required qualifiers, actual method/platform/source configuration and acceptance; unresolved route is explicit. | contract and acquisition logs |
| `dq_identity` | all rows | Use actual flow identity, chemistry/configuration and compatible units/S; blank UUID remains pending, not substituted by count identity. | direct identity object and supplier references |
| `dq_balance` | assets stock waste duties | Reconcile every branch and compartment, signed vectors and original histories; unknown is not zero. | versioned original ledgers and completion records |

### Synthetic non-unit examples — not defaults

Every scalar environmental example below is a declared abstract component U, not kg CO2e or an emission factor. Original cohort Q=2 compatible engagements. Shared electricity pool 60 MJ has drivers 20 and 40 for this cohort and another responsible cohort (including its failed/idle work), so this cohort gets 20 MJ. Compatible supplier reference S=5 MJ has vector 10 U: 20/5=4 calls, vector 40 U. Reference reporting 20 MJ/2=10 MJ and 40 U/2=20 U are equivalent, with no second division.

An eligible native instrument manufacture portion N0=1 item has finalized history 0.4 item and R=0.6 item, C=60 h, d=15 h: D=0.15 item, R_next=0.45, C_next=45 h. Supplier S=2 items with 100 U gives 0.075 calls and 7.5 U. A distinct carried portion has original N0=1 item, already-expanded native history 1 item, R=0; its original vector12 U reconciles as previously posted4 U plus remaining V=8 U, C=40 h,d=10 h: D_V=2 U,V_next=6 U,C_next=30 h. Prospective revision of that remaining C from 30 to 50 h preserves N0=1 item, already-expanded native history 1 item, R=0 and V=6 U; later d=10 h draws 1.2 U leaving V=4.8 U,C=40 h. Retirement must assign residual 4.8 U to evidenced original beneficiaries, not delete it. For a separate valid native no-use account N0=0.2,R=0.2,finalized history0,C=0,d=0,V=0, all state is preserved without division. A separate carried no-use account N0=1,expanded native history1,R=0,original vector3 U,prior posted0,V=3 U,C=0,d=0 likewise preserves all state; positive use blocks until prospective revision/retirement. Invalid negative/nonfinite state blocks even with zero burden.

Paper opening physical stock 10 kg excludes historically physically consumed 4 kg. Opening portions are finalized manufacture 4 kg, eligible native 3 kg and carried 3 kg carrying 6 U. No receipts; 6 kg consumed (2/2/2 by portion) and 1 kg irreversibly lost (0/0/1) leave 3 kg closing (2/1/0). Finalized 2 kg movement makes zero new calls; native 2 kg / supplier S=4 kg with 12 U gives 6 U; carried consumed/lost 3 kg posts all 6 U once. The 1 kg loss physical fate is UNKNOWN and remains an explicit gap, not air or default waste.

For a separate paper-waste event assigned original Q=2, opening onsite/transit/operator pending are 2/1/3 kg. New generation=4 kg, dispatch=5 kg, receipt=4 kg and actual completion=5 kg yield closing 1/2/2 kg respectively: 2+4-5=1,1+5-4=2,3+4-5=2; total opening6+new4=completed5+closing5. Actual completion supplier S=2 kg with 6 U gives 5/2 calls and 15 U. Pending 5 kg remains a separate scenario, no actual call. Later dispatch only onsite 1 kg; receipt transit2+new dispatch1=3 kg; completion existing operator2+receipt3=5 kg, leaving all compartments zero. Final actual replaces matched pending 5 kg once (15 U), total completed10 kg, actual vector30 U; final second stage never redispatches operator-held material. Historic opening6 kg is not newly generated. Archive sample 7 kg returned intact remains nonwaste custody and creates zero waste.

Internal finite correction duty D1 keeps original Q=2. Pending forecast: followup_power 12 MJ and laptop native draw 0.02 item. Partial actual v1 performs 4 MJ and 0.005 item, leaving forecast 8 MJ and 0.015 item. Final actual v2 adds 6 MJ and 0.01 item; replace the remaining forecast, so actual totals are 10 MJ and 0.015 item, not forecast+actual. Electricity S=5 MJ/10 U gives 20 U; laptop S=2 items/100 U gives 0.75 U, with laptop N0=1 item, finalized history0.5, opening R=0.5,C=100 h: partial d=1 h draws0.005 leaving R=0.495,C=99 h; final d=2 h draws0.01 leaving R=0.485,C=97 h, conserved finalized history0.5+draw0.015+remaining0.485=1. Cohort total=20.75 U, per reference=10.375 U once. No purchased support-session exchange exists; register links D1 to followup_power/laptop, actual intervals and final completion. Until final, remaining duty scope is pending and incomplete.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `v_complete` | data package | Reject missing required qualifiers, nonpositive/nonfinite Q or S, overlapping supplier/internal scopes, unassigned failed/idle burden, invalid asset/stock states or missing physical fates. Unknown is not zero. | `ghg-product-2011` |
| `v_settlement` | custody and finite obligations | Check every opening and closing compartment separately; receipt is not completion. Pending versions and unresolved downstream treatment remain disclosed incomplete scope; final actual replaces matched forecast once under original generating Q. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified foreground service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible declared method/extent/quality service input |
| excluded_use | Automatic discovery credit, own-account IP valuation, generic survey default or customer extraction footprint |
| required_metadata | Every qualifier; original Q; supplier S; period/geography; asset/stock/event versions; method strata |
| required_quality_disclosure | Unresolved UUIDs/routes, direct-species gaps, unknown fates, pending settlement and sensitivity |
| update_trigger | Changed method/platform/source, quality, supplier, capacity evidence, actual completion or corrected history |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pages 426–428](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Category and neighboring exclusions only; no LCA recipe/factor |
| `ghg-product-2011` | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, PDF pages 30,33,38,44,64–65](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | General functional unit, services, boundary disclosure, allocation and scenario principles only; operational protocols, capacity/stock/custody/event formulas are authored candidates, not source-prescribed or universal capital inclusion |
