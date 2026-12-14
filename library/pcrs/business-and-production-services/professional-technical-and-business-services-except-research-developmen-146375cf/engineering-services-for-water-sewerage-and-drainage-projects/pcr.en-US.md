---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-water-sewerage-and-drainage-projects
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Engineering services for water, sewerage and drainage projects

## 1. Scope and Applicability

This category covers project-linked designs, plans, studies and related engineering for all four strata: (a) drinking-water distribution, pumping stations, reservoirs/storage, transmission/distribution mains, dams primarily serving local drinking-water supply and desalination; (b) stormwater management, drainage/detention and dams primarily for flood control; (c) collection, treatment and disposal of nonindustrial wastewater; (d) irrigation systems, water pipelines and dams primarily for irrigation. Scope is independent of provider brand and delivery technology. The illustrative inventory is expandable and does not limit the category to a tracer pilot. `un-cpc-2025` establishes classification only.

Exclude industrial wastewater engineering (83326), primarily hydroelectric works (83324), primarily transport dams/canals (83323), project-independent advice (83310), construction execution, and sale/operation of water or treatment services. A mixed-purpose dam or mixed industrial/municipal wastewater contract requires explicit purpose and subdivision, with unresolved scope disclosed. Engineering acceptance is not regulatory project approval.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-water-sewerage-and-drainage-projects |
| classification_refs | CPC 3.0 83327 |
| covered_products | All four project engineering strata in section 1 |
| excluded_products | Industrial wastewater engineering; client construction and lifetime facility operation; section 1 exclusions |
| representative_product | One bounded accepted engineering assignment; project subtype declared |
| production_route | Define brief; investigate/model/design; conditional survey/test; technical review; deliver and settle finite duties |
| market_state | Professional service deliverable, digital or physical; no universal plant capacity |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Project-specific water, sewerage or drainage engineering with documented deliverables |
| How much | One accepted assignment with declared project scale and scope |
| How well | Contractual completeness, technical review and acceptance criteria; no implied hydraulic performance beyond the engineering duty |
| How long or cycle | Recorded inception-to-acceptance dates plus finite contracted correction/test events and closure criteria |
| reference_flow_link | engineering_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Engineering service assignment for water, sewerage and drainage projects |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Project stratum and primary purpose; location; technical scale; deliverable list; inclusions/exclusions; study dates; acceptance criteria; Q cohort; finite test/correction duties; pilot chemistry and routes when present; supplier inclusions; pending events |

These qualifiers must be declared in package metadata or equivalent notes. Count property support does not establish the service flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| assignment_basis | engineering_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q is finite positive compatible accepted assignments; every inventory row is per reference flow, divided once after responsibility allocation. Zero accepted output blocks a standalone normalized result. |
| energy_basis | office_electricity; field_electricity; followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh = sum(W*h)/1000, MJ = 3.6*kWh; preserve calibrated meter increments and boundary. |
| mixture_basis | pilot_water; sodium_chloride; brine; brine_treatment | Volume or gross-mixture mass with identified component | m3; kg | Use actual density and conditions for mass/volume conversion. NaCl component mass cannot replace gross brine mass or completed treatment input. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original brief and acquired evidence, measured opening stock, asset-stage histories and original generating cohorts |
| starting_condition_role | Declared engineering service production boundary, not a presumed zero-burden starting point |
| product_classification_scope | Project-specific water/sewerage/drainage engineering across four strata; industrial wastewater excluded |
| recursive_input_rule | Purchased bounded same-category work remains a supplier input with nonoverlapping scope and compatible S; never recurse into self |
| upstream_dataset_requirement | Compatible unit, reference quantity S, geography, time, technology, delivery and inclusion matrix; unresolved identity/performance stays explicit |
| disclosure | Disclose client-model scenarios separately from actual engineering resources, omissions, pending duties, stock states and supplier overlaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_resources | foreground_service | Include actual attributable engineering office, computational, field, laboratory/pilot, review and delivery resources, plus consistent disclosed shared assets/overheads. The measured conditional cards below are authored candidate foreground protocols; they are not universal engineering recipes. `ghg-product-2011` supports general unit/boundary and disclosure principles only. | ghg-product-2011 |
| boundary_client | foreground_service | Client infrastructure quantities, design water throughput, predicted lifetime pumping, treatment chemistry and operating emissions are study outputs, not automatically exchanges of this engineering service. A separate client construction/operation study must choose its own justified goal, scope and method; avoided-impact claims need a separately supported counterfactual. UN classification provides no LCA or counterfactual authority. |  |
| boundary_routes | foreground_service | Add a separate atomic card/protocol for each actual chemical, fuel, refrigerant, paper/coupon waste, elementary species and specific treatment route not represented. Absence requires evidence, unknown is not zero; chemical identity, technology and actual fate cannot be selected from unit compatibility. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| office | Brief, modelling and design | required | All assignments | Service production | per reference flow |
| field | Investigation, fieldwork and pilot | conditional | Actual contracted survey, test, pilot or commissioning duty | Measured supporting work | per reference flow |
| delivery | Review, delivery and finite follow-up | required | All assignments; follow-up input only if actually performed | Reference delivery and event settlement | per reference flow |

