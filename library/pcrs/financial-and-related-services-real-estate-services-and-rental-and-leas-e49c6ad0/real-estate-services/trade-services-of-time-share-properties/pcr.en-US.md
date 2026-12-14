---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-time-share-properties
status: candidate
content_maturity: authored_methodology
language: en-US
sync_with: pcr.zh-CN.md
---

# Trade services of time-share properties

## 1. Scope and Applicability

This cross-provider category covers sale on own account of time-share properties: first sale and resale of a declared property interest or property-backed recurring accommodation right. CPC 72123 under 72/721/7212 says only sale on own account of time-share properties; the trading-stock limitation and fixed-asset exclusion printed for sibling 72121/72122 are not imported here. Seller inventory/fixed-asset treatment is disclosed, not an automatic exclusion. A branded club name alone cannot establish applicability. [un-cpc3-2025]

Keep deeded ownership and contractual right-to-use strata, fixed/floating/rotating intervals, fractional shares, alternate-year rights, divisible lockoff units and property-backed points within the category where the actual sale transfers such a right. These are not functionally equivalent; each dataset describes one homogeneous right specification. Points redeemable for discounts alone, standalone exchange-club administration, fee brokerage/appraisal, fee property management, ongoing rental and lodging operation are distinct products; include their purchased contribution only when actually necessary to this transfer or included fulfilment. A mixed contract is subdivided with one owner for every activity. The FTC product descriptions are illustrative historical US forms, not a universal legal definition or current-law restriction. [ftc-timeshare-2005]

The product includes its physical accommodation carrier and attributable land/common facilities, not merely document processing or money exchanged. The core result is a transfer-gate dataset with physical property provenance and seller holding/preparation burdens. The same right requires a separately reported use/maintenance/end-of-life extension over an evidenced finite horizon for a whole-function study. An indefinite right is retained in scope but cannot be declared a completed-lifetime result by inventing its duration. Climate methods cited below support functional description, building stages and allocation principles; this candidate does not claim all-impact LCA or RICS compliance.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-time-share-properties |
| classification_refs | CPC 3.0 72123; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Own-account first sale/resale of time-share property interests and property-backed recurring use rights, across providers and the strata in section 1 |
| excluded_products | Standalone brokerage, management, appraisal, exchange administration, discount membership, ongoing rental/lodging, construction service and financing as independent outputs |
| representative_product | One completed transfer of one specified time-share property right package; no representative numeric duration, floor area or occupancy is assumed |
| production_route | Acquire or develop property/right; retain carrier provenance; prepare and hold; market, verify and complete transfer; separately model contractual fulfilment and carrier lifecycle extension |
| market_state | New or existing, furnished or unfurnished, as actually transferred; disclosed seller accounting classification and remaining contractual obligations |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Transfer one enforceable specified time-share property interest/right package on own account with its physical carrier and declared obligations |
| How much | One completed package of the same specification; Q is the positive count of accepted completed packages in one declared cohort, never count of weeks, points or occupied nights |
| How well | Identified property/pool, usable floor area, allowed occupants and accessibility/amenity/condition class; assured versus availability-dependent use, reservation priority and actual rights conveyed |
| How long or cycle | One completed transfer cycle at documented completion; recurring entitlement start/end, interval and frequency are contract facts. Declare finite H and exact calendar for any extension; indefinite duration remains explicit |
| reference_flow_link | ts_right_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed time-share property right transfer package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Own-account seller role; first sale/resale; seller inventory/fixed-asset treatment; property/pool and physical component IDs; deeded/right-to-use and jurisdiction; ownership fraction and land/common-facility rights; fixed/floating/rotating/points mechanism and contract version; interval duration/frequency/season and reservation priority; points issue/redemption/expiry and pool capacity; lockoff geometry and simultaneous capacity; occupancy/area/quality/amenities/condition; entitlement start/end or indefinite status; completion and reversal definition; cohort observation window and calendar/timezone; current/prospective/remaining burden ledger; transfer-gate or explicit extended horizon H; property reference amount/scale and included lifecycle stages; actual parties responsible for maintenance, utilities, capital renewal and retirement |

