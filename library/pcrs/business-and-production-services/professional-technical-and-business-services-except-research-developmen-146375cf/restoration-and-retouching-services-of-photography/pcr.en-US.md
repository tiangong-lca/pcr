---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.restoration-and-retouching-services-of-photography
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Restoration and retouching services of photography

## 1. Scope and Applicability

This category covers old photograph restoration, retouching and other special photographic effects across brands and providers (un-cpc-2025). It includes physical originals and digitally supplied images, faithful restoration and explicitly commissioned creative alterations, onsite or subcontracted routes, digital delivery and actual reproduced prints. New photography is not required. A digital exemplar does not limit the category to software, machine model, substrate or supplier. Declare the actual route and prevent duplicate capture/processing contributions already included in another commissioned product. Pure image capture, standalone routine photographic processing without restoration/retouching, microfilming and photocopying are distinct categories.

The UN source establishes identity only. GHG Product Standard 2011 provides a general service functional-unit, boundary and allocation framework, not chemistry, technical recipes, empirical intensities or a full-impact certification. Detailed ledgers, guarded draws, stock/custody and finite-event rules below are explicitly candidate authored methodological policy requiring scientific review and foreground evidence. They prescribe accounting, not permission to treat a customer original. No default life, recipe, yield or range is established.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.restoration-and-retouching-services-of-photography |
| classification_refs | CPC 3.0 83815 |
| covered_products | Old photograph restoration; retouching; special photographic effects; physical and digital workflows |
| excluded_products | Standalone portrait/advertising/event/specialty image capture; microfilming; routine processing and media conversion without restoration; photocopying |
| representative_product | One complete accepted photograph-restoration commission of declared contents and quality |
| production_route | Intake and ownership custody; condition/intent assessment; documented physical treatment and/or digitisation and editing; proof acceptance; reproduction if contracted; delivery/return; finite corrections and actual waste handling |
| market_state | Accepted commissioned service with original ownership unchanged unless contract explicitly establishes a transfer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore, retouch or apply declared photographic effects under the agreed fidelity/creative brief |
| How much | One complete accepted commission; declare image count, dimensions, input damage, treatment extent and delivered copies/files |
| How well | Document client-authorised interventions, fidelity versus creative alteration, proof acceptance, colour/resolution/format and allowed revisions; do not claim scientific reconstruction of missing details |
| How long or cycle | From agreed intake to accepted delivery and finite contract correction/retention deadline; no perpetual archival or support duty inferred |
| reference_flow_link | delivered_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Restoration and retouching services of photography |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | original cohort ID and Q; client original identity and ownership; input physical/digital state and damage; image count and dimensions; restoration versus creative effects and authorised interventions; fidelity and acceptance criteria; actual physical/digital/printing route; delivery format resolution and copy count; geography and time; finite correction and retention deadline; actual resource and supplier inclusions; original return and custody evidence |

Count support does not establish service flow identity. The service UUID remains unresolved. The reference output is fixed at one; all resource amounts remain cohort-native until expand_once divides the complete cohort vector by original Q once.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Keep one accepted complete commission as reference; count files or proofs only as qualifiers. Q_original is finite positive. |
| energy_basis | work_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Use power_conversion with energy unit group 93a60a57-a3c8-11da-a746-0800200c9a66; 1 kWh=3.6 MJ. This identity is not a regional supply factor. |
| mass_basis | conditional physical route | Mass | kg | Keep gross mixture, ethanol component, coated paper substrate and gross printed waste distinct; use measured concentration/dry mass conversions only. Supplier S must use same completed-input or manufacturing reference and inclusions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned original or file received with recorded condition and permitted interventions |
| starting_condition_role | Custody starting point, not new production of the customer original |
| product_classification_scope | Full old-photo restoration, retouching and special-effect service category; classification is identity only |
| recursive_input_rule | Keep an actual same-category subcontract input with compatible reference and declared endpoint; no infinite recursion or automatic supplier selection |
| upstream_dataset_requirement | Compatible original product/service reference, finite positive S, property and unit, geography and time, actual stage inclusions; no expansion from flow name alone |
| disclosure | Actual customer ownership, route, retained originals and files, outside study boundary, all resource gaps, pending duties, historical postings and treatment endpoints |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_complete | Include attributable intake, scanning/editing, conditional physical materials, proof/rework, actual delivery/returns, shared electricity, actual equipment use and finite contractual corrections. Document client original custody separately from new materials; no disposal or manufacturing burden for an original merely returned. Disclose justified exclusions and unresolved contribution; no assumed avoided new photograph or credited heritage value. | ghg-product-2011 |
| boundary_routes | Exemplars are conditional, not a complete bill of materials. Actual other pigments, repair adhesive, support tissue, swabs, water grades, packaging, printer/scanner/lighting/hosting/network, fuels/refrigerants and waste routes need specific atomic extensions. Wet photographic development/fixing/bleaching requires exact bath identity and spent bath/silver-bearing residue pathways; no recipe or generic wastewater surrogate. Physical intervention must follow separately authorised material compatibility evidence. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| image-work | Intake image work proof and delivery | required | All commissions | Foreground service and finite internal events | 1 Item(s) |
| physical-work | Physical treatment and reproduction | conditional | Only actually performed compatible physical or print route | Foreground resource and waste generation | Original cohort Q |
| settlement | Actual completed waste treatment | conditional | Actual applicable waste generation or retained historical waste | Specific actual treatment service | Original generating cohort Q |

### Process: Intake image work proof and delivery (`image-work`)

#### Inputs

##### Product flows

###### Alternating current (`work_electricity`)

