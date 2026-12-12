---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-furniture
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Physical specialized-store retail of complete unassembled untreated pine kitchen-table kits


## 1. Scope and Applicability

This PCR defines the specialized physical-store retail service for one complete pine kitchen-table kit. scope_guard, route_guard and plant_guard fix the exact scope, route, evidence gates and incomplete handling. This methodology does not cover the complete classification leaf.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-furniture |
| classification_refs | CPC3.0 62241; narrower |
| covered_products | Physical household-furniture specialist-store pickup service for complete original unassembled untreated solid-pine-and-adhesive indoor kitchen-table kits; actual brand/dimensions/hardware define g |
| excluded_products | Different materials/coated/assembled sale states;38111 metal-frame seats and3812 office furniture; parts/table-chair sets/used demonstrators; routes outside route_guard |
| representative_product | INGO146.300.09 nominal120x75x73cm untreated pine/adhesive four-seat table is a limited evidence case; dimensions/seat count/country/package count are not class defaults |
| production_route | Complete-kit receipt, manual handling, storage, conditional demonstration, physical selection, paperless counter transaction and unassembled-kit pickup; actual reverse/discard reconciliation included |
| market_state | New original complete unassembled kit; permanently assembled demonstrator is a separate T asset state, not equivalent sale-kit state |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete valid retail acceptance of one specified complete kitchen-table kit in a specialized physical store |
| How much | One complete-kit service, not box or part count |
| How well | Actual lot, complete BOM/hardware, manual revision and untreated unassembled state match; valid store-gate pickup acceptance |
| How long or cycle | Prospectively declared complete original pool and all late revisions, preserving actual event dates and original pool versions |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized-store retail service for one complete unassembled pine kitchen-table kit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual specialized physical store and period; pine kitchen-table original and lot IDs; Complete kit BOM and hardware; Matched manual revision; Untreated pine-plus-adhesive state; Actual original packing and box count; Nominal versus measured specification; Manual handling and paperless route; Unassembled pickup and valid acceptance; Display original T and historical source; S/F/T/O and original pool version; Actual source native D and extent; No-plant and dry-route evidence; Return and discard terminal evidence |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | Number of items | Item(s) | One reference item is valid acceptance service for one complete matched kit; all final quantities divide Q once and use reference_flow basis. |
| native_units | all inventory rows |  |  | Preserve each card native unit and actual provider D; do not add mass, count, time, area, transport or data storage units.3.6MJ/kWh is exact unit conversion, not an electricity factor; nominal specification does not convert to actual net mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual supplier-dispatch complete original kit W and separate inbound I; retail physical work starts at store custody |
| starting_condition_role | Original background-responsibility gate separate from physical custody gate |
| product_classification_scope | CPC3.0 62241 narrower; eligible actual kitchen furniture38130 |
| recursive_input_rule | Retail service does not recurse as goods manufacture; failed_kit carries only original F W; S GOODS system separate; see service_boundary |
| upstream_dataset_requirement | Actual same-configuration W, separate I and complete per-source B/nativeD, stages and original ownership |
| disclosure | Actual site/configuration/state/gates, all sources/exceptions, ownership, period/version and unknowns |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_guard | all inventory rows | Use actual specialized household-furniture stores with physical selection, staffed transaction and store pickup of complete original unassembled untreated solid-pine-and-adhesive indoor kitchen-table kits. Brand, dimensions, seat count and hardware arrangement vary only by actual g. Require supplier lot/material/wood species/adhesive and hardware BOM, matching original assembly-instruction revision, complete tools/accessories and packing evidence. One complete kit is one object regardless of actual box/part count. No nominal dimensions/package weight/default country is actual net mass, payload or LCI; conflicts in the INGO case listing are resolved by actual consignment records and do not prescribe another model. Wood kitchen furniture38130 remains eligible; exclude38111 metal-frame seats and3812 office-kind furniture even if home-marketed, other wood/material/coated routes, assembled sale kits/parts/table-chair sets and used demonstrator sales. Listing alone proves no site/stock/lot/LCI. | un-cpc-62241; un-cpc-38130; ikea-ingo-spec |
| class_scope | all inventory rows | Reusable class: complete original unassembled indoor household kitchen-table kits of untreated solid pine plus actual adhesive/hardware, physical furniture-specialist selection and pickup. Actual per-g instructions/BOM govern admitted manual demonstration assembly and tools under route_guard; no fixedINGO/article/dimensions/tool-count default. A permanent assembled demonstrator is a separate asset state, never an equivalent sale kit. Define homogeneous table-kit configuration g before collection by manufacturer/site/region, actual pine species and solid-wood joint/adhesive/hardware construction and manufacturing route, lot/revision, complete original part/accessory/packing BOM, actual dimensions and directly measured kit/component/package mass, matched assembly instructions and required/supplied manual tools, storage and unassembled-pickup acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-62241; un-cpc-38130; ikea-ingo-spec; ikea-ingo-assembly |
| route_guard | all inventory rows | Admit manual unloading/flat-bed trolley handling, dry ambient storage, assembled demonstration and manual demonstration assembly/tightening on a reusable protective mat; customer receives the matched complete unassembled kit. No sold-kit assembly, component replacement, finishing, coating, cutting, retailer-arranged customer delivery, mail/internet retail or wholesale is admitted. Failed attempted movements and reverse custody before final resolution retain resources. Opening is not automatic F or waste; reclosed intact matched kits may remain goods. Incomplete/changed-component kits, wet cleaning, onsite printing or repair, new packaging and different routes remain actual exception records and block completeness pending a bilingual named-card extension; they never become zero or disappear. Only the actual matched instruction/BOM governs tool requirements; the source-case hardware and tool counts are never defaults. The present external screwdriver row admits an actual manual cross-head screwdriver only when required by that g. Actual additional separately provided tools need their own aligned concrete cards and fixed asset/collection methods before completeness; a different supplied kit tool remains an identified kit constituent, not a new duplicate manufacture. | ikea-ingo-assembly |
| plant_guard | power; assets | Qualify the no-serving-plant route by full-period inspected asset/utility/landlord/leased/temporary/standby records for every directly/shared served area and open/closed/idle/maintenance interval: no space heating/cooling including purchased/nonrefrigerant heat, combustion, refrigerant equipment or powered lifting. Actual LED/ICT/security/price-display and routine inspection electrical support remains admitted and measured. Unknown absence fails completeness; actual plant requires a separately reviewed species/stage/medium extension before this PCR can be applied. |  |
| service_boundary | retail | The incremental RETAIL system starts at supplier dispatch for original failed-background responsibility and at actual store custody for retail work, ending at store handover plus original-pool late-return/reverse/discard reconciliation. Valid successful merchandise manufacture W_S and matching inbound I_S belong only to a separately named GOODS system, never a condition for RETAIL completeness. F manufacture and F inbound are mandatory in RETAIL; T remains in its identified internal asset or transferee, O remains explicit pending. Physical custody satellites customer_kit and supplier_return_kit are non-characterized tracking outputs, not merchandise production credits; all actual Waste carriers and treatment are characterized. |  |
| package_guard | assets; cleaning; inspection; digital; treatment | A complete physical object or real bounded service source may remain one card only with actual original object/job identity, full BOM/source-stage vector B, original native positive D in the card unit, executed-stage evidence and verification of every included/omitted stage. This PCR prescribes a source contract, not an existing provider claim. Never replace a whole table or asset by pure pine, mix heterogeneous models as count, or sum unrelated repair masses as a whole device. Real event replacements and maintenance keep distinct source IDs inside that same object version. Provider remote capital and energy remain unless exact overlapping local stage IDs prove exclusion. |  |
| source_dedup | all inventory rows | Each exact source/event/object/stage/interval occurs once. Store operation electricity is separate from capital manufacturing/installation, actual event maintenance and end-of-life; full asset/job vectors exclude that same local operation. Freight and treatment first form asset/cleaning/inspection/provider source vectors under freight_activity and complete_carrier_treatment, then receive that source ownership once. Do not charge them again in current freight/treatment rows. Keep source native D and numerator vector separate from assigned activity. |  |
| study_boundary | assets; inspection | Routine platform scales, tape measures, display tools and protective mats required by retail receipt/inspection/display have named complete physical provision cards. A dedicated incremental LCA-study instrument may be excluded only by prospectively frozen separate research-purpose records and disjoint source/stage ownership; no later burden-driven relabelling. Routine work and all failed attempts remain retail resources. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| land | Retail site occupation | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| retail | Receipt, display, sale and custody reconciliation | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| power | Local electrical operation | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| assets | Complete physical retail-asset provision | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| digital | Digital and administrative services | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| cleaning | Routine dry cleaning | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| inspection | Routine kit inspection | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| freight | External carriage | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| waste | Retail discard dispatch | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |
| treatment | Actual discard treatment and partial handling | required | Actual presence under fixed PCR route gates; only evidenced absence is inapplicable, unknown incomplete | foreground | per reference flow |

### Process: Retail site occupation (`land`)

#### Inputs

##### Elementary flows

###### Occupation of built-up retail-site land (`retail_land`)

Measured actual occupied site land area and interval duration; operational retail occupation excludes exactly overlapping upstream construction/asset source stages only by source/interval identity. Amount method: N_land_m2d/Q by land_activity.

- Selected flow: Occupation of built-up retail-site land
- Flow property / unit: Area*time / m2*d
- Amount rule: N_land_m2d/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land`

### Process: Receipt, display, sale and custody reconciliation (`retail`)

#### Inputs

##### Product flows

###### Original complete pine kitchen-table kit at supplier dispatch, failed responsibility (`failed_kit`)

Original full supplier-dispatch kit production and original packing, including actual hardware and any actual factory-supplied assembly tools. This input is background responsibility, not another physical receipt. Retain a separate logical failed_kit exchange instance for every actual original_ID: activity_i=F_i/Q Item(s) with its own W_i per one original kit (supplier source_W/W_D already expanded once). Their displayed aggregate activity is sum_i(activity_i)=N_F/Q and their raw manufacture numerator is sum_i(F_i*W_i)=W_F. Never multiply N_F/Q by sum_i(W_i), another original vector or W_F itself; no additional W_F/N_F expansion is performed on these per-original instances. Amount method: N_F/Q by original_ownership; expand each original W once, with its actual F inbound in freight_activity.

- Selected flow: Original complete pine kitchen-table kit at supplier dispatch, failed responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail`
- Sources: ikea-ingo-spec; ikea-ingo-assembly

#### Outputs

##### Product flows

###### Specialized-store retail service for one complete unassembled pine kitchen-table kit (`retail_service`)

Valid acceptance of the complete matched kit at the store collection gate. Boxes and constituent parts are not separate services. Amount method: 1 Item(s); Q/Q by service_count.

- Selected flow: Specialized-store retail service for one complete unassembled pine kitchen-table kit
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail`

###### Complete pine kitchen-table kit physically handed to customer (`customer_kit`)

Preserve original_ID, actual complete-kit state, recipient, event and custody gate separately from final acceptance and W/I ownership. Amount method: H_customer/Q by custody_count; physical satellite only under scope_guard.

- Selected flow: Complete pine kitchen-table kit physically handed to customer
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_customer/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail`