All qualifiers must appear in the data package. Count support verifies count only: reference product identity remains unresolved and may not be inferred from this property/unit chain. Homogeneous aggregation requires equivalent contractual and physical specifications; otherwise issue separate strata, not a weighted average disguised as one right.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| mu_count | ts_right_output | Number of items | Item(s) | Q = accepted completed packages from cp_transfer; normalize B/Q once. A signed application, deposit, unsuccessful sale, cancellation or unresolved acceptance is not a completed output. Retain its actual work in the cohort or carry-forward ledger. Unknown Q or Q=0 blocks normalization and retains absolute B. |
| mu_time | all inventory rows | Elapsed time | h | Use timezone-stamped half-open intervals [start,end), clip to observation/horizon endpoints, include actual leap days; h=elapsed seconds/3600. Calendar entitlement weeks, nights, billing months and years use their actual schedules; no 52-week or 365-day equivalence is presumed. |
| mu_carrier | ts_building | Physical property share | Item(s) | One original building-equivalent retains original physical scale A0 and supplier reference R. This card uses Item(s): when a supplier vector is per R_m2 m2, first build its whole-original-building vector V0=(A0/R_m2)*V_m2, then use R=1 Item(s); do not use the attributed area to build V0. Area of an attributed interest never substitutes for whole-building supplier reference. Contract fractions and time-capacity fractions require audited disjoint rights and all beneficiaries, retained/unsold/idle capacity. No generic points-to-area/night or right-to-lifetime conversion. |
| mu_units | all inventory rows | Native quantity | native unit | Electricity MJ=3.6*kWh; raw/native/disjoint attribution/B/B-per-Q are distinct stages. A pre-attributed source bypasses another share. Supplier vectors have explicit positive compatible R and expand once after normalization; no vector is a native quantity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified property/right entering seller possession with original whole-property inventory, prior-stage allocations, remaining burden and physical condition; new-development and existing-resale provenance distinguished |
| starting_condition_role | Declared entry state, not a zero-impact assumption |
| product_classification_scope | Own-account time-share property transfer; do not replace the property by a brokerage transaction or vacation booking |
| recursive_input_rule | For a purchased same-category right, retain the verified incoming transfer dataset and its original carrier/phase ledger once. Decompose only missing stages; never recursively buy the same right or charge original manufacture again on each resale |
| upstream_dataset_requirement | Supplier vectors for identified building/components, capital equipment, utilities, travel and digital services must state original reference, geography, time, lifecycle stage, included inputs and allocation ownership; missing carrier history remains a gap |
| disclosure | Separate original carrier, seller holding/preparation and trade work from finite prospective fulfilment, use, renewal and end-of-life scenarios; disclose every cut-off, unavailable stage, party and transferred residual |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_carrier | physical property and common facilities | Include attributable construction/manufacture and site works, fit-out/furniture, relevant maintenance/repair/refurbishment, holding operations and eventual retirement, through stage-resolved supplier vectors or specific foreground rows. Include allocated land occupation/transformation only with measured area/time and actual site history; purchase price is not an elementary land flow. RICS modular stages are a decomposition aid, not numerical factors. | rics-wlc-2024 |
| b_gate | transfer cohort | Core transfer-gate result contains inherited unconsumed carrier burden plus actual seller preparation/holding and trade work. Record prior allocated stages and retained residual separately. Existing property is neither automatically impact-free nor charged as wholly new. Seller holding interval ends at completion; responsibilities continuing afterwards belong to a separately identified extension, not another copy in the gate result. | ghg-product-2011, rics-wlc-2024 |
| b_horizon | recurring right fulfilment | Extended result includes attributable property utility use, maintenance, capital renewal and ultimate treatment over evidenced finite H, with current measurements and prospective scenarios separately tagged. Contract expiry is not building demolition. Perpetual rights have no invented lifespan; unavailable future scope makes the study partial. RICS RSP is a comparison convention, not actual asset service life and is not adopted as a default here. | rics-wlc-2024 |
| b_ownership | supplier and participant activity | Assign every stage to one owner: supplier-contained building components/maintenance/utility inputs are not separately added. Include necessary sales inspections, closing travel, promotional stays and hosting actually caused by trade, including failed work. Buyer vacation travel and independent household consumption require a defined use scenario and attribution evidence, never automatic full attribution to the transfer. | ghg-product-2011 |
| b_occurrence | every physical route | Baseline cards are atomic candidates, not an exhaustive list or required technology. Document occurrence or demonstrated absence per site. Where actual fuel, refrigerant, cleaning chemical, replacement component, land flow, waste or emission is not listed, add its own chemically/physically specific card, protocol and identity gap before claiming completeness. Supplier modules may cover these only with inspected included-stage boundaries. | rics-wlc-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_property | Physical carrier, holding and fulfilment | required | Actual right's property and shared facilities; stage/horizon selected explicitly | foreground | Original whole property with conserved disjoint shares |
| p_trade | Own-account preparation and completion | required | All attempts and retained capacity serving the cohort | foreground | Q homogeneous accepted packages |

### Process: Physical carrier, holding and fulfilment (`p_property`)

#### Inputs

##### Product flows

###### Physical accommodation carrier (`ts_building`)

Mandatory quantity derivation: Apply c_remaining and c_stage to original building-equivalent stock; obtain B_carrier from cp_property with original whole-object reference. Apply c_output then c_expand; no B6/B7 utilities included in this carrier vector when collected below.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


The physical accommodation carrier enables the transferred right. Collect original building inventory, actual fit-out/furniture state and retained fractional responsibility under cp_property; this is not a purchase-price or paperwork input.

- Selected flow: Timeshare accommodation building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_property
- Sources: ghg-product-2011, rics-wlc-2024

###### Conditional interior repainting (`ts_repaint`)

Mandatory quantity derivation: If this exact work occurs and is not already in the carrier vector, obtain native attributed B_works in m2 by c_stage; c_output then c_expand with supplier m2 reference. Otherwise retain documented absence.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


A distinct repainting event prepares or maintains the property when documented. Measure accepted surface area and supplier-contained scope under cp_works.

- Selected flow: Interior wall repainting service
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_works
- Sources: ghg-product-2011, rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ts_repaint)
  - Upper: max(H_ts_repaint)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for ts_repaint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Property electricity (`ts_electricity`)

Mandatory quantity derivation: Meter actual holding or separately tagged extension electricity; c_stage converts kWh to MJ once and owns direct/shared branch, then c_output and c_expand. No supplier-contained electricity repeats.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


