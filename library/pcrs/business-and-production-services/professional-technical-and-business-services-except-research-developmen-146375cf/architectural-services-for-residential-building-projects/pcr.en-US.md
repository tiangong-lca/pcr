---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.architectural-services-for-residential-building-projects
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Architectural services for residential building projects

## 1. Scope and Applicability

This candidate methodology covers architectural services for both single-family and multi-family residential building projects across providers. Contracted advisory, pre-design, design, plans/studies and construction-document stages can be delivered individually or in a bundle; declare actual stage coverage, responsibilities and acceptance rather than assuming a drawings-only product. Independent general architectural advisory and expert-witness services (83211), non-residential projects (83213), legally historic-character restoration (83214), urban/site master planning (8322), landscape architecture (8323) and construction project management (83330) require their own boundaries. Mixed residential/non-residential commissions require evidenced subdivision, with residual shared resources allocated explicitly. [un-cpc3-2025]

The reference is a specified accepted service commission, not a dwelling, hour of advice, building square metre or the client building itself. The inventory below is a conditional first-dataset route; it does not limit the category to rail travel, cardboard models or one computing configuration. Actual materials, travel modes, field instruments, digital/physical models, testing, subcontracting and finite support require complete atomic extensions when the exemplar cards do not fit. Unsupported exact identities, chemistry, supplier routes and factors remain explicit gaps. The original classification is not legal authorization; GHG guidance supplies only limited general functional-unit/attribution principles, not current law, building compliance, service empirical values or approval of this authored candidate. [un-cpc3-2025; ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.architectural-services-for-residential-building-projects |
| classification_refs | CPC 3.0 83212 |
| covered_products | Single-family and multi-family residential architectural services; separately supplied stages or project-stage bundles |
| excluded_products | Independent general advisory; non-residential architecture; historic restoration; planning/landscape; construction management; physical construction and client operation |
| representative_product | One accepted residential architectural commission with declared stage bundle |
| production_route | Commission definition; evidence collection; actual design/document stages; acceptance; finite contracted follow-up |
| market_state | Delivered professional service; digital or physical deliverables; provider-neutral |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared residential architectural stages for one specified commission |
| How much | One accepted commission of the declared type, area, dwelling count and stage coverage |
| How well | Signed brief, resolution, drawing/model deliverables, revision responsibility and acceptance criteria; no automatic legal compliance claim |
| How long or cycle | Declared commission start/end and finite follow-up/retention dates; no building-life denominator |
| reference_flow_link | residential_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted residential building architectural commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | residential type single-family or multi-family; site and geography; building area and dwelling count; exact stage bundle; project brief and quality; acceptance and revisions; contract dates; own/subcontract responsibility; supplier configurations; mixed-use division; original cohort Q; finite follow-up events and retention end; actual/pending treatment and gaps |

All required qualifiers must be recorded in dataset metadata, process notes or the reference-flow description. Count-property support does not establish the unresolved architectural-service flow identity. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | residential_service | Number of items | Item(s) | Reference output is fixed at 1 Item(s); keep original finite positive Q and stratify incompatible commissions before normalization. |
| native_units | all inventory rows | Actual row property | row-specific | Retain each native unit; W*h/1000 = kWh and kWh*3.6 = MJ. Never infer mass from item count or convert area to a physical service exchange without a collected basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted brief and project evidence; actual contracted service responsibilities |
| starting_condition_role | Scope declaration, not burden-free existing stock or assets |
| product_classification_scope | Residential architectural service; single-family and multi-family; actual individually delivered stages or bundles |
| recursive_input_rule | Same-category subcontracted design requires compatible stage and responsibility; include its supplier boundary once and remove own duplicates |
| upstream_dataset_requirement | Compatible native property, unit, finite positive reference S, configuration, geography, period and included processes; no use of count support as service identity |
| disclosure | All supplier gaps; actual and scenario versions; signed carried vectors; assets and stock histories; allocation, excluded processes and finite contractual duties |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_service | Include attributable office, site evidence, design and document work, revisions, actual travel, purchased specialist inputs, resources and waste; stage coverage governs. Client building materials, construction, use and end-of-life enter only an expressly separate client-building model; they are not automatic architectural-service exchanges. | `un-cpc3-2025`; `ghg-product-2011` |
| boundary_extension | Conditional cards may be omitted only with documented non-occurrence or complete supplier inclusion. Add actual grade/chemical-, technology- and mode-specific cards for missing foreground inputs, direct emissions and treatment. Unknown is not zero; service category remains full. | `un-cpc3-2025`; `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_design | Commission definition, advisory, pre-design, design and construction documents | required | Actual contracted residential stages; keep each stage and revision attributable | foreground | same original cohort Q; per reference flow |
| p_site | Site evidence and project travel | conditional | Actual surveys, visits or purchased specialist inputs | foreground | same original cohort Q; per reference flow |
| p_assets | Reusable desktop manufacture burden | conditional | Owned desktop used by attributable work; original manufacture and remaining ledger | foreground | same original cohort Q; per reference flow |
| p_followup | Finite internal follow-up and record retention | conditional | Actual specified events and retention dates belonging to original commission cohort | foreground | same original cohort Q; per reference flow |
| p_waste | Waste custody and completed treatment procurement | conditional | Actual service-generated paper waste and evidenced specified treatment route | foreground | same original cohort Q; per reference flow |
| p_service | Acceptance and reference output | required | One accepted commission with declared residential type and stage bundle | foreground | same original cohort Q; per reference flow |

### Process: Commission definition, advisory, pre-design, design and construction documents (`p_design`)

Actual contracted residential stages; keep each stage and revision attributable。

#### Inputs

##### Product flows

###### Alternating current (`design_electricity`)

Use attributed metered design-office electricity in MJ, including actual design revisions; cal_normalize and cal_expand. Do not add cloud electricity included in cloud_cpu.

Mandatory quantity derivation and state restrictions: Use attributed metered design-office electricity in MJ, including actual design revisions; cal_normalize and cal_expand. Do not add cloud electricity included in cloud_cpu.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

Record actual specified paper drawn or irreversibly lost from stock; cal_stock, cal_normalize and cal_expand. Woodfree denotes chemical-pulp-based paper, not an assumed exact furnish.

Mandatory quantity derivation and state restrictions: Record actual specified paper drawn or irreversibly lost from stock; cal_stock, cal_normalize and cal_expand. Woodfree denotes chemical-pulp-based paper, not an assumed exact furnish.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_input`
- Sources: `ghg-product-2011`

###### Uncoated corrugated cardboard model board (`model_board`)

Include measured board only where a physical model is made; reconcile offcuts and stock using cal_stock; cal_normalize and cal_expand. This exemplar does not limit modelling technologies.

Mandatory quantity derivation and state restrictions: Include measured board only where a physical model is made; reconcile offcuts and stock using cal_stock; cal_normalize and cal_expand. This exemplar does not limit modelling technologies.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Uncoated corrugated cardboard model board
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_model_board`
- Sources: `ghg-product-2011`

###### Reserved virtual CPU computing service (`cloud_cpu`)

Include actual configured reserved CPU-hours for BIM, rendering or simulations when purchased; standby is included only with reserved-capacity evidence. Reconcile included storage, energy and hardware; cal_normalize and cal_expand.

Mandatory quantity derivation and state restrictions: Include actual configured reserved CPU-hours for BIM, rendering or simulations when purchased; standby is included only with reserved-capacity evidence. Reconcile included storage, energy and hardware; cal_normalize and cal_expand.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Reserved virtual CPU computing service
- Flow property / unit: Computing activity / vCPU-hour
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cloud_cpu`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_cpu)
  - Upper: max(H_cloud_cpu)
  - Unit: vCPU-hour
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_cpu
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District heating hot-water heat at office heat exchanger (`district_heat`)

