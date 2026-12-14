---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-vacant-and-subdivided-land
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Trade services of vacant and subdivided land

## 1. Scope and Applicability

Own-account sales of vacant residential and non-residential land held as trading stock, including whole and subdivided vacant parcels; all providers and brands. Untouched, previously used, cleared, remediated and serviced plots remain in category, with separate physical-condition strata.

Buildings with associated land; disposal of seller fixed assets; rental; fee/contract brokerage, management, appraisal and legal services as reference products; construction or agricultural/forestry operation outputs; financial leases, mortgages, securities, derivatives and title certificates alone. Necessary purchased services and attributable site works remain inventory inputs.

This is a physical land-transfer product with explicit delivered condition, not a generic administrative case. Keep residential/non-residential, serviced/unserviced, intact/physically transformed, contaminated/remediated, location/ecology, area band and legal-right/remaining-term strata auditable. Do not pool unlike lots for a comparison. This candidate prescribes data collection without invented industry quantities or a claim of complete land ecology modelling.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-vacant-and-subdivided-land |
| classification_refs | CPC 3.0 72130; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Own-account sales of vacant residential and non-residential land held as trading stock, including whole and subdivided vacant parcels; all providers and brands. Untouched, previously used, cleared, remediated and serviced plots remain in category, with separate physical-condition strata. |
| excluded_products | Buildings with associated land; disposal of seller fixed assets; rental; fee/contract brokerage, management, appraisal and legal services as reference products; construction or agricultural/forestry operation outputs; financial leases, mortgages, securities, derivatives and title certificates alone. Necessary purchased services and attributable site works remain inventory inputs. |
| representative_product | One specified vacant land lot sold as own-account trading stock; its actual polygons/area/rights and preparation condition are collected, not assumed. |
| production_route | Acquire/hold land stock → conditional physical preparation/subdivision/infrastructure → survey and conveyance → accepted sale with remaining contract obligations. |
| market_state | Cross-provider own-account vacant-land trading-stock transfer; whole/subdivided and all physical readiness states stratified. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the legally specified right to a surveyed vacant land lot and the seller-promised physical site condition. |
| How much | One completed lot transfer [Item(s)] of declared exact polygon area and interest; Q lots within one compatible stratum. This count is not m2 or m2*a. |
| How well | Verified trading-stock status, permitted-use/physical-condition and legal-right qualifiers, agreed access/utilities/remediation and accepted delivery obligations. |
| How long or cycle | One acquisition-to-completed-sale delivery cycle with actual control/holding/work dates; record right term independently. Report-window inventory and remaining contract obligations separately; no assumed perpetual time or one-year parcel. |
| reference_flow_link | land_transfer |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed own-account sale of a specified vacant land lot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | jurisdiction and transaction law; seller trading-stock evidence; provider role; exact parcel identifiers and non-overlapping surveyed polygons/CRS; gross and saleable area m2 and legal interest fraction; residential/non-residential permitted use and actual cover; whole/subdivided; freehold or precise transferable land right and remaining term; access/utilities/contamination/remediation condition; service obligations and acceptance milestone; land-use/soil/vegetation history and ecological location; transaction cohort and area/quality stratum; acquisition/control/works/completion dates; upstream burden and posting boundary; reference-lot composition |

Declare every required qualifier in dataset metadata or an equivalent linked record. The reference product flow UUID remains unresolved; count support alone does not verify land-service identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | land_transfer | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count cp_q unique completed specified lots under calc_q; retain actual dimensions. Item support is not an area/time conversion. |
| m_occupation | occupation | Area-time | m2*a | Use surveyed non-overlapping polygons; hectares *10000=m2. calc_land fixes elapsed-time convention; occupation and transformation cannot substitute for each other. |
| m_transform | transform_from; transform_to | Area | m2 | Actual physical changed area under calc_land; preserve paired origin/destination classes and do not replace it by area-time. |
| m_stages | all inventory rows | Native row property | original native units before Q | Retain raw unit/reference scope; convert once, attribute once, normalize once. Compatible R and positive Q are required before vector expansion. No money-to-physical conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual acquired vacant parcel/right and existing cover, soil, contamination and inherited-work condition at a dated control boundary; upstream gaps remain explicit. |
| starting_condition_role | Observed stock entry, not a burden-free natural-resource assumption. |
| product_classification_scope | CPC72130 vacant residential/non-residential trading-stock own-account sales; complete subclass with condition strata. |
| recursive_input_rule | Record acquired same-category land once in cp_stock with predecessor reference and inherited vector; stop tracing at the declared verified upstream dataset boundary. If unavailable retain unresolved upstream inventory, not zero and not infinite recursive title chains. |
| upstream_dataset_requirement | Supplier references match original parcel/right, cover/works, asset dimensions, service quantity, geography and dates, with component coverage and transformation history. |
| disclosure | Control dates, land history/ecology, exact physical service condition, lineage, all scope gaps, downstream independent-use exclusion and separately modelled future obligations. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all processes | Use the own-account trading-stock boundary in unsd-cpc3-2025. Land bundled with a building uses the building category; a vacant non-residential plot is not excluded merely because its permitted future use is industrial or agricultural. Verify legal/physical vacancy; independent agricultural production remains a different output. | unsd-cpc3-2025 |
| b_history | land stock and land interventions | Describe acquisition condition, actual land control and prior land use. Carry documented upstream preparation/infrastructure burdens into stock once; do not purchase the same burden again through another supplier vector. Unknown earlier transformation, contamination or soil-carbon history is an explicit gap that blocks a complete-lifecycle claim, not evidence of zero. Title transfer or cadastral subdivision without physical works is not physical land transformation or sequestration. | unep-land-lcia-2016 |
| b_works | site preparation and handover | Include attributable surveys, clearance, demolition where present, earthworks, drainage, roads, utility connections, remediation, holding/inspection/maintenance, marketing/conveyancing, necessary incremental participant journeys and contractually included works after legal completion. A downstream buyer independent construction, farming or finance decision is outside this transfer product; report future-use scenarios separately with their own function, duration and inventory. No automatic credit for future vegetation, resale or avoided development. | ghg-product-2011 |
| b_assets | supporting assets and suppliers | Include actual office, IT and site-equipment manufacture/construction, maintenance and end-of-life shares, utilities and purchased services. Supplier service inventories include their own components once: choose the service vector or its disaggregated physical inventory and document the coverage. No default asset mass, lifetime, land ecological condition, demolition quantity or activity inferred from price. Every actual unlisted material, fuel, emission or land-cover exchange requires its own specific card and protocol before a complete dataset is claimed. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_stock | Land acquisition and stock ledger | required | all own-account transfers | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |
| p_site | Physical site preparation and holding | conditional | actual attributable works or holding activity | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |
| p_support | Survey, sale and handover support | required | actual delivery pathway including subcontractors | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |
| p_capital | Supporting capital consumption | conditional | actual controlled or supplier-covered capital | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |
| p_land | Spatial land intervention inventory | required | spatial/control history assessed for every plot | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |
| p_waste | Residual collection and treatment | conditional | actual residue generation or dispatch | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |
| p_close | Accepted transfer completion | required | completed own-account sale | foreground process with explicit supplier/stock boundary | native quantities → B → B/Q for cp_q stratum |