###### Complete pine kitchen-table kit physically returned to supplier (`supplier_return_kit`)

Preserve original_ID, actual complete-kit state, recipient, event and custody gate separately from final acceptance and W/I ownership. Amount method: H_supplier/Q by custody_count; physical satellite only under scope_guard.

- Selected flow: Complete pine kitchen-table kit physically returned to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_supplier/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail`

### Process: Local electrical operation (`power`)

#### Inputs

##### Product flows

###### Alternating-current electricity at point of use (`store_electricity`)

Disjoint local lighting, checkout, ICT, security and any actual electrical inspection sources; provider-contained remote or cleaning-job sources are excluded only by exact overlap IDs. Amount method: 3.6*E_target_kWh/Q by electricity_activity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_target_kWh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`

### Process: Complete physical retail-asset provision (`assets`)

#### Inputs

##### Product flows

###### Complete retail building structure and fixed floor provision (`building`)

Measured reserved usable served-floor union m2*h; exclude land, racks, counters, lighting and all listed devices. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_building/Q by asset_activity.

- Selected flow: Complete retail building structure and fixed floor provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_building/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete manual storage rack provision (`rack`)

Measured reserved usable deck-surface m2*h across individually identified decks; no unmeasured shelf-level multiplier. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_rack/Q by asset_activity.

- Selected flow: Complete manual storage rack provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_rack/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete checkout counter provision (`counter`)

Measured reserved counter-position seconds including failed and idle reservations; exclude terminal and PIN pad. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_counter/Q by asset_activity.

- Selected flow: Complete checkout counter provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_counter/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete LED luminaire provision (`luminaire`)

Physical device interval h partitioned by its measured served-floor footprint union; include closed reserved intervals. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_luminaire/Q by asset_activity.

- Selected flow: Complete LED luminaire provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_luminaire/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete manually pushed flat-bed trolley provision (`trolley`)

Measured actual reserved trolley seconds including unsuccessful moves and unused reservations; wheels included, no powered lifting. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_trolley/Q by asset_activity.

- Selected flow: Complete manually pushed flat-bed trolley provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_trolley/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete manual cross-head screwdriver provision (`screwdriver`)

Actual reserved tool seconds in display assembly, disassembly and tightening; any actual factory-supplied assembly tool remains inside its original kit source; a supplied wrench is the INGO case only. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_screwdriver/Q by asset_activity.

- Selected flow: Complete manual cross-head screwdriver provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_screwdriver/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ikea-ingo-assembly

###### Complete reusable assembly-protection mat provision (`assembly_mat`)

Measured actual covered work-surface m2*h per mat_ID including reserved failed work; no simultaneous duplicate protected area. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_assembly_mat/Q by asset_activity.

- Selected flow: Complete reusable assembly-protection mat provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_assembly_mat/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ikea-ingo-assembly

###### Original complete assembled pine kitchen-table demonstrator provision (`display_table`)

One original table_ID, actual reserved display h and cumulative source stewardship under display_ownership; not a new failed kit. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_display_table/Q by asset_activity and display_ownership.

- Selected flow: Original complete assembled pine kitchen-table demonstrator provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_display_table/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ikea-ingo-assembly

###### Complete checkout computer provision (`pos_computer`)

Actual reserved physical-device seconds including idle and failed basket processing; includes integrated display and power supply only. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_pos_computer/Q by asset_activity.

- Selected flow: Complete checkout computer provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_pos_computer/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete payment PIN-pad provision (`pinpad`)

Actual reserved physical-device seconds across all authorization attempts; remote payment service remains separate. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_pinpad/Q by asset_activity.

- Selected flow: Complete payment PIN-pad provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_pinpad/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete store network router provision (`router`)

Actual physical-device interval h partitioned by all reserved endpoint-connection seconds. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_router/Q by asset_activity.

- Selected flow: Complete store network router provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_router/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete security camera provision (`camera`)

Actual physical-device interval h partitioned once by frozen disjoint field-of-view footprint-time map; not one device h per channel. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_camera/Q by asset_activity.

- Selected flow: Complete security camera provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_camera/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete security network-video recorder provision (`nvr`)

Actual physical-device interval h partitioned by all measured reserved channel-capacity seconds, once over the physical recorder. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_nvr/Q by asset_activity.

- Selected flow: Complete security network-video recorder provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_nvr/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete electronic price-display provision (`price_display`)

Actual physical-device reserved display h; actual controller, enclosure and power source BOM must match; no assumed replaceable-cell absence. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_price_display/Q by asset_activity.

- Selected flow: Complete electronic price-display provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_price_display/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete routine platform weighing-scale provision (`platform_scale`)

Actual reserved scale seconds for receiving, carrier and failed weighing; exclude a genuinely separate prospectively declared LCA-study instrument. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_platform_scale/Q by asset_activity.

- Selected flow: Complete routine platform weighing-scale provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_platform_scale/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete manual measuring-tape provision (`tape_measure`)

Actual reserved measuring seconds including failed routine specification checks and actual site/deck/mat geometry surveys. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_tape_measure/Q by asset_activity.

- Selected flow: Complete manual measuring-tape provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_tape_measure/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete routine electricity-meter provision (`electricity_meter`)

Actual physical-device interval h partitioned once by measured reserved served-circuit device seconds; exact utility-provider metering stages must be separated and counted once. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_electricity_meter/Q by asset_activity.

- Selected flow: Complete routine electricity-meter provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_electricity_meter/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

###### Complete routine electrical power-logger provision (`power_logger`)

When routine logger mode is actually present, physical-device interval h partitioned once across all actual reserved channel seconds, not whole-device h per channel; proved register-only absence is inapplicable, dedicated separate LCA-study instruments follow study_boundary. Each actual homogeneous object has its own complete BOM, native supplier D and stage vector; sum only resolved same-object quantities. Amount method: A_power_logger/Q by asset_activity.

- Selected flow: Complete routine electrical power-logger provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_power_logger/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`

### Process: Digital and administrative services (`digital`)

#### Inputs

##### Product flows

###### Store internet-access connection service (`network_access`)

Original unique connection-hour provider service; remote network stages documented, local router/capital and electricity excluded only by exact source-stage IDs. Amount method: N_network_h/Q by digital_activity.

- Selected flow: Store internet-access connection service
- Flow property / unit: Time / h
- Amount rule: N_network_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Payment-authorization attempt service (`payment_authorization`)

Distinct executed authorization attempt_ID including refused, failed, reversed and repeated attempts, allocated inside a multi-line basket once. Amount method: N_payment/Q by digital_activity.

- Selected flow: Payment-authorization attempt service
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_payment/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Retail administration processing service (`administration`)

Actual administrative processing and reserved failed/idle time; supplier job vector covers actual remote resources and excludes overlapping local objects/stages. Amount method: N_admin_h/Q by digital_activity.

- Selected flow: Retail administration processing service
- Flow property / unit: Time / h
- Amount rule: N_admin_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Security video-frame capture service (`security_capture`)

Actual distinct frame_ID; provider reference denominator is the same frame count. Capture-production source excludes recorded local camera/NVR stages and future storage. Amount method: N_capture_frames/Q by digital_activity.

- Selected flow: Security video-frame capture service
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_capture_frames/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Security video-data storage service (`security_storage`)

Actual retained bytes integrated over time, retaining original capture owner maps; remote provider storage source only, disjoint from original capture and local NVR. Amount method: N_storage_GBh/Q by digital_activity.

- Selected flow: Security video-data storage service
- Flow property / unit: Data storage time / GB*h
- Amount rule: N_storage_GBh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

### Process: Routine dry cleaning (`cleaning`)

#### Inputs

##### Product flows

###### Booked routine dry-floor cleaning and dry-dusting service (`cleaning_job`)

Actual one-job positive booked surface area, with complete executed source-stage vector including travel, setup, failed/aborted work, equipment, dry vacuum/dusting consumables and waste. No wet cleaner, furniture coating or onsite laundering is admitted. Amount method: N_clean_reserved_m2/Q by cleaning_activity.

- Selected flow: Booked routine dry-floor cleaning and dry-dusting service
- Flow property / unit: Area / m2
- Amount rule: N_clean_reserved_m2/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cleaning`

### Process: Routine kit inspection (`inspection`)

#### Inputs

##### Product flows

###### Routine complete-table-kit inspection attempt service (`inspection_job`)

Actual original initiated routine identity/dimensions/package-completeness/visual-damage inspection attempt; include first reservation/preparation, cancellation before physical inspection, aborts, failures, repeats and no-result stages. Separate local scale/tape/tool sources by exact overlap. Amount method: N_inspection/Q by inspection_activity.

- Selected flow: Routine complete-table-kit inspection attempt service
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_inspection/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_inspection`

### Process: External carriage (`freight`)

#### Inputs

##### Product flows

###### Loaded road-freight service (`loaded_freight`)

Actual supplier-to-store F inbound plus retail support movements and supplier/customer reverse custody routes inside the declared service gate; source, consignment, event and original final-owner layers use the same mode-matching causal driver. Asset/job freight first enters that source vector and is excluded here. Amount method: N_loaded_tkm/Q by freight_activity.

- Selected flow: Loaded road-freight service
- Flow property / unit: Mass distance / t*km
- Amount rule: N_loaded_tkm/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`

###### Empty-return road-vehicle service (`empty_freight`)

Actual supplier-to-store F inbound plus retail support movements and supplier/customer reverse custody routes inside the declared service gate; source, consignment, event and original final-owner layers use the same mode-matching causal driver. Asset/job freight first enters that source vector and is excluded here. Amount method: N_empty_vkm/Q by freight_activity.

- Selected flow: Empty-return road-vehicle service
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: N_empty_vkm/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`

###### Powered stationary road-vehicle service (`idle_freight`)

Actual supplier-to-store F inbound plus retail support movements and supplier/customer reverse custody routes inside the declared service gate; source, consignment, event and original final-owner layers use the same mode-matching causal driver. Asset/job freight first enters that source vector and is excluded here. Amount method: N_idle_vh/Q by freight_activity.

- Selected flow: Powered stationary road-vehicle service
- Flow property / unit: Vehicle time / vehicle*h
- Amount rule: N_idle_vh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`

### Process: Retail discard dispatch (`waste`)

#### Outputs

##### Waste flows

###### Discarded pine kitchen-table wood-and-hardware table carrier (`discarded_table`)

Actual separately accepted whole carrier at dispatch, independently weighed at dispatch and receiver intake; no pure-wood or cardboard material assumption. Packaging and table/hardware carriers are disjoint. Amount method: D_discarded_table/Q by waste_activity; complete_carrier_treatment applies.

- Selected flow: Discarded pine kitchen-table wood-and-hardware table carrier
- Flow property / unit: Mass / kg
- Amount rule: D_discarded_table/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Discarded complete original pine kitchen-table transport-packaging carrier (`discarded_package`)

Actual separately accepted whole carrier at dispatch, independently weighed at dispatch and receiver intake; no pure-wood or cardboard material assumption. Packaging and table/hardware carriers are disjoint. Amount method: D_discarded_package/Q by waste_activity; complete_carrier_treatment applies.