Include actual attributable delivered heat; measured energy is not a generic service count; cal_normalize and cal_expand. Own boilers require separate fuel and species-specific emission cards.

Mandatory quantity derivation and state restrictions: Include actual attributable delivered heat; measured energy is not a generic service count; cal_normalize and cal_expand. Own boilers require separate fuel and species-specific emission cards.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: District heating hot-water heat at office heat exchanger
- Flow property / unit: Energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_district_heat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipal potable tap water at office inlet (`potable_water`)

Include actual potable-grade supplied volume attributable to the work; distinguish wastewater and other fates; cal_normalize and cal_expand.

Mandatory quantity derivation and state restrictions: Include actual potable-grade supplied volume attributable to the work; distinguish wastewater and other fates; cal_normalize and cal_expand.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Municipal potable tap water at office inlet
- Flow property / unit: Volume / m3
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_potable_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_potable_water)
  - Upper: max(H_potable_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for potable_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Delivered uncoated woodfree paper drawing sheets (`drawing_sheets`)

Physical paper sheets are included artifacts of the service, not a separately valued co-product or a second commission. Retain actual print chemistry separately when used.

Mandatory quantity derivation and state restrictions: Record paper mass retained in delivered drawing sheets and reconcile paper_input with paper_waste and closing stock; cal_stock and cal_normalize. This physical output makes zero supplier calls and does not add a second manufacture burden.

Complete collection and normalization conditions: per reference flow; physical artifact mass divided once by original Q

- Selected flow: Delivered uncoated woodfree paper drawing sheets
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_drawing_sheets`
- Sources: `ghg-product-2011`

### Process: Site evidence and project travel (`p_site`)

Actual surveys, visits or purchased specialist inputs。

#### Inputs

##### Product flows

###### Intercity passenger rail transport service (`rail_travel`)

Include evidenced actual rail journeys for site visits and meetings, with occupied passenger-distance; other actual modes need distinct cards; cal_normalize and cal_expand.

Mandatory quantity derivation and state restrictions: Include evidenced actual rail journeys for site visits and meetings, with occupied passenger-distance; other actual modes need distinct cards; cal_normalize and cal_expand.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Intercity passenger rail transport service
- Flow property / unit: Transport activity / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

###### Residential building site topographic survey service (`survey_service`)

Include one actually delivered, specified-area topographic survey package where contracted and purchased; retain area as qualifier, not automatic land exchange; cal_normalize and cal_expand.

Mandatory quantity derivation and state restrictions: Include one actually delivered, specified-area topographic survey package where contracted and purchased; retain area as qualifier, not automatic land exchange; cal_normalize and cal_expand.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Residential building site topographic survey service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_service)
  - Upper: max(H_survey_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Reusable desktop manufacture burden (`p_assets`)

Owned desktop used by attributable work; original manufacture and remaining ledger。

#### Inputs

##### Product flows

###### Desktop computer with included display (`desktop_manufacture`)

Post only eligible manufacture-stage item-equivalent draws using cal_asset and cal_expand; already expanded carried vectors post directly and physical transfers are nonexpandable. Do not invent machine mass or life.

Mandatory quantity derivation and state restrictions: Post only eligible manufacture-stage item-equivalent draws using cal_asset and cal_expand; already expanded carried vectors post directly and physical transfers are nonexpandable. Do not invent machine mass or life.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Desktop computer with included display
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop_manufacture`
- Sources: `ghg-product-2011`

### Process: Finite internal follow-up and record retention (`p_followup`)

Actual specified events and retention dates belonging to original commission cohort。

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Include actual internal correction, finite query response and agreed record-retention electricity linked to cal_event; cal_normalize and cal_expand. The obligation register is not a purchased support exchange.

Mandatory quantity derivation and state restrictions: Include actual internal correction, finite query response and agreed record-retention electricity linked to cal_event; cal_normalize and cal_expand. The obligation register is not a purchased support exchange.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

### Process: Waste custody and completed treatment procurement (`p_waste`)

Actual service-generated paper waste and evidenced specified treatment route。

#### Inputs

##### Product flows

###### Completed hydrapulping and screening treatment of segregated uncoated woodfree waste paper (`paper_recycling`)

Conditional actual route only: collection/transport excluded unless expressly included; supplier starts at segregated-paper treatment inlet, includes hydrapulping, screening and internal water/residue handling to declared exits. Use completed-input mass, not mere receipt; cal_waste, cal_normalize and cal_expand.

Mandatory quantity derivation and state restrictions: Conditional actual route only: collection/transport excluded unless expressly included; supplier starts at segregated-paper treatment inlet, includes hydrapulping, screening and internal water/residue handling to declared exits. Use completed-input mass, not mere receipt; cal_waste, cal_normalize and cal_expand.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Completed hydrapulping and screening treatment of segregated uncoated woodfree waste paper
- Flow property / unit: Mass of completed input / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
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

###### Completed aerobic activated-sludge treatment of office sanitary wastewater (`wastewater_treatment`)

Conditional actual compatible municipal route only: inlet sewer wastewater through aerobic activated sludge, clarification and declared sludge/water exits; sewer conveyance included only if documented. Use completed-input volume and retain unresolved downstream sludge routes; cal_waste, cal_normalize and cal_expand.

Mandatory quantity derivation and state restrictions: Conditional actual compatible municipal route only: inlet sewer wastewater through aerobic activated sludge, clarification and declared sludge/water exits; sewer conveyance included only if documented. Use completed-input volume and retain unresolved downstream sludge routes; cal_waste, cal_normalize and cal_expand.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Completed aerobic activated-sludge treatment of office sanitary wastewater
- Flow property / unit: Volume of completed input / m3
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wastewater_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater_treatment)
  - Upper: max(H_wastewater_treatment)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Uncoated woodfree printing-paper waste (`paper_waste`)