Cards are conditional atomic occurrences, not empirical defaults. Demonstrated absence is documented in the linked protocol. All actual unlisted exchanges require new specific rows and identity review. Every card uses its original native unit and own stage owner; calc_normalize supplies the common denominator once.

### Process: Land acquisition and stock ledger (`p_stock`)

#### Inputs

##### Product flows

###### Acquired vacant land parcel right (`land_acquired`)

Mandatory quantity derivation: Use calc_stock: release the native acquired-lot quantity and its inherited vector to sold child lots, with explicit parent-to-child area/interest factors; apply calc_normalize once.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Reconcile deed, cadastral survey, acquisition records and physical work ledgers; never infer inherited burden from price.

- Selected flow: Acquired vacant land parcel right
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: `ghg-product-2011`

### Process: Physical site preparation and holding (`p_site`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Mandatory quantity derivation: Metered kWh * 3.6 = native MJ; use calc_attribute then calc_normalize; include site and support-meter portions without overlap.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Read meters and billed intervals, reconcile onsite and supplier-contained electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`diesel`)

Mandatory quantity derivation: Use calc_fuel physical net supply/burned/loss balance and calc_stock lot-child posted/unposted ownership. Only consumed/lost unposted kg uses q_new for upstream expansion; prior-posted consumed/lost vectors are reassigned E; remaining/returned/transferred children retain state. Attribute unresolved shared pools under calc_attribute, then normalize once; direct exhaust follows burned only.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Reconcile tank and work logs; transport or excavator service that includes fuel must not also receive this fuel.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Piped water (`water`)

Mandatory quantity derivation: Where present, convert water records to native m3; use calc_attribute and calc_normalize.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Measure site/support consumption with disjoint supplier scope.

- Selected flow: Piped water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ready-mixed concrete C30 (`concrete`)

Mandatory quantity derivation: Convert original records to native m3; use calc_stock for lot-child physical and posted/unposted burden conservation. Only unposted consumed/lost child quantities enter q_new expansion; previously posted vectors are reassigned/carried as E. Retain remaining, returned and transferred child ownership; calc_attribute applies only to a genuinely shared unresolved native pool; normalize each native/vector path once.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Reconcile delivery tickets and installed work; other concrete classes need their own cards.

- Selected flow: Ready-mixed concrete C30
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_concrete`
- Sources: `ghg-product-2011`

###### Crushed stone aggregate (`stone`)

Mandatory quantity derivation: Convert original records to native kg; use calc_stock for lot-child physical and posted/unposted burden conservation. Only unposted consumed/lost child quantities enter q_new expansion; previously posted vectors are reassigned/carried as E. Retain remaining, returned and transferred child ownership; calc_attribute applies only to a genuinely shared unresolved native pool; normalize each native/vector path once.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Weigh or use verified supplier masses for actual road/drainage work.

- Selected flow: Crushed stone aggregate
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stone`
- Sources: `ghg-product-2011`

###### HDPE drainage pipe (`pipe`)

Mandatory quantity derivation: Convert original records to native m; use calc_stock for lot-child physical and posted/unposted burden conservation. Only unposted consumed/lost child quantities enter q_new expansion; previously posted vectors are reassigned/carried as E. Retain remaining, returned and transferred child ownership; calc_attribute applies only to a genuinely shared unresolved native pool; normalize each native/vector path once.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Read as-built pipe schedules and dispatches; no conversion from invoice value.

- Selected flow: HDPE drainage pipe
- Flow property / unit: Length / m
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pipe`
- Sources: `ghg-product-2011`

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`exhaust`)

Mandatory quantity derivation: Use measured net exhaust or burned fuel with an independently justified carbon/oxidation model, excluding spilled/unburned fuel; no default factor. If measured net, do not subtract captured carbon again; then attribute and normalize.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Separate physical exhaust from upstream fuel production; other actual pollutants each need a separate specific row.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_exhaust)
  - Upper: max(H_exhaust)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for exhaust
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Survey, sale and handover support (`p_support`)

#### Inputs

##### Product flows

###### Excavation service by hydraulic excavator (`excavator`)

Mandatory quantity derivation: Use collected native h; apply calc_attribute then calc_normalize and calc_vector with compatible supplier reference R.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Use logged seconds /3600; supplier reference must match machine/service state and include or separately identify fuel/capital.

- Selected flow: Excavation service by hydraulic excavator
- Flow property / unit: Operating time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_excavator`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_excavator)
  - Upper: max(H_excavator)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for excavator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cadastral land survey service (`survey`)

Mandatory quantity derivation: Use collected native Item(s); apply calc_attribute then calc_normalize and calc_vector with compatible supplier reference R.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Record one specified accepted job; split partly delivered jobs and reject assumed equivalence of different survey scopes.

- Selected flow: Cadastral land survey service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_survey`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey)
  - Upper: max(H_survey)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Land conveyancing legal service (`legal`)

Mandatory quantity derivation: Use collected native h; apply calc_attribute then calc_normalize and calc_vector with compatible supplier reference R.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Collect activity hours tied to conveyance, including necessary failed work account.

- Selected flow: Land conveyancing legal service
- Flow property / unit: Service time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_legal`
- Sources: `ghg-product-2011`

###### Land sale brokerage service (`broker`)

