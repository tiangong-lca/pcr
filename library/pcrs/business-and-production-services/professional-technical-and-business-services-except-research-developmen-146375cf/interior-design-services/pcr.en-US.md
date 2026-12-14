---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.interior-design-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Interior design services

## 1. Scope and Applicability

This category covers planning/design of interior spaces for physical, aesthetic and functional needs, drawing interior-decorating designs, and actual interior decorating including window and stall dressing across providers. It includes design-only, physical-decorating and temporary-display strata as separately specified compatible services. CAD is one tool, not the category boundary. Exclude interior architecture involving fundamental room alteration (CPC83212/83213/83214), industrial product design, other specialty design and own-account design originals. Physical decorating is not excluded merely because it uses actual materials or is temporary. The conditional cards below do not narrow the category to a material, brand or method. [UN scope: un-cpc-3-2025.]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.interior-design-services |
| classification_refs | CPC 3.0 83911 |
| covered_products | Interior space planning/design; decorating designs; actual interior decorating including windows and stalls |
| excluded_products | Fundamental room-alteration interior architecture; industrial product design; other specialty design; own-account originals |
| representative_product | One explicitly specified accepted interior service package; no universal area or bill of materials |
| production_route | Brief/survey; design/specification; conditional physical decorating/logistics; acceptance; finite contracted follow-up and actual residual handling |
| market_state | Delivered service with explicit scope, quality, period and remaining finite duties |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specified interior planning/design or physical decorating service of one declared functional stratum |
| How much | One accepted package with actual subject/use, measured area if relevant, room/window/stall count and extent; collect original cohort Q compatible packages |
| How well | Contracted deliverables, finish/performance specifications, acceptance criteria, revisions and responsibilities |
| How long or cycle | Actual contracted delivery period, actual display duration when part of function and finite follow-up deadline; no universal lifetime |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specified interior design and decorating service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; actual subject and use; measured extent and area basis if relevant; actual room/window/stall count and dimensions; deliverable versions and quality and acceptance; delivery and display period; finite duties and deadline; original cohort ID and Q; actual material and reusable-asset boundaries |

Count support does not establish an interior-service Tiangong flow identity. Reference product UUID remains unresolved. Packages are comparable only with matched function/extent/quality/duration/duties.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | service_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is 1 Item(s); original cohort Q is finite positive and traceable to compatible accepted packages; raw quantities retain original cohort until final calc_total. |
| m_energy | design_electricity; decor_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh and use 1 kWh=3.6 MJ; validated power-time W*h/1000 gives kWh. Supplier S must match energy property and delivery scope. |
| m_mass | paint_input; plywood_input; paint_residue; plywood_waste; washwater_waste | Mass | kg | Wet formulation, dry substrate and gross waste are different bases; measure actual density/composition where conversion is required; no default mass per area or device. |
| m_reporting_interface | all inventory rows and owned protocols | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collection protocol raw_fields retain original cohort ID and original Q; protocol unit is the exchange numerator physical unit. The exchange protocols’ per-reference aggregation_rule applies only to separately stored derived display a_display=a_cohort/Q_original and does not relabel raw collection as normalized data. Original aggregation operations remain verbatim in the same-ID collection_method, original amount instructions remain verbatim in the same-row mandatory description, and every original rule, row scope, operand and guard remains mandatory. The primary accounting order is unchanged: collect and allocate native cohort quantities, expand only eligible upstream input q_native/S, post direct/carried/own-prior vectors once each, then divide original Q only once at the end. Never feed display records back as native quantities or divide Q twice; reference output stays one and nonexchange events stay nonexchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual brief/scope and surveyed existing interior/stock/asset conditions at service entry; preserve parent histories |
| starting_condition_role | Disclosure of inherited physical and accounting states, not manufacture reset or automatic cut-off |
| product_classification_scope | Full interior design and physical decorating category including window/stall dressing; exclude fundamental room alteration |
| recursive_input_rule | Same-category purchased input needs its own compatible supplier reference and declared scope; subdivide own work, do not recursively invent a second package |
| upstream_dataset_requirement | Match actual property AND unit, supplier S AND inclusions, geography AND time, actual process AND supplier scope; unknown compatibility blocks expansion |
| disclosure | Separate service delivery, existing interior history, additional client construction/use study, actual/pending treatment and finite events; no implicit whole-building result |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| b_scope | All providers and all compatible design and physical decorating strata are covered. Split bundles at evidenced obligations; fundamental room alteration belongs to architectural services and is excluded here. UN is classification evidence only. | `un-cpc-3-2025` |
| b_resources | Include actual attributable survey/design/coordination, physical decorating, transport, temporary frame use, actual waste and finite contracted follow-up resources. Audit existing interior assets and preserve their original manufacturing histories; commissioning this service does not reset their manufacture. Missing identity/quantity/route is an explicit coverage gap, never zero. | `ghg-product-2011`; `biid-circular-2026` |
| b_limits | This service-delivery inventory is not the client building whole-life inventory. Future occupied-space energy savings, longer life, displacement and recycling credits require a separately justified goal/scope and counterfactual assessment; no automatic credit or fixed future duration. The general GHG framework does not prescribe the candidate asset/custody/event algorithms here. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_design | Brief, survey, design, delivery and finite follow-up | required | Actual commissioned obligations; follow-up only to contractual finite deadline | service delivery and actual own resources | service_output |
| p_decor | Physical decorating and temporary dressing | conditional | Actual physical service included, including window/stall dressing | actual materials, assets and logistics | service_output |
| p_residual | Actual residual custody and completed route | conditional | Actual waste generation or inherited original waste or actual treatment | original generating responsibility retained | service_output |

### Process: Design and service delivery (`p_design`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`design_electricity`)

Actual design, survey processing and finite own follow-up loads, including allocated standby; no assumed supply mix.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native E_design from cp_design_power; apply calc_power and calc_total. Do not divide E_design by Q before upstream expansion.

This row must execute calculation rules `calc_power`, `calc_total` under owned protocol `cp_design_power`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_design_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_electricity)
  - Upper: max(H_design_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer (`desktop_input`)

Actual desktop and included configuration used for design or internal follow-up. Other actual device configurations require their own atomic cards; no default mass or life.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Eligible native manufacturing D=R*d/C only after calc_asset guards; carried vector posts directly; finalized physical use makes zero new supplier calls. Apply calc_total.

This row must execute calculation rules `calc_asset`, `calc_total` under owned protocol `cp_desktop`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

###### Remote virtual CPU compute service (`host_input`)

Only actual remote compute with declared configuration. Storage-only and other services need separate cards or explicit gaps; no purchase does not establish absence.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual allocated cohort-native vCPU-hours; apply calc_pool then calc_total with compatible supplier S and explicit memory/storage/energy/hardware/network inclusions.

This row must execute calculation rules `calc_pool`, `calc_total` under owned protocol `cp_host`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Remote virtual CPU compute service
- Flow property / unit: Compute time / vCPU*h
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_host_input)
  - Upper: max(H_host_input)
  - Unit: vCPU*h
  - Basis: Per reference flow, independently screened by qa_matched_records for host_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed-line IP data transfer service (`network_input`)