Record actual generated mass on original producing cohort and original Q, separately from stored, dispatched, received and completed quantities; cal_waste. Zero supplier calls for this output.

Mandatory quantity derivation and state restrictions: Record actual generated mass on original producing cohort and original Q, separately from stored, dispatched, received and completed quantities; cal_waste. Zero supplier calls for this output.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Uncoated woodfree printing-paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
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

###### Office sanitary wastewater to sewer (`sanitary_wastewater`)

Record evidenced sanitary discharge attributed to the original service cohort separately from potable input and unknown fates; cal_waste. Zero supplier calls for this output.

Mandatory quantity derivation and state restrictions: Record evidenced sanitary discharge attributed to the original service cohort separately from potable input and unknown fates; cal_waste. Zero supplier calls for this output.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Office sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sanitary_wastewater`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_wastewater)
  - Upper: max(H_sanitary_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Acceptance and reference output (`p_service`)

One accepted commission with declared residential type and stage bundle。

#### Outputs

##### Product flows

###### Accepted residential building architectural commission (`residential_service`)

1 Item(s) per reference flow. Q is the finite positive count of accepted same-qualified commissions in the producing cohort; stages are one declared bundle, never counted again as full commissions.

Reference-output qualifications: 1 Item(s) per reference flow. Q is the finite positive count of accepted same-qualified commissions in the producing cohort; stages are one declared bundle, never counted again as full commissions.

Complete collection and normalization conditions: per reference flow; native cohort quantity divided once by original Q

- Selected flow: Accepted residential building architectural commission
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_residential_service`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocate_before_expand | Subdivide directly attributable tasks first; otherwise identify all beneficiaries and demonstrate a causal finite nonnegative driver d_i. For positive shared pool X, denominator D=sum(d_i) must be finite positive; X_i=X*d_i/D and sum(X_i)=X. Known zero X bypasses division only after validity checks; unknown or invalid operands block. Failed/idle/reworked work must reach named responsible accepted cohorts or be an unresolved gap; zero-output suspense is not final disposal of burden. Allocate native amounts and finite signed environmental vectors separately, before supplier expansion and final division by Q. | `ghg-product-2011` |
| asset_and_stock | Original manufacture stages have exclusive statuses: finalized, native-eligible remaining, or already-expanded carried vector. Original nonnegative item-equivalent N0 equals finalized/native remaining R plus the item-equivalent history assigned to carried portions, with 0<=R<=N0; preserve original reconciliation. Only eligible native draws call the matching manufacture supplier; carried signed vector portions post directly once. Physical stock/asset transfers of previously finalized or carried manufacture are nonexpandable. Retain every beneficiary, capacity history, actual stock loss and retirement settlement; no historical rewrite and no arbitrary weight/life. | `ghg-product-2011` |
| finite_events | Actual finite contractual correction, response and record-retention events belong to the original cohort Q through a nonexchange event register. Link actual internal work to resource rows and protocols; reserve scenario resources separately until performed. Actual records replace matched pending scenario or post a versioned delta once. These duties are not durable-asset lifetime fractions and do not authorize future treatment shares from current operational service. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | p_design | design_electricity | traceable foreground record | meter ID; readings and dates; kWh; room circuits; stage hours; revisions; other beneficiaries; allocation driver; supplier voltage and location | Read calibrated electricity submeter; reconcile invoice and device-time records; disaggregate computing, lighting and attributable HVAC without overlap. Mandatory aggregation derivation: Reconcile native design_electricity cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | MJ | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_paper_input | p_design | paper_input | traceable foreground record | paper grade; supplier lot; opening kg; receipts kg; used kg; lost kg; closing kg; prior finalized native shares; carried signed vector; included printing consumables; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh issued and returned paper on calibrated scale; reconcile warehouse balance and drawing print logs. Add separate actual ink/toner cards if printing occurs and supplier boundary excludes them; absent composition remains a gap. Mandatory aggregation derivation: Reconcile native paper_input cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_model_board | p_design | model_board | traceable foreground record | model ID; board grade; received kg; model kg; offcut kg; returned kg; coatings or adhesive chemistry; stock history; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh board and offcuts on calibrated scale and inspect model bill of materials. Actual coatings, adhesives, plastics and cutting emissions each need separate chemical/physical cards and fate evidence. Mandatory aggregation derivation: Reconcile native model_board cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_cloud_cpu | p_design | cloud_cpu | traceable foreground record | job ID; CPU architecture; vCPU count; memory GB; included storage GB; reserved hours; failed jobs; region; included energy and hardware; compatible supplier S | Export billing and scheduler logs, reconcile configuration, failed rendering and idle reservations; supplier vCPU-hour boundary must match configuration and inclusions. Mandatory aggregation derivation: Reconcile native cloud_cpu cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | vCPU-hour | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_district_heat | p_design | district_heat | traceable foreground record | heat meter ID; MJ readings; supply and return temperatures; building allocation driver; heating period; supplier distribution boundary | Read calibrated heat meter; reconcile landlord energy accounts and attributable occupied-area-time only where demonstrated causal; retain other tenants. Mandatory aggregation derivation: Reconcile native district_heat cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | MJ | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_potable_water | p_design | potable_water | traceable foreground record | water meter ID and calibrated supplied m3; supply grade; temperature/state; measured density kg/m3 and H2O wet-mass fraction with sampling/evidence; attribution driver; common control volume and interval; opening/closing H2O stocks; all other water-bearing inputs/outputs and liquid/solid/sludge transfers; reaction formation/consumption if applicable; signed H2O residual and uncertainty; original Q | Read calibrated supply meters and reconcile invoices, but determine the H2O component ledger independently under cal_waste using measured/evidenced density, water fraction, all other water-bearing streams and stock changes. Keep supplied m3 as the potable_water exchange. Missing composition or signed residuals remain gaps; do not infer evaporation, ingestion or leakage from a volume difference. Mandatory aggregation derivation: Reconcile native potable_water cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | m3 | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_rail_travel | p_site | rail_travel | traceable foreground record | journey ID; origin; destination; travel date; actual passengers; route km; class; reason; other benefiting commissions; supplier S | Match rail tickets with actual travel and site attendance; multiply actual passengers by route distance; cancelled tickets are not occupied travel. Mandatory aggregation derivation: Reconcile native rail_travel cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | passenger-km | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_survey_service | p_site | survey_service | traceable foreground record | survey ID; site polygon; area m2; survey resolution; deliverables; acceptance date; supplier included visits and equipment; other users; supplier S | Reconcile signed survey delivery and purchase order; split additional geotechnical testing, specialist engineering and own site equipment into actual specific cards. Mandatory aggregation derivation: Reconcile native survey_service cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | Item(s) | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_desktop_manufacture | p_assets | desktop_manufacture | traceable foreground record | asset serial; CPU; RAM; storage capacity; included display; original N0; finalized history; native remaining R; signed carried vector; original capacity; consumed capacity; prospective capacity revision; cohort drivers; retirement destination | Read original purchase/configuration, usage logs and manufacture-ledger status; measure attributable resource-use hours including failed and idle use; preserve all historical beneficiaries. Match supplier included display or split actual hardware cards. Mandatory aggregation derivation: Reconcile native desktop_manufacture cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | Item(s) | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_followup_electricity | p_followup | followup_electricity | traceable foreground record | event ID; original cohort and Q; contractual deadline; internal staff task; meter interval; W; hours; storage configuration; electricity MJ; version; pending scenario ID; performed resource rows | Match event completion and retention logs to submeter or measured power-time integration; deduplicate p_design and cloud supplier scopes; use actual internal work records, never invented purchased sessions. Mandatory aggregation derivation: Reconcile native followup_electricity cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | MJ | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_paper_waste | p_waste | paper_waste | traceable foreground record | original lot and generating cohort/Q; interval t0/t1; material state and unit; opening/closing on-site kg; generated kg; origin dispatch kg/date; opening/closing in-transit kg; operator receipt kg/date; opening/closing operator-pending kg; completed-input kg/date; operator return dispatch kg/date; origin return receipt kg/date; other precompletion outward transfer kg/date/destination; documented losses kg and fate/gap; paired transfer IDs; treatment scenario/actual version; contamination | Weigh segregated paper waste on calibrated scale, retain custody transfers and operator completion certificates; classify coated or contaminated paper separately and never infer treatment from collection. Reconcile all three interval custody balances in cal_waste; pair return/reject transfers and preserve the original generating cohort/Q through later settlement. Mandatory aggregation derivation: Reconcile native paper_waste cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | kg | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_paper_recycling | p_waste | paper_recycling | traceable foreground record | operator; route technology; lot; completed-input kg; completion date; supplier reference S kg completed input; pulp exit; reject exit; water exit; transport inclusions; downstream routes; original cohort Q; scenario version | Verify actual operator flow diagram and completion record. Reconcile recovered pulp, rejects and water exits without default yield or credit; downstream treatment outside supplier boundary and separate collection require their own actual cards or disclosed gaps. Mandatory aggregation derivation: Reconcile native paper_recycling cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | kg | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_sanitary_wastewater | p_waste | sanitary_wastewater | traceable foreground record | sewer connection and discharge meter; actual wet mixed-wastewater m3; temperature/state; measured density kg/m3; measured/evidenced H2O wet-mass fraction and other mixture components; sampling/uncertainty; generating cohort/Q; common interval and custody/stock states; other water-bearing inputs/outputs; independently determined H2O residual | Use calibrated actual wet-effluent volume measurement or a documented compatible wet-sewer-volume method with uncertainty. Sample the actual mixed stream and determine density and H2O wet-mass fraction for the separate component ledger; do not assume all supplied water becomes wastewater or that wastewater is pure H2O. Link the complete control-volume inputs, outputs and stocks; keep unknown fates explicit. Mandatory aggregation derivation: Reconcile native sanitary_wastewater cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | m3 | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_wastewater_treatment | p_waste | wastewater_treatment | traceable foreground record | operator; actual wet influent composition, completed wet-input m3 and density/state; H2O wet-mass fraction and other components; batch/continuous completion interval; process technology; all effluent/sludge/other exits and stock changes; other operator material/water inputs; applicable reaction terms and H2O/total-material accounting boundary; supplier S m3 completed wet input; sewer scope; downstream sludge routes; original cohort Q; unresolved balances | Verify actual treatment technology, completed wet-input volume and supplier S on the same wet-mixture basis. Separately audit H2O component mass, or complete total-material composition and all inputs, outputs and stock changes, rather than balancing potable m3 against wet wastewater m3. Never replace the treatment-service wet m3 by H2O mass or water-equivalent volume. Separate in-plant methane and nitrous oxide by species-specific operator measurements/model if not included; never use a CO2 formula. Mandatory aggregation derivation: Reconcile native wastewater_treatment cohort amount and compatible supplier boundary; allocate before expansion; divide once by original Q; preserve actual/scenario versions. | m3 | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | per reference flow | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_residential_service | p_service | residential_service | traceable foreground record | commission ID; residential single-family or multi-family type; building area; homes; contractual stages; revisions; acceptance evidence; quality; dates; geography; subcontract exclusions; finite follow-up and retention; original cohort Q | Reconcile signed scope, stage-delivery register and acceptance. Partition unlike stage bundles into separate strata; failed/cancelled attempts keep named responsible beneficiary cohorts and original histories. | Item(s) | Each measured event and closing reconciliation | Original commission cohort and actual event dates | Actual provider, site or operator | Count accepted same-qualified commissions as Q; reference output is 1 Item(s); original Q retained for later settlements. | Dated original records; calibration/acceptance; responsibility and supplier-boundary audit; unresolved fields disclosed |
| cp_drawing_sheets | p_design | drawing_sheets | traceable foreground record | commission; paper lot; delivered sheet paper kg; return kg; printing chemistry; acceptance date; original Q; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh accepted drawing-sheet paper mass on calibrated scale or reconcile traceable paper-lot weights; separate ink/toner and model-board masses. Mandatory aggregation derivation: Delivered physical paper is part of the service package; reconcile issued paper, waste and retained stock; normalize once by original Q without new manufacture expansion. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Each delivery and return | Original commission and delivery dates | Actual office and client delivery | per reference flow | Weighing calibration; acceptance; paper-lot and print records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cal_normalize | all inventory rows | After attribution and compatible expansion, divide cohort native quantities and posted vectors once by finite Q>0; reference product output remains 1 Item(s). Keep original Q for historical waste and follow-up. | native cohort amounts; original Q; posted vectors | per-reference inventory | `ghg-product-2011` |
| cal_expand | upstream product/service input rows only | Eligible attributed native input n and compatible supplier reference S in the same property/unit, finite n>=0 and finite S>0: supplier multiplier=n/S; add (n/S)*supplier_vector. Signed carried vector V posts directly; V is not S. Waste-generation outputs, direct elementary emissions and reference outputs make zero supplier calls. Actual treatment is its own route-specific service input. Normalize once afterwards. | n; S; supplier_vector; V | cohort expanded vector | `ghg-product-2011` |
| cal_stock | paper_input, model_board, drawing_sheets | Use the complete lot-level kg stock/transfer equation below. Split manufacture by finalized/native/carried status before withdrawal. Only eligible native used+lost kg call the compatible supplier; allocated carried vector posts directly. Previously finalized manufacture is not reposted; it remains in original history. Include unused irreversible loss with a named responsible cohort, not only material reaching deliverables. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | opening; receipts; used; irreversible_loss; closing; status history; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | native manufacture and carried portions; physical balance | `ghg-product-2011` |
| cal_asset | desktop_manufacture | Validate finite physical N0,R,C,d>=0, 0<=R<=N0, original histories, and 0<=d<=C before any bypass. For phase native remaining R and finite C>0 remaining capacity, draw n=R*d/C, update R_next=R-n and C_next=C-d. For separately carried signed finite vector V, draw V*d/C and preserve V_next. Zero exhausted R or V bypasses division after validity checks. C=0 with positive R or nonzero V blocks until evidenced prospective revision or retirement settlement. A revised remaining C changes future draws only, conserves remaining R,V and leaves original N0, posted history and past capacities untouched. Retirement residual goes once to named responsible beneficiaries with positive evidenced drivers, not an unallocated retired account. | N0; R; V; C; d; phase histories; beneficiary drivers | conserved draw and remaining ledger | `ghg-product-2011` |
| cal_event | followup_electricity | Each finite event has original cohort Q, scope/deadline, pending/partial/complete status and actual resource links. Electricity MJ=W*h/1000*3.6 or metered kWh*3.6; other internal resources require their actual cards. Reconcile actual+still-pending scope; actual replaces its matched forecast once, not adds to it. Closure requires completed resource records or explicitly unresolved obligations. | event ID; Q; W; h; kWh; versions; actual resource rows | once-only event settlement | `ghg-product-2011` |
| cal_waste | paper_waste, paper_recycling, sanitary_wastewater, wastewater_treatment | For each original generating lot and one common accounting interval [t0,t1], use mutually exclusive finite nonnegative quantities on the same material/measurement basis. Reconcile opening_storage+generation+return_receipt=dispatch+closing_storage+storage_transfer_out+storage_loss; opening_in_transit+dispatch+operator_return_dispatch=receipt+return_receipt+closing_in_transit+transit_transfer_out+transit_loss; opening_at_operator+receipt=completed_input+operator_return_dispatch+closing_pending+operator_transfer_out+operator_loss. Opening and closing terms are stocks at t0 and t1; generation, dispatch, receipt, return and loss terms are flows during that interval. In-transit stock includes outward and return journeys; operator_return_dispatch and return_receipt are separately dated paired legs, not assumed simultaneous. Record each actual branch with unique transfer IDs, quantities, dates, endpoints and original generating cohort/Q; outward transfers retain that responsibility at the destination. operator_transfer_out means rejected or otherwise transferred material before completion, not outputs from already completed treatment. Reconcile those completed-treatment outputs separately. A branch is zero only with evidence of nonoccurrence; unexplained residuals remain unresolved and prevent a closure claim. Documented physical loss needs an evidenced destination or an explicit fate gap, never an assumed air emission. Cumulative totals may be derived only by summing nonoverlapping interval flows, preserving opening/closing stocks and matched transfer legs; do not add repeated custody snapshots or cumulative completions. Retain original generating responsibility and Q, including historical stored waste. Supplier S for these treatment cards must use completed-input basis. Separate actual completion, stored/in-transit/received pending material and scenario; replace the matched scenario once. For aqueous flows, keep three quantities distinct: independently measured supplied-water volume, actual wet mixed-wastewater volume and H2O component mass. Do not equate potable m3 with mixed-wastewater m3 or use wet-wastewater volume as H2O. Fix one control volume and interval with all water-bearing inputs, outputs and opening/closing stocks, including other materials/reagents, liquid transfers and water carried by products/solids/sludge where present. Determine each stream H2O mass as V*rho*w_H2O, with V in m3, actual state-specific density rho in kg/m3 and measured/evidenced wet-mass fraction 0<=w_H2O<=1; a directly measured wet mass m instead gives m*w_H2O. Record composition, temperature/state, sampling and uncertainty; do not assume pure water, unit density or a generic water fraction. Reconcile H2O_open+sum(H2O_in)+H2O_formed=H2O_close+sum(H2O_out)+H2O_consumed+residual_H2O, with separately evidenced reaction terms where applicable. Each actual stream appears once; missing streams or composition remain explicit gaps. residual_H2O is a signed diagnostic difference, not an exchange or an inferred evaporation, ingestion, leakage or air release; unresolved residuals prevent a water-closure claim. A total-material balance, if used instead, must include the complete wet-mixture composition, all other material inputs/outputs and stock changes; do not present its total wet mass as H2O. For aqueous custody use measured composition-compatible mass and account separately for additions, removals, stock and state changes rather than forcing wet volumes to conserve. Native sanitary_wastewater and wastewater_treatment exchanges and supplier S remain the measured actual wet-wastewater m3, with treatment restricted to completed wet input; the H2O component ledger never substitutes for that service basis. No assumed recycling yield, negative credit or generic durable-lifetime treatment duty. | lot; original Q; custody states; completion; supplier basis; versions; fate evidence | conserved custody and matched treatment records | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

