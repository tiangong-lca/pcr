---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-technical-testing-and-analysis-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Other technical testing and analysis services

## 1. Scope and Applicability

This PCR covers cross-provider technical or scientific testing that does not alter the tested object and is not elsewhere classified: on-site radiographic, magnetic and ultrasonic defect examination, radiological weld inspection, certification of ships, aircraft and dams, certification/authentication of works of art, and other qualifying residual technical analysis. Distinguish the purpose and delivered decision from the technique. Certification dossiers, visual/documentary art authentication, noncontact imaging and physical NDT are separate functional strata, not interchangeable service units. [un-cpc-2025]

Exclude insurance damage assessments, periodic road-vehicle technical inspection, medical/dental analysis, maintenance/repair, composition/purity testing, physical-property material tests and complete integrated machinery performance tests belonging to their own categories. Client asset manufacture, operation and interventions prompted by a report are outside this service inventory; a separate goal-and-scope-appropriate study is needed for those systems or claimed avoided effects. No legal certification threshold, defect acceptance level, authentication certainty, radiation practice instruction or environmental intensity is prescribed here. [un-cpc-2025; ghg-product-2011]

The detailed collection, capacity, custody, event-settlement and supplier-expansion algorithms below are authored candidate modelling policy informed by general functional-unit/boundary/allocation principles in ghg-product-2011. UN classification supports category identity only. The GHG source does not prescribe these algorithms, asset lives, chemical recipes or multi-impact completeness. No default numerical range is supplied.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-technical-testing-and-analysis-services |
| classification_refs | CPC 3.0 83449 |
| covered_products | Nonaltering technical/scientific residual testing; NDT; ship/aircraft/dam certification; art authentication |
| excluded_products | Exclude insurance damage assessments, periodic road-vehicle technical inspection, medical/dental analysis, maintenance/repair, composition/purity testing, physical-property material tests and complete integrated machinery performance tests belonging to their own categories. Client asset manufacture, operation and interventions prompted by a report are outside this service inventory; a separate goal-and-scope-appropriate study is needed for those systems or claimed avoided effects. No legal certification threshold, defect acceptance level, authentication certainty, radiation practice instruction or environmental intensity is prescribed here. [un-cpc-2025; ghg-product-2011] |
| representative_product | One completed, accepted technical examination and report for a specified object and protocol |
| production_route | Scope definition; access/setup; actual technique or documentary examination; independent interpretation; report; finite contracted duties |
| market_state | Delivered technical testing/certification/authentication service with specified evidence and uncertainty |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a specified nonaltering technical examination and documented decision |
| How much | One completed service engagement, original cohort Q accepted engagements |
| How well | Declared object, technique, examination extent, detection/decision criteria and report acceptance; no universal pass threshold |
| How long or cycle | Declared examination dates and finite report retention/follow-up deadline; no assumed lifetime guarantee |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specified other technical testing and analysis service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | service stratum and decision purpose; object identity and condition; technique and examination extent; location and dates; quality and acceptance criteria; report deliverable; original cohort Q; retention and finite follow-up deadline; supplier and asset boundary; uncertainty and exclusions |