The property meter supplies holding or explicitly modeled fulfilment operations. cp_operation separates the actual intervals and all beneficiaries.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_operation
- Sources: ghg-product-2011, rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ts_electricity)
  - Upper: max(H_ts_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for ts_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Property water (`ts_water`)

Mandatory quantity derivation: If supplied, native metered m3 through c_stage, c_output and c_expand; retain losses separately and do not equate input with wastewater dispatch.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Potable water crosses the property supply boundary when actually consumed. cp_operation measures delivered volume independently of wastewater dispatch.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_operation
- Sources: ghg-product-2011, rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ts_water)
  - Upper: max(H_ts_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for ts_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional purchased district heat (`ts_heat`)

Mandatory quantity derivation: If district heat is actually purchased, reconcile delivered meter MJ and one ownership boundary through c_stage, c_output and c_expand. Onsite fuel requires its specific new input/emission rows.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Delivered district heat is an optional specific heating input. cp_operation retains heat-meter evidence and the supplier delivery boundary.

- Selected flow: District heating heat
- Flow property / unit: Energy / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_operation
- Sources: ghg-product-2011, rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ts_heat)
  - Upper: max(H_ts_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for ts_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Property wastewater dispatch (`ts_wastewater`)

Mandatory quantity derivation: Keep measured dispatch W_disp, opening/closing pending stock and evidenced actual treated W_treat as distinct m3 under cp_operation. c_stage and c_output retain dispatch as physical waste flow; only owned, evidenced actual W_treat expands under c_expand with compatible treatment R. Pending dispatch has no invented actual treatment; show missing downstream scope and any separately tagged future scenario. Do not stock-adjust measured dispatch again.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Domestic wastewater leaves the identified property for its actual downstream route. cp_operation records dispatch, storage reconciliation and the unique treatment owner.

- Selected flow: Domestic wastewater
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_operation
- Sources: ghg-product-2011, rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ts_wastewater)
  - Upper: max(H_ts_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for ts_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Own-account preparation and completion (`p_trade`)

#### Inputs

##### Product flows

###### Desktop computer capital (`tr_computer`)

Mandatory quantity derivation: Use cp_capital c_remaining for native original-stock equivalent B_capital, including retained idle share; c_output then c_expand. No assumed mass or useful life.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


A desktop computer supports the seller’s preparation and completion work. cp_capital retains original manufacture, service shares, idle capacity and retirement residue.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_capital
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tr_computer)
  - Upper: max(H_tr_computer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for tr_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Trade office electricity (`tr_electricity`)

Mandatory quantity derivation: Trade meter electricity follows c_stage, c_output and c_expand. Exclude physical-property meter and hosted supplier electricity already assigned there.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


The seller’s trade office consumes electricity separately from the accommodation property meter. cp_trade reconciles the actual office supply and cohort attribution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_trade
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tr_electricity)
  - Upper: max(H_tr_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for tr_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Office copy paper (`tr_paper`)

Mandatory quantity derivation: Use cp_paper consumption-plus-unused-loss path: B_paper=U_unposted+L_unposted in kg; c_stage attributes once, c_output divides Q once, c_expand expands only this unposted native quantity. Posted U/L children carry inherited J through c_final without manufacture expansion; O/R/Tin/U/L/Rout/Tout/C and unknown history remain reconciled. A paperless route needs absence evidence.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Paper is consumed for actual documents or sales material on a paper-using route. cp_paper reconciles consumption and losses with lot stocks and posting state rather than treating every purchase as used.

- Selected flow: Uncoated woodfree copy paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_paper
- Sources: ghg-product-2011

###### Conditional hosted virtual CPU (`tr_cpu`)

Mandatory quantity derivation: If separately procured, cp_trade reserved vCPU-h through c_stage then c_output and c_expand; included busy and idle time are disjoint, and a billing discount is not a reservation.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


A separately procured virtual CPU reservation hosts identified trade processing. cp_trade records reserved capacity and exact elapsed intervals including idle time.

- Selected flow: Reserved virtual CPU instance service
- Flow property / unit: Computing capacity time / vCPU-h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_trade
- Sources: ghg-product-2011

###### Conditional hosted storage (`tr_storage`)

Mandatory quantity derivation: If separately procured, cp_trade byte-time converted to GB-h through c_stage once, then c_output and c_expand; no repeat if CPU supplier already includes storage.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Separately purchased block storage holds trade data when not bundled in CPU supply. cp_trade collects byte-time records and actual billing scope.

- Selected flow: Cloud block storage service
- Flow property / unit: Storage capacity time / GB-h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_trade
- Sources: ghg-product-2011

###### Necessary passenger car travel (`tr_travel`)

Mandatory quantity derivation: Actual necessary sales/inspection/closing trips, including failed work, follow c_stage and c_output then c_expand; already passenger-attributed distance bypasses another occupancy factor.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Necessary car journeys support actual inspection, sales or closing, including unsuccessful attempts. cp_trade identifies passenger-distance versus vehicle-distance evidence.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_trade
- Sources: ghg-product-2011

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed right transfer (`ts_right_output`)

Mandatory quantity derivation: 1 Item(s); Q accepted completed packages from cp_transfer, under c_output; the reference product UUID is unresolved.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


This is the unique accepted completed own-account transfer output. cp_transfer verifies the exact rights and physical carrier before counting Q.

- Selected flow: Completed time-share property right transfer package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_transfer
- Sources: ghg-product-2011
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Discarded office paper (`tr_wastepaper`)

Mandatory quantity derivation: cp_waste preserves measured W_disp kg, pending stock and actual evidenced W_treat separately. c_stage/c_output normalize physical dispatch once; c_expand uses only actual owned W_treat and route-specific R. Pending treatment remains disclosed, with optional separate scenario never summed with later actual. Paper manufacture/loss posting under cp_paper is distinct from treatment; no avoided-paper credit.

Original collection and normalization context: per reference flow; raw collection is native B for the declared homogeneous cohort, divided by Q once


Discarded copy paper leaves office storage for a recorded waste route. cp_waste measures dispatched mass and identifies who expands treatment.

- Selected flow: Discarded office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_waste
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tr_wastepaper)
  - Upper: max(H_tr_wastepaper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tr_wastepaper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | every exchange | Subdivide and directly meter first. A native quantity already dedicated to the cohort is B without another allocation. For a shared native quantity N, B=N*d_target/D_all; driver and denominator cover all relevant completed/failed work and other outputs plus idle/retained capacity. Shares are dimensionless, nonnegative and conserved; document causal driver and sensitivity, not sale price/fees as a physical flow. | ghg-product-2011 |
| a_capacity | property interests and lockoff/pool capacity | Split the original asset into nonoverlapping spatial, entitlement-time and service-capacity cells. Prefer measured direct components; for genuinely shared components justify area/capacity relationships. Each original carrier's cell shares sum to 1 across sold rights, unsold/retained rights, downtime/idle and other use; vacant capacity retains burden. A lockoff parent's allocation equals disjoint child allocations, never parent plus children. Legal fractional ownership is used only with evidence linking that share to the modeled physical carrier, not automatically to all variable operations. | rics-wlc-2024, ghg-product-2011 |
| a_stock_path | ts_building; tr_computer | Choose exactly one stock-share path: (i) audited absolute unposted original-title/cell fraction f gives B=N0*f directly, without time or residual multiplication; or (ii) the frozen-phase residual path in c_remaining. At phase opening t_p freeze L_p=1-sum(all postings strictly before t_p) and finite D_p>0, the measured/evidenced integral of all remaining beneficiary, retained and idle capacity over the declared remaining horizon. Within that phase do not reduce L_p or D_p between postings: gamma_pj=L_p*d_pj/D_p, with d_pj the disjoint actual integral capacity*dt_h. Legal fractions and time-capacity drivers are alternatives. Negative/nonfinite drivers, overlapping cells, sum(d_pj)>D_p or unresolved finite horizon block this path and retain unposted stock. Close the phase before revising its remaining horizon/denominator. An indefinite right can use an evidenced absolute property/cell fraction for gate attribution and a separately finite extension. | ghg-product-2011, rics-wlc-2024 |
| a_points | points and floating rights | Match exact pool capacity and contractual obligations to issue/redemption/expiry ledgers; banking and borrowing cannot duplicate capacity. A points tariff is an entitlement constraint, not a physical equivalence factor. Use actual mapped property/time/quality reservations or a disclosed capacity-backed scenario; unredeemed rights retain their reserved-capacity share. Missing pool capacity blocks carrier attribution rather than assigning zero. | ftc-timeshare-2005 |
| a_remaining | original carrier and capital stock | Preserve original N0/V0 and immutable postings. At phase close post each actual beneficiary and actual idle/carry-forward share once, with sum(d_pj)<=D_p; remaining L_next=L_p-sum(gamma_pj), including every current-phase posting. A revised denominator is opened only in a new phase using this L_next and newly evidenced D_next; never combine a reduced residual with the old fixed denominator. Forecast unelapsed capacity is not an actual posting. Alternatively version and restate the complete ledger. Resale transfers only the unallocated/inherited component and adds incremental work; expiry, zero output or idle does not erase it. Retirement posts final residual after closing the current phase. | ghg-product-2011, rics-wlc-2024 |
| a_vectors | supplier services, inherited inventory and waste | Use the exclusive typed final sum c_final. Native product quantities and actually treated owned waste expand by their compatible positive supplier R once after Q; direct elementary quantities divide by Q only. An inherited already-expanded vector is carried as a vector, not a native building amount or new supplier input. Register covered original carrier/component/stage keys: inherited-covered keys exclude their native ts_building expansion; native rows can fill only uncovered stages. Cohort vectors divide by Q once, while vectors already on the identical output reference are retained unchanged. Dispatch, pending treatment and actual treatment are separate quantities. Module D and future treatment scenarios remain separately tagged, never added to actual results for the same event. | ghg-product-2011, rics-wlc-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_transfer | p_trade | Reference right and Q | Completion and entitlement register | Package ID/specification; seller role; deed/contract; physical property/pool; rights schedule; point rules; acceptance/completion/cancellation/reversal times; cohort ID; Q | Reconcile contracts, title/right handover and accepted completions with reversals. Freeze a dated cohort; later reversals restate the affected cohort and B ledger, not a negative completion in a new unrelated cohort. | Item(s) | Each attempt and completion | Actual start/end and reversal cut-off | Seller, registry and every carrier in selected stratum | Count accepted completed packages of identical specification as Q; all associated failed/cancelled work remains in B/carry-forward register | Executed right documents, handover evidence and reconciliation; missing Q blocks output |
| cp_property | p_property | Carrier, inherited vector and original-stock shares | Building provenance, phase and responsibility ledger | Original object/A0/N0; native or inherited-vector type; V0/R and included component-stage keys; prior postings; phase ID/open/close; frozen L_p,D_p and finite horizon evidence; actual capacity and start/end seconds per beneficiary/idle cell; cumulative d_pj and gamma_pj; revised denominator evidence; inherited vector units and cohort/per-reference status; actual responsibilities; construction date and condition; land/common-facility geometry; H and actual/scenario stage flags | Inspect property/drawings/BoQ/contracts and source inventories; reconcile capacity and original reference. For each disjoint actual cell integrate justified area or other capacity times elapsed seconds/3600. Freeze phase opening inputs and update cumulative actual use without changing L_p/D_p; close and reconcile before revision. Inspect inherited covered keys before any native expansion. Mandatory derivation and reconciliation before delivery: Absolute unposted f OR gamma_pj=L_p*d_pj/D_p; B=N0*sum(target gamma_pj); actual idle share remains separately posted/carried, not removed from denominator. Closure gives L_next. Inherited vectors use c_final instead of repeating covered native stock. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); m2; h; m2-h; inventory component units | Every actual cell posting and phase revision | Prior history, exact phase intervals, finite horizon and separate prospective extension | Original whole property, all beneficiaries/retained/idle cells | per reference flow | Original inventory and reference; frozen phase snapshot; disjoint actual integral records; cumulative cap; stage ownership and residual reconciliation |
| cp_operation | p_property | Utility and wastewater amounts | Meter, invoice and dispatch register | Meter initial/final/correction; raw unit; site/process/time; source stage; direct/shared flag; target/all drivers; occupied/reserved/idle cells; wastewater measured dispatch and stock; W_disp; opening pending P_open; W_treat actual by route/date/receipt; P_close; other transfers; treatment owner; scenario/actual event ID | Read calibrated meters and traceable invoices; reconcile boundaries including seller holding/extension separation. Wastewater dispatch measured separately; water input is not assumed equal wastewater output. For each treatment event verify receipt/date/route and reference separately from dispatch; reconcile documented downstream stocks without adjusting measured dispatch again. Mandatory derivation and reconciliation before delivery: Convert native unit once, direct B or one driver share; aggregate native B then B/Q; no already contained utility additions; downstream P_open+W_disp+pending_transfers_in=W_treat+pending_transfers_out+P_close. Keep dispatch and actual treated totals separate; only actual owned W_treat enters c_expand. Pending route/horizon gaps remain explicit; a future scenario is a separate result replaced, not added, when actual evidence arrives. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m3 | Each actual meter/bill/dispatch interval | Exact clipped observation period or explicit forecast H | Identified property utility circuit and all beneficiaries | per reference flow | Meter calibration, invoices, disjoint interval map and supplier included-stage register; actual treatment receipt, date, route and compatible reference; documented pending stocks and scenario/actual event link |
| cp_trade | p_trade | Trade electricity, paper, travel and digital service | Activity and supplier consumption log | Resource unit/raw quantity; transaction/work IDs; failed work; direct/shared stage flag; drivers/all beneficiaries including idle; passenger/vehicle distance; occupants/purpose; vCPU reservation start/end seconds; byte storage intervals; supplier R | Reconcile activity logs to purchases and bills. Passenger travel uses passenger-km directly; vehicle-km requires actual occupancy and purpose once. CPU reserved and busy/idle partitions are disjoint; bytes use GB=10^9 bytes or GiB=2^30 bytes as declared. Use actual billing intervals, not assumed months. For paper, cp_paper exclusively owns lot/manufacture posting; generic activity totals reconcile it and never create a second amount. Mandatory derivation and reconciliation before delivery: N_cpu=integral(vCPU dt_seconds)/3600; N_store=integral(bytes/10^9 dt_seconds)/3600 in GB-h; apply one shared driver only if source not already attributed; sum B per flow then B/Q Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; kg; passenger-km; vCPU-h; GB-h | Each activity/billing interval | Whole cohort observation including failed attempts | Seller office/platform and necessary participant trips | per reference flow | Purchase/meter logs, reservation/time records, invoice-to-native reconciliation and supplier reference |
| cp_paper | p_trade | Copy-paper use, loss and upstream posting state | Usable-paper lot and burden-transfer ledger | Lot ID; opening O; receipts R; transfers-in Tin; document use U; unused damage L; unused returns Rout; transfers-out Tout; closing C; kg; dated window; posted/unposted/unknown status by child lot; inherited vector J with stage owner and cohort/per-reference flag; quantity fraction; supplier R_p; waste link | Weigh or reconcile traceable lot masses; O+R+Tin=U+L+Rout+Tout+C with dated corrections disclosed. Choose consumption-plus-loss manufacture path, not purchase expansion. Split posted/unposted child lots before quantity calculation. Already-posted upstream carries its inherited vector; do not manufacture it again. Transfers/returns preserve unused mass and posting state; unknown opening/history blocks affected attribution. Mandatory derivation and reconciliation before delivery: B_paper=U_unposted+L_unposted, then c_stage attribution and c_output; posted consumed/damaged child carries proportional inherited vector only via c_final and unique owner. Closing/unposted unused stock is not expanded yet; no extra return credit. Waste treatment is separate. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg; inventory component units | Every lot event and window close | Exact linked opening/closing windows and transfers | Seller paper stocks and receiving/returning counterparties | per reference flow | Lot mass reconciliation; dated posting owner; inherited burden fractions; return/transfer acknowledgments and damage record |
| cp_capital | p_trade | Desktop computer capital | Original asset and frozen phase use ledger | Asset serial/configuration; original N0,V0/R; absolute-fraction or residual-phase choice; prior postings; phase boundaries; frozen L_p,D_p with evidenced finite service horizon; actual capacity and timestamps by beneficiary/idle; cumulative drivers/postings; revised service evidence; retirement/transfer residual | Inspect manufacture and actual use records; compute d_pj=integral(capacity*dt_seconds)/3600 in one compatible capacity-time unit. Freeze phase L_p and D_p before postings; do not recompute only L_p within phase. Close the old phase before changing remaining service basis. No default asset mass or life. Mandatory derivation and reconciliation before delivery: Apply c_remaining exactly once; B_capital=N0*target phase fraction remains native, not emissions; actual idle postings preserved separately; close current phase before final retirement residual. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); h; capacity-h | Each actual service/idle event, phase revision and retirement | Complete actual history and separately tagged remaining scenario | Original asset and all beneficiaries/idle capacity | per reference flow | Original asset reference; phase opening evidence; actual capacity-time log; denominator cap and prior/current/residual conservation |
| cp_works | p_property | Interior repainting | Supplier work completion register | Exact area, coating/specification, scope, accepted completion; supplier R and included components; source already-attributed flag; property/time cell and actual responsibility | Reconcile work orders and supplier inventory; if supplier includes paint manufacture, transport/waste and energy, do not add them again. Other works require their own specific rows. Mandatory derivation and reconciliation before delivery: Native accepted m2 directly assigned or allocated once; B_works/Q then supplier expansion by compatible m2 reference Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2 | Each work event | Actual event or explicitly prospective event | Exact property surface and beneficiaries | per reference flow | Accepted work sheet, supplier stage scope and allocation record |
| cp_waste | p_trade | Discarded paper generation, dispatch and actual treatment | Waste event, pending-stock and treatment ledger | Generation and temporary storage; measured W_disp kg; downstream P_open/P_close; pending transfers; actual W_treat kg; route/date/treatment receipt; treatment owner; paper lot link; original manufacture-posting status; actual/scenario event ID | Weigh dispatch and reconcile storage, not adjust measured dispatch twice. Separately verify treated quantity and route. Downstream P_open+W_disp+pending_transfers_in=W_treat+pending_transfers_out+P_close; dispatch receipt alone does not prove treatment. Identify supplier-contained treatment and preserve manufacture ownership from cp_paper. Mandatory derivation and reconciliation before delivery: Keep native W_disp/Q physical waste and pending stock separate from owned actual W_treat/Q/R treatment expansion. Unverified/pending treatment is skipped with disclosed incompleteness; an explicit scenario stays separate and is replaced by later actual, never added. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Each dispatch, treatment event and stock close | Actual dispatch/treatment dates; separate future scenario horizon | Seller waste stream and identified downstream pending/treatment boundary | per reference flow | Weigh slips; pending balance; actual treatment receipts and route/reference; unique owner and scenario replacement key |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_stage | ts_building; ts_repaint; ts_electricity; ts_water; ts_heat; ts_wastewater; tr_computer; tr_electricity; tr_paper; tr_cpu; tr_storage; tr_travel; tr_wastepaper | Record raw stage and dimensions; convert N=raw*unit_factor once, then B=N for direct/already-attributed records, otherwise B=N*d_target/D_all with D_all>0 and complete beneficiaries/idle. Asset-specific phase/capacity share is owned by cp_property/cp_capital and is not applied again by this generic branch. | raw; unit_factor; stage; d_target; D_all; cp_property; cp_capital; cp_operation; cp_trade; cp_works; cp_waste; cp_paper | Native attributed B per atomic flow and stage | ghg-product-2011 |
| c_output | all inventory rows | Q=count accepted completed homogeneous packages, from reconciled cp_transfer. For all other rows q_ref=B/Q only when Q>0; output is exactly 1 Item(s). Do not divide a per-reference supplier vector by Q again. This is the native product/waste and reference-output branch; direct elementary and inherited-vector branches use c_final instead, not both. Already-identical-reference vectors bypass another Q division. | B; Q; cp_transfer | q_ref in row native unit per package | ghg-product-2011 |
| c_expand | ts_building; ts_repaint; ts_electricity; ts_water; ts_heat; ts_wastewater; tr_computer; tr_electricity; tr_paper; tr_cpu; tr_storage; tr_travel; tr_wastepaper | Supplier expansion only: for an uncovered native product B use (B/Q)/R*V with compatible R>0; for waste use actual evidenced owned W_treat, not W_disp or pending stock. Exclude inherited-covered component-stage keys and already-posted paper from new product expansion. Whole-building vector V0 uses original A0/R_m2 once, then native R=1 Item(s). Direct elementary rows and inherited expanded vectors bypass this rule and use c_final; reference output is excluded. | B; W_treat; Q; R; supplier_vector; owner_registry; cp_paper; cp_operation; cp_waste | Disjoint actual supplier-expanded vector terms | rics-wlc-2024, ghg-product-2011 |
| c_direct | Direct elementary rows added under b_occurrence | Each new specific elementary card must name a protocol collecting raw quantity/unit, substance, environmental compartment, timestamp, site, direct/already-attributed flag and all-beneficiary driver if shared. Convert native e=raw*factor once; e_attr=e if direct/already-attributed, else e*d_target/D_all with finite nonnegative drivers and D_all>0. c_final divides e_attr by Q once with no supplier R or supplier expansion. Exclude any component already in supplier/inherited vectors by owner key. | raw; factor; stage; d_target; D_all; Q; owner_registry | Attributed native elementary e_attr with unit and compartment | ghg-product-2011 |
| c_final | all inventory rows | For Q>0 final actual inventory per reference I_actual=sum_P[(B_p/Q)/R_p*V_p]+sum_W[(W_treat_w/Q)/R_w*V_w]+sum_E[e_attr/Q]+sum_H[J_cohort/Q]+sum_Href[J_ref]. P is uncovered native product input, W is evidenced actual owned treatment, E is a directly collected elementary quantity in its declared compartment/unit, H is an already-expanded cohort vector, Href is already on the exact output reference. Component/stage/event keys are disjoint across these sets, with one posting owner. Inherited source-reference scaling into J_cohort is documented once before this sum; never call it native B or re-expand its components. Reference output, physical waste dispatch and pending treatment are not elementary emissions. Future pending-treatment I_scenario is separately tagged by event and replaces, never adds to, later actual. Q unknown/zero blocks all normalized branches. | B_p; R_p; V_p; W_treat_w; R_w; V_w; e_attr; J_cohort; J_ref; Q; owner_registry | Typed final actual inventory I_actual and separately disclosed I_scenario/pending scope | ghg-product-2011, rics-wlc-2024 |
| c_remaining | ts_building; tr_computer | Exclusive residual-phase path: at opening freeze L_p=1-sum(pre-phase fractions) and evidenced finite D_p>0. For disjoint actual d_pj=integral(capacity*dt_seconds)/3600, gamma_pj=L_p*d_pj/D_p; B_j=N0*gamma_pj. Keep L_p,D_p unchanged for every posting in that phase. Require finite nonnegative d and cumulative sum(d)<=D_p. At close L_next=L_p-sum(all actual phase gamma), including idle; only then freeze a revised D_next with L_next. Retirement after phase closure posts final residual. Absolute unposted f is an exclusive bypass, never multiplied by gamma. Missing horizon blocks residual path and preserves stock. | N0; phase_id; L_p; D_p; capacity; dt_seconds; d_pj; prior_postings; current_postings; revised_horizon_evidence; cp_property; cp_capital | Native phase B and conserved opening/posted/residual stock | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