These exact cohort/asset/stock/event algorithms and conditional route cards are authored candidate choices using the limited general allocation/attribution principles of the cited standard. The source does not prescribe these particular technologies, service inventory or capacity rules.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | service and all rows | Actual type/stage/quality and temporal boundaries must match; distinguish client-building responsibility and identify each missing mode/material/treatment card. | Contract; acceptance; configuration; site and stage ledger |
| quality_identity | all UUID and supplier bindings | Use only directly read verified identities; count support is not architectural-service identity. Unverified cells remain blank; missing supplier unit/configuration, treatment basis or range evidence is a disclosed gap. No generic default factor or service life. | Full response and integrity chain; supplier primary record; measured history |
| quality_fate | waste, chemicals and direct emissions | Direct species emissions require species-specific measurement/model and compartments; do not copy CO2 balance to other gases, infer air from stock loss, or claim treatment from receipt. Important exchange ranges are unresolved pending compatible empirical evidence. Water closure requires the separate composition-complete H2O or total-material mass ledger in cal_waste; wet wastewater volume alone cannot establish it. | Operator completion; chemical identity; measured fate; scenario ledger |

### Synthetic non-unit examples — not defaults

All numbers below are synthetic arithmetic tests, not empirical ranges or actual service inventories. A cohort A has Q=3 accepted identical-qualified multi-family commissions; a different single-family bundle B has Q=2. A 200 MJ office pool has positive drivers A=30, B=20: 120 and 80 MJ close to 200. Supplier S=10 MJ gives 12 and 8 calls, and A receives 40 MJ/reference after one division by 3. An actually delivered 90 passenger-km site rail input for A with supplier S=30 passenger-km gives 3 calls/cohort and 1 call/reference. These two suppliers are illustrative only.

