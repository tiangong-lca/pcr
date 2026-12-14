---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-building-projects
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Engineering services for building projects

## 1. Scope and Applicability

This candidate covers application of engineering principles through designs, plans and studies for new and existing residential, commercial, public and institutional buildings, including mixed-use buildings classified by predominant use. Project-specific engineering advice is included. Residential strata include houses, row housing and apartments; nonresidential strata include offices, retail, hotels, restaurants, service stations, warehouses, bus/truck terminals, hospitals, schools, churches, prisons, stadiums, libraries and museums. These examples do not limit providers, disciplines or building types. Source: `un-cpc3-2025`.

Functional strata are structural/geotechnical building engineering, mechanical/electrical/plumbing and integrated building-system engineering, and project studies/advice. Qualify each actual assignment by discipline, new/existing condition, stage and responsibility. Include contracted site investigation, survey, laboratory/pilot/prototype testing, design review and commissioning assistance when performed; do not assume every assignment includes them. Building construction, client operation and benefits of the design are distinct systems requiring their own goal/scope-appropriate studies. Standalone engineering advice (83310), architecture, industrial-process/product engineering, transport infrastructure and other project categories require applicability review rather than silent inclusion.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-building-projects |
| classification_refs | CPC 3.0 83321; semantic scope context only |
| covered_products | Individually delivered or bundled building-project engineering designs, plans, studies and related project advice |
| excluded_products | Unrelated independent advice; construction product or operation output; automatic avoided-impact claims |
| representative_product | One accepted engineering assignment for an identified existing hospital building; illustrative, not a mandatory type |
| production_route | Brief and investigation → analysis/design → review/rework → documented delivery → finite contracted follow-up |
| market_state | Professional service responsibility with specified deliverables and acceptance evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the defined engineering assignment for one identified building project |
| How much | One accepted complete assignment with one documented package of defined engineering deliverables |
| How well | Meet documented brief, applicable project acceptance tests and declared professional review; disclose jurisdiction and actual verification, without inferring legal compliance from classification |
| How long or cycle | The documented assignment period plus explicitly enumerated finite follow-up events until their contractual completion; no assumed building-life duration |
| reference_flow_link | engineering_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Building-project engineering assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | project and assignment ID; building use/predominant mixed use; new/existing state; discipline and systems; project stage; boundaries of individually delivered/bundled responsibility; brief/version; deliverables and acceptance criteria/date; assignment period; original accepted cohort Q; supplier inclusions; actual site/testing responsibility; finite future-event register; region/technology and exclusions |

Declare every qualifier in the data package. A count property supports counting only and establishes no service-flow identity. Q is the finite positive count of equivalent accepted assignments in an original cohort; incompatible disciplines/stages/briefs require separate datasets or an explicitly qualified bundle. Floor area, building capacity, fee or person-hour is not the reference output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | all inventory rows | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collect original-cohort native totals, allocate once, then divide once by original Q; every card is per reference flow. The output remains 1 Item(s). |
| electricity_conversion | design_electricity; test_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | E_MJ = 3.6 × E_kWh; a measured W×h integral /1000 gives kWh before multiplying 3.6. Supplier reference S must use the same energy basis. |
| physical_units | paper_input; cement_input; steel_input; solvent_input; paper_waste; concrete_waste; solvent_waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use net material mass of the specified composition; measured item mass is required for count conversion, never a manufactured machine weight. Water meters measure m3; no density conversion without temperature/grade evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented project brief, existing records, physical stock and asset history at assignment opening |
| starting_condition_role | Boundary disclosure, not a zero-burden cut-off for consumed resources |
| product_classification_scope | Full building-project engineering category; specific disciplines/stages qualify actual use |
| recursive_input_rule | Purchased building-engineering work uses one compatible supplier input with included resources removed locally; self work records actual native resources. Do not recurse to duplicate the same service or assert zero burden for inherited designs. |
| upstream_dataset_requirement | Match product, stage, geography, technology, unit and finite positive reference amount S; retain coverage and exclusions |
| disclosure | Supplier versus own work; actual/pending/scenario status; capital and shared resources; legacy stocks; subcontracting; route gaps; client system excluded |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_delivery | all processes | Include attributable briefing, survey, modelling/design, coordination, review, failed work/rework, delivery, finite contracted internal follow-up and waste settlement. Record actual performing process and avoid overlap with a purchased package. Capital/office scope and exclusions are disclosed; the collection/card coverage below is a conditional starting inventory, not a universal bill of materials. | ghg-product-2011 |
| b_client | client system | As authored candidate policy, exclude automatic construction/operation burdens and savings of the designed building from this service result. A separate building LCA defines its own goal and scope; avoided impacts require a separately justified counterfactual/consequence assessment. The read GHG source supports general declared-boundary and exclusion-disclosure principles only, not a universal building-study method or this specific no-credit policy. UN classification supports category scope only, not these LCA requirements. | ghg-product-2011 |
| b_events | follow-up | A documented finite seasonal test, defect correction or submission response remains an event obligation of its original accepted cohort Q. The nonexchange register links each event to internal performing resource rows/protocols, status, due window, forecast version and once-only actual settlement. Purchased support cannot stand for internal work. Open-ended responsibility stays an explicit gap, never a lifetime-share substitute. | wbdg-cx-documents |
| b_specific | conditional additions | Actual fuel, heat, chemicals, refrigerant, specimens, packaging, emissions and treatment routes outside the selected cards require additional atomic cards and process-owned protocols before claiming coverage. No absence by silence. Non-CO2 emissions require species-specific measured/model bases; untraced chemical losses are unknown fate rather than assumed air. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Brief, analysis, design and coordination | required | Documented assignment | foreground | Original cohort Q |
| field_test | Site investigation and engineering tests | conditional | Actual contracted site, prototype or commissioning work | foreground | Original cohort Q |
| delivery | Review, delivery and finite follow-up | required | Acceptance and actual finite duties | foreground | Original cohort Q |
| treatment | Actual route-specific waste settlement | conditional | Evidence of completed treatment attributable to original generating cohort | foreground | Original generating Q |