Actual fixed-line transfer for survey/design/delivery/follow-up; other access paths remain explicit gaps until split.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual allocated cohort-native transferred GB; apply calc_pool and calc_total, exclude transfer already included in host_input.

This row must execute calculation rules `calc_pool`, `calc_total` under owned protocol `cp_network`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Fixed-line IP data transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Specified interior design and decorating service package (`service_output`)

One declared functional stratum and compatible extent/quality/duration/duties. A design-only package is not equivalent to physical window/stall dressing.

- Selected flow: Specified interior design and decorating service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference`
- Sources: `un-cpc-3-2025`; `ghg-product-2011`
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

### Process: Physical decorating (`p_decor`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`decor_electricity`)

Actual installation, decorating and temporary dressing power when undertaken.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native E_decor from cp_decor_power; apply calc_power and calc_total; do not include supplier-included tool energy twice.

This row must execute calculation rules `calc_power`, `calc_total` under owned protocol `cp_decor_power`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_decor_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_decor_electricity)
  - Upper: max(H_decor_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for decor_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waterborne acrylic interior emulsion paint (`paint_input`)

Only actual matching waterborne acrylic paint; no universal paint chemistry, wet-to-dry ratio or VOC emission assumption.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native unexpanded wet paint portions in useful application U plus process spoilage P plus irreversible unused loss L; apply calc_stock and calc_total. Previously posted movements do not call manufacture again.

This row must execute calculation rules `calc_stock`, `calc_total` under owned protocol `cp_paint`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability. The carried-consumable operation is also mandatory: classify every actual useful/spoiled/irreversibly lost original physical portion by its exclusive manufacturing state; only its pre-existing attributable carried vector may enter this beneficiary, with the unconsumed quantity/vector retained. Execute the complete carried subportion guards, mapping and residual/transfer operation under this owned protocol and calc_stock; unknown attribution prevents a complete result. Previously finalized still-stocked histories remain immutable. Consumptive plywood and reusable panel/frame accounts are distinct.

- Selected flow: Waterborne acrylic interior emulsion paint
- Flow property / unit: Mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again. The mandatory description and this row’s named protocol additionally bind actual carried consumed/lost original portions to only their existing attributable vector and retained/transfer physical and vector balances; carried vectors are never a second native physical input or supplier call. Unknown portion attribution prevents a complete result.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paint`
- Sources: `ghg-product-2011`; `biid-circular-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint_input)
  - Upper: max(H_paint_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated birch plywood decorative panel (`plywood_input`)

Actual nonstructural decorating panel of this identity; other timber/species/laminated/painted products need distinct atomic cards, no per-area mass default.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native eligible unexpanded U+P+L on measured compatible substrate basis; apply calc_stock and calc_total. Actual reusable plywood panels need a distinct asset card/protocol and remain a coverage gap; preserve parent stock lineage and never treat withdrawal alone as full manufacture.

This row must execute calculation rules `calc_stock`, `calc_total` under owned protocol `cp_plywood`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability. The carried-consumable operation is also mandatory: classify every actual useful/spoiled/irreversibly lost original physical portion by its exclusive manufacturing state; only its pre-existing attributable carried vector may enter this beneficiary, with the unconsumed quantity/vector retained. Execute the complete carried subportion guards, mapping and residual/transfer operation under this owned protocol and calc_stock; unknown attribution prevents a complete result. Previously finalized still-stocked histories remain immutable. Consumptive plywood and reusable panel/frame accounts are distinct.

- Selected flow: Uncoated birch plywood decorative panel
- Flow property / unit: Mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again. The mandatory description and this row’s named protocol additionally bind actual carried consumed/lost original portions to only their existing attributable vector and retained/transfer physical and vector balances; carried vectors are never a second native physical input or supplier call. Unknown portion attribution prevents a complete result.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_plywood`
- Sources: `ghg-product-2011`; `biid-circular-2026`

###### Reusable aluminium display frame (`frame_input`)

Actual reusable frame used for interior window/stall dressing; retain original serial/model and all prior responsibility. Other reused fixtures require exact additional cards or explicit gaps.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Guarded actual frame native D=R*d/C, or separate carried D_V=V*d/C, under calc_asset. Stock withdrawal alone is not a manufacturing draw; apply calc_total once.

This row must execute calculation rules `calc_asset`, `calc_total` under owned protocol `cp_frame`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Reusable aluminium display frame
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_frame`
- Sources: `ghg-product-2011`; `biid-circular-2026`

###### Road freight transport by diesel rigid truck (`freight_input`)

Actual inbound/decorating/return logistics not already included upstream. Other modes and survey passenger journeys are explicit gaps until separately collected.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native actual allocated tonne-km from cp_freight; supplier S and energy/empty-trip/manufacture scope must match; apply calc_total.

This row must execute calculation rules `calc_total` under owned protocol `cp_freight`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Road freight transport by diesel rigid truck
- Flow property / unit: Transport service / t*km
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_freight`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_freight_input)
  - Upper: max(H_freight_input)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for freight_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mains potable tap water (`water_input`)

Only actual supplied potable-water washing or cleaning; do not infer wastewater mass from supplied volume alone.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native metered allocated m3; apply calc_pool and calc_total with compatible volume supplier S.

This row must execute calculation rules `calc_pool`, `calc_total` under owned protocol `cp_water`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Mains potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_input)
  - Upper: max(H_water_input)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Residual handling (`p_residual`)

#### Inputs

##### Product flows

###### Dry mechanical shredding of uncoated birch plywood offcuts (`plywood_shredding`)

Conditional actual dry sorting and mechanical size reduction, with electricity and dust collection scope declared; separated chips/rejects/dust outputs and downstream routes disclosed. No default yield, pulping, avoided burden or assumed complete recycling.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual incremental completed-input F from cp_shred; expand compatible F/S once and settle matched pending scope using calc_settlement and calc_total. Receipt is not completion.

