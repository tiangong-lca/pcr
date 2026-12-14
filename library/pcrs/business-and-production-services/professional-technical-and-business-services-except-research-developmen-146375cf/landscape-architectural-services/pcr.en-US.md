---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.landscape-architectural-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Landscape architectural services

## 1. Scope and Applicability

This category covers qualified landscape architectural responsibility across providers and project scales: designs and construction documents, plans, studies and related project services. Residential strata include single-family, multifamily and subdivisions. Nonresidential strata include corporate, hotel/convention/stadium/arena, education, healthcare, penal and other projects. Recreation/open-space strata include city centres/public squares, non-building recreational facilities, parks/natural areas, transport corridors, resorts and other open space. Scope includes contracted terrain clearing/grading plans, drainage, erosion/sediment control, retaining walls, outdoor sprinklers, lighting, signage, trails/paths and accessibility. These functions are not limited to planting or garden maintenance. [un-cpc-2025]

Project-bundled landscape advice belongs here; independent advice/testimony is distinct (83231). Urban/rural planning, site master planning, building architecture, distinct engineering services and actual landscape construction/maintenance require their own boundaries. A purchased service is not assumed to contain all these disciplines. Describe individually supplied versus bundled phases and actual professional responsibility. Contracted site visits, surveys, soil tests, models/mock-ups and implementation/commissioning assistance are included as actually performed. The conditional cards below illustrate resources, not a universal recipe or a category ceiling. All quantities require foreground evidence; no default site area, equipment mass, service life, yield or chemical composition is imposed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.landscape-architectural-services |
| classification_refs | CPC 3.0: 83232; `un-cpc-2025` |
| covered_products | Project-specific landscape architectural designs, construction documents, plans, studies and bundled advice across residential, nonresidential and recreation/open-space strata. |
| excluded_products | Independent advice/testimony; distinct urban/rural/site master planning or building/engineering commissions; construction, garden maintenance and client landscape operation. |
| representative_product | One accepted commission for landscape design of a specified park, with documented phase and scope; illustrative only. |
| production_route | Brief/site evidence → terrain, drainage and access/landscape design → coordinated documents/model where contracted → acceptance → finite follow-up and closure. |
| market_state | Professionally delivered, individually specified or bundled commission; digital/paper/model delivery declared. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the specified landscape architectural design responsibility. |
| How much | One documented accepted commission unit, not a hectare, drawing or client asset. |
| How well | Agreed design systems, professional competence, accuracy, phase/deliverables and acceptance criteria; legal requirements declared for actual place/date without assuming contemporary compliance from CPC. |
| How long or cycle | From original brief to accepted delivery and finite dated contractual clarification/retention/closure duties; no universal landscape lifetime. |
| reference_flow_link | `landscape_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Landscape architectural service, specified accepted commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | provider; original cohort and Q; commission unit; project stratum; site boundary/area; phase and deliverables; terrain/drainage/erosion/retaining/sprinkler/access scope; accuracy/acceptance; start/end; finite duties; own versus purchased work; supplier coverage; stock/asset histories; exclusions and pending routes |

The service flow UUID is unresolved; count support establishes a unit only. Missing qualifiers or unverified service identity prevent a complete dataset claim.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | `landscape_service` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference=1; collect finite Q>0 identical accepted commission units; sum attributable native quantities/allocated vectors and divide by original Q once. Site area and client lifespan qualify service, not replace Q. |
| m_power | `site_power`; `design_power`; `follow_power` | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh*3.6=MJ; measured W*h/1000=kWh before multiplication by3.6. Keep intervals, parent-meter reconciliation and supplier boundaries. |
| m_native | all conditional inputs | Actual physical/activity property | Declared native unit | Do not convert mass, passenger-km, GB-month or Item(s) to service count without an explicit measured relation. S must match the native unit and function; signed vectors preserve component units separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original contract/site records plus opening material stocks, reusable resources and historical postings; identify unresolved initial conditions. |
| starting_condition_role | Collection boundary declaration, not a burden-free reset. |
| product_classification_scope | Complete cross-provider category described in section1; preserve actual functional stratum and responsibility. |
| recursive_input_rule | Subcontracted landscape design is a qualified upstream input at declared accepted scope; do not recursively repeat the same work, manufacture or included resources. |
| upstream_dataset_requirement | Verified identity, compatible function/technology/place/time, positive reference S and explicit inclusions; otherwise unresolved. |
| disclosure | Actual/scenario/pending; own/purchased; excluded client lifecycle; stock/asset/event histories; allocation and downstream route gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all processes | The service boundary includes attributed briefing, design, field/laboratory/model work, delivery, rework, responsible failure/idle resources, finite contractual follow-up and relevant upstream inputs. Screen actual office heat, cooling/refrigerants, travel, utilities, sampling containers, chemicals, model materials, waste and retained records. Add an atomic card and process-owned protocol for each actual omitted exchange, or disclose the exact gap. No unknown is zero; each elementary species/compartment requires its own measured or modelled basis. | `un-cpc-2025`; `ghg-product-2011` |
| b_client | client and service separation | Landscape construction, plant growth, irrigation operation, future maintenance and ecological/user benefits are not automatically the consultant service footprint. A separate client landscape study uses its own goal/scope-appropriate methodology; avoided impact/intervention claims require a justified counterfactual/consequence assessment. No hypothetical carbon sequestration, water saving or habitat credit offsets this service. | `ghg-product-2011` |
| b_expand | supplier and exchange boundaries | Only eligible unexpanded upstream product/service INPUT quantities q_native may call a compatible supplier q_native/S, where finite S>0 has the same unit, function, technology and boundary. Allocate before expansion, then normalize once by original Q>0. Keep native exchange quantities, supplier reference S and expanded environmental vectors distinct. Reference output is exactly 1; waste generation and direct elementary outputs make zero supplier calls. Actual waste treatment is a separate route-specific service input. Match included energy, assets, reagents, transport and waste to prevent overlaps. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_site | Site evidence and investigation | conditional | Contracted site investigation/visits/tests, own or purchased | supporting | Allocated resources per original Q; output at p_design=1 Item(s) |
| p_design | Landscape design and accepted delivery | required | Actual contracted phases and deliverables | foreground | Allocated resources per original Q; output at p_design=1 Item(s) |
| p_follow | Finite clarification and record retention | conditional | Finite duties in original contract | supporting | Allocated resources per original Q; output at p_design=1 Item(s) |
| p_close | Waste custody and evidenced treatment | conditional | Actual generated waste and compatible route completion | supporting | Allocated resources per original Q; output at p_design=1 Item(s) |

### Process: Site evidence and investigation (`p_site`)

#### Inputs

##### Product flows

###### Topographic survey of the specified landscape site (`topographic_survey`)

Reconcile survey acceptance and georeferenced deliverables to supplier campaign records; exclude own duplicated equipment/operation where supplied.

- Selected flow: Topographic survey of the specified landscape site
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Accepted survey campaigns assigned to the original cohort / Q; supplier S must use the same extent, accuracy, deliverables and inclusions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_topographic_survey`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_topographic_survey)
  - Upper: max(H_topographic_survey)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for topographic_survey
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laboratory soil pH determination by the specified water-extraction method (`soil_ph_test`)

