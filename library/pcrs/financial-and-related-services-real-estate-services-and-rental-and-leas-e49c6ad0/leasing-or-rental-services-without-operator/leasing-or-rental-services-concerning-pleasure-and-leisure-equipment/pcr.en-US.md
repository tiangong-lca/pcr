---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-pleasure-and-leisure-equipment
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning pleasure and leisure equipment

## 1. Scope and Applicability

This cross-brand, cross-provider category covers operational leisure-equipment rental without operator, including saddle horses as explicitly classified. All UN strata remain in scope but non-equivalent functions are separate dataset strata. The reference is maintained contracted duty, not a claim that one hour of sailing, cycling, camping and horse riding provides the same utility. Teaching, guided operation and venue access are separate products. Sources constrain only their stated scope; this candidate provides collection rules and explicit evidence gaps, not universal numerical defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-pleasure-and-leisure-equipment |
| classification_refs | CPC3.0:73240 |
| covered_products | Leisure bicycles; snow skis; ice skates; gliders; hang gliders; watersport equipment; canoes; sailboats; other pleasure boats; golf, field-game and racquet equipment; saddle horses; camping gear and functionally matching configurations across providers |
| excluded_products | Pure financial leasing; transport equipment operated by supplier; instruction/guided recreation and admission; unrelated household goods; unrelated independent customer activity |
| representative_product | One-hour qualified rental duty for one specified usable leisure-equipment configuration or suitable saddle horse; no brand/model restriction |
| production_route | Owned asset or purchased compatible subrental; handover, availability, return, maintenance and disjoint lifecycle responsibility; animal biological care separately |
| market_state | Reusable leisure goods and living saddle horses supplied without operator under declared capacity, quality and duty terms |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintain contracted availability of one specified usable equipment configuration or one suitable saddle horse without operator for its declared leisure function |
| How much | One service item comprising exactly1 h of fulfilled duty, of declared capacity; multi-object packages explicitly identify each independent duty |
| How well | Actual declared function, size, capacity, condition and suitability; required availability excludes failed/suspended duty; no universal cross-stratum equivalence |
| How long or cycle | Exactly3600 elapsed s per service item; collect half-open[start,end) timestamps, timezone and actual calendar/leap dates, clip to observation window. Calendar days/months/years convert through actual elapsed seconds, never fixed365/30 by default. |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One-hour qualified leisure-equipment rental duty |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and exact equipment or animal configuration; promised duty and physical asset identifiers; capacity and rider suitability and safety condition; actual maintained availability intervals and observation window; operating and fuel and biological care responsibility; owned or purchased subrental scope; period or completed or prospective lifecycle basis; manufacture and growth and retirement burden boundary; maintenance and transport and treatment coverage; supplier reference units and uncertainty |

Count support establishes count only, not this service identity or time conversion. Declare every qualifier in dataset metadata, process notes, reference comment or product description. Unknown Q blocks normalization; a zero-output period retains an unnormalized ledger and explicit matching-lifetime attribution, never zero burden.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_duty | Reference output | Number of items | Item(s) | Q from disjoint compatible maintained duty intervals; seconds/(3600s/h)/(1h/item), not staff hours or animal days. Same duty substitutions union once. |
| m_units | Native inputs and supplier references | Actual compatible property | kg; MJ; Item(s); t km; vehicle km; passenger km | Declare every original unit and positive R, exact conversion and actual dimensions. Wet feed, dry matter and contained N/C differ; no generic count-to-mass/time equivalence. No universal asset mass or useful life. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original manufactured equipment/infrastructure and animal birth/growth inputs, with receipts for previously allocated burdens and actual retained future obligations |
| starting_condition_role | Collection and upstream interface, not a burden-free rental handover |
| product_classification_scope | CPC3.0:73240 |
| recursive_input_rule | Compatible purchased rental is native service B with supplier reference R and verified stage coverage; stop recursion at that supplier boundary and do not add its contained owned assets or energy |
| upstream_dataset_requirement | Function/configuration-, region-, time-, technology- and original-reference-compatible expanded supplier datasets; exact unresolved identities/scope remain gaps |
| disclosure | Report all strata selected/excluded, ownership/biological responsibility, observed/completed/prospective horizon, source limits, pending treatment and future uncertainty |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | All rental strata | Cover cross-provider operational leasing without operator of all listed leisure strata. Keep bicycles, skis/skates, gliders/hang gliders, water-sport gear, canoes/sailboats/motor pleasure boats, field/racquet/golf sport equipment, saddle horses and camping equipment explicit. Additional real configurations need function-specific cards and evidence; no assumed zero. Exclude pure financial leasing, operator-led transport, instruction/admission and independent unrelated customer activity as separate products. | unsd-cpc3-2025 |
| b_life | Lifecycle and ownership | Keep original manufactured/animal growth, current care and future maintenance/retirement/treatment obligations disjoint. A prospective lifecycle result includes each evidenced allocated native future obligation B_o/R_o*V_o as an explicitly tagged scenario, or reports its missing magnitude/technology as a gap. Current-only observed results disclose uncovered future scope. Operational later treatment is attributed to the generating-job ledger and Q_g; durable/animal lifecycle treatment and prospective maintenance follow original native obligations with original beneficiaries, capacities and prior/phase postings, never whole final-period quantities/current Q. Actual settlement replaces that same scope scenario through versioned restatement or beneficiary-allocated delta. No current consumed-input card or supplier-contained phase duplicates a settled obligation. | ghg-product-2011, lardoux-equine-2026 |
| b_bio | Saddle horses | A horse is a living service provider, never generic manufactured equipment. Record animal identity, birth/growth/entry/exit/retirement, all responsible keepers and services, actual diet including grazing, drinking, bedding, veterinary medicines/procedures, farrier work, stables/paddocks, enteric emissions, manure excretion/storage/grazing fate and eventual animal fate. Earlier unknown careers or later transfers retain gaps and burden receipts; sale is not an automatic burden reset or meat allocation. The French case does not justify omitted culling, heavy metals, life years, diet defaults or competition-hour conversion. | lardoux-equine-2026 |
| b_occurrence | Conditional operation | Declare electric, human/wind-powered and actual combustion configurations separately. Motorboat, powered glider, launch/tow and camping fuel use require actual specific fuel and engine/tow responsibility. Human-powered or sail-only absence requires evidence; necessary launch, charging, rescue standby and repairs remain. Add each actual battery chemistry, refrigerant, exhaust substance, spill, plastic/composite waste, feed/medicine, land/water intervention and treatment residue as a specific card or unresolved gap before claiming completeness. Neither unknown disposal nor unknown emissions means landfill or zero. | unsd-cpc3-2025, ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_service | Rental duty fulfilment | required | Every dataset | Reference output and purchased subrental | Q service items |
| p_assets | Manufactured equipment and infrastructure | conditional | Actual owned manufactured assets | Allocated native original-asset quantities | Original asset amount |
| p_ops | Operation, cleaning and maintenance | required | Actual responsibility and occurrence | Purchased inputs and direct releases | Attributable native quantities |
| p_equine | Saddle-horse biological lifecycle and care | conditional | Saddle-horse rental | Biological inputs, phases and direct emissions | Attributable animal-phase quantities |
| p_logistics | Delivery, retrieval and necessary participant travel | conditional | Actual attributable movement | Disjoint loaded, empty and passenger movement | t km, vehicle km or passenger km |
| p_waste | Waste custody and actual treatment | conditional | Actual waste and responsibility | Dispatch ledger and separate treatment owner | Dispatched and treated kg separately |

### Process: Rental duty fulfilment (`p_service`)

#### Inputs

##### Product flows

###### One-hour qualified leisure-equipment subrental duty (`subrental`)