This row must execute calculation rules `calc_settlement`, `calc_total` under owned protocol `cp_shred`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Dry mechanical shredding of uncoated birch plywood offcuts
- Flow property / unit: Completed gross input mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_shred`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_plywood_shredding)
  - Upper: max(H_plywood_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for plywood_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Wet waterborne acrylic paint residue (`paint_residue`)

Actual discarded wet residue; retained paint is stock. Actual treatment technology remains a named gap until evidenced and separately carded.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native new generation G from cp_paint_residue under calc_custody; supplier calls=0 for this waste output. Opening waste and custody transfers are not new generation. Final original-Q normalization only once.

This row must execute calculation rules `calc_custody` under owned protocol `cp_paint_residue`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Wet waterborne acrylic paint residue
- Flow property / unit: Mass / kg
- Amount rule: Derived reference-flow waste-generation display a_display=G/Q_original, using the original generating cohort Q_original; this output makes zero upstream supplier calls. Native cohort G and custody operations follow this row’s mandatory description and owned protocol; never feed the display back into native accounting or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paint_residue`
- Sources: `ghg-product-2011`; `biid-circular-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint_residue)
  - Upper: max(H_paint_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated birch plywood offcut waste (`plywood_waste`)

Actual discarded uncoated gross offcuts; do not substitute substrate mass for mixed/painted gross waste.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native new generation G from cp_plywood_waste under calc_custody; supplier calls=0 for this waste output. Opening waste and custody transfers are not new generation. Final original-Q normalization only once.

This row must execute calculation rules `calc_custody` under owned protocol `cp_plywood_waste`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Uncoated birch plywood offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Derived reference-flow waste-generation display a_display=G/Q_original, using the original generating cohort Q_original; this output makes zero upstream supplier calls. Native cohort G and custody operations follow this row’s mandatory description and owned protocol; never feed the display back into native accounting or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_plywood_waste`
- Sources: `ghg-product-2011`; `biid-circular-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_plywood_waste)
  - Upper: max(H_plywood_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for plywood_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waterborne acrylic paint washing wastewater (`washwater_waste`)

Only actual paint-tool washwater; other wastewater needs separate identity. Treatment and any direct discharge species remain unresolved unless actually established.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native new generation G from cp_washwater under calc_custody; supplier calls=0 for this waste output. Opening waste and custody transfers are not new generation. Final original-Q normalization only once.

This row must execute calculation rules `calc_custody` under owned protocol `cp_washwater`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Waterborne acrylic paint washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived reference-flow waste-generation display a_display=G/Q_original, using the original generating cohort Q_original; this output makes zero upstream supplier calls. Native cohort G and custody operations follow this row’s mandatory description and owned protocol; never feed the display back into native accounting or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_washwater`
- Sources: `ghg-product-2011`; `biid-circular-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_washwater_waste)
  - Upper: max(H_washwater_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for washwater_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

The GHG source supports subdivision/physical relationships and transparent alternatives in general. The exact native/carried/history/capacity/settlement controls below are authored candidate accounting rules, not a quotation or empirically validated mandatory algorithm. No recoverable material, design proposal or presumed future saving creates an automatic coproduct credit.

| rule_id | Rule | source_ids |
| --- | --- | --- |
| a_pool | First subdivide processes. If sharing remains, allocate native q by measured complete all-beneficiary physical driver a_c/sum(a_j), including failed/idle/rework responsibility to actual responsible accepted cohorts. Drivers must be finite nonnegative with a positive total for positive pools; an evidenced zero pool bypasses division, unknown is not zero. Disclose other justified allocation and sensitivity rather than invent drivers. | `ghg-product-2011` |
| a_asset | Candidate bookkeeping: validate finite nonnegative N0,R,C,d, 0<=R<=N0 and 0<=d<=C plus reconciled immutable histories and finite signed V before every branch. Native R and carried V are mutually exclusive representations of the same portion. For d=0 preserve all balances and history without division even C=0. Positive d requires C>0. Native D=R*d/C and R_next=R-D, or carried D_V=V*d/C and V_next=V-D_V; C_next=C-d. Known zero burden/vector bypasses division after guards while positive use still consumes capacity. Only eligible native manufacturing INPUT D calls compatible supplier S; carried vectors post directly once. | `ghg-product-2011` |
| a_history | Capacity revision changes evidenced future C only, retaining N0, R, every V component and finalized quantities/vectors/beneficiary IDs/original Q/posting keys. Stock-to-asset transfer maps the same parent quantity without cloning R. Actual retirement settles remaining R or V once to evidenced responsible cohorts; unknown responsibility blocks a complete total. Prior postings belonging to the reporting cohort enter its cumulative total once with zero new supplier calls; another cohort history is not imported. Unknown historical factor/version/basis prevents a cumulative total. | `ghg-product-2011` |
| a_normalize | One operation: allocate cohort-native input q/D first; expand only eligible upstream product/service INPUT q_native/S with finite positive compatible supplier reference S; add direct elementary and carried and reporting-cohort historical-prior vectors each once; divide the final cohort vector by original accepted Q once. Reference output is one. Waste generation outputs, physical transfers and direct elementary outputs make zero upstream supplier calls. Separate actual treatment is its own input. All amount cards use reference_flow as final reporting basis while retaining raw cohort quantities. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reference | p_design | accepted service package | contract and acceptance register | current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; unique package IDs; design-only or physical-decorating or temporary-display stratum; subject and use; measured area and boundaries and measurement method when area is relevant; actual room/window/stall count and dimensions; deliverable list and versions; agreed quality and acceptance tests; contract period and finite follow-up duties and deadlines; current deliverable acceptance and original cohort ID and Q | Reconcile signed scope and acceptance documents; measure relevant extent; collect cancellation and failure responsibility without counting unaccepted outputs. | Item(s) | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | One reference output; retain original cohort-native accepted Q for the single final division. | Signed scope and acceptance; package identity reconciliation. |
| cp_design_power | p_design | design and finite follow-up electricity | calibrated meter or validated power-time log |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; opening and closing kWh meter readings; meter serial and calibration; interval equipment loads and actual power W and hours h if integrating; occupied and idle circuits; event IDs and nonoverlapping time segments; supplier S in MJ; supply voltage and provider and region and delivery losses scope; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Submeter actual resources; reconcile W*h/1000 with meter if used. Include shared office/lighting/HVAC only with an explicit pool and beneficiary census. Original cohort aggregation operation (mandatory, retained verbatim): Retain cohort-native E=3.6*kWh allocated by actual complete drivers; supplier expansion occurs before final original Q division. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_power`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | MJ | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Calibration and interval reconciliation; no duplicated event electricity. |
| cp_decor_power | p_decor | onsite decorating electricity | calibrated meter or validated power-time log |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; opening and closing kWh meter readings; meter serial and calibration; interval equipment loads and actual power W and hours h if integrating; occupied and idle circuits; event IDs and nonoverlapping time segments; supplier S in MJ; supply voltage and provider and region and delivery losses scope; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Submeter actual resources; reconcile W*h/1000 with meter if used. Include shared office/lighting/HVAC only with an explicit pool and beneficiary census. Original cohort aggregation operation (mandatory, retained verbatim): Retain cohort-native E=3.6*kWh allocated by actual complete drivers; supplier expansion occurs before final original Q division. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_power`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | MJ | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Calibration and interval reconciliation; no duplicated event electricity. |
| cp_desktop | p_design | desktop computer manufacturing share | serial-specific asset stage ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; serial number and model; configuration and included components; parent manufacture stage and stock-to-asset transfer ID and mapped quantity; original stage N0 and remaining native R or carried signed vector V; original stage physical quantity and unit; finalized history with beneficiary IDs and original Q and unique posting keys and quantities and vector units and factor versions; evidenced remaining capacity C and unit and actual draw d and all-beneficiary draws; dated prospective capacity revision and unchanged R and V; next capacity and residual owner and actual retirement record; CPU and RAM and storage and graphics and monitor inclusion; event-specific use hours and resource state: absent or supplier-included or finalized or native or carried or unknown; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Read asset register and original stage receipts; log actual design and follow-up task intervals; preserve existing equipment history. Original cohort aggregation operation (mandatory, retained verbatim): Guarded native manufacturing draw D or direct carried vector draw; physical use makes no extra manufacturing call when finalized. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_asset`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | Item(s) | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Original stage and serial reconciliation; no new purchase is not absence. |
| cp_host | p_design | remote virtual compute service | supplier resource usage register |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; actual vCPU-hours; vCPU and memory and storage configuration; job and event IDs; task intervals; failed jobs and idle reservations; supplier inclusions for server manufacture and electricity and cooling and storage and network; overlapping local and supplier resource exclusions; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Export actual metered compute logs and contract inclusions. No purchase does not prove hosting absent; missing usage is a gap. Original cohort aggregation operation (mandatory, retained verbatim): Allocate actual compatible cohort-native compute hours; expand compatible supplier S once; otherwise expose resource gaps. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | vCPU*h | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Task to provider invoice and resource inclusion reconciliation. |
| cp_network | p_design | fixed-line IP data transfer | network usage and supplier boundary record |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; actual bytes and unit conversion to GB; network path and fixed access technology; router inclusion; event IDs and actual transfer intervals; idle capacity driver; network electricity and equipment manufacture and hosting overlap; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Measure actual transfers with traceable counters; determine supplier included hardware and energy. Other actual access technologies need their own specific card. Original cohort aggregation operation (mandatory, retained verbatim): Allocate cohort-native GB using actual resource relation; expand compatible supplier S once. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | GB | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Counter definitions and byte basis and no duplicated supplier-included transfer. |
| cp_event | p_design | finite internal follow-up event; nonexchange register | nonexchange owned event ledger | current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; original contract and original cohort ID and Q; event ID and performing process p_design; agreed duty and deadline; versioned forecast scope and amounts; actual incremental completed scope and time; matched remaining forecast version; pending scope and unique once-only settlement key; actual electricity cp_design_power and hardware cp_desktop and hosting cp_host and network cp_network links; each resource state and inclusion or evidence gap; failed/rework attribution | Track actual internal revisions/clarifications/handover to the finite deadline. Replace only matched remaining forecast with actual incremental resources, or post an explicitly versioned delta; never buy fictitious support to stand for own work. | event | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | No exchange and no lifetime fraction; actual resources post once to original responsible cohort and original Q. | Contract deadline; task completion logs; resource links and version settlement audit. |
| cp_paint | p_decor | waterborne acrylic interior emulsion paint | weighed batch stock ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; material batch and exact grade and composition basis; physical opening O and receipts I and useful use U and process spoilage P and irreversible unused loss L and paired returns T and closing K in compatible units; custody and manufacture ledgers separately; unexpanded fractions of U and P and L; original N0 and R or carried V and phase capacity and draw and immutable original histories; wet formulation mass; batch SDS and density if volume conversion; delivered and returned unopened paint; applied wet paint and paint in spoilage; unused irreversible loss; retained wet stock; measured release species and fate or explicit gap; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version; per-actual useful/spoiled/irreversibly lost draw original manufacturing subportion and exclusive native/carried/finalized state; carried physical remaining M and actual mass/component/moisture basis/unit; immutable original quantity/vector basis and finite signed ordered V with component identities/units; homogeneous evidence or pre-existing specific-portion vector map; actual attributed m, original beneficiary/cohort ID/Q and unique posting keys; disjoint all-beneficiary draw total; D_V and retained M_next/V_next; paired transfer source/destination quantity/vector debits and credits; mapping/unit/history review gaps |Weigh compatible opening, receipts, useful use, process spoilage, unused irreversible loss, returns and closing. Reconcile physical and manufacture ledgers separately; no default kg per area. Original cohort aggregation operation (mandatory, retained verbatim): O+I=U+P+L+T+K; q_native is only eligible unexpanded U+P+L portions, allocated before supplier expansion; finalized movements make zero new calls. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_stock`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. Mandatory carried-consumable operation: execute the full calc_stock subportion branch for every actual U/P/L draw; identify its existing attributable V, post only D_V, retain closing/transfer physical M_next and V_next, and reconcile all beneficiaries. Validate the homogeneous guards/proportional draw or evidenced specific-portion mapping; unknown mapping/basis/history prevents complete branch/cumulative totals. No newly finalized unused closing/transfer balance or manufacture call on V. Reuse remains the distinct inherited asset branch; preserve wet-paint, substrate/moisture, dry-film and gross-waste distinctions. | kg | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Calibrated weighing and batch basis; paired returns and original posting records. |
| cp_plywood | p_decor | uncoated birch plywood decorative panel | weighed batch stock ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; material batch and exact grade and composition basis; physical opening O and receipts I and useful use U and process spoilage P and irreversible unused loss L and paired returns T and closing K in compatible units; custody and manufacture ledgers separately; unexpanded fractions of U and P and L; original N0 and R or carried V and phase capacity and draw and immutable original histories; net panel mass and moisture basis; measured installed mass; substrate mass in spoilage and offcuts; irreversible unused loss; gross coating-free waste check; retained reusable panels segregated; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version; per-actual useful/spoiled/irreversibly lost draw original manufacturing subportion and exclusive native/carried/finalized state; carried physical remaining M and actual mass/component/moisture basis/unit; immutable original quantity/vector basis and finite signed ordered V with component identities/units; homogeneous evidence or pre-existing specific-portion vector map; actual attributed m, original beneficiary/cohort ID/Q and unique posting keys; disjoint all-beneficiary draw total; D_V and retained M_next/V_next; paired transfer source/destination quantity/vector debits and credits; mapping/unit/history review gaps |Weigh compatible opening, receipts, useful use, process spoilage, unused irreversible loss, returns and closing. Reconcile physical and manufacture ledgers separately; no default kg per area. Original cohort aggregation operation (mandatory, retained verbatim): O+I=U+P+L+T+K; q_native is only eligible unexpanded U+P+L portions, allocated before supplier expansion; finalized movements make zero new calls. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_stock`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. Mandatory carried-consumable operation: execute the full calc_stock subportion branch for every actual U/P/L draw; identify its existing attributable V, post only D_V, retain closing/transfer physical M_next and V_next, and reconcile all beneficiaries. Validate the homogeneous guards/proportional draw or evidenced specific-portion mapping; unknown mapping/basis/history prevents complete branch/cumulative totals. No newly finalized unused closing/transfer balance or manufacture call on V. Reuse remains the distinct inherited asset branch; preserve wet-paint, substrate/moisture, dry-film and gross-waste distinctions. | kg | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Calibrated weighing and batch basis; paired returns and original posting records. |
| cp_frame | p_decor | reusable aluminium display frame | stock-to-asset and finite stage ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; serial number and model; configuration and included components; parent manufacture stage and stock-to-asset transfer ID and mapped quantity; original stage N0 and remaining native R or carried signed vector V; original stage physical quantity and unit; finalized history with beneficiary IDs and original Q and unique posting keys and quantities and vector units and factor versions; evidenced remaining capacity C and unit and actual draw d and all-beneficiary draws; dated prospective capacity revision and unchanged R and V; next capacity and residual owner and actual retirement record; material batch and exact grade and composition basis; physical opening O and receipts I and useful use U and process spoilage P and irreversible unused loss L and paired returns T and closing K in compatible units; custody and manufacture ledgers separately; unexpanded fractions of U and P and L; original N0 and R or carried V and phase capacity and draw and immutable original histories; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Reconcile frame serial and model, parent stock transfer and actual frame-use capacity. Warehouse withdrawal is a nonexchange physical transfer, not full manufacturing consumption; preserve parent R/V and history. Original cohort aggregation operation (mandatory, retained verbatim): Apply guarded d/C to native R or carried V once; post actual retirement residual once to evidenced responsible cohorts. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_asset`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | Item(s) | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Serial lineage and capacity evidence; no invented mass or lifetime. |
| cp_freight | p_decor | diesel rigid-truck road freight | load and leg record |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; actual leg origin and destination and route km; shipment and parent IDs; actual cargo kg and allocated empty/return trips; complete payload beneficiary drivers; supplier vehicle class and fuel and load and empty-running and energy and vehicle manufacture inclusions; no overlap with material supplier delivered boundary; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Use actual weighbridge/dispatch and route records; validate compatible tonne-km supplier reference and return responsibility. Other vehicle/passenger routes remain explicit gaps until split. Original cohort aggregation operation (mandatory, retained verbatim): q_native=sum(cargo_kg/1000*actual_km), including allocated evidenced empty-trip responsibility through compatible supplier scope, once. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | t*km | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Shipment/route reconciliation and supplier inclusions. |
| cp_water | p_decor | mains potable tap water | calibrated water-meter log |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; water meter serial and calibration; opening and closing m3; actual supply grade; cleaning batch and interval; measured shared beneficiary drivers; wastewater and retained water and evaporation or unknown-fate evidence; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Meter only actual potable-water washing/cleaning if supplied; no generic water grade or density shortcut. Original cohort aggregation operation (mandatory, retained verbatim): Retain allocated cohort-native metered volume before compatible supplier S expansion and final original Q division. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | m3 | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Water-meter calibration and supply record. |
| cp_paint_residue | p_residual | wet waterborne acrylic paint residue | generation and three-compartment custody ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; original generating cohort ID and original Q; parent waste batch and segment IDs; gross waste identity and hazard and composition basis; onsite opening O_s and transit opening O_t and operator opening O_o; new generation G and dispatch D and receipt R_w and actual incremental completion F with timestamps; each measured signed adjustment A_s and A_t and A_o with source and destination and direction and time and parent and segment IDs and exclusive base-versus-adjustment label; paired departure and arrival; intermediate and closing masses; completion certificate and supplier completed-input S and property and unit and geography and time and actual process and supplier inclusions; pending version and matched actual scope and unique settlement key; output and unknown-fate records; weighed gross wet residue excluding empty packaging; retained product distinguished from discard; paint and washwater mixing status; actual chemical/hazard analysis; no assumed VOC release or treatment route; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Weigh generation and each custody segment; preserve original waste responsibility and separately document paired returns/adjustments and actual completion. Opening waste is not generated again. Original cohort aggregation operation (mandatory, retained verbatim): Track nonnegative onsite/transit/operator compartments with measured signed adjustments; waste output G has zero upstream supplier calls. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_custody` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kg | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Signed custody tickets and intermediate mass checks; unresolved fate stays explicit. |
| cp_plywood_waste | p_residual | uncoated birch plywood offcut waste | generation and three-compartment custody ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; original generating cohort ID and original Q; parent waste batch and segment IDs; gross waste identity and hazard and composition basis; onsite opening O_s and transit opening O_t and operator opening O_o; new generation G and dispatch D and receipt R_w and actual incremental completion F with timestamps; each measured signed adjustment A_s and A_t and A_o with source and destination and direction and time and parent and segment IDs and exclusive base-versus-adjustment label; paired departure and arrival; intermediate and closing masses; completion certificate and supplier completed-input S and property and unit and geography and time and actual process and supplier inclusions; pending version and matched actual scope and unique settlement key; output and unknown-fate records; gross uncoated offcut kg; source panel batch; no painted/laminated/adhesive-contaminated mixing; evidence of actual discard and material analysis; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Weigh generation and each custody segment; preserve original waste responsibility and separately document paired returns/adjustments and actual completion. Opening waste is not generated again. Original cohort aggregation operation (mandatory, retained verbatim): Track nonnegative onsite/transit/operator compartments with measured signed adjustments; waste output G has zero upstream supplier calls. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_custody` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kg | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Signed custody tickets and intermediate mass checks; unresolved fate stays explicit. |
| cp_washwater | p_residual | waterborne acrylic paint washing wastewater | generation and three-compartment custody ledger |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; original generating cohort ID and original Q; parent waste batch and segment IDs; gross waste identity and hazard and composition basis; onsite opening O_s and transit opening O_t and operator opening O_o; new generation G and dispatch D and receipt R_w and actual incremental completion F with timestamps; each measured signed adjustment A_s and A_t and A_o with source and destination and direction and time and parent and segment IDs and exclusive base-versus-adjustment label; paired departure and arrival; intermediate and closing masses; completion certificate and supplier completed-input S and property and unit and geography and time and actual process and supplier inclusions; pending version and matched actual scope and unique settlement key; output and unknown-fate records; gross wastewater kg and actual composition; calibrated tank weighing or measured volume and measured density; segregated paint solids; actual destination and treatment gap; species concentration and discharge units if direct releases are claimed; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Weigh generation and each custody segment; preserve original waste responsibility and separately document paired returns/adjustments and actual completion. Opening waste is not generated again. Original cohort aggregation operation (mandatory, retained verbatim): Track nonnegative onsite/transit/operator compartments with measured signed adjustments; waste output G has zero upstream supplier calls. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_custody` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kg | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Signed custody tickets and intermediate mass checks; unresolved fate stays explicit. |
| cp_shred | p_residual | completed dry mechanical shredding of uncoated birch plywood offcuts | operator incremental completion and output record |current reporting cohort ID; original accepted Q and Item(s) basis; source record IDs; actual start and end time; performing process and site; allocation pool ID; all beneficiary IDs and measured driver values and units; complete driver total; failed work and idle and rework responsibility; exclusive-use evidence when applicable; compatible supplier reference S and property and unit; supplier dataset and version; geography and time; actual process and supplier inclusions and exclusions; upstream expansion or carried or already-posted status; original beneficiary ID and Q; prior unique posting key and original quantity and signed vector and factor basis and version; original generating cohort ID and original Q; parent waste batch and segment IDs; gross waste identity and hazard and composition basis; onsite opening O_s and transit opening O_t and operator opening O_o; new generation G and dispatch D and receipt R_w and actual incremental completion F with timestamps; each measured signed adjustment A_s and A_t and A_o with source and destination and direction and time and parent and segment IDs and exclusive base-versus-adjustment label; paired departure and arrival; intermediate and closing masses; completion certificate and supplier completed-input S and property and unit and geography and time and actual process and supplier inclusions; pending version and matched actual scope and unique settlement key; output and unknown-fate records; actual dry sorting and mechanical shredding technology; accepted uncoated plywood gross input; completion equipment and time; electricity and dust-control inclusions; weighed chips and rejects and collected dust and measured releases; subsequent chip use and reject/dust route or explicit gap; no pulping or recovery credit; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Match operator completion certificate to the original gross waste segment, actual technology and compatible completed-input supplier S. Receipt alone is not completed treatment. Original cohort aggregation operation (mandatory, retained verbatim): Only actual incremental completed gross input F is eligible; expand F/S once, replacing matched pending forecast or posting a versioned delta once. The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_settlement`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kg | Each actual interval/batch/event | Original cohort and actual interval plus finite duties; preserve inherited dates | Actual performing site and supplier boundary | per reference flow | Operator mass balance and completion time; pending scopes and downstream gaps. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_power | design_electricity; decor_electricity | E=3.6*(meter_close_kWh-meter_open_kWh), or E=3.6*sum(W*h/1000) for evidenced integration; allocate the actual interval using calc_pool; retain native MJ until calc_total. | current cohort ID; original Q; meter_open_kWh; meter_close_kWh; W; h; actual intervals; all beneficiary drivers; supplier S and inclusions | cohort-native electricity MJ | `ghg-product-2011` |
| calc_pool | all inventory rows | q_c=q_pool*a_c/sum(a_j) after subdivision with complete finite drivers; positive q_pool requires sum(a_j)>0; allocate failure/idle/rework to actual responsible cohorts. No original Q division at this stage. | current cohort ID; original Q; native q_pool and unit; actual interval; every beneficiary ID and a_j and driver unit; complete sum(a_j); failed and idle and rework responsibility; exclusive-use evidence | cohort-native allocated q_c | `ghg-product-2011` |
| calc_stock | paint_input; plywood_input | On one compatible physical basis O+I=U+P+L+T+K. Eligible native q=(unexpanded U)+(unexpanded P)+(unexpanded L); carried portions post finite signed vectors directly and finalized physical movements make no new calls. Preserve original stock histories and own prior postings; useful reusable transfers use calc_asset, not full stock withdrawal. Unknown fates remain gaps. For each actual useful-use, process-spoilage and irreversible-unused-loss draw, first identify its original lot/manufacturing subportion and mutually exclusive native, carried or already-finalized physical portion. Keep the native rule above and immutable earlier finalized histories. For a carried source portion record remaining physical quantity M on the same measured mass/component/moisture basis, its finite signed ordered vector V with component identities/units and immutable original quantity/vector basis, each actual attributed draw m and all beneficiaries, original cohort IDs/Q and unique posting keys. Only the pre-existing vector attributable to the actual carried consumed/lost portion enters that beneficiary; no new posting may finalize unused closing or transferred stock merely by relabeling it, while already-finalized still-stocked history stays unchanged. For an evidenced homogeneous original portion whose unchanged quantity/vector basis supports proportional drawing, validate finite M,m>=0 and m<=M before every branch. Valid m=0 preserves M,V without division, even M=0; unexplained residual V at M=0 requires methodology review, never a zero-result inference. Positive m requires M>0: D_V=(m/M)*V componentwise; M_next=M-m; V_next=V-D_V. Zero V still decrements M for valid positive m. Reconcile disjoint useful/spoiled/lost draws and all beneficiaries sequentially; their summed m cannot exceed source M or duplicate V. Signed environmental components are not nonnegative physical quantities. An evidenced heterogeneous/specific-portion map may instead draw exactly the existing vector of the actual consumed/lost original subportion and retain its physical/vector remainder; never impose mass averaging on mixtures or substitute gross solution for component mass. Missing trustworthy portion mapping, incompatible units or inconsistent histories is a methodology-review gap preventing a complete branch/cumulative result. Paired returns/transfers move matched quantity and attributable vector by source debit/destination credit, retaining original portion lineage/basis and unique keys, with zero manufacture calls, no cloned vector and no supplier re-expansion of V. Consumable M is physical stock, not freely revisable asset capacity C; prospective C-only revisions cannot dilute consumable burdens. Keep calc_asset unchanged and normalize original Q once only under calc_total. This consumable branch covers actual wet-paint consumption/loss on its original wet-formulation basis and actual consumption/loss of uncoated plywood on the original compatible substrate/moisture basis. Never use dry-film mass or gross washwater/mixed waste as wet-paint m/M, or gross coated waste as uncoated plywood m/M. Retain measured chemistry, moisture, drying/species/fate and gross-waste gaps. Useful reusable panel/frame transfers remain inherited stock-to-asset transfers under the existing calc_asset policy and exact asset-card scope, never consumptive m; reusable plywood still needs its distinct asset card/protocol or explicit coverage gap. | current cohort ID; original Q; material batch and basis; O; I; U; P; L; T; K; unexpanded portion status; original N0 and R or V; parent histories; compatible supplier S and inclusions; original manufacturing subportion/state; M and m on original compatible basis; ordered V/component units and immutable basis; homogeneous evidence or specific-portion vector map; all-beneficiary disjoint draws; original ID/Q and posting keys; matched transfer quantity/vector; review gaps | eligible cohort-native manufacturing quantity and physical balances; attributable carried D_V; retained M_next/V_next; paired quantity/vector transfers; explicit review state | `ghg-product-2011` |
| calc_asset | desktop_input; frame_input | Apply a_asset guards before every branch. d=0 preserves R,V,C without division; positive d requires C>0. Native D=R*d/C; R_next=R-D. Or carried D_V=V*d/C; V_next=V-D_V. C_next=C-d. Known-zero burden bypasses division after guards. A prospective C-only revision preserves all history; actual retirement settles residual once without reusing it. | current cohort ID; original Q; serial and model; parent stage and mapped stock transfer; N0; R; V; original quantity and vector bases and units; prior beneficiary IDs and original Q and posting keys; C; d; all beneficiary draws; revision evidence; residual owner; compatible supplier S and inclusions | eligible native D or direct D_V and conserved remaining accounts | `ghg-product-2011` |
| calc_custody | paint_residue; plywood_waste; washwater_waste; plywood_shredding | W_s=O_s+G-D+A_s; W_t=O_t+D-R_w+A_t; W_o=O_o+R_w-F+A_o. Each measured adjustment has source/destination/direction/time/parent/segment and exclusive base-versus-adjustment status; internal debits and credits cancel. Check each intermediate compartment nonnegative. Opening or return/transfer is not new G or manufacture or F. Final completion never redispatches already-received material. Preserve original generating ID and Q. | current cohort ID; original Q; original generating ID and Q; O_s; O_t; O_o; G; D; R_w; F; A_s; A_t; A_o; source and destination and direction and time; parent and segment IDs; exclusive adjustment labels; completion and matched pending evidence | three custody balances and actual incremental F | `ghg-product-2011` |
| calc_settlement | plywood_shredding; internal event cp_event | Version and original responsibility identify matched remaining forecast. Replace that forecast with only actual incremental completed scope/resources once, or post actual-minus-matched-forecast delta once; retain earlier actuals and separately report unmatched pending scope. Treatment uses compatible completed gross input F/S; internal events have no purchased support exchange and use actual performing resource protocols. | current cohort ID; original Q; original duty ID and deadline; performing process; actual incremental scope and intervals; matched forecast version and remaining amounts; prior actual posting keys; unique settlement key; resource protocol links; actual completion F; supplier S and property and unit and geography and time and actual process and supplier inclusions | actual plus separately declared pending scope without duplicate settlement | `ghg-product-2011` |
| calc_total | all inventory rows | B_cohort=sum((q_native_j/S_j)*B_supplier_j)+B_direct+B_carried+B_own_prior; result=B_cohort/Q_original. Only eligible upstream input q_native_j calls finite positive compatible S_j. Preserve native units and supplier property/unit/geography/time/process/inclusions; signed environmental vectors need component identities and units. No second Q division. Incomplete historical basis or resource attribution makes the full total unavailable. | current cohort ID; Q_original; q_native_j; S_j; B_supplier_j; supplier property and unit and geography and time and process and inclusions; B_direct and species basis; B_carried and original stage; B_own_prior and original beneficiary ID and Q and unique posting keys and factor basis and version | one environmental vector per reference service package | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_original | all records | Require complete owned operands and original ID/Q, including every beneficiary and shared-pool denominator, supplier S/property/unit/geography/time/process/inclusions and immutable history. Unsupported quantities, versions, UUIDs and routes remain explicit unresolved scope. | Original source records, signed stage and custody and resource registers |
| dq_independence | sources and claims | UN supports classification only; GHG 2011 supports a carbon-accounting framework, not measured interior material/life/factors or this exact algorithm. BIID professional guidance supports audit/reuse/material/waste prompts, not quantitative savings, law or a universal route. No empirical defaults are supplied. | Source edition/read scope and actual foreground evidence |
| dq_completeness | full result | Report represented subtotal and uncovered identities/resources/routes separately. Do not infer absence from no purchase or close a total with invented historical factors, fates or transport. Actual client construction/use needs a separate suitable study. | Explicit coverage statement and source-bound ledger |

### Synthetic conservation and settlement example

Synthetic arithmetic only; no measured quantity, service life or supplier factor is prescribed. Cohort SYN-A has original Q=4 accepted temporary-window-dressing packages of the same declared 2-window/8 m2 display extent, specified finish and two-day delivery cycle; finite own follow-up deadline is day 10. These extents and dates are hypothetical, not category defaults. In the base scalar example, numerical environmental values denote an abstract signed component X in declared synthetic unit xu; they are not kg CO2, air emissions or actual LCA factors.

- Metered initial design 12 kWh uses complete drivers SYN-A=6 h and SYN-B=2 h, including explicitly assigned idle/rework; SYN-A gets 9 kWh. Decorating contributes a separately metered exclusive 2 kWh. Own follow-up event EV-A initially has forecast remaining 4 h. Partial actual 1 h replaces only matched forecast 1 h with 0.5 kWh; 3 h remain forecast. Final actual incremental 3 h replaces those 3 h with 1.5 kWh, not a cumulative 4 h on top of the first 1 h. cp_event keys EV-A-v1-part and EV-A-v1-final are unique. Actual event power total=2 kWh; final cohort electricity=13 kWh=46.8 MJ. Synthetic supplier S_e=3.6 MJ and B_e=2 xu gives 26 xu; no Q division has occurred.
- Desktop serial SYN-PC and model SYN-M has original N0=1 Item(s). Its immutable historical stage posted 0.2 Item(s) to SYN-A/Q=4 with prior key PC-A-0 and vector 5 xu under explicitly synthetic old factor basis S_old=0.2 Item(s), B_old=5 xu; another 0.3 Item(s) was finalized to SYN-B/Q=2 under distinct key PC-B-0 with 7.5 xu on the same explicitly synthetic old25 xu/Item(s) basis; these7.5 xu are not SYN-A responsibility. Remaining native R=0.5 Item(s), C=100 h. Actual SYN-A design+event d=20 h draws D=0.1, leaves R=0.4 and C=80. The new synthetic supplier version S_pc=2 Item(s), B_pc=40 xu gives new 2 xu; own historical 5 xu is retained once without a new call. The old 25 xu/Item(s) and new 20 xu/Item(s) hypothetical bases are deliberately distinct and are not retrospectively revalued. Event 4 h is already included in d=20; no new equipment purchase does not erase the PC. Actual hosting 2 vCPU*h with S_h=4 vCPU*h/B_h=8 xu gives 4 xu, covering its server manufacture/electricity/cooling/storage; actual network 3 GB with S_n=6 GB/B_n=6 xu gives 3 xu, covering fixed access equipment/energy and excluded from the host boundary. These are actual resource entries in this synthetic branch, not absent resources.
- Paint stock wet kg: O=2 already-manufacture-finalized kg physically unused, I=8 new unexpanded kg, U=6 (2 historical+4 new), P=1 new, L=1 new, T=0, K=2 new; 10=6+1+1+0+2. Historical 2 kg were originally posted to SYN-A/Q=4 under PA-A-0 with 3 xu on synthetic S_old=2 kg/B_old=3 xu; retain 3 xu once, zero new calls for that movement. Eligible new q=4+1+1=6 kg; current supplier S_p=2 kg/B_p=4 xu gives 12 xu. Final physical stock retains 2 native kg; paint spoilage/loss gross 2 kg is actual waste with no inferred air fate. Application 6 wet kg is not an assumed dry film mass; actual drying species/fate remains a gap.
- Uncoated plywood kg: O=0,I=10,U=7,P=2,L=1,T=0,K=0; eligible native q=10 kg with S_w=5 kg/B_w=10 xu gives 20 xu. New uncoated gross waste G=3 kg. Frame serial SYN-F moves from parent stock P-F into linked reusable account without manufacture draw on withdrawal. Parent N0=2 Item(s); finalized 0.5 Item(s) belongs solely to SYN-B/Q=2 under F-B-0 with7.5 xu on explicitly synthetic historical S_old_f=2 Item(s)/B_old_f=30 xu; that prior quantity/vector/basis is preserved and excluded from SYN-A; remaining R=1.5,C=30 frame-use h. Actual d=6 h draws 0.3 Item(s), leaves R=1.2,C=24; synthetic S_f=2 Item(s)/B_f=30 xu gives 4.5 xu. No history is copied from SYN-B into SYN-A.
- Main plywood waste parent W-A/original SYN-A/Q=4 has O_s=O_t=O_o=0,G=3,D=2,R_w=1.5,F=1 kg, A=0: onsite=1,in-transit=0.5,operator-pending=0.5 kg; 1 completed +2 custody=3. Compatible dry-shredding S_t=2 completed kg/B_t=6 xu gives 3 xu. Later actual completion of the already received 0.5 kg uses D=0,R_w=0,F=0.5, leaves (1,0.5,0), and adds 1.5 xu once; matched pending forecast is removed. Remaining custody 1.5 kg is not completed treatment. Chips/rejects/dust destinations remain unresolved, so no full-route total is claimed. Reference waste generation remains G=3, never 3.5 or 4.5.
- Separate paired-return challenge W-RETURN belongs to original SYN-OLD/Q=5, not SYN-A despite any equal quantity. Openings (onsite,transit,operator)=(0,0,2) kg, G=D=R_w=F=0. Measured return segment RET-1 at t1 has source operator debit A_o=-0.4 and destination return-transit A_t=+0.4, giving (0,0.4,1.6). Paired arrival at t2 has A_t=-0.4 and A_s=+0.4, giving (0.4,0,1.6). Source/destination/direction/time/parent/segment and exclusive adjustment labels are retained; each intermediate is nonnegative. This is no new generation, manufacture or completion, and it is not added to SYN-A. If later treated, the original SYN-OLD/Q=5 still owns the actual treatment.
- Alternative asset tests, not additions to the base branch: after the desktop draw, revise only C from80 to120 with R=0.4 unchanged; another d=12 gives D=0.04,R_next=0.36,C_next=108. Alternatively immediate retirement at the post-base state settles R=0.4 once to evidenced owner and forbids its later reuse. For the carried-frame alternative only, every tuple is ordered as (X_alpha [xu], X_beta [xu]), where X_alpha and X_beta identify distinct abstract signed environmental ledger components. Original and historical supplier vectors, prior postings, all subsequent draws and residuals retain this order and the xu unit for each component; this alternative vector is never added to the base scalar X subtotal. Carried frame alternative has explicitly synthetic original parent V-F, N0=2 Item(s), and full manufacturing vector V0=(16,-4) xu already expanded under historical synthetic S_v=2 Item(s) and B_v=(16,-4) xu. Native R=0. Prior capacity C0=40 h and draw10 h posted (4,-1) xu to original SYN-B/Q=2 under unique V-F-B0; remaining V=(12,-3) xu on the unchanged original component basis and C=30 h. None of that SYN-B prior vector belongs to SYN-A. For d=6, direct D_V=(2.4,-0.6), V_next=(9.6,-2.4),C_next=24; zero new manufacture calls. Prospective C=48 revision preserves V; d=12 then gives (2.4,-0.6), residual(7.2,-1.8),C_next=36. This is an alternative carried lineage, never a copy of native R. Valid d=0,C=0,R=0.4 preserves R/history without division. Known-zero R=0,C=10,d=2 gives zero manufacture and C_next=8. Negative/nonfinite capacity or d>C blocks even if burden is zero.
- Base branch represented incremental component at first shredding completion is 26+2+4+3+12+20+4.5+3=74.5 xu. Own reporting-cohort prior vectors PC-A-0=5 and PA-A-0=3 are added once: cumulative represented=82.5 xu; divide original Q=4 once to get20.625 xu/reference package. After the additional completed0.5 kg shredding increment, represented cumulative=84 xu and21 xu/reference. No later capacity-revision/retirement/carried-alternative values enter these sums. Actual freight, any washwater, paint releases/treatment, additional material/packaging and unknown historical factors are not invented; where required but unquantified they prevent a complete category footprint.

Separate synthetic carried-consumable challenge, excluded from every scalar/asset example above: homogeneous wet-paint portion CP1 has M=1 kg on its unchanged original wet-formulation basis, native R=0 and already-expanded ordered V=(10 xU,-2 yU), with distinct abstract signed components CP-X [xU] and CP-Y [yU], not empirical factors. Actual CP-A/Q=1 consumes m=0.25 kg under unique CP-draw-1, with no spoilage/loss/receipts: D_V=(2.5,-0.5), M_next=0.75 kg and V_next=(7.5,-1.5), zero new manufacture calls. Posting whole V to CP-A and newly finalizing the unused 0.75 kg is inadmissible. A paired transfer CP-transfer-1 of 0.25 kg from the remainder carries (2.5,-0.5): source retains 0.50 kg/(5,-1), destination retains 0.25 kg/(2.5,-0.5), preserving original lineage and the total consumed-plus-retained quantity/vector. This wet kg does not establish dry film, release species or gross wastewater. The same guarded calculation can apply to an evidenced homogeneous consumed plywood subportion on its own compatible substrate/moisture basis, never to reuse of a whole panel/frame. A valid zero draw preserves state without division; unknown heterogeneous attribution or unexplained V at M=0 requires methodology review, not an invented average or complete result.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| v_identity | Require documented functional stratum, actual extent and quality, duty deadline, original cohort ID/Q and complete source links. Atomic names are conditional examples, not a closed bill of materials. Every actual different material, paint, fixing, fabric, luminaire, device, packaging, heating/cooling supply, passenger travel or release needs an exact additional card/protocol or explicit unresolved coverage. | `un-cpc-3-2025`; `biid-circular-2026` |
| v_ledgers | Validate stock useful use plus spoilage plus irreversible unused loss, each asset branch, all beneficiary responsibility, original history and each waste compartment independently. A closed global sum does not prove nonnegative intermediate custody. Unknown physical loss fate is not air; direct species require actual chemical identity, compartment and measured/modelled source quantities and timing under a new owned protocol. For carried consumables validate every actual original physical portion-to-existing-vector draw, guards, all-beneficiary residuals and paired transfers. Reject new premature finalization of unused closing/transfer stock; unknown mapping, incompatible basis, inconsistent history or unexplained V at zero physical stock requires methodology review and prevents complete branch/cumulative results. Keep reusable asset draws and wet/dry/gross bases distinct. | `ghg-product-2011` |
| v_completion | Finite internal events must link actual electricity, hardware, hosting and network resources even with no new purchase; classify actual absence, supplier inclusion, finalized stage, native/carried account or unresolved gap separately. Verify matched incremental completion and forecast replacement/delta exactly once. Waste dispatch, receipt and completion are distinct; paint residue/washwater treatment and shredding outputs/downstream routes remain explicit gaps until evidenced. Quantitative examples are synthetic checks, never defaults or scientific approval. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Specified service-delivery inventory; represented scope explicitly bounded |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible original service packages and transparent input to goal/scope-appropriate client studies |
| excluded_use | Automatic full-building footprint, universal per-area result, verified energy-saving credit or treatment completion without evidence |
| required_metadata | Function/extent/quality/duration/duties; original cohort ID/Q; sources and versions; actual supplier boundaries; stock/asset/resource and event/custody lineage |
| required_quality_disclosure | Unresolved UUIDs, source limitations, actual/pending separation, represented subtotal and unmeasured/unknown routes and historical bases |
| update_trigger | Actual scope/quality change, new completion or responsibility evidence, supplier boundary/version change, asset prospective revision or actual retirement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pp.419–421 and432–434. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category scope and parent/neighbor/exclusion context only; no environmental quantities or allocation authority |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional-unit/service, boundary/disclosure and subdivision/physical-allocation principles, with carbon-only scope; no full-standard review, measured interiors quantities or mandatory ledger algorithm |
| biid-circular-2026 | extension_guidance | British Institute of Interior Design, Circular Economy, dated snapshot8 December2026; Product Life Extension, Resource Recovery, Circular Supplies, Sharing Platforms, Product as a Service. https://biid.org.uk/circular-economy | Qualitative professional prompts to audit existing interiors, retain/reuse actual assets and collect material/waste data; no adoption of statistics, linked standards/law, fixed life, default recipe or numerical savings |