Declare every qualifier in the foreground package; count identity supports the unit only, not service identity or comparability.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | service_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Original Q is finite positive accepted engagements with one declared scope; reference output =1. Do not convert hours, test points or certificates to engagements without a documented equivalence. |
| electricity_conversion | test_electricity; report_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | E_MJ=3.6*E_kWh; integrated W*h/1000 gives kWh, not MJ. Supplier reference must share the energy basis. |
| capacity_unit | reusable instrument share | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Instrument N0/R/D use items; C/d use matched instrument-hours. No arbitrary per-machine kg conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client object accepted in documented nonaltered condition; actual technology and resource histories declared |
| starting_condition_role | Foreground service starting condition, not zero upstream burden of purchased inputs |
| product_classification_scope | Residual category defined in Scope; external classification does not determine inventory intensity |
| recursive_input_rule | Use bounded purchased subservice reference and prevent overlap with own resource ledger |
| upstream_dataset_requirement | Compatible product/technology, native unit, provider boundary, geography/date and S>0; carried vectors posted without repeated expansion |
| disclosure | Disclose optional capital/overhead, technique gaps, identity gaps, pending duties and client-system exclusion |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `service_boundary` | Include preparation, calibration/check runs attributable to the cohort, access travel, examination, decision/report, actual contracted finite retention/follow-up, consumables, shared equipment share and service-generated waste. Disclose optional overhead/capital boundary; do not call this a complete client-asset lifecycle. | ghg-product-2011 |
| `technique_gate` | Record radiographic source type: electrical X-ray is not an isotope. Isotope radiography requires actual nuclide/activity/date, sealed-source provenance and manufacture, shielding/transport, decay and custody/return/disposal records with additional atomic cards; activity is not an air emission. Film routes need actual film, developer/fixer species and silver-bearing waste cards. Other couplants, wet magnetic carriers, penetrants, fuel, cooling, flight/access platforms, dust species and fates need distinct actual cards. Missing applicable cards are explicit completeness gaps, never zeros. Documentary/visual art authentication can legitimately have no such physical consumables. | un-cpc-2025; ghg-product-2011 |
| `recursive_supplier` | A purchased same-category subservice is an upstream input with declared scope and compatible supplier reference S; do not also collect its included native resources. Count support alone does not identify this service or establish equivalence across strata. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| engagement | Preparation and access | required | Every engagement; travel only when actual | foreground service stage | original cohort Q engagements |
| examination | Technical examination or authentication | required | Select actual function and technique; absence requires evidence | foreground service stage | original cohort Q engagements |
| report | Interpretation, report and finite follow-up | required | Every delivered decision; purchases only if actual | foreground service stage | original cohort Q engagements |
| residual | Waste designation, custody and completed treatment | required | Actual waste and service-specific finite obligations | foreground service stage | original cohort Q engagements |

### Process: Preparation and access (`engagement`)

#### Inputs

##### Product flows

###### Purchased rail passenger transport (`rail_travel`)

Actual passengers times route distance, allocated to all benefiting engagements; no commuting default.

- Selected flow: Rail passenger transport service
- Flow property / unit: Transport service / passenger-km
- Amount rule: Actual passengers times route distance, allocated to all benefiting engagements; no commuting default.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

### Process: Technical examination or authentication (`examination`)

#### Inputs

##### Product flows

###### Examination electricity (`test_electricity`)

