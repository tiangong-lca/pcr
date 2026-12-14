---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.map-making-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Map-making services

## 1. Scope and Applicability

Applies across providers and brands to preparation and revision of all maps: road, cadastral, topographic, planimetric, hydrographic and other maps, using survey results, other maps and other information. Digital cartography, manual drawing and contracted physical proofs/delivery are within the category. Stratify actual resources, technologies and methods by commission function; example cards do not limit the category. Identify acquisition, source-information production, cartography and publishing products separately. Classification evidence: un-cpc3-2025. Detailed measurement, stock, asset and obligation ledgers are candidate authored modelling rules informed by ghg-product-2011 general function, boundary-disclosure and allocation principles; they are not a universal cartographic recipe directly prescribed by that carbon standard or an all-impact certification.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.map-making-services |
| classification_refs | CPC 3.0 83422 |
| covered_products | New preparation and revision services for all map kinds |
| excluded_products | Surface survey acquisition83421; publishing maps, atlases and globes32220/32510/89110; uncontracted client use |
| representative_product | One accepted map-making commission meeting declared extent and quality |
| production_route | Source assessment and conversion → preparation or revision → checking → contracted handover → finite duty close |
| market_state | Accepted service, stratified by new/revised state, map function and technical requirements |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare or revise maps to declared geographic extent and quality |
| How much | One accepted commission; enumerate sheets, layers and geographic extent without default workload |
| How well | Declared scale or resolution, accuracy and verification method, datum/CRS, currency and usage rights |
| How long or cycle | Declared source dates, acceptance date and finite correction/support close; no perpetual map validity |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Map-making service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | map function and kind; new preparation or revision; previous and delivered version; geographic extent and coverage; scale or resolution; accuracy and verification specification; datum and coordinate reference system; source dates and currency; information lineage and rights; sheets layers and contracted delivery form; acceptance and finite duty period; provider boundary and shared-resource scope |

Count property and unit-group support count only, not map-making flow identity. Service flow UUID is blank. Declare every qualifier in the data package; non-equivalent new and revised commissions cannot be pooled for direct comparison.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output fixed one; cp_reference records original finite positive Q and cohort_once normalizes burdens once. |
| energy_conversion | cart_power; delivery_power; support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | energy_meter: multiply kWh by3.6; watts times hours /1000 first yields kWh, not MJ. |
| physical_units | delivery_paper; delivery_toner; paper_waste; toner_waste | Mass and count must match card basis | kg; Item(s) | cp_paper and cp_toner measure mass or charge conversion; gross stream is not component mass; money, bytes and labor-hours do not replace service count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of survey results, maps and information with lineage/rights; declare new acquisition versus reuse and burdens already posted. |
| starting_condition_role | Service foreground start and source identity, not automatic ownership of whole-source manufacture. |
| product_classification_scope | Full CPC3.0 83422 preparation and revision category, excluding publishing identity. |
| recursive_input_rule | Same-category purchased cartography is an input only on non-overlapping supplier reference and boundary; reuse does not remake a source map. |
| upstream_dataset_requirement | Exact supplier reference S, unit and included stages; exclude overlap between upstream survey and owned resources; preserve original manufacturing history of reused sources. |
| disclosure | Declare start/end, resource ownership, physical delivery, finite duties, gaps and uncertainty; no automatic whole-life completeness claim. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| category_boundary | Cover preparation AND revision of all map kinds, including road, cadastral, topographic, planimetric and hydrographic, from survey results, other maps and other information. New creation and revision are distinct functional strata; do not prescribe a single brand, format, workload or map technology. | un-cpc3-2025 |
| service_boundary | Include actual provider-controlled source assessment, rights handling, data conversion, compilation, generalization, revision, validation and contracted handover, plus explicitly declared attributable shared resources and finite duties. Distinguish upstream 83421 acquisition from cartography; purchased scopes need non-overlap. Exclude publishing maps, atlases and globes as 32220/32510/89110. UN defines classification only; this resource boundary is candidate author policy informed by GHG general disclosure principles. | un-cpc3-2025; ghg-product-2011 |
| conditional_resources | Material proofs/delivery, field verification, transport, actual utilities, cooling, printing technologies and outsourced activities apply only where actually contracted/performed. The named atomic cards illustrate specific routes and do not limit category coverage. Before modelling another actual technology, add chemically/physically specific rows, process-owned protocols and supplier/UUID evidence; unquantified actual routes remain completeness gaps. No fixed paper/toner recipe, acquisition intensity, equipment mass or lifetime. No automatic whole satellite/survey or source dataset manufacturing recharge. | ghg-product-2011 |
| client_boundary | Client uses of a delivered map and unrelated construction, navigation, asset operation or publishing belong to their own goal/scope-appropriate study. This delivered-service dataset carries only declared provider resource scope and finite duties. Avoided-impact or intervention claims require separately justified counterfactual/consequence analysis; a map does not itself establish savings. No blanket GHG compliance or legal/accuracy certification is claimed. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cartography | Source handling and cartography | required | Preparation or revision | foreground | 1 Item(s) reference_service |
| delivery | Checked handover and actual waste | required | Handover required; materials/treatment only when actual | foreground | 1 Item(s) reference_service |
| followup | Finite follow-up performance | conditional | Actual finite contractual duty | foreground | 1 Item(s) original reference_service |