Trace chain of custody, test reports and method-specific supplier boundary; disclose preparation, containers, water, reagents, equipment, wastewater and residue coverage. Actual additional tests require distinct cards.

- Selected flow: Laboratory soil pH determination by the specified water-extraction method
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Completed sample determinations / Q, only when contracted; specify soil matrix and method. Match S to completed determinations, not sample delivery or an invoice alone.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_soil_ph_test`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_ph_test)
  - Upper: max(H_soil_ph_test)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_ph_test
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Intercity passenger rail transport (`site_rail`)

Reconcile used tickets, passenger roster, origin/destination and actual route distances; fees or cancelled tickets alone do not establish transport. Match operator infrastructure and energy coverage to avoid duplicates.

- Selected flow: Intercity passenger rail transport
- Flow property / unit: Passenger transport activity / passenger-km
- Amount rule: Actual passengers times travelled route km assigned to site visits / Q; absent journeys are evidenced separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_rail`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_site_rail)
  - Upper: max(H_site_rail)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for site_rail
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Survey-grade GNSS receiver, specified model and included components (`gnss_manufacture`)

Read acquisition/component histories and receiver session logs; separate batteries, controller and antenna inclusions, electricity and repairs; no arbitrary mass or lifetime.

- Selected flow: Survey-grade GNSS receiver, specified model and included components
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible unexpanded receiver manufacture draw R*d/C / Q under a_assets; already-posted/carried physical use makes zero new manufacture calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gnss_manufacture`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gnss_manufacture)
  - Upper: max(H_gnss_manufacture)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for gnss_manufacture
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`site_power`)

Use calibrated submeter differences or measured power-time integration W*h/1000; reconcile charging losses within declared boundary and parent meter, never infer a generation mix.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated own site equipment charging and operation kWh*3.6 / Q; exclude electricity included in purchased survey/test suppliers.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_site_power)
  - Upper: max(H_site_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for site_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Landscape design and accepted delivery (`p_design`)

#### Inputs

##### Product flows

###### Alternating current (`design_power`)

Reconcile calibrated workstation/printer/model-printer submeter intervals and parent bills; residual shared operation requires evidenced drivers across all beneficiaries.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated design, drawing, model fabrication and included office operation kWh*3.6 / Q, including responsible rework/idle; separate site_power and follow_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_design_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_power)
  - Upper: max(H_design_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer, specified configuration and included components (`desktop_manufacture`)

Audit original configuration/component acquisition, stage postings and job hours; match supplier CPU, memory, storage, graphics, enclosure and peripheral boundary.

Mandatory asset derivation and state restrictions: Eligible unexpanded manufacture draw assigned to design, rework, idle and finite follow-up / Q under a_assets; carried V is directly posted once instead.

- Selected flow: Desktop computer, specified configuration and included components
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible unexpanded native manufacturing equivalent N_draw divided once by original finite positive homogeneous Q, in the declared item-count unit. Derive N_draw under every mandatory asset-phase/history rule; N_draw=0 for finalized or carried-vector-only portions. Post carried vectors separately by coordinate/original Q, never as this scalar exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_manufacture`
- Sources: `ghg-product-2011`

