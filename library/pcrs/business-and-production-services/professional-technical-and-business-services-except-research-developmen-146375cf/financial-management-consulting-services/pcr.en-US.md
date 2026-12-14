---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.financial-management-consulting-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Financial management consulting services

## 1. Scope and Applicability
This category covers the full cross-provider scope in UN CPC3.0 subclass83112. The unit is a declared, accepted financial consulting assignment, including advice, guidance and operational assistance as contracted. Stratify liquidity/capital structure, capital-investment proposals, asset-management advice, accounting/budget controls, and M&A/international-finance assignments before pooling. A representative assignment is an agreed liquidity and budgeting diagnosis with delivered recommendations and assistance, not the limit of the category. Acceptance is measured against documented work requirements, not a promised investment return. UN notes establish category scope only; the 2011 GHG source supports general service-unit/allocation principles only. Detailed collection, history and temporal rules below are authored candidate protocols, not an approved standard or industry average.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.financial-management-consulting-services |
| classification_refs | CPC:3.0:83112 |
| covered_products | Cover advice, guidance and operational assistance for working capital/liquidity/capital structure, investment-proposal analysis, asset-management advice, accounting-system and budget/control development, and M&A valuation/payment/control/international-finance advice across providers. Brokerage71521, portfolio71530 and pension71640 management are excluded. Actual outsourced transaction execution, bookkeeping, IT development or research is a separate qualified function, not automatically financial consulting. |
| excluded_products | Brokerage71521; portfolio71530; pension-fund71640 management; independent bookkeeping/tax/IT execution outside scoped advice |
| representative_product | One accepted liquidity-and-budget consulting assignment with stated scope and assistance |
| production_route | Scope → secure data collection → financial diagnosis and alternatives → advice/guidance/operational assistance → acceptance and finite support |
| market_state | Provider-delivered professional service; remote, on-site or hybrid; episodic and retainer contracts declared separately |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide specified financial management advice, guidance and/or operational assistance |
| How much | 1 accepted assignment; collection covers a compatible batch of Q>0 accepted assignments |
| How well | Contract-defined decision questions, covered entities, data quality, agreed deliverables, review criteria and client acceptance |
| How long or cycle | Declared start/end and finite assistance, correction, secure retention/support horizon; retainer means one stated term, not assumed annual equivalence |
| reference_flow_link | accepted_service |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Financial management consulting service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; advice/guidance/assistance duties; covered entities; decision questions; data/model scope; deliverables; acceptance criteria; start/end; support/retention horizon; geography; delivery mode; supplier boundary; Q; failed-work treatment |

The service UUID is unresolved. Supporting count/property objects do not establish that a Tiangong flow represents this service. Missing qualifiers prevent a complete foreground service definition. Different terms, entities or decision complexity are not automatically interchangeable.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_basis` | accepted_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Record accepted Q as count of compatible assignments; normalized output1. Hours/currency are not convertible to assignments without a specified accepted service definition. |
| `energy_conversion` | electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh ×3.6=MJ; energy unit group `93a60a57-a3c8-11da-a746-0800200c9a66`; do not infer supplier technology from identity. |
| `native_units` | all other inputs | row-specific native property | row-specific native unit | Record measured native units and supplier reference R in the same dimension before expansion; kg, m3, passenger-km, vCPU-hour, account-day and counts remain distinct. Unsupported properties/unitgroups stay unverified. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client task and documented source data received; prior equipment/stocks and retained duties disclosed |
| starting_condition_role | foreground service entry, not upstream burden cut-off |
| product_classification_scope | CPC:3.0:83112 |
| recursive_input_rule | Record accepted compatible subcontract as native S with supplier reference; no recursion into money or excluded financial execution |
| upstream_dataset_requirement | Match native flow, unit, R, technology, geography, vintage, inclusions and allocation; supplier-expanded vector is tracked separately |
| disclosure | Declare direct/supplier/forecast coverage, overlaps, client responsibility, future duties and unresolved identity |


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `financial_scope` | all assignments | Cover advice, guidance and operational assistance for working capital/liquidity/capital structure, investment-proposal analysis, asset-management advice, accounting-system and budget/control development, and M&A valuation/payment/control/international-finance advice across providers. Brokerage71521, portfolio71530 and pension71640 management are excluded. Actual outsourced transaction execution, bookkeeping, IT development or research is a separate qualified function, not automatically financial consulting. | `un-cpc3-2025` |
| `activity_boundary` | provider duties | Include actual data collection and secure transfer, modelling/valuation scenarios, due-diligence visits, expert subcontractors, client workshops, implementation assistance, handover, correction/support, facilities, equipment and end-of-life attributable to this service. Screen actual activities for additional atomic flows, including actual research, training, lodging, meals, sanitation, backup power, consumables, wastewater and e-waste. The listed exemplar cards are not a category cut-off or exhaustive inventory. Do not omit a material duty because it has no card yet. | `ghg-product-2011` |
| `responsibility` | client and future duties | Client investment values, monetary holdings, revenue and forecast savings are descriptors, not physical exchanges, Q or automatic credits. Do not include the entire client enterprise solely because it is advised. Explicitly scope any contracted measurement or implementation responsibility. Archive/security and future support use finite contract horizon, retention requirements and forecast native activities; report incomplete future coverage and actual-vs-scenario versions, rather than assuming zero. | `ghg-product-2011` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| analysis | Financial diagnosis, modelling and advice | required | Every scoped financial assignment | Collect data, analyse options, develop systems and controls | accepted assignments Q |
| delivery | Operational assistance and acceptance | required | Advice, guidance or assistance actually contracted | Client meetings, on-site verification and defined handover | accepted assignments Q |
| assets | Reusable equipment provision | conditional | Actual provider-owned or leased equipment used; upstream scope checked | Native equipment, repair and retirement history | asset-specific native capacity, then Q |
| support | Shared facilities and retained service duties | conditional | Actual workplace, secure archive or post-delivery support responsibility | Causally assigned facilities and finite contracted future duties | matched interval activity, then Q |
| waste | Confidential paper waste handling | conditional | Actual paper waste; other streams require separate cards | Producer, carrier and treatment operator stage reconciliation | historical generating cohort Q |


### Process: Financial diagnosis, modelling and advice (`analysis`)

#### Inputs

##### Product flows

###### Alternating current (`analysis_electricity`)

Meter or measured power-duration and site meter reconciliation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × metered kWh assigned to analysis / Q; retain meter boundary
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_analysis_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analysis_electricity)
  - Upper: max(H_analysis_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for analysis_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virtual CPU computing service (`cloud_compute`)

Export workload/job and reservation logs, reconcile invoice; map a matching provider reference unit without equating CPU and kWh.

- Selected flow: Virtual CPU computing service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Provider logged vCPU-hours for valuation, liquidity modelling or data-room analysis / Q; idle reserved capacity remains assigned
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_cloud_compute`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: vCPU-hour
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Financial database access service (`financial_database`)