Mandatory quantity derivation: Use collected native h; apply calc_attribute then calc_normalize and calc_vector with compatible supplier reference R.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Include only when purchased by trader; it is an input, not the own-account reference product.

- Selected flow: Land sale brokerage service
- Flow property / unit: Service time / h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_broker`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_broker)
  - Upper: max(H_broker)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for broker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by intercity train (`rail`)

Mandatory quantity derivation: Use collected native person*km; apply calc_attribute then calc_normalize and calc_vector with compatible supplier reference R.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Use calc_trip; add other actual travel modes as specific cards; commuting scope is disclosed.

- Selected flow: Passenger transport by intercity train
- Flow property / unit: Passenger-distance / person*km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Reserved virtual CPU capacity service (`cloud`)

Mandatory quantity derivation: Use collected native vCPU*h; apply calc_attribute then calc_normalize and calc_vector with compatible supplier reference R.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Use calc_digital for actual reserved capacity; zero traffic does not erase reserved capacity.

- Selected flow: Reserved virtual CPU capacity service
- Flow property / unit: Capacity-time / vCPU*h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `ghg-product-2011`

### Process: Supporting capital consumption (`p_capital`)

#### Inputs

##### Product flows

###### Office building structural shell (`office_shell`)

Mandatory quantity derivation: Use calc_capital with original X, fixed phase-opening remaining fraction/capacity and measured disjoint raw capacity-time; terminal assignment includes all current postings. The resulting native N_s is already attributed and bypasses calc_attribute. Normalize once, then use calc_vector with original supplier dimensions/R, not attributed area or count.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Collect original as-built/asset records and actual capacity-time; separate manufacture, maintenance and retirement phases.

- Selected flow: Office building structural shell
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Laptop computer (`laptop`)

Mandatory quantity derivation: Use calc_capital with original X, fixed phase-opening remaining fraction/capacity and measured disjoint raw capacity-time; terminal assignment includes all current postings. The resulting native N_s is already attributed and bypasses calc_attribute. Normalize once, then use calc_vector with original supplier dimensions/R, not attributed area or count.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Collect original as-built/asset records and actual capacity-time; separate manufacture, maintenance and retirement phases.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

### Process: Spatial land intervention inventory (`p_land`)

#### Inputs

##### Elementary flows

###### Occupation, urban vacant land (`occupation`)

Mandatory quantity derivation: For actual urban vacant cover only, B = integral(non-overlapping controlled area m2 * dt years); calc_land then calc_normalize. Other actual cover classes require separate cards; never relabel forest/grassland as urban.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Overlay parcel/cover surveys with dated control and work records; retain gaps and habitat descriptions.

- Selected flow: Occupation, urban vacant land
- Flow property / unit: Area-time / m2*a
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`
- Sources: `unep-land-lcia-2016`

###### Transformation, from grassland (`transform_from`)

Mandatory quantity derivation: Only measured actual grassland conversion area in a paired physical intervention; calc_land and calc_normalize. No area from cadastral title changes.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Compare original survey and work completion evidence, pairing from/to areas once.

- Selected flow: Transformation, from grassland
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`
- Sources: `unep-land-lcia-2016`

###### Transformation, to construction site (`transform_to`)

Mandatory quantity derivation: Only corresponding actual conversion to construction-site cover; calc_land and calc_normalize; add each different origin/destination as its own row.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Reconcile with transform_from and total polygon area; occupation remains a distinct area-time exchange.

- Selected flow: Transformation, to construction site
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`
- Sources: `unep-land-lcia-2016`

#### Outputs

##### Elementary flows

###### Carbon dioxide, biogenic, to air (`soil_co2`)

Mandatory quantity derivation: Where attributable soil/vegetation carbon loss occurs, use a documented measured carbon-stock/flux method with pool boundaries and fate; convert emitted kgC * 44/12 to kgCO2 once, then calc_attribute and calc_normalize. Unknown fate is not an emission or credit default.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Require a qualified site-specific carbon method, evidence of actual atmosphere transfer and no overlap with waste treatment/biomass outputs; absent method blocks quantification.

