---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.geological-and-geophysical-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Geological and geophysical consulting services

## 1. Scope and Applicability

This category covers advice, guidance and operational assistance locating mineral deposits, oil and gas fields and groundwater through the properties of earth, rocks, formations and structures; exploration and development advice including pre-feasibility, feasibility and project evaluation; evaluation of geological, geophysical and geochemical anomalies; and surface geological mapping or surveying. Provider brand, resource type and field versus office delivery do not narrow this category. Classify each contractual function before selecting a foreground route. `unsd-cpc3-2025` supports this semantic scope only.

Standalone subsurface information acquisition by seismic, gravimetric, magnetometric or other methods belongs to 83412; an actual purchased survey can be an input to this consulting service. Own-account mineral exploration/evaluation information as an intellectual property original belongs to 83413. Standalone topographic/boundary surveying, map-making, analytical testing, test drilling and mine/oilfield construction or operation require their own category and scope. Surface geological mapping is retained here. A combined contract must separate distinct deliverables and duplicate inclusions, not exclude the consultant's actual field or laboratory work.

The process cards below are conditional operational candidates, not a universal recipe. They cover one nitric-acid analytical route as an example; actual mineralogy, chemistry, instruments, fuels, transport modes, protective consumables, refrigerant species, sample custody, restoration and treatment routes require specific cards and evidence before data production. Unknown applicability is a gap, not zero.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.geological-and-geophysical-consulting-services |
| classification_refs | CPC 3.0 83411 |
| covered_products | All consulting functions in section 1 across minerals, oil, gas and groundwater |
| excluded_products | Independent 83412 acquisition; 83413 own-account original; unrelated surveying/testing; resource extraction operation |
| representative_product | A contracted geological/geophysical assessment with specified surface survey and interpretation |
| production_route | Function qualification → retained advice/field/analysis → interpretation/evaluation → delivery → finite settlement |
| market_state | Documented service delivered under contract, independent of discovery success |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One contracted geological/geophysical consulting engagement with the declared function |
| How much | 1 completed engagement, with extent explicitly qualified |
| How well | Contracted methods, spatial/depth coverage, resolution, accuracy, QA, uncertainty and deliverable acceptance; no discovery guarantee |
| How long or cycle | Actual contract period and finite follow-up deadline; no generic service lifetime |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Geological and geophysical consulting engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract and function stratum; resource and site; geographic area and depth; retained and purchased methods; deliverables and extent; quality resolution accuracy and uncertainty; contract period and follow-up deadline; acceptance and original Q; boundaries supplier inclusions and allocation; sample chemistry custody and waste routes |

Required qualifiers shall be declared in dataset metadata or equivalent referenced fields; count support establishes no service identity or comparability.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount is 1; original Q is finite positive compatible completed engagements, not staff-hours, reports or discovered tonnes. Normalize once. |
| `electricity_conversion` | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh = sum(W × h)/1000; MJ = kWh × 3.6. Preserve meter boundaries, included loads and supplier geography/voltage. |
| `mass_basis` | chemical/sample/waste rows | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh gross solution and components separately; litres require measured density and temperature; wet/dry conversions require measured moisture. Never use constituent kg as gross-treatment kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual qualified contract, available prior datasets and documented opening assets/material/sample stocks |
| starting_condition_role | Observed foreground start; prior manufacture is not automatically free or newly manufactured |
| product_classification_scope | Full section 1; classify purchased acquisition and own-account originals separately |
| recursive_input_rule | Purchased consulting is one compatible upstream input when supplier inclusions are known; subtract duplicate internal operations, never recurse indefinitely |
| upstream_dataset_requirement | Verify each eligible input supplier reference S, property, unit, geography, period, chemistry/configuration and included stages; unresolved mismatches block expansion |
| disclosure | Disclose retained/purchased functions, stocks, shared resources, capital, field/lab duties, direct emissions, waste fates, pending duties, exclusions and uncertainty |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `b_scope` | service functions | Include actual advice, operational assistance, evaluation, surface mapping and retained field/lab work; separate other category deliverables explicitly. | `unsd-cpc3-2025` |
| `b_attribution` | service footprint | The boundary includes attributable contracted work, its evidenced upstream inputs, declared capital/shared resources, unsuccessful work, waste and finite closeout. The resource development/construction/operation assessed is not automatically part of the consultant footprint; a separate client project study needs its own goal and scope. No success, avoided-emission or discovery credit is implicit. | `ghg-product-2011` |
| `b_routes` | conditional routes | Before modelling any actual route add each missing atomic input, direct species, waste stream and specific treatment card with its own protocol. Purchased laboratory/transport and their included internal resources are mutually exclusive; mark unresolved routes rather than universal zero or disposal. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `interpret` | Interpretation, advice and evaluation | required | required | foreground service stage | original cohort Q qualified engagements |
| `field` | Surface geological field work and operational assistance | conditional | conditional: actual retained field duties | foreground service stage | original cohort Q qualified engagements |
| `lab` | Consultant-controlled sample analysis | conditional | conditional: actual analytical work | foreground service stage | original cohort Q qualified engagements |
| `settlement` | Waste and finite-obligation settlement | conditional | conditional: actual generated waste or finite contractual duty | foreground service stage | original cohort Q qualified engagements |
| `delivery` | Delivery and finite follow-up | required | required | foreground service stage | original cohort Q qualified engagements |