- Selected flow: Discarded complete original pine kitchen-table transport-packaging carrier
- Flow property / unit: Mass / kg
- Amount rule: D_discarded_package/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

### Process: Actual discard treatment and partial handling (`treatment`)

#### Inputs

##### Product flows

###### Complete treatment service for pine kitchen-table wood-and-hardware table carrier (`complete_table_treatment`)

Unique actually fully treated original pre-intake portions of this exact carrier; actual signed acceptance, material/state and complete terminal provider vector must match. Amount method: N_treated_table_U_kg/Q by complete_carrier_treatment.

- Selected flow: Complete treatment service for pine kitchen-table wood-and-hardware table carrier
- Flow property / unit: Mass / kg
- Amount rule: N_treated_table_U_kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`

###### Partial processing and holding service for pine kitchen-table wood-and-hardware table carrier (`partial_table_handling`)

Actual executed partial/failed/rejected stages for this exact carrier, retaining real native source hours; exclude already-complete-treatment stages and require a matching state-specific source. Amount method: N_partial_table_h/Q by complete_carrier_treatment.

- Selected flow: Partial processing and holding service for pine kitchen-table wood-and-hardware table carrier
- Flow property / unit: Time / h
- Amount rule: N_partial_table_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`

###### Complete treatment service for complete original pine kitchen-table transport-packaging carrier (`complete_package_treatment`)

Unique actually fully treated original pre-intake portions of this exact carrier; actual signed acceptance, material/state and complete terminal provider vector must match. Amount method: N_treated_package_U_kg/Q by complete_carrier_treatment.