- Selected flow: Carbon dioxide, biogenic, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carbon`
- Sources: `unep-land-lcia-2016`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_co2)
  - Upper: max(H_soil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Residual collection and treatment (`p_waste`)

#### Outputs

##### Waste flows

###### Excavated soil for offsite treatment (`soil_waste`)

Mandatory quantity derivation: Measured dispatched kg is the primary waste exchange. Use calc_waste for stock reconciliation and actual/pending route partition; actual treatment has its own measured accepted kg and single expansion owner. Normalize each typed quantity once; calc_vector/calc_final include actual treatment only, with justified pending scenarios separately labelled and replaced by linked actuals.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Use weighbridge and licensed-recipient evidence where applicable; different contamination/treatment streams need separate rows.

- Selected flow: Excavated soil for offsite treatment
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_waste)
  - Upper: max(H_soil_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Concrete rubble for offsite treatment (`concrete_waste`)

Mandatory quantity derivation: Measured dispatched kg is the primary waste exchange. Use calc_waste for stock reconciliation and actual/pending route partition; actual treatment has its own measured accepted kg and single expansion owner. Normalize each typed quantity once; calc_vector/calc_final include actual treatment only, with justified pending scenarios separately labelled and replaced by linked actuals.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Use weighbridge and licensed-recipient evidence where applicable; different contamination/treatment streams need separate rows.

- Selected flow: Concrete rubble for offsite treatment
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_waste)
  - Upper: max(H_concrete_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Accepted transfer completion (`p_close`)

#### Outputs

##### Product flows

###### Completed own-account sale of a specified vacant land lot (`land_transfer`)

Mandatory quantity derivation: 1 Item(s) per reference flow; Q is the number of non-duplicated completed lots in one declared compatible stratum, not the number of documents or polygons.

Original collection and normalization context: per reference flow; B from original native records divided by Q completed compatible lots once


Match conveyance and physical acceptance to surveyed parcel register. One transaction selling several independently specified lots counts those lots once with common costs assigned once. Partial interests need separate strata and exact right fractions.

- Selected flow: Completed own-account sale of a specified vacant land lot
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_q`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | all inventory rows | First subdivide by parcel/work package/cohort/route. Direct and shared native pools must be disjoint, finite, nonnegative and unit-compatible. Direct/already-attributed quantities and capital shares bypass further sharing. If N_shared=0, set B=N_direct without evaluating d/D or requiring a denominator. For positive shared N, require complete compatible finite nonnegative drivers for all causal beneficiaries (other categories, unsold stock, failed/cancelled work and idle/reserved capacity), and finite D=sum_all(d)>0; only then allocate N_shared*d_s/D once. Otherwise retain the whole unallocated shared pool separately and block normalized completeness. Record failed/idle accounts and justified residual assignment; no sale-price/property-value default. | ghg-product-2011 |
| a_land | subdivision and common infrastructure | Direct plot earthworks use measured volumes/masses. Common road/drainage burden uses a documented physical service driver such as designed capacity or benefited saleable area only where causal equivalence is justified. Include retained plots and roads/open-space beneficiaries in the denominator. Conserve parent polygon area across saleable lots, roads, open space and retained areas; neither a parent parcel nor its physical works may be counted again when child lots are sold. No offset by nominal undeveloped land value. | ghg-product-2011 |
| a_stock | land stock and capital postings | Track native quantity and each burden-vector component: opening + acquisitions + attributable additions + transfer-in = completed-sale release + other transfer-out + closing + documented loss/retirement. Unsold stock retains burden. A reversed sale reverses the linked quantity and vector posting once and reopens the same stock; do not create a second successful output. Future contract works are a separately versioned obligation, not observed current consumption. | ghg-product-2011 |
| a_capital | office_shell; laptop | Use calc_capital with immutable phase-opening r_p and evidenced positive remaining capacity C_p, raw disjoint capacity-time consumption and all-function/idle accounts. Initial r_0=1; a revision closes and retains every prior/current posting before opening r_next=1-sum(all posted fractions). Never reuse the original-lifetime denominator in a revised residual phase. Terminal residual is assigned once using recorded complete lifetime-capacity beneficiary drivers including idle; it is not erased. An already assigned capital share bypasses calc_attribute. Missing capacity/terminal drivers or any overrun blocks complete normalization. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | p_stock | land_acquired | Traceable stock physical/acceptance ledger | parent/child lot ids; polygons; interest; acquisition units; opening/additions/release/closing burden vectors; seller stock status; per-child upstream posted/unposted flag, component entitlement/vector, original supplier reference, posting IDs/version and previous/current owner | Collect original evidence: Reconcile deed, cadastral survey, acquisition records and physical work ledgers; never infer inherited burden from price. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s) | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_energy | p_site | electricity | Traceable energy physical/acceptance ledger | meter id; interval; opening/closing kWh; submeter ownership; all beneficiary drivers | Collect original evidence: Read meters and billed intervals, reconcile onsite and supplier-contained electricity. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | MJ | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_fuel | p_site | diesel; exhaust | Traceable fuel physical/acceptance ledger | opening kg; received kg or L with measured density; unused returns; closing kg; burned kg; spill kg; recovery/transfers; burned diesel; measured exhaust; carbon/oxidation evidence; capture kgC or kgCO2 and boundary; lot/child IDs and native quantities by consumed/lost/remaining/returned/transferred destination; original supplier R/vector; prior posted/unposted flag and posting IDs/version; previous/current owner; removed/added/restated component vector; unposted carried entitlement and unknown-history status | Collect original evidence: Reconcile tank and work logs; transport or excavator service that includes fuel must not also receive this fuel.; Separate physical exhaust from upstream fuel production; other actual pollutants each need a separate specific row. Mandatory derivation and reconciliation before delivery: Reconcile physical child quantities and upstream posted ownership plus unposted entitlement componentwise under calc_stock; loss retains upstream burden, returns/transfers create no new manufacture or duplicate credit. Normalize only released attributable quantity/vector once. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_water | p_site | water | Traceable water physical/acceptance ledger | meter; m3; use; dispatch losses | Collect original evidence: Measure site/support consumption with disjoint supplier scope. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m3 | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_concrete | p_site | concrete | Traceable concrete physical/acceptance ledger | delivery m3; specification; installed; unused returned; wasted; plot; lot/child IDs and native quantities by consumed/lost/remaining/returned/transferred destination; original supplier R/vector; prior posted/unposted flag and posting IDs/version; previous/current owner; removed/added/restated component vector; unposted carried entitlement and unknown-history status | Collect original evidence: Reconcile delivery tickets and installed work; other concrete classes need their own cards. Mandatory derivation and reconciliation before delivery: Reconcile physical child quantities and upstream posted ownership plus unposted entitlement componentwise under calc_stock; loss retains upstream burden, returns/transfers create no new manufacture or duplicate credit. Normalize only released attributable quantity/vector once. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m3 | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_stone | p_site | stone | Traceable stone physical/acceptance ledger | received kg; installed kg; unused stock kg; losses; lot/child IDs and native quantities by consumed/lost/remaining/returned/transferred destination; original supplier R/vector; prior posted/unposted flag and posting IDs/version; previous/current owner; removed/added/restated component vector; unposted carried entitlement and unknown-history status | Collect original evidence: Weigh or use verified supplier masses for actual road/drainage work. Mandatory derivation and reconciliation before delivery: Reconcile physical child quantities and upstream posted ownership plus unposted entitlement componentwise under calc_stock; loss retains upstream burden, returns/transfers create no new manufacture or duplicate credit. Normalize only released attributable quantity/vector once. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_pipe | p_site | pipe | Traceable pipe physical/acceptance ledger | diameter; wall; delivered m; installed m; stock; waste; lot/child IDs and native quantities by consumed/lost/remaining/returned/transferred destination; original supplier R/vector; prior posted/unposted flag and posting IDs/version; previous/current owner; removed/added/restated component vector; unposted carried entitlement and unknown-history status | Collect original evidence: Read as-built pipe schedules and dispatches; no conversion from invoice value. Mandatory derivation and reconciliation before delivery: Reconcile physical child quantities and upstream posted ownership plus unposted entitlement componentwise under calc_stock; loss retains upstream burden, returns/transfers create no new manufacture or duplicate credit. Normalize only released attributable quantity/vector once. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_excavator | p_support | excavator | Traceable excavator physical/acceptance ledger | machine id; load class; seconds; works; supplier inclusion map | Collect original evidence: Use logged seconds /3600; supplier reference must match machine/service state and include or separately identify fuel/capital. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | h | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_survey | p_support | survey | Traceable survey physical/acceptance ledger | accepted survey job; polygons; field hours; vector reference job scope | Collect original evidence: Record one specified accepted job; split partly delivered jobs and reject assumed equivalence of different survey scopes. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s) | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_legal | p_support | legal | Traceable legal physical/acceptance ledger | case; accepted lawyer hours; shared/failed hours; vector reference | Collect original evidence: Collect activity hours tied to conveyance, including necessary failed work account. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | h | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_broker | p_support | broker | Traceable broker physical/acceptance ledger | mandate; actual hours; sale/failed jobs; supplier scope | Collect original evidence: Include only when purchased by trader; it is an input, not the own-account reference product. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | h | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_rail | p_support | rail | Traceable rail physical/acceptance ledger | person; actual route km; incremental purpose share; trip; occupied vehicle details if needed | Collect original evidence: Use calc_trip; add other actual travel modes as specific cards; commuting scope is disclosed. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | person*km | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_cloud | p_support | cloud | Traceable cloud physical/acceptance ledger | reserved vCPU; interval endpoints; busy/idle seconds; traffic; vector scope | Collect original evidence: Use calc_digital for actual reserved capacity; zero traffic does not erase reserved capacity. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | vCPU*h | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_capital | p_capital | office_shell; laptop | Traceable capital physical/acceptance ledger | original asset id/size X; original usable area m2 or device count; phase id/opening/close; evidenced remaining hours and C_p; immutable r_p; actual disjoint area/device*hours c_p,j by all functions and idle; prior/current posting IDs and fractions; revision evidence; terminal lifetime w_j and retirement owner; original supplier R and construction/manufacture/maintenance/end-of-life coverage | Measure actual original area/device count and elapsed seconds/3600 by disjoint beneficiary/idle slices; verify phase-opening remaining-capacity evidence, close postings before revision and apply calc_capital. Independently reconcile every prior/current/terminal posting; reject overrun or absent denominators. Mandatory derivation and reconciliation before delivery: Apply immutable phase and terminal calc_capital to original asset quantities and raw capacity-time; already-attributed N bypasses sharing. Each new native fraction or carried component E follows exactly one calc_normalize/calc_final path, with original supplier R. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2; Item(s) | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_land | p_land | occupation; transform_from; transform_to | Traceable land physical/acceptance ledger | polygon; CRS; area; cover periods; control dates; ecological region; vegetation/soil; prior-history uncertainty; time convention; before/after polygons; land-cover classifications; work dates; transformation id; paired transformation id; final cover; area; dates | Collect original evidence: Overlay parcel/cover surveys with dated control and work records; retain gaps and habitat descriptions.; Compare original survey and work completion evidence, pairing from/to areas once.; Reconcile with transform_from and total polygon area; occupation remains a distinct area-time exchange. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2*a; m2 | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_carbon | p_land | soil_co2 | Traceable carbon physical/acceptance ledger | pool; depth; dry density; area; before/after stocks kgC; removed biomass destination; gas; time; uncertainty; method | Collect original evidence: Require a qualified site-specific carbon method, evidence of actual atmosphere transfer and no overlap with waste treatment/biomass outputs; absent method blocks quantification. Mandatory derivation and reconciliation before delivery: Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_waste | p_waste | soil_waste; concrete_waste | Traceable waste physical/acceptance ledger | specific stream/contamination; opening stored/generated/dispatched/closing stored kg; transfer and child IDs; receiving route; pending_open/in/out/close kg; actually treated kg and dated treatment acceptance receipt; downstream expansion owner and R_t/vector coverage; carried burden postings; pending scenario method/evidence/version and actual-replacement record | Read weighbridge/dispatch and route-specific treatment acceptance independently; reconcile stored and pending ledgers under calc_waste. Classify actual/pending/unknown route and preserve one owner. Scenarios require explicit justification and are replaced by linked actuals, not accumulated. Mandatory derivation and reconciliation before delivery: Reconcile dispatch/storage and actual/pending treatment separately under calc_waste. q_dispatch=B_dispatch/Q remains a waste exchange; q_actual=B_actual_treated/Q alone enters owned treatment calc_vector/calc_final. Keep pending separate or explicitly scenario-labelled; no repeated Q division or stock deduction. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | per reference flow | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |
| cp_q | p_close | land_transfer | Traceable q physical/acceptance ledger | lot id; unique transfer id; constituent polygons; exact area; rights fraction/type/term; seller stock status; completion/acceptance; cancellation/reversal; stratum | Match conveyance/physical acceptance to the surveyed lot register: one independently specified lot may contain multiple polygons (one lot of 3 polygons gives Q=1); three independently specified compatible lots in one contract give Q=3. Record unique lot IDs and allocate common contract costs once. Partial rights remain separately stratified with exact fractions. | Item(s) | each event and interval; reconcile at period close | dated full acquisition/holding/works/completion cycle, clipped observed window and separate future obligations | parcel/site/provider plus all shared beneficiaries and idle/failed accounts | Preserve raw → native row unit → disjoint stock/attribution B under named rules → B/Q once; reference output uses calc_q. | Original record identifiers; units/calibration; signed acceptance; scope/occurrence and absence proof; reconciliation and supplier coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | land_transfer | Q = count(unique accepted completed lot ids in stratum s); retain failed/cancelled/reversed and unsold accounts outside Q. Keep original parcel area, rights and term with each lot; no area-to-item or year-to-item equality. A counted lot is one independently specified accepted land deliverable with its own lot ID; it may contain several polygons. One such lot of 3 polygons gives Q=1; one contract selling 3 independently specified compatible lots gives Q=3, never one bundled output. Shared contract costs are attributed once across the 3 lots. | cp_q; accepted lot register; stratum | Q [Item(s)] and reference qualifiers |  |
| calc_attribute | all inventory rows | Validate N_direct,s and N_shared as finite nonnegative disjoint same-native-unit pools [u]. If N_shared=0, B_s=N_direct,s and bypass the ratio, including D=0 or absent drivers; any supplied driver must still be finite/nonnegative. If N_shared>0, all beneficiary d_j must be complete finite nonnegative same-driver-unit values and finite D=sum_all(d_j)>0, with 0<=d_s<=D; then B_s=N_direct,s+N_shared*d_s/D once. Otherwise record N_shared [u] as unresolved/unallocated, keep known direct B separately, and block complete normalized results. Already-attributed stock releases and capital N bypass this rule rather than receiving another share. | native N [u_i]; d_s and D [same driver unit]; cp ledger | B_i,s [u_i], pre-normalization native burden |  |
| calc_normalize | all inventory rows | For each resolved native attributed component, q_i,s=B_i,s/Q_s [u_i/Item(s)] once, with finite positive Q after stock/attribution/capital stages. Keep unposted product children q_new and actual waste treatment q_actual separate from dispatched/pending quantities. A carried/reassigned already-expanded component vector E_k,s is normalized once as E_k,s/Q_s, not routed through native B or supplier R. Direct elementary quantities are normalized once and enter calc_final directly. land_transfer is fixed at 1 Item(s) per reference flow and is not expanded. Unresolved attribution/posting/treatment remains incomplete; never divide any q or E/Q by Q again. | B_i,s; positive Q_s; cp_q | q_i,s per reference flow |  |
| calc_vector | land_acquired; electricity; diesel; water; concrete; stone; pipe; excavator; survey; legal; broker; rail; cloud; office_shell; laptop; soil_waste; concrete_waste | Expand only eligible product-input children with unposted upstream burden and one owned downstream waste-treatment route, after calc_normalize: q_new,i/R_i*V_k,i and q_actual,t/R_t*V_k,t, with finite positive supplier reference R in the same native unit and exact route/state/coverage. For stocked products q_new is only the unposted consumed/lost child quantity from calc_stock, not all purchases or previously posted stock; for non-stocked services it is the owned unexpanded service quantity, and for capital it is the newly assigned unexpanded fraction from calc_capital. Each unique capital/service posting is expanded once; an already foreground-posted scope instead carries/reassigns its component vector E. Inherited/already expanded stock vectors E are carried/reassigned with posting IDs and enter calc_final once; do not re-expand them. Direct elementary rows occupation/transform_from/transform_to/soil_co2/exhaust enter calc_final directly by component/direction/compartment; no supplier vector. land_transfer is the reference output, never supplier-expanded. Whole-original-asset vectors keep original R (e.g. 2400 m2), not attributed size. Pending waste scenarios are optional separately labelled contributions under calc_waste, never actual treatment or duplicate additions. | q_new,i [u/Item(s)]; q_actual,t [kg/Item(s)]; original compatible R_i/R_t; supplier vectors; posting/coverage ownership | I_k,s/Q_s [component unit/Item(s)] |  |
| calc_stock | land_acquired; diesel; concrete; stone; pipe | For each identified lot in its native unit u, opening+received+additions+transfer_in=consumed_or_released+loss+unused_return+transfer_out+closing; every destination is a disjoint child. Retain parent/child origin and specific supplier reference, per-child posted/unposted upstream state, component vector/entitlement, posting IDs/version and current owner. Split mixed-state quantities before arithmetic. For unposted children, only consumed/released or lost quantity expands upstream once via q_new/R*V; remaining/returned/transferred unposted children carry the same potential vector and flag without expansion. For already-posted children, move the existing vector through a documented reassignment/restatement that removes it from the previous owner (including old stock account) and adds it to the new owner; no second supplier expansion. Carry posted closing/transfer vectors as E, not q_new. Each original component vector is conserved across posted ownership accounts plus unposted entitlements; unknown history blocks completeness. Land parent burdens are split across mutually exclusive child polygons/rights once. Net receipt excludes unused returns; do not create an extra return credit. Internal transfers never create manufacture. | cp_stock; cp_fuel; cp_concrete; cp_stone; cp_pipe; lot/child quantities; posting-state/owner/vector ledger; compatible supplier R | native releases [row unit] and conserved inherited vectors |  |
| calc_fuel | diesel; exhaust | N_supply=opening+received-closing-unused_return-transfer_out+transfer_in [kg]; reconcile N_supply=burned+spill+other documented consumption. Preserve this physical balance independently of upstream posting state. Apply calc_stock to each fuel lot/child: upstream burden for consumed or lost unposted mass expands once; already-posted opening/transferred mass carries reassigned E without manufacture again; remaining/returned/transferred children retain their state/vector. Unknown posting history blocks completeness. Loss carries upstream supply burden but direct exhaust follows burned only. L to kg uses actual density kg/L. Convert captured kgC*44/12 before subtracting kgCO2 only in a gross model with distinct capture boundary; measured net exhaust receives no second subtraction. A return excluded from net supply gets no extra credit. | cp_fuel; tank/work/exhaust records; density/model evidence | N_supply kg; burned kg; direct gas kg, distinct owners |  |
| calc_capital | office_shell; laptop | For phase p fix at opening r_p [dimensionless remaining original burden] and C_p [evidenced remaining capacity-time]>0; r_0=1 and C_0 is original evidenced capacity. Measure each new, not-yet-posted disjoint capacity-time slice c_p,j>=0 with a unique slice ID, in the same unit for every beneficiary/function and idle account; cumulative sum of all posted slices in phase p<=C_p. Never repost a cumulative capacity total. Each posting f_p,j=r_p*c_p,j/C_p and N_p,j=X_original*f_p,j is already beneficiary-attributed; do not multiply a further d/D. Before revision retain all current postings and open r_next=1-sum(all prior and closed-current f); fix a new positive evidenced C_next, not C_0. At retirement r_end=r_p-sum_j(all current-phase f_p,j), after all current postings. If r_end=0, close without evaluating a terminal ratio; if r_end>0, allocate it once as f_end,j=r_end*w_j/sum_all(w), using recorded nonnegative disjoint actual lifetime capacity-time w_j across all functions and idle, with complete finite positive total; no repeated share. Reject nonfinite/negative r,c,C,w, r outside[0,1], missing capacity, zero denominator and consumption overruns; never clamp silently. Office c,C,w use original usable area m2*h; computer uses device*h. Original X and supplier R stay original dimensions. Sum(prior+current+terminal fractions)=1; otherwise retain residual/unallocated burden and block completeness. | cp_capital; original X and dimensions; immutable phase-opening r_p/C_p; measured disjoint c_p,j; all prior/current posting IDs; lifetime w_j including idle | N_s m2 or Item(s), before Q; conserved asset fraction |  |
| calc_land | occupation; transform_from; transform_to | Occupation N_c = sum(non-overlapping A_c,j [m2] * dt_j [a]) during actual control/attributable holding; dt uses exact elapsed seconds/(365.25*86400) with half-open endpoints and observation-window clipping, disclosed as the chosen LCI year convention. Transformation N_from,c and N_to,c are actual changed area m2 once per intervention, paired across classes; sum(from)=sum(to). Legal transfer is not transformation; new control alone neither proves a new intervention nor removes occupation. Unknown prior periods remain a gap; add cover-specific rows where necessary. | cp_land; A_c,j m2; dated control/cover/intervention; dt a | native occupation m2*a; paired transformation m2 | unep-land-lcia-2016 |
| calc_trip | rail | Passenger-distance = sum(actual passengers * route km * necessary incremental purpose fraction). If starting from vehicle-km, multiply actual occupancy and purpose fraction once; do not apply occupancy to already passenger-attributed person*km. Supplier vector R must use passenger-distance, not vehicle-distance. | cp_rail; passengers; route km; purpose; basis type | native person*km, before Q |  |
| calc_digital | cloud | N_reserved = integral(reserved vCPU * dt_seconds)/3600 [vCPU*h]; busy and idle partitions sum to reservation and may not be added to it again. Traffic is separate, bytes/10^9=GB and GiB=bytes/2^30, only with a matching supplier vector. Use actual calendar/billing endpoints including leap days; a price discount does not prove reservation. Supplier-contained datacentre electricity/assets are not additional foreground purchases. | cp_cloud; reserved vCPU; actual seconds; scope; traffic if used | N_reserved vCPU*h before Q; distinct traffic if separately expanded |  |
| calc_waste | soil_waste; concrete_waste | By specific stream, opening_storage+generation+transfer_in=dispatch+closing_storage+transfer_out [kg]. Measured dispatch is primary and never reduced again by the reconciliation. Track treatment ownership and route/child IDs separately: pending_open+dispatch+pending_transfer_in=actual_treated+pending_close+pending_transfer_out, by kg of accepted treatment input. Split actual-treated and pending route quantities, including transferred/opening pending stock; disposal receipts prove actual_treated, not dispatch alone. One downstream owner expands q_actual=attributed actual_treated/Q with compatible R_t. Keep untreated/pending burden and carried vectors in the ledger. A justified route-specific pending scenario may be shown separately with method/evidence/time and incomplete observed coverage; missing route evidence remains unknown. Replace forecast for the same child when actuals arrive, never append both. No new waste generation from treatment input. | cp_waste; stream mass ledger; dispatch evidence; treatment owner | native dispatched kg and closing untreated stock kg |  |
| calc_final | all inventory rows | F_actual,k,s = sum_product(q_new,i/R_i*V_k,i) + E_k,s/Q_s + q_direct,k,s + sum_owned_treatment(q_actual,t/R_t*V_k,t), indexed by the same elementary-flow identity, direction, compartment and unit k; never add unlike units. E contains only inherited/reassigned stock/capital/service component vectors owned by this cohort and not represented by another term; q_direct contains normalized direct elementary rows only. Product/reference output and waste dispatch remain explicit exchange records, not another environmental-vector expansion. Only the designated downstream owner adds treatment. Retained stock/pending-treatment burdens stay in their own ledgers until released. Report optional F_scenario=F_actual+sum_pending(q_pending,t/R_t*V_scenario,k,t) separately; unsupported pending remains unknown/incomplete. For the same route/child IDs replace a prior scenario by actual evidence, do not add actual over forecast. | cp_q; cp_waste; stock posting ledger; typed q_new/q_direct/q_actual; carried E; compatible supplier vectors | F_actual,k,s [k unit/Item(s)]; separately labelled F_scenario and unresolved coverage |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