These equations are authored accounting controls implementing stated principles; the sources do not prescribe these timeshare-specific equations or empirical defaults. Nonunit synthetic examples test units and conservation only: Q=4; raw shared electricity=125 kWh, target driver=6 h/all=15 h gives N=450 MJ, B=180 MJ and q_ref=45 MJ/package. An original 1200 m2 carrier has whole-building vector V0 with R=1 Item(s); an assigned whole-carrier share0.03 gives native B=0.03 Item(s)-equivalent and I=(0.03/4)/1*V0=0.0075*V0/package. If the supplier instead reports vector V_m2 per R_m2=2 m2, first V0=(1200/2)*V_m2=600*V_m2; use original1200, never attributed36 m2, in that conversion. An original asset with prior fraction0.30 and current-phase0.12 has residual0.58; retirement posts0.58, not0.70. Reserved2 vCPU for5400 seconds gives3 vCPU-h even when traffic is zero; two disjoint 3-night lockoff children must reconcile to their parent's physical occupancy capacity, not produce an additional parent output.

Targeted synthetic path examples (not empirical defaults): a stock with prior0.30 opens phase1 at L1=0.70 and frozen D1=1400 capacity-h. Actual A=2*80=160, B=3*60=180 and idle=2*30=60 capacity-h give fractions0.08,0.09,0.03, total0.20; all use the same opening0.70. Close at residual0.50. A revised evidenced horizon opens phase2 with D2=800 capacity-h: actual A=2*50=100, B=4*50=200 and idle=1*100=100 give0.0625,0.125,0.0625, total0.25; retirement residue0.25. Thus0.30+0.20+0.25+0.25=1. Negative/nonfinite drivers or cumulative capacity above1400/800 are rejected; no sequential reduced-L/fixed-D calculation is allowed.