- Selected flow: Complete treatment service for complete original pine kitchen-table transport-packaging carrier
- Flow property / unit: Mass / kg
- Amount rule: N_treated_package_U_kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`

###### Partial processing and holding service for complete original pine kitchen-table transport-packaging carrier (`partial_package_handling`)

Actual executed partial/failed/rejected stages for this exact carrier, retaining real native source hours; exclude already-complete-treatment stages and require a matching state-specific source. Amount method: N_partial_package_h/Q by complete_carrier_treatment.

- Selected flow: Partial processing and holding service for complete original pine kitchen-table transport-packaging carrier
- Flow property / unit: Time / h
- Amount rule: N_partial_package_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| original_ownership | failed_kit; retail_service; display_table; loaded_freight; empty_freight; idle_freight | For each original_ID preserve W_i=source_W/W_D per actual complete dispatch kit with actual native W_D count>0 and original source boundary/version; I_i=source_I is the actual assigned original supplier-to-store inbound vector formed by freight_activity with original per-mode I_D/source extents, never another whole consignment or package-weight factor. Exactly one current responsibility S_i/F_i/T_i/O_i=1 holds, with their sum1: final-valid accepted consumer goods S; actual retail failure/condemnation/confirmed missing F; identified internal display or documented supplier/transferee continuation T; unresolved O. Opened return or quarantine alone does not imply F or revoke valid S; actual acceptance revocation does, including no-movement revocation. Pure refund/discount with valid acceptance changes no Q or ownership. N_F=sum_i F_i; failed_kit expands sum_i F_i*W_i/Q, not N_F times an average different model; keep per-original W_i denominator1 original kit. F inbound=sum_i F_i*I_i/Q appears once in freight activities. For supplier returns retain exact recipient, responsibility continuation and original W/I; a financial supplier credit is not proof of transferred environmental responsibility. O blocks completeness. Changes replace every old original pool/source version numerator and Q together; do not reassign historical reverse-event resources by a later F/S state. Retain a separate logical failed_kit exchange instance for every actual original_ID: activity_i=F_i/Q Item(s) with its own W_i per one original kit (supplier source_W/W_D already expanded once). Their displayed aggregate activity is sum_i(activity_i)=N_F/Q and their raw manufacture numerator is sum_i(F_i*W_i)=W_F. Never multiply N_F/Q by sum_i(W_i), another original vector or W_F itself; no additional W_F/N_F expansion is performed on these per-original instances. |  |
| display_ownership | display_table; failed_kit | A permanently dedicated demonstrator leaves sale-kit stock by its actual original_ID as T. Its complete original W/I, hardware, any actual factory-supplied assembly tools and original packaging belong to the display_table lifecycle source, not failed_kit or separate supplied-tool manufacture. Display assembly/disassembly/tightening uses actual screwdriver/mat, measured operation and actual job resources separately, unless exact evidenced source-stage inclusion excludes them. If a demonstrator is reused/transferred/repacked for sale, it is not a new original kit or automatically eligible service: keep used state and original source, add real future beneficiary exposures, revise lifetime and replace every historical f*V under asset_activity. Never keep a full old display manufacturing burden and add a new whole manufacturing input. The actual used-demonstrator sale requires an explicit scope extension; its resources remain in the source history meanwhile. |  |
| asset_activity | assets | For each homogeneous actual object a, supplier native D_a is its actual positive whole-object count and B_a is complete source vector; V_a=B_a/D_a per object, never repair kg or package gross mass. Raw current pool exposure e_a_h uses the exact geometry/time in that asset card and same-unit expected total lifetime L_a>0. A_a_h=e_a_h/L_a; A_<asset_row_ID>=sum compatible a A_a_h, no manufacture twice on acquisition and exposure. Direct-only beneficiary objects still require real L. For shared physical-device intervals partition each original device interval once: device_h_h=device_h_total*driver_h/sum_all driver; no channel duplication. Collect all actual/idle/closed/failed beneficiaries and reserved intervals. Cumulative allocated fractions must be <=1. On each life/vector revision replace EVERY historical record f_old*V_old with f_new*V_new and retain delta; never restart whole burden. At retirement f_final_a_h=e_a_h/sum_all_history e_a_h, replacing all old allocations; unknown exposure or unexplained residual remains incomplete, not assigned to retirement pool. Actual manufacture/installation, event maintenance/replacements, asset freight and received terminal carriers have disjoint stages inside V_a and each receives that same f once; building EOL is actual received demolition carrier, not an intact building. Local current electricity remains outside V_a. | ghg-product-2011 |
| shared_source | all inventory rows | Direct measured subdivision has priority: actual target q_h=q_direct_h+q_shared*driver_h/sum_all driver. Evaluate the ratio only for present positive unassigned shared sources; proved absent shared sources use q_direct_h without 0 times an undefined ratio. Unknown is not zero. Positive shared denominators must be complete known finite positive and include all actual unused/failed reservations. EXACT_FINAL_OWNER sources start at their actual assigned q_assigned_h; SOURCE, CONSIGNMENT or EVENT assigned scopes skip only documented already-applied layers and retain all remaining mode-matching layers. Never start from whole-source q with a removed factor, or apply a second target fraction to an exact assigned amount. Native provider D remains independently positive even in direct-only branches. | ghg-product-2011 |
| bounded_job | cleaning_job; inspection_job; administration; payment_authorization | For each actual bounded original job, partition complete B_job_all=B_unassigned_job+sum_all_h B_exact_h using disjoint source/event/stage IDs. Target raw vector B_job_h=(q_job_h/D_job)*B_unassigned_job+B_exact_h; only the unassigned residual receives the frozen complete same-job native reservation/activity share. Exact-owner stages retain their ACTUAL assigned quantity and original source native D/vector; in the NATIVE_QUANTITY branch defined below B_exact_h=sum_exact_source(exact_assigned_quantity*exact_source_B/exact_native_D), with raw actual assigned activity in its original native unit and the independently positive matching exact_native_D. They skip only applied layers and enter B_exact_h once. Card native q_job_h/Q expands only its unassigned per-native-unit vector; exact linked stage vectors enter final_aggregation separately once, never re-expanded by whole-job q/D. Actual freight/treatment/assets first use their physical methods before entering job numerator; generic staff seconds cannot override those methods. No-result, cancelled, aborted, zero-success and repeated jobs retain every actually executed resource, never a full-success vector factor. For each original job, identify each actual source_stage_portion_ID and physical source_stage_extent, source property/unit and assignment proof. JOB_UNASSIGNED and EXACT_FINAL_OWNER are mutually exclusive exhaustive assignments of that same original extent; record exact_owner_ID, exact_original_pool_ID/version, actual assignment_scope, already_applied_layers and evidence, including nonoverlap and ownership-coverage proof. Independently retain original complete B_job_all from original_job_total_evidence; reconcile it exchange/property/unit by exchange/property/unit to B_unassigned_job+sum_ALL_OWNERS B_exact_h. Unknown owner/scope/extent cannot be downgraded to JOB, omitted, renormalized or filled with the whole source amount; all relevant unverified sources remain incomplete. Only JOB_UNASSIGNED receives q_job_h/D_job. For an EXACT_FINAL_OWNER NATIVE_QUANTITY portion form raw once as exact_assigned_quantity*exact_source_B/exact_native_D, with independently positive nativeD and proof of the actual already-assigned quantity. If original proof instead establishes RAW_FINAL_VECTOR with native_expansion_applied, retain actual exact_raw_final_B directly; never expand nativeD again. Remaining physical layers are applied only before final-owner scope and proved applied layers are skipped. B_exact_h adds the resulting raw quantities once, with no second target share, lifetime fraction or nativeD expansion. Carry these exact source/event/portion/owner/pool/version identities into final_aggregation; a quantity merely labelled exact is insufficient. |  |
| no_credit | waste; treatment | No market-value allocation, automatic avoided-production credit or negative discarded carrier is assigned. Whole carrier treatment may remain intact only if the actual receiver accepts its exact material/BOM/state and the provider vector completes that carrier boundary. If composition, state, terminal path or background is unresolved, preserve known actual resources and mark incomplete. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | retail_service; failed_kit; customer_kit; supplier_return_kit | Original-kit event and acceptance ledger | pool_ID; version; original_ID; SKU; lot_ID; manual_revision; BOM; packing_ID; source_W; source_I; W_D; I_D; event_ID; event_class; event_time; recipient_ID; recipient_state; custody_location; acceptance_valid; acceptance_revoked; financial_only; opening_goods_count; receipt_count; internal_in_count; internal_out_count; gross_customer_count; customer_return_count; supplier_return_count; display_transfer_count; condemned_count; confirmed_missing_count; observed_closing_goods_count; held_waste_ID; S_i; F_i; T_i; O_i; original_pool_ID; original_version; no_move_revision; exception_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; E_unaccepted; external_snapshot_time; external_stock_evidence_ID | Record each unique original_ID/event_ID at physical receiving, handover, supplier return and internal transfer gates. Count actual complete kits independently of box or component count; scan signed acceptance/status evidence, identify actual original BOM/manual and recipient state. Record no-movement status revisions as revisions, not physical events; cancelled repeated IDs are not new moves. Clock and counting-device checks plus complete physical stocktake reconcile custody_count. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. Independently verify cutoff externally held originals, recipient, actual state and acceptance; E_unaccepted is required stock QA, not a second physical output. | Item(s) kits and W_D; I_D actual per-mode transport native unit; each source vector exchange unit; event timestamp; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings | Every receipt, physical event, acceptance/status change and period stocktake | Prospectively fixed complete same-configuration pool including zero-sale/failed cohorts and late revisions | Store and every actual external custody recipient | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_power | power | store_electricity | Disjoint electricity meter and logger records | meter_ID; meter_mode; source_ID; stage_ID; interval_ID; initial_kWh; final_kWh; reset_kWh; replacement_kWh; included_submeter_ID; included_submeter_kWh; mean_W; delta_seconds; direct_target_kWh; shared_kWh; power_driver_class; reserved_device_seconds_h; all_reserved_device_seconds; served_union_m2h_h; all_served_union_m2h; served_area_ID; beneficiary_ID; calibration_ID; gap_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence | Use actual initial/final/reset/replacement registers for meter mode, or sum calibrated mean_W*delta_seconds/3600000 for logger mode; mutually exclusive per source interval. Verify parent/submeter inclusion before any subtraction. Measure reserved physical-device seconds for active/idle checkout/ICT/security sources and served-floor union m2*h for fixed lighting; partition separate measured source classes first. Retain gaps and closed/failed/idle periods. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. | kWh; W; s; m2*h; dimensionless ratios; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings | Each register interval and actual power logger cadence with all gaps | Complete pool including open, closed, idle and maintenance intervals | All directly/shared served store circuits, no-serving-plant evidence | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_assets | assets | building; rack; counter; luminaire; trolley; screwdriver; assembly_mat; display_table; pos_computer; pinpad; router; camera; nvr; price_display; platform_scale; tape_measure; electricity_meter; power_logger | Whole-object BOM, lifecycle and all-history exposure ledger | asset_ID; asset_row_ID; model; configuration; BOM; source_ID; stage_ID; source_B; native_D_count; native_unit; vector_exchange_units; manufacture_ID; installation_ID; maintenance_event_ID; replacement_event_ID; freight_source_ID; terminal_carrier_ID; terminal_received_kg; local_operation_exclusion_ID; interval_ID; start_time; end_time; reserved_seconds_h; all_reserved_seconds; served_union_area_m2_h; all_served_union_area_m2h; reserved_deck_area_m2h; all_reserved_deck_area_m2h; covered_mat_area_m2h; all_covered_mat_area_m2h; FOV_map_ID; device_h_total; device_driver_h; all_device_driver; e_a_h; L_a; lifetime_unit; expected_life_evidence; all_history_exposures; old_fraction; old_vector; new_vector; original_pool_ID; historical_version; retirement_status; unexplained_residual; calibration_ID; geometry_record_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_calibration_ID; geometry_version | Individually identify actual whole object/model, complete manufacturer and actual maintenance BOM, supplier original B/D and stage exclusions; physically measure floor/deck/mat geometry and interval clocks, not catalogue levels or assumed life. Record exact row-specific exposure from each card for every beneficiary, failed and unused reservation. One camera/router/NVR/logger physical interval is partitioned once, then linked to its all-history object ledger. Independently weigh terminal carrier at receiver; distinguish intact device from building demolition. Keep all historical replacement deltas under asset_activity. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. Fix geometry as follows: served building floor is the union of actual net horizontal floor polygons measured to finished inner wall faces on each identified level; subtract internal wall and column footprints, holes, stairwell openings and stair-flight footprints, but include actual floor below racks/counters and shared horizontal circulation. Common circulation polygons are partitioned once by the same-interval frozen actual reserved served-footprint shares of all beneficiaries; An unknown mapping or a missing, incomplete, unverified, nonfinite or nonpositive shared denominator makes allocation incomplete. Every shared denominator evaluated must be complete, known, finite and positive and cover all actual beneficiaries. Rack geometry is each identified deck net horizontal bearing surface within its actual edge, subtracting posts and holes; never multiply a nominal deck by levels. Mat geometry is the actual protected horizontal work-surface contact polygon under that mat, subtracting holes, unsupported overhang and duplicate overlap on the same surface. Record vertices, exclusion polygons, actual reservation/beneficiary maps, survey date, instrument/calibration, dimensional error and geometry version. Use these same definitions/units for e, expected L and every historical/final revision; changing geometry replaces affected history. Actual occupied site land m2 is surveyed separately from multilevel served-floor m2. | Item(s) native D; each vector exchange unit; s or h; row-specific m2*h; kg terminal carrier; same-unit e/L; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings ; polygon vertices and dimensional errors m; net geometry m2 | Every actual asset, interval, maintenance, lifetime/vector revision and retirement | Entire actual object history across every beneficiary and period | All named store assets and actual linked suppliers/receivers | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_digital | digital | network_access; payment_authorization; administration; security_capture; security_storage | Native digital activity and original owner records | provider_ID; source_ID; stage_ID; job_ID; native_unit; native_D; source_B; vector_exchange_units; assigned_scope; actual_assigned_quantity; beneficiary_ID; original_pool_ID; original_version; direct_quantity; shared_quantity; connection_ID; connection_start; connection_end; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; attempt_ID; line_processing_seconds_h; all_line_processing_seconds; admin_reserved_seconds_h; all_admin_reserved_seconds; frame_ID; frame_count; frame_time; FOV_map_ID; footprint_time_h; all_footprint_time; storage_interval_ID; stored_bytes; storage_delta_h; stored_capture_ID; q_job_h; D_job; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; local_overlap_ID; clock_calibration_ID; coverage_gap_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | Read original connection start/end counters and endpoint reservations, unique authorization attempts with measured complete basket-line processing times, and actual administrative interval clocks. Count actual distinct frame_ID and provider matching frame D, freeze complete disjoint time-stamped FOV beneficiary footprints including unused/failed reserved zones; capture-production quantities must be measured in original provider units. Integrate actual retained bytes*time with original capture maps and separate storage source stages, never reallocate capture by later sales. Original B/D, actual assigned scope quantities and disjoint job partitions must be inspectable; clock/counter calibration and gap records are mandatory. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. For each original job, identify each actual source_stage_portion_ID and physical source_stage_extent, source property/unit and assignment proof. JOB_UNASSIGNED and EXACT_FINAL_OWNER are mutually exclusive exhaustive assignments of that same original extent; record exact_owner_ID, exact_original_pool_ID/version, actual assignment_scope, already_applied_layers and evidence, including nonoverlap and ownership-coverage proof. Independently retain original complete B_job_all from original_job_total_evidence; reconcile it exchange/property/unit by exchange/property/unit to B_unassigned_job+sum_ALL_OWNERS B_exact_h. Unknown owner/scope/extent cannot be downgraded to JOB, omitted, renormalized or filled with the whole source amount; all relevant unverified sources remain incomplete. Only JOB_UNASSIGNED receives q_job_h/D_job. For an EXACT_FINAL_OWNER NATIVE_QUANTITY portion form raw once as exact_assigned_quantity*exact_source_B/exact_native_D, with independently positive nativeD and proof of the actual already-assigned quantity. If original proof instead establishes RAW_FINAL_VECTOR with native_expansion_applied, retain actual exact_raw_final_B directly; never expand nativeD again. Remaining physical layers are applied only before final-owner scope and proved applied layers are skipped. B_exact_h adds the resulting raw quantities once, with no second target share, lifetime fraction or nativeD expansion. Carry these exact source/event/portion/owner/pool/version identities into final_aggregation; a quantity merely labelled exact is insufficient. | h connection/admin; count attempts/frames; s reservations; m2*h FOV; bytes; h storage; GB*h; each vector exchange unit and native D unit; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings | Every actual interval, attempt, frame/capture batch and storage interval | Full source periods including failed/idle/closed activity and retention tails | Local endpoints and actual remote provider stages, complete all-beneficiary maps | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_cleaning | cleaning | cleaning_job | Booked dry-cleaning original job and executed stages | job_ID; source_ID; stage_ID; native_unit; D_job; q_job_h; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; booked_surface_ID; booked_reserved_m2_h; all_booked_reserved_m2; worked_m2; completed_m2; booking_time; execution_start; execution_end; failed_stage_ID; unused_reservation_ID; equipment_BOM; consumable_BOM; transport_source_ID; waste_carrier_ID; treatment_source_ID; local_overlap_ID; original_pool_ID; version; geometry_calibration_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | At actual booking freeze positive reserved m2 for each disjoint surface/beneficiary and the complete same-job total; measure real geometry, not successful worked area as denominator. Retain every executed travel/setup/cleaning/aborted source vector, equipment/consumable/BOM and actual waste stages. Keep original transport/treatment/asset calculations and exact final-owner partitions. Inspect dry-route presence/absence for every job; unknown wet chemistry or undecomposed mixed scope is incomplete. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. For each original job, identify each actual source_stage_portion_ID and physical source_stage_extent, source property/unit and assignment proof. JOB_UNASSIGNED and EXACT_FINAL_OWNER are mutually exclusive exhaustive assignments of that same original extent; record exact_owner_ID, exact_original_pool_ID/version, actual assignment_scope, already_applied_layers and evidence, including nonoverlap and ownership-coverage proof. Independently retain original complete B_job_all from original_job_total_evidence; reconcile it exchange/property/unit by exchange/property/unit to B_unassigned_job+sum_ALL_OWNERS B_exact_h. Unknown owner/scope/extent cannot be downgraded to JOB, omitted, renormalized or filled with the whole source amount; all relevant unverified sources remain incomplete. Only JOB_UNASSIGNED receives q_job_h/D_job. For an EXACT_FINAL_OWNER NATIVE_QUANTITY portion form raw once as exact_assigned_quantity*exact_source_B/exact_native_D, with independently positive nativeD and proof of the actual already-assigned quantity. If original proof instead establishes RAW_FINAL_VECTOR with native_expansion_applied, retain actual exact_raw_final_B directly; never expand nativeD again. Remaining physical layers are applied only before final-owner scope and proved applied layers are skipped. B_exact_h adds the resulting raw quantities once, with no second target share, lifetime fraction or nativeD expansion. Carry these exact source/event/portion/owner/pool/version identities into final_aggregation; a quantity merely labelled exact is insufficient. | m2 booked/worked/completed; s clocks; each source native D and vector exchange unit; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings | Every booking, actual stage, failure and status revision | All booked jobs, including zero-completion and cancellation resources | Actual store surfaces and whole cleaning-job source boundary | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_inspection | inspection | inspection_job | Actual routine inspection attempt and source stages | attempt_ID; job_ID; original_ID; purpose; source_ID; stage_ID; native_unit; D_job; q_job_h; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; attempt_count; result_status; observed_dimensions_cm; observed_complete_kit; observed_damage; opened_state; acceptance_ID; actual_execution_seconds; reserved_processing_seconds_h; all_reserved_processing_seconds; scale_ID; tape_ID; tool_ID; local_overlap_ID; transport_source_ID; treatment_source_ID; original_pool_ID; version; calibration_ID; sample_fate_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; attempt_open_time; attempt_request_ID; attempt_reservation_ID; first_actual_resource_ID; preparation_stage_ID; cancellation_stage_ID; initiated_attempt_status; all_initiated_attempt_count; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | Observe exact lot/manual/BOM match and complete original kit; measure dimensions with calibrated tape and any required actual carrier weight with the named routine scale, preserving independent gross/tare records in cp_waste/cp_freight. Register every executed attempt including no result and repeats. Freeze purpose before work; no sacrificial routine test is assumed. Any actual destructive sample becomes recorded original F with actual sample/held-waste fate and resources, requiring state-specific card extension before completeness. q_job_h and native D are actual attempt counts, not number of successful reports. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. Define attempt_ID when one actual original inspection request first reserves or consumes preparation/processing resources for its identified original kit and purpose; all later preparation, reserved time, abort/cancellation and no-result stages belong to that same initiated attempt. Count each such actual initiated attempt once in Item(s), including cancellation before physical inspection, not each successful report or stage. q_job_h is the target actual initiated-attempt count; D_job is the positive complete original-job count of those same initiated attempts. Zero executed/valid/successful inspections never deletes actual prepared/reserved/cancelled source resources or turns their nativeD into0. Preserve original request/reservation/first-resource/time/status evidence; actual separate native source extents retain their actual D and quantity under bounded_job, without a new provider assumption or success multiplier. For each original job, identify each actual source_stage_portion_ID and physical source_stage_extent, source property/unit and assignment proof. JOB_UNASSIGNED and EXACT_FINAL_OWNER are mutually exclusive exhaustive assignments of that same original extent; record exact_owner_ID, exact_original_pool_ID/version, actual assignment_scope, already_applied_layers and evidence, including nonoverlap and ownership-coverage proof. Independently retain original complete B_job_all from original_job_total_evidence; reconcile it exchange/property/unit by exchange/property/unit to B_unassigned_job+sum_ALL_OWNERS B_exact_h. Unknown owner/scope/extent cannot be downgraded to JOB, omitted, renormalized or filled with the whole source amount; all relevant unverified sources remain incomplete. Only JOB_UNASSIGNED receives q_job_h/D_job. For an EXACT_FINAL_OWNER NATIVE_QUANTITY portion form raw once as exact_assigned_quantity*exact_source_B/exact_native_D, with independently positive nativeD and proof of the actual already-assigned quantity. If original proof instead establishes RAW_FINAL_VECTOR with native_expansion_applied, retain actual exact_raw_final_B directly; never expand nativeD again. Remaining physical layers are applied only before final-owner scope and proved applied layers are skipped. B_exact_h adds the resulting raw quantities once, with no second target share, lifetime fraction or nativeD expansion. Carry these exact source/event/portion/owner/pool/version identities into final_aggregation; a quantity merely labelled exact is insufficient. | count attempts/kit; cm dimensions; s processing; each source native D and vector exchange unit; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings | Every actual attempt and no-movement result revision | All receipt/display/return inspection, including failures and zero results | Actual store routine work and bounded inspection-job stages | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_freight | freight | loaded_freight; empty_freight; idle_freight | Typed route, source and assignment records | trip_ID; segment_ID; mode; source_ID; stage_ID; source_activity; native_D; native_unit; source_B; vector_exchange_units; assigned_scope; actual_assigned_quantity; consignment_ID; event_ID; original_ID; original_purpose_owner; F_i; T_i; source_I; I_D; original_pool_ID; version; loaded_payload_kg; segment_distance_km; payload_gross_kg; payload_tare_kg; weighing_calibration_ID; binding_capacity_unit; binding_capacity_evidence; frozen_reserved_capacity; reserved_owner_ID; empty_distance_km; powered_idle_seconds; direct_target_activity; shared_source_activity; source_driver_target; source_driver_all; consignment_driver_target; consignment_driver_all; event_driver_target; event_driver_all; owner_driver_target; owner_driver_all; included_route_stage_ID; asset_or_job_parent_ID; gate_start; gate_end; route_clock_calibration_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; capacity_record_ID; vehicle_capacity_limit_kg; vehicle_actual_tare_kg; capacity_weighing_ID; cargo_segment_ID; cargo_length_m; cargo_width_m; cargo_height_m; obstruction_void_m3; package_envelope_ID; package_length_m; package_width_m; package_height_m; reservation_record_ID; reservation_owner_ID; reservation_quantity; reservation_unit; reservation_time; reservation_overlap_check; dimension_instrument_ID; dimension_calibration_ID; dimension_error_m | At actual trip gates independently weigh payload gross/tare, record travelled segment distances and powered stationary idle clocks; do not substitute nominal package15kg. Before departure freeze actual binding kg or m3 reserved cargo capacities and all original purpose-owner reservations, including unused/failed. Verify actual mode, route and provider native source activity/D and already assigned scope; measure separate complete matching driver ledgers at source, consignment, event and owner layers. Asset/job carriage is tagged to its actual parent before lifetime/job ownership, not counted here again. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. loaded_payload_kg=payload_gross_kg-payload_tare_kg using independent actual gross/tare tickets in kg. Before departure the kg-capacity branch records the actual technical cargo limit and independently weighed current vehicle/equipment tare at the matched vehicle configuration, plus the complete disjoint signed kg reservations including unused/failed reservations. The m3-capacity branch measures nonoverlapping actual cargo-bay segments from calibrated length/width/height readings, subtracting measured obstructions and inaccessible voids; actual closed package external envelopes are measured per packing_ID and retain enclosed air because it occupies cargo capacity. Keep the measured cargo-envelope segments, package dimensions, instrument/calibration/error/date and original reservations/owner/time/unit evidence; do not use website77x7x121cm or15kg. Select kg or m3 only from the actual binding-capacity proof and preserve that unit at every empty/idle assignment layer. Loaded native t*km and every loaded layer always use actual kg*distance, never m3 in place of measured payload kg. | kg payload; km; s; capacity kg or m3; loaded kg*km; empty capacity*km; idle capacity*s; native t*km or vehicle*km or vehicle*h; each vector exchange unit; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings ; cargo-segment/package lengths m, obstruction void m3, binding mass kg | Every actual loaded/empty/idle segment, reservation and scope revision | All original inbound/reverse/support movements and failed/unused reservations | All actual source/consignment/event/final-owner layers and parent source stages | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_waste | waste | discarded_table; discarded_package | Independent discard custody and whole-carrier gate weights | carrier_ID; carrier_row_ID; original_ID; source_origin_ID; state; BOM; event_ID; event_class; event_time; recipient_ID; acceptance_ID; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; opening_held_kg; generated_kg; returned_kg; sample_exit_kg; confirmed_missing_kg; observed_closing_held_kg; retained_portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; start_time; end_time; event_free_proof; state_change_kg; scale_ID; clock_calibration_ID; source_ID; stage_ID; assigned_scope; actual_assigned_kg; direct_target_kg; shared_carrier_kg; current_same_state_target_kg; all_current_same_state_kg; original_pool_ID; version; treatment_attempt_ID; unfinished_state_ID; tare_object_ID; tare_object_scope; tare_object_source_ID; pair_ID; portion_start_ID; portion_end_ID; pair_nonoverlap_proof; no_addition_proof; no_removal_proof; no_sample_proof; no_unresolved_transfer_proof; start_scale_calibration_ID; end_scale_calibration_ID; pair_scope_coverage | At actual dispatch and independent receiver intake weigh whole carrier with calibrated scale, separate gross/tare and state/BOM. Calculate net once from independent gross and external tare; an already net record is not tared again and original carrier components are not extra subtractions. Record all real returns and dispatches for physical stock QA, distinct from unique treatment completion. For any held-state change weigh independently the same retained identified portion at event-free start/end, gross/tare/time and proof; never derive change from closure. Direct whole-carrier quantity has priority; shared source portions need same-state direct subdivision or measured current same-state kg partition once under waste_activity. Tare means only an actual external weighing device/carrier, identified and measured independently. Never tare away original table hardware, any actual factory-supplied assembly tool, or an original box/liner that is itself the discarded_package carrier. An integrated weighing platform belongs to platform_scale complete BOM; a real additional external container requires a named complete actual source extension with fixed BOM/nativeD/lifetime/ownership before completeness, never an assumed contained object or automatically required new card. For state_change use a nonoverlapping pair_ID for exactly the same retained portion at independent original start/end times and calibrated scales. Each pair must prove no addition, removal, sampling or unresolved transfer; keep distinct original gross/tare/net endpoints and both calibration/time records. state_change_kg is the sum of qualified pair net-end minus net-start differences only over their evidenced covered portions. No sample extrapolation to all held stock, double-paired portions, closure-derived adjustment or unmeasured remainder is permitted; unknown remainder stays incomplete. | kg gross/tare/net at each independent gate; actual movement/event count Item(s); IDs unitless strings; timestamps; dimensionless same-state shares | Every actual dispatch, receipt, return, sample, stocktake and event-free change interval | Complete held-carrier histories, including rejected/returned/unfinished portions | Store holding, actual carriers, independent receivers and actual descendants | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_treatment | treatment | complete_table_treatment; partial_table_handling; complete_package_treatment; partial_package_handling | Unique original treatment portions and actual performed stage resources | provider_ID; source_ID; stage_ID; native_D; native_unit; source_B; vector_exchange_units; assigned_scope; actual_assigned_quantity; carrier_ID; carrier_row_ID; original_portion_ID; pre_intake_kg; receipt_ID; attempt_ID; completion_ID; completion_status; unique_completed_U_kg; all_completed_U_kg; target_completed_U_kg; consignment_completed_U_kg; all_consignment_completed_U_kg; event_completed_U_kg; all_event_completed_U_kg; owner_completed_U_kg; all_owner_completed_U_kg; partial_source_h; mean_stage_net_kg; stage_delta_seconds; mass_logger_ID; mass_interval_ID; same_stage_portion_ID; stage_gross_tare_samples; mass_log_cadence; mass_log_gaps; mass_logger_calibration_ID; source_partial_driver_target; source_partial_driver_all; consignment_partial_driver_target; consignment_partial_driver_all; event_partial_driver_target; event_partial_driver_all; owner_partial_driver_target; owner_partial_driver_all; direct_target_activity; shared_source_activity; original_pool_ID; version; excluded_complete_stage_ID; receiver_acceptance_ID; terminal_fate_ID; clock_calibration_ID; weighing_calibration_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence | Read independent original pre-treatment intake weights and actual stage/completion/return records. Deduplicate same original portion across repeated attempts and classify actual fully completed U separately from receipts/rejections/partial work. Measure actually executed partial/holding stage hours and the same-stage independently time-weighted mean_stage_net_kg*stage_delta_seconds at every shared layer; all actual positive denominators have complete participating portions. For each identified same-stage portion/subinterval obtain the independent time-weighted mean net kg from calibrated continuously integrating stage weighing: retain timestamped gross/tare samples, interval/time-integration settings, actual cadence, clocks, gaps and mass-logger calibration. Sum mean_stage_net_kg*stage_delta_seconds over complete disjoint subintervals after real portion/state changes; receiving kg or closure residual cannot substitute. Unresolved integration/cadence/gaps are incomplete. Routine receiver mass/time instruments must be explicit actual objects/BOM in the treatment source, with exact local-overlap exclusions. Preserve exact already-assigned activity and source native D; require carrier-specific signed acceptance and full terminal boundary. For any external module read the exact original source/version, RAW or NORMALIZED mode, original D_module/reference unit and exchange units; a non-module source has evidenced not-applicable module fields. Physical activity collection above is unchanged. | kg original pre-intake and unique U; h actual partial activity; kg*s partial driver; each provider native D and vector exchange unit; raw module B in each exchange unit; normalized z in exchange unit/module reference unit; D_module in module reference unit; IDs are unitless strings | Every original portion, actual stage/attempt, completion and no-move revision | Full actual treatment history including failed and unfinished work | All actual receivers/providers and complete source/consignment/event/owner layers | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |
| cp_land | land | retail_land | Actual site geometry and reserved served-floor history | site_ID; source_ID; stage_ID; interval_ID; site_occupied_m2; interval_start; interval_end; interval_seconds; direct_target_m2d; shared_site_m2d; served_floor_union_m2h_h; all_served_floor_union_m2h; beneficiary_ID; original_pool_ID; version; geometry_calibration_ID; clock_calibration_ID; source_overlap_ID; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_version | Survey actual occupied site land area and all served-floor usable union geometries; record each actual interval boundary/clock and frozen reservations for all beneficiaries, including closed, unused and failed periods. Separate direct-only versus positive shared source intervals; preserve exact same-period upstream stage exclusions and no duplicate overlapping footprint/time. Fix geometry as follows: served building floor is the union of actual net horizontal floor polygons measured to finished inner wall faces on each identified level; subtract internal wall and column footprints, holes, stairwell openings and stair-flight footprints, but include actual floor below racks/counters and shared horizontal circulation. Common circulation polygons are partitioned once by the same-interval frozen actual reserved served-footprint shares of all beneficiaries; An unknown mapping or a missing, incomplete, unverified, nonfinite or nonpositive shared denominator makes allocation incomplete. Every shared denominator evaluated must be complete, known, finite and positive and cover all actual beneficiaries. Rack geometry is each identified deck net horizontal bearing surface within its actual edge, subtracting posts and holes; never multiply a nominal deck by levels. Mat geometry is the actual protected horizontal work-surface contact polygon under that mat, subtracting holes, unsupported overhang and duplicate overlap on the same surface. Record vertices, exclusion polygons, actual reservation/beneficiary maps, survey date, instrument/calibration, dimensional error and geometry version. Use these same definitions/units for e, expected L and every historical/final revision; changing geometry replaces affected history. Actual occupied site land m2 is surveyed separately from multilevel served-floor m2. | m2 land; s interval; m2*h reserved served-floor union; m2*d occupation; dimensionless ratios ; polygon vertices and dimensional errors m; net geometry m2 | Every actual site extent or reservation interval change | Full admitted occupation periods, including idle and closed time | Actual occupied site and all physically served beneficiaries | per reference flow | Actual originals, independent reconciliation, matching calibration, complete coverage and source-stage dedup evidence; unknown stays incomplete |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service | Q=count distinct original_ID with one final-valid qualified acceptance at the declared cutoff, including original-pool replacement corrections for later returns/revocations; never subtract revoked IDs again from this already-final set. One kit requires complete actual BOM/hardware, matching lot/manual and unassembled collection state. Repeats and partial handovers create no additional Q. Keep all failed/zero-sale cohorts in the prospectively fixed same-configuration pool; Q=0 is unnormalizable and retained, never dropped. | original_ID; acceptance_valid; acceptance_revoked; original_pool_ID; original_version; BOM; manual_revision; cp_retail | Q; one retail_service=Q/Q for Q>0 |  |
| custody_count | customer_kit; supplier_return_kit | Count each gross physical movement by unique(original_ID,event_ID), with received/internal-in/internal-out/customer-handover/customer-return/supplier-return/display-transfer/condemnation event classes distinct. opening_goods_count+receipt_count+internal_in_count+customer_return_count-gross_customer_count-supplier_return_count-internal_out_count-display_transfer_count-condemned_count-confirmed_missing_count predicts closing goods count; signed residual=observed_closing_goods_count-predicted, positive unexplained surplus/negative shortage. Internal transfer IDs cancel on rollup. Condemnation is goods-to-held-waste state change, not external dispatch; later kg discard dispatch is not subtracted from goods again. H_customer=sum gross_customer_count; H_supplier=sum supplier_return_count; E_unaccepted=count actual complete original kits still externally held without valid acceptance at cutoff, independent of cumulative event counts. No-move revisions never create custody events. E_unaccepted is mandatory independently observed cutoff external-unaccepted custody-stock QA, retaining each original recipient, actual state/location and valid acceptance; it is not another period physical output and is never added to H_customer or Q. All actual movements remain in their original event_ID ledger. | opening_goods_count; receipt_count; internal_in_count; customer_return_count; gross_customer_count; supplier_return_count; internal_out_count; display_transfer_count; condemned_count; confirmed_missing_count; observed_closing_goods_count; event_class; original_ID; event_ID; acceptance_valid; custody_location; no_move_revision; cp_retail; E_unaccepted; recipient_ID; recipient_state | H_customer; H_supplier; E_unaccepted; signed goods residual |  |
| electricity_activity | store_electricity | Register E_kWh=final_kWh-initial_kWh+reset_kWh+replacement_kWh; subtract included_submeter_kWh only for proved included submeter sources excluded from this exact parent. Exclusive logger E_kWh=sum(mean_W*delta_seconds)/3600000, not another duration integral. First subdivide measured active/idle/fixed source pools and reconcile their same-unit kWh to parent. For active/idle checkout/ICT/security use actual reserved physical-device seconds; fixed lighting uses measured disjoint served-floor-union m2*h. E_target_kWh=sum actual direct_target_kWh plus each positive shared_kWh times its matching complete same-class target/all driver once; absent shared branch avoids ratio. No sum of seconds and m2*h as one driver; no subtraction from disjoint meters. | meter_mode; initial_kWh; final_kWh; reset_kWh; replacement_kWh; included_submeter_ID; included_submeter_kWh; mean_W; delta_seconds; direct_target_kWh; shared_kWh; power_driver_class; reserved_device_seconds_h; all_reserved_device_seconds; served_union_m2h_h; all_served_union_m2h; cp_power | E_target_kWh; MJ_target=3.6*E_target_kWh |  |
| digital_activity | network_access; payment_authorization; administration; security_capture; security_storage | Network source h=(connection_end-connection_start) in hours, target direct h plus positive unassigned shared h times reserved_endpoint_seconds_h/all_reserved_endpoint_seconds. Payment actual distinct attempt count is partitioned by measured line_processing_seconds_h/all_line_processing_seconds inside each basket attempt, including failed lines; no whole attempt per SKU. Admin actual source h uses direct measured subdivision then same-stage admin_reserved_seconds_h/all_admin_reserved_seconds. Capture actual original frame count uses direct frames or frame_count*footprint_time_h/all_footprint_time with frozen disjoint complete FOV map. Each frame_ID and provider D is that same frame count; unknown undecomposed production source blocks completeness. Storage N_storage_GBh=sum(stored_bytes/1000000000*storage_delta_h*original_capture_share); original_capture_share is the frozen original footprint_time_h/all_footprint_time for shared frames or1 for proved direct target frames, never a later storage-based recapture share. 1GiB=1073741824bytes, GB=1000000000bytes. Retain original capture maps/version, direct and aggregate sets disjoint; future retention never reallocates capture production. Each native source/D vector and exact assigned quantity follows shared_source/bounded_job; operational local device electricity/capital is excluded only by exact source/stage overlap. | connection_start; connection_end; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; attempt_ID; line_processing_seconds_h; all_line_processing_seconds; admin_reserved_seconds_h; all_admin_reserved_seconds; frame_ID; frame_count; FOV_map_ID; footprint_time_h; all_footprint_time; stored_bytes; storage_delta_h; stored_capture_ID; assigned_scope; actual_assigned_quantity; direct_quantity; shared_quantity; native_D; source_B; q_job_h; D_job; B_job_all; B_unassigned_job; B_exact_h; exact_assigned_quantity; exact_native_D; exact_source_B; local_overlap_ID; cp_digital; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | N_network_h; N_payment; N_admin_h; N_capture_frames; N_storage_GBh; actual raw source vectors |  |
| cleaning_activity | cleaning_job | D_job=all_booked_reserved_m2>0 frozen at actual booking; q_job_h=booked_reserved_m2_h; N_clean_reserved_m2=sum actual q_job_h. Apply bounded_job to actual executed B and exact owner stages, including setup/aborted/zero-completed work. worked_m2 and completed_m2 are independent outcome QA, never denominator or success factor. Actual contained equipment/transport/treatment first enters complete job numerator under physical methods, no second target share. A source already FINAL_OWNER keeps actual assigned quantity; do not multiply whole-job all-stage B by q/D. | D_job; q_job_h; booked_reserved_m2_h; all_booked_reserved_m2; worked_m2; completed_m2; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; transport_source_ID; treatment_source_ID; cp_cleaning; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | N_clean_reserved_m2; raw complete target cleaning vector |  |
| inspection_activity | inspection_job | N_inspection=sum target actual initiated attempt_count; D_job is original provider count of those actual attempts, with q_job_h target attempt count. Direct actual original-kit attempts keep their original purpose owner; shared genuinely same-stage processing sources use measured reserved_processing_seconds_h/all_reserved_processing_seconds only before the job partition. Apply bounded_job to actual executed original stages, keeping failed, repeated, zero-result and abort resources. Never substitute successful-report count or reallocate freight/treatment/asset stages by staff seconds. Routine actual scale/tape/tool sources must remain named or exactly proved contained, not disappear into an imagined laboratory. Define attempt_ID when one actual original inspection request first reserves or consumes preparation/processing resources for its identified original kit and purpose; all later preparation, reserved time, abort/cancellation and no-result stages belong to that same initiated attempt. Count each such actual initiated attempt once in Item(s), including cancellation before physical inspection, not each successful report or stage. q_job_h is the target actual initiated-attempt count; D_job is the positive complete original-job count of those same initiated attempts. Zero executed/valid/successful inspections never deletes actual prepared/reserved/cancelled source resources or turns their nativeD into0. Preserve original request/reservation/first-resource/time/status evidence; actual separate native source extents retain their actual D and quantity under bounded_job, without a new provider assumption or success multiplier. | attempt_count; attempt_ID; original_ID; purpose; result_status; D_job; q_job_h; B_job_all; B_unassigned_job; B_exact_h; exact_assigned_quantity; exact_native_D; exact_source_B; reserved_processing_seconds_h; all_reserved_processing_seconds; local_overlap_ID; scale_ID; tape_ID; tool_ID; cp_inspection; attempt_open_time; attempt_request_ID; attempt_reservation_ID; first_actual_resource_ID; preparation_stage_ID; cancellation_stage_ID; initiated_attempt_status; all_initiated_attempt_count; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | N_inspection; raw complete target inspection vector |  |
| freight_activity | loaded_freight; empty_freight; idle_freight | For every actual source segment define disjoint loaded source activity (loaded_payload_kg/1000)*segment_distance_km in t*km, empty source activity empty_distance_km in vehicle*km and powered idle activity powered_idle_seconds/3600 in vehicle*h; provider native D and actual B match that mode/extent. At EVERY unassigned source→consignment→event→original-purpose-owner layer use loaded matching actual loaded_payload_kg*segment_distance_km, empty predeparture frozen binding frozen_reserved_capacity*empty_distance_km, or idle frozen_reserved_capacity*powered_idle_seconds as that layer target/all driver. All failed/unused reservations included; kg or m3 binding capacity is physically evidenced and never mixed numerically. q_target starts actual source activity or actual_assigned_quantity for its documented assigned_scope, multiplying only remaining layer fractions. Direct final-owner quantity needs no ratio; positive remaining shared layers require complete finite positive denominators. Later S/F/T/O selects original W/I responsibility and never rewrites original service/reverse owner maps. Sum q_target per compatible actual provider mode into N_loaded_tkm/N_empty_vkm/N_idle_vh; no empty zero t*km, no current-carrier-kg0/0 lower layer and no second target fraction. Stage overlap proves whether observed empty/idle is already covered; unexplained provider coverage is incomplete. Asset/job freight first belongs to its source numerator and follows lifetime/job ownership once, excluded from these current rows. loaded_payload_kg=payload_gross_kg-payload_tare_kg using independent actual gross/tare tickets in kg. Before departure the kg-capacity branch records the actual technical cargo limit and independently weighed current vehicle/equipment tare at the matched vehicle configuration, plus the complete disjoint signed kg reservations including unused/failed reservations. The m3-capacity branch measures nonoverlapping actual cargo-bay segments from calibrated length/width/height readings, subtracting measured obstructions and inaccessible voids; actual closed package external envelopes are measured per packing_ID and retain enclosed air because it occupies cargo capacity. Keep the measured cargo-envelope segments, package dimensions, instrument/calibration/error/date and original reservations/owner/time/unit evidence; do not use website77x7x121cm or15kg. Select kg or m3 only from the actual binding-capacity proof and preserve that unit at every empty/idle assignment layer. Loaded native t*km and every loaded layer always use actual kg*distance, never m3 in place of measured payload kg. | mode; source_activity; native_D; source_B; assigned_scope; actual_assigned_quantity; loaded_payload_kg; segment_distance_km; frozen_reserved_capacity; empty_distance_km; powered_idle_seconds; direct_target_activity; shared_source_activity; source_driver_target; source_driver_all; consignment_driver_target; consignment_driver_all; event_driver_target; event_driver_all; owner_driver_target; owner_driver_all; original_purpose_owner; included_route_stage_ID; asset_or_job_parent_ID; cp_freight; payload_gross_kg; payload_tare_kg; capacity_record_ID; vehicle_capacity_limit_kg; vehicle_actual_tare_kg; capacity_weighing_ID; cargo_segment_ID; cargo_length_m; cargo_width_m; cargo_height_m; obstruction_void_m3; package_envelope_ID; package_length_m; package_width_m; package_height_m; reservation_record_ID; reservation_owner_ID; reservation_quantity; reservation_unit; reservation_time; reservation_overlap_check; dimension_instrument_ID; dimension_calibration_ID; dimension_error_m | N_loaded_tkm; N_empty_vkm; N_idle_vh; exact actual stage source vectors |  |
| waste_activity | discarded_table; discarded_package | For each actual carrier/event D_net=dispatch_gross_kg-dispatch_tare_kg; R_net=receiver_gross_kg-receiver_tare_kg independently. Direct target assigned kg is kept as measured; an actual positive shared same-state carrier source uses direct_target_kg+shared_carrier_kg*current_same_state_target_kg/all_current_same_state_kg once; exact already assigned quantity skips that layer. D_row sums attributed actual dispatch net kg, never generation minus stock correction; sum_dispatch_D_net=sum all original physical D_net events for that stock ledger, independently of target attribution. D_discarded_table and D_discarded_package exclude asset/job terminal carriers already inside their parent V/B; original whole physical weights remain parent QA and receive the parent fraction once. Whole physical held-carrier QA predicts closing=opening_held_kg+generated_kg+returned_kg+state_change_kg-sum_dispatch_D_net-sample_exit_kg-confirmed_missing_kg; signed residual=observed_closing_held_kg-predicted, positive surplus/negative shortage. state_change_kg=sum_qualified_nonoverlapping_pairs((end_gross_kg-end_tare_kg)-(start_gross_kg-start_tare_kg)) from same identified event-free retained portions, not closure; no wet-to-dry or emission inference. Packaging/table carriers and samples are disjoint by original portion. Known missing is not fictional dispatch or treatment; physical returned and repeated dispatch kg stay distinct from unique U. Tare means only an actual external weighing device/carrier, identified and measured independently. Never tare away original table hardware, any actual factory-supplied assembly tool, or an original box/liner that is itself the discarded_package carrier. An integrated weighing platform belongs to platform_scale complete BOM; a real additional external container requires a named complete actual source extension with fixed BOM/nativeD/lifetime/ownership before completeness, never an assumed contained object or automatically required new card. For state_change use a nonoverlapping pair_ID for exactly the same retained portion at independent original start/end times and calibrated scales. Each pair must prove no addition, removal, sampling or unresolved transfer; keep distinct original gross/tare/net endpoints and both calibration/time records. state_change_kg is the sum of qualified pair net-end minus net-start differences only over their evidenced covered portions. No sample extrapolation to all held stock, double-paired portions, closure-derived adjustment or unmeasured remainder is permitted; unknown remainder stays incomplete. | dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; assigned_scope; actual_assigned_kg; direct_target_kg; shared_carrier_kg; current_same_state_target_kg; all_current_same_state_kg; opening_held_kg; generated_kg; returned_kg; state_change_kg; sample_exit_kg; confirmed_missing_kg; observed_closing_held_kg; retained_portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; event_free_proof; cp_waste; tare_object_ID; tare_object_scope; tare_object_source_ID; pair_ID; portion_start_ID; portion_end_ID; pair_nonoverlap_proof; no_addition_proof; no_removal_proof; no_sample_proof; no_unresolved_transfer_proof; start_scale_calibration_ID; end_scale_calibration_ID; pair_scope_coverage; start_time; end_time | D_discarded_table; D_discarded_package; independent R_net; signed held-carrier residual |  |
| complete_carrier_treatment | discarded_table; discarded_package; complete_table_treatment; complete_package_treatment; partial_table_handling; partial_package_handling | U is unique ACTUALLY fully treated ORIGINAL PRE-TREATMENT intake kg, never dispatched D, all received R or assumed successful weight. Retain original_portion_ID across retries, separate incomplete/returned/changed state and require actual matching terminal proof. Full-treatment source native D is the complete source U kg; at EVERY shared source/consignment/event/owner layer target/all driver is matching unique completed original pre-intake U, with rejected/unfinished R excluded from the completed-U denominator. q_target starts direct actual assigned full-treatment kg or unassigned source U and applies remaining layers once; N_treated_<table/package>_U_kg=sum target unique U grouped by original carrier_row_ID, never mixing the table and packaging provider vectors. Partial/handling source h is independent actual performed stage hours; at EVERY remaining shared layer use the same participating original portion independently measured same-stage mean_stage_net_kg*stage_delta_seconds, not mass alone after one correct source ratio. Direct measured subdivision or exact final-owner assigned source h retains actual assigned quantity. N_partial_<table/package>_h=sum target partial h grouped by original carrier_row_ID; no second target share and no full-success vector for rejected/partial work. Native D>0 for each real source; unknown completion/portion coverage or signed acceptance remains incomplete. Whole terminal carrier treatment vectors carry their contained materials once; no separate contained-species emission or product credit. | carrier_row_ID; pre_intake_kg; original_portion_ID; completion_status; unique_completed_U_kg; all_completed_U_kg; target_completed_U_kg; consignment_completed_U_kg; all_consignment_completed_U_kg; event_completed_U_kg; all_event_completed_U_kg; owner_completed_U_kg; all_owner_completed_U_kg; partial_source_h; mean_stage_net_kg; stage_delta_seconds; mass_logger_ID; mass_interval_ID; same_stage_portion_ID; stage_gross_tare_samples; mass_log_cadence; mass_log_gaps; mass_logger_calibration_ID; source_partial_driver_target; source_partial_driver_all; consignment_partial_driver_target; consignment_partial_driver_all; event_partial_driver_target; event_partial_driver_all; owner_partial_driver_target; owner_partial_driver_all; assigned_scope; actual_assigned_quantity; direct_target_activity; shared_source_activity; native_D; source_B; receiver_acceptance_ID; cp_treatment | N_treated_table_U_kg; N_treated_package_U_kg; N_partial_table_h; N_partial_package_h; disjoint carrier-specific raw target vectors |  |
| final_aggregation | all inventory rows | Keep each compatible exchange/property/unit numerator raw: RETAIL_j=(core_raw_j+sum disjoint restored_external_raw_j+sum exact_owner_stage_raw_j)/Q once. core includes F manufacture, F inbound, actual operation/assets/services/discards/treatment and all other admitted cards; no W_S or duplicate F. For a module_mode=NORMALIZED module, normalized_module_z has each exchange unit/module_reference_unit and D_module has that original module reference unit; restore normalized_module_z*D_module before its fixed remaining source/owner attribution; module_mode=RAW uses raw_module_B directly in each exchange unit. Preserve original D_module>0 and module_source_ID/version; no module activity is inferred from IDs. A card already displaying numerator/Q is never divided again. Expand each card only with its exact actual source B/native_D and required method; physical custody satellites are QA only, and whole-carrier Waste treatment plus its matching complete_table_treatment or complete_package_treatment is ONE linked treatment responsibility, not two treatment datasets. Preserve all exact IDs/versions and replace historical deltas, not additive old/new versions. Do not add kg to MJ or aggregate unlike model vectors as Item(s). Final Q and every positive native D/lifetime denominator must be known finite positive; unknown quantities/identity/background block completed dataset use, never default zero. All exact stages carry the actual portion/original-owner/pool-version proof required by bounded_job; an exact source already formed as a final raw vector receives no repeated q/D, lifetime fraction or nativeD expansion. | Q; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; source_B; native_D; original_pool_ID; version; actual_assigned_quantity; B_unassigned_job; B_exact_h; source_ID; stage_ID; cp_retail; cp_power; cp_land; cp_assets; cp_digital; cp_cleaning; cp_inspection; cp_freight; cp_waste; cp_treatment; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | One compatible raw numerator per exchange and one final normalized RETAIL vector |  |
| land_activity | retail_land | For each actual interval source occupation=site_occupied_m2*interval_seconds/86400 in m2*d. N_land_m2d=sum direct_target_m2d plus each positive shared_site_m2d*served_floor_union_m2h_h/all_served_floor_union_m2h. The full denominator is measured complete all-beneficiary reserved usable served-floor union area*time including closed/unused/failed reservations; multistorey floors are measured separately with nonoverlapping actual floor polygons, not an invented storey multiplier. Direct-only proved source uses actual direct quantity without undefined shared ratio. Exclude exact overlapping actual source/interval once from either building/upstream or this operational occupation, never generic land omission. Served floor uses the fixed net horizontal floor/exclusion/shared-circulation definitions and versioned survey in asset_quantity; site_occupied_m2 is independently surveyed actual site land and cannot be inferred by summing multilevel floor areas. | site_occupied_m2; interval_seconds; direct_target_m2d; shared_site_m2d; served_floor_union_m2h_h; all_served_floor_union_m2h; source_overlap_ID; cp_land; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_calibration_ID; geometry_version | N_land_m2d |  |
| asset_quantity | building; rack; counter; luminaire; trolley; screwdriver; assembly_mat; display_table; pos_computer; pinpad; router; camera; nvr; price_display; platform_scale; tape_measure; electricity_meter; power_logger | For each actual asset D_a=native_D_count>0 and B_a=source_B, V_a=B_a/D_a; apply asset_activity. e_a_h is derived from measured row-specific primitives: building served_union_area_m2_h; rack reserved_deck_area_m2h; mat covered_mat_area_m2h; counter/trolley/screwdriver/POS/PIN/scale/tape reserved_seconds_h in seconds. Physical-device-hour rows use e_a_h=device_h_total*device_driver_h/all_device_driver only for actual positive shared intervals, otherwise directly assigned actual device hours. The exact per-card causal device_driver_h is reserved display h for demo/price display, reserved endpoint seconds for router, frozen FOV footprint-time for camera, reserved channel seconds for NVR/logger and reserved served-circuit device seconds for electricity meter; luminaire uses served-floor footprint-time. Each original interval partitions one physical device once. L_a has the same actual exposure unit, and A_<asset_row_ID>=sum_a(e_a_h/L_a). Preserve all historical exposures/versions and final actual replacements under asset_activity, no second asset fraction on contained freight or received terminal carrier. Fix geometry as follows: served building floor is the union of actual net horizontal floor polygons measured to finished inner wall faces on each identified level; subtract internal wall and column footprints, holes, stairwell openings and stair-flight footprints, but include actual floor below racks/counters and shared horizontal circulation. Common circulation polygons are partitioned once by the same-interval frozen actual reserved served-footprint shares of all beneficiaries; An unknown mapping or a missing, incomplete, unverified, nonfinite or nonpositive shared denominator makes allocation incomplete. Every shared denominator evaluated must be complete, known, finite and positive and cover all actual beneficiaries. Rack geometry is each identified deck net horizontal bearing surface within its actual edge, subtracting posts and holes; never multiply a nominal deck by levels. Mat geometry is the actual protected horizontal work-surface contact polygon under that mat, subtracting holes, unsupported overhang and duplicate overlap on the same surface. Record vertices, exclusion polygons, actual reservation/beneficiary maps, survey date, instrument/calibration, dimensional error and geometry version. Use these same definitions/units for e, expected L and every historical/final revision; changing geometry replaces affected history. Actual occupied site land m2 is surveyed separately from multilevel served-floor m2. | asset_ID; asset_row_ID; source_B; native_D_count; native_unit; vector_exchange_units; reserved_seconds_h; served_union_area_m2_h; reserved_deck_area_m2h; covered_mat_area_m2h; FOV_map_ID; device_h_total; device_driver_h; all_device_driver; e_a_h; L_a; lifetime_unit; expected_life_evidence; all_history_exposures; old_fraction; old_vector; new_vector; original_pool_ID; historical_version; terminal_received_kg; local_operation_exclusion_ID; cp_assets; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_calibration_ID; geometry_version | A_<asset_row_ID>; per-object V and all historical replacement deltas |  |
| failed_kit_quantity | failed_kit | Use original_ownership: N_F=sum_i F_i with S_i+F_i+T_i+O_i=1 per original_ID; W_i=source_W/W_D at the actual original dispatch kit boundary. W_F=sum_i F_i*W_i, carrying original complete kit/hardware/packing once. The failed_kit count N_F/Q links these per-original vectors directly, not a second W_F/N_F allocation. If exhaustive original evidence proves N_F=0, omit W_F/N_F and absent F inbound rather than evaluate0/0; unknown F is incomplete. Actual I_i=source_I is restored from original per-mode transport sources by freight_activity and current F_i selects F inbound once; T display origins remain in display_ownership/asset_quantity, successful S outside RETAIL. Retain a separate logical failed_kit exchange instance for every actual original_ID: activity_i=F_i/Q Item(s) with its own W_i per one original kit (supplier source_W/W_D already expanded once). Their displayed aggregate activity is sum_i(activity_i)=N_F/Q and their raw manufacture numerator is sum_i(F_i*W_i)=W_F. Never multiply N_F/Q by sum_i(W_i), another original vector or W_F itself; no additional W_F/N_F expansion is performed on these per-original instances. | original_ID; S_i; F_i; T_i; O_i; source_W; W_D; source_I; I_D; original_pool_ID; original_version; cp_retail; cp_freight | N_F; W_F and separately selected actual F inbound |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_complete | all inventory rows | Bind each actual row to a verified matching flow, type/state/property/unit and actual source B/D before completed dataset use; unresolved candidate UUIDs are not zero flows. Count support is historical measurement identity only, not proof of retail-service/table identity. Verify full original materials/hardware/packing BOM and actual supplier vectors, not nominal package weight. | Actual original records and retained state/name/property/unit evidence; actual BOM and lot receipts |
| full_period | all inventory rows | Cover complete original pool, all failures/zero-output cohorts, late corrections and actual source periods; gaps remain incomplete. Retain calibration/clock/reset records, independent physical stocktake and actual source-stage overlap reconciliation. No unobserved absence, service-success or provider-coverage assumption is permitted. | Complete event/source registers, source-stage crosswalk, calibration and independent stocktakes |
| mass_gates | waste; freight; assets | Actual independently weighed dispatch/payload/receiver and original pre-treatment intake gates have their own state, gross/tare/net, units and evidence. No package nominal15kg, density guess, dry-matter claim or a closure-derived loss replaces those measurements. Scale/capture tools required routinely retain complete lifecycle sources. | Independent gate weigh tickets and matched calibration/portion/time records |
| route_complete | all inventory rows | ID strings are unitless; measure actual identified kits, objects, movements, attempts and frames for counts. Generic digital/job protocols select the actual service type before collecting: network uses connection clocks/endpoint reservations, payment attempts/line processing, admin processing intervals, capture frames/FOV and storage bytes*time/original capture map. Other field families have evidenced not-applicable status, never automatic zero. Calculate each original source/job native activity and exact stage vector before any pool sum. Every conditional source must have actual positive presence or evidenced absence for full admitted periods. No-serving-plant, dry cleaning, manual handling, paperless transactions and no extra packaging require actual site/contract/utility/stock evidence. Actual differences retain exception resources and block completeness until precise bilingual extension. | Actual site inspection and source inventories, contracts and complete applicability log |
| source_conservation | all inventory rows | Raw complete source B/native D, exact assigned quantities, physical stock and original responsibility ledgers must each reconcile without forcing closure. Complete job partitions and all remaining shared denominators cover every beneficiary with sum shares1; do not renormalize known shares to hide unknowns. Every historical correction replaces old values across the original pools. | Source/BOM/stage conservation, all-beneficiary maps and replacement delta ledger |
| scientific_status | all inventory rows | Disclose unbound identities, unmeasured actual quantities, source/BOM gaps, temporal/region/provider limitations and unresolved review. Schema/fingerprint/finite consistency or bilingual structural alignment is not scientific approval, actual provider LCI verification or publication authorization. | Explicit completion and uncertainty inventory with original evidence/version links |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | all inventory rows | Check the exact kitchen-table configuration, complete kit and actual specialized physical-store pickup route against scope_guard and route_guard. Reject office-kind or metal-frame-seat scope expansion; household marketing alone is insufficient. | un-cpc-62241; un-cpc-38130; ikea-ingo-spec |
| v_reference | retail_service | Require final Q>0, one complete kit per final-valid original_ID, independently balanced gross custody and no duplicate normalization. Q=0 pools remain retained and unnormalizable. |  |
| v_ownership | retail; assets | Reconcile one-hot S/F/T/O and all historical original W/I versions; F has actual Product input and matching inbound, successful S is outside RETAIL. A display original and supplied wrench never receive duplicate failed-kit or new asset manufacture. |  |
| v_sources | all inventory rows | Require actual per-source native D, B, assignment scope and disjoint stage evidence. Inspect every collection protocol column and actual Raw/Inputs identifier membership; unsupported mandatory prose must be represented in supported rules before completion. |  |
| v_lifetime | assets | Check exact row-specific exposure units, one physical-device interval partition, L>0, cumulative fractions<=1, all-history actual retirement shares and replacements of every prior fV record. Unexplained residual never becomes retirement burden. |  |
| v_transport_treatment | freight; waste; treatment | Independently verify typed loaded/empty/idle drivers at every remaining layer and actual assigned quantities. D_dispatch, independent R_intake and unique completed original U remain distinct; full U and partial kg*s branches use their own complete denominators at every layer, with failed resources retained. |  |
| v_bilingual | all inventory rows | Compare objects, state, direction/type, units, all formulas, denominators, constraints, protocol fields, source use and qualifiers between English and Chinese. Finite/schema success does not establish this semantic comparison or completed source data. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Incremental specialized physical-store retail-service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Actual complete matched pine kitchen-table-kit manual/no-plant/dry/paperless pickup route after all quantities/backgrounds are complete |
| excluded_use | Whole goods life cycle, full62241 leaf, office-kind furniture, delivered/installed routes, used-demonstrator sales or conformity claims from unknown/incomplete source data |
| required_metadata | All qualifiers, source B/D, original/object and pool versions, actual site/route paths and completeness |
| required_quality_disclosure | Unbound identities, unknown actual quantities, BOM/background gaps, uncertainty and pending scientific review |
| update_trigger | Configuration/manual/BOM/state/route/source/receiver/plant/lifetime changes and late acceptance revisions |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62241 | official_guidance | UN Statistics Division, CPC Version3.0, subclass62241 explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62241 | Furniture381 exclusions38111 and3812; actual narrow mapping boundary only. |
| un-cpc-38130 | official_guidance | UN Statistics Division, CPC Version3.0, subclass38130, Other wooden furniture of a kind used in the kitchen. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38130 | Eligible kitchen-furniture title; application to this actual kitchen-table configuration is PCR interpretation, not an official SKU classification. |
| ikea-ingo-spec | handbook | IKEA Türkiye, INGO kitchen table, article146.300.09, pine, seats4,120x75cm, product information/material/size/packing. https://www.ikea.com.tr/en/product/ingo-pine-seats-4-kitchen-table-14630009 | Specific product and untreated indoor household state; not actual site/stock/lot BOM, net mass or source LCI. Conflicting package count text and listed country require actual records. |
| ikea-ingo-assembly | handbook | Inter IKEA Systems B.V., INGO assembly instructions AA-22375-8,2014-06-24,8pages. https://image-ikea.mncdn.com//montaj-kilavuzu/14630009_14630009_1.pdf | Whole-table assembly route, supplied socket wrench and separately required screwdriver/protective surface; actual matched revision/hardware/BOM needed, not numeric LCI defaults. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, chapter9 printedp63/PDF65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision and causal physical allocation principles only. PCR-specific lifetime/driver/formula choices are independently authored; no quantitative default or full-standard conformity claim. |