The stage equations are authored accounting rules requiring measured inputs, not empirical quantities mandated by the cited methods. Illustrative nonunit probes are dimensional checks only: (i) Raw-capacity capital probe: original office X=2400 m2, initial evidenced 10000 h gives C_0=24000000 m2*h. Initial measured target 300 m2*2000 h=600000, other users 3600000 and idle 600000 sum 4800000; target f_0=600000/24000000=0.025 and all initial postings=0.20. On revision retain those postings, r_1=0.80 and evidenced remaining 5000 h gives C_1=12000000. Current measured target 300*1000=300000, others 1500000 and idle 600000 sum 2400000; target f_1=0.80*300000/12000000=0.020 and all current postings=0.16. Retirement residual=0.80-0.16=0.64. Actual lifetime target/other/idle drivers are 900000/5100000/1200000, total 7200000; terminal target f=0.64*900000/7200000=0.080. Target total f=0.125, B=300 m2, Q=3 gives 100 m2/lot; original R=2400 m2 gives coefficient 1/24. All-function initial/current/terminal fractions sum 0.20+0.16+0.64=1. (ii) 7500 m2 controlled for 91 exact days gives N=7500*91/365.25=1868.583162 m2*a; Q=3 gives622.861054 m2*a/lot; a measured500 m2 transformation has paired500 m2 from/to and is not1868.58 m2. (iii) fuel opening40+receipt180-closing55-unused return15=150 kg net supply; burned146+spill4=150 kg, never150 kg burned. (iv) Shared guard probes: direct 18 MJ/shared 0 MJ with D=0 gives B=18 MJ by bypass without 0/0; direct 18/shared12 MJ with D=0 retains 12 MJ unallocated and blocks complete normalization.  (v) waste opening12+generation53=dispatch47+closing18 kg; dispatch remains47 kg. (vi) 2 reserved vCPU for5400 seconds=3 vCPU*h, even with zero traffic.