For paper window1: O0+receipts20=use8+unused damage2+transfer-out4+closing6 kg; manufacture path posts10 kg, while the unposted4 kg transfer and6 kg closing remain unexpanded. Window2 receives that6 kg opening and4 kg transferred stock, plus a separately inherited previously-posted2 kg lot: total12 kg=use7+unused damage1+unused return2+closing2. Split events: posted lot use1 and closing1; unposted stock use6, damage1, return2 and closing1. New manufacture posts7 kg, inherited use carries half the2 kg lot vector without new manufacture, and closing1 retains the other half. The unposted return2 is never a second credit. The 1 kg of unused damage is included in the 7 kg newly manufactured input and retains its own 1 kg share; it enters an independent actual/pending waste-treatment ledger. Unknown opening posting history blocks that affected path.

For Q=4 and one synthetic elementary component: product B=12 kg,R_p=3 kg,V_p=9 kg emission gives9 kg/reference; actual owned treatment W_treat=6 kg,R_w=2 kg,V_w=8 kg emission gives6 kg/reference. Measured dispatch10 kg with P_open0/P_close4 proves only6 treated; pending4 is not actual treatment. Direct elementary e_attr=5 kg gives1.25 kg/reference, inherited cohort vector J=20 kg gives5 kg/reference without re-expansion, and an already-identical-reference J_ref=2 kg stays2. Disjoint final actual sum=23.25 kg/reference. A future scenario for pending4 would be4 kg/reference and stays separate; once the event is actually treated, replace the scenario with actual evidence rather than summing both. Inherited carrier keys are excluded from the native product term.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_right | reference right and Q | Complete enforceable right specification, homogeneous cohort and all required qualifiers; no universal week/point/night equivalence | cp_transfer contract and capacity reconciliation |
| dq_scope | carrier and every stage | Exact original scale, included modules, responsibility, time/horizon and stock/flow distinction; missing history/future scope disclosed rather than zero | cp_property, supplier references, phase ledger and horizon scenarios |
| dq_identity | all selected flows | Verify real product/waste/elementary identity and property/unit support independently; blank candidate identities remain unresolved and prohibit identity-complete publication | Direct official objects and support chains retained outside canonical content |
| dq_completeness | all processes | Occurrence/absence evidence and atomic additions for real unlisted exchanges, including maintenance, heating fuels, refrigerants, wastes and land interventions; no guessed range/intensity/life | Route survey, invoices, stage ownership and gap register |
| dq_uncertainty | every aggregated result | Date/geography/technology coverage, calibration, sampling, allocation and future-scenario uncertainty with sensitivity; a carbon vector is not proof of all-impact inventory coverage | Source metadata and measured-versus-modeled quality record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_reference | ts_right_output | Check one output row, 1 Item(s), exact reference link, positive verified Q and equivalent specifications. Reject missing mandatory qualifiers or an unresolved identity presented as verified. | ghg-product-2011 |
| v_boundary | carrier and cohort | Verify own-account role, complete physical carrier/land/common-facility inclusion decisions and gate/extension stage separation. Mark partial/inconclusive when original provenance or future scope needed for the claim is missing. Do not silently exclude indefinite or points rights to make a complete result. | un-cpc3-2025, rics-wlc-2024 |
| v_share | shared inputs and assets | Check all-beneficiary denominator, disjoint property/time/quality cells, lockoff conservation, retained/idle capacity, prior/current/residual postings and original supplier reference. No duplicate original manufacture on resale, no zero result for Q=0, no unsubstantiated lifetime/points conversion. | ghg-product-2011 |
| v_stage | every inventory row | Trace raw/native/one attribution to B and Q once. Apply c_final type sets and ownership keys: positive-R product/actual-owned-treatment expansions, direct elementary /Q only, inherited cohort /Q or exact-reference vector unchanged; exclude reference output and duplicates. Check actual treated vs dispatch/pending, separate scenario replacement, original carrier reference and paper lot balance/posting state. Frozen phase L_p/D_p and actual nonnegative finite integrals must satisfy cumulative cap; revise only after closure and conserve all-beneficiary/idle/retirement stock. | ghg-product-2011 |
| v_report | validation result | Report accepted input, performed/skipped checks, findings and completeness. Unsupported finite-check algebra remains manual review; passed structural checks do not establish methodological/scientific approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Identified same-specification time-share transfer as a background input; finite use-stage extension separately identified |
| allowed_use | Transparent within-stratum modeling with preserved carrier provenance, stage ownership, native reference and horizon |
| excluded_use | Universal per-night/point/week intensities; fee brokerage/lodging proxy; price-based physical inventory; perpetual-right lifetime claims without finite evidence; all-impact claims from carbon-only vectors |
| required_metadata | All section3 qualifiers; original property/reference; Q/cohort; source and supplier versions; native/vector boundaries; phase ledger; actual responsibilities and finite H |
| required_quality_disclosure | Identity gaps, missing history, partial stages, uncertainty, cut-offs, failed/idle handling, supplier coverage and measured-versus-scenario separation |
| update_trigger | Right or pool contract/capacity change; reversal; physical refurbishment/retirement; new carrier history; utility/supplier or remaining-service evidence; scope/horizon change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30June2025, original PDF394–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification parent and own-account leaf scope only; no timeshare quantities or imported sibling exclusion |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, original PDF30–33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional magnitude/duration/quality, boundary disclosure and allocation hierarchy; GHG method, not all-impact validation or timeshare formula |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment,2nd edition September2023, Version3 August2024; original PDF17–29,35–40,44–45,47–51. https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Building stage decomposition, existing/refurbished assets, shared facilities and RSP/service-life distinction; no numerical default adopted and no automatic zero inherited resale burden |
| ftc-timeshare-2005 | official_guidance | Federal Trade Commission, Time and Time Again: Buying and Selling Timeshares and Vacation Plans, March2005, original PDF1–5, forms on2 and exchange distinctions on4. https://www.govinfo.gov/content/pkg/GOVPUB-FT-PURL-LPS86209/pdf/GOVPUB-FT-PURL-LPS86209.pdf | Historical illustrative right/interval/points/fractional/biennial/lockoff forms and physical-property distinction, not universal legal scope, current law, empirical range or conversion |