Desktop native manufacture N0=2 item-equivalents: 0.5 finalized previously, 0.5 previously expanded and carried with finite signed vector V=(30,-3), and R=1 native remaining. Original remaining capacity C=200 h; first draws A=60 h, B=40 h give native 0.3 and 0.2, carried (9,-0.9) and (6,-0.6), leaving R=0.5, V=(15,-1.5), C=100 h. An evidenced prospective capacity revision sets remaining C=50 h without rewriting the original 200 h or past draws. Later A draws d=20 h, yielding native 0.2 and carried (6,-0.6), leaving R=0.3, V=(9,-0.9), C=30 h. At actual early retirement, documented final beneficiaries A:B=2:1 receive native residual 0.2:0.1 and carried (6,-0.6):(3,-0.3) once. Native current totals A=0.7, B=0.3 and carried A=(21,-2.1), B=(9,-0.9); 0.5+0.5+0.7+0.3=2 closes original manufacture and carried vectors sum to (30,-3). Supplier S=2 matching desktop item-equivalents gives A=0.35 and B=0.15 manufacture calls; A posts carried (7,-0.7) per reference directly. No physical desktop transfer repeats manufacture; failed/idle use within those draws belongs to A/B, not a zero-output account.

Paper stock opening=12 kg and receipts=3 kg: used=9, irreversible unused loss=1, closing=5 kg, so 12+3=9+1+5. Used/lost portions are 2 kg previously finalized, 3 kg already-expanded carried with vector (6,-0.6), and 5 kg native-eligible; closing stock retains its own status/history. A is responsible for all 10 kg, including the 1 kg loss. Supplier S=2 kg gives only 2.5 calls for eligible manufacture; the vector (6,-0.6) posts directly, and finalized 2 kg is not reposted. The used 9 kg has 7 kg retained in delivered documents and 2 kg waste; with 1 kg unused loss, generated waste=3 kg, not air.