Typed final-inventory probe (synthetic same CO2 component): Q=4 lots; new product B=18 kg with R_i=3 kg and V_i=12 kgCO2 gives18 kgCO2/lot. Inherited already-expanded E=20 kgCO2 gives5/lot; direct exhaust B=8 kgCO2 gives2/lot. Waste dispatch 12 kg partitions into actual-treated 9 and pending 3 kg; R_t=6 kg and V_t=24 kgCO2 gives actual treatment 9 kgCO2/lot. F_actual=18+5+2+9=34 kgCO2/lot, without further Q division or expansion of the reference output. A justified pending route would add a separately labelled scenario 3 kgCO2/lot, giving F_scenario=37; later actual treatment of that same 3 kg replaces the forecast contribution, never raises the total to 40. Missing route evidence keeps 3 kg pending and full observed coverage incomplete.

Cross-window stock probe (synthetic supplier component 2 units/kg, original 90 kg): opening posted 30 kg carries 60 component units; opening unposted 60 kg carries 120 unposted entitlement units. In window A, posted children are consumed 12/transferred 8/remaining 10 kg, with vector 24/16/20 reassigned, never newly expanded. Unposted children are consumed 18 (burn 17/spill 1), transferred 20, unused-returned 5 and remaining 17 kg: only 18 kg newly expands 36 units; transfer 40/return 10/remaining 34 stay unposted. Window B receives posted 8 kg/vector 16 and unposted 20 kg/entitlement 40; consumes posted 5/vector 10 by reassignment and unposted 6/new vector 12, leaving posted 3/vector 6 and unposted 14/entitlement 28. Global mass: consumed 30+11, closing A 27 and B 17, returned 5 =90 kg. Global posted burden: original 60+new 36+new 12=108, owned by A consumption 60+B consumption 22+posted closing A 20+B 6=108; unposted potential closing A 34+B 28+return 10=72;108+72=180 original units. Transfers and returns create no manufacture/extra credit; consumed fuel 41 kg comprises burned 40 and spill 1, so exhaust follows 40 only.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Resolve each selected flow/support chain or declare its exact unresolved field. Land-transfer reference identity remains unverified until direct official confirmation. | Official object and receipt integrity; exact EN/ZH names; unit chain |
| dq_physical | all processes | Preserve measured parcel dimensions, actual works/materials/asset capacity and original supplier references; every relevant material occurrence or absence is evidenced. | Survey, as-built, meters, stock/phase reconciliation and supplier coverage |
| dq_ecology | p_land | History, location, cover/intensity, soil/vegetation and method uncertainty are explicit. Unknown land occupation/transformation or carbon quantities block that completeness claim; no zero defaults. | Dated spatial/ecological survey and qualified site-specific method |
| dq_time | all processes | Separate observed inventory, inherited postings and future obligations; preserve calendar/leap endpoints, control transfer, failed/idle work and zero-output periods. | Versioned cohort/event and burden ledgers |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_q | reference output | Require the unique cp_q completed-lot register, positive Q, verified polygons/rights and matched legal/physical acceptance. No invoice count, document count or asking price substitutes for Q. Missing or zero Q yields an unnormalized inventory with incomplete status, never zero impact. |  |
| v_typed | all inventory rows | Audit raw to native to disjoint attribution to B to B/Q to I/Q units and owners; reconcile stocks, service-vector reference R and original asset size. Amounts need cp linkage and the named calculation; a resolved UUID proves identity only. Missing physical or ecological evidence remains unknown with blocked coverage. Require phase-opening remaining-capacity and terminal driver evidence; reject overruns and unreconciled current postings. Test zero-shared bypass; positive shared burden with missing/zero/invalid complete drivers remains unallocated and blocks normalized completeness. Validate lot-child upstream posting history and component ownership, and actual/pending treatment receipts. Check calc_final typed sum, direct elementary contribution, reference-output exclusion and forecast replacement; no second expansion or Q division. |  |
| v_land | land interventions | Reject overlapping polygons/time, unmatched transformation-from/to areas, invented occupation periods and automatic carbon credits from ownership. Retain location/cover/intensity/soil/vegetation uncertainty and separate biodiversity, soil and climate results. The UNEP interim biodiversity recommendation is for hotspot interpretation; it does not authorize comparative labels or prove local ecological equivalence. | unep-land-lcia-2016 |
| v_complete | dataset release | Report checks performed/skipped, findings, all identities and unsupported methods, conditional absence evidence, excluded downstream scope, supplier overlaps and unresolved history. No all-impact or scientific approval claim follows from projection/check success. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground own-account vacant-land transfer dataset within the declared physical/temporal boundary |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Specified compatible land-transfer strata with exact area/right/condition and disclosed upstream gaps |
| excluded_use | Generic building sale/rental/agency, finance or farming proxy; full buyer-use life cycle; unqualified cross-site comparisons or biodiversity product labels |
| required_metadata | jurisdiction and transaction law; seller trading-stock evidence; provider role; exact parcel identifiers and non-overlapping surveyed polygons/CRS; gross and saleable area m2 and legal interest fraction; residential/non-residential permitted use and actual cover; whole/subdivided; freehold or precise transferable land right and remaining term; access/utilities/contamination/remediation condition; service obligations and acceptance milestone; land-use/soil/vegetation history and ecological location; transaction cohort and area/quality stratum; acquisition/control/works/completion dates; upstream burden and posting boundary; reference-lot composition |
| required_quality_disclosure | Unresolved identities; history/ecology and supplier gaps; boundary; attribution and Q; source/method coverage; measured versus scenario components; performed/skipped checks |
| update_trigger | Changed legal/physical condition, cover/works, new stock lineage, supplier/asset life, method evidence, completion/reversal or materially revised time/area/right qualifiers |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025; PDF pp.394–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification identity and neighbours only; no numerical LCA factors. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,32–33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional/reference definition, disclosed boundary and subdivision/physical allocation principles for product GHG accounting. The category bookkeeping equations are authored collection rules; this source does not prescribe them or establish all-impact LCA completeness. |
| unep-land-lcia-2016 | official_guidance | UNEP/SETAC Global Guidance for Life Cycle Impact Assessment Indicators Volume 1 (2016; distributed 2017), chapter6, PDF pp.129–130,139–141 (printed127–128,137–139), Fig6.1. https://www.lifecycleinitiative.org/wp-content/uploads/dlm_uploads/2017/01/global-guidance-lcia-v.1-1.pdf | Land occupation/transformation distinction, spatial/management/ecological context and limitations of interim biodiversity hotspot interpretation. No characterization factor, soil-carbon factor or generic ecological equivalence is adopted; site-specific method evidence is additionally required. |