Licence/access record and cohort allocation; validate supplier service definition, covered storage/network and user scope.

- Selected flow: Financial database access service
- Flow property / unit: Access time / account-day
- Amount rule: Contracted database account-days causally used by assignments / Q; separate data acquisition from computing
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_financial_database`
- Sources: `ghg-product-2011`

###### Financial management consulting service (`subcontract_advice`)

Read subcontract, deliverables and acceptance; record supplier boundary and quantity S before recursive expansion.

- Selected flow: Financial management consulting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual accepted compatible subcontract S / original output Q; expand only S/R_s times its independently compatible supplier vector, then divide once by Q. R_s is supplier reference, not Q plus S. Separate incompatible services.
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_subcontract_advice`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_advice)
  - Upper: max(H_subcontract_advice)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_advice
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated wood-free printing paper (`printing_paper`)

Weigh issued stock or count sheets with measured grammage and area; reconcile opening, receipts, usable closing and losses.

- Selected flow: Uncoated wood-free printing paper
- Flow property / unit: Mass / kg
- Amount rule: Disclose physical issues and irreversible unused losses separately from current manufacturing-equivalent release. Card burden quantity = unposted native equivalents released from identified lots / original Q; carried vector release / original Q is used directly, not supplier-expanded again. Previously posted lot withdrawal has zero additional manufacture. Retain grade, fibre composition, recycled content and supplier lot evidence; wood-free means principally chemical-pulp fibre, not absence of wood pulp.
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_printing_paper`
- Sources: `ghg-product-2011`; `cepi-woodfree-glossary`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Operational assistance and acceptance (`delivery`)

#### Inputs

##### Product flows

###### Passenger rail transport service (`rail_travel`)

Tickets, route distance and passenger roster; add separate cards for other actual modes, lodging and relevant trips.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual business passenger-km for financial site visits and client assistance / Q; zero only with documented absence
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

###### Alternating current (`delivery_electricity`)

Record meeting room/equipment power, duration and users; avoid electricity already included in host/venue supplier service.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × metered or reconciled client-session kWh / Q; include training or system demonstration only when actually delivered
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_delivery_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_electricity)
  - Upper: max(H_delivery_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Financial management consulting service (`accepted_service`)

Obtain client acceptance against specified questions, deliverables, support term and quality; deduplicate task and amendment IDs.

- Selected flow: Financial management consulting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_accepted_service`
- Sources: `un-cpc3-2025`

##### Waste flows

##### Elementary flows

### Process: Reusable equipment provision (`assets`)

#### Inputs

##### Product flows

###### Portable computer (`laptop_provision`)

Asset serial/purchase or lease and original supplier inventory; remaining burden and prospective capacity history; no assumed lifetime.