Meter all attributable intake, scanning, editing, proofing, internal correction and retained-delivery task intervals; convert kWh to MJ. Shared facility loads require evidenced subdivision or allocation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter all attributable intake, scanning, editing, proofing, internal correction and retained-delivery task intervals; convert kWh to MJ. Shared facility loads require evidenced subdivision or allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_work_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_work_electricity)
  - Upper: max(H_work_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for work_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer with monitor (`workstation`)

Use asset_draw for the original whole-device manufacturing stage. Actual components and monitor inclusion must match supplier S; electricity is separate. No default replacement life.

- Selected flow: Desktop computer with monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
Mandatory original manufacturing-allocation operation (neither item-to-mass nor reference-denominator conversion; `workstation` must jointly apply the same-ID row, `cp_workstation` and calculation rule `asset_draw`, with every original condition remaining binding): Use asset_draw for the original whole-device manufacturing stage. Actual components and monitor inclusion must match supplier S; electricity is separate. No default replacement life.

- Amount rule: Manufacturing quantity reported per reference flow is the eligible cohort-native D and applicable actual native retirement residual divided by Q_original as a derived equivalent display. Supplier expansion uses the undivided cohort numerator; its vector enters the one final cohort/Q_original operation, never expansion from the divided display or a second division. In the carried state native manufacturing quantity is zero; D_V and applicable retirement vector post directly once under the original obligations.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_workstation)
  - Upper: max(H_workstation)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Flatbed photographic scanner (`scanner`)

Conditional on actual digitisation of originals; guarded asset_draw, including failed scans and setup capacity. Existing digital input does not imply a scanner.

- Selected flow: Flatbed photographic scanner
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
Mandatory original manufacturing-allocation operation (neither item-to-mass nor reference-denominator conversion; `scanner` must jointly apply the same-ID row, `cp_scanner` and calculation rule `asset_draw`, with every original condition remaining binding): Conditional on actual digitisation of originals; guarded asset_draw, including failed scans and setup capacity. Existing digital input does not imply a scanner.