The 3 kg paper waste generated by A has opening storage=0, closing storage=0.5, dispatched=2.5, operator received=2.5, in transit=0, initially completed=2, operator pending=0.5. Thus 3=0.5+2.5, 2.5=2+0.5. Completed treatment S=4 kg gives 0.5 calls/cohort; the remaining 1 kg is explicitly pending scenario, not actual treatment. All unmentioned opening transit/operator stocks, return branches, outward transfers and losses in this synthetic first interval are set to zero; actual studies require evidence of nonoccurrence for zero branches. In the next interval, generation=0, opening_storage=0.5, dispatch=receipt=0.5, closing_storage=0; opening_in_transit=closing_in_transit=0; opening_at_operator=0.5, completed_input=1, closing_pending=0, with return/transfer/loss branches zero. Thus 0.5+0=0.5+0, 0+0.5=0.5+0 and 0.5+0.5=1+0. Cumulative completed input reaches 3 kg; the second interval adds 1/4=0.25 calls/cohort to the prior 0.5, for final total 3/4=0.75, not 0.5+0.75. Original Q=3 gives 0.25 calls/reference. If pulp/reject/water outlets or downstream reject treatment are not evidenced, their fate remains unresolved and full treatment closure is not claimed.

Synthetic aqueous check, with no empirical defaults: for the same interval and original A,Q=3, supplied potable volume is1 m3, rho=1000 kg/m3 and w_H2O=0.999, so H2O_in=999 kg. A separate included wet-material input of220 kg with w_H2O=0.5 brings110 kg H2O. Opening H2O stock=20 kg and closing=30 kg. Actual mixed sewer discharge is1.1 m3 at rho=1000 kg/m3 and w_H2O=0.9, giving1100 kg wet mixture but990 kg H2O. Another independently recorded outflow carries99 kg H2O. Other streams and reaction terms are set to zero only within this synthetic boundary; actual studies require evidence. The component diagnostic is20+999+110-(30+990+99)=10 kg residual_H2O. This is an unresolved balance gap, not10 kg inferred evaporation or a new air exchange; full H2O closure is not claimed. If a later independent record establishes a further10 kg H2O transfer, recording that specific transfer and its destination closes this component ledger; total-material closure additionally needs the nonwater components. Independently verified completed treatment of the actual1.1 m3 wet wastewater uses compatible S=2.2 m3 completed wet input:0.5 calls/cohort, or1/6 calls/reference at original Q=3. Neither990 kg H2O nor a water-equivalent volume replaces the1.1 m3 treatment basis.

