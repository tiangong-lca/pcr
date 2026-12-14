---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.historical-restoration-architectural-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Historical restoration architectural services

## 1. Scope and Applicability

This category covers architectural services incorporating actual legal requirements to preserve or restore historic building character, across providers, building uses and conservation settings. The assignment may be a separately contracted phase or a bundle of advisory/pre-design, survey/documentation, design/construction documents and contracted site work. Record protected fabric, character, setting, permitted intervention, uncertainty and the actual authority/client responsibilities; a historic appearance alone does not establish applicability. [un-cpc3-2025]

Stratify datasets by residential/non-residential use, heritage significance and legal protection regime, fabric/condition and access, intervention extent, project stage and documentation/inspection intensity. No exemplar scan, material or building type limits the category. Ordinary renovation lacking those legal requirements, construction execution, generic independent advice outside the project, and client building operation are separate. A service study does not automatically include the entire restored building.

Venice Charter historical principles motivate investigation, evidence-based intervention and stage documentation where relevant to the commission; they neither establish present legal permission nor mandate a material recipe or perpetual architect obligation. Actual jurisdictional law and approvals require current project evidence. The detailed inventory and conservation formulas below are authored candidate collection/accounting rules; cited sources support only their stated roles, not observed resource intensity. [venice-1964; ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.historical-restoration-architectural-services |
| classification_refs | CPC 3.0 83214 |
| covered_products | Legally constrained historic-character conservation/restoration architectural commissions, individual phases and bundles. |
| excluded_products | Ordinary renovation without heritage legal constraints; construction execution; whole-building use; urban plans; standalone general architectural advice. |
| representative_product | One documented accepted conservation design/site-documentation package; exemplar only. |
| production_route | Scope/legal evidence → archival study and site investigation → conservation alternatives/design → documentation/authority interface → contracted inspection and finite handover/follow-up. |
| market_state | Professional service delivered under a declared contract and protection regime, independent of firm size/brand. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The declared historical restoration architectural function and deliverables. |
| How much | One accepted documented service package. |
| How well | Specified investigation, design/detail and documentation quality, conservation constraints and contractual acceptance; legal approval is separately evidenced. |
| How long or cycle | Declared start/end and finite follow-up/retention period or event list; no assumed building lifetime. |
| reference_flow_link | `service_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered historical restoration architectural service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | building and use; jurisdiction and actual legal instrument/version/applicability; protected character/fabric/setting; intervention/access conditions; contracted phases, deliverables and acceptance; provider/client/authority roles; geographic/temporal scope; original accepted cohort Q; finite follow-up/retention duties; excluded work; pending approvals and resource gaps. |

Count property support establishes a denominator only, not a service flow UUID. Building area and protected element count are qualifiers or justified drivers, never automatic physical exchanges.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | service_output | Number of items | Item(s) | Reference output is fixed one; Q is finite positive accepted homogeneous packages. Attribute native totals to actual responsible cohorts then divide by original Q once. Do not equate hours, drawings or floor area with one package. |
| energy_conversion | heritage_electricity | Energy | MJ | Measured W*h/1000 gives kWh; kWh*3.6 gives MJ. Supplier quantities and reference S must share the same energy basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A commissioned service begins with identified building, actual heritage constraints and an explicitly inventoried opening stock/asset history. |
| starting_condition_role | Contract and collected state boundary; inherited manufacture is not erased. |
| product_classification_scope | Full cross-provider legally constrained historic-character architectural service category. |
| recursive_input_rule | Same-category purchased subcontract is a distinct delivered input with compatible phase/deliverables; use one bounded supplier reference, never recurse into the foreground output or count internal staff work as purchased services. |
| upstream_dataset_requirement | Match actual product/service, units, provider geography/time, technology, inclusion and positive reference S; unsupported matches remain gaps. |
| disclosure | Declare outsourced versus own survey/design/site work, excluded client construction/operation, inherited histories, pending duties and unresolved routes. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_responsibility | all inventory rows | Include actual commissioned archival/survey, alternatives/design, authority documents, site inspection, travel, workspaces, computing and finite handover records; subdivide outsourced/own resources to prevent duplication. Client construction, test materials or emissions enter only when the architect actually performs or procures them within declared responsibility. Add one atomic card/protocol for every actual omitted chemical, fuel, travel mode, printing consumable, waste and species; missing cards are gaps, not zero. | un-cpc3-2025; venice-1964 |
| boundary_expand | all inventory rows | Only eligible upstream product/service INPUT quantities q_native may call a compatible supplier vector Vsup using finite positive S: allocated q_native/S*Vsup. Direct elementary emissions, waste generation and reference output call no supplier. Already expanded carried vectors are posted directly once; physical transfers with posted/carried manufacture cannot call suppliers again. | ghg-product-2011 |
| boundary_events | finite duties | Maintain a nonexchange event register for each actual contractual follow-up/retention duty, linked to performing resource rows, original cohort/Q and finite completion condition. Pending scenarios are separate versions; actual replaces matched forecasts or posts one versioned delta, never both. No generic lifetime waste or IP obligation is amortized over future service sales. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| heritage_work | Commissioned conservation architectural work | required | All declared contracted phases, including own finite follow-up resources. | foreground service production | service_output |
| settlement | Waste custody and completed treatment settlement | conditional | Actual generated/stored waste and documented treatment. | separate route input and event settlement | original service cohort Q |

### Process: Commissioned conservation architectural work (`heritage_work`)

#### Inputs

##### Product flows

###### Alternating current (`heritage_electricity`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

Verified support unit group: Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; reference MJ; kWh factor3.6.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times allocated metered kWh; include survey charging, design, site records and actual finite follow-up under cp_heritage_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heritage_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_heritage_electricity)
  - Upper: max(H_heritage_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for heritage_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased hot-water district heat (`district_heat`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Purchased hot-water district heat
- Flow property / unit: Energy / MJ
- Amount rule: Metered delivered heat attributable to the documented service; do not use floor area without a demonstrated driver.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Supplied potable tap water (`tap_water`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Supplied potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Metered office/site potable supply attributable to actual service duties; other water grades require distinct cards.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tap_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased terrestrial laser-scan survey of an historic building (`survey_purchase`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Purchased terrestrial laser-scan survey of an historic building
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual delivered and accepted scan package count with declared surveyed extent, resolution, access and documentation; generic count support does not establish identity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_survey_purchase`
- Sources: `venice-1964`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_purchase)
  - Upper: max(H_survey_purchase)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_purchase
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by electric intercity train (`rail_travel`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Passenger transport by electric intercity train
- Flow property / unit: Person distance / person*km
- Amount rule: Actual person-distance for contracted survey, authority meeting or site inspection, including attributable failed visits; no area-to-travel factor.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

###### Purchased CPU virtual-machine computing hour (`cloud_compute`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Purchased CPU virtual-machine computing hour
- Flow property / unit: Time / h
- Amount rule: Actually delivered VM hours for heritage models or archive processing; record vCPU, memory and storage/network inclusion before supplier matching.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cloud_compute`
- Sources: `ghg-product-2011`

###### Complete desktop workstation (`desktop_asset`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

Mandatory asset derivation and state restrictions: For an eligible unexpanded manufacture-equivalent item quantity drawn from cp_desktop_asset, expand once using the compatible supplier reference S. Physical asset movements whose manufacture is already posted or carried make no new supplier call. Post an already expanded carried vector directly once, instead of expanding that same manufacture again.

- Selected flow: Complete desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Eligible unexpanded native manufacturing equivalent N_draw divided once by original finite positive homogeneous Q, in the declared item-count unit. Derive N_draw under every mandatory asset-phase/history rule; N_draw=0 for finalized or carried-vector-only portions. Post carried vectors separately by coordinate/original Q, never as this scalar exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_desktop_asset`
- Sources: `ghg-product-2011`

###### Uncoated woodfree chemical-pulp printing paper (`paper_stock`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Uncoated woodfree chemical-pulp printing paper
- Flow property / unit: Mass / kg
- Amount rule: New unposted eligible paper consumed or irreversibly lost for service documentation; posted or expanded opening stock is a nonexpandable movement with its carried burden accounted once. Woodfree does not assert a zero mechanical-pulp composition.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_stock`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Delivered historical restoration architectural service package (`service_output`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

Reference-output qualifications: 1 Item(s); one accepted service package with the declared phase and finite duties; cp_service_output fixes original finite positive accepted cohort Q and never counts a drawing as a whole package.

- Selected flow: Delivered historical restoration architectural service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_service_output`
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

###### Separately collected uncoated office waste paper (`paper_waste`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Separately collected uncoated office waste paper
- Flow property / unit: Mass / kg
- Amount rule: Actual generated waste by original service cohort; separate stored, dispatch, receipt and completed treatment. This waste output makes zero upstream supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

### Process: Waste custody and completed treatment settlement (`settlement`)

#### Inputs

##### Product flows

###### Completed hydrapulping recycling treatment of separately collected uncoated office paper (`paper_recycling`)

Use only when the named exchange actually crosses this process boundary; absence requires evidence. Quantity is supplied by the row-owned protocol, not a category default.

- Selected flow: Completed hydrapulping recycling treatment of separately collected uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Actual completed-input mass at the documented hydrapulping plant, including sorting and pulping; entry is received dry-basis paper and exit separated fibre pulp, rejects and wastewater. Receipt alone is not completion; yields, credits and downstream reject/wastewater routes are not assumed.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_pool | all inventory rows | Subdivide/directly assign first. For a positive shared native pool P, collect finite nonnegative causal drivers d_i for every beneficiary including failed/reworked/idle activity; D=sum(d_i)>0, p_i=P*d_i/D and sum(p_i)=P. Known zero pools bypass division; unknown drivers/pools are not zero. Reconcile any intermediate failure/idle account to actual responsible output cohorts or disclose unresolved final responsibility. Allocation precedes supplier expansion and final normalization. | ghg-product-2011 |
| allocation_asset | desktop_asset | For each original manufacture stage, keep mutually exclusive finalized, unexpanded native-eligible or expanded carried-vector status. Physical original N0 and remaining R are finite nonnegative with 0<=R<=N0 and N0=posted+R reconciled to immutable history. Capacity C and draw d are finite with C>0 and 0<=d<=C before any positive draw; post R*d/C native equivalents or carried vector B*d/C, never both. Update R and C; finite signed vector components conserve B separately. Validate invalid states before a zero-burden bypass. Zero capacity with burden requires an evidenced prospective capacity revision or retirement settlement; never rewrite past draws. Retirement residual goes to actual responsible beneficiaries, including failed/idle, not disappearing stock. | ghg-product-2011 |
| allocation_stock_waste | paper_stock; paper_waste; paper_recycling | Separate physical stock balance from manufacture posting/carry histories: use the complete grade-specific physical transfer equation below. Consumed or irreversibly lost new eligible material invokes manufacture once; previously posted/carry stock has no new manufacture call. Carried vector portions consumed/lost settle to original responsible cohort; retained vector stays with stock. Physical waste fate remains separate and cannot be called air without evidence. Track generation, storage, dispatch, receipt and actual completion independently; old waste retains original Q/responsibility and does not acquire current asset-lifetime shares. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_heritage_electricity | heritage_work | heritage_electricity | primary ledger | meter ID; opening/closing kWh; timestamps; survey/design/follow-up task IDs; office total; excluded submeter loads; shared drivers for all beneficiaries | Read calibrated electricity meter or integrate measured W over h /1000 to kWh; reconcile the whole office before attribution. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | MJ | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for heritage_electricity | per reference flow | calibration; billing reconciliation; allocation ledger |
| cp_district_heat | heritage_work | district_heat | primary ledger | heat meter; delivered MJ; period; supplier physical heat-network conveyance/distribution scope; all shared occupants and drivers | Read calibrated heat meters and supplier delivery statement; separate network losses already included by supplier. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | MJ | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for district_heat | per reference flow | meter verification; supplier scope; occupancy audit |
| cp_tap_water | heritage_work | tap_water | primary ledger | water meter; opening/closing m3; site; period; supplied potable grade; direct and shared use drivers | Read calibrated water meters and reconcile utility records; no electricity meter substitutes for water volume. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | m3 | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for tap_water | per reference flow | water meter calibration; utility reconciliation |
| cp_survey_purchase | heritage_work | survey_purchase | primary ledger | purchase order; scan package IDs; coverage; resolution; operator; date; delivery acceptance; supplier reference S and included travel/equipment/data processing | Match contract, scan files and acceptance; exclude internal scanner resources already included in the purchased package. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | Item(s) | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for survey_purchase | per reference flow | contract and file checks; compatible supplier declaration |
| cp_rail_travel | heritage_work | rail_travel | primary ledger | traveller; trip ID; contract purpose; actual segments; passengers; km; train traction; failed/aborted status; supplier scope | Reconcile tickets and itinerary; multiply actual passengers by segment distance once; other modes require distinct cards. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | person*km | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for rail_travel | per reference flow | tickets; distance evidence; scope reconciliation |
| cp_cloud_compute | heritage_work | cloud_compute | primary ledger | job ID; VM type; vCPU; RAM; start/stop; billed h; region; storage/network inclusions; operator; supplier reference S | Reconcile provider usage log and job completion; purchased computing excludes duplicate local server manufacture/electricity. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | h | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for cloud_compute | per reference flow | usage log; invoice; supplier configuration |
| cp_desktop_asset | heritage_work | desktop_asset | primary ledger | asset ID; CPU; RAM; storage; GPU; included display/peripherals; original N0 items; original stage manufacture status; posted history; remaining R; original/remaining capacity h; beneficiaries including failures/idle; draw h; retirement record; carried vector components and units | Reconcile asset register, actual task hours and frozen manufacture-stage history; measure capacity basis with no invented equipment mass or default lifetime. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | Item(s) | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for desktop_asset | per reference flow | configuration invoice; capacity rationale; conserved stage ledger |
| cp_paper_stock | heritage_work | paper_stock | primary ledger | grade; supplier; batch; opening stock; incoming mass; printed accepted sheets; spoiled sheets; moisture/grammage/area conversion; closing stock; irreversible loss; per-stage posted/carry status; task responsibility; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh each lot or use measured sheet area and supplier grammage with unit conversion; reconcile the complete grade-specific stock/transfer balance in allocation_stock_waste. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for paper_stock | per reference flow | scale or grammage evidence; stock ledger; printing job IDs |
| cp_paper_recycling | settlement | paper_recycling | primary ledger | event ID; original cohort and Q; generated/stored/dispatched/received/completed masses and dates; dry basis; operator; sorting/hydrapulping technology; completion proof; fibre/reject/wastewater destinations; supplier S on completed-input basis; forecast version replaced | Join waste custody manifest to plant completion report and reconcile stock; missing downstream fate is a disclosed gap and alternative actual technologies need separate cards. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | kg | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for paper_recycling | per reference flow | custody chain; completion mass; operator scope; route gaps |
| cp_service_output | heritage_work | service_output | primary ledger | contract ID; provider; building; jurisdiction; legal instrument/version/applicability; protected character elements; phase and deliverables; approval limitations; accepted package IDs; original Q; dates; finite follow-up/retention events and performing resources | Check signed scope, actual applicable conservation conditions, deliverable register and client acceptance; record unresolved permits without claiming legal compliance. | Item(s) | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for service_output | Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | contract; legal evidence; acceptance; event register |
| cp_paper_waste | heritage_work | paper_waste | primary ledger | generation ID; paper grade; weighing; date; responsible cohort Q; pre-existing stock burden state; storage opening/closing; dispatch and receipt; treatment linkage; loss fate evidence | Weigh generated paper independently of treatment invoice; preserve original generation responsibility and actual custody. Mandatory aggregation derivation: Attribute actual native totals or carried vector to original responsible cohort; divide by original Q once; output fixed one. | kg | each event and closing reconciliation | commission plus original histories and finite event closure | declared office/site/provider for paper_waste | per reference flow | weighing; custody; cohort reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | all inventory rows | q_ref=q_cohort/Q for each attributed native exchange; V_ref=V_cohort/Q for already expanded vectors; one final division only; service_output=1. Q finite positive and homogeneous. | q_cohort; V_cohort; Q; cp_service_output | q_ref; V_ref | ghg-product-2011 |
| expand_native | all inventory rows | For eligible upstream INPUTS only: V=(q_native_allocated/S)*Vsup with compatible finite S>0. Keep S distinct from carried B. No supplier calls for output, direct elementary emission, generated waste or posted/carry physical movements. | q_native_allocated; S; Vsup | V | ghg-product-2011 |
| power_conversion | heritage_electricity | E_kWh=sum(W*h)/1000; E_MJ=3.6*E_kWh; apply attribution before normalize_service. | W; h; cp_heritage_electricity | E_MJ | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| legal_scope | service_output | Current actual legal applicability and conservation/approval responsibilities are required project evidence; historical classification/charter is insufficient. | jurisdictional instruments and scope register |
| coverage | all inventory rows | Atomic row, native unit, source role and process-owned collection protocol required; actual missing toner, other modes, survey materials, chemicals, HVAC leakage and waste routes must be added or disclosed. No invented default or universal zero. | resource completeness and unresolved-row register |
| species | direct emissions | Each direct air/water/soil species needs a separate atomic card and measured/model evidence for its compartment and fate. CO2 conversion is not a non-CO2 formula. | species balance and method uncertainty |

### Synthetic non-unit conservation example

All numbers below are synthetic demonstrations, not defaults. Original homogeneous accepted cohort A has Q_A=2 and B has Q_B=3. Shared electricity 50 kWh with direct A=20, B=10 and idle/failed support=20. Evidence assigns support to responsible A:B drivers 1:3, yielding A=25 and B=25 kWh, total 50. Conversion gives 90 MJ each, total 180. Compatible electricity supplier S=10 MJ, Vsup=4 vector-units per 10 MJ: A and B each call 9 supplier references and receive 36, total72; final per-package A=45 MJ and18 vector-units, B=30 MJ and12. Supplier vector units are an illustrative finite component, not CO2 or a physical flow.

One original workstation stage N0=1 item has historical posted=0.4 and remaining R=0.6, C=120 h. Draws A=30 h, B=50 h and failed/idle=10 h total90 produce manufacture-equivalents 0.15,0.25,0.05, leaving R=0.15/C=30 h. Actual final responsibility transfers the failed/idle 0.05 to A=0.02/B=0.03, so cohort totals are0.17/0.28. Compatible unexpanded supplier S=2 complete same-configuration items, Vsup=20 vector-units: A receives1.7/B2.8, total4.5, remaining equivalent1.5. Historical4+current4.5+remaining1.5=original10. If instead this same stage was already expanded with carried B=6, directly post1.7/2.8 and retain1.5, with zero new manufacture supplier calls; these modes never add. At retirement, evidenced residual responsibility A:B=1:2 posts0.5/1.0; final totals A2.2/B3.8 plus historical4=10. Per-package final asset contributions A1.1/B1.2666667. No machine mass is assumed. A prospective capacity revision must conserve the remaining1.5 and never alter the historical8.5.

Opening paper4 kg has an already expanded carried vector8; new unposted paper6 kg has compatible manufacture S=2 kg/Vsup=6. Consume opening2 kg plus new3 kg, irreversibly spoil new1 kg, retain opening2+new2 kg. Physical4+6=5 consumed+1 spoil+4 closing. Assign all use/loss here to A: opening carried4 plus new manufacture(3+1)/2*6=12 gives16, or8/package; retain opening carried4 and new unposted2 kg (equivalent6), so historic/opening8+new manufacture-equivalent18=posted16+retained10=26. Consumed printed5 kg goes to client documents; generated spoil1 kg is separately stored waste, not air. A documented later event receives1 kg and completes0.6 kg hydrapulping; pending0.4 kg retains original A/Q_A. Supplier S=2 kg completed input, Vsup=10: actual3 plus explicitly scenario2=forecast5; per-package actual1.5 plus pending1. No call arises merely from receipt, generation or waste stock. At final actual1 kg completion, replace matched pending2 with actual2 (or one zero delta), total5, per-package2.5; do not add another forecast5. Hydrapulping rejects/wastewater destinations remain a disclosed route gap until operator evidence, never synthetic mass closure for unknown fates.

Finite internal archive follow-up event E belongs to original A/Q_A=2. Forecast electricity6 kWh and actual completed portion2 kWh with4 pending: native actual7.2 MJ and scenario14.4 MJ; compatible electricity S=10 MJ/Vsup=4 gives actual2.88 plus pending5.76, total8.64; per-package actual1.44/pending2.88. Final measured5 kWh replaces the6 forecast:18 MJ/7.2 vector-units,3.6 per package. Replace the prior combined8.64 with7.2, or post one delta−1.44 to that same version; never sum both. cp_heritage_electricity records performing resources; E is a nonexchange event, not a purchased support session. This event electricity is separate from the initial50 kWh pool.


### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | service_output | Require actual legal constraint evidence, compatible protected scope, phase and delivery acceptance; neither source classification nor an LCA proves permission or conservation quality. | un-cpc3-2025; venice-1964 |
| validate_account | all inventory rows | Reject unknown/negative/nonfinite physical operands, nonpositive Q or S, overdraws, double expansion and disappearance of failure/idle burden. Reconcile native totals, finite signed vectors, asset/stock balances and event versions separately. Report pending routes and unsupported identities as gaps. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Documented compatible heritage architectural service input with preserved qualifiers and boundary. |
| excluded_use | Universal renovation factor, legal approval, entire-building footprint, unsupported species/treatment or invented service UUID. |
| required_metadata | Provider; project protection regime; phase/deliverables; original Q; boundary; time/region; supplier references; asset/stock/event histories. |
| required_quality_disclosure | Measured/modelled separation, source roles, partial/complete duty state, all actual missing cards/IDs/routes and allocation uncertainty. |
| update_trigger | Changed legal protection, commission scope, delivered technology, supplier boundary, asset capacity, measured resource data or event closure. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UN Statistics Division, CPC Ver.3.0, complete PDF pp.419–421, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification parent/leaf/adjacent scope only; not current law or legal approval. |
| venice-1964 | official_guidance | ICOMOS, Venice Charter1964, adopted1965, Arts1–16, https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf | Historical investigation/technology/documentation principles only; actual contract and current law control duties. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, PDF pp.29–31,33,38,44,64–65, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service reference, boundary disclosure and subdivision/physical allocation principles. Detailed conserved ledgers/examples are authored candidate rules; no universal capital inclusion, resource factor or full-standard compliance claimed. |