- Amount rule: Manufacturing quantity reported per reference flow is the eligible cohort-native D and applicable actual native retirement residual divided by Q_original as a derived equivalent display. Supplier expansion uses the undivided cohort numerator; its vector enters the one final cohort/Q_original operation, never expansion from the divided display or a second division. In the carried state native manufacturing quantity is zero; D_V and applicable retirement vector post directly once under the original obligations.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_scanner`
- Sources: `ghg-product-2011`

###### Remote GPU image-processing service (`external_compute`)

Conditional external processing; actual task duration with hardware, hosting, network and electricity inclusions and exclusions matched to supplier S. Internal computer work is not a purchased session.

- Selected flow: Remote GPU image-processing service
- Flow property / unit: Service duration / h
- Amount rule: Conditional external processing; actual task duration with hardware, hosting, network and electricity inclusions and exclusions matched to supplier S. Internal computer work is not a purchased session.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_external_compute`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_external_compute)
  - Upper: max(H_external_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for external_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Restoration and retouching services of photography (`restoration_service`)

Conditional same-category subcontract with named task, actual accepted reference count and explicit upstream endpoint; no recursive replacement by this unqualified average.

- Selected flow: Restoration and retouching services of photography
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Conditional same-category subcontract with named task, actual accepted reference count and explicit upstream endpoint; no recursive replacement by this unqualified average.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_subcontract`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_restoration_service)
  - Upper: max(H_restoration_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for restoration_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Restoration and retouching services of photography (`delivered_service`)

1 Item(s) of accepted complete commission; Q is the finite positive accepted commission count in the original cohort. Qualifiers define contents; individual files, proofs and rework are not additional reference outputs.

- Selected flow: Restoration and retouching services of photography
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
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

### Process: Physical treatment and reproduction (`physical-work`)

#### Inputs

##### Product flows

###### Deionized water (`deionized_water`)

Only an actual documented compatible treatment or cleaning route; weigh withdrawals and closing stock, useful use, process spoilage and irreversible unused loss. This card is not a conservation recipe.

- Selected flow: Deionized water
- Flow property / unit: Mass / kg
- Amount rule: Only an actual documented compatible treatment or cleaning route; weigh withdrawals and closing stock, useful use, process spoilage and irreversible unused loss. This card is not a conservation recipe. Execute the mandatory carried-stock accounting branch in this row’s named collection protocol: classify actual useful/spoiled/irreversibly lost original physical portions by native/carried/finalized state; post only the pre-existing attributable carried D_V and retain closing/transfer quantity-vector balances. Unknown portion mapping prevents a complete result; no manufacture call on V.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deionized_water)
  - Upper: max(H_deionized_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for deionized_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ethanol (`ethanol`)

Conditional actual ethanol supply, with CAS 64-17-5, concentration, solvent grade and component-versus-gross basis recorded; incompatible mixture identities need separate cards. No universal solvent recommendation.

- Selected flow: Ethanol
- Flow property / unit: Mass / kg
- Amount rule: Conditional actual ethanol supply, with CAS 64-17-5, concentration, solvent grade and component-versus-gross basis recorded; incompatible mixture identities need separate cards. No universal solvent recommendation. Execute the mandatory carried-stock accounting branch in this row’s named collection protocol: classify actual useful/spoiled/irreversibly lost original physical portions by native/carried/finalized state; post only the pre-existing attributable carried D_V and retain closing/transfer quantity-vector balances. Unknown portion mapping prevents a complete result; no manufacture call on V.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ethanol`
- Sources: `ghg-product-2011`

###### Coated cellulose inkjet photographic paper (`paper`)

Conditional documented onsite inkjet reproduction. Measure actual grade including coating, dry mass, useful substrate, substrate incorporated in printed spoilage and unprinted irreversible loss separately.

- Selected flow: Coated cellulose inkjet photographic paper
- Flow property / unit: Mass / kg
- Amount rule: Conditional documented onsite inkjet reproduction. Measure actual grade including coating, dry mass, useful substrate, substrate incorporated in printed spoilage and unprinted irreversible loss separately. Execute the mandatory carried-stock accounting branch in this row’s named collection protocol: classify actual useful/spoiled/irreversibly lost original physical portions by native/carried/finalized state; post only the pre-existing attributable carried D_V and retain closing/transfer quantity-vector balances. Unknown portion mapping prevents a complete result; no manufacture call on V.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Carbon-black aqueous pigment ink (`black_ink`)

Conditional documented monochrome pigment route, actual formulation identity and gross ink mass; no inferred pigment fraction. Whole cartridge housing/charge and returns require separate manufacturing ledgers or an explicit gap.

- Selected flow: Carbon-black aqueous pigment ink
- Flow property / unit: Mass / kg
- Amount rule: Conditional documented monochrome pigment route, actual formulation identity and gross ink mass; no inferred pigment fraction. Whole cartridge housing/charge and returns require separate manufacturing ledgers or an explicit gap. Execute the mandatory carried-stock accounting branch in this row’s named collection protocol: classify actual useful/spoiled/irreversibly lost original physical portions by native/carried/finalized state; post only the pre-existing attributable carried D_V and retain closing/transfer quantity-vector balances. Unknown portion mapping prevents a complete result; no manufacture call on V.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ink`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Carbon-black ink-bearing coated photographic paper waste (`printed_waste`)

Actual newly discarded gross printed paper including retained ink and coating; never substitute substrate-only kg. Unprinted loss is a distinct waste identity and remains a required route gap until separately characterised.

- Selected flow: Carbon-black ink-bearing coated photographic paper waste
- Flow property / unit: Mass / kg
- Amount rule: Actual newly discarded gross printed paper including retained ink and coating; never substitute substrate-only kg. Unprinted loss is a distinct waste identity and remains a required route gap until separately characterised.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_print_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_waste)
  - Upper: max(H_printed_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ethanol-containing liquid solvent waste (`solvent_waste`)

Gross liquid waste of the documented ethanol route, water fraction and contaminants measured; generation differs from custody, dispatch and completed treatment.

- Selected flow: Ethanol-containing liquid solvent waste
- Flow property / unit: Mass / kg
- Amount rule: Gross liquid waste of the documented ethanol route, water fraction and contaminants measured; generation differs from custody, dispatch and completed treatment.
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

###### Ethanol, to air (`ethanol_air`)

Only species-specific measured or validated-model evaporation of ethanol. Gross solvent disappearance is not air; record recovered solvent, retained liquid, contaminated solids and unknown fate on a compatible ethanol-component basis.

- Selected flow: Ethanol, to air
- Flow property / unit: Mass / kg
- Amount rule: Only species-specific measured or validated-model evaporation of ethanol. Gross solvent disappearance is not air; record recovered solvent, retained liquid, contaminated solids and unknown fate on a compatible ethanol-component basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_fate`
- Sources: `ghg-product-2011`

### Process: Actual completed waste treatment (`settlement`)

#### Inputs

##### Product flows

###### Batch distillation of ethanol-containing liquid solvent waste (`solvent_distillation`)

Only actual qualified operator batch distillation from received feed through distillation and separate recovered ethanol and still-bottom residues at operator gate. q_native is completed-input gross kg, not receipt kg. Actual energy, yield, residue route and air releases need operator evidence; downstream residues remain gaps unless explicitly covered. No recovery credit by default.

- Selected flow: Batch distillation of ethanol-containing liquid solvent waste
- Flow property / unit: Mass / kg
- Amount rule: Only actual qualified operator batch distillation from received feed through distillation and separate recovered ethanol and still-bottom residues at operator gate. q_native is completed-input gross kg, not receipt kg. Actual energy, yield, residue route and air releases need operator evidence; downstream residues remain gaps unless explicitly covered. No recovery credit by default.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_distillation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_solvent_distillation)
  - Upper: max(H_solvent_distillation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for solvent_distillation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_attribution | Subdivide actual direct resources first. If unavoidable, allocate homogeneous shared pools by documented physical causal drivers covering every beneficiary; economic allocation requires justified fallback and sensitivity. Never allocate a positive pool to zero/unknown total drivers. Apply allocate_pool then asset_draw/stock_balance and expand_once. Failed/idle burdens must ultimately reach actual responsible output cohorts or remain unresolved, never vanish into a zero-output sink. No waste credit or avoided restoration claim by default. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

For the 13 actual resource and waste protocols below, aggregation_rule "per reference flow" means the actual derived reference-flow reporting quantity after the complete method, never that raw records or undivided cohort numerators are already reference-normalized. Each original collection_method and full original aggregation_rule is preserved verbatim in the mandatory-operations portion of that same-ID protocol and must still be executed; original calculation rules and their exact row applicability remain unchanged. First collect, allocate and calculate cohort-native quantities under those complete operations; only eligible upstream inputs expand using undivided q_native_j/S_j, while direct emissions and waste-generation outputs make zero supplier calls; add carried and verified prior vectors once each, then divide the complete cohort vector by original Q_original only once. A physical quantity's per-reference equivalent display is its corresponding cohort quantity divided by original Q_original for result reporting only; it is never fed back into supplier expansion or normalized again. Raw cohort quantities must never be labelled per-reference quantities. Asset D/D_V are allocations and remaining accounts of the same original manufacturing stage, not item-to-mass conversions; workstation and scanner must still execute every asset_draw guard, branch, capacity revision and retirement responsibility. cp_followup remains the original-cohort nonexchange finite-event register and cp_acceptance remains the fixed-one reference output; both original protocols remain entirely unchanged.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | image-work | reference output | contract_acceptance | cohort ID; original Q; client artifact ID and ownership; input state; image list and count; agreed restoration versus creative alteration; fidelity and quality acceptance; output format and resolution; proof/revision limits; delivery and return dates; finite internal duty ID and deadline; acceptance | Reconcile signed scope, pre/post image versions, acceptance and return custody. Count complete accepted commissions, not files; failed work retains responsible cohort linkage. | Item(s) | each commission | contract start to accepted delivery and finite duty closure | all commissioned locations | Record original Q once and retain immutable cohort ID; reference output is one. | Contract; consent; acceptance; version and custody logs |
| cp_work_power | image-work | electricity | meter_record | cohort ID and Q; meter ID and calibration; process and task ID; start and end; opening and closing kWh; W and h if measured power-time alternative; shared pool and all driver values; geography and time; supplier S and inclusions; prior posting ID | Use calibrated submeter differences or integrate measured W*h/1000 kWh then multiply 3.6 MJ/kWh. Cover examination and reporting intervals without overlap; isolate shared remainder. Mandatory cohort-numerator and original-account operations (retained in full and still required): Keep cohort-native MJ until expand_once; a known zero pool bypasses allocation division. | MJ | each interval | all active failed idle and internal follow-up intervals | actual facility | per reference flow | Meter calibration; time logs; supplier boundary |
| cp_workstation | image-work | whole-device manufacture | asset_ledger | cohort ID and Q; serial and model; CPU; memory; GPU; storage capacity; monitor and peripherals included; parent stock-stage ID; stock-to-asset quantity mapping; N0; R; C; d; original finalized quantity and vector with beneficiary ID and Q; posting IDs; native/carried state; signed V; capacity revision and retirement; supplier S and inclusions; task intervals | Read configuration and serial-matched asset ledger; measured actual workstation task hours including internal correction, failed edits and idle responsibility; preserve original stage when commissioned from stock. Mandatory cohort-numerator and original-account operations (retained in full and still required): Apply asset_draw before eligible native supplier call; already included hardware cannot be posted again. | Item(s) | each asset interval | original manufacture to prospective revision or retirement | all beneficiaries and linked parent stages | per reference flow | Asset inventory; allocation drivers; original posting receipts |
| cp_scanner | image-work | scanner manufacture | asset_ledger | cohort ID and Q; serial and model; optical configuration; parent stage and stock-to-asset mapping; N0; R; C; d; finalized beneficiary cohort and Q; posting links; native/carried state; signed V; task start and end; failed scans and idle beneficiary; supplier S and inclusions; capacity revision; retirement | Read serial-specific scanner ledger and measured actual task hours. Digital-origin commissions may evidence absence; physical originals do not mandate destructive testing. Mandatory cohort-numerator and original-account operations (retained in full and still required): Apply asset_draw; never treat warehouse withdrawal as full manufacturing consumption. | Item(s) | each scan interval | original stage and all use intervals | all beneficiaries | per reference flow | Serial logs; acquisition and use evidence |
| cp_external_compute | image-work | external processing | supplier_record | cohort ID and Q; task ID; remote GPU type; actual hours; hardware hosting network electricity inclusions; S and unit; geography and time; prior posting and duplicate scope; remaining resource gaps | Reconcile actual executed tasks and provider boundary. Separate present resources already included from unknown and absent resources; no purchase is not absence. Mandatory cohort-numerator and original-account operations (retained in full and still required): Eligible cohort hours expand with compatible S; unmatched internal work stays in its actual resource protocols. | h | each executed task | all actual and finite follow-up tasks | actual provider and delivery boundary | per reference flow | Supplier measured usage and scope |
| cp_subcontract | image-work | same-category service | supplier_record | cohort ID and Q; subcontract ID; accepted deliverable and quality; service quantity; supplier reference S and unit; included tasks; excluded tasks; actual endpoint; prior posting | Read accepted supplier task reference; preserve explicit upstream endpoint to prevent recursion and double counting own edits. Mandatory cohort-numerator and original-account operations (retained in full and still required): Use only eligible unexpanded cohort input q_native with expand_once. | Item(s) | each accepted subcontract | actual commission | actual supplier | per reference flow | Task acceptance and compatible supplier reference |
| cp_water | physical-work | deionized water | stock_record | cohort ID and Q; batch and actual grade; opening; receipts; closing; useful use; process spoilage; irreversible unused loss; parent manufacture stage; finalized history with beneficiary and Q; native/carried shares and V; posting ID; calibrated balance; actual fate; original manufacturing subportion ID and exclusive native/carried/finalized state for each actual useful/spoiled/irreversibly lost physical draw; carried source remaining physical M and actual basis/unit; immutable original quantity-to-vector basis and ordered signed V with component identities/units; homogeneous proportional-draw evidence or original specific-portion vector map; per-beneficiary actual m and original cohort ID/Q and unique posting key; all-beneficiary disjoint draw total; D_V and M_next/V_next; retained closing and paired transfer quantity/vector states; source/destination debit-credit links; mapping/history/unit review gap | Weigh water containers with calibrated balance; do not use an electricity meter. Document actual physical-restoration compatibility and all water-containing outputs or exact unresolved fates. Mandatory cohort-numerator and original-account operations (retained in full and still required): Apply stock_balance; include eligible use plus spoilage plus unused loss once, with original manufacture state. Execute the full carried-stock branch of stock_balance on each original physical subportion: bind actual useful/spoiled/irreversibly lost m to only its existing attributable V, preserve retained M_next/V_next, and reconcile all beneficiaries and paired quantity/vector transfers. Validate homogeneous guards or the evidenced specific-portion map; unknown mapping/history/units and unexplained zero-quantity residual require methodology review, never whole-lot premature finalization or a complete result. | kg | each actual batch | opening through closing and losses | actual physical workstation | per reference flow | Calibrated mass records; route and custody evidence |
| cp_ethanol | physical-work | ethanol supply | stock_record | cohort ID and Q; CAS; grade; measured concentration; component or gross-mixture basis; opening; receipt; closing; useful use; process spoilage; irreversible unused loss; original manufacture N0; finalized beneficiary and Q; posting ID; native/carried state and V; actual loss fate; supplier S and inclusions; original manufacturing subportion ID and exclusive native/carried/finalized state for each actual useful/spoiled/irreversibly lost physical draw; carried source remaining physical M and actual basis/unit; immutable original quantity-to-vector basis and ordered signed V with component identities/units; homogeneous proportional-draw evidence or original specific-portion vector map; per-beneficiary actual m and original cohort ID/Q and unique posting key; all-beneficiary disjoint draw total; D_V and M_next/V_next; retained closing and paired transfer quantity/vector states; source/destination debit-credit links; mapping/history/unit review gap | Use calibrated mass measurements and certificate of composition; convert gross mixture to component only with measured fraction; pair refills and returns. Housing and whole-product manufacture require separate measured linkage. Mandatory cohort-numerator and original-account operations (retained in full and still required): stock_balance on one compatible basis; unknown loss fate cannot be called evaporation. Execute the full carried-stock branch of stock_balance on each original physical subportion: bind actual useful/spoiled/irreversibly lost m to only its existing attributable V, preserve retained M_next/V_next, and reconcile all beneficiaries and paired quantity/vector transfers. Validate homogeneous guards or the evidenced specific-portion map; unknown mapping/history/units and unexplained zero-quantity residual require methodology review, never whole-lot premature finalization or a complete result. | kg | each actual batch | original stock history through use and loss | actual physical workstation | per reference flow | Batch certificate; weighings; stage history |
| cp_paper | physical-work | coated paper | stock_record | cohort ID and Q; batch; coating and dry grade; opening; receipt; closing; useful substrate; substrate in printed spoilage; unprinted irreversible loss; original manufacture stage; finalized beneficiary ID and Q; native/carried V; prior posting; S and inclusions; original manufacturing subportion ID and exclusive native/carried/finalized state for each actual useful/spoiled/irreversibly lost physical draw; carried source remaining physical M and actual basis/unit; immutable original quantity-to-vector basis and ordered signed V with component identities/units; homogeneous proportional-draw evidence or original specific-portion vector map; per-beneficiary actual m and original cohort ID/Q and unique posting key; all-beneficiary disjoint draw total; D_V and M_next/V_next; retained closing and paired transfer quantity/vector states; source/destination debit-credit links; mapping/history/unit review gap | Weigh dry coated sheets; distinguish substrate quantities from gross ink-bearing waste; retain shared printer energy and manufacture as separate actual resources or gaps. Mandatory cohort-numerator and original-account operations (retained in full and still required): stock_balance; printing substrate use includes useful plus spoiled printed substrate. Execute the full carried-stock branch of stock_balance on each original physical subportion: bind actual useful/spoiled/irreversibly lost m to only its existing attributable V, preserve retained M_next/V_next, and reconcile all beneficiaries and paired quantity/vector transfers. Validate homogeneous guards or the evidenced specific-portion map; unknown mapping/history/units and unexplained zero-quantity residual require methodology review, never whole-lot premature finalization or a complete result. | kg | each actual batch | opening and final stock with spoilage | actual printer | per reference flow | Dry mass; paper grade; spoilage reconciliation |
| cp_ink | physical-work | aqueous black pigment ink | stock_record | cohort ID and Q; formulation and black pigment; gross mass and measured fractions if any; opening; receipt; closing; useful deposited ink; spoilage-deposited ink; irreversible unused loss; cartridge serial; housing gross mass and residual charge linked same serial discard stage; refills and returns; original manufacture state; finalized beneficiary ID and Q; posting links; supplier S and inclusions; original manufacturing subportion ID and exclusive native/carried/finalized state for each actual useful/spoiled/irreversibly lost physical draw; carried source remaining physical M and actual basis/unit; immutable original quantity-to-vector basis and ordered signed V with component identities/units; homogeneous proportional-draw evidence or original specific-portion vector map; per-beneficiary actual m and original cohort ID/Q and unique posting key; all-beneficiary disjoint draw total; D_V and M_next/V_next; retained closing and paired transfer quantity/vector states; source/destination debit-credit links; mapping/history/unit review gap | Weigh gross formulation before/after on calibrated balance. Do not derive whole-cartridge manufacture from pigment consumption; preserve distinct charge/housing manufacture and physical inventories. Mandatory cohort-numerator and original-account operations (retained in full and still required): stock_balance; unknown charge housing or loss remains explicit resource/fate gap. Execute the full carried-stock branch of stock_balance on each original physical subportion: bind actual useful/spoiled/irreversibly lost m to only its existing attributable V, preserve retained M_next/V_next, and reconcile all beneficiaries and paired quantity/vector transfers. Validate homogeneous guards or the evidenced specific-portion map; unknown mapping/history/units and unexplained zero-quantity residual require methodology review, never whole-lot premature finalization or a complete result. | kg | each actual cartridge or refill | original charge through closing or same-serial discard | actual printer | per reference flow | Formulation; cartridge linkage; mass records |
| cp_ethanol_fate | physical-work | ethanol air emission | species_measurement | cohort ID and Q; ethanol introduced and component basis; retained component; recovered component; liquid-waste component; solid-bound component; measured air component; actual sampling and model; unknown component; time and compartment | Use ethanol-specific sampling or validated species-specific balance with measured concentrations. Do not adapt a fossil-CO2 formula or infer disappearance as air. Mandatory cohort-numerator and original-account operations (retained in full and still required): Reconcile component quantities; unknown component remains an explicit gap. Direct emission makes zero supplier calls. | kg | each actual batch | whole actual route | actual work zone and air compartment | per reference flow | Sampling calibration; method validity; component balance |
| cp_print_waste | physical-work | printed paper waste | custody_record | original cohort ID and Q; new gross generation; opening onsite transit and operator pending; dispatch; receipt; completion; measured ink and substrate basis; source destination direction time; parent and segment IDs; base or adjustment flag; signed paired returns transfers and losses; final compartments; unknown fate | Weigh newly discarded gross printed sheets; match waste identity and operator route. Apply custody_balance to every compartment and identify incomplete downstream treatment explicitly. Mandatory cohort-numerator and original-account operations (retained in full and still required): Waste output is new generation only; neither opening waste nor transfer is generation. No supplier call for this output. | kg | each generation and custody event | original generation through actual endpoint | onsite carrier and operator | per reference flow | Weigh tickets; paired custody receipts; actual route evidence |
| cp_solvent_waste | physical-work | liquid solvent waste | custody_record | original cohort ID and Q; ethanol water contaminants and gross mass; new generation; onsite transit operator openings; dispatch receipt completion; source destination direction time; parent and segment IDs; base/adjustment; signed returns transfers losses; final compartments; unknown fate | Weigh compatible gross liquid and sample composition. Track original generating cohort; all internal adjustments must have paired debit and credit with event time. Mandatory cohort-numerator and original-account operations (retained in full and still required): custody_balance; no new manufacture or completion from custody. Unknown fate remains gap. | kg | each custody event | opening to actual treatment or remaining pending | onsite carrier operator | per reference flow | Composition; weights; custody chain |
| cp_distillation | settlement | completed solvent distillation | operator_record | original generating cohort ID and Q; operator; gross received and gross completed input; batch identity and composition; entry and exit; distillation technology; actual energy inclusions; recovered ethanol and still bottoms; releases and downstream fates; S and completed-input unit; forecast version and matched actual increment; settlement key | Read actual batch completion certificate, not transfer receipt. Supplier reference must represent the same completed feed and included stages; do not re-add energy already included. Mandatory cohort-numerator and original-account operations (retained in full and still required): expand_once only completed-input kg; actual replaces matched forecast or posts versioned delta once. | kg | each incremental completed batch | original generation through verified completed stage | actual qualified operator | per reference flow | Completion evidence; mass balance; supplier boundaries |
| cp_followup | image-work | finite internal correction register (nonexchange) | event_register | event ID; original cohort ID and Q; client scope; contract deadline; actual performing process image-work; task intervals; cp_work_power; cp_workstation; cp_scanner if used; cp_external_compute if used; hardware hosting network state and inclusions; pending scope; forecast version; incremental completion; matched forecast; unique settlement key; closure evidence | Register each finite contractual correction or delivery-retrieval duty and actual resource use. A register is not a purchased support exchange. Classify actual absence, already included resources, finalized zero-remaining manufacture, and unresolved present resource attribution separately. | event | each event version | contract start to finite deadline and settlement | actual internal performing process | Keep original Q; actual increments replace matching remaining forecast once; no durable asset-lifetime fraction or double posting. | Contract; task logs; resource protocol links; version closure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| allocate_pool | all inventory rows | For positive pool P, q_native_i = P*a_i/sum(a_all). All actual beneficiaries, failed work, idle capacity and finite correction events must be assigned to actual responsible accepted cohorts; zero-output holding accounts are not final sinks. Require finite nonnegative P and drivers, positive finite sum. Known zero P bypasses division, unknown does not. Subdivide before allocation. | P; a_i; a_all; original cohort ID and Q | cohort-native q_native_i | ghg-product-2011 |
| asset_draw | workstation; scanner | Before EVERY branch validate finite nonnegative N0,R,C,d, R<=N0, d<=C, reconciled original histories and finite signed V. d=0 preserves C,R,V and history without division even C=0. Positive d requires C>0. Mutually exclusive states: native eligible D=R*d/C, R_next=R-D; or carried D_V=V*d/C, V_next=V-D_V. Both C_next=C-d. Valid known-zero burden bypasses division but decrements C for positive use. Finalized stage portions make zero new supplier calls. C-only prospective revision preserves N0,R,V and finalized beneficiary histories; no resetting stage. At retirement settle residual to evidenced responsible original cohorts or disclose gap; do not both retire and continue. | N0; R; C; d; V; original histories; native or carried state; supplier S and inclusions | D or D_V and residual state | ghg-product-2011 |
| stock_balance | deionized_water; ethanol; paper; black_ink | Physical opening + receipts + measured net transfers = closing + useful use + process spoilage + irreversible unused loss. All physical stock operands are finite nonnegative except explicitly signed measured transfers. Track one compatible basis and separate physical custody from manufacture posted before. Split original manufacturing portions into finalized, eligible unexpanded native, or already-expanded carried vector, never overlapping. Eligible q_native includes manufacturing portions of useful use plus spoilage plus irreversible unused loss; carried vector posts directly once; finalized portions keep original beneficiary history once without new calls. Transfer useful stock into a reusable asset preserves parent serial/stage and quantity mapping, never cloning R or charging full manufacture merely at commissioning. For each actual useful-use, process-spoilage and irreversible-unused-loss draw, first identify its original lot/manufacturing subportion and mutually exclusive native, carried or already-finalized physical portion. Keep the native rule above and immutable earlier finalized histories. For a carried source portion record remaining physical quantity M on the same measured mass/component/moisture basis, its finite signed ordered vector V with component identities/units and immutable original quantity/vector basis, each actual attributed draw m and all beneficiaries, original cohort IDs/Q and unique posting keys. Only the pre-existing vector attributable to the actual carried consumed/lost portion enters that beneficiary; no new posting may finalize unused closing or transferred stock merely by relabeling it, while already-finalized still-stocked history stays unchanged. For an evidenced homogeneous original portion whose unchanged quantity/vector basis supports proportional drawing, validate finite M,m>=0 and m<=M before every branch. Valid m=0 preserves M,V without division, even M=0; unexplained residual V at M=0 requires methodology review, never a zero-result inference. Positive m requires M>0: D_V=(m/M)*V componentwise; M_next=M-m; V_next=V-D_V. Zero V still decrements M for valid positive m. Reconcile disjoint useful/spoiled/lost draws and all beneficiaries sequentially; their summed m cannot exceed source M or duplicate V. Signed environmental components are not nonnegative physical quantities. An evidenced heterogeneous/specific-portion map may instead draw exactly the existing vector of the actual consumed/lost original subportion and retain its physical/vector remainder; never impose mass averaging on mixtures or substitute gross solution for component mass. Missing trustworthy portion mapping, incompatible units or inconsistent histories is a methodology-review gap preventing a complete branch/cumulative result. Paired returns/transfers move matched quantity and attributable vector by source debit/destination credit, retaining original portion lineage/basis and unique keys, with zero manufacture calls, no cloned vector and no supplier re-expansion of V. Consumable M is physical stock, not freely revisable asset capacity C; prospective C-only revisions cannot dilute consumable burdens. Keep asset_draw unchanged and normalize original Q once only under expand_once. | opening; receipts; transfers; closing; useful use; process spoilage; irreversible unused loss; original stage and posting links; original subportion/state; M; m; V component identities/units and immutable basis; homogeneous evidence or specific-portion map; all-beneficiary draws; original beneficiary ID/Q and unique posting keys; paired transfer quantity/vector; review gaps | physical closure and eligible cohort-native amount or carried vector; attributable carried D_V; retained M_next/V_next and transferred quantity/vector; explicit methodology-review state | ghg-product-2011 |
| custody_balance | printed_waste; solvent_waste; solvent_distillation | Onsite_close=onsite_open+new_generation-dispatch+A_onsite; transit_close=transit_open+dispatch-receipt+A_transit; operator_close=operator_open+receipt-completion+A_operator. Each A is measured signed actual return/transfer/loss with source AND destination AND direction AND time, parent AND segment IDs, original cohort ID AND Q, and exclusive base-versus-adjustment flag. Paired internal debit/credit cancels across compartments; external boundaries and unknown fates remain explicit. All compartments finite nonnegative. Opening waste never creates new generation/manufacture. Receipt is not completion; historical waste treatment keeps original generating Q; completion does not redispatch already received feed. | onsite_open; transit_open; operator_open; new_generation; dispatch; receipt; completion; A_onsite; A_transit; A_operator; original cohort ID and Q | separate nonnegative custody compartments and completed-input quantity | ghg-product-2011 |
| expand_once | all inventory rows | First allocate cohort-native quantities. Only eligible unexpanded upstream product/service INPUTS call compatible supplier once: E_new_j=(q_native_j/S_j)*E_supplier_j with finite positive S_j and same property/unit AND actual inclusions. Require q_native_j finite nonnegative and supplier/direct/prior vectors finite signed with unchanged component units. Direct elementary and waste-generation OUTPUTS make zero supplier calls. Carried D_V and already-posted reporting-cohort vector E_prior are added directly once; preserve finalized history of other beneficiaries without copying it into reporting cohort. E_cohort=sum(E_new_j)+E_direct+sum(D_V)+E_prior; result=E_cohort/Q_original. Require finite positive original Q; no prior division of amount rows by Q followed by this division. Supplier S is not carried V. Missing compatible supplier or history makes full result unavailable. Reference output remains one. | q_native_j; S_j; E_supplier_j; E_direct; D_V; E_prior; Q_original | cohort vector and once-normalized result | ghg-product-2011 |
| finite_event | all inventory rows | Link each finite internal event to original cohort ID/Q, deadline, actual performing process and its resource protocols. Pending scope is versioned, not asserted completed. Match actual incremental completion against remaining forecast with unique settlement key; replace matching scope once or post a versioned delta, never retain forecast plus actual for the same scope. Internal task electricity, existing hardware, network and hosting need actual presence/inclusion/history evidence; missing resource attribution stays gap. Treatment and finite support duties are event obligations, not durable lifetime-share exceptions. | event ID; original cohort ID and Q; deadline; actual task resources; pending scope; forecast version; matched actual increment; settlement key | once-settled actual and explicit pending scope | ghg-product-2011 |
| power_conversion | work_electricity | MJ = 3.6*kWh; when measured power-time is used, kWh=sum(W*h)/1000. Allocate raw cohort MJ before supplier expansion; no electrical energy default intensity. | kWh; W; h; measured interval; original cohort ID and Q | cohort-native MJ | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_quality | all records | Actual client authority, original condition and intervention consent; accepted fidelity and creative departures; actual chemical and waste identities. Unresolved identity is not a zero amount. | Contract; condition report; certificates; accepted proof |
| coverage_quality | all resource and event accounts | Source/destination/direction/time and original cohort ID/Q are jointly required. Preserve historical beneficiaries and postings, supplier inclusions, actual versus pending, finite physical guards and signed-vector conservation. Disclose all gaps before claiming full result. | Complete ledgers and independent reconciliation |

### Synthetic non-unit accounting challenges

Every number in this subsection is synthetic, not a measured intensity, recipe or equipment life. u is an explicitly abstract signed environmental-vector component unit, not kg CO2e and not a factor recommendation. Cohorts, postings, serials and histories are synthetic lineage. Example A represents selected resources only; unknown actual hosting/network attribution, scanner inclusion, printer and all actual chemistry/waste routes prevent a complete service result. No necessary existing resource is called absent merely because nothing new was bought.

A: Original reporting cohort A has Q=4 accepted commissions. Base work electricity is 20 MJ; finite internal correction F adds actual 4 MJ in two distinct 2 MJ increments linked to cp_followup and cp_work_power. With supplier S=10 MJ and E_supplier=30u, final electricity expansion is (24/10)*30=72u. Workstation original supply stage W1 contains two individually traceable devices, serials W1a and W1b, with N0=2 Item(s). W1a manufacture of 1 Item(s) was finalized as 40u to cohort H/Q_H=3 under posting H1. W1b retains native R=1, remaining C=8 h and final d=2 h (base 1.5 plus F 0.5). D=0.25 Item(s), R_next=0.75, C_next=6 h; compatible S=2 Item(s) and E_supplier=80u gives 10u. Original finalized H1 remains 40u for H, makes no new call and is never copied to A. Separate serial W2 has all original manufacture already expanded, N0=1 and eligible native R=0, carried V=-8u, C=4 h and final d=1 h (base 0.5 plus F 0.5). D_V=-2u and V_next=-6u, C_next=3 h; it calls no manufacturing supplier. Both asset ledgers preserve actual original manufacture state and the finite guards.

Paper stock stage P1 originally had N0=5 kg. Historically 2 kg was physically consumed by the same A/Q=4, with its manufacture finalized as prior posting P0=8u. Therefore physical opening=3 kg and native remaining=3 kg; no receipts/transfers. Current useful substrate=1 kg, substrate in printed spoilage=0.2 kg, irreversible unprinted unused loss=0.3 kg and closing=1.5 kg: 3=1+0.2+0.3+1.5. Eligible native manufacture=1.5 kg; S=3 kg and E_supplier=12u gives 6u. P0 is carried into cumulative cohort total once without a new supplier call. The 0.2 kg substrate is not gross printed waste; ink-bearing gross waste and unprinted waste fates remain explicit route gaps, not inferred air. No invented ink fraction closes them.

Final incremental newly represented subtotal=72+10+6-2=86u; cumulative represented A vector=86+P0(8)=94u; divide original Q once: 94/4=23.5u/commission. Quantity rows never divide their native amounts by Q before expansion. H1 is preserved for H and excluded from A. In a mutually exclusive W1 prospective-revision branch after this final draw, C may change from 6 to 9 h while R=0.75 and history stay fixed; next d=3 h draws 0.25, leaves R=0.5,C=6 and adds 10u. In an alternative immediate retirement branch, residual R=0.75 expands at S=2 and 80u to 30u assigned to evidenced responsible beneficiaries. Never settle retirement then use the continued-use branch. For W2 a C-only revision retains R=0 and V=-6u, never imports W1 R.

F partial state: first actual 2 MJ and 0.25 h on each W1/W2 replaces exactly half the remaining 4 MJ/0.5 h/0.5 h forecast. Actual cumulative electricity=22 MJ, W1 total d=1.75 h gives 8.75u, W2 total d=0.75 h gives -1.5u; actual represented cumulative A=66+8.75+6-1.5+8=87.25u, /4=21.8125u. Remaining explicit forecast=2 MJ plus W1 0.25 h and W2 0.25 h, vector 6+1.25-0.5=6.75u. Actual+pending scenario=94u, never an actual claim. Final second actual increment replaces that 6.75u forecast with matched actual, leaving pending zero and final actual 94u; unique keys F1/F2 prevent replay. Actual performing electricity and manufacture are linked above; unknown network/hosting attribution remains a disclosed gap, so 23.5u is a represented subtotal only.

Guard challenges: valid d=0,C=0,R=0.75 preserves all history and residual without division or mandatory revision. Negative/nonfinite state or d>C blocks even if burden is known zero. A fully finalized third device with N0=1,R=0,V=0,C=3 h,d=1 h and history 5u posted to H2/Q_H2=2 gives zero new manufacture and C_next=2 h; its 5u remains with H2. Positive d with C=0 blocks until evidenced prospective revision or retirement settlement.

B is a separate synthetic waste cohort B/Q=5, not added to example A. Original openings onsite/transit/operator pending=2/1/1 kg, all proven B waste, new generation=3 kg, dispatch=4, receipt=3 and completed=2. Intermediate closings are 1/2/2 kg; each is nonnegative and total 5=opening4+new3-completed2. Isolated paired return R1 sends 0.5 kg from operator to transit, giving 1/2.5/1.5, then arrives onsite, giving 1.5/2/1.5. Source/destination/time and parent/segment B/R1 are paired signed adjustments, never base dispatch/receipt or new generation. Final increment dispatches only onsite 1.5, receives transit 3.5, completes operator 5, giving 0/0/0. Existing operator 1.5 is never redispatched. Completed total=2+5=7 kg, equal original4+new3. For a compatible completed-input distillation supplier S=2 kg,E_supplier=8u, partial actual=8u, final additional=20u, total28u; /original5=5.6u/commission. An initial remaining forecast of 5 kg is replaced by final 5 kg actual once; prior 2 kg actual stays, not cumulative7 plus prior2. This is completed distillation only; recovered ethanol, still bottoms and unknown downstream fates require actual evidence, not a claim of complete final disposal. Generation/custody outputs make zero calls.

Separate synthetic carried-paper challenge, excluded from all A/B examples above: original homogeneous portion CP1 has M=1 kg on the same dry coated-paper basis, native R=0 and already-expanded ordered V=(10 xU,-2 yU), where CP-X [xU] and CP-Y [yU] are distinct abstract signed components, not empirical factors. Actual cohort CP-A/Q=1 uses m=0.25 kg under key CP-draw-1, with no spoilage/loss/receipts: D_V=(2.5,-0.5), M_next=0.75 kg, V_next=(7.5,-1.5), zero new manufacture calls. Posting the whole (10,-2) to CP-A and relabeling the unused 0.75 kg finalized is inadmissible. A paired transfer CP-transfer-1 of 0.25 kg from that remainder moves (2.5,-0.5) by matched source debit/destination credit: source retains 0.50 kg/(5,-1), destination holds 0.25 kg/(2.5,-0.5), and the consumed posting plus both physical/vector remainders conserves the original quantity/vector. These are the same lineage, not a fresh manufacturing stage. Valid zero draw preserves state; a heterogeneous portion without a trustworthy pre-existing vector map or M=0 with unexplained V remains methodology review, not an invented average or zero result.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_reference | Require original finite positive Q, one reference output, complete qualifiers, signed acceptance and bilingual identity. Product UUID gaps are unresolved, not validated by count support. | un-cpc-2025; ghg-product-2011 |
| validate_accounts | Check actual parsed field and operand completeness, protocol process ownership and property/unit compatibility, native versus carried exclusivity, historical beneficiary/posting uniqueness, finite draw guards, stock use/spoilage/unused losses and all custody compartments. Audit actual/pending replacement keys and resource inclusion gaps; unsupported relationships require manual review. Do not certify full LCA from a represented subtotal. For carried consumables verify original physical portion-to-vector attribution for every actual draw, all-beneficiary quantity/vector residuals, and paired transfers; reject premature finalization of unused closing/transfer stock. Unknown mapping, incompatible basis, unexplained zero-quantity vector or inconsistent history requires methodology review and prevents a complete result. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Reference-bound foreground service inventory or disclosed partial supplier dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible service inputs after agent applicability and evidence review |
| excluded_use | Universal per-photo intensity; unsupported vendor comparison; restoration quality certification; chemical treatment instructions; avoided-impact or permanent archive claims |
| required_metadata | Original cohort ID and Q; full qualifiers; actual process and supplier boundaries; source lineage; histories and postings; exclusions; event/custody endpoints |
| required_quality_disclosure | Identity gaps, represented subtotal versus full scope, all pending/scenario duties, actual treatment completion, unknown resource and physical fates |
| update_trigger | Actual route, contract, supplier, quality, resource inclusion, capacity revision, inventory loss, correction completion or treatment change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30Jun2025, PDF pp.413,432–433. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Parent, leaf and neighbor category identity only. No recipes, intensities or LCA allocation authority. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65 (printed pp.28,31,36,42,62–63). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional-unit, boundary and allocation framework. Detailed guard/ledger/event rules are authored candidate policy and foreground protocols; this source does not provide chemistry, equipment life or environmental factors. |