- Selected flow: Portable computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Current manufacturing-equivalent input = opening N_rem*h/H_rem / original cohort Q; carried vector = opening V_rem*h/H_rem / original Q, without re-expansion. Physical custody count is separate. Apply the current remaining-capacity version, never original N0 times a revised remaining share.
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_laptop_provision`
- Sources: `ghg-product-2011`

###### Lithium-ion laptop battery (`battery_repair`)

Repair work order, battery chemistry, weighed mass and asset ID; separate removed battery waste and actual treatment route.

- Selected flow: Lithium-ion laptop battery
- Flow property / unit: Mass / kg
- Amount rule: For this battery event only: current manufacturing-equivalent mass = opening N_rem,b*h_b/H_rem,b / original cohort Q; release opening V_rem,b*h_b/H_rem,b / Q without re-expansion. Original replacement mass, physical installed/removed mass and prior-posted burden are separate; use battery-specific evidenced capacity and history.
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_battery_repair`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_repair)
  - Upper: max(H_battery_repair)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Shared facilities and retained service duties (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Site total meter minus separately metered process uses; physical driver for shared interval, finite future support scenario separately versioned.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × reconciled facilities/archive/support kWh / Q of responsible service cohort, separate from analysis and delivery
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_support_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District heat supplied as hot water (`district_heat`)

Read heat meter and supplier delivery boundary; split actual alternative fuel or steam into their own cards.

- Selected flow: District heat supplied as hot water
- Flow property / unit: Energy / MJ
- Amount rule: Metered delivered thermal energy causally assigned / original cohort Q; do not add building fuel when supplier heat includes it
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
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

###### Potable tap water (`potable_water`)

Read utility meter, occupancy and shared-user scope; trace wastewater separately if actually discharged.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Measured site water assigned by documented occupancy or dedicated use / Q; convert litres /1000
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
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

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Difluoromethane, to air (`r32_leak`)

HVAC contractor charge/recovery and cylinder stocks, equipment chemistry; other refrigerants require individual species cards, not CO2 fuel formula.

- Selected flow: Difluoromethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual R32 escaped mass, from charge balance corrected for recovery and stock, allocated to interval users / Q; only actual R32 equipment
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_r32_leak`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r32_leak)
  - Upper: max(H_r32_leak)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r32_leak
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Confidential paper waste handling (`waste`)

#### Inputs

##### Product flows

###### Confidential waste-paper shredding service (`paper_treatment`)

Obtain operator lot receipt and completion certificate and covered shredding/recycling scope; add actual transport and downstream routes separately if uncovered.

- Selected flow: Confidential waste-paper shredding service
- Flow property / unit: Treated mass / kg
- Amount rule: Documented actually completed shredding kg / original generating Q; dispatched or received kg alone cannot establish completion
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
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

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Confidential printed-paper waste (`waste_paper`)

Weigh producer waste and match secure bins, carrier and operator lots; unfinished waste remains stock with explicit scenario.

- Selected flow: Confidential printed-paper waste
- Flow property / unit: Mass / kg
- Amount rule: Actually generated waste kg / generating cohort Q; retain event identity through storage, dispatch, receipt and treatment without re-generation
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per declared reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide` | shared current resources | Subdivide direct uses first. Allocate each remaining native quantity N_j by a justified physical activity driver d_ij over all beneficiaries in the same interval; a_ij=d_ij/sum_i d_ij. Include failed/abandoned work, idle/reserved capacity and non-study users. Reconcile shares to1, disclosing disposition of idle capacity. Consultant hours can be a tested driver for appropriate resources; they are not the output. Revenue or financial asset value is not a default physical driver. If physical relations fail, justify another relationship and sensitivity. | `ghg-product-2011` |
| `native_expansion` | each source event | Classify every event before calculation: compatible product/service input, carried inventory burden, direct elementary emission, waste custody transfer, or accepted output. Only compatible product/service inputs may use independently recorded supplier reference R_s in the same native unit and supplier vector V_s. For cohort-total N with allocation a, native result=a*N/Q and expanded result=(a*N/R_s)*V_s/Q. If n or v is already normalized per original Q, retain n or v unchanged; input expansion from normalized n is n/R_s*V_s, with no further division by Q. Record basis_status=cohort_total or normalized_per_reference and original_Q. Carried vectors are released directly, not expanded a second time. Direct R32 release uses allocated emitted kg/Q with species identity and no supplier R; waste custody uses measured kg/Q with no supplier R or implied treatment factor; accepted output is Q/Q=1 Item(s), with no supplier R. Record actual accepted subcontract S and its independently qualified supplier R_s; expand S/R_s*V_s once and normalize by accepted output Q. There is no identity equating Q+S to a supplier reference. Never add money or incompatible services to Q. Preserve supplier inclusion and internal-transfer overlap evidence. | `ghg-product-2011` |
| `asset_conservation` | actual reusable assets only | For each actual laptop acquisition or independent battery-repair event, separate physical custody from native manufacturing-equivalent and expanded-vector ledgers. Record event/asset IDs, original N0, compatible supplier R_s, supplier V_s, V0=N0/R_s*V_s, original capacity definition/version and evidence, prior posted N_hist/V_hist, opening N_rem/V_rem/H_rem, cohort current h and other-user/failed/idle h_o, and closing balances. A current native release is N_rem*h/H_rem, not N0*h/H_rem; the carried vector release is V_rem*h/H_rem and is not supplier-expanded again. All releases plus closing equal opening; cumulatively N0=N_hist+released+closing and V0=V_hist+released+closing. A prospective capacity revision changes only remaining H_rem with version/reason/effective interval; original capacity and used history remain recorded as earlier versions, and N_rem/V_rem do not change. Battery mass and V0 have their own acquisition date, prior posting, independently justified future beneficiaries and remaining capacity; they do not borrow the laptop lifetime or replay the full replacement mass each assignment. Physical equipment and installed/removed battery quantities stay in custody until actual transfer/retirement, separately from equivalent releases. Retirement settles remaining equivalents/vectors exactly once to evidenced responsible historical cohorts and original Q; actual waste/transport/treatment are separate new events. Supplier-included lease manufacture/repair/end-of-life cannot be added again. | `ghg-product-2011` |
| `stock_treatment` | paper stock and waste cohorts | Consumable lots have separate physical, manufacturing-equivalent and carried-vector ledgers.  For every lot/event retain original procurement N0/R_s/V0, prior-posted native equivalent/vector and beneficiary original Q, current physical opening, unposted equivalent/vector opening, receipt status, issue/loss membership, current burden release and closing. Physical withdrawal of previously posted stock creates no new manufacturing burden; unposted stock releases only its own remaining native equivalent and carried vector once, including irreversible unused loss. Do not expand already carried vectors again or charge usable closing stock.  Generation, receipt and completion remain distinct, and original generating Q is fixed even when current Q changes or is zero. Finite contractual support/archive/security and pending waste obligations use the event register below with original cohort, responsible party, interval, role-specific native amount/unit, status and versioned settlement. Current shredding is an operating event; no independent lifetime-obligation amortization is asserted. Actual completion replaces its uniquely matched scenario or posts the difference against prior booked vector once; pending/incomplete duties and route uncertainty remain explicit. For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. | `ghg-product-2011` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_analysis_electricity | analysis | analysis_electricity | primary event record | meter; kWh; job IDs; interval; allocation driver; supplier scope; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Meter or measured power-duration and site meter reconciliation; 3.6 × metered kWh assigned to analysis / Q; retain meter boundary | MJ | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_cloud_compute | analysis | cloud_compute | primary event record | job; vCPU-hours; region; hardware; period; reservation; provider dataset coverage; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID; contract_ID; duty_ID; event_ID; scenario_ID/version; actual_ID/version; replaces_ID; settlement_ID/version and posted_once key; original cohort_ID/Q; responsible_party; start/end and finite deadline; native amount/unit and measurement; compatible supplier R_s/unit/V_s only for input events; basis_status; actual/scenario/pending status; prior_posted vector and native amount; replacement total or delta; settlement history and residual pending coverage | Export workload/job and reservation logs, reconcile invoice; map a matching provider reference unit without equating CPU and kWh; Provider logged vCPU-hours for valuation, liquidity modelling or data-room analysis / Q; idle reserved capacity remains assigned; Settle by unique event/scenario/replacement IDs against prior posted native/vector, preserve original Q and pending coverage; never add actual total over unreversed scenario. | vCPU-hour | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_financial_database | analysis | financial_database | primary event record | contract; account-days; access logs; licence scope; beneficiaries; supplier reference; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Licence/access record and cohort allocation; validate supplier service definition, covered storage/network and user scope; Contracted database account-days causally used by assignments / Q; separate data acquisition from computing | account-day | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_subcontract_advice | analysis | subcontract_advice | primary event record | subcontract ID; scope; accepted S; dates; provider boundary; overlap IDs; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Actual accepted compatible subcontract S / original output Q; expand only S/R_s times its independently compatible supplier vector, then divide once by Q. R_s is supplier reference, not Q plus S. Separate incompatible services. | Item(s) | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_printing_paper | analysis | printing_paper | primary event record | lot_ID; procurement event_ID; original N0/R_s/V0; original beneficiary_Q; prior_posted native_equivalent/vector and posting_ID; physical opening/receipts/issues/unused_losses/closing; unposted equivalent/vector opening; receipt posting_status; issue/loss lot membership; current native_equivalent/vector release; unposted closing; supplier grade/fibre composition/recycled content; measured sheet area/grammage or mass; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Disclose physical issues and irreversible unused losses separately from current manufacturing-equivalent release. Card burden quantity = unposted native equivalents released from identified lots / original Q; carried vector release / original Q is used directly, not supplier-expanded again. Previously posted lot withdrawal has zero additional manufacture. Retain grade, fibre composition, recycled content and supplier lot evidence; wood-free means principally chemical-pulp fibre, not absence of wood pulp. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_rail_travel | delivery | rail_travel | primary event record | trip; passengers; distance; mode; purpose; class; interval; supplier scope; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Tickets, route distance and passenger roster; add separate cards for other actual modes, lodging and relevant trips; Actual business passenger-km for financial site visits and client assistance / Q; zero only with documented absence | passenger-km | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_delivery_electricity | delivery | delivery_electricity | primary event record | session; equipment; power; hours; people; venue coverage; allocation; Q; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Record meeting room/equipment power, duration and users; avoid electricity already included in host/venue supplier service; 3.6 × metered or reconciled client-session kWh / Q; include training or system demonstration only when actually delivered | MJ | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_accepted_service | delivery | accepted_service | primary event record | assignment; stratum; scope; covered entities; deliverables; acceptance; start/end; support end; Q; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; native direct/custody/output quantity; no supplier reference or supplier expansion | Obtain client acceptance against specified questions, deliverables, support term and quality; deduplicate task and amendment IDs; Q / Q = 1 Item(s) for compatible accepted assignments; incomplete and failed work adds burden but not accepted output | Item(s) | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_laptop_provision | assets | laptop_provision | primary event record | acquisition/repair event_ID; asset_ID; original N0/unit; supplier R_s/unit and V_s; original V0; capacity evidence and capacity_version/effective interval; prior_posted N_hist/V_hist; opening N_rem/V_rem/H_rem; current cohort h and original_Q; other-user/failed/idle h_o; closing N_rem/V_rem/H_rem; physical opening/installed/removed/transferred/retired/closing; retirement event_ID and responsible historical cohorts; supplier inclusions; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage | Current manufacturing-equivalent input = opening N_rem*h/H_rem / original cohort Q; carried vector = opening V_rem*h/H_rem / original Q, without re-expansion. Physical custody count is separate. Apply the current remaining-capacity version, never original N0 times a revised remaining share. | Item(s) | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_battery_repair | assets | battery_repair | primary event record | acquisition/repair event_ID; asset_ID; original N0/unit; supplier R_s/unit and V_s; original V0; capacity evidence and capacity_version/effective interval; prior_posted N_hist/V_hist; opening N_rem/V_rem/H_rem; current cohort h and original_Q; other-user/failed/idle h_o; closing N_rem/V_rem/H_rem; physical opening/installed/removed/transferred/retired/closing; retirement event_ID and responsible historical cohorts; supplier inclusions; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage | For this battery event only: current manufacturing-equivalent mass = opening N_rem,b*h_b/H_rem,b / original cohort Q; release opening V_rem,b*h_b/H_rem,b / Q without re-expansion. Original replacement mass, physical installed/removed mass and prior-posted burden are separate; use battery-specific evidenced capacity and history. | kg | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_support_electricity | support | support_electricity | primary event record | site meter; process subtraction; occupancy; archive storage; support duty; interval; original cohort Q; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID; contract_ID; duty_ID; event_ID; scenario_ID/version; actual_ID/version; replaces_ID; settlement_ID/version and posted_once key; original cohort_ID/Q; responsible_party; start/end and finite deadline; native amount/unit and measurement; compatible supplier R_s/unit/V_s only for input events; basis_status; actual/scenario/pending status; prior_posted vector and native amount; replacement total or delta; settlement history and residual pending coverage | Site total meter minus separately metered process uses; physical driver for shared interval, finite future support scenario separately versioned; 3.6 × reconciled facilities/archive/support kWh / Q of responsible service cohort, separate from analysis and delivery; Settle by unique event/scenario/replacement IDs against prior posted native/vector, preserve original Q and pending coverage; never add actual total over unreversed scenario. | MJ | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_district_heat | support | district_heat | primary event record | heat meter; MJ; interval; site; driver; supplier generation coverage; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Read heat meter and supplier delivery boundary; split actual alternative fuel or steam into their own cards; Metered delivered thermal energy causally assigned / original cohort Q; do not add building fuel when supplier heat includes it | MJ | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_potable_water | support | potable_water | primary event record | water meter; m3; occupants; period; discharge destination; supplier boundary; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID | Read utility meter, occupancy and shared-user scope; trace wastewater separately if actually discharged; Measured site water assigned by documented occupancy or dedicated use / Q; convert litres /1000 | m3 | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_r32_leak | support | r32_leak | primary event record | asset; R32; opening charge; additions; recovered; closing charge; leaks; interval; allocation; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; native direct/custody/output quantity; no supplier reference or supplier expansion | HVAC contractor charge/recovery and cylinder stocks, equipment chemistry; other refrigerants require individual species cards, not CO2 fuel formula; Actual R32 escaped mass, from charge balance corrected for recovery and stock, allocated to interval users / Q; only actual R32 equipment | kg | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_paper_treatment | waste | paper_treatment | primary event record | cohort; historical Q; dispatch; receipt; completion; operator stocks; process output/loss balance; provider scope; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; independently compatible supplier R_s/unit and V_s; normalized flag; prior expansion_ID; contract_ID; duty_ID; event_ID; scenario_ID/version; actual_ID/version; replaces_ID; settlement_ID/version and posted_once key; original cohort_ID/Q; responsible_party; start/end and finite deadline; native amount/unit and measurement; compatible supplier R_s/unit/V_s only for input events; basis_status; actual/scenario/pending status; prior_posted vector and native amount; replacement total or delta; settlement history and residual pending coverage; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Obtain operator lot receipt and completion certificate and covered shredding/recycling scope; add actual transport and downstream routes separately if uncovered; Documented actually completed shredding kg / original generating Q; dispatched or received kg alone cannot establish completion; Settle by unique event/scenario/replacement IDs against prior posted native/vector, preserve original Q and pending coverage; never add actual total over unreversed scenario. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |
| cp_waste_paper | waste | waste_paper | primary event record | event; cohort Q; generation; producer opening/closing; dispatch; transit opening/closing; receipt; operator opening/closing; completion; source-event_ID; responsible collector; original_Q; interval; basis_status=cohort_total or normalized_per_reference; role and direct/supplier/carried coverage; native direct/custody/output quantity; no supplier reference or supplier expansion; contract_ID; duty_ID; event_ID; scenario_ID/version; actual_ID/version; replaces_ID; settlement_ID/version and posted_once key; original cohort_ID/Q; responsible_party; start/end and finite deadline; native amount/unit and measurement; supplier fields absent for this custody row; basis_status; actual/scenario/pending status; prior_posted vector and native amount; replacement total or delta; settlement history and residual pending coverage; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh producer waste and match secure bins, carrier and operator lots; unfinished waste remains stock with explicit scenario; Actually generated waste kg / generating cohort Q; retain event identity through storage, dispatch, receipt and treatment without re-generation; Settle by unique event/scenario/replacement IDs against prior posted native/vector, preserve original Q and pending coverage; never add actual total over unreversed scenario. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Each event; monthly reconciliation | Full source interval and original service cohort; retain prior/future separately | Named provider/client/supplier sites and all shared users | per declared reference flow | Raw records, unit/conversion, owner, source-event ID, supplier inclusions, reconciliation and uncertainty retained |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_once` | compatible service cohort | Classify every event before calculation: compatible product/service input, carried inventory burden, direct elementary emission, waste custody transfer, or accepted output. Only compatible product/service inputs may use independently recorded supplier reference R_s in the same native unit and supplier vector V_s. For cohort-total N with allocation a, native result=a*N/Q and expanded result=(a*N/R_s)*V_s/Q. If n or v is already normalized per original Q, retain n or v unchanged; input expansion from normalized n is n/R_s*V_s, with no further division by Q. Record basis_status=cohort_total or normalized_per_reference and original_Q. Carried vectors are released directly, not expanded a second time. Direct R32 release uses allocated emitted kg/Q with species identity and no supplier R; waste custody uses measured kg/Q with no supplier R or implied treatment factor; accepted output is Q/Q=1 Item(s), with no supplier R. Record actual accepted subcontract S and its independently qualified supplier R_s; expand S/R_s*V_s once and normalize by accepted output Q. There is no identity equating Q+S to a supplier reference. Never add money or incompatible services to Q. Preserve supplier inclusion and internal-transfer overlap evidence. | role; basis_status; N or normalized n; a; supplier R_s/V_s only for inputs; original_Q; prior expansion_ID | per accepted assignment inventory | `ghg-product-2011` |
| `subcontract_expansion` | compatible accepted subcontract | Record actual S and independent compatible supplier R_s, vector V_s and covered duties; cohort vector=S/R_s*V_s and normalized vector=(S/R_s*V_s)/Q once. Accepted output Q is unchanged; no Q+S identity. | S; R_s; V_s; original_Q; basis_status | native S/Q and unique expanded vector | `ghg-product-2011` |
| `waste_stages` | each historical waste cohort | Consumable lots have separate physical, manufacturing-equivalent and carried-vector ledgers.  For every lot/event retain original procurement N0/R_s/V0, prior-posted native equivalent/vector and beneficiary original Q, current physical opening, unposted equivalent/vector opening, receipt status, issue/loss membership, current burden release and closing. Physical withdrawal of previously posted stock creates no new manufacturing burden; unposted stock releases only its own remaining native equivalent and carried vector once, including irreversible unused loss. Do not expand already carried vectors again or charge usable closing stock.  Generation, receipt and completion remain distinct, and original generating Q is fixed even when current Q changes or is zero. Finite contractual support/archive/security and pending waste obligations use the event register below with original cohort, responsible party, interval, role-specific native amount/unit, status and versioned settlement. Current shredding is an operating event; no independent lifetime-obligation amortization is asserted. Actual completion replaces its uniquely matched scenario or posts the difference against prior booked vector once; pending/incomplete duties and route uncertainty remain explicit. For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | event_ID; scenario_ID/version; actual_ID/version; settlement_ID; prior_posted vector; original_Q; generation; dispatch; receipt; completion; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | closed stocks and unique actual/scenario settlement | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `functional_compatibility` | accepted_service | Compare strata, scope, duration, quality and delivery responsibility; publish disaggregated results if incompatible | contract and acceptance |
| `temporal_ownership` | all events | Original generating Q, interval and owner frozen; non-study and failed work remain in allocation denominator; no late-waste reassignment to current output | versioned event and reconciliation ledger |
| `evidence_limits` | all sources | General sources support only their stated principles. No empirical default inventory, current legal compliance, generic equipment life or universal treatment is established. Unmatched upstream references, unknowns and scenarios are disclosed. | source role, primary measurements and gap register |


### Illustrative conservation checks

Synthetic role checks, not empirical inputs: accepted Q=2 assignments and independent accepted subcontract S=3 assignments. Its compatible supplier reference R_s=2 assignments has vector component V_s=10 units: subcontract cohort vector=3/2*10=15, per-output7.5, native1.5 assignments per output. S does not alter Q or R_s. A normalized input n=1.5 with basis_status=normalized_per_reference gives1.5/2*10=7.5 and is not divided by Q again. Shared electricity100kWh divides analysis40, delivery10, support30 and non-study/failed/idle20; studied80kWh=288MJ, or144MJ/output. With compatible supplier R_s=10MJ and V_s=5 units, cohort144 units and normalized72; this hypothetical supplier vector does not establish a real factor. Direct measured R32 emission0.06kg to this cohort is0.03kg/output with no supplier R. Waste generation4kg is2kg/output for custody only, with no supplier R; accepted output2/2=1 Item(s) with no supplier R.

Synthetic asset event A: physical custody1 laptop; N0=1 Item, supplier R_s=2 Items, V_s=240 units, so original V0=120. Capacity version1 H0=1000 device-hours; prior400 hours posted N_hist=0.4 and V_hist=48, opening remaining600 hours/0.6 Items/72 units. Current cohort C1 Q1=2 uses100 hours, posting0.6*100/600=0.1 Items and72*100/600=12 units; other/failed/idle uses50 hours, posting0.05/6. Closing450/0.45/54. Prospective version2 resets only evidenced remaining capacity to300 hours, retaining original capacity and550 used hours in version1 history; remaining native0.45/vector54 are unchanged. C2 Q2=3 uses50 hours, releasing0.45*50/300=0.075 Items and9 units; closing250/0.375/45. Retirement event A-ret releases0.375/45 once: documented historical responsibility60% C1 and40% C2 gives C1 retirement0.225/27 and C2 retirement0.15/18. Total native1=0.4+0.1+0.05+0.075+0.225+0.15; vector120=48+12+6+9+27+18. C1 total native0.325/Q1=0.1625 and vector39/Q1=19.5; C2 native0.225/Q2=0.075 and vector27/Q2=9. Historical0.4/48 and other0.05/6 remain separately posted. Physical custody stays1 until actual retirement transfer, then0; equivalent releases do not physically remove fractions. Actual e-waste treatment is separately evidenced, not this manufacturing residual.

Synthetic independent battery event B: measured original replacement mass N0,b=2kg, supplier R_s,b=4kg and V_s,b=40 units gives V0,b=20. Independently evidenced battery capacity version1 is1000 battery-device-hours, not inherited from laptop A. Prior200 hours posted0.4kg/4 units leaves800 hours/1.6kg/16 units. C1 Q1=2 uses100 hours, releasing0.2kg/2 units; other/idle100 hours releases0.2/2; closing600/1.2/12. Prospective version2 remaining capacity300 hours leaves1.2/12 unchanged. C3 original Q3=4 uses100 hours, releases0.4/4, closing200/0.8/8. Retirement B-ret settles0.8/8 once,80% to C1 and20% C3 under documented historical responsibility:0.64/6.4 and0.16/1.6. Native2=0.4+0.2+0.2+0.4+0.64+0.16 and vector20=4+2+2+4+6.4+1.6. C1 current-plus-retirement0.84kg/2=0.42kg and8.4/2=4.2 units per original assignment; C3 0.56kg/4=0.14kg and5.6/4=1.4 units. Installed physical mass2kg remains in custody until actual removal, with measured removed battery waste and handling separately recorded; it is not procured anew at each release.

Synthetic mixed paper lots for original cohort Q=2: physical opening5kg comprises lot P2kg whose manufacturing equivalent2kg/vector4 was already posted to that same cohort in a prior period, and lot U3kg carrying unposted equivalent3kg/vector6. New lot V receipt3kg carries unposted3kg/vector6. Physical total8kg; original manufacture vector total16=prior-posted4+unposted opening6+new6. Issue4kg consists P2+U2; unused irreversible loss1kg is U1; usable closing is V3. Physical8=issued4+loss1+closing3. Current manufacture release from U is equivalent3kg/vector6=use2kg/4 units+unused loss1kg/2 units; P physical withdrawal has no new manufacture, and V3kg/vector6 remains unposted. Burden16=prior4+current6+closing6; equivalent8=prior2+current3+closing3. Current per original assignment is1.5kg-equivalent/3 units, physical issue-plus-loss2.5kg disclosed separately. Cumulative same-cohort manufacture prior4+current6 gives5 units per original assignment; no carried vector is expanded again. The unused loss is charged once,1 unit per assignment; subsequent waste handling is a separate event.

Synthetic finite duty register, original cohort C1/Q=2 and supplier R_s=5MJ with vector V_s=2 units: F1 archive electricity months1–3 (responsible provider, contract K1) scenario F1-s1=10MJ/4 units, actual F1-a1=12MJ/4.8, replacement settlement F1-z1 points to F1-s1 and posts delta+0.8 once. F2 contracted correction-support electricity month4 (provider,K1) scenario F2-s1=20MJ/8, actual F2-a1=15MJ/6, F2-z1 posts delta-2 once. F3 finite secure-retention electricity months5–6 scenario F3-s1=5MJ/2 remains pending with stated uncertainty and no actual certificate. Scenario native35MJ/vector14; after settlements actual27MJ plus pending5MJ=32MJ, vector4.8+6+2=12.8. Prior14 plus deltas0.8-2=12.8, or6.4 per original assignment, never divided by current Qnew=3. F1/F2 scenario versions become superseded; retain their prior posted records and the unique posted_once settlement keys, never post actual totals on top of unchanged scenarios. F3 remains scenario, not completed evidence. These are finite individual events with deadlines, not lifetime shares. Electricity included in supplier archive service is not separately added. Other actual archive/security/support duties require the same register and their own atomic row/protocol.

Synthetic historical paper waste Qold=2: interval1 producer opening2+generation4-dispatch5=closing1kg; transit0+dispatch5-receipt4=1kg; operator0+receipt4-completed3=1kg. Completed3 yields2.7kg recovered paper+0.3kg residues=3; do not subtract these again from operator untreated1. Completed3+untreated producer/transit/operator3=historical initial2+generation4=6. Interval2 current Qnew=3: producer1+0-1=0; transit1+1-2=0; operator1+2-3=0. Second completed3 yields2.7+0.3; total6=5.4 recovered+0.6 residues, whose actual downstream routes remain separately required. Operator-compatible supplier reference is R_s=2kg completed shredding: original W1-s1 for first3kg and W2-s1 for second3kg each use scenario V_s=2 units per2kg, posting3+3=6. Completed event W1-a1 has V_s=2.4 per2kg, giving3.6; W1-z1 replaces its prior3 with delta+0.6 once while W2 remains pending3. Interval2 W2-a1 has V_s=2.2 per2kg, giving3.3; W2-z1 replaces prior3 with delta+0.3 once. Final6.9/Qold2=3.45, not divided by Qnew3. Native completion is6kg, custody is not expanded through R_s, and repeated receipt/completion messages with the same event/settlement IDs cannot post again. Scenario/actual vectors are synthetic only, not treatment factors.

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_qualified` | reference and applicability | Require signed scope, function/quality/duration and accepted Q>0; test functional compatibility before pooling or comparison. Record all qualifiers and separate excluded managed-finance execution. A count property confirms counting only, not service identity. | `un-cpc3-2025` |
| `inventory_complete` | every process and row | Each actual exchange needs one atomic name, correct direction/type, unit, owned protocol, period, source event and measured supplier reference where expanded. Missing UUID or property support stays unresolved, not substituted by a name match or zero. Audit disjoint utility boundaries and supplier inclusions, additional material processes, remaining support duties, and species-specific release evidence. No automatic avoided-emission credit or generic factor is permitted. | `ghg-product-2011` |
| `balances` | native, stock and history ledgers | Require finite values, unit conversions, shares summing1, separate native/R/vector/Q, stock closure, frozen original Q, asset residual and matched producer/transit/operator balances. Treat unresolved supplier matching, unsupported capacity or incomplete future treatment as manual_review, not compliance. Illustrative arithmetic demonstrates conservation only and is not an empirical input. | `ghg-product-2011` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Provider foreground financial consulting inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Declared compatible assignment strata with matched boundaries and service quality |
| excluded_use | Generic money-to-impact conversion; financial portfolio footprint; investment returns or client-wide avoided impacts; incompatible assignment comparison |
| required_metadata | Provider, stratum, geography, dates, Q, failed work, support horizon, duties, upstream R and inclusion, asset/stock provenance, allocation, unresolved identities |
| required_quality_disclosure | Measured vs forecast, future coverage, supplier mismatch, capacity uncertainty, UUID/support gaps and no scientific approval implied |
| update_trigger | Service scope, acceptance, supplier, duties, asset capacity or route change; actual completion or scenario replacement |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30June2025, PDF413–414. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete parent and83112 inclusion/exclusion scope only; no LCA method or numeric inventory |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF30,33,64–65 (printed28,31,62–63). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function/magnitude/duration/quality and allocation hierarchy; detailed candidate protocols authored here; GHG scope does not establish full multi-impact compliance, current law, factors, service life or sector defaults |
| cepi-woodfree-glossary | handbook | CEPI Sustainability Platform, Glossary, entries Uncoated Woodfree Paper and Woodfree Paper or Board, retained2026-11-24 snapshot independently checked with official live page2026-12-04. https://sustainability.cepi.org/glossary/ | Paper-grade terminology only: predominantly chemical pulp, possibly small other-pulp fraction; not tree-free. Actual composition, recycled content and procurement grade require supplier/lot evidence; no inventory factor or typical recipe inferred. |
