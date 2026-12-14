---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.urban-planning-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Urban planning services

## 1. Scope and Applicability

This category covers cross-provider urban planning: urban land use, site selection, control and utilization, road systems and land servicing for coordinated development; comprehensive, community and element plans for transport, utilities and other amenities; feasibility, environmental-impact and economic assessments; expert witness, policy/programme evaluation and related urban-planning advice. The functional strata are planning scale, purpose, assessment/advisory type, site/participation intensity and contracted stage; a drawing count alone cannot represent them. [un-cpc3-2025]

A contract may contain several compatible tasks; scope is the actual documented responsibility, including site work, models, consultation, review, failed alternatives, rework, delivery and finite support. A masterplan is one example, not the category limit. Rural land planning, construction-site location plans as standalone project-site master planning, architectural/landscape design, construction management and city construction/operation are separate products. Planned land area is a qualifier or evidenced causal driver, not automatically a land occupation/transformation exchange of this service. Actual provider occupation is different. This candidate uses authored ledger controls; it sets no labour, material, impact, default-life or regulatory-approval factor.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.urban-planning-services |
| classification_refs | CPC 3.0 83221 |
| covered_products | All urban planning and assessment/advisory strata described above, irrespective of brand or provider. |
| excluded_products | Rural land planning (83222); standalone construction-site master planning (83223); architecture/landscape; execution of urban development. |
| representative_product | One accepted urban community transport/utilities planning engagement with declared assessment and consultation scope; other strata remain included. |
| production_route | Brief and evidence review → field/participation → plans/models/assessment → expert advice/evaluation → delivery and finite contracted follow-up. |
| market_state | Delivered professional service with declared stage, acceptance and finite-duty status. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the specified urban planning or assessment/advisory function. |
| How much | One accepted engagement of the declared scope and complexity stratum. |
| How well | Contract deliverables, spatial/data resolution, assessment methods, consultation coverage, review/acceptance criteria and applicable evidenced jurisdiction requirements. |
| How long or cycle | Contract start to delivery, plus explicitly finite correction/hearing/retention duties and their end dates; no assumed city or intellectual-property lifetime. |
| reference_flow_link | urban_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Urban planning engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | urban function/plan/assessment/advisory stratum; geographic area and population served; transport/utilities scope; assessment methods and data/spatial resolution; stakeholder/site work; provider responsibility; stage; deliverables and acceptance; cohort original Q; contract dates; finite follow-up/retention duty and end date; actual/scenario cutoff; supplier inclusions and unresolved scope |