Finite internal events E1/E2 belong to original A,Q=3 and agreed six-month retention. Initial scenario has E1=12 and E2=12 MJ. E1 completes using measured 100 W*20 h/1000*3.6=7.2 MJ on followup_electricity/cp_followup_electricity; E2 remains 12 MJ pending. Actual=7.2, scenario=12, combined version=19.2 MJ, not 31.2. E2 then uses actual 200 W*10 h/1000*3.6=7.2 MJ, replacing its forecast: actual final=14.4 MJ, pending=0. Supplier S=4 MJ means 3.6 calls/cohort and 1.2 calls/reference. All event electricity is distinct from the design-office pool; desktop draws already include their use. Other actual travel/cloud/storage outside these measured resource boundaries remains a declared gap until added; no purchased support session is fabricated.

Retirement manufacture settlement does not establish the physical waste destination: actual retired computer count, storage/dispatch and electronics-treatment route remain explicit gaps until evidenced; no air or treatment fate is inferred. Physical drawing sheets are included artifacts, not separately allocated co-products.


### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Reject missing residential type, stages, acceptance, finite contract duties or reference qualifiers; reject substitution of one dwelling or client building area for the commission without explicit conversion. | `un-cpc3-2025`; `ghg-product-2011` |
| validate_ledgers | Block nonfinite/negative physical counts or drivers, nonpositive Q/S, overdraw, stale/rewritten histories, double manufacture or lost irreversible stock loss. Require conserved finite signed vectors, original histories and responsible output cohorts. | `ghg-product-2011` |
| validate_treatment | Reject treatment inferred from receipt, unmatched technologies, default yields/credits, operational acquisition of lifetime waste shares, or actual added to its forecast. Preserve known incomplete/unknown fate as unresolved and preserve manual_review check status. Native input expansion is allowed only for compatible upstream input rows. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate architectural-service foreground methodology |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only like-qualified residential commissions and explicit supplier-compatible stages |
| excluded_use | Automatic whole-building LCA, legal certification, cross-stage equivalence or historical restoration/nonresidential substitution |
| required_metadata | All reference qualifiers; original Q; supplier S; stage map; units; allocation and once-only ledger versions |
| required_quality_disclosure | Unresolved identities, supplier/chemical/range gaps, pending obligations, actual/scenario separation and missing fates |
| update_trigger | Scope/type/stage or responsibility changes; new source/identity; actual support/treatment completion; prospective asset revision or retirement |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pages 419–421. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification-only scope: full parent 8321, leaf 83212 and adjacent exclusions; no legal authority or factors |
| ghg-product-2011 | standard | WRI/WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF pages 29–31,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Limited general service functional-unit and attributable boundary/allocation principles; no universal architecture inventory, empirical ranges, treatment recipes, capacity/life or approval of authored algorithms |