Purchased compatible duty; excludes owned manufacture for the same duty slice.

- Selected flow: One-hour qualified leisure-equipment subrental duty
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: B is purchased fulfilled h/(1 h/item), not Q and not asset count. Supplier reference R is native service items with exact stratum and duration. A 6 h supplier package has R=6 one-hour items, not R=1. Expand B/R then divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_service`
- Sources: `unsd-cpc3-2025`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subrental)
  - Upper: max(H_subrental)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subrental
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### One-hour qualified leisure-equipment rental duty (`reference_service`)

The selected functional stratum only.

- Selected flow: One-hour qualified leisure-equipment rental duty
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_service`
- Sources: `unsd-cpc3-2025`, `ghg-product-2011`

### Process: Manufactured equipment and infrastructure (`p_assets`)

#### Inputs

##### Product flows

###### Leisure bicycle (`asset_bicycle`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Leisure bicycle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Pair of snow skis (`asset_skis`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Pair of snow skis
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Pair of ice skates (`asset_skates`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Pair of ice skates
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Glider (`asset_glider`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Glider
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Hang glider (`asset_hangglider`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Hang glider
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Surfboard (`asset_surfboard`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Surfboard
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Water ski (`asset_waterski`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Water ski
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_waterski)
  - Upper: max(H_asset_waterski)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_waterski
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Canoe (`asset_canoe`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Canoe
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Sailboat (`asset_sailboat`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Sailboat
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Motor pleasure boat (`asset_motorboat`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Motor pleasure boat
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Golf club (`asset_golfclub`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Golf club
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Tennis racquet (`asset_racquet`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Tennis racquet
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Association football (`asset_football`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Association football
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Camping tent (`asset_tent`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Camping tent
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Sleeping bag (`asset_sleepingbag`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Sleeping bag
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_sleepingbag)
  - Upper: max(H_asset_sleepingbag)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_sleepingbag
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Riding saddle (`asset_saddle`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Riding saddle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Stable building (`asset_stable`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Stable building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Rental depot building (`asset_depot`)

When this exact owned asset occurs; supplier scope and original dimensions must match.

- Selected flow: Rental depot building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase from cp_assets; N0 is the original supplier-compatible asset quantity, never an environmental vector. Expand B/R times the original asset supplier vector, then divide once by Q. Do not repeat subrental or included components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Woven polyester ground-protection fabric (`reusable_groundsheet`)

Only an actual reusable groundsheet material lot, with evidenced absence when not used. This is not a repair patch.

- Selected flow: Woven polyester ground-protection fabric
- Flow property / unit: Mass / kg
- Amount rule: Conditional reusable ground-protection fabric, distinct from irreversibly consumed polyester repair patches in fabric. cp_assets records original lot N0 kg and original supplier R kg, physical sheet dimensions/material, original capacity and prior postings; freeze remaining fraction f_phase with independently evidenced remaining compatible reuse capacity C_phase. Native B=N0*f_phase*d_target/C_phase; disjoint target/others/idle exhaust C_phase, finite0<=d<=C. Expand original manufacture B/R*V before matched Q once. Record storage, movement, damage and retirement; repeated deployment is not new consumed supply, and the same kg never appears on fabric. No reuse life/capacity is assumed.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`


### Process: Operation, cleaning and maintenance (`p_ops`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`water`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium carbonate (`soda`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Sodium carbonate
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soda)
  - Upper: max(H_soda)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soda
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Motor gasoline (`gasoline`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Motor gasoline
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gasoline)
  - Upper: max(H_gasoline)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gasoline
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`diesel`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lubricating oil (`oil`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil)
  - Upper: max(H_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel bicycle chain (`chain`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Steel bicycle chain
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_chain)
  - Upper: max(H_chain)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for chain
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyester tent repair fabric (`fabric`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only irreversibly incorporated polyester repair patches for an identified repair job. Repeated-use ground-protection fabric belongs exclusively to reusable_groundsheet/cp_assets, never this consumption card.

Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Polyester tent repair fabric
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fabric)
  - Upper: max(H_fabric)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fabric
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Epoxy repair resin (`epoxy`)

Mandatory quantity derivation: Convert actual raw records to the stated native unit, then directly attribute or share once using a complete nonnegative physical driver. New upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Exclude previously posted consumed/lost material from new manufacture; Distinguish upstream posting from service normalization: an existing unnormalized vector still attached to stock transfers once with its child lot into matching J_inherited_total and receives its first division by matched Q through c_expand. An already normalized J_inherited_per_item is retained without another Q division only when function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No new manufacture is created by carrying a vector. Opening/receipt/return/closing/paired-transfer and each child prior-posting state must reconcile. Unused returns are deducted once, never a second supply credit. For electricity use actual attributable metered MJ rather than material-stock arithmetic. Expand compatible new-supply B/R then divide once by its matched generating/service Q. Actual maintenance that settles maintenance_chain_obligation is excluded here for the same scope.

Original collection and normalization context: per declared reference flow


Only actual compatible input; engine fuels require actual equipment, fuel grade and operating responsibility; other fuels/materials require separate specific cards.

- Selected flow: Epoxy repair resin
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_epoxy)
  - Upper: max(H_epoxy)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for epoxy
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel bicycle chain (`maintenance_chain_obligation`)

Mandatory quantity derivation: Conditional original native future replacement-chain obligation O0 kg for identified owned bicycle cohort; establish actual chain specification, evidential replacement schedule and compatible supplier R, not a default service life. Freeze remaining f_m and independently justified remaining lifetime-beneficiary capacity C_m with prior/current phase postings; native B=O0*f_m*d_target/C_m, original O0,R,C_m>0 and finite0<=f_m<=1 and0<=d_target<=C_m; all beneficiaries/idle partition C_m. Sum B=O0*f_m; f_next=f_m-sum current-phase B/O0, subtracting only postings since this phase opening. Before fulfilment enter B/R*V as explicitly prospective in c_expand under its original matched Q_g; after settlement the allocated actual amount belongs to the actual maintenance-obligation term, replacing its prospective scope. Actual replacement child lots settle the same obligation ID/scope by versioned restatement or allocated delta; do not also post these kg on chain. Previously posted physical child stock does not create new supply. Supplier-contained maintenance is excluded. Unknown schedule/mass/reference/capacity remains an explicit gap; no invented zero or future default.

Original collection and normalization context: per declared reference flow


Conditional specific future chain replacement obligation; mutually exclusive with the actual chain card for identical settled scope. Other future maintenance materials require their own specific rows.

- Selected flow: Steel bicycle chain
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_maintenance_chain_obligation)
  - Upper: max(H_maintenance_chain_obligation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for maintenance_chain_obligation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`combustion_co2`)

Only direct release with unique animal/engine, event, compartment and phase owner; enteric and manure events are disjoint.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: B is independently measured release or an explicitly validated applicable model result in kg substance, attributed once; B/Q directly, no supplier expansion. CO2 calculated from carbon actually oxidized to CO2 times44/12 only after separate CH4/CO/other-carbon, residue and capture reconciliation; measured net exhaust has no second subtraction. Equine numerical models/factors require separate original verification; no IPCC/Vermorel factor is adopted here.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_combustion_co2)
  - Upper: max(H_combustion_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for combustion_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Saddle-horse biological lifecycle and care (`p_equine`)

#### Inputs

##### Product flows

###### Meadow hay (`hay`)

Mandatory quantity derivation: For stored feed, bedding and new horseshoe material, new upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Reconcile actual wet/dry unit conversion, opening/received/returned/closing/paired transfers, and each child prior-posting and original attribution receipt in cp_equine; unused returns are deducted once with no extra credit. Previously posted opening stock consumed now creates no new supply: distinguish upstream posting from service normalization. An existing unnormalized stock-attached vector transfers once with its child lot into matching J_inherited_total and receives its first matched-Q division through c_expand. An already normalized J_inherited_per_item has no further Q division only if function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No carried vector creates new manufacture. Do not book a reused shoe as new steel; an actual repeated-use shoe allocation needs its own specific native-phase row/protocol or an explicit gap. Expand new-supply B/R then divide once by the matching service/generating Q.

Original collection and normalization context: per declared reference flow


Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Meadow hay
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Oat grain feed (`oats`)

Mandatory quantity derivation: For stored feed, bedding and new horseshoe material, new upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Reconcile actual wet/dry unit conversion, opening/received/returned/closing/paired transfers, and each child prior-posting and original attribution receipt in cp_equine; unused returns are deducted once with no extra credit. Previously posted opening stock consumed now creates no new supply: distinguish upstream posting from service normalization. An existing unnormalized stock-attached vector transfers once with its child lot into matching J_inherited_total and receives its first matched-Q division through c_expand. An already normalized J_inherited_per_item has no further Q division only if function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No carried vector creates new manufacture. Do not book a reused shoe as new steel; an actual repeated-use shoe allocation needs its own specific native-phase row/protocol or an explicit gap. Expand new-supply B/R then divide once by the matching service/generating Q.

Original collection and normalization context: per declared reference flow


Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Oat grain feed
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Fresh grazed pasture grass (`grazing`)

Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Fresh grazed pasture grass
- Flow property / unit: Mass / kg
- Amount rule: B is actual previously unposted fresh grass ingested at the disclosed pasture cut, derived from measured/validated intake and moisture for that animal-phase; keep wet kg, DM kg and upstream pasture-production scope explicit. Current grazing has no fictional warehouse opening/return balance; conserved-harvest or stored fodder uses its separate lot card. If pasture-production burden was already posted or is inside a growth/care supplier vector, do not post new supply again; retain the compatible original burden once. Attribute once, expand compatible B/R then divide by matched Q; separately owned pasture manure/soil releases are not part of grass mass.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Drinking water supplied to saddle horse (`drinking`)

Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Drinking water supplied to saddle horse
- Flow property / unit: Mass / kg
- Amount rule: B is actual metered or independently validated potable-water withdrawal delivered to the animal, net of separately measured unused return at the same supply cut and with leakage/spillage separately reconciled. Record animal/keeper, meter interval, water source and supplier scope; use water density only with evidence for any volume-to-mass conversion. Directly consumed fresh supply is not a feed-lot stock balance; any actual stored-water tank has opening/receipt/closing/transfer and prior-posting child records. Previously posted or supplier-contained water is not new supply. Attribute once, expand compatible new-supply B/R then divide by matched Q; discharged water and emissions have separate owners.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drinking)
  - Upper: max(H_drinking)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for drinking
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Wheat-straw bedding (`straw`)

Mandatory quantity derivation: For stored feed, bedding and new horseshoe material, new upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Reconcile actual wet/dry unit conversion, opening/received/returned/closing/paired transfers, and each child prior-posting and original attribution receipt in cp_equine; unused returns are deducted once with no extra credit. Previously posted opening stock consumed now creates no new supply: distinguish upstream posting from service normalization. An existing unnormalized stock-attached vector transfers once with its child lot into matching J_inherited_total and receives its first matched-Q division through c_expand. An already normalized J_inherited_per_item has no further Q division only if function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No carried vector creates new manufacture. Do not book a reused shoe as new steel; an actual repeated-use shoe allocation needs its own specific native-phase row/protocol or an explicit gap. Expand new-supply B/R then divide once by the matching service/generating Q.

Original collection and normalization context: per declared reference flow


Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Wheat-straw bedding
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Steel horseshoe (`horseshoe`)

Mandatory quantity derivation: For stored feed, bedding and new horseshoe material, new upstream B includes ONLY previously unposted consumed child mass plus previously unposted irreversible loss/discard child mass. Reconcile actual wet/dry unit conversion, opening/received/returned/closing/paired transfers, and each child prior-posting and original attribution receipt in cp_equine; unused returns are deducted once with no extra credit. Previously posted opening stock consumed now creates no new supply: distinguish upstream posting from service normalization. An existing unnormalized stock-attached vector transfers once with its child lot into matching J_inherited_total and receives its first matched-Q division through c_expand. An already normalized J_inherited_per_item has no further Q division only if function/unit/reference match. A receipt already charged to final beneficiaries is not counted again; preserve or consistently restate it. No carried vector creates new manufacture. Do not book a reused shoe as new steel; an actual repeated-use shoe allocation needs its own specific native-phase row/protocol or an explicit gap. Expand new-supply B/R then divide once by the matching service/generating Q.

Original collection and normalization context: per declared reference flow


Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Steel horseshoe
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Veterinary examination of one saddle horse (`vet`)

Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Veterinary examination of one saddle horse
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: B is the actual completed one-animal examination event count. Record the exact procedure and supplier coverage; no event-to-hours equivalence. Do not separately add supplier-contained medicines, horseshoes or travel. Attribute once across actual beneficiaries if shared; expand compatible B/R then divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Hoof trimming of one saddle horse (`farrier`)

Actual animal, diet, phase and responsibility; other feeds, medicines and procedures need separate named cards and measured quantities.

- Selected flow: Hoof trimming of one saddle horse
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: B is the actual completed one-animal hoof-trimming event count. Record the exact procedure and supplier coverage; no event-to-hours equivalence. Do not separately add supplier-contained medicines, horseshoes or travel. Attribute once across actual beneficiaries if shared; expand compatible B/R then divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Saddle horse at entry into active rental (`growth`)

Only evidenced growth obligation or post-service care obligation assigned to rental; mutually exclusive with the same supplier-contained or directly collected phase.

- Selected flow: Saddle horse at entry into active rental
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: B=N0*f_bio*d_target/C_bio in animal-phase items, with f_bio the conserved remaining share of the ORIGINAL biological obligation, not an equipment lifetime. C_bio is independently evidenced remaining responsibility capacity across all services and idle responsibility. The growth supplier covers birth/attributed maternal burden to entry; retirement supplier covers actual/prospective post-service care through end-of-life. Expand B/R once and divide by Q once. Unknown history or future care is an explicit gap/scenario, never zero.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

###### Post-service lifetime care of one saddle horse (`retirement`)

Only evidenced growth obligation or post-service care obligation assigned to rental; mutually exclusive with the same supplier-contained or directly collected phase.

- Selected flow: Post-service lifetime care of one saddle horse
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: B=N0*f_bio*d_target/C_bio in animal-phase items, with f_bio the conserved remaining share of the ORIGINAL biological obligation, not an equipment lifetime. C_bio is independently evidenced remaining responsibility capacity across all services and idle responsibility. The growth supplier covers birth/attributed maternal burden to entry; retirement supplier covers actual/prospective post-service care through end-of-life. Expand B/R once and divide by Q once. Unknown history or future care is an explicit gap/scenario, never zero.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`

#### Outputs

##### Elementary flows

###### Methane, biogenic, to air (`enteric_ch4`)

Only direct release with unique animal/engine, event, compartment and phase owner; enteric and manure events are disjoint.

- Selected flow: Methane, biogenic, to air
- Flow property / unit: Mass / kg
- Amount rule: B is kg CH4 compound emitted by enteric fermentation of the identified animal in the identified biological phase. Use independently measured enteric release or an independently verified original model with applicable physiology, actual intake and diet data; enteric events exclude manure events. A result reported as kg CH4-C requires a documented molecular conversion to kg CH4, not a CO2 conversion. Exclude enteric release already included in the same growth/care supplier phase. Attribute once and enter B/Q directly with matched phase/service Q; no supplier expansion of this elementary row. Underlying numerical equine models/factors remain unverified here, so unavailable quantities remain explicit gaps, never zero.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_enteric_ch4)
  - Upper: max(H_enteric_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for enteric_ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, biogenic, to air (`manure_ch4`)

Only direct release with unique animal/engine, event, compartment and phase owner; enteric and manure events are disjoint.

- Selected flow: Methane, biogenic, to air
- Flow property / unit: Mass / kg
- Amount rule: B is kg CH4 compound from identified manure events in housing, storage or pasture before the documented custody/treatment cut; assign every stage/event once. Use independent measurement or an independently verified original model matching animal excretion, volatile-solid basis, moisture, storage technology and period. Convert an explicit kg CH4-C result to kg CH4 with a documented molecular conversion, never a carbon-to-CO2 conversion. Exclude enteric events, supplier-contained biological phases and downstream treatment-owned releases. Attribute once, B/Q directly for the matched generating/lifecycle reference, no supplier expansion. Unverified model/factor scope stays a gap.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_manure_ch4)
  - Upper: max(H_manure_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for manure_ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide to air (`manure_n2o`)

Only direct release with unique animal/engine, event, compartment and phase owner; enteric and manure events are disjoint.

- Selected flow: Dinitrogen monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: B is kg N2O compound emitted by the identified manure/soil stage before the documented downstream cut. Require independent measurement or independently verified original model with applicable animal nitrogen excretion, manure handling, pasture deposition and direct/indirect pathway boundaries. Distinguish kg N2O-N from kg N2O; convert only through a documented molecular N-to-compound conversion and never add both bases or apply a carbon-to-CO2 conversion. Track precursor transfer and indirect release ownership to avoid duplicate deposition/leaching or supplier-contained emissions. Attribute once, direct B/Q using matched generating/lifecycle reference, no supplier expansion. Missing original models/factors remain gaps.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_manure_n2o)
  - Upper: max(H_manure_n2o)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for manure_n2o
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ammonia to air (`manure_nh3`)

Only direct release with unique animal/engine, event, compartment and phase owner; enteric and manure events are disjoint.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: B is kg NH3 compound volatilized to air from identified manure stages before the documented custody/treatment cut. Use independent measurement or independently verified applicable original model with nitrogen/ammoniacal-N basis, animal excretion, housing/storage/pasture conditions and period. Explicit kg NH3-N requires a documented molecular N-to-NH3 conversion; kg N is not kg NH3 and no carbon-to-CO2 conversion applies. Reconcile nitrogen remaining in manure and precursor transfers without posting the same nitrogen emission twice; exclude supplier-contained phases and treatment-owned releases. Attribute once, direct B/Q with matched generating/lifecycle reference, no supplier expansion. Unverified numerical methods/factors remain gaps.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_manure_nh3)
  - Upper: max(H_manure_nh3)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for manure_nh3
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitric oxide to air (`manure_no`)

Only direct release with unique animal/engine, event, compartment and phase owner; enteric and manure events are disjoint.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: B is kg NO compound emitted to air from identified manure stages before the documented downstream cut. Use independent measurement or independently verified applicable original model with explicit nitrogen basis, animal excretion, storage/pasture conditions and period. Convert explicit kg NO-N to kg NO through a documented molecular conversion; a result reported only as unspecified NOx or kg N does not establish this NO row. No CO2 carbon conversion applies. Reconcile nitrogen/species and indirect-pathway ownership, excluding supplier-contained phases or treatment-owned releases. Attribute once, direct B/Q with matched generating/lifecycle reference, no supplier expansion. Unverified original numerical methods/factors remain gaps.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_equine`
- Sources: `lardoux-equine-2026`, `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_manure_no)
  - Upper: max(H_manure_no)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for manure_no
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery, retrieval and necessary participant travel (`p_logistics`)

#### Inputs

##### Product flows

###### Road freight transport of rental equipment (`freight`)

Actual delivery/retrieval, animal movement or necessary incremental participant journey; ordinary independent leisure travel disclosed separately.

- Selected flow: Road freight transport of rental equipment
- Flow property / unit: Goods transport (mass*distance) / t km
- Amount rule: B from loaded net tonnes times loaded km, separately evidenced excluded empty vehicle km, or attributable passenger km respectively. These units never add. Declare supplier empty-return and fuel coverage; do not repeat contained travel/fuel. Expand compatible B/R then divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_freight)
  - Upper: max(H_freight)
  - Unit: t km
  - Basis: Per reference flow, independently screened by qa_matched_records for freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty road vehicle movement (`empty`)

Actual delivery/retrieval, animal movement or necessary incremental participant journey; ordinary independent leisure travel disclosed separately.

- Selected flow: Empty road vehicle movement
- Flow property / unit: Vehicle distance / vehicle km
- Amount rule: B from loaded net tonnes times loaded km, separately evidenced excluded empty vehicle km, or attributable passenger km respectively. These units never add. Declare supplier empty-return and fuel coverage; do not repeat contained travel/fuel. Expand compatible B/R then divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty)
  - Upper: max(H_empty)
  - Unit: vehicle km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger car travel (`passenger`)

Actual delivery/retrieval, animal movement or necessary incremental participant journey; ordinary independent leisure travel disclosed separately.

- Selected flow: Passenger car travel
- Flow property / unit: Passenger transport / passenger km
- Amount rule: B from loaded net tonnes times loaded km, separately evidenced excluded empty vehicle km, or attributable passenger km respectively. These units never add. Declare supplier empty-return and fuel coverage; do not repeat contained travel/fuel. Expand compatible B/R then divide by Q once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_passenger)
  - Upper: max(H_passenger)
  - Unit: passenger km
  - Basis: Per reference flow, independently screened by qa_matched_records for passenger
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and actual treatment (`p_waste`)

#### Inputs

##### Product flows

###### Steel-scrap remelting service (`treatment_steel`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Steel-scrap remelting service
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_steel)
  - Upper: max(H_treatment_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Incineration of discarded polyester fabric (`treatment_fabric`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Incineration of discarded polyester fabric
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_fabric)
  - Upper: max(H_treatment_fabric)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_fabric
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Regeneration of waste lubricating oil (`treatment_oil`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Regeneration of waste lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_oil)
  - Upper: max(H_treatment_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic treatment of cleaning wastewater (`treatment_wash`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Aerobic treatment of cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_wash)
  - Upper: max(H_treatment_wash)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_wash
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic composting of horse manure with wheat-straw bedding (`treatment_manure`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Aerobic composting of horse manure with wheat-straw bedding
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_manure)
  - Upper: max(H_treatment_manure)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_manure
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Incineration of saddle-horse carcass (`treatment_carcass`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Incineration of saddle-horse carcass
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_carcass)
  - Upper: max(H_treatment_carcass)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_carcass
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Incineration of cured epoxy resin waste (`treatment_resin`)

Authored conditional route candidate, not verified site practice. Actual treatment requires facility-specific confirmation of this named technology, exact waste chemistry/moisture and feed cut. Prospective scope requires independently evidenced matching quantity/technology/reference scenario explicitly marked prospective, never a completed-treatment claim; unverified routes remain gaps. Other actual routes require their own specific cards.

- Selected flow: Incineration of cured epoxy resin waste
- Flow property / unit: Mass / kg
- Amount rule: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_resin)
  - Upper: max(H_treatment_resin)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_resin
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Scrap steel (`waste_steel`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Scrap steel
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_steel)
  - Upper: max(H_waste_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded polyester fabric (`waste_fabric`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Discarded polyester fabric
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fabric)
  - Upper: max(H_waste_fabric)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fabric
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lubricating oil (`waste_oil`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Waste lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_oil)
  - Upper: max(H_waste_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cleaning wastewater (`waste_wash`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wash)
  - Upper: max(H_waste_wash)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wash
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Horse manure with wheat-straw bedding (`waste_manure`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Horse manure with wheat-straw bedding
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_manure)
  - Upper: max(H_waste_manure)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_manure
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Saddle-horse carcass (`waste_carcass`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Saddle-horse carcass
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_carcass)
  - Upper: max(H_waste_carcass)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_carcass
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cured epoxy resin waste (`waste_resin`)

Only actual separately weighed custody dispatch; manure excretion, storage, grazing deposition and dispatch differ.

- Selected flow: Cured epoxy resin waste
- Flow property / unit: Mass / kg
- Amount rule: B is actual dispatched mass from custody tickets; report B/Q as waste ledger only. Opening+generation+receipts=closing+dispatch+independently evidenced releases/internal transfers, with matched transfer IDs. Reconciliation does not adjust measured dispatch again and dispatch never proves treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_resin)
  - Upper: max(H_waste_resin)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_resin
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Shared pools | First subdivide direct duty, asset, animal, phase and meter records. Already-attributed B bypasses another share. Otherwise B=converted pool*d_target/sum(d_all); all beneficiaries, failed work and idle responsibility are included. Positive pools require finite nonnegative complete drivers, positive denominator and bounded target; zero pools bypass division, unknown positive pools remain unresolved. No rent, sale price or animal value as automatic physical allocator. | ghg-product-2011 |
| a_capital | Manufactured assets and reusable material | For each original asset N0 and original supplier vector/reference R>0, freeze phase residual fraction f in[0,1] with independently evidenced remaining capacity C>0. B=N0*f*d/C, finite0<=d<=C; beneficiaries and idle capacity partition C. Original and remaining capacities/obligations and prior postings are distinct. After phase postings, residual f_next=f-sum(B_phase)/N0, subtracting only postings since phase opening. A revised capacity requires versioned restatement or a new jointly frozen residual/capacity phase. Retirement reconciles original N0 against all prior/current postings and remaining obligation; do not reset all remaining burden to zero-output retirement period. Reusable kg fabric/steel follows the same independent material-lot allocation, not an extra use-consumption loop. No assumed mass or life. | ghg-product-2011 |
| a_biological | Animal growth, care and future obligation | Keep current directly collected animal care separate from original growth and lifetime post-service obligations. For each biological obligation use N0 animal-phase items, a conserved remaining fraction f_bio, independently justified responsibility capacity C_bio and disjoint d; B=N0*f_bio*d/C_bio. Capacity uses the actual allocation relationship and physiological/activity constraints across all responsible services/keepers and idle care, not calendar availability invented for an animal. Period, lifetime and prospective ledgers must match. Earlier phase receipts, current phase postings and future unposted responsibility reconcile; retirement care without current rental output is allocated to evidenced responsible lifetime beneficiaries or retained as explicit unresolved obligation. Do not import meat allocation or equate a competition with hours without evidence. | lardoux-equine-2026, ghg-product-2011 |
| a_recycling | Co-products and recovered material | Do not create an avoided-production credit merely because an item is returned, repaired, sold, manure is spread or waste is recovered. Subdivide and document physical relationships; justify any unavoidable allocation and sensitivity. Preserve recycling and biological carbon conventions explicitly. A supplier-expanded or inherited vector is not native B and is never fed back into an asset share. | ghg-product-2011 |
| a_obligations | Delayed operational and lifecycle obligations | Keep original manufactured/animal growth, current care and future maintenance/retirement/treatment obligations disjoint. A prospective lifecycle result includes each evidenced allocated native future obligation B_o/R_o*V_o as an explicitly tagged scenario, or reports its missing magnitude/technology as a gap. Current-only observed results disclose uncovered future scope. Operational later treatment is attributed to the generating-job ledger and Q_g; durable/animal lifecycle treatment and prospective maintenance follow original native obligations with original beneficiaries, capacities and prior/phase postings, never whole final-period quantities/current Q. Actual settlement replaces that same scope scenario through versioned restatement or beneficiary-allocated delta. No current consumed-input card or supplier-contained phase duplicates a settled obligation. | ghg-product-2011, lardoux-equine-2026 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | p_service | Output and purchased service | Duty fulfilment, substitution and supplier service record | contract/duty/stratum/asset/animal IDs; promised capacity and quality; start/end timestamps; downtime/cancellation/reversal; replacements; supplier fulfilled h, R and covered stages | Reconcile contracts with handover, maintenance, suitability and return logs; clip intervals to observation window and union same duty. Assign one physical asset to each incompatible duty slice; verify substitution and supplier coverage. Mandatory derivation and reconciliation before delivery: H=sum union fulfilled compatible duty seconds/(3600 s/h); Q=H/(1 h/item)>0. No failed, cancelled or suspended duty output. Maintained contracted availability counts without actual use; idle uncontracted capacity does not create output. Independent multi-asset duties count separately; replacement does not double count. Purchased B is supplier fulfilled hours/(1 h/item), independently of total Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; h; Item(s) | Each duty interval | Actual timestamp window, timezone and endpoints; no assumed year length | All providers, assets and beneficiaries within disclosed scope | per reference flow | Timestamped handover/return, quality and capacity evidence, physical conflict audit, supplier scope/reference |
| cp_assets | p_assets | Original manufactured assets | Asset and reusable-material life-phase ledger | asset/lot and original dimensions; N0 and R units; manufacturer scope; original and remaining capacity; f_phase; phase opening; raw driver time/cycles; complete beneficiaries/idle; prior and current-phase postings; retirement obligations; reusable_groundsheet original kg lot/R kg, original and remaining reuse capacity, disjoint deployment/idle drivers, storage/movement/damage and material prior/current-phase postings | Read supplier original-asset reference and physical receipts; measure raw usage or maintained duty appropriate to wear/function. Independently justify life and capacity; freeze residual and remaining denominator together, retain every phase version. For reusable_groundsheet weigh original reusable material, identify repeated deployments and verify compatible reuse capacity; never treat it as consumed repair fabric. Mandatory derivation and reconciliation before delivery: B=N0*f_phase*d_target/C_phase; direct assets still allocate over evidenced responsible life, not purchase-date output. Each compatible native B is expanded by original supplier R before Q. Reusable kg lots conserve original manufacture independent of use count. The reusable_groundsheet B uses native original kg and material-specific remaining capacity, independent of manufactured-asset counts; fabric repair patches are excluded from this phase ledger. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; h; cycles | Each acquisition, allocation phase, repair and retirement | Whole original life and every allocation phase | All asset users, providers and idle responsibility | per reference flow | Original receipts/BOM dimensions, supplier stage coverage, finite capacity proof, signed beneficiary and phase reconciliation |
| cp_ops | p_ops | Operation inputs and releases | Meter, fuel/material stock and direct-release event ledger | asset/engine/event/lot IDs; product chemistry/grade; raw meter and units; kWh; fuel opening/received/returned/closing/transfer/burned/lost kg; posted/unposted children; driver all/target; exhaust/capture and carbon compartments; every actual material child lot opening/received/unused-returned/closing/transferred/consumed/irreversibly lost and previously-posted state, original burden/beneficiary/Q receipt; settled maintenance obligation ID | Read calibrated meters and weigh child lots; identify stock transfers and prior posting; separately measure burned fuel, direct exhaust and non-emitted loss. Use actual chemistry and engine responsibility. Mandatory derivation and reconciliation before delivery: Convert electricity MJ=3.6*kWh. Fuel opening+receipts=closing+returns+paired transfers+burned+independent losses. New upstream supply follows unposted consumed/lost child mass; posted opening consumed later is not manufactured again. Air, non-air loss and waste dispatch each have one event owner. CO2 uses only carbon oxidized to CO2, not total fuel carbon by default. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; kWh; MJ; h | Each meter interval, stock movement and release | Clipped actual observation window with opening/closing stocks | Owned operation and disclosed customer-responsible use | per reference flow | Meter calibration, fuel analysis, lot receipts, postings, measured release/capture and absence evidence |
| cp_equine | p_equine | Biological phases, care and emissions | Animal history, ration, care and manure event record | animal/keeper/phase IDs; birth/entry/exit/retirement; current/lifetime/prospective flag; animal days and service/activity/rest; all beneficiaries; diet ingredients wet/dry matter/moisture, offered/refused/grazed; water/bedding; veterinary/farrier specific procedure/material; manure C/N/moisture and storage/grazing/dispatch; measured/modelled species; original model/version/data; N0/f_bio/C_bio/prior/current postings; stored material lot/child IDs and opening/received/unused-returned/closing/paired-transferred/consumed/irreversibly lost wet and DM kg; each child previously-posted flag, original burden and beneficiary/Q receipt; fresh grazing/water meter/intake cut; original and remaining biological obligation capacities | Link individual history to actual keeper responsibilities. Weigh offered/refused feed and bedding, measure water, justify grazing intake and dry/wet conversions. Read care receipts and actual animal-phase supplier scope. Independently verify each emission model original and applicable physiological/diet/storage data before calculation, or retain quantified gap; do not borrow unverified factor. Separately weigh stored-lot child movements, read immutable prior-posting/attribution receipts, and meter/validate fresh grass intake and water at their actual cuts; fresh intake is not fictitious warehouse stock. Mandatory derivation and reconciliation before delivery: Consumed DM=wet consumed mass*(1-moisture fraction); record each feed separately, including grazing. Current care native B is directly attributed/shared once. Separate growth/post-service original obligation ledgers use B=N0*f_bio*d/C_bio; original obligation and remaining capacity reconcile with prior/current phases. Manure generation, deposition, storage release, dispatch and downstream treatment remain separate disjoint event stages; no duplicate CH4/N2O/NH3/NO. Species are kg substance; N2O-N conversion requires explicit molecular factor and is never added to N2O. Stored opening+receipts=closing+unused returns+paired transfers+consumed+independently evidenced irreversible loss. New supply B=only previously unposted consumed kg+previously unposted irreversible-loss kg; posted material carries its matching original burden once. Grazed grass and fresh water use measured intake/meter branches; an actual storage tank uses lot records. No second credit for unused returns or manufacture of reused shoes. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | animal-phase Item(s); animal d; kg wet; kg DM; kg substance; h | Each animal-day, phase transfer, ration change, procedure and manure event | Birth through final fate responsibility plus clipped current care; future explicit | All responsible keepers/sites, including growth and retirement off-site | per reference flow | Animal history and transfer receipts, ration/moisture tests, biological responsibility allocation, veterinary/farrier invoices, manure custody, original model verification and uncertainty; stock/child posting and original attribution receipts, wet/DM reconciliation, fresh intake/meter evidence |
| cp_logistics | p_logistics | Transport | Loaded, empty and passenger trip record | trip/leg/asset/animal/passenger IDs; loaded net kg, actual loaded km, empty vehicle km; passenger count and km; purpose share; supplier R/reference units, empty/fuel coverage | Read route and load/passenger records; partition legs and supplier boundaries; separately identify necessary incremental travel and shared purposes. Mandatory derivation and reconciliation before delivery: Loaded B=(kg/1000)*km*attribution; excluded actual empty B=vehicle km*attribution; passenger B=passengers*km*purpose share. Do not apply occupancy twice to already attributed passenger km. Expand unit-compatible supplier B/R then Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | t km; vehicle km; passenger km | Each leg | Actual supply/return window | All trip beneficiaries | per reference flow | Load tickets, route/occupancy records, purpose and supplier coverage |
| cp_waste | p_waste | Dispatch and treatment | Waste generation/storage/custody and treatment acceptance record | waste/event/lot/custody IDs; chemistry/moisture; opening/generated/received/closing/released/transferred/dispatched kg; independently treated kg/time/technology; supplier R, feed cut, residues; scenario/version/replacement ID; operational-generating-job versus durable/animal-lifetime branch; generating event/window/beneficiary IDs and retained Q_g/basis; original native O0 kg feed and R kg, original/remaining obligation and capacity, f_o/C_o/d_target/all/idle, prior/current-phase postings; supplier-contained phase exclusions; obligation ID, prospective/actual status, settlement/restatement/delta and original allocation receipts | Weigh dispatch independently of treatment completion; reconcile custody and internal transfers. Obtain facility-specific feed/technology/treatment evidence, residue coverage and downstream owner. Treat pending fate as explicit gap or tagged scenario. Trace stored operational waste to its generating-job/Q_g ledger; independently establish lifetime obligation original feed and beneficiary capacity when applicable. Verify original scenario postings before settling actual treatment; exclude supplier-covered carcass/end-of-life scope. For prospective scope retain independently evidenced quantity/technology/reference and scenario source instead of an actual completion receipt; completion evidence is required only for the actual branch. Mandatory derivation and reconciliation before delivery: Choose exactly one responsibility branch per scoped treatment obligation. Operational waste uses actual compatible treated feed T (kg), attributed once to the original generating job/beneficiary pool and its retained Q_g, including stored earlier-period waste; if already attributed, bypass another share. Treatment date never substitutes current Q for Q_g. Durable/animal lifetime retirement uses original native obligation O0 (kg feed), conserved remaining fraction f_o and independently evidenced remaining lifetime-beneficiary capacity C_o: native B=O0*f_o*d_target/C_o, with original O0,R,C_o>0, finite0<=f_o<=1 and0<=d_target<=C_o, and all prior/current-phase postings, other beneficiaries and idle responsibility. Freeze f_o/C_o together; f_next=f_o-sum current-phase B/O0 and disjoint remaining drivers exhaust C_o. O0 and R match original feed chemistry/moisture/cut, not an expanded environmental vector. Do not apply another lifetime share after B. For prospective treatment use evidenced O0 and explicitly tagged scenario technology/reference; otherwise retain a quantified gap. Actual compatible treatment T settles the same obligation ID/scope by versioned restatement or allocated delta to its original beneficiaries/Q_g, replacing prior scenario postings rather than adding full T/current Q. Keep dispatch and actual T independent; pending dispatch is not treated. Exclude treatment already inside growth/retirement/other supplier vectors, especially carcass handling in post-service care. One downstream owner expands the allocated actual OR prospective B/R once before dividing by matched Q_g. Supplier coverage must include technology-specific residues or add each uncovered specific residue/card/gap; no automatic recycling credit. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg wet feed; kg dry where measured; kg substance | Each generation, dispatch, treatment and scenario revision | Actual event dates; outstanding treatment retained across windows | All custody and actual treatment facilities | per reference flow | Weigh tickets, stock balance, custody transfer, actual facility acceptance and residue chain; dispatch alone sufficient for dispatch ledger; original generation/Q_g and all prior allocation/scenario/settlement receipts; native original/remaining obligation and capacity evidence; prospective quantity/technology/reference evidence and scenario source, with actual acceptance required only upon actual settlement |
| cp_maintenance | p_ops | Prospective and settled chain replacement | Original chain-maintenance obligation and settlement ledger | cohort/chain specification and obligation IDs; actual/prospective scope; original O0 kg/R kg; original and remaining lifetime capacity; f_m/C_m; raw target/all/idle drivers; prior/current-phase/scenario postings; actual child lot prior-posting state and replaced Q_g/beneficiary receipts; restatement/delta IDs; supplier coverage | Read actual engineering/maintenance schedule and measured original component mass, independently establish scope-compatible capacity, then freeze phase residual and capacity together. Match actual child replacements to the original obligation before allowing consumption posting. Mandatory derivation and reconciliation before delivery: Conditional original native future replacement-chain obligation O0 kg for identified owned bicycle cohort; establish actual chain specification, evidential replacement schedule and compatible supplier R, not a default service life. Freeze remaining f_m and independently justified remaining lifetime-beneficiary capacity C_m with prior/current phase postings; native B=O0*f_m*d_target/C_m, original O0,R,C_m>0 and finite0<=f_m<=1 and0<=d_target<=C_m; all beneficiaries/idle partition C_m. Sum B=O0*f_m; f_next=f_m-sum current-phase B/O0, subtracting only postings since this phase opening. Before fulfilment enter B/R*V as explicitly prospective in c_expand under its original matched Q_g; after settlement the allocated actual amount belongs to the actual maintenance-obligation term, replacing its prospective scope. Actual replacement child lots settle the same obligation ID/scope by versioned restatement or allocated delta; do not also post these kg on chain. Previously posted physical child stock does not create new supply. Supplier-contained maintenance is excluded. Unknown schedule/mass/reference/capacity remains an explicit gap; no invented zero or future default. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; h; cycles; Item(s) | Each obligation/phase and actual replacement | Original responsible life, every phase and actual settlement date | All original beneficiaries, idle capacity and maintenance owners | per reference flow | Measured mass, actual schedule and supplier scope/reference; original/remaining-capacity evidence; all phase/prior/scenario postings and actual replacement settlement receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | Reference output | Q=[sum compatible fulfilled duty interval-union seconds/(3600 s/h)]/(1 h/item). Q>0 finite. Separate strata; no arbitrary animal-time, trip, competition, boat capacity or tent-person conversion. | fulfilled intervals; compatibility; asset IDs; window | Q [Item(s)] | ghg-product-2011 |
| c_native | Purchased quantities | raw -> unit conversion -> disjoint direct attribution OR one complete driver share -> native B. New material supply includes only previously unposted consumed child mass plus previously unposted irreversible-loss child mass. Posted opening consumption is not new manufacture; carry compatible original burden once. Returns deducted once, no extra credit. Electricity MJ=3.6*kWh. Future maintenance and treatment use separate original-obligation ledgers/rows; actual settlement cannot also enter consumed-input cards. | raw quantities; conversion; stock/posting state; complete drivers | B [native unit] | ghg-product-2011 |
| c_asset | Original assets and biological obligations | B=N0*f*d/C; N0/R unit-compatible, f in[0,1], C>0 and0<=d<=C finite. Freeze f and independently evidenced C together. Sum disjoint d including idle=C; sum B=N0*f. Residual f_next=f-sum current-phase B/N0. For biology use distinct original obligation and biological responsibility capacity, never manufactured-asset life assumptions. | original native quantity N0; original supplier R; remaining f; independently measured C and d; phase postings | B [original asset or animal-phase unit] | ghg-product-2011, lardoux-equine-2026 |
| c_expand | Final typed inventory | Choose pre-Q expansion on a matched generating/service/lifetime-beneficiary ledger g. I_g=sum disjoint ordinary actual purchased products/services and allocated original manufactured/biological phases B_i/R_i*V_i + sum allocated actual maintenance/treatment-obligation native B_a/R_a*V_a + sum explicitly tagged evidenced prospective lifecycle-obligation native B_o/R_o*V_o + E_direct,g + J_inherited_total,g. I_per_item,g=I_g/Q_g + J_inherited_per_item,g. The ordinary actual term excludes all scope assigned to the actual-obligation or prospective-obligation term. Prospective lifecycle obligations include maintenance, treatment and future biological care; actual biological phases remain in the ordinary actual term with supplier-contained treatment excluded elsewhere. Actual and prospective terms for the same obligation ID/scope are mutually exclusive: actual settles/restates or posts only the beneficiary-allocated delta replacing prior scenario. Late actual operational treatment uses original generating Q_g; lifecycle treatment/maintenance uses allocated original obligation B, never raw whole-treatment T/current Q and never a second lifetime share. Missing O0/R/technology/capacity or historical Q_g blocks complete normalization, not zero. Every R>0 and unit/scope-compatible. V and inherited J are expanded vectors, never native B. Direct elementary E enters without supplier expansion; J_total divided only by matching Q_g, J_per_item already matches function/unit/reference and is not divided again. Reference output and dispatch ledger excluded. Overlapping supplier-covered phases, including carcass in post-service care, are excluded before sums. | actual native B; prospective allocated B_o; original O0 and f/C/d; compatible R/V; original beneficiaries and Q_g; prior/scenario/actual settlement; direct E; inherited J and basis | I_per_item,g [elementary inventory per matching Item(s)] | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | Every selected row | Confirm selected flow plus property/unit chain from actual official originals; blank identities remain exact manifest gaps, including reference output. Candidate routes and names are not verified supply identities. | Direct original response and receipt; exact chain audit |
| dq_biology | Biological and operation models | No numerical enteric/manure default is supplied. Obtain independently verified primary emission method and applicable animal/diet/manure conditions, plus all-impact gaps such as nutrient/heavy-metal losses where relevant. Quantify uncertainty; do not label incomplete model as complete LCA. | Original models, raw biological records, full cut/compartment coverage |
| dq_complete | Temporal and physical coverage | Include failed/idle/zero-output burdens and future obligations without creating output or double treatment. Unknown Q blocks normalization. Record absence for conditional rows and create specific rows for every additional real input/output. | Complete ledger reconciliation and signed scope/uncertainty statement |

Synthetic dimensional and conservation checks (authored examples, not empirical defaults): A single duty has original asset A during [0,2) h and replacement B during [2,6) h: Q=(2+4)h/(1h/item)=6 items, not 10. If B overlaps [1,6), union of the same duty remains 6h; incompatible simultaneous promise using A must be rejected. A 3h purchased portion has native B=3 items. With supplier reference R=6 items and V=12kg elementary vector, expansion is6kg; /Q6=1kg/item. Owned manufacture for that 3h slice is absent.

For two original manufactured assets N0=2 items, original evidenced capacity1000h, prior native postings0.6item imply residual f=0.7. Independently measured remaining capacity700h partitions target150h, other450h and idle100h: native postings0.3+0.9+0.2=1.4item=N0*f. If only target150h and other50h have been posted since phase opening, current-phase sum0.4item leaves f_next=0.7-0.4/2=0.5, not0.2. Revised remaining raw capacity is5 slots*100h=500h; jointly freeze f_next and C_next. Target100h then receives2*0.5*100/500=0.2item; other300h and idle100h receive0.6 and0.2item, conserving the1item residual. Whole-history postings0.6+0.4+1=2item. The reusable_groundsheet row in p_assets/cp_assets has a reusable woven-polyester ground-protection fabric lot N0=8kg with remaining f0.75 and compatible remaining500cycles allocates8*0.75*125/500=1.5kg to125cycles, independently of asset count; this groundsheet is distinct from the irreversibly consumed repair patch in fabric/cp_ops. Do not issue the same groundsheet as new consumption each cycle.

A separately evidenced original growth obligation N0=1animal-phase item has prior0.2item, f_bio0.8 and remaining responsibility ledger400h derived from4 disclosed periods*100 responsibility h, including all services and idle care. Target60h, other300h and idle40h allocate0.12+0.60+0.08=0.8item. These hours are synthetic responsibility driver records, not a universal animal capacity or competition conversion; actual biological relationship must be justified. Current feed/care already in those phase supplier vectors is not repeated. Future retirement obligation uses its own original N0, prior postings and responsibility capacity; same percentages are not assumed.

A new unposted fuel lot10kg: burned6kg, irreversible non-air discard1kg, unused returned3kg yields upstream B7kg. A previously posted opening lot2kg consumed now adds no new manufacture. Dispatch1kg has its own custody event and may still await treatment. Direct air releases have separate event IDs and are not that1kg discard. With6kg burned containing measured4.2kg carbon, only4.0kg carbon independently shown oxidized to CO2 yields14.6667kgCO2; remaining0.2kg carbon must reconcile across CH4/CO/residual/capture, not silently disappear or be double-counted. This example supplies no combustion factor.

Loaded delivery200kg*30km/1000=6t km and excluded empty return20vehicle km require two compatible suppliers and never total26. 3 passengers over10km with target purpose fraction0.4 give12passenger km once. Waste stock opening2kg+generated9kg=closing3kg+dispatch7kg+independent non-air internal transfer1kg; measured dispatch stays7kg. Only5kg accepted/actually treated is eligible for its generating-job/obligation attribution branch before expansion;2kg remains pending. Do not divide full5kg by the treatment-date Q or adjust dispatch again; the examples below show the retained references.

Repair-specific synthetic checks (not measured defaults): For treatment_steel/cp_waste, original prospective retirement-feed obligation O0=40kg had original lifetime-beneficiary capacity500h and prior allocated posting8kg. Freeze f_o=0.8 jointly with independently retained remaining400h, partitioned target100h, other250h and idle50h. Native B_target=40*0.8*100/400=8kg, B_other20kg and B_idle4kg conserve32kg remaining; prior8+32=40kg. With target's retained Q_g=100 one-hour items, supplier R=10kg compatible feed and scenario V=30kg elementary vector, target result is8/10*30/100=0.24kg/item. Actual retirement later treats50kg and occurs in a reporting window with Q_current=2 items. A versioned whole-obligation restatement from40 to50kg preserves the original total beneficiary fractions: prior posted8/40 becomes10kg, target8/40 becomes10kg, other20/40 becomes25kg and idle4/40 becomes5kg, total50kg. Target actual10/10*30/100=0.30kg/item replaces0.24, or the2kg allocated native delta gives0.06kg/item; do not add50kg/2, or apply another lifetime share to10kg. All beneficiaries' prior postings are restated in the same version. This is an illustrative same-technology settlement, not a rule to assume actual technology unchanged. If post-service horse-care supplier already covers carcass disposal, matching treatment_carcass entries are excluded entirely; no second lifetime treatment term.

For an operational5kg treated portion traceable wholly to an earlier generating job with retained Q_g=20 items, original prospective same-scope treatment R=1kg and V=2kg elementary/kg gives0.5kg/item. Later actual technology V=3kg elementary/kg produces0.75kg/item for that same5kg and Q_g20: replace the scenario, or post only0.25kg/item delta. The treatment-date Q_current=3 is irrelevant. A separately pending2kg portion is not claimed treated and has its own gap/scenario; dispatch remains measured7kg. Missing original job attribution or Q_g blocks normalized settlement rather than charging current output.

For maintenance_chain_obligation/cp_maintenance, original future chain replacement O0=12kg has evidenced original capacity600h and prior allocated3kg. Freeze f_m=0.75 with remaining450h derived from3 disjoint recorded150h responsibility slots; target150h, other250h and idle50h allocate3+5+1=9kg remaining. Target Q_g150 gives a native allocated0.02kg/item before compatible supplier expansion. Actual replacement12kg for the original obligation replaces that same scoped prospective ledger, without another12kg on chain/cp_ops; any actual difference follows original-beneficiary restatement/delta, never replacement-date output. No schedule or component mass is implied by this synthetic example.

For hay/cp_equine, use explicitly measured0.2 moisture fraction in this synthetic lot only: original supplier reference is1kg DM at that same composition (1.25kg wet), so no wet/DM equivalence is implicit. Opening6kg DM carries a previously posted upstream unnormalized inventory vector J_open=12kg elementary still attached to stock, not already charged to final service. New receipt10kg DM is unposted. Consumption is posted-opening4 plus new5kg DM; unposted irreversible loss1kg DM, unused returned new2kg DM and closing posted-opening2 plus new2kg DM reconcile6+10=9+1+2+4. New upstream B=5+1=6kg DM, not10 and not the9kg consumed total. Opening consumption transfers only4/6*J_open=8kg elementary once to the matched beneficiary ledger as inherited J_total, closing2kg DM retains4kg vector; never expand the inherited8kg again. If original opening burden had already been allocated to final beneficiaries, preserve/restate that receipt and do not add it again. Supplier V=2kg elementary per1kg DM gives new12kg plus inherited8kg=20kg, and matched Q_g=5 items gives4kg/item once. Unused returns remove the2kg from stock/net supply once, never a second negative2kg credit; unposted closing2kg DM retains its posting state. Bedding uses the same child-lot accounting; fresh drinking/grazing use their separate measured supply/intake cut, not imaginary storage.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | Reference and strata | Reject missing qualifiers, unknown/nonpositive Q, incompatible strata pooled without evidenced conversion, physical asset overlap, duplicated replacement output, or reference identity claimed verified without original response. | unsd-cpc3-2025, ghg-product-2011 |
| v_ledger | All quantity paths | Check raw conversion, stock/prior posting, single attribution, bounded complete capacity, phase conservation, biological responsibility, R compatibility, pre-Q expansion, direct elementary and inherited-vector basis independently. No second Q/share/expansion. Dispatch and treatment need separate evidence. | ghg-product-2011 |
| v_gap | Completeness and conclusions | Report performed/skipped checks and exact unresolved identities/methods/activities. This candidate does not claim scientific approval, TIDAS validation, complete IPCC implementation, legal compliance or universal cross-stratum comparability. Unverified biological factors and future care block a complete quantitative result, never justify exclusion. | lardoux-equine-2026, ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Category-specific secondary_dataset of one explicitly qualified rental service stratum |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Input to a compatible leisure-service system with explicit provider/customer operating and biological responsibility and matched period/reference |
| excluded_use | Universal cross-stratum comparison; operator-led activity; unqualified all-impact or numerical biological compliance claims; missing-Q or unresolved-completeness result |
| required_metadata | All reference qualifiers, exact supplier R/scope, raw and remaining asset/animal obligations, prior/phase postings, Q window and endpoints, collection protocols and scenario status |
| required_quality_disclosure | Unresolved flow/support identities; absent conditional flows; actual/skipped model verification; all-impact and future-care uncertainty; pending treatment and inherited-vector basis |
| update_trigger | Changed duty/configuration/animal care, life/capacity/obligation, supplier scope, fuel/chemistry, model evidence or actual treatment replacing scenario |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30June2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396–402: parent73,732 and full73240 inclusion plus adjacent exclusions; classification only, no lifecycle defaults. |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard(2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–32,37–40,64–65: functional/reference unit, lifecycle transparency and allocation principles. Product-GHG scope only; full-impact coverage, capital/stock/interval equations are authored PCR collection rules, not source numerical requirements. No universal life or transport default adopted. |
| lardoux-equine-2026 | literature | Lardoux et al.(2026), Assessing environmental impacts of equine systems using LCA: innovative methodological framework and case study. International Journal of Life Cycle Assessment31:32. DOI10.1007/s11367-026-02613-4. https://agritrop.cirad.fr/618919/1/s11367-026-02613-4.pdf | PDF1–10, Fig2 and Table4: biological phases, feed/water/bedding/infrastructure and direct-emission distinctions. French research framework and riding-school case, not universal rental standard; no case values, automatic meat allocation, culling exclusion, heavy-metal omission or3h competition conversion adopted. Underlying IPCC, EEA and Vermorel originals are not verified here; exact numerical emission methods remain a gap. |