The count property supports units only; the urban-service flow UUID is unresolved and must not be inferred from it. Declare all qualifiers in the foreground package. Cohort Q is a finite positive count of functionally compatible accepted engagements; split heterogeneous strata before pooling. The reference output remains exactly one. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | urban_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Do not convert hectares, persons, drawings or billed hours into engagements without the contract/acceptance basis. Q>0 finite. |
| energy | analysis_power, followup_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Keep native kWh readings; E_MJ=3.6*E_kWh; integrating measured W*h/1000 yields kWh first. MJ is electricity energy, never service activity. |
| native_units | all inventory rows | Compatible measured property | row-specific native unit | Preserve mass, time, area-time, count and passenger distance; record exact supplier reference amount S in the same compatible unit, finite S>0. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted brief, inherited datasets/plans, existing office/assets/stock with original manufacture and posting histories. |
| starting_condition_role | Documented starting facts; no zero-burden assumption for existing inputs. |
| product_classification_scope | Full urban planning services including analysis and advice; only actual responsibility enters this inventory. |
| recursive_input_rule | External urban-planning subcontracts remain distinct scoped supplier inputs with verified boundary; stop recursion at a documented compatible upstream dataset, not this PCR definition. |
| upstream_dataset_requirement | Match actual geography/date/technology, scope, inclusions and non-unit S. Disclose exclusions and reject duplicate manufacture or utility inclusion. |
| disclosure | Separate completed actual inventory, pending finite duties, scenarios and city consequences; disclose gaps and cutoff. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| actual_responsibility | Include actual provider fieldwork, modelling, assessments, consultations, expert testimony, programme evaluation, travel, computing, print, space, assets and finite follow-up. Client construction/operation assessments require a separate study boundary and a method justified by their own goal and scope; an attributional method may be appropriate. Claimed avoided urban impacts or intervention consequences require a separately justified consequence/counterfactual assessment. Neither assessment belongs within the reference planning-service inventory, and neither may offset its burdens. | un-cpc3-2025; ghg-product-2011 |
| route_completeness | The cards describe conditional routes, not an exhaustive recipe. Audit actual supplier scopes and resource registers for every stratum. Add each used specific fuel, water grade, heat, printing chemical, survey consumable, transport mode, storage, waste route and elementary species separately if not included upstream. Unknown identity, amount, fate or treatment remains a gap; no zero by omission. | ghg-product-2011 |
| finite_events | Internal finite correction/retention duties are a nonexchange event register linked to actual performing resource rows, original cohort and Q. They are neither purchased support sessions nor asset-lifetime fractions. Physical archive media and actual cloud storage need their own rows if used; indefinite retention cannot be invented. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| analysis | Urban planning, feasibility, environmental and economic analysis | conditional | When the actual contract/resource exists; prove absence otherwise. | Service provision; preserve process ownership of each resource. | one reference flow |
| field | Site evidence and stakeholder participation | conditional | When the actual contract/resource exists; prove absence otherwise. | Service provision; preserve process ownership of each resource. | one reference flow |
| issue | Expert review, advice, evaluation and delivery | conditional | When the actual contract/resource exists; prove absence otherwise. | Service provision; preserve process ownership of each resource. | one reference flow |
| shared | Attributable shared workspace and reusable assets | conditional | When the actual contract/resource exists; prove absence otherwise. | Service provision; preserve process ownership of each resource. | one reference flow |
| followup | Finite contracted follow-up and retention | conditional | When the actual contract/resource exists; prove absence otherwise. | Service provision; preserve process ownership of each resource. | one reference flow |

### Process: Urban planning, feasibility, environmental and economic analysis (`analysis`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`analysis_power`)

For actual local modelling, analysis or economic/environmental assessment; exclude electricity already included in cloud or office supplier.

Mandatory quantity derivation and state restrictions: Metered modelling, GIS and assessment electricity assigned by calc_pool, converted by calc_energy, then calc_normalize.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_power`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analysis_power)
  - Upper: max(H_analysis_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for analysis_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### GIS analysis computing service, 4 vCPU and 16 GiB RAM instance (`cloud`)

Only this evidenced configuration; record storage/network inclusions, region, idle reservation and embodied hardware boundary; separate storage cards if excluded and used.

Mandatory quantity derivation and state restrictions: Actual logged instance hours attributed to cohort using calc_pool and calc_normalize; suppliers with different hardware need separate cards.

- Selected flow: GIS analysis computing service, 4 vCPU and 16 GiB RAM instance
- Flow property / unit: Instance operating time / h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cloud`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

No direct species is assumed absent. Audit actual sources: bought services contain their own downstream elementary inventory; provider direct emissions require separate measured species-specific cards, never a supplier call on the emission output.

### Process: Site evidence and stakeholder participation (`field`)

#### Inputs

##### Product flows

###### Intercity passenger rail transport service (`rail`)

Actual site surveys, public consultation or hearings by rail; air, road and accommodation require distinct actual route cards, never a rail proxy.

Mandatory quantity derivation and state restrictions: Sum actual travellers times route distance for attributable trips, then calc_pool and calc_normalize.

- Selected flow: Intercity passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Purchased urban land-use field survey service (`survey`)

Purchased field survey only; internal field staff instead use actual owned resource cards; a count does not establish comparability or service UUID.