### Process: Brief, modelling and design (`office`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Mandatory quantity determination: Meter design/model runs, office lighting and actual internal follow-up separately; remove supplier-inclusive cloud energy overlap. Apply electricity and normalize once.

Meter design/model runs, office lighting and actual internal follow-up separately; remove supplier-inclusive cloud energy overlap. Apply electricity and normalize once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_office_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable workstation manufacture (`workstation`)

Mandatory quantity determination: Apply asset_ledger only to the eligible unexpanded manufacture stage of the exact desktop configuration; carried movements make zero supplier calls.

Apply asset_ledger only to the eligible unexpanded manufacture stage of the exact desktop configuration; carried movements make zero supplier calls.

- Selected flow: Desktop engineering workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_workstation`
- Sources: `ghg-product-2011`

###### Drawing paper consumption (`paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Mandatory quantity determination: Weigh actual paper consumed and irreversible loss using stock_ledger; chemical-pulp-based does not establish a universal composition fraction.

Weigh actual paper consumed and irreversible loss using stock_ledger; chemical-pulp-based does not establish a universal composition fraction.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Purchased specialist assignment (`specialist`)

Record one actually purchased bounded review unit with supplier S and scope; no recursive expansion back into the same assignment. Internal follow-up uses actual office/field resource rows, never fictitious purchased sessions.

- Selected flow: Project-specific water engineering design review service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Record one actually purchased bounded review unit with supplier S and scope; no recursive expansion back into the same assignment. Internal follow-up uses actual office/field resource rows, never fictitious purchased sessions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_specialist`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_specialist)
  - Upper: max(H_specialist)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for specialist
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Investigation, fieldwork and pilot (`field`)

#### Inputs

##### Product flows

###### Field and pilot electricity (`field_electricity`)

Mandatory quantity determination: Include actual survey, hydraulic rig, pump test or commissioning electricity only for the contracted engineering duty; not the client plant lifetime forecast. Apply electricity.

Include actual survey, hydraulic rig, pump test or commissioning electricity only for the contracted engineering duty; not the client plant lifetime forecast. Apply electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_electricity)
  - Upper: max(H_field_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for field_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable pressure logger manufacture (`logger`)

Mandatory quantity determination: Apply asset_ledger to the original logger assembly stage. Distinguish rental-inclusive supply from owned manufacture and actual operating energy.

Apply asset_ledger to the original logger assembly stage. Distinguish rental-inclusive supply from owned manufacture and actual operating energy.

- Selected flow: Electronic water-pressure data logger
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_logger`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_logger)
  - Upper: max(H_logger)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for logger
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Actual field journey (`rail`)