### Process: Interpretation, advice and evaluation (`interpret`)

#### Inputs

##### Product flows

###### Alternating current (`analysis_power`)

Allocate metered interpretation/computing, lighting and ventilation electricity to the original cohort, including failed analysis and finite follow-up; convert kWh × 3.6.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocate metered interpretation/computing, lighting and ventilation electricity to the original cohort, including failed analysis and finite follow-up; convert kWh × 3.6.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_analysis_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analysis_power)
  - Upper: max(H_analysis_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for analysis_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Portable laptop computer (`laptop_draw`)

Eligible unexpanded native manufacture draw D only, with actual CPU, memory, storage, display and battery configuration; carried movements or physical movements whose manufacture burden is already posted/finalized make zero manufacturing supplier calls; payment status does not establish burden posting.

- Selected flow: Portable laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible unexpanded native manufacture draw D only, with actual CPU, memory, storage, display and battery configuration; carried movements or physical movements whose manufacture burden is already posted/finalized make zero manufacturing supplier calls; payment status does not establish burden posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laptop_draw`
- Sources: `ghg-product-2011`

###### Contracted seismic subsurface survey service (`subsurface_service`)

Only an actual purchased 83412 seismic survey package with declared area, depth, resolution, duration and deliverables; do not also model its included fuel/instruments.

- Selected flow: Contracted seismic subsurface survey service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only an actual purchased 83412 seismic survey package with declared area, depth, resolution, duration and deliverables; do not also model its included fuel/instruments.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_subsurface_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subsurface_service)
  - Upper: max(H_subsurface_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subsurface_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Surface geological field work and operational assistance (`field`)

#### Inputs

##### Product flows

###### Alternating current (`field_power`)

Actual field-instrument charging electricity, excluding generator electricity already represented by its fuel and emissions and excluding subcontract inclusions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual field-instrument charging electricity, excluding generator electricity already represented by its fuel and emissions and excluding subcontract inclusions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Portable GNSS survey receiver (`receiver_draw`)

Native unexpanded manufacture draw for actual receiver, antenna and battery boundary only; signed carried vector is posted separately.

- Selected flow: Portable GNSS survey receiver
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native unexpanded manufacture draw for actual receiver, antenna and battery boundary only; signed carried vector is posted separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_receiver_draw`
- Sources: `ghg-product-2011`

###### Automotive diesel fuel (`diesel`)

Actual consumed diesel in consultant-controlled field vehicle; include combustion separately; purchased transport with fuel included is mutually exclusive.

- Selected flow: Automotive diesel fuel
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual consumed diesel in consultant-controlled field vehicle; include combustion separately; purchased transport with fuel included is mutually exclusive.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Measured CO2 or carbon-balanced CO2 with documented fossil carbon input, unburned carbon and other carbon fates; this is a direct output, zero supplier calls.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured CO2 or carbon-balanced CO2 with documented fossil carbon input, unburned carbon and other carbon fates; this is a direct output, zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Nitrogen dioxide, to air (`no2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only species-specific NO2 measured or modelled with engine/load/duty and speciation evidence; NOx-equivalent totals cannot be copied as NO2 or derived from carbon balance.

- Selected flow: nitrogen dioxide `08a91e70-3ddc-11dd-96e5-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only species-specific NO2 measured or modelled with engine/load/duty and speciation evidence; NOx-equivalent totals cannot be copied as NO2 or derived from carbon balance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_no2`
- Sources: `ghg-product-2011`

### Process: Consultant-controlled sample analysis (`lab`)

#### Inputs

##### Product flows

###### Nitric acid solution, 65% mass fraction, analytical grade (`nitric_acid`)

Conditional actual aqueous nitric-acid digestion only; record purchased/consumed solution gross mass and actual assay. Other acids or digestion routes require separate cards.

- Selected flow: Nitric acid solution, 65% mass fraction, analytical grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual aqueous nitric-acid digestion only; record purchased/consumed solution gross mass and actual assay. Other acids or digestion routes require separate cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitric_acid`
- Sources: `ghg-product-2011`

###### Deionized water (`di_water`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. It applies to supplied deionised water, not automatically to distilled water or an unverified reagent-water grade; no default mass/volume conversion is adopted.

Actual externally supplied deionized water used for dilution/rinsing; onsite purification instead requires measured feedwater, electricity, reject water and consumables as separate cards.

- Selected flow: Deionised water `5b3acbab-2518-4406-8736-d21f222d757a`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual externally supplied deionized water used for dilution/rinsing; onsite purification instead requires measured feedwater, electricity, reject water and consumables as separate cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_di_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_di_water)
  - Upper: max(H_di_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for di_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-density polyethylene sample bottle (`hdpe_bottle`)

Actual HDPE bottle body gross polymer mass; separate cap of a different material; recoverable/reusable bottles use asset or stock history, no repeated manufacture.

- Selected flow: High-density polyethylene sample bottle
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual HDPE bottle body gross polymer mass; separate cap of a different material; recoverable/reusable bottles use asset or stock history, no repeated manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hdpe_bottle`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Spent aqueous nitric-acid mineral-digestion liquor (`acid_waste`)

Gross generated waste solution including water and dissolved mineral constituents; classify actual contaminants, retained sample fraction and concentration, not pure HNO3 mass.

- Selected flow: Spent aqueous nitric-acid mineral-digestion liquor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Gross generated waste solution including water and dissolved mineral constituents; classify actual contaminants, retained sample fraction and concentration, not pure HNO3 mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acid_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_acid_waste)
  - Upper: max(H_acid_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for acid_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Untreated mineral sample residue (`mineral_residue`)

Only the actual mineral sample residue designated or discarded as waste is this waste output amount, including already waste-designated residue temporarily stored onsite. Returned samples and nonwaste archives remain custody-only quantities with zero waste exchange; record waste identity and contamination status separately.

- Selected flow: Untreated mineral sample residue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only the actual mineral sample residue designated or discarded as waste is this waste output amount, including already waste-designated residue temporarily stored onsite. Returned samples and nonwaste archives remain custody-only quantities with zero waste exchange; record waste identity and contamination status separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mineral_residue`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mineral_residue)
  - Upper: max(H_mineral_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for mineral_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste and finite-obligation settlement (`settlement`)

#### Inputs

##### Product flows

###### Offsite batch neutralization of spent aqueous nitric-acid digestion liquor (`neutralization`)

Only completed-input kg of the evidenced operator batch: receipt preparation, controlled aqueous neutralization and solid/liquid separation to operator exit. Reagents/energy included once. Verify sludge and liquid outputs and their downstream routes separately; no default recovery or credit.

- Selected flow: Offsite batch neutralization of spent aqueous nitric-acid digestion liquor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only completed-input kg of the evidenced operator batch: receipt preparation, controlled aqueous neutralization and solid/liquid separation to operator exit. Reagents/energy included once. Verify sludge and liquid outputs and their downstream routes separately; no default recovery or credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_neutralization`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_neutralization)
  - Upper: max(H_neutralization)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for neutralization
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Delivery and finite follow-up (`delivery`)

#### Inputs

#### Outputs

##### Product flows

###### Geological and geophysical consulting engagement (`reference_service`)

One qualified completed engagement per reference; a cohort of Q compatible completed engagements has output Q before normalization, and 1 after division by original finite positive Q.

- Selected flow: Geological and geophysical consulting engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference_service`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `a_pools` | shared resources | First subdivide and directly assign. For a positive shared pool, finite nonnegative causal drivers x_i over all beneficiary cohorts have finite positive sum; allocate pool × x_i/sum(x). Known zero bypasses division; unknown is not zero. Include failed/reworked/idle responsibilities and settle them onto actual responsible output cohorts or disclose a gap; a zero-output holding account is not a final sink. If physical causality cannot support allocation, justify another relationship and test sensitivity. | `ghg-product-2011` |
| `a_assets` | reusable assets | Each manufacture portion is exclusively finalized history, eligible unexpanded native quantity, or already expanded carried vector. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original history, and finite signed vector V before every branch. A valid d=0 preserves R,V,C and history without division, even C=0 with burden. Positive d requires C>0. Native D=R*d/C with R_next=R-D, or carried D_V=V*d/C with V_next=V-D_V; C_next=C-d in either mutually exclusive basis. A known zero burden/vector bypasses division after validation but positive use decrements capacity. C revision changes only prospective C, preserving N0, R, every V component and finalized history. Zero C with positive requested use requires evidenced revision before draw or retirement settlement. Retirement allocates remaining R/V to responsible actual cohorts once; no universal life or machine mass. | `ghg-product-2011` |
| `a_stock` | consumables and sample custody | Opening physical stock excludes historically consumed/lost stock. Separate never-expanded manufacture eligibility from manufacture already posted and from carried vectors; their physical movements do not trigger repeated manufacture. Reconcile opening+purchases+returns=consumed+irreversible loss+dispatch+closing on a compatible basis, accounting for transfers once. Charge unused irreversible loss to original responsible outputs; environmental fate remains evidence-specific. Sample mass is tracked as custody, not newly manufactured mineral. | `ghg-product-2011` |
| `a_events` | waste and finite duties | Keep generation, onsite storage, dispatch, operator receipt, actual completion and pending scenario distinct. Use one common reporting period, compatible gross mass basis and original generating cohort for each custody account. Let A0/A1 be onsite opening/closing waste, T0/T1 opening/closing waste in transit, O0/O1 operator opening/closing pending waste, G current-period newly designated/generated waste, D current dispatch, H current operator receipt and K current actual completion. With no other custody transfers, A1=A0+G-D, T1=T0+D-H and O1=O0+H-K; reconcile each separately and require finite nonnegative physical amounts. Record any actual return, transfer or physical loss as a distinct evidenced, paired custody movement or explicit fate gap before closing these balances. Thus A1+T1+O1+K=A0+T0+O0+G for this period. The simpler onsite=generated-dispatched and operator pending=received-completed equations apply only cumulatively from an explicitly zero-opening origin with matching periods and no unrecorded transfers. Previously generated waste carried in A0,T0,O0 is not generated again; treatment and settlement retain its original generating cohort and finite positive original Q, even when current G=0. Current treatment does not acquire asset-lifetime shares. Actual completion replaces the matched scenario or posts one versioned delta once. Finite contractual internal follow-up is a nonexchange event register with original Q, deadlines and actual performing resource protocols; allocate actual resources to original cohorts, not purchased support-session substitutes. No generic lifetime waste obligation. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The detailed conservation, route and settlement rules here are authored candidate modelling choices. The GHG source supports general functional-unit, boundary disclosure and allocation principles, not these exact algorithms, chemical recipes, intensities, lifetimes or a complete multi-impact LCA standard.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_analysis_power` | `interpret` | `analysis_power` | activity record | meter ID; start/end kWh; power W; hours; shared users; cohort; supplier voltage/location; exclusions | Calibrated submeter; integrate measured W × h / 1000 only when no meter; reconcile facility meter and supplier boundary. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | MJ | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_laptop_draw` | `interpret` | `laptop_draw` | activity record | asset serial; CPU; memory; storage; display; battery; included accessories; N0; R; C; d; signed V; finalized history; beneficiary cohorts; retirement | Asset register and measured active hours; reconcile original manufacture portions and all users; use asset rule, no default life or mass. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | Item(s) | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_subsurface_service` | `interpret` | `subsurface_service` | activity record | contract; seismic method; area; depth; resolution; dates; accepted package count; included vessel/vehicle/fuel; supplier S; retained consultant tasks | Reconcile accepted supplier package with invoice and compatible supplier reference; separate acquisition from consultant interpretation. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | Item(s) | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_field_power` | `field` | `field_power` | activity record | charger meter; kWh; instrument ID; charged battery; generator/grid flag; dates; beneficiaries; supplier region | Calibrated charger meter and charge logs; match field itinerary and exclude duplicate mains recharge. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | MJ | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_receiver_draw` | `field` | `receiver_draw` | activity record | serial; receiver; antenna; battery; included components; N0; R; C survey-hours; d; V; original manufacture history; idle/failed uses; retirement | Equipment issue/return log and survey-hour counter; apply conserved asset phases including unsuccessful field work. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | Item(s) | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_diesel` | `field` | `diesel` | activity record | tank opening; purchases; closing; transfer; measured litre density and temperature; vehicle; distance; cohort; fossil carbon; ash/waste | Fuel balance on one mass basis; convert litres with batch density; no generic density or carbon factor. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_fossil_co2` | `field` | `fossil_co2` | activity record | fuel mass; measured fossil carbon fraction; stack/vehicle exhaust evidence; unburned carbon; CO and other carbon species; sampled interval; uncertainty | Exhaust measurement or CO2 = oxidized fossil carbon × 44/12; retain separate carbon species and compartments. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_no2` | `field` | `no2` | activity record | NO2 concentration; exhaust flow; duration; engine/load; dry/wet basis; NOx definition; speciation; calibration; uncertainty | Integrate species mass concentration × compatible exhaust volume; otherwise retain explicit missing-species gap. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_nitric_acid` | `lab` | `nitric_acid` | activity record | lot; supplier assay; solution opening/purchase/closing; analytical withdrawals; spills; transferred samples; stock manufacture status; carried V; cohort | Weigh bottles on calibrated balance and reconcile solution stock; do not equate acid-component kg to gross waste kg. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_di_water` | `lab` | `di_water` | activity record | supplier deionized grade; opening/purchase/closing kg; dispensed kg; calibrated water meter volume and measured density when converted; sample; rinse; cohort | Calibrated balance or calibrated water meter with density conversion; reconcile dilution and rinse destinations. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_hdpe_bottle` | `lab` | `hdpe_bottle` | activity record | body polymer certificate; counted bottles; tare mass kg; cap excluded; reuse cycle; physical opening/closing; already posted manufacture; V; breakage | Count × calibrated representative tare with sampled variability; reconcile issue, returned stock and irreversible loss. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_acid_waste` | `lab` | `acid_waste` | activity record | current newly generated gross waste kg; HNO3 fraction; dissolved metals; transferred sample mass; added water; evaporation species; common period; onsite opening/closing A0/A1; transit opening/closing T0/T1; operator opening/closing O0/O1; dated G/D/H/K; other custody transfers and fate gaps; original generating cohort/Q | Weigh sealed compatible waste container minus tare; this generation output records current G only, not opening historical waste. Reconcile component and gross balances separately with laboratory logs; reconcile same-period opening, movement and closing onsite/transit/operator custody under a_events and retain original generating Q. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_mineral_residue` | `lab` | `mineral_residue` | activity record | sample received dry/wet kg; moisture; subsample; dissolved fraction; nonwaste archived mass; returned mass; waste designation date and newly designated/discarded gross kg G; waste identity/contamination; common period; onsite A0/A1; transit T0/T1; operator O0/O1; dated D/H/K; other transfers/fate gaps; original generating cohort/Q | Calibrated sample weights and chain of custody; count only newly waste-designated/discarded residue in the generation output G, including waste temporarily stored after designation. Previously designated opening waste is not generated again. Returned and nonwaste archived material have zero waste exchange and stay in sample custody only. Reconcile all waste opening/movement/closing compartments under a_events; no invented release to soil or universal landfill route. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_neutralization` | `settlement` | `neutralization` | activity record | operator; compatible chemistry; batch ID; original generating waste cohort/Q; common period; onsite A0/A1; transit T0/T1; operator pending O0/O1; dated G/D/H/K in gross kg; other custody transfers/fate gaps; completion date; reagent/energy inclusions; sludge/liquid exits; supplier S; scenario version | Match operator completion certificate and same-period opening/movement/closing mass ledgers to originating waste; historical opening waste retains its original Q without repeated generation. Custody receipt alone is not completion; received-input supplier must be reconciled before use. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | kg | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_reference_service` | `delivery` | `reference_service` | activity record | contract; function stratum; resource/site; methods; area/depth; deliverables; quality; duration; acceptance; Q; exclusions; finite follow-up scope and deadlines | Signed scope, deliverable register and acceptance record; consultant work is measured even when no commercially viable deposit is found. Collect original-cohort totals; allocate before eligible supplier expansion and normalize by original Q once. | Item(s) | each event and period closure | contract inception through finite duty completion; preserve original cohort | named office/field/lab/operator boundary | per declared reference flow | signed records, calibration, supplier inclusions, provenance and uncertainty |
| `cp_followup` | `delivery` | nonexchange finite internal event | event ledger | event ID; original cohort/Q; contractual trigger; deadline; status; prior scenario version; actual hours; measured MJ; actual asset draw; performing protocol/row; replacement/delta ID; completion proof | Link event to cp_analysis_power/cp_laptop_draw and any actual field/lab resource rows; ledger is not a supplier exchange | event; h; MJ | each actual/pending version | original contract through finite deadline | actual performing site | replace matched resource scenario once; retain unmatched pending scope and original Q | contract, work log, meter and unique settlement receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_expansion` | eligible upstream inputs only | Allocate original-cohort native quantities q_native first. Only eligible unexpanded product/service INPUTS call supplier vector B via (q_native/S)*B, with finite positive compatible supplier reference S. S is distinct from carried V. Add direct elementary species and already expanded carried cohort vectors directly. Waste generation outputs and reference output make zero supplier calls; actual treatment is a separate specific input. Then divide the total cohort vector by original Q exactly once; reference output becomes 1. | native q; S; supplier vector B; direct vector; carried V; Q | vector per engagement | ghg-product-2011 |
| `calc_asset` | assets | Apply a_assets after validating every operand and original history. Native draws alone may call compatible manufacturing suppliers; carried draw is posted directly once and its physical asset movement is nonexpandable. | N0; R; C; d; V; history | draw and conserved remaining state | ghg-product-2011 |
| `calc_waste` | laboratory waste | Use one compatible gross-mixture or component basis per balance. Gross solution input plus transferred mineral equals retained/returned product, stored/generated waste and evidenced emissions/loss, with unresolved fate shown separately. Do not infer all loss is air or assign a CO2 formula to non-CO2 species. | solution/sample ledgers; waste components; actual fate evidence | compartment reconciliation and explicit gaps | ghg-product-2011 |
| `calc_events` | follow-up and treatment | Version each pending/actual scope, link original cohort/Q and actual resource rows, distinguish receipt from completion, replace matched scenario or post one delta; no addition of both full forecast and actual. | event versions; original Q; resource protocols; completion | once-only settled inventory with pending scope | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | all rows | Resolve actual flow and property/unit support without inferring identity from unit; preserve blank unresolved identities and exact route gaps. | verified original objects and compatible suppliers |
| `dq_completeness` | cohort and duties | Reconcile meter totals, all beneficiaries, unsuccessful work, stock losses, species, sample/waste compartments and finite obligations; unknowns block completeness. | original records, custody, event versions, sensitivity |

### Synthetic arithmetic audit — not default data

All values in this paragraph are synthetic and apply to one compatible Q=2 engagement cohort. A 120 MJ shared electricity pool has causal drivers 3 and 1, including each party's failed/rework/idle responsibility: this cohort receives 90 MJ and another actual cohort 30 MJ. No responsibility ends in a zero-output sink. With supplier S=10 MJ, this cohort makes 90/10=9 calls to the supplier reference (45 MJ or 4.5 references per engagement is reporting only, not another normalization).

For a laptop manufacture phase N0=1 Item(s), finalized history 0.4 and unexpanded R=0.6, C=60 h: a prospective revision to C=120 h preserves N0=1, history=0.4, R=0.6. Actual d=30 h gives D=0.15 Item(s), R_next=0.45, C_next=90 h. Eligible manufacture with S=2 Item(s) expands 0.15/2=0.075 supplier references. Conservation is 0.4+0.15+0.45=1. In a separate carried phase for the field receiver, finalized vector history is (40,-4) and remaining V=(60,-6), with components defined as kg CO2 to air and kg abstract signed inventory indicator Z respectively. C=60 h revised to120 h preserves V and history; d=30 gives D_V=(15,-1.5), remaining (45,-4.5), C_next=90 h; each total remains (100,-10). No new manufacture supplier is called for the carried physical movement. A subsequent d=0 leaves all state unchanged, including a valid C=0 case; requesting positive d at C=0 needs evidenced capacity revision or retirement. If retirement occurred at this checkpoint, it would assign remaining R=0.45 and V=(45,-4.5) to documented responsible actual output cohorts once, with no erased earlier history.

Finite internal follow-up event F has original Q=2 and two defined subscopes. Forecasts are 12 MJ and 8 MJ. First scope completes using 5 h consultant work, measured 10 MJ via cp_analysis_power and laptop d=10 h via cp_laptop_draw; the second remains pending 8 MJ. After the above native asset state, this actual 10 h gives D=0.45*10/90=0.05 Item(s), R=0.40 and C=80 h, with 0.025 supplier references at S=2 Item(s). Total native history closes 0.4+0.15+0.05+0.40=1; if retired after this follow-up, remaining R=0.40 (not the earlier checkpoint 0.45) is assigned once to responsible outputs. The first 12 MJ forecast is replaced by 10 MJ: partial electricity is 18 MJ, separated into10 actual and8 pending. Final second scope records 6 MJ and no asset use (d=0); replace only its8 MJ forecast. Final follow-up is16 MJ, supplier references16/10=1.6, or8 MJ per engagement after division by Q once. Event F itself makes zero supplier calls; actual work is internal, not purchased support sessions. Together the90 MJ allocation and16 MJ final follow-up expand106/10=10.6 supplier references, plus0.10 native manufacturing references, plus carried(15,-1.5), then divide by2 once. These terms retain distinct supplier vectors and units; they are not summed as unlike physical quantities. No other follow-up duty is silently forecast as zero.

For an optional laboratory balance, 2 kg 65% acid solution (1.3 kg HNO3 and0.7 kg water) plus8 kg deionized water plus0.1 kg dissolved sample produce10.1 kg measured spent liquor (1.3 kg HNO3-component,8.7 kg water,0.1 kg sample constituent) under this synthetic no-reaction/no-evaporation bookkeeping test only. It is not a digestion recipe. A1 kg mineral sample closes as0.1 kg transferred,0.7 kg returned,0.2 kg archived,0 kg discarded; physical custody does not establish analytical chemistry. A separate1 kg HDPE stock has0.2 kg historically consumed and0.8 kg physical opening stock: issue0.5, unused irreversibly lost0.1 and close0.2 kg. If manufacture was already finalized, all subsequent movements make zero manufacture calls, and historical0.2 is not erased; the0.1 loss remains attributable but its environmental fate and actual waste treatment route are explicitly unresolved gaps.

Of10.1 kg newly generated liquor,7 kg is dispatched and received,3.1 kg remains onsite; operator completes5 kg and holds2 kg pending, so3.1+2+5=10.1 while each intermediate custody account also closes. At supplier completed-input S=5 kg, actual service is1 reference. A separate pending5.1 kg scenario remains provisional. Upon final evidenced completion of2+3.1 kg after dispatch of the3.1, cumulative completion10.1 kg equals2.02 references, replacing the matching forecast once; all accounts then have0 pending. Previously stored waste, if present, is settled against its own original Q, not this cohort. Neutralization output sludge/liquid chemistry and downstream destinations are outside this arithmetic illustration and remain explicit unresolved route gaps until actual evidence establishes them; no false environmental closure or disposal credit is claimed.

Inherited-waste test (all values synthetic; separate original cohort Q_old=4, not the new-waste cohort Q=2): period 1 opens with A0=4 kg onsite, T0=1 kg in transit and O0=3 kg pending at the operator, totaling 8 kg historically generated waste; current G=0. With D=2 kg, H=2 kg and actual K=4 kg, closing A1=4+0-2=2 kg, T1=1+2-2=1 kg and O1=3+2-4=1 kg. Hence 2+1+1+4=8 kg; generation exchange this period is zero, while actual completed treatment at S=2 kg is 4/2=2 supplier references. An initial 8 kg pending-treatment scenario is replaced for the matched 4 kg actual scope only, leaving 4 kg pending across the three closing custody accounts. Period 2 inherits openings A0=2,T0=1,O0=1 kg, still G=0; D=2,H=3,K=4 kg gives A1=2+0-2=0,T1=1+2-3=0,O1=1+3-4=0 kg. Period-2 closing plus completed mass is 0+0+0+4=2+1+1+0=4 kg. Cumulative completion is 4+4=8 kg; all custody compartments close at zero. Replace the remaining matched 4 kg forecast once: final treatment is 8/2=4 supplier references, allocated to Q_old=4 and divided once to 1 supplier reference per original engagement. No new waste generation or manufacture is created from opening stock, and neither this treatment nor its original Q is assigned to the new-waste cohort. These custody/completion equalities establish no unmeasured downstream environmental fate.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `v_scope` | reference and scope | Check all ten qualifiers, full functional stratum, contract quality/duration and Q; separate 83412 and 83413; absence of a discovery does not erase delivered work. | `unsd-cpc3-2025` |
| `v_inventory` | inventory | Every actual atomic row has process-owned protocol, compatible property/unit, actual amount basis and supplier inclusions. Unknown/missing identities, chemistries, direct species, stock fates or routes remain explicit gaps; no automatic completeness or approval. | `ghg-product-2011` |
| `v_conservation` | allocation assets events | Verify all native/vector/physical ledgers, capacity revision preservation, finite-domain checks before every branch, original-cohort responsibility, intermediate waste compartments and once-only scenario replacement. Reference output is1; eligible upstream inputs alone call suppliers; normalize once. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Use one compatible qualified engagement input with original scope and pending-duty disclosure |
| allowed_use | Attributional service footprint and appropriately matched upstream service input after study-specific review |
| excluded_use | Unqualified category averages, universal recipes/lifetimes, deposit success or avoided-impact credits, automatic client project footprint |
| required_metadata | All ten reference qualifiers, original Q, geography/time, methods, suppliers, asset/stock/event histories and source provenance |
| required_quality_disclosure | Identity/route/species gaps, pending scenarios, measurement uncertainty, shared drivers, exclusions and incomplete scope |
| update_trigger | Changed contract function, field/lab route, supplier scope, asset capacity, completion/fate evidence or methodological review |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.425–428. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category, parent and neighbor semantics only; not LCA intensities or chemistry |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63 (PDF30,33,38,44,64–65). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service unit, boundary disclosure and allocation principles only. Detailed category algorithms/cards are authored candidates requiring foreground evidence; GHG guidance does not establish chemical technology, legal disposal or multi-impact completeness. |