3.6 times measured test kWh; include actual warm-up, standby, failure and rework; matched machine-time estimate only if metering unavailable.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times measured test kWh; include actual warm-up, standby, failure and rework; matched machine-time estimate only if metering unavailable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_test_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_test_electricity)
  - Upper: max(H_test_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for test_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Digital X-ray generator manufacture share (`xray_generator`)

Only actual electrically generated digital radiography: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.

- Selected flow: Digital X-ray generator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only actual electrically generated digital radiography: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_xray_generator`
- Sources: `ghg-product-2011`

###### Ultrasonic flaw detector manufacture share (`ultrasonic_detector`)

Only actual ultrasonic defect examination: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.

- Selected flow: Ultrasonic flaw detector
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only actual ultrasonic defect examination: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ultrasonic_detector`
- Sources: `ghg-product-2011`

###### Magnetic inspection yoke manufacture share (`magnetic_yoke`)

Only actual magnetic examination: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.

- Selected flow: Magnetic inspection yoke
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only actual magnetic examination: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_magnetic_yoke`
- Sources: `ghg-product-2011`

###### Digital imaging camera manufacture share (`imaging_camera`)

Only actual art or certification imaging: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.

- Selected flow: Digital imaging camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only actual art or certification imaging: eligible unexpanded native draw D under asset_share; carried-vector branch makes zero new manufacture calls. Physical custody movement is nonexpandable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_imaging_camera`
- Sources: `ghg-product-2011`

###### Glycerol for on-site couplant mixing (`glycerol`)

Only an evidenced glycerol-water ultrasonic route: eligible consumed plus irreversible unused-loss mass; do not infer a standard recipe.

- Selected flow: Glycerol, specified purity
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only an evidenced glycerol-water ultrasonic route: eligible consumed plus irreversible unused-loss mass; do not infer a standard recipe.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_glycerol`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glycerol)
  - Upper: max(H_glycerol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glycerol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Deionized water for mixing and recovery rinse (`deionized_water`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. It applies to supplied deionised water, not automatically to distilled water or an unverified reagent-water grade; no default mass/volume conversion is adopted.

Measured supplied grade for actual mixing/rinse; no generic cooling-water substitution.

- Selected flow: Deionised water `5b3acbab-2518-4406-8736-d21f222d757a`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured supplied grade for actual mixing/rinse; no generic cooling-water substitution.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_deionized_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deionized_water)
  - Upper: max(H_deionized_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for deionized_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dry magnetite inspection powder (`magnetite`)

Only actual dry magnetite route; net fresh eligible manufacture and separately traced recovered reuse; no assumed aerosol carrier.

- Selected flow: Magnetite powder, dry inspection grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual dry magnetite route; net fresh eligible manufacture and separately traced recovered reuse; no assumed aerosol carrier.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_magnetite`
- Sources: `ghg-product-2011`

### Process: Interpretation and report (`report`)

#### Inputs

##### Product flows

###### Report desktop workstation manufacture share (`report_workstation`)

Only an actual report desktop workstation contributes eligible native manufacturing draw D; finalized or carried physical use makes zero new manufacture calls and its carried vector posts directly once. Use original-stage and actual-hour records, with no assumed machine mass or life.

- Selected flow: Desktop computer workstation, specified included configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible native manufacture draw D for actual report desktop workstation; posted or carried physical movements make zero new calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_report_workstation`
- Sources: `ghg-product-2011`

###### Report and archive electricity (`report_electricity`)

3.6 times attributable workstation/archive kWh over specified report and retention scope; finite follow-up uses cp_followup and same performing resource row.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times attributable workstation/archive kWh over specified report and retention scope; finite follow-up uses cp_followup and same performing resource row.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_report_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_report_electricity)
  - Upper: max(H_report_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for report_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optional report paper (`report_paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual paper consumed plus irreversible unused loss, excluding manufacture already posted or carried; woodfree does not establish a pulp composition fraction.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual paper consumed plus irreversible unused loss, excluding manufacture already posted or carried; woodfree does not establish a pulp composition fraction.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_report_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_report_paper)
  - Upper: max(H_report_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for report_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased independent specialist review (`specialist_review`)

Only actual purchased review with compatible finite deliverable and supplier S; exclude resources already within provider dataset; internal follow-up is never replaced by purchased sessions.

- Selected flow: Independent technical dossier review service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only actual purchased review with compatible finite deliverable and supplier S; exclude resources already within provider dataset; internal follow-up is never replaced by purchased sessions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_specialist_review`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Delivered service (`service_output`)

1 Item(s)

- Selected flow: Specified other technical testing and analysis service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_service_output`
- Sources: `ghg-product-2011`

### Process: Waste custody and treatment (`residual`)

#### Inputs

##### Product flows

###### Conditional completed aqueous-waste treatment (`glycerol_waste_treatment`)

Only operator-confirmed compatible glycerol-water wastewater, measured completed-input kg. Includes receipt/preconditioning, aerobic reactor and liquid-solid separation; excludes transport and downstream sludge disposal, which require separate actual cards before claiming route completeness. No default yield or credit.

- Selected flow: Aerobic biological treatment service for accepted glycerol-water wastewater
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only operator-confirmed compatible glycerol-water wastewater, measured completed-input kg. Includes receipt/preconditioning, aerobic reactor and liquid-solid separation; excludes transport and downstream sludge disposal, which require separate actual cards before claiming route completeness. No default yield or credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_glycerol_waste_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glycerol_waste_treatment)
  - Upper: max(H_glycerol_waste_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glycerol_waste_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Generated glycerol-water waste (`aqueous_waste`)

Newly waste-designated gross mixture kg, not all archived or returned samples; generation makes zero supplier calls.

- Selected flow: Glycerol-water wastewater, composition measured
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly waste-designated gross mixture kg, not all archived or returned samples; generation makes zero supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_aqueous_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_aqueous_waste)
  - Upper: max(H_aqueous_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for aqueous_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded dry magnetic inspection residue (`magnetite_residue`)

Actual discarded powder residue kg; separately trace reusable recovery. Treatment route remains unresolved until actual chemistry/operator evidence selects a distinct input card; generation is not treatment.

- Selected flow: Magnetite inspection powder residue, contamination specified
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual discarded powder residue kg; separately trace reusable recovery. Treatment route remains unresolved until actual chemistry/operator evidence selects a distinct input card; generation is not treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_magnetite_residue`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_magnetite_residue)
  - Upper: max(H_magnetite_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for magnetite_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded report paper (`paper_waste`)

Actual discarded paper kg, including unused irreversible loss; no default recycling credit or disposal route.

- Selected flow: Uncoated printing paper waste, contamination specified
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual discarded paper kg, including unused irreversible loss; no default recycling credit or disposal route.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `cohort_pool` | Subdivide by engagement and technique first. For an unavoidable positive shared pool P, use measured causal drivers w_i finite nonnegative with finite sum(w)>0 and p_i=P*w_i/sum(w). Include failed/rework/idle resource responsibility through evidenced benefiting output cohorts; a zero-output intermediate account is not a final sink. Known P=0 bypasses division; unknown is not zero. Justify alternatives and sensitivity when no physical driver is defensible; leave unresolved final responsibility as a gap. | ghg-product-2011 |
| `asset_share` | Preserve original manufacture stage N0 and finalized history. Before every branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled history and finite signed environmental vector V. Each stage is exclusively finalized, eligible unexpanded native R, or already-expanded carried V: never copy R into a carried account. Valid d=0 preserves R,V,C and history without division even C=0. Positive d requires C>0. Native D=R*d/C; R_next=R-D; carried D_V=V*d/C; V_next=V-D_V; in either exclusive branch C_next=C-d. Known-zero burden bypasses division only after validation and positive use still decrements C. Physical custody/use of finalized or carried manufacture makes zero supplier calls. Prospective evidenced C-only revisions conserve N0/history/R/every V component. At retirement allocate residual to actual responsible beneficiaries; immediate retirement and later continued-use are alternative branches. | ghg-product-2011 |
| `expansion_once` | Allocate native quantities to cohorts first. Only eligible unexpanded upstream product/service INPUTS call a compatible supplier once using q_native/S, with finite S>0 matching unit, configuration, provider scope and completed/received basis. S is distinct from signed carried V. Add direct elementary/cohort carried vectors once, then divide the sum by finite original Q>0 once. Reference output is fixed at one. Direct emissions, waste-generation outputs and physical stock/asset movements make zero supplier calls; actual treatment is a separate specific route INPUT. Consumable manufacture portions are mutually exclusive: finalized, native eligible, or carried. Include irreversible unused loss in native/carried responsibility and preserve prior posting; gross material balance does not establish species or fate. | ghg-product-2011 |
| `waste_and_events` | Separate generation, storage, dispatch, receipt and completed treatment. Onsite closing=onsite opening+new generation-dispatch; transit closing=transit opening+dispatch-receipt; operator pending closing=operator opening+receipt-completion; record other actual returns/transfers/losses separately. Each opening waste keeps original generating Q; never generate it again. Actual treatment retains that Q and replaces a matched scenario or posts a versioned delta once; receipt is not completion and already-received waste is never redispatched at final completion. Current operational treatment receives no durable lifetime share. A finite contractual follow-up/treatment duty is a nonexchange event for its original cohort, not an asset-lifetime fraction; connect actual performing resource rows and unique settlement key, retain unperformed/pending scope explicitly. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_rail_travel` | engagement | rail_travel | meter/ledger and original evidence | trip ID; passenger count; origin; destination; route km; engagement IDs; supplier reference S | Tickets and route distance records; distinguish actual travel from cancellation fees and avoid adding operator fuel already included. | passenger-km | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_test_electricity` | examination | test_electricity | meter/ledger and original evidence | meter ID; opening kWh; closing kWh; interval; machine ID; power W; duration h; beneficiary drivers; supplier S | Calibrated electricity submeter differences; verify nonoverlap; W times h /1000 gives kWh, then multiply 3.6 for MJ. | MJ | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_xray_generator` | examination | xray_generator | meter/ledger and original evidence | asset serial; tube/generator configuration; electrical source; detector type; included control computer; shielding inclusion; portable battery inclusion; original stage ID; N0; finalized native history; remaining R; signed carried V; remaining capacity C in h; actual d in h; all beneficiary IDs; retirement responsibility; supplier S | Reconcile original manufacture ledger and serial-linked usage logs including failures/idle; no assumed instrument mass or life. Keep native and carried accounts mutually exclusive. | Item(s) | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_ultrasonic_detector` | examination | ultrasonic_detector | meter/ledger and original evidence | asset serial; probe/transducer type and count; cable inclusion; channel count; included display and battery; acquisition electronics; original stage ID; N0; finalized native history; remaining R; signed carried V; remaining capacity C in h; actual d in h; all beneficiary IDs; retirement responsibility; supplier S | Reconcile original manufacture ledger and serial-linked usage logs including failures/idle; no assumed instrument mass or life. Keep native and carried accounts mutually exclusive. | Item(s) | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_magnetic_yoke` | examination | magnetic_yoke | meter/ledger and original evidence | asset serial; yoke power type; magnet configuration; included battery and cables; duty log; test geometry; original stage ID; N0; finalized native history; remaining R; signed carried V; remaining capacity C in h; actual d in h; all beneficiary IDs; retirement responsibility; supplier S | Reconcile original manufacture ledger and serial-linked usage logs including failures/idle; no assumed instrument mass or life. Keep native and carried accounts mutually exclusive. | Item(s) | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_imaging_camera` | examination | imaging_camera | meter/ledger and original evidence | asset serial; sensor and lens configuration; included battery; storage memory; lighting inclusion; image acquisition hours; original stage ID; N0; finalized native history; remaining R; signed carried V; remaining capacity C in h; actual d in h; all beneficiary IDs; retirement responsibility; supplier S | Reconcile original manufacture ledger and serial-linked usage logs including failures/idle; no assumed instrument mass or life. Keep native and carried accounts mutually exclusive. | Item(s) | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_glycerol` | examination | glycerol | meter/ledger and original evidence | batch ID; purity; opening kg; receipts kg; returns kg; consumed kg; unused lost kg; closing kg; prior posted portion; native R; carried V; measured waste fractions; fate evidence | Weigh containers with tare correction and reconcile stock. Record component mass separately from gross mixed waste; lost material is not automatically air. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_deionized_water` | examination | deionized_water | meter/ledger and original evidence | supply lot; grade; calibrated vessel tare kg; full kg; collected kg; residual kg; density and temperature if volume used | Gravimetric collection or calibrated water meter with documented density conversion; never electricity-meter readings. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_magnetite` | examination | magnetite | meter/ledger and original evidence | powder batch; grade; fresh kg; recovered kg; issued kg; returned kg; loss kg; residue kg; opening kg; closing kg; manufacture history | Weighed issue/return/recovery records; recovered powder cannot acquire a second manufacture burden; actual dust species and fate need separate measurement. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_report_electricity` | report | report_electricity | meter/ledger and original evidence | workstation ID; electricity meter ID; opening kWh; closing kWh; interval; measured power W; duration h; archive capacity-time driver; retention start; contractual end; all beneficiaries; event ID; supplier S | Calibrated submeter or measured power-state integration; allocate archive pool only across evidenced beneficiaries and finite intervals. | MJ | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_report_paper` | report | report_paper | meter/ledger and original evidence | paper grade; grammage g/m2; sheet area m2; sheets issued; unused returns; unused loss; physical opening and closing kg; prior physical consumption; manufacture history | Weigh or convert evidenced area times grammage /1000; distinguish previously consumed paper from remaining physical stock whose manufacture is finalized. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_specialist_review` | report | specialist_review | meter/ledger and original evidence | contract ID; deliverable scope; reviewer; completion; review count; supplier S; included boundary; exclusions; engagement | Reconcile accepted supplier deliverable and activity reference with invoices; payment alone is insufficient. | Item(s) | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_glycerol_waste_treatment` | residual | glycerol_waste_treatment | meter/ledger and original evidence | original generation ID; original Q; operator permit and accepted chemistry; completed batch ID; completed kg; received kg; completion evidence; supplier completed-input S; separated liquid and sludge kg; downstream route gaps; forecast version; settlement key | Use process completion certificate and measured batch-input mass, not custody receipt. Verify compatible supplier boundary and track unresolved sludge/effluent routes. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_aqueous_waste` | residual | aqueous_waste | meter/ledger and original evidence | original generation ID; original Q; gross kg; component fractions; onsite opening; new generation; dispatched; transit opening; received; operator opening; completed; returns and losses; final compartment measurements | Weigh sealed waste container and reconcile each custody compartment; old opening waste retains its original generating Q without being generated again. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_magnetite_residue` | residual | magnetite_residue | meter/ledger and original evidence | residue lot; contamination; gross discarded kg; recovered kg; onsite stock; dispatch; receipt; completed treatment; route evidence; original Q | Container tare/gross weighing plus transfer manifest; retain original cohort and unknown final fate explicitly. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_paper_waste` | residual | paper_waste | meter/ledger and original evidence | paper lot; discarded kg; retained documents kg; returned kg; confidentiality treatment; dispatch; receipt; completion; original Q | Weigh designated waste; document archival custody separately; actual recycling/destruction requires compatible separate technology card. | kg | each event and period reconciliation | whole original cohort and actual duty tail | actual provider and performing site | per declared reference flow | calibration; original tickets/logs; stock/custody reconciliation; compatible supplier S |
| `cp_report_workstation` | report | report_workstation | original asset ledger | serial; processor model/count; memory capacity; storage type/capacity; display; power supply and included peripherals; original stage ID; N0; finalized native history; exclusive remaining native R or signed carried V; remaining capacity C in h; actual report/finite-follow-up d in h; all beneficiaries; prospective capacity revision; retirement responsibility; supplier S | Reconcile asset register to actual report/re-read and standby logs and matched manufacture configuration; do not duplicate computing resources included in purchased cloud supplier | Item(s) | each use and version | original cohort through finite deadline | actual reporting site | per declared reference flow | original manufacture evidence; hour ledger; native/carried exclusivity and configuration audit |
| `cp_service_output` | report | service_output | acceptance register | engagement IDs; accepted Q; object; stratum; technique; extent; criteria; report; dates; deadline; exclusions | Match signed acceptance to actual complete report; count comparable engagements only | Item(s) | each deliverable | original reporting cohort | contracted provider | Q finite positive; output Q/Q=1 | acceptance and qualifier audit |
| `cp_followup` | report | nonexchange finite contractual duty | nonexchange event register | original event ID; original cohort Q; contract deadline; duty scope; performing process report/examination; actual resource row IDs and protocol IDs; resource quantities; forecast version; matched scenario ID; completion; pending scope; unique settlement key | Read contract and actual work logs; link each actual performing resource: examination electricity to cp_test_electricity, report/archive electricity to cp_report_electricity and instrument use to its actual protocol. If both electricity resources occur, link both without overlap; no purchased-session proxy for internal work | event; native row units | each version and actual performance | original cohort through finite deadline | actual performing report/examination site | Nonexchange event: post actual linked native resources or scenario/delta once, original Q unchanged; pending scope stays explicit | contract; work log; resource meters; scenario replacement and unique-key audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| energy | test_electricity; report_electricity | E_MJ=3.6*(closing_kWh-opening_kWh); alternative E_kWh=sum(W*h)/1000. Verify interval and allocation. | opening kWh; closing kWh; W; h; allocation drivers | cohort MJ | ghg-product-2011 |
| native_stock | glycerol; magnetite; report_paper | Physical closing=opening+receipts-returns-consumed-unused_loss, with recovery/transfers recorded separately; eligible manufacture is consumed+irreversible_loss after separating finalized/native/carried portions. | opening; receipts; returns; consumed; unused loss; closing; original manufacture histories | stock reconciliation and eligible native quantity or carried vector | ghg-product-2011 |
| supplier_normalization | eligible upstream inputs | After cohort allocation, sum(q_native/S * supplier_vector) + direct_vector + carried_vector; divide this cohort sum by original Q once. | allocated q_native; compatible S>0; supplier vector; direct vector; carried V; original Q>0 | inventory per 1 service | ghg-product-2011 |
| asset_draw | instrument manufacture | Apply validated exclusive native/carried branches in asset_share; C-only prospective revision preserves all histories and burden. | N0; R; C; d; V; finalized history | native D or carried D_V; remaining state | ghg-product-2011 |
| calc83449_custody | waste | Apply three separate opening+inflow-outflow custody equations in waste_and_events; retain original generating Q and distinct actual treatment completion. | onsite opening; transit opening; operator opening; new generation; dispatch; receipt; completion; other transfers | three closing compartments | ghg-product-2011 |
| event_settlement | cp_followup | Actual replaces matched forecast once, or post actual-minus-forecast delta under unique key; pending scope and original Q remain. | original event; Q; resource protocols; actual quantities; matched forecast; version; settlement key; completion; pending scope | once-only event contribution | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | each actual technique | Qualifiers, instrument configuration, supplied material grade and uncertainty must be explicit; no unsupported substitution | contract, report, actual protocol and identity read |
| q_complete | whole inventory | Reconcile physical and manufacture ledgers independently; disclose missing technique/route/identity evidence, nonapplicable exchanges and pending duties | original logs, balance, version history and completion certificate |

### Synthetic accounting example, not default data

A synthetic ultrasonic cohort has Q=4 accepted engagements and a finite internal re-read obligation F1. Actual main examination uses 8 kWh, report uses 2 kWh; initial F1 forecast is 1.5 kWh and 3 instrument-hours. Partial state keeps F1 pending, with 10 kWh actual and a separately labelled 1.5 kWh scenario: total 11.5 kWh=41.4 MJ, not completed actual. Final actual F1 uses a synthetic 0.6 kWh of examination electricity under cp_test_electricity and 0.4 kWh of report-workstation electricity under cp_report_electricity, plus 2 instrument-hours under cp_ultrasonic_detector. These two measured electricity components have distinct resource/meter records and do not overlap; their sum is 1 kWh, not an empirical power or intensity default. The nonexchange cp_followup event links both electricity protocols and the instrument protocol to original Q=4 and the same F1 unique settlement key. Replace its matched 1.5 kWh forecast once (delta -0.5 kWh): final examination electricity is 8+0.6=8.6 kWh and report electricity is 2+0.4=2.4 kWh, so total electricity remains 11 kWh=39.6 MJ. Supplier electricity S=6 MJ gives 6.6 calls; per-service reporting is 9.9 MJ, not another division of the expanded result. F1 is complete; pending scope is zero only with closure evidence.

For the same native instrument stage N0=1 item, finalized history=0.2 item, R=0.8 item, C=40 h and main draw 10 h: D=0.2 item, remaining R=0.6,C=30. Partial F1 forecast draw 3 h would add 0.06 item under a labelled scenario, not history. Actual F1 draw 2 h gives 0.04 item; total actual D=0.24 item, R_next=0.56,C_next=28; 0.2+0.24+0.56=1. Compatible manufacture supplier S=2 items gives 0.12 calls. As an alternative already-expanded carried account of that original stage, eligible R=0 and finite signed V=(8,-2) in explicitly abstract environmental-component units uA,uB; with C=40,d=12, draw=(2.4,-0.6), remaining=(5.6,-1.4), C=28; zero new manufacture calls. These are mutually exclusive representations. The following prospective continuation and immediate-retirement examples are separate hypothetical branches outside the base Q=4 inventory. A prospective C=56 revision preserves R=0.56 in the native account (or V=(5.6,-1.4) in the carried account); next d=7 gives native D=0.07,R=0.49,C=49 or carried draw=(0.7,-0.175), remaining=(4.9,-1.225),C=49. Alternative immediate retirement at the pre-revision state settles R=0.56 or V=(5.6,-1.4) to evidenced responsible cohorts and cannot then continue use. The final base-Q4 expanded sum below includes only main10h+actual F1 2h (native D=0.24 or its exclusive carried representation); neither this additional7h nor any retirement residual is posted to that base sum. Later actual use or settlement requires its own evidenced responsible cohort and actual resource accounts; neither hypothetical branch establishes a zero-energy future use. Valid d=0 preserves even a C=0 remaining-burden state without division; unknown/invalid states block before this branch.

Synthetic consumable/waste closure for this cohort: glycerol opening 0.6 kg+new receipts 0.2=consumed 0.4+unused irreversible loss 0.1+physical closing 0.3 kg. Opening physical stock comprises 0.1 kg with previously finalized manufacture to be consumed, 0.2 kg carried to be consumed, and 0.3 kg with finalized manufacture that remains physically in stock; none of this 0.6 kg was physically consumed before opening. New receipt 0.2 kg is native eligible: 0.1 consumed and 0.1 irreversibly lost. Thus of 0.5 kg leaving stock, consumed 0.4=finalized0.1+native0.1+carried0.2, and unused loss0.1 is native. The carried 0.2 kg has V_stock=(0.6,-0.1) uA,uB for this entire portion, posted directly once; these histories are traced, not inferred from cash payments. Manufacture supplier S=5 kg gets 0.04 calls for native 0.2 kg only; carried vector posts once, finalized portion gets zero new calls. Actual fate evidence assigns consumed glycerol 0.4 and unused loss 0.1 wholly to collected aqueous waste, with deionized water input 1.5 kg: gross new waste=2 kg, glycerol fraction=0.25; no air loss is inferred. No magnetite, paper, rail, purchased review or other technique applies in this synthetic cohort; absence is documented rather than assumed for the category.

Same-period custody has onsite opening 0.3 kg from older cohort Q_old=3, transit opening 0.1 kg and operator opening 0.2 kg also from that older cohort. New generation=2 kg, dispatch=1.8 kg, receipt=1.7 kg, completed=1.2 kg. Closing onsite=0.3+2-1.8=0.5, transit=0.1+1.8-1.7=0.2, operator pending=0.2+1.7-1.2=0.7 kg. Old/new tags show dispatch old0.3/new1.5, receipt old0.4/new1.3 and completion old0.6/new0.6; closing new is onsite0.5/transit0.2/operator0.7, old all zero. Total 2.6=1.2 completed+1.4 pending. Compatible completed-input treatment S=10 kg gives actual old0.06 calls/Q_old and new0.06 calls/Q, with pending new1.4 kg separately scenario0.14 calls/Q. Actual does not equal receipt. Later receive transit0.2, dispatch remaining onsite0.5 then receive0.5; complete remaining1.4. Final actual old0.6/new2.0 kg, calls0.06/Q_old and0.20/Q; replace new pending0.14 forecast once with matched actual, never redispatch operator stock. Every final custody compartment is zero. Treatment output/sludge routes remain explicit unresolved route gaps unless operator downstream evidence supplies additional cards; this custody closure does not assert environmental route completeness.

For an explicit synthetic expanded inventory, let supplier vectors per their stated S be electricity (12,-2) uA,uB per6 MJ; instrument (20,4) per2 items; glycerol (5,1) per5 kg; deionized water (1,0) per5 kg; completed treatment (3,0.5) per10 kg; report workstation (4,2) per2 items. All are invented abstract component vectors, not emission factors or observed environmental data. Final new-cohort sum=(6.6*(12,-2)+0.12*(20,4)+0.04*(5,1)+0.3*(1,0)+0.20*(3,0.5)+(0.6,-0.1)+0.05*(4,2))=(83.5,-12.58) uA,uB; divide once by Q=4 to (20.875,-3.145) uA,uB per service. Old-cohort treatment alone is 0.06*(3,0.5)/3=(0.06,0.01) uA,uB per old service; it is not charged to new Q. These sums remain conditional on the stated unresolved treatment-output routes and exclude no assumed zero burden for those gaps.

The synthetic example also has a distinct report desktop-workstation stage N0=1 item, previously finalized0.5 item, native R=0.5 item,C=50 h; main report8 h plus actual F1 2 h gives d=10 h,D=0.1 item,R_next=0.4,C_next=40; 0.5+0.1+0.4=1. Compatible manufacture S=2 items has vector (4,2) uA,uB per2 items, so 0.05 calls contribute (0.2,0.1). This is an actual separate equipment stage from the ultrasonic instrument. Its explicit 0.05*(4,2) contribution is included in the final sum above.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `reference_complete` | Reject missing qualifiers, mixed incomparable strata, nonfinite/nonpositive Q, unsupported unit conversion, or a reference output other than one. Every actual resource and additional technique card needs an owning process, specific flow, protocol and measured/sourced unit basis. | ghg-product-2011 |
| `accounting_complete` | Check original manufacture, native/carried exclusivity, all beneficiaries, supplier S compatibility, stock/loss balances, finite asset states and each custody compartment. Unknown chemical fate, missing route completion, incomplete finite duties and unsupported UUIDs remain explicit limitations; do not advertise a closed complete inventory. Non-CO2 emissions require species-specific measured/modelled evidence; never copy a CO2 combustion factor. | ghg-product-2011 |
| `quality_and_claims` | Maintain technique/object acceptance records and independent uncertainty/disclosure. Blank identity does not authorize a substituted flow. Synthetic examples are arithmetic only, not data or default recipes. Category classification, successful sync and measurement check do not establish scientific approval, statutory certification or a study-qualified environmental comparison. | un-cpc-2025; ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground service inventory for declared technique and functional stratum |
| downstream_use | secondary_dataset; background_dataset with explicit compatible reference |
| allowed_use | Declared service provisioning within stated boundary and quality |
| excluded_use | Client asset whole lifecycle; legal certification; medical decisions; guaranteed authentication; unqualified cross-technique comparison |
| required_metadata | All reference qualifiers, original Q, provider geography/date, native/supplier units, asset histories, scenario versions and finite deadline |
| required_quality_disclosure | Missing UUIDs, technique-specific cards, actual/pending duties, waste route gaps, measurement uncertainty and source limitations |
| update_trigger | Actual technology/chemistry, contract scope, supplier boundary, asset remaining capacity evidence or treatment completion changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.427–429; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Parent/leaf and neighbouring category identity, inclusions and exclusions only; no process recipe or LCA formula |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63 (PDF30,33,38,44,64,65); https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service function/quality/duration, boundary disclosure and subdivision/physical allocation principles. Detailed candidate protocols and ledgers are authored here; source does not establish category defaults or multi-impact compliance. |