### Process: Brief, analysis, design and coordination (`design`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`design_electricity`)

Attributed metered design/office electricity, including actual internal rework; apply electricity_conversion. Remove supplier-covered electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed metered design/office electricity, including actual internal rework; apply electricity_conversion. Remove supplier-covered electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_design_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_electricity)
  - Upper: max(H_design_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree printing paper (`paper_input`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual net printing use plus attributed irreversible unused spoilage; chemical-pulp-based grade does not imply a fabricated composition. Apply stock ledger.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual net printing use plus attributed irreversible unused spoilage; chemical-pulp-based grade does not imply a fabricated composition. Apply stock ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_input`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_input)
  - Upper: max(H_paper_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer including monitor (`desktop_input`)

Only eligible unexpanded manufacturing draw from identified computer configuration; already posted/carried physical movement makes zero supplier calls. Apply asset ledger.

- Selected flow: Desktop computer including monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only eligible unexpanded manufacturing draw from identified computer configuration; already posted/carried physical movement makes zero supplier calls. Apply asset ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_input`
- Sources: `ghg-product-2011`

###### Remote CPU virtual-machine computing service (`cloud_input`)

Actual provisioned/used instance-hour for the declared vCPU, memory, storage, region and included networking/energy; remove overlapping local rows.

- Selected flow: Remote CPU virtual-machine computing service
- Flow property / unit: Duration / h
- Amount rule: Actual provisioned/used instance-hour for the declared vCPU, memory, storage, region and included networking/energy; remove overlapping local rows.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cloud_input`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_input)
  - Upper: max(H_cloud_input)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased district hot-water heat (`heat_input`)

Actual metered delivered heat allocated to office scope; match supply temperature and physical heat-network conveyance/distribution boundary, without invented losses.

- Selected flow: Purchased district hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Actual metered delivered heat allocated to office scope; match supply temperature and physical heat-network conveyance/distribution boundary, without invented losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_heat_input`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_heat_input)
  - Upper: max(H_heat_input)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for heat_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Site investigation and engineering tests (`field_test`)

#### Inputs

##### Product flows

###### Intercity passenger rail transport (`rail_input`)

Actual attributed passenger journeys and distance; match mode/route/class and supplier scope.

- Selected flow: Intercity passenger rail transport
- Flow property / unit: Transport activity / passenger-km
- Amount rule: Actual attributed passenger journeys and distance; match mode/route/class and supplier scope.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail_input`
- Sources: `ghg-product-2011`

###### Occupied hotel room-night (`hotel_input`)

Actual occupied room-night on documented site visit; cancelled fee is not occupied accommodation. Reserved-capacity service requires separate compatible evidence/card.

- Selected flow: Occupied hotel room-night
- Flow property / unit: Number of items / room-night
- Amount rule: Actual occupied room-night on documented site visit; cancelled fee is not occupied accommodation. Reserved-capacity service requires separate compatible evidence/card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hotel_input`
- Sources: `ghg-product-2011`

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`test_electricity`)

Metered field instrument/prototype/compression-rig electricity; apply electricity_conversion; exclude lab supplier inclusions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered field instrument/prototype/compression-rig electricity; apply electricity_conversion; exclude lab supplier inclusions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Potable mains tap water (`water_input`)