Actual contracted survey/test/review journeys only; use measured travelled passenger-distance and compatible supplier S, with no duplicate traction-energy supply.

- Selected flow: Passenger transport service by electric intercity railway
- Flow property / unit: Passenger-distance / passenger-km
- Amount rule: Actual contracted survey/test/review journeys only; use measured travelled passenger-distance and compatible supplier S, with no duplicate traction-energy supply.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rail)
  - Upper: max(H_rail)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for rail
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied test water (`pilot_water`)

Only when this supplied grade actually enters a contracted hydraulic/tracer/pilot test; calibrated water-meter volume, or measured mass and matched density, not the client water throughput.

- Selected flow: Municipal potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Only when this supplied grade actually enters a contracted hydraulic/tracer/pilot test; calibrated water-meter volume, or measured mass and matched density, not the client water throughput.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pilot_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pilot_water)
  - Upper: max(H_pilot_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for pilot_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional tracer salt (`sodium_chloride`)

Only for an evidenced sodium-chloride tracer protocol; weigh gross product, assay and stock portions; no generic chemical recipe or nutrient substitution.

- Selected flow: Sodium chloride, technical grade, solid
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only for an evidenced sodium-chloride tracer protocol; weigh gross product, assay and stock portions; no generic chemical recipe or nutrient substitution.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sodium_chloride`
- Sources: `ghg-product-2011`

###### Conditional pipe coupon (`pe_coupon`)

Mandatory quantity determination: Only actual destructively tested coupon mass; use stock_ledger and supplier inclusion check, never modeled kilometres of client mains. Actual coupon waste route requires its own atomic route card.

Only actual destructively tested coupon mass; use stock_ledger and supplier inclusion check, never modeled kilometres of client mains. Actual coupon waste route requires its own atomic route card.

- Selected flow: PE100 polyethylene water-pipe test coupon
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pe_coupon`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pe_coupon)
  - Upper: max(H_pe_coupon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pe_coupon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional completed brine treatment (`brine_treatment`)

Mandatory quantity determination: Only operator-evidenced compatible brine: entry accepted aqueous NaCl brine; thermal evaporation, crystallization and condensate/salt separation; exit measured separated condensate and salt. Completed-input S is mandatory. Transport, final condensate discharge/reuse and salt disposal are included only with explicit supplier evidence; otherwise add exact route cards and disclose gaps. No assumed yields, credits or universal route. Apply treatment_register.

Only operator-evidenced compatible brine: entry accepted aqueous NaCl brine; thermal evaporation, crystallization and condensate/salt separation; exit measured separated condensate and salt. Completed-input S is mandatory. Transport, final condensate discharge/reuse and salt disposal are included only with explicit supplier evidence; otherwise add exact route cards and disclose gaps. No assumed yields, credits or universal route. Apply treatment_register.

- Selected flow: Thermal evaporation and crystallization treatment service for aqueous sodium-chloride tracer brine
- Flow property / unit: Completed-input mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_brine_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_brine_treatment)
  - Upper: max(H_brine_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for brine_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Generated tracer brine (`brine`)

Measured gross mixture generated, retaining original generating Q through storage and later treatment; this waste output calls no supplier. Actual treatment is separate brine_treatment input.

- Selected flow: Aqueous sodium-chloride tracer brine waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured gross mixture generated, retaining original generating Q through storage and later treatment; this waste output calls no supplier. Actual treatment is separate brine_treatment input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_brine`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_brine)
  - Upper: max(H_brine)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for brine
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Review, delivery and finite follow-up (`delivery`)

#### Inputs

##### Product flows

###### Actual internal follow-up energy (`followup_electricity`)

Mandatory quantity determination: Actual delivery review or finite contractual correction energy linked to original assignment Q and event ID; pending estimates remain separate. Apply electricity and event_register.

Actual delivery review or finite contractual correction energy linked to original assignment Q and event ID; pending estimates remain separate. Apply electricity and event_register.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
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

###### Completed engineering assignment (`engineering_output`)

1 Item(s) per reference flow, a completed accepted assignment with defined deliverables and finite duties. Q counts compatible accepted assignments, not water m3, engineering hours or client asset life.

- Selected flow: Engineering service assignment for water, sewerage and drainage projects
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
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

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_shared | foreground_service | Subdivide first. Allocate positive shared pools before upstream expansion using finite nonnegative causal drivers for all beneficiaries, including failures, rework and idle. A positive pool needs a finite positive driver sum. Known-zero pools bypass division; unknown is a gap. Carry failed/idle responsibility to actual responsible accepted cohorts, never terminate at a zero-output intermediate account. If no recipient is evidenced, block completion. GHG chapter 9 supports the general subdivision/physical-relationship hierarchy, not the following candidate ledger algorithm. | ghg-product-2011 |
| allocation_asset | foreground_service | Per original manufacture stage, keep mutually exclusive finalized history, eligible unexpanded native remainder R, or already-expanded signed environmental vector V. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V before every branch. Valid d=0 preserves R,V,C/history without division, even C=0 with remaining burden. Positive d requires C>0. Native D=R*d/C and R_next=R-D; carried D_V=V*d/C and V_next=V-D_V; both C_next=C-d. Known-zero R or V bypasses division after validation, while positive use decrements capacity. Only native D can call the compatible manufacture supplier; carried D_V posts directly once; already-posted physical movement makes zero new calls. Prospective capacity revisions preserve remaining R/V and all history. Retirement assigns every residual to evidenced responsible cohorts or leaves a blocking gap; no arbitrary lifetime and no erased burden. |  |
| allocation_stock | foreground_service | Reconcile physical opening + receipts = use + irreversible loss + closing for each material lot; distinguish prior physical consumption from merely finalized manufacture. Identify which physical portions are finalized, unexpanded native or carried. Post only new eligible manufacture native quantity once; directly post associated carried vector once; include irreversible unused losses and actual specific treatment separately. No automatic recycled-content credit or client avoided-impact credit. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | office | Office electricity | collected_record | meter IDs; start/end kWh; run/job IDs; office occupancy; follow-up event ID; cloud inclusions | Calibrated submeter readings or validated W-time logs, reconciled to bills and all beneficiary jobs. | MJ | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_workstation | office | Reusable workstation manufacture | collected_record | serial; CPU; memory; storage; included monitor/components; N0; R; C; d; stage history; signed V; beneficiaries; retirement | Configuration and original purchase/manufacture records plus runtime/remaining-capacity ledger; never infer device mass. | Item(s) | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_paper | office | Drawing paper consumption | collected_record | grade; lot; physical opening; receipts; prior physical consumption; manufacture posted/native/carried portions; use; loss; closing; destination | Calibrated weighing, paper issue and print-job records, stocktake and separately evidenced waste fate. | kg | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_specialist | office | Purchased specialist assignment | collected_record | contract; deliverable; review coverage; completed units; S; inclusion matrix; job ID | Match supplier deliverable and acceptance to contract and compatible supplier reference. | Item(s) | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_field_electricity | field | Field and pilot electricity | collected_record | rig; meter; start/end kWh; W; hours; test ID; failed tests; idle; contracted duty | Calibrated electricity meter or validated load-time integration tied to witnessed test and site logs. | MJ | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_logger | field | Reusable pressure logger manufacture | collected_record | logger serial; sensor range; accuracy; enclosure; included battery; N0; R; C; d; use/failure/idle histories; V; supplier S | Asset registry, calibration certificate, timestamped deployments and retirement evidence; no default useful life. | Item(s) | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_rail | field | Actual field journey | collected_record | ticket; origin; destination; actual passenger count; distance; cancellations; supplier boundary | Reconcile validated tickets, actual travel confirmation and route distance; cancelled tickets do not prove travel. | passenger-km | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_pilot_water | field | Supplied test water | collected_record | water grade; water-meter ID; start/end m3; mass; density; temperature; test ID; recirculation; brine destination | Calibrated water meters; weigh only with density at recorded conditions; reconcile closed test mass balance. | m3 | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_sodium_chloride | field | Conditional tracer salt | collected_record | lot; assay; gross mass; tare; stock ledger; test ID; dissolved salt; residual salt; brine sample | Calibrated balance and reagent issue/recovery records; reconcile sodium chloride component separately from gross brine. | kg | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_pe_coupon | field | Conditional pipe coupon | collected_record | pipe grade; lot; coupon dimensions; tare/net mass; prior posted manufacture; destructive use; cut-off loss; remaining; actual waste route | Calibrated coupon weighing and witnessed mechanical-test record; dimensions alone do not establish mass. | kg | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_brine_treatment | field | Conditional completed brine treatment | collected_record | generating cohort; original Q; waste batch; chemistry; generated; stored; dispatched; received; completed; operator; technology; S; condensate/salt masses and actual fates; version; replaced scenario | Signed operator completion and process/mass-balance evidence, separate custody receipts, scenario versions and downstream fate proof. | kg | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_brine | field | Generated tracer brine | collected_record | test ID; original Q; water mass; sodium chloride mass; concentration; gross brine; retained samples; leak/fate evidence; storage/dispatch/receipt/completion IDs | Calibrated gross weighing and chemistry sampling; water and NaCl component balances do not establish unknown physical fates. | kg | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_followup_electricity | delivery | Actual internal follow-up energy | collected_record | event ID; original cohort/Q; duty; due date; actual time; meter; kWh; prior scenario; settlement version | Actual review timesheets and submeter or validated power-time log; replace matched forecast once. | MJ | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |
| cp_engineering_output | delivery | Completed engineering assignment | collected_record | contract; deliverable ID; project stratum; scope; acceptance date; compatible accepted count Q; finite duties; revisions; failed/cancelled responsibility | Reconcile signed acceptance with deliverable register and original contractual scope; prevent double counting revisions. | Item(s) | Each reading/lot/event | Complete assignment cohort and relevant prior stock/asset/event history | Named performing office, field site or actual operator | per reference flow | Timestamped original record; calibration or contract; unit and scope reconciliation; unresolved fields disclosed |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| electricity | office_electricity; field_electricity; followup_electricity | kWh=sum(W*h)/1000 or calibrated meter increment; MJ=3.6*kWh. Allocate attributable MJ before normalize_once. | W; h; kWh; meter boundary | Native electricity MJ | ghg-product-2011 |
| normalize_once | all inventory rows | q_reference=allocated actual native quantity / original finite positive Q. Environmental vectors use the same original Q but remain separate from native exchanges. Reference output=1 Item(s). | allocated quantity; Q | per reference flow quantities | ghg-product-2011 |
| supplier_expand | office_electricity; workstation; paper; specialist; field_electricity; logger; rail; pilot_water; sodium_chloride; pe_coupon; brine_treatment; followup_electricity | Only eligible unexpanded upstream product/service INPUTS call suppliers: n=q_native/S with finite positive compatible supplier reference S in the same unit and scope. V is a signed environmental vector, never S. Allocate native quantities first, expand once, then normalize once. Waste generation, direct elementary emissions and reference output make zero supplier calls; actual treatment is a separate specific service input. | q_native; S; supplier inclusion matrix | Supplier calls or explicit gap | ghg-product-2011 |
| asset_ledger | workstation; logger | Apply allocation_asset before every draw; preserve original N0/finalized/R or V, C, d, all beneficiary histories, capacity revision versions and retirement responsibility. No use and zero burden are distinct branches. | N0; R; V; C; d; history | Exclusive native D or direct carried D_V and remaining state | ghg-product-2011 |
| stock_ledger | paper; sodium_chloride; pe_coupon | Apply allocation_stock using measured physical portions and original manufacture histories; do not expand finalized/carried movements. | opening; receipts; use; loss; closing; stage histories | Eligible native manufacture and separately posted carried vector | ghg-product-2011 |
| treatment_register | brine; brine_treatment | Generated waste retains original generating cohort and Q. Reconcile generated/stored/dispatched/received/completed quantities and chemistry. Receipt is not completion. Current treatment uses actual completed-input scope; historical stored waste may be treated with historical Q. Pending/scenario records are separate; actual versions replace matched scenario portions or post one versioned delta, never both. Operational treatment does not acquire an asset lifetime share or generic durable obligation. | original Q; batch; chemistry; custody; completion; S; versions | Once-only actual treatment and explicit pending scope | ghg-product-2011 |
| event_register | followup_electricity | A nonexchange event register binds finite actual contractual review/test/correction duty to original cohort/Q and actual performing resource rows/protocols. Record pending scope and actual/scenario versions; settle by replacement or one delta. No manufactured purchased support sessions. | event; original Q; duty; performing rows; versions | Bound actual resources and unresolved pending duties | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | All records | Match project stratum, place, period, purpose and supplier inclusions; quantify actual relevant resources and disclose uncertainty. No default infrastructure lifetime or resource intensity. | Contract; source records; boundary matrix |
| quality_fate | Chemicals and waste | Conserve gross mixture and separate NaCl component. A balancing residual is not air: species-specific measured/modelled emissions need compartment/fate evidence; unknowns remain gaps. | Weighing; assay; sampling; completion and fate records |
| quality_history | Assets, stock, events | Preserve immutable original cohorts, finalized history and dimensional ledgers; disclose unresolved UUIDs and pending scope. No self-approval or source scope inflation. | Versioned ledgers and original receipts |

### Synthetic worked checks (not defaults)

The following arithmetic is synthetic. Let Q_A=2 compatible accepted assignments and Q_B=1. A 30 MJ office pool with drivers A=4 h and B=2 h gives A=20 MJ and B=10 MJ, hence 10 MJ/reference for each cohort. The compatible electricity supplier has S=5 MJ: 4 and 2 calls before normalization, 2 calls/reference for each. A direct species emission would never use this supplier formula. A known-zero pool bypasses division; an unknown pool/driver blocks.

Native logger stage: original N0=2 Item(s), finalized history=0.8, eligible R=1.2, C=120 logger-hours. A uses 30 successful +10 failed hours; B bears 20 idle hours. Total d=60, D=0.6: A=0.4, B=0.2; R_next=0.6 and C_next=60. Compatible manufacture S=2 Item(s) gives 0.2 and 0.1 calls, then 0.1/reference each. 0.8+0.4+0.2+0.6=2. A prospective C revision 60 to 90 leaves R=0.6 and finalized 1.4 unchanged; if retired instead, assign residual 0.4 to A and 0.2 to B, closing N0=2. If responsibility is unknown, leave a gap. Alternative carried representation of the same unposted stage (never additive): V=(12,-3) abstract environmental-component units (E1,E2), C=120, same d=60 gives D_V=(6,-1.5), A=(4,-1), B=(2,-0.5), V_next=(6,-1.5); no manufacture calls. These abstract components are bookkeeping demonstrations, not CO2 or emission factors. Revisions preserve V_next; retirement conserves every signed component. Valid d=0 with C=0 preserves remaining burden; no 0/0. Invalid negative/nonfinite histories or d>C block before any zero-burden shortcut.

Paper lot: original 20 kg has 8 kg manufacture finalized, of which only 5 kg was physically consumed before opening. Opening physical stock=15 kg (3 finalized +12 native unexpanded). Current A uses 6 kg (3 finalized +3 native), loses 1 native kg irreversibly, and closes 8 native kg: 15=6+1+8. Only 4 kg new manufacture may call S=5 kg supplier, 0.8 calls total or 0.4/reference; the 3 kg finalized movement makes zero new calls. Manufacture history becomes 12 finalized +8 remaining=20; actual loss treatment is separate and cannot be declared complete without its specific route.

Closed synthetic NaCl tracer test for original cohort A: 100 kg supplied water at measured synthetic density 1000 kg/m3 is 0.1 m3, plus 1 kg NaCl yields 101 kg brine at 1/101 NaCl mass fraction; per Q_A=2: 0.05 m3 water, 0.5 kg NaCl and 50.5 kg gross brine. Measured closed vessels show no losses, so no inferred air emission. At partial settlement 80 kg is dispatched and received, 60 kg is completed, 21 kg remains onsite (101-80=21), and 20 kg remains at operator (80-60=20): 101=60+21+20. Completed treatment S=10 kg gives 6 actual calls or 3/reference; pending 41 kg is separate, not 10.1 actual calls. Final witnessed completion of all 101 kg yields measured 100 kg condensate and 1 kg salt; supplier evidence in this example includes their final condensate reuse and salt disposal, with zero unaccounted fate. Final 10.1 calls or 5.05/reference replace the prior 6 calls, or add only delta 4.1 calls once. The 41 kg pending scenario is removed for those matched batches. If final fates were unproved, the route would remain incomplete, not silently closed. Later treatment of an old stored batch retains its original A/Q_A, never the current operator cohort.

Finite internal correction event E for A has forecast 4 kWh, with actual partial work 1 kWh and 3 kWh still pending. Actual followup_electricity=3.6 MJ, supplier S=5 MJ gives 0.72 calls, then 1.8 MJ and 0.36 calls/reference. Final actual E=3 kWh replaces the earlier 1 kWh actual total (or adds delta 2 kWh once), closes the forecast duty and removes its pending 3 kWh scenario; final 10.8 MJ and 2.16 calls, hence 5.4 MJ and 1.08 calls/reference. Internal time and workstation draws remain attached to actual performing protocols; no purchased specialist session is invented. An unresolved or overdue contractual test duty stays explicit and prevents a claim of full closure.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | foreground_service | Require one fixed output, finite positive original Q, full qualifiers and aligned denominators; unresolved service UUID is explicit, not replaced by the count property. |  |
| validate_conservation | foreground_service | Check every native/carried/physical history, zero-use branch, all responsibility recipients, remaining capacity, stage exclusivity, supplier S and once-only normalization. Block unknown, negative/nonfinite physical operands or unmatched positive pools. |  |
| validate_route | foreground_service | Check actual chemistry, water meters, mixture/component balances, generated versus custody versus completed status, operator technology, original Q, actual/scenario versions and all downstream fates. Unknown emissions/fates and unfinished events remain incomplete; no default zero or universal disposal. |  |
| validate_translation | foreground_service | Both languages preserve row/rule/source/process identities, units, quantities, qualifiers and operational conditions. Additional actual inventory requires atomic specific rows and process-owned protocols. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Engineering service production dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible project-specific engineering service inventories with declared scope |
| excluded_use | Automatic client construction/lifetime operation, regulatory approval, universal water-treatment factors or avoided impacts |
| required_metadata | All reference qualifiers, original Q, source/supplier scope, event and stock histories, actual versus scenario versions |
| required_quality_disclosure | UUID gaps, measurement uncertainty, excluded/pending processes, treatment fate gaps and comparison limits |
| update_trigger | Scope or accepted deliverable change; actual completion; stock/capacity revision; supplier or route evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pages 422–425, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full four-stratum category and adjacent purpose/exclusion boundaries only; no inventory factor, technical recipe or LCA allocation authority |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed pages 28,31,36,42,62–63 (PDF 30,33,38,44,64–65), https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional unit/reference, boundary/exclusion disclosure, subdivision and allocation relationships. This GHG standard does not validate all-impact LCA, specific routes, candidate capacity/stock/event algorithms or synthetic numbers |