Mandatory quantity derivation and state restrictions: Measured completed campaigns with declared area, sample points, method, team/time and deliverables; calc_normalize.

- Selected flow: Purchased urban land-use field survey service
- Flow property / unit: Survey campaign count / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_survey`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

No direct species is assumed absent. Audit actual sources: bought services contain their own downstream elementary inventory; provider direct emissions require separate measured species-specific cards, never a supplier call on the emission output.

### Process: Expert review, advice, evaluation and delivery (`issue`)

#### Inputs

##### Product flows

###### Monochrome electrophotographic A4 printing service on uncoated chemical-pulp paper (`printing`)

Purchased printing route with paper, toner and printing electricity included; it cannot also acquire separate paper manufacture. In-house printing needs separate actual paper and chemically identified toner cards.

Mandatory quantity derivation and state restrictions: Actual sheets including rejected consultation/issue copies; calc_pool then calc_normalize.

- Selected flow: Monochrome electrophotographic A4 printing service on uncoated chemical-pulp paper
- Flow property / unit: Printed sheet count / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printing`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printing)
  - Upper: max(H_printing)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for printing
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed repulping treatment service for segregated non-hazardous printed chemical-pulp paper waste (`paper_treatment`)

Conditional actual route: collection/transport separately declared; entry segregated paper at pulper, pulping/screening included, exit recovered pulp plus rejects/wastewater. No default yield or credit; actual downstream rejects/wastewater routes must be evidenced or remain explicit gaps.

Mandatory quantity derivation and state restrictions: Actual completed-input mass only under calc_waste and calc_normalize using original generating cohort Q; no receipt-only completion claim.

- Selected flow: Completed repulping treatment service for segregated non-hazardous printed chemical-pulp paper waste
- Flow property / unit: Completed waste input mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_treatment`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_treatment)
  - Upper: max(H_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Urban planning engagement (`urban_service`)

The accepted function and finite-duty status must be explicit, including partially unsettled later work.

- Selected flow: Urban planning engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_acceptance`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Segregated non-hazardous printed chemical-pulp paper waste (`waste_paper`)

Includes actual rejected or unused irreversible paper loss; hazard status and ink composition need evidence. Other chemistry requires distinct waste and treatment cards.

Mandatory quantity derivation and state restrictions: Measured generated mass by lot and original generating cohort; calc_stock then calc_waste and calc_normalize. This is generation, not completed treatment.

- Selected flow: Segregated non-hazardous printed chemical-pulp paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste_paper`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

No direct species is assumed absent. Audit actual sources: bought services contain their own downstream elementary inventory; provider direct emissions require separate measured species-specific cards, never a supplier call on the emission output.

### Process: Attributable shared workspace and reusable assets (`shared`)

#### Inputs

##### Product flows

###### Desktop computer including tower, display, keyboard and mouse (`desktop`)

Actual provider-owned reusable desktop; match CPU, RAM, storage, included components and manufacture stage. Shared displays or servers need separate actual asset cards.

Mandatory quantity derivation and state restrictions: Only unexpanded manufacture-eligible draw N_draw from calc_asset can call a compatible manufacture supplier. Previously posted stages have no supplier call; carried vector V_draw is posted directly.

- Selected flow: Desktop computer including tower, display, keyboard and mouse
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_desktop`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Serviced office workspace occupancy service (`office`)

Only evidenced supplier boundary: record included building manufacture, HVAC, water, lighting and treatment. Excluded actual utilities need specific cards; unknown boundary blocks a complete result. No automatic planned-city/building footprint.

Mandatory quantity derivation and state restrictions: Actual occupied floor area times occupied/reserved attributable hours; allocate residual common pool before calc_normalize.