Metered actual tap water entering prototype/test activity; record actual supplied grade and subtract supplier-covered volume.

- Selected flow: Potable mains tap water
- Flow property / unit: Volume / m3
- Amount rule: Metered actual tap water entering prototype/test activity; record actual supplied grade and subtract supplier-covered volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water_input`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_input)
  - Upper: max(H_water_input)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Portland cement CEM I (`cement_input`)

New cement actually used in a contracted prototype; no default recipe. Inherited client concrete is a nonexpandable physical specimen, not new cement demand.

- Selected flow: Portland cement CEM I
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: New cement actually used in a contracted prototype; no default recipe. Inherited client concrete is a nonexpandable physical specimen, not new cement demand.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cement_input`
- Sources: `ghg-product-2011`

###### Carbon-steel plate coupon (`steel_input`)

New test coupon actually acquired and used/lost; log dimensions, alloy, net weighed mass and manufacture state.

- Selected flow: Carbon-steel plate coupon
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: New test coupon actually acquired and used/lost; log dimensions, alloy, net weighed mass and manufacture state.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_input`
- Sources: `ghg-product-2011`

###### Isopropanol cleaning solvent (`solvent_input`)

Actual newly supplied isopropanol for specimen preparation/cleaning; record concentration and distinct reusable recovered portion without new manufacture.

- Selected flow: Isopropanol cleaning solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual newly supplied isopropanol for specimen preparation/cleaning; record concentration and distinct reusable recovered portion without new manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent_input`
- Sources: `ghg-product-2011`

###### Concrete compressive-strength laboratory test service (`lab_input`)

Actual purchased tests on identified specimens; compatible supplier must declare preparation, machine use, consumables and waste inclusions.

- Selected flow: Concrete compressive-strength laboratory test service
- Flow property / unit: Number of items / test
- Amount rule: Actual purchased tests on identified specimens; compatible supplier must declare preparation, machine use, consumables and waste inclusions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab_input`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lab_input)
  - Upper: max(H_lab_input)
  - Unit: test
  - Basis: Per reference flow, independently screened by qa_matched_records for lab_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste uncontaminated hardened concrete (`concrete_waste`)

Actual post-test concrete specimen mass by origin; retain inherited sample history and additional constituents; no assumed contamination-free status.

- Selected flow: Waste uncontaminated hardened concrete
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual post-test concrete specimen mass by origin; retain inherited sample history and additional constituents; no assumed contamination-free status.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Spent isopropanol cleaning solvent (`solvent_waste`)

Actual separately weighed spent solvent with measured composition, water/soil content and operator acceptance; no inferred fate.

- Selected flow: Spent isopropanol cleaning solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual separately weighed spent solvent with measured composition, water/soil content and operator acceptance; no inferred fate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_solvent_waste)
  - Upper: max(H_solvent_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for solvent_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Isopropanol to air (`ipa_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only species-specific measured air loss or a validated compartment balance with evidenced air pathway; unknown residual is an explicit gap, never automatic emission.