###### Uncoated woodfree printing paper, specified grade (`drawing_paper`)

Weigh lots/issues or verify sheet count*area*measured grammage with g-to-kg conversion; reconcile stock and printed/spoiled/unused waste. Woodfree denotes chemical-pulp-based grade, without a default composition.

- Selected flow: Uncoated woodfree printing paper, specified grade
- Flow property / unit: Mass / kg
- Amount rule: Original-lot eligible unexpanded manufacture for paper used plus irreversible unused loss / Q under a_stocks; distinguish physical issue from manufacture already posted/carried.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drawing_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drawing_paper)
  - Upper: max(H_drawing_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for drawing_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black electrophotographic toner powder, specified formulation (`black_toner`)

Use calibrated powder mass or supplier replenishment/depletion records linked to print jobs; reconcile recovered powder and cartridge inclusion; no assumed pages-to-mass factor.

- Selected flow: Black electrophotographic toner powder, specified formulation
- Flow property / unit: Mass / kg
- Amount rule: Net powder depletion and attributable irreversible stock loss / Q under a_stocks; distinguish hardware, recovered powder, deposited powder and waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_black_toner`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_black_toner)
  - Upper: max(H_black_toner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for black_toner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polylactic acid 3D-printing filament, specified grade (`pla_filament`)

Weigh spool opening, additions, final spool, delivered model, supports and failures with calibrated scales; do not substitute a generic plastic or declare universal model making.

- Selected flow: Polylactic acid 3D-printing filament, specified grade
- Flow property / unit: Mass / kg
- Amount rule: Eligible unexpanded PLA manufacture for commission model material and irreversible unused loss / Q; record supports/failed prints and retained delivered model separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pla_filament`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Landscape architectural service, specified accepted commission (`landscape_service`)

Reconcile contract, plan/document issue register and acceptance; specify functional stratum, site, phases, design systems, deliverables, dates and finite duties. Revisions are not additional accepted commissions.

- Selected flow: Landscape architectural service, specified accepted commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: 1 (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_landscape_service`
- Sources: `ghg-product-2011`; `un-cpc-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Segregated uncoated printing-paper waste (`paper_waste`)

Link waste weights/grade to generating print or stock-loss records; distinguish stored, dispatched, in transit, received-pending and completed input; treatment is paper_sorting when evidenced.

- Selected flow: Segregated uncoated printing-paper waste
- Flow property / unit: Mass / kg
- Amount rule: Weighed generated compatible paper waste / original Q, including spoiled prints and irreversible unused stock loss. This output makes zero supplier calls.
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

###### Segregated solid polylactic acid print scrap (`pla_waste`)

Reconcile calibrated scrap weights with filament/model mass ledger and custody IDs; no inferred composting, degradation, air fate or default recovery yield.

- Selected flow: Segregated solid polylactic acid print scrap
- Flow property / unit: Mass / kg
- Amount rule: Actual PLA supports/failed prints plus irreversible unused filament loss / original Q; retained delivered models are separate physical output content, not immediate scrap. Zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pla_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pla_waste)
  - Upper: max(H_pla_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pla_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite clarification and record retention (`p_follow`)

#### Inputs

##### Product flows

###### Alternating current (`follow_power`)

Use actual performing workstation session and calibrated submeter records; reconcile asset hours under desktop_manufacture, and exclude design_power overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal finite clarification/correction power kWh*3.6 / original Q, linked to cp_events; replace matched forecast once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_follow_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_follow_power)
  - Upper: max(H_follow_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for follow_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Managed digital file storage, specified redundancy and region (`archive_storage`)

Reconcile provider object/version usage records, byte/GB definition, month convention, replica and backup inclusions and deletion; no perpetual copyright or landscape lifetime denominator.

- Selected flow: Managed digital file storage, specified redundancy and region
- Flow property / unit: Data storage activity / GB-month
- Amount rule: Integrated actual retained GB-month / original Q through finite contracted end date; separately report pending scenario.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_archive_storage`
- Sources: `ghg-product-2011`

### Process: Waste custody and evidenced treatment (`p_close`)

#### Inputs

##### Product flows

###### Dry mechanical sorting and baling of segregated uncoated printing-paper waste (`paper_sorting`)

Verify completed batch/operator weigh records: entry is compatible waste at dry sorting line, exit is paper bales and segregated rejects. Transport, pulping and reject disposal need separate evidenced coverage/routes or explicit gaps; no credit/default yield.

- Selected flow: Dry mechanical sorting and baling of segregated uncoated printing-paper waste
- Flow property / unit: Mass / kg
- Amount rule: Compatible completed sorting-line input kg / original generating Q; supplier S must be completed-input kg at the same entry/exit boundary.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_sorting`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_sorting)
  - Upper: max(H_paper_sorting)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_sorting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dry mechanical shredding of segregated solid polylactic acid print scrap (`pla_shredding`)

Verify operator completed-batch records: entry is identified solid PLA scrap at shredder, exit is collected granulate and measured rejects/dust. Remelting/composting/disposal and transport are outside this card unless supplier explicitly matches; disclose missing fates, no substitution credit.

- Selected flow: Dry mechanical shredding of segregated solid polylactic acid print scrap
- Flow property / unit: Mass / kg
- Amount rule: Compatible completed shredder input kg / original generating Q; received-only or booked mass is not completed input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pla_shredding`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pla_shredding)
  - Upper: max(H_pla_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pla_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_shared | shared and failed work | Subdivide direct jobs first. Allocate remaining shared pools with causal measured drivers covering all beneficiaries, including actual rework, failed/cancelled work, standby and idle responsibilities. Positive pools require finite nonnegative drivers and a finite positive denominator; an evidenced zero pool bypasses division, unknown does not. Final failure/idle burdens reach actual responsible accepted output cohorts and original Q, or remain an explicit unresolved gap. Do not use a zero-output holding account as a final sink. Area, fee, drawing count or staff hours are not universal burden drivers. | `ghg-product-2011` |
| a_assets | `gnss_manufacture`; `desktop_manufacture` | For every manufacture stage/portion retain original N0 and mutually exclusive finalized, eligible unexpanded native, or expanded carried-vector status. Asset ledger records original postings, remaining eligible R or finite signed environmental vector V, phase remaining capacity C, actual draw d, beneficiaries and retirement. Validate finite nonnegative N0,R,C,d, 0<=R<=N0 and 0<=d<=C before any zero bypass. Valid zero remaining burden posts zero without 0/0; physical capacity constraints still apply. Nonzero draws require C>0: draw=R*d/C or V*d/C, never both for one portion. Decrement burden and capacity. Include failed/rework/idle and finite follow-up beneficiaries. Revise only prospective C with evidence while conserving remaining burden and immutable history. C=0 with burden remaining blocks drawing until evidenced revision or retirement settlement. Assign retirement residual once to evidenced original beneficiaries and their Q, otherwise disclose a gap. Already-posted/carried physical moves make zero new manufacture calls; carried vector is posted directly once. | `ghg-product-2011` |
| a_stocks | `drawing_paper`; `black_toner`; `pla_filament` | Stock ledger preserves original lot N0, prior physically consumed/lost quantity, opening physical stock, current use/loss and closing R; validate finite nonnegative physical quantities and 0<=R<=N0. Manufacturing statuses and original-stage histories conserve separately from physical stock. Include irreversible unused loss with its responsible original cohort. Eligible unexpanded manufacture consumed/lost may call its matching supplier once; finalized manufacture is not manufactured again, and carried manufacture is directly posted once as its signed finite vector. Transfers/recovery do not create virgin material or establish an air fate. Unused supplier returns and outward reallocations use the complete transfer ledger, not actual consumption/loss. Local closing R denotes this lot's holdings inside the declared control volume; separately trace external holdings and their manufacturing balances with evidence instead of discarding them. | `ghg-product-2011` |
| a_events | `follow_power`; `archive_storage`; `paper_sorting`; `pla_shredding` | Finite clarification, retention and treatment duties are linked nonexchange event obligations, not generic asset-lifetime fractions. Preserve original cohort and finite Q>0, contract scope/deadline, actual performer/resource rows, pending scope, forecast IDs, actual versions and prior postings. Actual replaces its matched scenario or posts a versioned delta once. Internal work uses actual power/assets/materials, never purchased support-session proxies. Waste generation, storage, dispatch, receipt and completed treatment are separate events; historical stored waste retains its generating Q when treated now. Current treatment cannot automatically acquire durable lifetime shares. | `ghg-product-2011` |

The asset, stock and event ledgers are authored candidate collection methodology applying disclosed boundary/allocation principles. They are not empirical parameters supplied by UN or GHG Protocol. Waste is not an environmental-benefit co-product; no automatic recycling, composting or client-benefit credit.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_topographic_survey | p_site | Topographic survey of the specified landscape site | primary measurement/reconciliation record | campaign ID; site polygon; terrain/coordinate system; method; accuracy; provider; accepted deliverables; campaign count; supplier S and coverage; own-work exclusions; cohort/Q | Reconcile survey acceptance and georeferenced deliverables to supplier campaign records; exclude own duplicated equipment/operation where supplied. | Item(s) | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_soil_ph_test | p_site | Laboratory soil pH determination by the specified water-extraction method | primary measurement/reconciliation record | sample IDs; soil matrix; site and sampling depth; custody dates; water-extraction protocol; completed report/date; number of determinations; supplier S; reagent/equipment/waste inclusions; sample transport coverage; cohort/Q | Trace chain of custody, test reports and method-specific supplier boundary; disclose preparation, containers, water, reagents, equipment, wastewater and residue coverage. Actual additional tests require distinct cards. | Item(s) | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_site_rail | p_site | Intercity passenger rail transport | primary measurement/reconciliation record | journey ID/date; passenger count; actual origin/destination; route km; operator/class; used ticket; visit responsibility; supplier S/boundary; cohort/Q | Reconcile used tickets, passenger roster, origin/destination and actual route distances; fees or cancelled tickets alone do not establish transport. Match operator infrastructure and energy coverage to avoid duplicates. | passenger-km | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_gnss_manufacture | p_site | Survey-grade GNSS receiver, specified model and included components | primary measurement/reconciliation record | asset ID; receiver model; antenna/controller/battery inclusions; original N0; original manufacture portions and postings; remaining R or V; phase C; session d; calibration; failures/idle beneficiaries; prospective revision; retirement; cohort/Q | Read acquisition/component histories and receiver session logs; separate batteries, controller and antenna inclusions, electricity and repairs; no arbitrary mass or lifetime. | Item(s) | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_site_power | p_site | Alternating current | primary measurement/reconciliation record | meter ID/calibration; initial/final kWh; equipment/session IDs; measured W and hours if used; charging boundary; supplier overlap; allocation drivers; geography/period; cohort/Q | Use calibrated submeter differences or measured power-time integration W*h/1000; reconcile charging losses within declared boundary and parent meter, never infer a generation mix. | MJ | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_design_power | p_design | Alternating current | primary measurement/reconciliation record | meter and calibration; interval initial/final kWh; workstation/plotter/model-printer jobs; occupied/idle hours; parent meter total; residual allocation drivers/all beneficiaries; supplier coverage; cohort/Q | Reconcile calibrated workstation/printer/model-printer submeter intervals and parent bills; residual shared operation requires evidenced drivers across all beneficiaries. | MJ | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_desktop_manufacture | p_design | Desktop computer, specified configuration and included components | primary measurement/reconciliation record | asset ID; CPU; memory; storage capacity/type; graphics; enclosure; monitor/peripheral inclusion; original N0; historic finalized/eligible/carried portions; R or V; C; d by beneficiary including failed/rework/idle/follow-up; revision and retirement evidence; cohort/Q | Audit original configuration/component acquisition, stage postings and job hours; match supplier CPU, memory, storage, graphics, enclosure and peripheral boundary. | Item(s) | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_drawing_paper | p_design | Uncoated woodfree printing paper, specified grade | primary measurement/reconciliation record | lot ID/grade; original N0; prior physical use/loss; opening physical stock; manufacture-state history; sheet count/area/grammage or calibrated weights; issued plans; spoilage; unused irreversible loss; closing stock; original cohort/Q; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | Weigh lots/issues or verify sheet count*area*measured grammage with g-to-kg conversion; reconcile stock and printed/spoiled/unused waste. Woodfree denotes chemical-pulp-based grade, without a default composition. Reconcile the complete declared-boundary transfer equation; unused outflow is not consumption/loss or current manufacture release, and receiving physical/burden evidence is retained. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_black_toner | p_design | Black electrophotographic toner powder, specified formulation | primary measurement/reconciliation record | toner formulation/lot; opening/new/recovered/closing powder kg; print job allocation; deposited/wasted powder; cartridge hardware inclusion; historic manufacture state; supplier S; cohort/Q; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | Use calibrated powder mass or supplier replenishment/depletion records linked to print jobs; reconcile recovered powder and cartridge inclusion; no assumed pages-to-mass factor. Reconcile the complete declared-boundary transfer equation; unused outflow is not consumption/loss or current manufacture release, and receiving physical/burden evidence is retained. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_pla_filament | p_design | Polylactic acid 3D-printing filament, specified grade | primary measurement/reconciliation record | PLA resin grade/additives; spool lot; opening/addition/closing filament kg; model and support masses; failed prints; unused irreversible loss; original manufacturing state; printer energy overlap; cohort/Q; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | Weigh spool opening, additions, final spool, delivered model, supports and failures with calibrated scales; do not substitute a generic plastic or declare universal model making. Reconcile the complete declared-boundary transfer equation; unused outflow is not consumption/loss or current manufacture release, and receiving physical/burden evidence is retained. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_landscape_service | p_design | Landscape architectural service, specified accepted commission | primary measurement/reconciliation record | contract and commission unit; provider; site polygon/area; residential/nonresidential/recreation-open-space stratum; terrain/drainage/erosion/retaining/sprinkler/access scope; phases; drawings/studies; acceptance criteria/date; identical accepted Q; cancelled/failed responsibility; finite follow-up dates | Reconcile contract, plan/document issue register and acceptance; specify functional stratum, site, phases, design systems, deliverables, dates and finite duties. Revisions are not additional accepted commissions. | Item(s) | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_paper_waste | p_design | Segregated uncoated printing-paper waste | primary measurement/reconciliation record | generation batch/date; original generator/cohort/Q; paper grade/ink/contamination; kg from print spoilage and unused loss; stock linkage; custody stage masses/dates; receiver; actual route; completion/version IDs; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Link waste weights/grade to generating print or stock-loss records; distinguish stored, dispatched, in transit, received-pending and completed input; treatment is paper_sorting when evidenced. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_pla_waste | p_design | Segregated solid polylactic acid print scrap | primary measurement/reconciliation record | generation batch/date; original cohort/Q; PLA grade/contaminants; supports/failures/unused-loss kg; retained model kg; custody stage masses/dates; route/operator; completion and pending/version evidence; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Reconcile calibrated scrap weights with filament/model mass ledger and custody IDs; no inferred composting, degradation, air fate or default recovery yield. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_follow_power | p_follow | Alternating current | primary measurement/reconciliation record | original duty/cohort/Q; deadline; performer/session ID; actual initial/final kWh or measured W*h; asset hours; actual/pending/scenario/version IDs; prior postings; matched forecast; closure evidence | Use actual performing workstation session and calibrated submeter records; reconcile asset hours under desktop_manufacture, and exclude design_power overlap. | MJ | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_archive_storage | p_follow | Managed digital file storage, specified redundancy and region | primary measurement/reconciliation record | original cohort/Q; retention end date; object/version IDs; daily bytes and GB convention; day/month convention; replicas; backup/transfer inclusion; region; deletion; actual/pending/scenario/version; supplier S | Reconcile provider object/version usage records, byte/GB definition, month convention, replica and backup inclusions and deletion; no perpetual copyright or landscape lifetime denominator. | GB-month | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_paper_sorting | p_close | Dry mechanical sorting and baling of segregated uncoated printing-paper waste | primary measurement/reconciliation record | original generator/cohort/Q; grade/contamination; generation/storage/dispatch/receipt dates and kg; actual technology/operator; completion date/input kg; bale/reject measured kg; downstream route/evidence; completed-input S; prior scenario/posting/version IDs; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Verify completed batch/operator weigh records: entry is compatible waste at dry sorting line, exit is paper bales and segregated rejects. Transport, pulping and reject disposal need separate evidenced coverage/routes or explicit gaps; no credit/default yield. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |
| cp_pla_shredding | p_close | Dry mechanical shredding of segregated solid polylactic acid print scrap | primary measurement/reconciliation record | original generator/cohort/Q; PLA grade/contamination; stage kg/dates; operator; shredder technology; completed input kg/date; granulate/reject/collected-dust/fugitive measurements; downstream fates/evidence; completed-input S; actual/pending/scenario/version/postings | Verify operator completed-batch records: entry is identified solid PLA scrap at shredder, exit is collected granulate and measured rejects/dust. Remelting/composting/disposal and transport are outside this card unless supplier explicitly matches; disclose missing fates, no substitution credit. | kg | each job, lot, interval or completion | Original cohort plus historic stocks/assets and finite pending duties | Actual performing consultant/site/supplier boundary declared | per reference flow | Signed primary records, calibrated meters/scales, original histories, supplier S/coverage and versioned reconciliation |

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | p_follow | finite duty register, nonexchange | linked event register | original cohort/Q; duty/scope/deadline; performer; actual resource rows/protocols; pending scope; forecast and actual IDs/versions; prior postings; final sign-off | Reconcile contract duties to actual power, asset and storage records; waste obligations retain original generating batch/Q and link custody/completion records. | event register; resource units unchanged | each event/version | finite contracted interval through settlement | original performing entity and actual suppliers | No event supplier call. Actual resource posting replaces matched forecast once under a_events. | contract; event IDs; linked resource evidence; matched replacement history; closure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | all allocated resource rows | Validate finite Q>0; q_ref=sum allocated q_native/Q once. Only eligible upstream inputs expand q_ref/S with finite compatible S>0; carried environmental components are posted directly/Q once. | native units; original Q; supplier S; manufacture state | native reference inventory and separately expanded vector | `ghg-product-2011` |
| c_power | `site_power`; `design_power`; `follow_power` | kWh=end-start, or sum measured W*h/1000; allocate including responsible residual/idle; MJ_ref=3.6*kWh_allocated/Q. | calibrated records; nonoverlapping intervals; drivers | MJ per reference | `ghg-product-2011` |
| c_assets | `gnss_manufacture`; `desktop_manufacture` | Apply a_assets before expansion: original manufacture = historic finalized + current allocated draw + remaining/residual settlement, separately for eligible native portions and each signed vector component. | N0; original postings; R or V; phase C; d; revision/retirement beneficiaries | conserved native manufacture draw or carried vector | `ghg-product-2011` |
| c_stocks | `drawing_paper`; `black_toner`; `pla_filament` | Use the complete transfer equation below for each original lot, declared local control volume and interval; original physical N0 and actual consumption/loss histories remain immutable. Across the original lot lifecycle, reconcile N0 against cumulative actual consumption/loss and current holdings at every traced location; paired external returns move holdings, never create another N0. Manufacturing states conserve separately from physical stock. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | lot weights; historic physical consumption; manufacturing states; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | physical and manufacture reconciliation | `ghg-product-2011` |
| c_events | `cp_events`; `paper_waste`; `pla_waste` | Preserve actual and pending versions separately and replace matched forecasts once. For every original waste lot retain its generating cohort and original finite positive Q. Use the same interval [t0,t1) and the same declared material, moisture/composition and input basis throughout the custody ledger. G, T and O denote mutually exclusive generator storage, transit and operator-pending states. dispatch_G counts only G-to-T transfers, receipt_O only T-to-O receipts, and return_received_G only actual T-to-G returns. Direct G-to-O or O-to-G legs use only the paired other_in/other_out terms and never these three dedicated counters. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Record each direct receipt, return, reject, cross-custodian transfer and evidenced pre-completion loss explicitly in the appropriate other_in/other_out term, with paired event IDs: an operator return via transit is O other_out/T other_in and then T return_received_G/G return_received_G, not an additional generation or a duplicated direct return. Direct generator-to-operator transfers use paired G other_out/O other_in. Each other_out term distinguishes internal transfers from actual boundary exits and pre-completion losses; retain the specific evidenced fate and continuing original-cohort responsibility for each exit. Sum the three ledgers only after cancelling paired internal transfers: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Dispatch/receipt logs are not additional final quantities, returned material is not generated twice, and processing a lot through successive downstream stages does not multiply this ledger completion. All measured stocks/flows must be finite nonnegative; retain each signed unresolved residual separately as a blocking reconciliation gap, never as inferred air, completed treatment or a balancing quantity. completed_input is the actual original input whose specifically named operation completed during this interval, not received quantity, pre-completion loss, or recovered-product yield. Keep treatment-stage physical inputs, water/reagents, process stocks, products, residues and species-specific losses in a separate actual process balance; if partial processing changes the material, retain original-input status equivalents separately from measured physical masses and disclose unresolved conversion. Only cumulative quantities measured from the same evidenced zero-opening lot origin may omit total_open. All custody, completion, scenario replacements and any transferred follow-on duties retain original Q; no unsupported credit or disappearance of burden is allowed.  Waste-generation output remains generation/original Q; only evidenced actual completion invokes a compatible completed-input supplier. Keep treatment products, residues and downstream routes separate; unknown is not zero. | original lot/Q; common interval; G/T/O openings and closings; generation/dispatch/receipt/returns; other inputs/outputs; pre-completion losses and fates; completed input; paired event/version; actual/pending resources | once-only actual burden and explicit pending scope | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all rows and upstream datasets | Resolve atomic identity, native property/unit and supplier S independently; count does not verify a service. Preserve exact official Chinese name when available. | full official flow/support objects; supplier primary boundary |
| dq_scope | all functional strata | Qualify actual responsibilities and exclusions. Reconcile contracts, invoices, site/lab/model jobs, meters and resource registers; conditional absence requires evidence. | contract and site evidence; completeness reconciliation |
| dq_histories | assets, stocks, events and waste | Preserve original histories, finite valid operands and component balances; actual and forecasts cannot double count. Report missing fates, pending scope and uncertainty. | original ledgers; calibration; batch completion; replacements; residual settlement |

### Synthetic reconciliation example — no default factors

All following values are synthetic ledger demonstrations, not defaults or environmental factors. Cohort A has Q=2 identical accepted landscape design commissions, B has Q=3; a historic waste cohort H has Q=5. Synthetic absent cards (own GNSS, toner) have evidenced zero for this case only; this case uses purchased survey/testing, electronic documents and an unprinted physical terrain model. Other actual routes would need additional cards.

A common metered pool is 100 kWh: site charging 10 and design/model operation 90. Verified shared drivers assign A/B site 5/5 and design 55/35, so A main=60, B main=40 and 100=60+40. Actual failed design and attributable idle are included in these duties and assigned to A/B, with no final zero-output account. A finite internal clarification has scenario 5 kWh and 5 workstation hours. First actual 2 kWh replaces that portion leaving pending forecast 3; final actual 3 replaces the remaining forecast. Final A follow=5 kWh; it is separate from the 60 main. A power rows per reference are site 5/2*3.6=9 MJ, design 55/2*3.6=99 MJ, follow 5/2*3.6=9 MJ; total117 MJ. Compatible supplier S=10 MJ/call gives 0.9+9.9+0.9=11.7 calls/reference. Internal clarification is not a purchased session. A finite two-month archive at actual 10 GB gives first actual10 GB-month and pending10, then final actual20; normalized10 GB-month, supplier S=5 GB-month/call gives2 calls/reference. Original Q remains2.

Desktop original N0=1 manufacturing item-equivalent has historic finalized0.4 and eligible R=0.6 with C=60 h. First A uses20 h: draw0.2, remaining0.4/C40. Evidenced prospective revision sets remaining C80 h without changing0.4 or finalized history. In that new phase A10 h, B30 h and idle10 h draw0.05,0.15,0.05, leaving R0.15/C30. Actual job histories allocate idle0.05 to A0.03/B0.02. Early retirement settles remaining0.15 to A0.09/B0.06 from documented original beneficiaries. Final A0.37/B0.23, and1=historic0.4+0.37+0.23. A30 actual workstation hours include failed3 and follow5; B30 and idle10 remain explicit. A eligible draw/reference=0.185 Item(s), supplier S=2 Item(s)/call gives0.0925 calls. An alternative already-expanded history with original V0=(100,-10) in explicitly abstract component units (u1,u2), prior finalized(40,-4) and remaining(60,-6) uses the same proportions: A(37,-3.7), B(23,-2.3), final remaining(0,0). Those signed abstract vector components are not physical counts or a species emission claim. Post them directly once; no manufacture supplier calls accompany the physical use.

Paper original10 kg has prior physically consumed3 kg with manufacture finalized, opening stock7 kg eligible unexpanded. A uses2 kg for issued unprinted site records, spoils0.5 and irreversibly loses1 unused kg; closing3.5 kg. Physical10=3+2+0.5+1+3.5. A eligible manufacture3.5/2=1.75 kg/reference, supplier S=5 kg/call gives0.35 calls/reference; historic3 makes no new call. Generated paper waste1.5 kg includes unused loss. Initial A custody1.5=stored0.75+in-transit0.25+received-pending0.25+completed0.25. Initial actual sorting0.25 and pending1.25 replace matched forecast portions once. Finally A completed1.5 plus H old stored0.5 are treated now: separate A1.5/2=0.75 and H0.5/5=0.10 kg/reference. Supplier S=2 completed-input kg/call gives0.375 and0.05 calls respectively, never denominator of current B. Measured A bales1.2+rejects0.3=1.5; H bales0.4+rejects0.1=0.5. Downstream pulping/reject fates remain explicit gaps, so completion of sorting is not complete end-of-life.

PLA original1 kg eligible stock becomes retained delivered terrain model0.3, supports/failed prints0.4, irreversible unused loss0.1 and closing0.2:1=0.3+0.4+0.1+0.2. A eligible manufacture0.8/2=0.4 kg/reference, supplier S=2 kg/call gives0.2 calls/reference; waste0.5 kg makes no supplier calls. Of that waste, actual shredding input0.3 kg yields collected granulate0.27+collected dust/reject0.03; pending0.2 stays visible. A treatment0.3/2=0.15 kg/reference with S=3 completed-input kg/call gives0.05 calls/reference; later actual0.2 replaces its pending forecast once and measured additional granulate0.18+collected dust/reject0.02 closes that0.2. Final completed0.5=granulate0.45+collected dust/reject0.05; final treatment0.5/2=0.25 kg/reference, or1/12 supplier calls/reference. The collected physical quantities do not establish fugitive air release, degradation or recycling benefit; unresolved downstream fate/air evidence is a gap. No air mass is inferred from loss. A purchased8 completed soil determinations /2=4 per reference at S=4 determinations/call gives1 call/reference. Site rail240 passenger-km /2=120 at S=100 passenger-km/call gives1.2 calls/reference. Supplier survey2 compatible campaigns /2=1 at S=2 campaigns/call gives0.5 calls/reference.

### Custody branch arithmetic illustrations

These are synthetic branch tests, not empirical defaults. In a zero-opening lot, generation10 kg is dispatched10 and received10; the operator completes8 and returns2 through transit to generator storage. Generator: 0+10+2=2+10; transit: 0+10+2=0+10+2; operator: 0+10=0+8+2. Internal legs cancel, giving10=stored2+completed8, not generation12. If the return is still in transit at cutoff, transit closing2 replaces generator closing2, with the same overall10=2+8.

For a separate zero-opening lot, generation10 kg has an independently evidenced pre-completion handling loss1 kg and completed input9 kg, with all pending stocks0: 10=9+1. The loss is not part of the9 kg treatment input or its treatment outputs; retain its specific fate and any unresolved downstream responsibility without claiming an air release or a credit. A separate period with opening pending2 kg and completed2 kg, no new generation and closing0 closes2=2 and keeps its historical original Q.

### Unused outward-stock arithmetic

Synthetic paper lot: original10 kg, no prior/current consumption or loss, supplier return2 kg unused, local closing8 kg. With manufacture already finalized,10=outward2+local8 creates neither consumption nor new manufacture/credit. If an unused native-equivalent2 kg or signed carried vector(4,-0.4) instead accompanies the transferred portion, move that exact representation once with paired receiving evidence; current consumed/lost manufacture is0, and the original unposted remainder includes both transferred and locally held portions. A later return uses the reverse leg, not a second acquisition or a second original10 kg.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_basis | reference and normalization | Reject missing qualifiers, Q<=0/nonfinite, incompatible service units or supplier S, duplicate normalization and unverified identities as complete validation. Report unperformed/inconclusive checks. | `ghg-product-2011` |
| v_histories | allocation and ledgers | Check a_shared/a_assets/a_stocks/a_events, positive denominators, original histories, physical/vector conservation, all beneficiaries, retirement and forecasts. Unknown or invalid operands block use; no arbitrary defaults. | `ghg-product-2011` |
| v_routes | conditional routes and disclosures | Verify actual technology/chemistry, process-owned row protocols and source roles in both languages. Custody receipt is not completed treatment. Preserve pending and downstream gaps; no zero burden or client benefit is inferred. | `un-cpc-2025`; `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground landscape architectural service dataset with declared upstream coverage. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use as a qualified compatible service input after independent applicability and quality review. |
| excluded_use | Unqualified category average, whole client landscape lifecycle, ecological benefit claim, current legal certification or complete result with unresolved identities/routes. |
| required_metadata | All reference qualifiers, original Q, geography/period, functional strata/phases, supplier S/boundaries, histories and finite obligations. |
| required_quality_disclosure | Measured/calculated/scenario split, allocation, uncertainty, omitted atomic rows, unresolved UUID/support fields, actual/pending downstream routes and source limits. |
| update_trigger | Contract/site/technology changes, supplier boundary changes, prospective capacity revision, actual completion or evidence resolving a gap; retain original versions. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc-2025` | official_guidance | UNSD. Central Product Classification Version3.0 Explanatory Notes (30June2025), PDF pp.420–423, parent832/8323, leaf83232 and adjacent83231/8322/833. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category scope only, not current law or LCA factors/recipes. |
| `ghg-product-2011` | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63 (PDF pp.30,33,38,44,64–65). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional service unit, transparent boundary/exclusions and allocation hierarchy only. GHG framework does not certify all impacts or prescribe these candidate resource ledgers, landscape practices, capacities or numerical examples. |