- Selected flow: Serviced office workspace occupancy service
- Flow property / unit: Area-time / m2*h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_office`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office)
  - Upper: max(H_office)
  - Unit: m2*h
  - Basis: Per reference flow, independently screened by qa_matched_records for office
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

No direct species is assumed absent. Audit actual sources: bought services contain their own downstream elementary inventory; provider direct emissions require separate measured species-specific cards, never a supplier call on the emission output.

### Process: Finite contracted follow-up and retention (`followup`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`followup_power`)

Actual finite contracted duties only; future unsettled work is separately versioned scenario, not completed inventory or perpetual amortisation.

Mandatory quantity derivation and state restrictions: Actual internal correction, hearing response and retention electricity linked to finite events; calc_energy then calc_events and calc_normalize using original Q.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_power`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_power)
  - Upper: max(H_followup_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

No direct species is assumed absent. Audit actual sources: bought services contain their own downstream elementary inventory; provider direct emissions require separate measured species-specific cards, never a supplier call on the emission output.

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| subdivide_first | Subdivide actual functions, stages and provider resources first. Shared pools allocate only residual quantities using evidenced causal drivers; area alone is not a default. For each positive pool all drivers are finite nonnegative with a finite positive sum; known zero bypasses division, unknown is not zero. Include failed alternatives, rework and idle capacity; assign them to actual responsible accepted cohorts or report unresolved responsibility. A zero-output task is never a final burden sink. | ghg-product-2011 |
| manufacture_states | For each original manufacturing stage distinguish mutually exclusive states: already finalized/posted, unexpanded native-eligible, or expanded carried vector. Stock/asset physical movement never re-calls manufacture for posted or carried portions. Only allocated upstream product/service INPUT q_native calls a compatible supplier q_native/S. Elementary and waste generation outputs call zero suppliers; completed treatment is its own specific input. Allocate native quantities and carried vectors before expansion, then normalize once by original Q. | ghg-product-2011 |
| conserved_asset | Track original physical N0, remaining R (0<=R<=N0), all phase histories and finite signed environmental vector separately. Validate physical operands before any zero bypass. With R>0 require finite C>0 and 0<=d<=C; draw N_draw=R*d/C and V_draw=V_remaining*d/C. Update remaining R and vector by subtraction and C by d, preserving original history. With R=0 and exhausted vector use zero without 0/0. Zero capacity with remaining burden blocks draw: evidence a prospective revision preserving remaining burden or settle retirement residual to actual responsible beneficiaries. Never rewrite prior allocations or move residual into an unassigned sink. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_analysis_power | analysis | Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` | primary log plus reconciliation | meter start/end; timestamps; GIS/model runs; power W; active h; shared meter pool; all beneficiaries and driver h; supplier inclusions | Read calibrated submeter; if unavailable integrate measured power by run and reconcile facility total. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | MJ | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_cloud | analysis | GIS analysis computing service, 4 vCPU and 16 GiB RAM instance | primary log plus reconciliation | instance ID; vCPU4; RAM16GiB; region; start/stop; billable h; task/cohort; idle h; included storage GiB; network GB; supplier S | Reconcile API usage logs and bill against model-job IDs; do not convert money or file size directly to hours. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | h | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_rail | field | Intercity passenger rail transport service | primary log plus reconciliation | ticket; traveller count; origin/destination; distance km; class; dates; trip purpose; shared beneficiaries; cancellations; supplier S/inclusions | Match attended field/hearing itinerary to tickets and operator distance; exclude untravelled bookings. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | passenger-km | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_survey | field | Purchased urban land-use field survey service | primary log plus reconciliation | contract; campaign ID; area; sample count; equipment; travel/resources included; dates; completed report; supplier S | Inspect signed survey completion and spatial sample log; reconcile included transport and equipment to prevent overlap. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | Item(s) | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_printing | issue | Monochrome electrophotographic A4 printing service on uncoated chemical-pulp paper | primary log plus reconciliation | job ID; A4 sheets; simplex/duplex; gram weight; paper grade; toner technology; reject sheets; contractor inclusions; delivered/unused stocks; S; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Reconcile print counter, delivered batches, reject bin and contractor invoice; weigh waste independently, never assume grams per sheet. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | Item(s) | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_desktop | shared | Desktop computer including tower, display, keyboard and mouse | primary log plus reconciliation | asset ID; CPU; RAM; storage; tower/display/peripherals; original N0; R; original stages; manufacture supplier; posted history; carried vector; original capacity; phase remaining C; draw d; all beneficiaries; retirement | Read asset register, actual measured use and original manufacturing receipts; preserve each stage history, capacity revision and residual settlement. No assumed lifetime. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | Item(s) | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_office | shared | Serviced office workspace occupancy service | primary log plus reconciliation | space ID; area m2; occupied/reserved h; interval; all projects; failed/idle purpose; rent inclusions; HVAC/water/building manufacture boundary; shared meter exclusions; supplier S | Use floor plan and occupancy/booking records with actual supplier scope schedule; reconcile meter invoices against included supply. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | m2*h | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_followup_power | followup | Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` | primary log plus reconciliation | event ID; original cohort; original Q; duty/end date; actual staff task; meter readings; W; h; forecast version; actual replacement key; pending remainder | Match event work log to internal device meter and original contract; settle actual resource records once against exact forecast keys. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | MJ | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_paper_treatment | issue | Completed repulping treatment service for segregated non-hazardous printed chemical-pulp paper waste | primary log plus reconciliation | waste lot; generating cohort/Q; storage balances; dispatch kg; receipt kg; completed-input kg; date; operator; pulper route; transport inclusions; pulp/reject/wastewater outputs; pending kg; scenario key; S | Weigh each custody movement; require operator completion record and mass balance; receipt alone stays pending and does not invoke a completed-input supplier. Mandatory aggregation derivation: attribute before expansion; sum once; per reference flow using original Q; preserve source-unit subtotals | kg | each event and monthly close | full contract, original history and finite-duty interval | actual provider and declared supplier sites | per reference flow | source records, scope/inclusion reconciliation, missingness and uncertainty |
| cp_acceptance | issue | Reference output and original cohort | contract/acceptance register | contract ID; functional stratum; original Q; accepted deliverables; dates; finite duties/end dates; rejected outputs; responsible cohort | Inspect signed brief and acceptance; group compatible functions only; freeze Q for later work. | Item(s) | each acceptance | entire contract and finite follow-up | provider/client boundary | Q accepted engagements; per reference flow output 1 Item(s) | signed acceptance and unresolved obligations |
| cp_waste_paper | issue | Generated printed paper waste | stock and custody mass ledger | original paper stock quantity/unit and manufacturing states; opening/purchases/consumed/irreversible unused loss/closing mass; old posted portions; carried vector; original lot and generating cohort/Q; interval t0/t1; material state and unit; opening/closing on-site kg; generated kg; origin dispatch kg/date; opening/closing in-transit kg; operator receipt kg/date; opening/closing operator-pending kg; completed-input kg/date; operator return dispatch kg/date; origin return receipt kg/date; other precompletion outward transfer kg/date/destination; documented losses kg and fate/gap; paired transfer IDs; treatment scenario/actual version; contamination | Calibrated scale and custody documents; reconcile stock loss separately from air fate and from completed treatment. Reconcile all three interval custody balances in calc_waste; pair return/reject transfers and preserve the original generating cohort/Q through later settlement. Mandatory aggregation derivation: calc_stock and calc_waste; keep historical Q; per reference flow | kg | each lot and closing interval | original stock history to treatment settlement | office, printer and actual operator | per reference flow | weighing calibration, paired transfers and unresolved fate register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool | all inventory rows | For residual native pool q_pool assign q_j=q_pool*d_j/sum(d_all); each driver finite>=0 and positive pool denominator finite>0; zero known pool bypasses division. Trace failed/rework/idle responsibilities to actual cohorts before summing. | q_pool; d_all; cp_acceptance | q_j | ghg-product-2011 |
| calc_energy | analysis_power, followup_power | E_kWh=sum(W*h)/1000 or meter difference; E_MJ=3.6*E_kWh; never add both estimates for the same interval. | W; h; cp_analysis_power; cp_followup_power | E_MJ | ghg-product-2011 |
| calc_asset | desktop | Validate N0,R,C,d and stage history; native unexpanded N_draw=R*d/C or carried V_draw=V_remaining*d/C, mutually exclusive per stage. Preserve posted history; subtract each draw from its original remaining ledger and settle retirement residual to responsible cohorts. | N0; R; C; d; V_remaining; cp_desktop | N_draw; V_draw | ghg-product-2011 |
| calc_stock | waste_paper, printing | Use the complete transfer equation below separately by physical identity and unit; loss reaches generating cohort even unused. Manufacture already posted is not re-expanded; carried vector share posts once; only unexpanded eligible acquisition can call supplier. Loss is not automatically an air emission. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | cp_printing; cp_waste_paper; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | stock and manufacture-state balances | ghg-product-2011 |
| calc_waste | waste_paper, paper_treatment | For each original generating lot and one common accounting interval [t0,t1], use mutually exclusive finite nonnegative quantities on the same material/measurement basis. Reconcile opening_storage+generation+return_receipt=dispatch+closing_storage+storage_transfer_out+storage_loss; opening_in_transit+dispatch+operator_return_dispatch=receipt+return_receipt+closing_in_transit+transit_transfer_out+transit_loss; opening_at_operator+receipt=completed_input+operator_return_dispatch+closing_pending+operator_transfer_out+operator_loss. Opening and closing terms are stocks at t0 and t1; generation, dispatch, receipt, return and loss terms are flows during that interval. In-transit stock includes outward and return journeys; operator_return_dispatch and return_receipt are separately dated paired legs, not assumed simultaneous. Record each actual branch with unique transfer IDs, quantities, dates, endpoints and original generating cohort/Q; outward transfers retain that responsibility at the destination. operator_transfer_out means rejected or otherwise transferred material before completion, not outputs from already completed treatment. Reconcile those completed-treatment outputs separately. A branch is zero only with evidence of nonoccurrence; unexplained residuals remain unresolved and prevent a closure claim. Documented physical loss needs an evidenced destination or an explicit fate gap, never an assumed air emission. Cumulative totals may be derived only by summing nonoverlapping interval flows, preserving opening/closing stocks and matched transfer legs; do not add repeated custody snapshots or cumulative completions. Retain original generating responsibility and Q, including historical stored waste. Use actual completed-input supplier S, never receipt-only basis. Reconcile included operator outputs without default yields or credits. Actual treatment replaces the same-key scenario once, never adds; keep remaining pending material separate. | cp_waste_paper; cp_paper_treatment | completed input; pending balances | ghg-product-2011 |
| calc_events | followup_power | For finite event e bind original cohort/Q, duty interval, resource row/protocol and actual/scenario version. Partial actual replaces only matched forecast part once; retain separately labelled pending remainder. Final actual replaces remainder; never recalculate old events with new Q or amortise over asset/city life. | event IDs; cp_followup_power; cp_acceptance | actual and pending event records | ghg-product-2011 |
| calc_expand | all inventory rows | After attribution, upstream eligible product/service INPUT q_native uses multiplier q_native/S for compatible finite S>0. Multiply the supplier inventory once. Post finite signed carried environmental vector directly in its own components/units, without supplier calls. Waste generation, elementary outputs, reference service and already posted movements have zero supplier calls. | q_native; S; carried vector; supplier scope | cohort environmental inventory | ghg-product-2011 |
| calc_normalize | all inventory rows | For original cohort Q>0 finite, divide attributed native exchanges and separately expanded/carried environmental inventory by Q exactly once; reference output is 1 Item(s). Do not divide supplier multiplier by Q twice. | Q; cp_acceptance; attributed quantities | per reference flow | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| scope | all inventory rows | Disclose each functional stratum, actual responsibility, supplier inclusion, missing cards/identities, time/geography and uncertainty. Do not claim complete LCA from a carbon standard. | Contract, maps, assessment workpapers and scope matrix |
| records | all inventory rows | Every actual/scenario amount has an owned protocol, native unit, measurement/calibration, cutoff and original cohort/Q; errors and missing fates remain explicit. | Immutable source records, balances, event/version and asset ledgers |

### Synthetic non-unit example (illustration only; not defaults)

Synthetic original cohort A has Q=2 compatible accepted urban community planning engagements and B has Q=3. In a shared 120 kWh analysis pool, directly identified A uses 40, B uses 30; residual 50 contains 20 failed/rework and 30 idle kWh. Documented responsibility drivers A=2,B=3 allocate residual 20 and 30. A=60,B=60; 60+60=120. The zero-output failed task receives no final sink. A electricity is 216 MJ; compatible supplier S=18 MJ gives 12 calls per cohort, 6 per reference flow. B likewise 216 MJ/18=12 calls, then /3=4. No emission or waste output is expanded. A cloud=10 instance-h with supplier S=2 h gives 5 calls, then /2=2.5. A rail=180 passenger-km with S=60 gives 3 calls, then /2=1.5. A purchased survey=2 campaigns with S=2 campaigns gives 1 call, then /2=0.5; scope compatibility must be established, not inferred from count.

A desktop has N0=1 physical item. Original non-overlapping manufacture stages: the tower/assembly stage has prior finalized 0.2 and native-eligible R=0.8 desktop equivalents; the separate display/keyboard/mouse manufacture stage is represented only by an expanded carried vector, with original vector (100,-4), prior posted (20,-0.8), remaining (80,-3.2) with components (kg fossil CO2 to air, kg CH4 to air), under the adopted supplier signed-accounting convention; a negative vector component is not a negative physical stock or inferred local air fate. At finite remaining C=80 h, phase uses A=20 h, B=20 h; draws are 0.2 item and vector (20,-0.8) for each, leaving R=0.4, vector (40,-1.6), C=40. Prospective evidenced revision changes remaining C from40 to80 h, preserving all remaining burden and history. Next A=40 h draws0.2 and(20,-0.8), leaving R=0.2, vector(20,-0.8), C=40. Retirement assigns remaining0.2 and(20,-0.8) to documented responsible B. Native history0.2+A0.4+B0.4=1; vector history(20,-0.8)+A(40,-1.6)+B(40,-1.6)=(100,-4). Native supplier S=2 matching desktop equivalents covers ONLY the tower/assembly manufacture stage and excludes the carried display/keyboard/mouse stage; it never supplies complete desktop manufacture. This gives A0.4/2=0.2 calls, then /Q_A=0.1; carried A vector posts directly then /2=(20,-0.8); it never calls manufacture. Neither item mass nor lifetime is invented.

A printed paper stock lot opens at10 kg, no new purchase. At original acquisition, its manufacture vector (50,-2), in the same declared component units, was already finalized to cohort A with original Q_A=2 and remains in A's final environmental history (25,-1) per reference flow. This lot has zero remaining unexpanded manufacture and zero carried manufacturing vector; later stock movement makes zero manufacture supplier calls. Actual use6, irreversible unused loss1, closing3 kg:10=6+1+3. Of used6, five are delivered and one becomes waste; waste generation is1+1=2 kg. The five delivered, two waste and three closing kg total10; no repeated manufacture for any part. The waste remains a material waste, not air. Waste custody: A opening stored0+generation2=dispatch1.5+closing0.5; dispatch1.5=receipt1.5; receipt1.5=completed1+operator-pending0.5. Historical generating Q_A=2 applies to all parts, even future treatment. The actual completed1 kg repulping input uses matching S=2 kg completed-input, multiplier0.5 per cohort and0.25 per reference; waste output2 kg calls no supplier. A forecast2 kg treatment is replaced by actual1 plus separately pending scenario1 (stored0.5+operator0.5), never actual1+forecast2. All unmentioned first-interval opening transit/operator stocks, return branches, outward transfers and losses are set to zero in this synthetic example; actual studies require evidence of nonoccurrence for zero branches. In the next interval, generation=0, opening_storage=0.5, dispatch=receipt=0.5, closing_storage=0; opening_in_transit=closing_in_transit=0; opening_at_operator=0.5, completed_input=1, closing_pending=0, with return/transfer/loss branches zero. Thus 0.5+0=0.5+0, 0+0.5=0.5+0 and 0.5+0.5=1+0. The next interval adds1/S=0.5 supplier units per cohort,0.25 per reference at original Q_A=2. Final cumulative actual2 replaces the entire forecast, with total multiplier1 per cohort,0.5 per reference; prior cumulative actual1 is not added again. Operator pulp/reject/wastewater mass and downstream fates are unknown here: explicit synthetic scope gaps, not false mass closure or credits.

A finite internal correction event originally forecast6 kWh (four plus two) under followup_power/cp_followup_power, original Q_A=2. First actual part4 replaces matching forecast4: actual4 and pending2, not10. Final second actual3 replaces forecast2: final actual7 kWh=25.2 MJ, supplier S=18 MJ gives1.4 calls per cohort,0.7 per reference. Native final7, initial forecast6 and actual delta+1 reconcile; the old forecast is not added. No support-session input or lifetime fraction substitutes for the performing electricity. Additional actual staff travel/space uses their own protocols. These synthetic data demonstrate arithmetic only; unresolved service/supplier identities, actual survey conditions and downstream waste routes still prevent a complete claim.


### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| reference_qualifiers | Require declared accepted function, compatible strata, original finite positive Q, dates and duty endpoints. No title/count-only comparability or regulatory compliance inference. | un-cpc3-2025; ghg-product-2011 |
| balances | Check all stock/asset phase and custody balances, finite physical operands and signed vector conservation; unknown is not zero. Block overdraw, C=0 with remaining burden, missing retirement responsibility and final failure sinks. | ghg-product-2011 |
| once_only | Check owned protocols, units, supplier S>0/boundary, input-only eligibility, manufacture state exclusion, allocation-before-expansion and single Q normalization. Match actual/scenario replacements and original cohort; receipt-only treatment is pending. Disclose all skipped/gap scope and prohibit complete claims until resolved. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Declared-scope service provision inventory. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible declared urban-planning stratum as a scoped supplier, with limitations and original evidence preserved. |
| excluded_use | Unqualified comparison of different functions; city construction footprint; avoided-impact credit; current legal approval; whole-service completeness with pending gaps. |
| required_metadata | Function, scale, plan/assessment/advice type, geography, resolution, stakeholders, stage, responsibility, Q, dates, finite events, source/asset/stock histories, supplier scope and cutoff. |
| required_quality_disclosure | Unresolved UUIDs, missing routes/measurements, actual/pending/scenario separation, uncertainty, allocation rationale and methodological candidate extensions. |
| update_trigger | Scope/acceptance changes, new actual event/treatment, prospective asset revision, supplier scope change or resolved identity gap; preserve prior histories and version replacements. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 explanatory notes (30 June 2025), PDF pp.419–421; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full 832/8322/83221 scope and adjacent 83222/83223/8323 boundaries only; classification is not current law, service factor or default resource recipe. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Carbon-method support for magnitude/duration/quality, transparent attributable boundaries and allocation hierarchy. This PCR authors the service-cohort, stock, asset and event ledgers; these are candidate extensions, not verbatim standard prescriptions or all-impact completeness proof. |