- Selected flow: isopropanol `fe0acd60-3ddc-11dd-a843-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only species-specific measured air loss or a validated compartment balance with evidenced air pathway; unknown residual is an explicit gap, never automatic emission.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ipa_air`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_air)
  - Upper: max(H_ipa_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Review, delivery and finite follow-up (`delivery`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`followup_electricity`)

Actual internal review/correction/finite-event electricity linked by event ID to original Q; replace matching pending version once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal review/correction/finite-event electricity linked by event ID to original Q; replace matching pending version once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Building-project engineering assignment (`engineering_output`)

1 Item(s) accepted complete assignment; cp_engineering_output establishes original Q and qualified equivalence.

- Selected flow: Building-project engineering assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_engineering_output`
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

###### Waste uncoated woodfree printing paper (`paper_waste`)

Actual generated printed waste plus spoiled unused paper; keep original generating Q, storage and custody transfers separate; generation calls no supplier.

- Selected flow: Waste uncoated woodfree printing paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual generated printed waste plus spoiled unused paper; keep original generating Q, storage and custody transfers separate; generation calls no supplier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

##### Elementary flows

### Process: Actual route-specific waste settlement (`treatment`)

#### Inputs

##### Product flows

###### Wastepaper hydropulping recycling service (`paper_treatment`)

Conditional actual hydropulping of accepted uncoated paper, from completed input through fibre separation/dewatering; supplier reference S uses completed input kg, covers energy/water and records reject sludge, fibre and effluent exits. Unresolved sludge/effluent downstream remains disclosed; no default yield/credit.

- Selected flow: Wastepaper hydropulping recycling service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual hydropulping of accepted uncoated paper, from completed input through fibre separation/dewatering; supplier reference S uses completed input kg, covers energy/water and records reject sludge, fibre and effluent exits. Unresolved sludge/effluent downstream remains disclosed; no default yield/credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_treatment)
  - Upper: max(H_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Clean concrete mechanical crushing service (`concrete_treatment`)

Conditional actual mechanical crushing/screening, completed clean hardened input through separated aggregate, ferrous material, fines and captured dust at facility exit; S uses completed input kg. Record transport separately if excluded; unknown dust/fines destinations are route gaps; no default recovery/credit.

- Selected flow: Clean concrete mechanical crushing service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual mechanical crushing/screening, completed clean hardened input through separated aggregate, ferrous material, fines and captured dust at facility exit; S uses completed input kg. Record transport separately if excluded; unknown dust/fines destinations are route gaps; no default recovery/credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_concrete_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_treatment)
  - Upper: max(H_concrete_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent isopropanol distillation recovery service (`solvent_treatment`)

Conditional actual distillation of operator-accepted spent isopropanol, completed input through condensate recovery, still-bottom separation and documented air controls; S uses completed input kg and includes plant energy. Distinct bottoms/vent fates must be evidenced; absent evidence blocks complete coverage, no default recovery.

- Selected flow: Spent isopropanol distillation recovery service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual distillation of operator-accepted spent isopropanol, completed input through condensate recovery, still-bottom separation and documented air controls; S uses completed input kg and includes plant energy. Distinct bottoms/vent fates must be evidenced; absent evidence blocks complete coverage, no default recovery.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_solvent_treatment)
  - Upper: max(H_solvent_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for solvent_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

All rows require actual applicability and foreground evidence; no numeric rate, standard recipe, compulsory material, default service life or universal treatment route is prescribed. Labour, engineering file transfer, carried specimens, physical asset transfers and the finite-event register are nonexchange controls when their resource burdens are already posted/carried. Retain physical histories separately. Additional measured constituents and specific downstream routes need separate cards.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared resources | Prefer subdivision and direct responsibility. A positive pool requires finite nonnegative beneficiary drivers w and finite positive sum(w), including other services, failed/reworked tasks and idle capacity. Assign failures/idle to evidenced responsible accepted output cohorts or disclose unresolved burden; zero-output accounts are not final sinks. Known zero pool bypasses division; unknown is not zero. Physical drivers precede justified economic fallback; record sensitivity. | ghg-product-2011 |
| a_native | supplier expansion | Allocate native eligible upstream product/service INPUTS before expansion. For each uniquely identified manufacture stage/portion record exactly one state: finalized previously; unexpanded native eligible; already-expanded carried environmental vector. Only unexpanded eligible q_native calls a compatible supplier vector V_S with finite positive S once: (q_native/S) × V_S. S is distinct from vector B. Carried vector is posted directly once; physical movements with posted/carried manufacture, elementary outputs and waste generation make zero supplier calls. Normalize final vectors by original Q once. | ghg-product-2011 |
| a_asset | reusable equipment | Record original physical manufacturing N0, remaining R, historical postings, phase capacity C and remaining environmental vector B separately. Before every native, carried-vector or zero-burden branch, require finite nonnegative N0,R,C,d, 0≤R≤N0, 0≤d≤C, reconciled history and finite signed components of B. Positive physical use d>0 requires C>0. If d=0, post zero without division and retain capacity/burden. With positive d, valid R=0 in the native branch or all-zero B in the carried branch posts zero without division; nevertheless record physical use and reduce capacity to C-d. Otherwise, native draw R×d/C and carried-vector draw B×d/C are alternatives, never both; reduce remaining burden after each phase and include all beneficiaries. Prospective evidenced capacity revision conserves remaining R and B without changing history. C=0 with burden remaining permits no positive use/draw until an evidenced prospective revision; alternatively settle retirement residual to evidenced original beneficiaries, including failed/idle responsibility, not a zero-output sink. Environmental components may be signed finite values. | ghg-product-2011 |
| a_stock | stocks and treatment | Track physical opening stock net of historically consumed quantities, receipts, actual use, irreversible unused losses and closing stock by lot. Separately reconcile manufacture already finalized, native eligible or carried vector. Both use and unused irreversible loss retain original manufacture responsibility; no repeated manufacture. Waste generation, storage, dispatch, receipt and completed treatment are different events. Old stored waste may be treated now but keeps original generating cohort/Q. Actual completed treatment replaces matching scenario or posts a versioned delta once; current operational treatment never inherits asset-lifetime fractions. Distinct route inputs require actual technology and compatible completed-input S; custody receipt alone is insufficient. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | design | design_electricity | foreground record | meter ID; start/end kWh; timestamps; office/design/rework tags; tenant/submeter boundaries; shared drivers; supplier inclusions; Q | Read calibrated electricity meters; reconcile mains/submeters, bills and design-resource logs. | MJ | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_paper_input | design | paper_input | foreground record | lot ID; woodfree grade; opening gross mass; historical physically consumed mass; net opening stock; purchases; issued/returned/used mass; spoiled unused mass; closing stock; manufacture state/vector; Q | Weigh stock and reconcile stores/print records, lot manufacture postings and spoiled-paper fate. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_desktop_input | design | desktop_input | foreground record | asset serial; CPU model/core count; memory GB; storage type/capacity; monitor and peripheral inclusion; supplier manufacturing S; N0; R; B; original stage/history; phase C; all users/idle/failed d; prospective revision; retirement responsibility; Q | Audit asset configuration, original purchases and conserved capacity/burden ledger against machine-use logs. | Item(s) | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_cloud_input | design | cloud_input | foreground record | instance ID; vCPU; CPU class; RAM GB; storage type/GB; allocated and billed hours; region; provider energy/network/storage inclusions; job/rework IDs; Q | Reconcile provider usage export and instance specification with job timestamps and declared included resource scope. | h | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_heat_input | design | heat_input | foreground record | heat-meter ID; start/end MJ; water supply/return temperature; supplier heat-network boundary; office occupancy; allocation drivers; Q | Read calibrated heat meter and reconcile invoices and actual network conveyance scope. | MJ | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_rail_input | field_test | rail_input | foreground record | trip ID; traveller; project purpose; mode/route/class; actual passenger distance; shared-project split; supplier S/inclusions; Q | Reconcile issued/used tickets, itinerary and site records; exclude cancelled trips. | passenger-km | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_hotel_input | field_test | hotel_input | foreground record | visit ID; occupied room/dates/nights; occupancy proof; included meals/utilities; cancellation/reservation status; supplier S; Q | Match actual hotel folio/occupancy proof to site work; separate cancellation from actual capacity service. | room-night | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_test_electricity | field_test | test_electricity | foreground record | test ID; instrument/rig ID; metered kWh or W and h time series; calibration; idle/retest; lab inclusions; Q | Read test-circuit electricity meter or validated power logger; reconcile per-test and idle intervals. | MJ | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_water_input | field_test | water_input | foreground record | test ID; supplied potable grade; water-meter ID; initial/final m3; calibration; actual prototype demand; reuse/storage; supplier inclusions; Q | Read calibrated water meter; reconcile supplied water, reused water and actual test discharge. | m3 | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_cement_input | field_test | cement_input | foreground record | prototype/test ID; CEM I grade/composition; lot; weighed new cement kg; returned/lost/used kg; other actual constituents; inherited specimen mass/history; Q | Weigh new cement per actual prototype recipe; keep inherited client specimens in nonexpandable history; enumerate actual aggregate/water/admixture cards. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_steel_input | field_test | steel_input | foreground record | test ID; coupon alloy/grade; dimensions; net mass kg; lot; new/inherited state; use and failed test; retained scrap destination; Q | Weigh and identify each coupon; reconcile purchased manufacture versus inherited specimen and scrap custody. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_solvent_input | field_test | solvent_input | foreground record | test ID; isopropanol concentration/composition; unused opening; new receipts; recovered charge; actual dispense/return; circuit/contact residues; spent solvent; evidenced air/non-air/unknown fate; manufacture vector; Q | Weigh solvent compartments and paired transfers; reconcile species balance independently of manufacture and retain sampling/detection evidence. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_lab_input | field_test | lab_input | foreground record | test ID; specimen origin/size/condition; test method/load/acceptance; supplier completed count; inclusions of preparation/energy/machine/consumables/waste; reference S; Q | Match completed laboratory report to purchase and provider boundary; remove duplicate foreground resources. | test | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_followup_electricity | delivery | followup_electricity | foreground record | event ID; original cohort/Q; finite required action and due window; performing staff/task; actual W/h or kWh; meter; pending version/resources; actual completion/replacement; supplier overlap | Link internal work/time and electricity meter to event register; integrate power and replace matched forecast once. | MJ | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_engineering_output | delivery | engineering_output | foreground record | assignment/project ID; predominant building use; discipline/systems/stage; brief/version; deliverables; acceptance criteria/date; responsibility; period; original Q; pending finite duties | Verify acceptance and equivalence against signed brief, issue records and finite-event register; do not count failed assignments as accepted output. | Item(s) | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_paper_waste | delivery | paper_waste | foreground record | lot; printed waste kg; spoiled unused kg; original generation date/cohort/Q; storage opening/closing; dispatch; receipt; actual completed treatment; pending/scenario version | Weigh each waste stream and reconcile generation separately from transport, custody and completed treatment. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_concrete_waste | field_test | concrete_waste | foreground record | specimen ID; origin/history; composition/contamination test; weighed hardened kg; retained pieces; dust/water compartments; original Q; custody; actual route completion | Weigh test residues by specimen; distinguish retained, captured and unknown losses; verify operator admissibility. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_solvent_waste | field_test | solvent_waste | foreground record | test/lot; spent isopropanol species fraction; water/solid content; weighed waste kg; stored/dispatch/receipt/completed kg; original Q; actual operator technology; pending version | Weigh closed waste containers and sample composition; reconcile custody dates with separate treatment-completion evidence. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_ipa_air | field_test | ipa_air | foreground record | event; measured isopropanol concentration; airflow/time; species method/calibration; unused/contact/recovered compartment masses; explicit air/non-air routes; uncertainty/unknown residual; Q | Use species-resolved sampling or validated compartment model with evidenced air pathway; do not equate mass residual to air. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_paper_treatment | treatment | paper_treatment | foreground record | original waste ID/cohort/Q; composition/admissibility; operator/site; hydropulping technology; generated/stored/dispatched/received/completed input kg separately; completion date; supplier S completed-input kg; included plant energy/transport; all output fates; matched scenario/version | Verify operator hydropulping completion certificate and mass ledger, not custody receipt; reconcile separated outputs and unresolved downstream routes. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_concrete_treatment | treatment | concrete_treatment | foreground record | original waste ID/cohort/Q; composition/admissibility; operator/site; mechanical crushing/screening technology; generated/stored/dispatched/received/completed input kg separately; completion date; supplier S completed-input kg; included plant energy/transport; all output fates; matched scenario/version | Verify operator mechanical crushing/screening completion certificate and mass ledger, not custody receipt; reconcile separated outputs and unresolved downstream routes. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |
| cp_solvent_treatment | treatment | solvent_treatment | foreground record | original waste ID/cohort/Q; composition/admissibility; operator/site; distillation technology; generated/stored/dispatched/received/completed input kg separately; completion date; supplier S completed-input kg; included plant energy/transport; all output fates; matched scenario/version | Verify operator distillation completion certificate and mass ledger, not custody receipt; reconcile separated outputs and unresolved downstream routes. | kg | each event and period close | Original assignment plus linked historical/pending settlement | Actual provider/site and original cohort | per reference flow | Traceable source record, calibration/method, reconciliation, coverage and unresolved status |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize_cohort | all inventory rows | q = allocated original-cohort native total / original Q; retain intermediate native totals and supplier vectors separately. Reference output is fixed 1 Item(s). | native amounts; original Q | per reference flow | ghg-product-2011 |
| calc_convert_electricity | design_electricity; test_electricity; followup_electricity | E_MJ = (end_kWh - start_kWh) × 3.6; or E_MJ = integral(W dt in h)/1000 × 3.6; subtract overlapping supplier-covered work before allocation. | meter/power-time records; actual scope | native MJ | ghg-product-2011 |
| calc_expand_eligible | eligible product inputs | For finite nonnegative q_native and finite positive compatible S, call (q_native/S) × V_S once; direct elementary/waste outputs call zero; carried B posts directly once, no new call. | q_native; S; V_S; portion state | allocated vector before normalization | ghg-product-2011 |
| calc_asset_draw | desktop_input | Before every branch validate finite nonnegative N0,R,C,d, 0≤R≤N0, 0≤d≤C, reconciled history and finite signed B components. If d=0, post zero without division and retain R,B,C. For d>0 require C>0: valid R=0 (native branch) or all-zero B (carried branch) posts zero without division, but C_next=C-d. Otherwise use R_draw=R×d/C or B_draw=B×d/C once; R_next=R-R_draw or B_next=B-B_draw; C_next=C-d. Native/carried methods are alternatives. Reconcile N0=historical native-equivalent postings+R; capacity revision conserves remaining R/B and never rewrites history. Zero C with remaining burden requires evidenced revision before positive use/draw, or retirement settlement. | N0; histories; R; B; C; d | conserved remaining ledger | ghg-product-2011 |
| calc_stock_balance | paper_input; solvent_input | Physical opening net of historical use + actual receipts = actual use + irreversible unused loss + closing physical stock; pair recovered transfers; reconcile manufacturing stage state independently. | lot masses; past consumption; state/vector | physical and manufacture ledgers | ghg-product-2011 |
| calc_treatment_version | treatment | For a matched waste portion, actual completed burden replaces the same scenario; if old result remains, post actual minus old scenario as one versioned delta on original generating Q. Pending remainder remains pending, never marked complete by receipt. | portion; status; completion; version; original Q | actual/pending separation | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic non-unit closure examples

The following numbers are synthetic, never defaults. Let Q=2 equivalent accepted assignments A and B. A failed internal design attempt belongs to A; its resources are included in A, not a zero-output sink. A shared 12 MJ native electricity pool has responsible drivers A=3 h and B=1 h (including their evidenced idle/rework shares): 9+3=12 MJ, hence 6 MJ per reference flow for the whole Q=2 cohort. A compatible supplier with S=4 MJ and V_S=8 u yields 12/4×8=24 u or 12 u/reference flow. Here u is an explicitly abstract signed environmental-accounting component unit, not a physical emission; no real factor is claimed.

One desktop has original N0=1, historic finalized manufacture 0.4, remaining eligible R=0.6, C=100 h. Current phase d=20 h includes A=10, B=5 and idle=5 h. Evidenced 2:1 A:B responsibility allocates the idle 10/3 and 5/3 h; complete draws are A=40/3 and B=20/3 h. R_draw=0.12 (A=0.08,B=0.04); remaining R=0.48,C=80. Compatible supplier S=2 desktops,V_S=100 u gives 6 u now (4+2). If remaining manufacture was already expanded as B=30 u instead, post 30×20/100=6 u directly and call no manufacturing supplier. Historical 20 u remains posted, remaining 24 u: 20+6+24=50 u total. A prospective C revision from 80 to120 h keeps R=0.48/B=24 u; a next 30 h draw (A=20 h, B=10 h, including their responsible idle/failure shares) gives0.12 desktop or6 u (A=4 u,B=2 u), remaining0.36/18 u and90 h. If retired then, settle18 u to documented beneficiaries (e.g. historical H=9,A=6,B=3 u under evidenced responsibilities; H has original Q_H=3, so3 u/H-reference, while A+B cohort gets9/2=4.5 u/reference). The original historic20 u belongs to H; final H=29 u,A=14 u,B=7 u sum50 u. The current A+B cohort receives21/2=10.5 u/reference, while the historic H result including retirement revision is29/3 u/reference. All histories sum20+6+6+18=50 u. The weights and revision are synthetic evidenced assumptions, not prescribed allocation.

Paper ledger: an original 5 kg lot has 2 kg historically physically consumed and its4 u manufacture posted; opening physical stock is3 kg with already-expanded carried burden6 u. Add2 kg new paper with compatible S=4 kg,V_S=8 u (4 u manufacture). Actual use2 kg, irreversible unused spoilage1 kg and closing2 kg close3+2=2+1+2. Identify used1 kg old+1 kg new, spoiled1 kg old, closing1 kg old+1 kg new. Post old carried4 u plus new eligible1/4×8=2 u for current use/loss; retain old2 u and new eligible1 kg (=2 u) at closing. New manufacture posting2 u plus remaining2 u =4 u, while old4+2=6 u; original-lot historical4 u + current old4 u + remaining old2 u=10 u. Together with new manufacture4 u the whole historical/current/closing system is14 u. Current use/loss6 u is3 u/reference for Q=2; closing4 u remains unnormalized stock. Never re-expand the old lot. Waste generated is3 kg: used2 plus spoiled1. Assume specific paper hydropulping is verified; at interim only1 kg has completed treatment, another1 kg is received but unfinished and1 kg remains stored. Supplier S=2 completed-input kg,V_S=6 u gives actual3 u. A previous 3 kg scenario9 u is replaced by actual3 plus pending2 kg scenario6 u, total9 u; actual is not added on top of9. At final all3 kg completed yield9 u actual, pending0; delta from interim actual is6 u and matching pending6 u is removed. Keep original Q=2: interim1.5 u actual plus3 u pending/reference, final4.5 u actual/reference. These explicit route/fate assumptions apply only to this example.

Internal finite event F for original Q=2: a pending seasonal-check forecast is10 MJ electricity, with matching supplier S=5 MJ,V_S=15 u, hence30 u pending. Actual first visit uses2 h at100 W =0.2 kWh =0.72 MJ, equivalent2.16 u; its matched forecast portion was4 MJ (=12 u). Replace that portion: actual2.16 u plus still pending6 MJ (=18 u), total20.16 u. Actual final visit uses3 h at100 W =0.3 kWh =1.08 MJ (=3.24 u), replaces the remaining18 u forecast. Final actual native total1.8 MJ, vector5.4 u, normalized0.9 MJ and2.7 u/reference; pending0. Internal labour2+3=5 h remains nonexchange work evidence linked to cp_followup_electricity, not a purchased support-session input. Travel or consumables, if used, require their own rows/protocols; this example expressly has none.

A solvent example must not claim false closure: every number in the following balances is kg of isopropanol component, not gross solution, waste-liquid or film mass. Unused1 kg IPA + newly supplied1 kg IPA, use0.8 kg IPA and unused closing1.2 kg IPA close only the unused IPA-component compartment. Used0.8 kg IPA is tracked as0.5 kg IPA contained in collected spent liquid,0.1 kg IPA in recovered reusable solvent,0.05 kg species-measured IPA air emission,0.1 kg IPA in evidenced retained film and0.05 kg IPA of unknown fate. The sum0.8 kg IPA is a component-accounting reconciliation;0.05 kg IPA unknown still blocks environmental completeness. Actual gross solution, waste-liquid and film masses require separate weighing and measured IPA fractions; they remain unknown here. For example, only after measuring its finite IPA mass fraction 0<f≤1 can gross spent-liquid mass be determined as0.5/f kg;0.5 kg component must never be entered directly as gross solvent_waste or treatment-input mass. Other species and gross-mixture balances remain unresolved. Recovered0.1 kg IPA transfers as a paired component-stock record without new manufacture, with gross recovered charge separately measured; neither retained film nor unknown automatically becomes air. No treatment is completed until actual composition, technology and completion are evidenced.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all rows | Use actual project, period, provider and technology records; document uncertainty and omitted conditional work. Sources establish limited roles, not default quantities. | Brief, meter, supplier and event evidence |
| dq_routes | material/waste rows | Reconcile each material species and physical fate; additional water/aggregate/admixture/steel scrap/film/downstream routes are explicit gaps until distinct cards and protocols exist. | Composition, weights, custody and completed-route records |
| dq_method | conservation ledgers | Conservation algorithms and synthetic examples are authored candidate controls; obtain independent methodological review before approval. | Native/vector ledger, original Q and version history |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | dataset | Require complete qualifiers, one accepted reference output1 Item(s), original finite positive Q and evidenced equivalent scope. No mass, area or heat input can establish engineering-service identity. | ghg-product-2011 |
| v_accounts | all rows | Check atomic identity, process-owned protocol, units, native/S compatibility, supplier overlap, once-only expansion/normalization, all failure/idle beneficiaries, stock and asset histories/capacity, finite signed vectors, retirement residual and unresolved portion list. Unknown, negative/nonfinite physical operands and positive pools without denominator block completeness. | ghg-product-2011 |
| v_events | follow-up and waste | Check original cohort/Q, performing resources, actual/pending/scenario versions and partial/final replacement. Generation/dispatch/receipt cannot prove completed treatment. Unresolved route/species/fate or future duty remains a gap; do not label complete. | ghg-product-2011 |
| v_identity | database references | Only verified UUIDs and exact unit support may be used. Unresolved service/material/route UUIDs and support fields block automatic publication and require review. A candidate check is not scientific approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset after applicable review |
| downstream_use | Qualified input for compatible building engineering responsibility; original partial/full scope retained |
| allowed_use | Like-for-like service inventories with aligned function, discipline, stage, quality and finite duties |
| excluded_use | Universal per-m2 building factor; building construction/operation; environmental superiority or avoided-impact claim without separate evidence |
| required_metadata | All reference qualifiers; sources, provenance, supplier S/boundaries, native/vector state, original Q, event versions and allocation |
| required_quality_disclosure | Candidate status; unresolved UUID/support and conditional route/fate gaps; actual versus pending/scenario; exclusions and uncertainty |
| update_trigger | Brief/design or acceptance changes; supplier/technology change; asset capacity revision/retirement; stock correction; actual follow-up or treatment completion |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30 June2025, PDF pp.421–425. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification and full parent/leaf/adjacent scope only; no current legal or quantitative LCA prescription. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, chapters6–7,9; PDF pp.30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional service parameters, boundary transparency and allocation principles only; candidate ledgers are authored extensions and not source-mandated numeric algorithms. |
| wbdg-cx-documents | official_guidance | NIBS/WBDG Commissioning Committee, Commissioning Documents: Process, Contents, and Acceptance; Documentation Process/Contents, including Seasonal Testing and Final Commissioning Report; snapshot2026-12-07. https://legacy.wbdg.org/building-commissioning/commissioning-documents | Conditional project responsibility and finite follow-up documentation illustration only; not universal commissioning duty, legal compliance or default service life. |