### Process: Source handling and cartography (`cartography`)

#### Inputs

##### Product flows

###### Cartographic electricity (`cart_power`)

Mandatory quantity determination: Apply energy_meter and cohort_once to measured electricity for data conversion, drafting, generalization, revision, checking and attributable idle/rework.

Actual provider-controlled activity; no duplicate cloud-provider electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cart_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cart_power)
  - Upper: max(H_cart_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for cart_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop workstation manufacture draw (`workstation`)

Mandatory quantity determination: Apply asset_draw then cohort_once; only eligible unexpanded native manufacture draw is an input supplier call. Already posted physical movement makes no new call; carried vector is posted separately.

Actual tower configuration; display, network equipment and printer are outside this card and require distinct cards if attributable.

- Selected flow: Desktop workstation tower unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Purchased survey acquisition (`survey_input`)

Mandatory quantity determination: Apply supplier_once to actual contracted survey input share, then cohort_once. Record provider reference S and exact geographic/technical scope; do not assign the entire historical survey to each map.

Only new or allocated actual upstream survey input; direct survey acquisition is separately modelled under its own method. UN supports classification identity only; GHG supports general function, boundary-disclosure and allocation principles only. The supplier_once, cohort_once and source-reuse ledger controls are candidate authored policy, not UN formulas or empirical source parameters.

- Selected flow: Surface surveying service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_inputs`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Purchased cartographic subcontract (`map_input`)

Mandatory quantity determination: Apply supplier_once to non-overlapping purchased preparation or revision scope, then cohort_once. Previously posted source-map manufacture is not new service production.

Supplier boundary, source version, rights and included compute must reconcile with foreground scope. UN supports classification identity only; GHG supports general function, boundary-disclosure and allocation principles only. The supplier_once, cohort_once and source-reuse ledger controls are candidate authored policy, not UN formulas or empirical source parameters.

- Selected flow: Map-making service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_inputs`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Purchased cartographic computation (`cloud_compute`)

Mandatory quantity determination: Apply supplier_once to actual billed and reconciled compute-hours and compatible S hours, then cohort_once; if supplier inventory already includes server manufacture/cooling/power, exclude duplicate foreground entries.

Only actual cloud computation with declared CPU, memory, storage, job and boundary. No fixed server or software brand.

- Selected flow: Cartographic cloud compute service
- Flow property / unit: Computation time / h
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_inputs`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Checked handover and actual waste (`delivery`)

#### Inputs

##### Product flows

###### Paper for contracted proofs or maps (`delivery_paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Mandatory quantity determination: Apply stock_draw and cohort_once to measured paper consumed and irreversible unused loss, separating original unexpanded native manufacture, already-posted manufacture and carried vector. Do not infer pulp fractions from woodfree.

Actual chemical-pulp-based uncoated paper; other grades require separate cards. Material delivery is conditional on contract.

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
  - Lower: min(H_delivery_paper)
  - Upper: max(H_delivery_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black laser-printing supply (`delivery_toner`)

Mandatory quantity determination: Only with an evidenced matched whole-cartridge manufacturing reference covering housing and original toner charge and an explicit whole-product allocation rule, apply stock_draw to whole-manufacture portions, then cohort_once; cp_toner separately reconciles physical cartridge custody, toner-charge use and manufacturing state. Charge consumed alone cannot establish whole-cartridge manufacturing allocation; unsupported linkage remains a gap. On actual discard, all unassigned remaining eligible native whole manufacture or carried vector must settle once to evidenced original responsible output cohorts.

Only actual black laser printing; inkjet inks, color toners, films, binders and other materials require separate specific cards, no default recipe. This selected flow is the whole product, housing plus original toner charge. Supplier S must be a finite positive number of compatible whole cartridges with matched configuration and manufacturing boundary; a toner-only refill supplier cannot stand for a whole cartridge. Charge fraction may be a candidate allocation driver only after separate evidence establishes that whole-manufacture allocation relationship; weighing alone does not establish causality. Separate eligible unexpanded manufacture, finalized manufacture and expanded carried portions by original stage; physical housing transfer does not remake it. A returned usable cartridge retains residual material and unassigned manufacture ledgers, or transfers them to the next user through an evidenced paired responsibility transfer; remaining burden cannot disappear. Refill toner, refilling operations and actual replacement housings are separately evidenced supply stages requiring their own specific cards and compatible references; an already-posted housing must not acquire whole-cartridge manufacture again.

- Selected flow: Black laser-printer toner cartridge
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_toner`
- Sources: `ghg-product-2011`


###### Printing and handover electricity (`delivery_power`)

Mandatory quantity determination: Apply energy_meter and cohort_once to measured printing, scanning and transfer electricity outside cart_power and cloud_compute.

Actual provider-controlled delivery resources.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Completed dry mechanical paper shredding (`paper_treatment`)

Mandatory quantity determination: Apply supplier_once only to actual completed input mass with compatible completed-input S, then cohort_once using original generating Q. Collection receipt is not completion.

Actual segregation, sorting and dry mechanical shredding boundary; separately record shredded paper, captured fines and rejects with masses and onward routes. No assumed yield, credit, deinking or landfill. Unconfirmed downstream routes remain gaps.

- Selected flow: Dry mechanical shredding of segregated waste graphic paper, completed-input service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_treatment)
  - Upper: max(H_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed toner cartridge dismantling (`toner_treatment`)

Mandatory quantity determination: Apply supplier_once to evidenced completed cartridge gross mass and matching completed-input S, then cohort_once using original generating Q; retain actual residual toner composition.

Actual manual separation of housing, metal parts and residual toner; outputs and onward treatment separately evidenced. This is not automatic recycling or incineration; unresolved residues remain gaps.

- Selected flow: Manual dismantling of spent black toner cartridge, completed-input service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Accepted map-making output (`reference_service`)

Preparation or revision of any map kind; the declared commission may contain multiple sheets or layers.

- Selected flow: Map-making service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference`
- Sources: `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Newly discarded graphic paper (`paper_waste`)

Mandatory quantity determination: Apply waste_custody to newly waste-designated paper only; record generation without supplier expansion. Archive, delivered paper and returned usable stock are not automatically waste.

Measured contaminated or clean grade and gross mass; prior opening waste is not generated again.

- Selected flow: Waste uncoated graphic paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Newly discarded toner cartridge (`toner_waste`)

Mandatory quantity determination: Apply waste_custody to gross discarded housing plus residual toner, not toner component mass alone; generation makes no supplier call.

Actual newly discarded cartridge; returned reusable/refillable cartridges remain custody and stock until waste designation.

- Selected flow: Spent black toner cartridge
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_toner_waste)
  - Upper: max(H_toner_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for toner_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite follow-up performance (`followup`)

#### Inputs

##### Product flows

###### Internal correction electricity (`support_power`)

Mandatory quantity determination: Apply energy_meter then duty_settlement and cohort_once to actual resources for original-cohort finite corrections, validation answers or contracted delivery repair.

Only actual internal performance; do not substitute purchased support sessions for internal work.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_hierarchy | Prefer task subdivision and direct measurement. Where shared resources remain, justify physical causal drivers; where unavailable justify another relationship with sensitivity. Distinct new/revised maps and differing extent/quality/currency are not automatically interchangeable. Fees, pages, downloads or file bytes alone do not establish resource causality. | ghg-product-2011 |
| conserved_responsibility | Apply asset_draw, stock_draw, supplier_once and cohort_once. Preserve every original-stage finalized history, remaining native R, carried signed vector V, current capacity and future/retirement responsibility. Actual physical use cannot exceed capacity or stock. Failed checks, idle and cancelled jobs require transfer to responsible output cohorts; no zero-output sink, automatic revenue cut-off or double manufacture. | ghg-product-2011 |
| no_automatic_credit | Reused information is not a physical co-product credit. Waste transfer, recycling intent, map accuracy or digital delivery establishes no avoided burden. Any additional co-product or system-expansion method needs matched functional use, actual fate and separately justified study scope. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reference | delivery | reference_service | measured records and original ledger | commission ID; map kind; new or revision; previous version; geographic extent; scale or resolution; accuracy specification; datum and CRS; source dates; rights; layers and sheets; acceptance date; finite duty end; Q | Reconcile signed scope, source lineage, comparison against acceptance specification and delivery receipt; count only compatible accepted commissions. | Item(s) | each acceptance | commission through finite duties | all contracted cartographic activities | register Q for original cohort; output remains one per reference flow | signed acceptance, version diff, delivery checksum |
| cp_cart_power | cartography | cart_power | measured records and original ledger | meter ID; start and end kWh; time intervals; workstation and display IDs; drafting/revision/checking jobs; failed and idle intervals; pool beneficiaries; drivers; supplier S; geographic and voltage boundary | Read calibrated electricity submeter or integrate logged watts times hours/1000; reconcile with utility total and subtract separately metered delivery, follow-up and supplier-included power. Mandatory aggregation calculation: allocate measured pool across all responsible output cohorts; convert kWh to MJ; cohort_once | kWh; MJ | each interval and cohort close | all preparation/revision including failed/rework/idle time | provider-controlled cartographic premises | per declared reference flow | calibration, traceable job logs, supply boundary |
| cp_asset | cartography | workstation | measured records and original ledger | asset ID; CPU; RAM; storage; included tower components; excluded peripherals; original N0; manufacture stages; finalized history; unexpanded remaining R; signed carried V; phase capacity C; actual draw d; future beneficiaries; revision date; retirement | Read serialized bill of materials, supplier lifecycle scope and original-stage ledger; verify scheduled machine-hours with failures and attributable idle, physically reconcile capacity and retirement responsibility. Mandatory aggregation calculation: asset_draw preserves history; cohort allocation before supplier expansion; no whole-machine recharge | Item(s); h | each draw or prospective revision | from original manufacture through retirement | actual tower and beneficiaries | per declared reference flow | configuration evidence, immutable original ledger, logged duty |
| cp_inputs | cartography | survey_input; map_input; cloud_compute | measured records and original ledger | row ID; supplier; contract and source version; data extent and rights; new acquisition versus reused information; survey method; CPU; memory; storage; job-hours; native quantity; included stages; supplier S and unit; excluded foreground rows; carried vector | Inspect provider contract, primary inventory, job export and scope overlay; identify non-overlap with own acquisition and original source acquisition already posted. Match exact native unit and supplier reference. Mandatory aggregation calculation: supplier_once for eligible native input only; carried vector posted directly; cohort_once | Item(s); h | each source purchase or compute job | source acquisition and actual contractual access period | specific provider and actual dataset or compute job | per declared reference flow | primary supplier reference, rights record, scope reconciliation |
| cp_paper | delivery | delivery_paper | measured records and original ledger | paper lot and grade; opening usable kg; historical physical consumption; receipts; sheet area; count; measured grammage; withdrawals; returned stock; usable delivered paper; new waste; irreversible unused losses; closing kg; manufacture-state portions; carried vector; original cohort | Weigh grade-separated stock and waste with calibrated scales; alternatively count sheets times area times measured g/m2/1000. Reconcile opening+receipts=delivered+new waste+other evidenced losses+closing. Mandatory aggregation calculation: stock_draw; classify original stage before assigning cohort quantities; distinguish physical stock from finalized manufacture | kg | each print lot and close | all proofs, spoiled sheets and contracted delivery | actual paper store and printing station | per declared reference flow | scale calibration, lot counts, grammage record, historical ledger |
| cp_toner | delivery | delivery_toner | measured records and original ledger | cartridge ID; housing tare; whole-cartridge opening and closing count and gross mass; new whole supply; original measured toner charge; actual toner transferred to printed sheets; residual toner; evidenced component fates and unknown quantity; return or refill transfer; discarded whole-cartridge gross mass; chemical identity; original whole-manufacture reference and included housing/charge stages; whole-product allocation basis and drivers; finalized manufacture history; eligible native remainder; signed carried vector; residual manufacture settlement at discard; whole-cartridge supplier S and unit; original responsible cohort and Q | Use calibrated balances to weigh housing, charge and residual compartments separately; reconcile whole-cartridge count/gross custody and then toner-component ledger with evidenced fates. Read original whole-product supplier inventory, boundary and allocation evidence; charge weighing alone cannot establish whole-manufacture shares. Trace usable returns and refill supply separately without duplicate housing manufacture. Mandatory aggregation calculation: stock_draw only for evidenced matched whole-manufacture portions; separate custody and toner consumption; settle residual manufacture once at actual discard to original responsible cohorts; unknown air or non-air fate remains gap | Item(s); kg | each cartridge change and close | opening stock through actual residual fate | actual black laser printer | per declared reference flow | tare/charge/residual weighing; whole-product supplier reference and allocation evidence; manufacture ledger; actual discard or paired return receipt; original cohort responsibility record |
| cp_delivery_power | delivery | delivery_power | measured records and original ledger | meter ID; interval; printing and scanning job; transfer activity; start and end kWh; proof spoilage; all beneficiaries; drivers; supplier S | Meter printer/scanner and actual transfer equipment with calibrated plug meter; use timed power logging when direct submetering unavailable; exclude cart_power and provider-included cloud loads. Mandatory aggregation calculation: energy_meter then cohort_once with all responsible cohorts | kWh; MJ | each delivery lot | proofs to handover and actual failed deliveries | actual delivery equipment | per declared reference flow | meter calibration, equipment job log, non-overlap reconciliation |
| cp_waste | delivery | paper_waste; toner_waste; paper_treatment; toner_treatment | measured records and original ledger | waste ID and grade; original generating cohort and Q; onsite opening; newly generated; dispatch; transit opening; receipt; operator opening; completed input; returns and other transfers; onsite closing; transit closing; operator pending; technology; supplier S; output shredded-paper/captured-fines/reject or housing/metal/toner masses; downstream routes; actual/scenario version | Weigh newly discarded gross streams separately; read dated waste manifests, operator receipt and batch completion ledger; reconcile each custody compartment, actual technology scope and measured separated outputs. Record completed-input supplier basis. Mandatory aggregation calculation: waste_custody; actual completion only calls compatible supplier_once; cohort_once uses original Q | kg | each event and settlement | original generation through actual completion and downstream disclosure | paper or cartridge stream, haulier and actual operator | per declared reference flow | scale records, dispatch and receipt IDs, completion certificate, operator mass balance |
| cp_support_power | followup | support_power | measured records and original ledger | duty ID; original cohort and Q; finite contract scope and deadline; pending/actual version; performer; correction task; meter ID; kWh; watts; hours; other resource row IDs; matched forecast replaced; settlement date | Link finite nonexchange duty register to actual internal work orders and calibrated power readings; record labor task-time as driver only; add actual resource rows for assets, materials, travel or purchased services if used. Mandatory aggregation calculation: energy_meter; duty_settlement replaces matched scenario once; original Q remains | kWh; MJ; h | each correction and final settlement | from initial acceptance to finite contractual close | actual internal performing unit | per declared reference flow | contract, issue ticket, completion record, meter evidence, version link |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| energy_meter | cart_power; delivery_power; support_power | E_kWh = meter_end - meter_start, or sum(P_W * dt_h)/1000; E_MJ = E_kWh * 3.6. Use actual interval records; never sum overlapping alternatives. | meter_start; meter_end; P_W; dt_h | E_MJ | ghg-product-2011 |
| asset_draw | workstation | Validate finite nonnegative N0,R,C,d; R<=N0, d<=C, reconciled original history and finite signed V before every branch. A manufacture stage is exclusively finalized, eligible unexpanded native, or carried expanded vector. d=0 preserves R,V,C and history without division, including C=0 with remaining burden. Positive d requires C>0. Native D=R*d/C; R_next=R-D. Alternatively carried D_V=V*d/C; V_next=V-D_V. C_next=C-d in both branches. Known-zero burden bypasses division after validation but positive use decrements capacity. Prospective capacity revision changes C only, preserving N0,history,R,V. If positive use has C=0, require evidenced prospective revision before draw or retirement settlement. Retirement residual reaches responsible original/future-beneficiary cohorts with finite weights; unknown responsibility remains a gap. | N0; R; V; C; d; finalized_history | D; D_V; remaining_state | ghg-product-2011 |
| stock_draw | delivery_paper; delivery_toner | Validate finite nonnegative opening, receipts, consumption, loss, other outflow and closing; assigned consumption/loss/outflow must not exceed available physical stock, and each original-stage manufacturing quantity and finite signed carried component must reconcile. Physical closing = opening + receipts - actual consumption - irreversible unused loss - other evidenced outflow. Historical physical consumption reduces opening stock; finalized manufacture alone does not. Separate each original stage into already-posted quantity, eligible unexpanded native quantity and expanded carried vector; never overlap these states. Allocate consumed/lost portions once. Only eligible native manufacture portion calls compatible supplier S; already-posted physical movements call no supplier; assigned carried vector posts directly once. Preserve returned usable quantity and unused remaining vector; zero/unknown fates never imply air emissions. | opening; receipts; consumption; loss; original_stage; carried_vector | closing; cohort_native; cohort_carried | ghg-product-2011 |
| supplier_once | cart_power; workstation; survey_input; map_input; cloud_compute; delivery_paper; delivery_toner; delivery_power; paper_treatment; toner_treatment; support_power | For eligible upstream product/service inputs only, contribution = q_native / S * B_supplier. Require finite nonnegative compatible native q_native, finite positive S in same unit, matched reference and included stages, and finite signed supplier environmental vector B_supplier. S is distinct from carried V. Allocated carried vectors and direct elementary inventory post directly; elementary emissions, waste generation outputs, asset/stock custody movements and reference output make zero supplier calls. Actual treatment is a separate matched input, not expansion of generated waste. | q_native; S; B_supplier | expanded_input_vector | ghg-product-2011 |
| cohort_once | all inventory rows | First assign native quantities and carried/direct vectors to responsible cohort using subdivision, then justified finite nonnegative drivers over every beneficiary including failed/rework/idle responsibility. A positive pool requires finite positive driver sum; known zero pool bypasses division; unknown is not zero. Expand eligible allocated native inputs with supplier_once, add allocated carried and direct vectors, then divide the total once by original finite positive accepted Q. q_per_reference=q_cohort/Q for physical reporting is the equivalent display, not another normalization. Reference output remains 1 Item(s). A zero-output intermediate account must transfer to evidenced responsible output cohorts or remain unresolved, never disappear. | cohort_native; cohort_carried; cohort_direct; drivers; Q | per_reference_inventory | ghg-product-2011 |
| waste_custody | paper_waste; toner_waste; paper_treatment; toner_treatment | For each original generating cohort and gross stream: onsite_close=onsite_open+new_generation-dispatch; transit_close=transit_open+dispatch-receipt; operator_pending_close=operator_open+receipt-completion. Record returns, transfers and losses separately with paired counterentries. Every compartment is finite nonnegative and independently reconciled. Opening waste is not regenerated. Storage, dispatch and receipt alone do not establish treatment. Actual completed historical waste uses original generating Q; actual replaces matched scenario or posts a versioned delta once. Never redispatch material already received. Separate actual output masses and unresolved downstream treatment; no automatic avoided burden. | onsite_open; new_generation; dispatch; transit_open; receipt; operator_open; completion; original_Q | onsite_close; transit_close; operator_pending_close | ghg-product-2011 |
| duty_settlement | support_power | A finite contractual correction/support obligation is a nonexchange register: duty ID, original cohort/Q, scope, performer, deadline, pending/actual state and resource-row links. Actual resources follow their own native/carried/supplier rules; unpaid and already-posted are unrelated. Keep pending scope and scenario separate; replace each matched scenario with actual once or post one versioned delta. This is an event obligation, never a durable-asset lifetime fraction. Close only on actual performance/cancellation evidence and residual responsibility. | duty_ID; original_Q; actual_resource_rows; pending_version; actual_version | settled_event_vector; pending_scope | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| source_quality | all inventory rows | Check original records for actual period, geography, technology and boundary; conflicting or unknown evidence is not zero. | cp_reference; primary supplier and meter records |
| route_quality | all inventory rows | Check chemical/physical identity and included stages for each actual route; disclose and add material, energy, emission, transport and downstream treatment gaps beyond example cards. | Actual material, fate and operating records |
| scope_quality | reference_service | Stratify by functional qualifiers; accuracy needs contract verification method, no universal threshold or default paper/compute intensity. | Contract, measurement and source lineage |

### Synthetic ledger examples (not defaults or measured performance)

For arithmetic only, U denotes one declared abstract environmental-vector component unit, not kg CO2, a species or an impact score. All displayed environmental components are finite signed; physical quantities are nonnegative. The hypothetical A cohort contains Q=3 equivalent accepted revision commissions; comparison B contains Q=2 equivalent commissions. Their stated scopes are identical within each cohort. A shared 100 MJ electricity pool has verified responsible task-hour drivers 6 and 4 including failed checking and idle responsibility; allocate 60 MJ to A and 40 MJ to B. With supplier S=10 MJ and B_supplier=20 U, calls are 6 and 4, giving 120 U and 80 U. A reports 40 U per reference after dividing by 3 once. A failed checking job transfers to A within its six hours; it has no zero-output terminal account. The reference output remains 1 Item(s), not three maps or three calls.

For one native workstation manufacturing stage, N0=1 Item(s), finalized history=0.2 Item(s), eligible remaining R=0.8 Item(s), C=80 h and d=20 h. D=0.2 Item(s), R_next=0.6 and C_next=60 h; current A/B allocation 0.12/0.08 Item(s) with manufacture supplier S=2 Item(s), B_supplier=100 U gives 6/4 U, not one whole machine each. A separate workstation stage has N0=1 Item(s), with the entire original manufacture already expanded to 10 U and no eligible native R (R=0). Its finalized vector history is 2 U and carried V=8 U at C=80 h; d=20 h posts 2 U directly (A=1.2, B=0.8) and leaves 6 U, C=60 h, with zero supplier calls for physical manufacture. These are separate stage records, not duplicate representations of one manufacture. An evidenced prospective revision C=60 to 120 h preserves native R=0.6, carried V=6 and histories. Future cohort C with Q=1 uses 30 h: native draw 0.15 leaves 0.45, carried draw 1.5 U leaves 4.5 U, both capacities become 90 h. If these stages then retire, their remaining 0.45 Item(s) and 4.5 U settle to evidenced responsible C (native contribution 22.5 U and carried 4.5 U); they are not erased or retroactively charged to A. Native history 0.2+0.2+0.15+0.45=1; expanded history 2+2+1.5+4.5=10 U. Invalid states are blocked first; valid d=0 leaves all history, capacity and remaining burden unchanged even at C=0.

A paper lot originally contained 10 kg; 2 kg were physically consumed historically, so usable opening is 8 kg. Opening manufacture states are 3 kg eligible native, 3 kg already-expanded carried with V=6 U, and 2 kg whose manufacture was already posted. Current A consumes 4 kg (1 native, 1 carried, 2 posted), and irreversibly loses 1 kg (0.5 native, 0.5 carried) to measured solid waste. Closing 3 kg = 1.5 native + 1.5 carried; 8=4+1+3. Of consumed 4 kg, 3.2 kg are delivered and 0.8 kg become waste; new waste is 1.8 kg including the unused loss. A native manufacture input is 1.5 kg; supplier S=2 kg and B_supplier=8 U gives 6 U. Carried consumption/loss posts 3 U directly and retains 3 U; posted manufacture makes zero additional calls. The two historical kilograms retain their finalized ledger; manufacture status never implies physical consumption. No lost paper is inferred to be airborne.

Waste records retain two original Q values. Old waste has Q_old=2 and openings onsite=0.2, transit=0.1, operator=0.3 kg; new A generation is 1.8 kg with Q=3. Dispatch 1.5 kg of new waste; receipt 1.2 kg consists of 0.1 old plus 1.1 new; completion 0.9 kg consists of 0.4 old plus 0.5 new. Thus onsite close=0.2+1.8-1.5=0.5 kg (old 0.2,new 0.3), transit close=0.1+1.5-1.2=0.4 kg (new), operator pending=0.3+1.2-0.9=0.6 kg (new). Each compartment closes; 0.6 old+1.8 new=0.9 completed+0.5 onsite+0.4 transit+0.6 operator. At final settlement, dispatch only the remaining onsite 0.5 kg, receive the remaining transit 0.9 kg and complete operator-pending 0.6+receipt 0.9=1.5 kg. Final all custody compartments are zero; total old completed=0.6 kg and new completed=1.8 kg. With actual dry mechanical-shredding completed-input S=3 kg and B_supplier=12 U, old treatment=2.4 U/Q_old=1.2 U per old reference; new treatment=7.2 U/Q=2.4 U per A reference. Initial A actual 0.5 kg=2 U and pending 1.3 kg forecast=5.2 U are separate; final actual 7.2 U replaces their matched scenario, not adds to it. Initial dry outputs 0.7 kg shredded paper and 0.2 kg captured fines; final extra outputs 1.1 and 0.4 kg. These sum to 2.4 kg completed input. Onward recycling/disposal is unknown and remains a declared downstream gap; no credit, yield default or air-emission claim follows.

An internal finite correction duty belongs to A/Q=3. Initial separate scenario 4 MJ is not actual. Partial actual performance meters 1 MJ and leaves a separately forecast 3 MJ; actual supplier S=10 MJ, B_supplier=20 U gives 2 U actual, 6 U pending scenario. Final actual total is 3 MJ after another metered 2 MJ; replace the matched forecast and post total actual 6 U once, or delta 4 U against prior actual 2 U. A reports 2 U per reference; it must not add initial 8 U scenario, partial scenario or a purchased support session. Work order, finite close and actual performing-resource rows remain linked. Other actual materials/assets/travel require their own resource rows; no unsupported zero is inferred. These examples test declared ledgers only; unresolved route/identity/empirical evidence prevents blanket completeness or approval claims.

An independent synthetic early-discard toner-cartridge example (not added to the paper example, and not a recipe or yield default): one whole opening cartridge contains housing 0.6 kg and original toner 0.4 kg, gross 1.0 kg. Whole manufacture N0=1 Item(s), eligible native R=1; finalized and carried manufacture are zero. Separately evidenced supplier scope covers both housing and original charge. This example explicitly adopts an evidenced candidate rule allocating whole manufacture by actual use over intended original usable charge; charge weighing alone cannot establish that causal allocation rule. A retains original Q=3. A measured 0.1 kg toner transfer to printed sheets assigns 0.1/0.4=0.25 Item(s) manufacture under that rule, leaving R=0.75; it is not an inferred air emission. Actual early discard then removes housing 0.6 kg plus residual toner 0.3 kg as gross waste 0.9 kg, leaving zero physical cartridge custody. Gross 1.0=printed toner 0.1+discarded cartridge 0.9; toner 0.4=printed 0.1+discarded residual 0.3; housing 0.6 is entirely in the discarded cartridge. Evidenced discard responsibility belongs to original A, so remaining manufacture 0.75 Item(s) settles once to A, R becomes zero and manufacture portions 0.25+0.75=1. With matched whole-cartridge supplier S=2 Item(s), B_supplier=20 U, partial-use contribution is 2.5 U and residual settlement is 7.5 U; total 10 U divided by original Q=3 once yields 10/3 U per reference. In an alternative, non-additive already-expanded history, whole manufacture was expanded to 10 U, finalized use history is 2.5 U and remaining carried V=7.5 U; actual discard posts V=7.5 U directly, leaving zero and preserving 2.5+7.5=10 U, with no new manufacture supplier call. Waste generation never calls whole manufacture again. New onsite waste 0.9 kg proves no treatment completion; any actual treatment keeps original Q through waste_custody. If the cartridge is instead returned usable, its 0.9 kg and unassigned manufacture remain traceable or transfer through evidenced paired records, never vanish. Later refill requires separate actual toner and operation-stage inputs without duplicate housing manufacture. Missing whole-product boundary, allocation linkage or responsibility remains an explicit gap; toner-only supply cannot substitute for whole manufacture.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| reference_complete | Require original finite positive Q, accepted reference_service=1 Item(s), all functional qualifiers and non-overlapping map versions. Count support is not service identity; missing service UUID remains explicit. | ghg-product-2011 |
| inventory_complete | Every actual exchange needs a specific card, process-owned protocol, measured compatible unit, finite basis and supplier support or disclosed UUID gap. Elementary species and compartment need measured/modelled species-specific evidence; neither cartridge mass balance nor electricity CO2 arithmetic proves toner/dust/refrigerant air emission. Unknown is not zero. | ghg-product-2011 |
| ledger_complete | Reject overlap among finalized/native/carried stages, repeated Q normalization, unbounded or invalid asset draws, missing stock losses, unmatched custody compartments, receipt-as-completion and unresolved final failure responsibility. Preserve historical waste Q and actual/pending duty versions. Unsupported relationships require manual review, never invented passing data. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Service input for matched qualifiers and compatible scope |
| allowed_use | Delivered cartographic service inventory for declared provider resources and finite duties |
| excluded_use | Unconditional functional equivalence, accuracy certification, publishing product or client use stage, unsupported avoided-impact claim |
| required_metadata | Twelve qualifiers, original Q, supplier S, resource ownership, versions and actual/pending state |
| required_quality_disclosure | Identity and route gaps, measured foreground coverage, scenario scope, stock/asset histories and uncertainty |
| update_trigger | Changes to sources/version, functional quality, actual technology, supplier boundary, asset capacity, waste completion or finite duties |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 explanatory notes, 30 June 2025, PDF426–428. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category, upstream-survey and publishing separation only; not LCA arithmetic or law. Complete cited pages read, checked2026-12-07. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF30,33,38,44,64–65, printed28,31,36,42,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service function, boundary/exclusion disclosure, subdivision and physical-relationship allocation principles. Detailed asset/stock/custody/duty rules are declared candidate author policy, not empirical source parameters. Carbon framework only, no whole-standard compliance or all-impact authority. Checked2026-12-07. |
