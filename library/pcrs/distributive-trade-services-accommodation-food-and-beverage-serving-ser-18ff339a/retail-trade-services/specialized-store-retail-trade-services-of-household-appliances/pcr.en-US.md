---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-appliances
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Specialized-store counter retail of complete unopened steel-body electric-kettle boxes

## 1. Scope and Applicability

This candidate specifies a complete incremental retail service for one homogeneous mains kettle configuration at a qualified specialist-store counter. Scope, original-source responsibility and actual qualification gates are mandatory in the supported rules below. It does not claim a measured store dataset or scientific approval.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-appliances |
| classification_refs | CPC3.0 62244 Specialized store retail trade services, of household appliances; narrower subset |
| covered_products | Physical specialist-store counter service for new complete unopened factory-boxed stainless-steel-body household electric kettles with separate powered base, lid, filter and original cable; actual brand/model/region/configuration g, no literal commercial eligibility |
| excluded_products | Other appliance constructions/separate parts/breakfast bundles; open-box resale; wholesale/internet/click-collect/delivery/installation/repair/consumer use |
| representative_product | Bosch TWK4P440GB DesignLine brushed steel, EAN4242005188314, 1.7L nominal capacity, complete original kettle/base/filter/cable and factory box; limited evidence case only, not a mandatory model/region/specification or actual lot/BOM/quantity default |
| production_route | Supplier complete original box → actual branch receiving → sealed shelf holding → in-person counter selection/payment → final valid acceptance; actual failures/reverse events retained |
| market_state | New complete unopened dry factory-boxed kettle of actual g model/region configuration; exceptions cannot become equivalent output |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialist-store counter retail service of the specified complete boxed kettle |
| How much | One final-valid original service in a declared same-configuration pool |
| How well | Correct original configuration and seal, customer possession and final valid acceptance verified by branch records; no powered demonstration |
| How long or cycle | One received-to-final-acceptance cycle with actual reverse/late-correction closure; no rated household lifetime |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized-store counter retail service for one complete boxed steel-body electric kettle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual original model/article/region/plug configuration and instructions; actual whole BOM and factory packing; branch counter channel evidence; pool/cohort start/end and corrections; receiving and final acceptance gates; gross custody and final-valid ledgers; S/F/T/O original source responsibility; no-demo/plant qualification evidence; independent native source D and complete B; shared drivers and exact-owner scope; waste D/R/U and actual treatment; unverified identities and completion gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | Number of items | Item(s) | One reference service is one final-valid distinct original_ID; Q is service count, not volume, mass, rated power or monetary value. |
| energy_conversion | site_electricity | Net calorific value | MJ | Use electricity on actual kWh sources, convert once at 3.6 MJ/kWh. No kettle rating proxy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual physical branch receipt of complete supplier original boxes; W/I original sources kept separately |
| starting_condition_role | foreground_gate |
| product_classification_scope | narrower subset of CPC62244/group448 |
| recursive_input_rule | Retail service is not merchandise production; do not recursively add a retail service for internal transfers or the original kettle. F source coupling is explicit. |
| upstream_dataset_requirement | Actual supplier W_F and I_F plus all included support/asset source vectors with independent native D, verified stages and exact ownership |
| disclosure | No measured store results; candidate identities unbound except historical AC/count support. Actual scope and absence proof required; science review pending. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | Admit physical specialist-store attended counter purchase and customer collection of new complete unopened factory-boxed stainless-steel-body household electric kettles with separate powered base, lid, filter and original cable. One original_ID is one actual retail sales pack containing exactly one complete kettle, independent of actual master carton/pallet count; verify full body/base/filter/cable/lid/plug/BOM and actual package hierarchy. Brand, model, finish, rated capacity/power and regional plug are g parameters matched to actual supplier release, nameplate and instructions, not Bosch/GB/1.7L/EAN gates. No packing-unit2 default. Sale remains dry and unopened, with physical in-person selection/payment/handover only and existing route absence conditions; no heating test or consumer use is invented. Verify actual shop assortment/channel, lot/revision/state, source-specific supplier original and complete kit before applicability; case offers/specifications establish no actual branch stock, full LCI or acceptance. Exclude: Other appliance constructions/separate parts/breakfast bundles; open-box resale; wholesale/internet/click-collect/delivery/installation/repair/consumer use. | un-cpc62244; bosch-twk4p440gb; joe-graham-route |
| class_scope | all inventory rows | Reusable class: new complete unopened factory-boxed stainless-steel-body household electric kettles with separate powered base, lid, filter and original cable. One original_ID is one actual retail sales pack containing exactly one complete kettle, independent of actual master carton/pallet count; verify full body/base/filter/cable/lid/plug/BOM and actual package hierarchy. Brand, model, finish, rated capacity/power and regional plug are g parameters matched to actual supplier release, nameplate and instructions, not Bosch/GB/1.7L/EAN gates. No packing-unit2 default. Sale remains dry and unopened, with physical in-person selection/payment/handover only and existing route absence conditions; no heating test or consumer use is invented. Define homogeneous configuration g before collection by manufacturer/site/region, actual stainless-steel-body and heater/base/lid/filter/cable/plug construction, manufacturing route, lot, original one-kettle sales-pack/BOM/seal and master-carton hierarchy, actual component/whole-package masses, released storage conditions and acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc62244; bosch-twk4p440gb; joe-graham-route |
| route | all inventory rows | The admitted store/support route is dry naturally ventilated retail, with mains lighting and any portable fan, no combustion, heating/cooling plant, purchased thermal supply or landlord/shared thermal conditioning, powered merchandise demonstration, kettle commissioning/boiling, charging or store opening of sale units. Whole-period whole-building served-space and landlord/shared-service proof, branch circuit/plant register, exception logs, returned-unit QA and shared-provider stage evidence must prove these absences, not a sales policy alone. A real occurrence retains resources and prevents complete use until named state/process extensions with fixed methods and bilingual sync; never replace unknown or exceptional activity with zero. The real Luton showroom and exact model listing establish channel plausibility only; preorder is not stock, a web listing is not a counter transaction. | joe-graham-route; bosch-twk4p440gb |
| gates | retail | Start at physical branch receiving of the complete original boxes. End at final valid in-store acceptance and downstream retailer-owned residual handling. Include all receipt/storage/counter/reverse/idle/closed/failed resources and necessary named supports. The reference service is incremental: original successful S dispatch manufacture and original inbound I_S are separately disclosed GOODS-system background, excluded here. Definitive F originals require failed_box plus their own inbound I_F. T transfers retain named next owner and original W/I, O unresolved/pending originals remain incomplete. No sales margin or price allocates physical sources. |  |
| components | all inventory rows | One original kettle source persists through receipt, rejection, return and transfer; its base, filter and cable are not additional complete-appliance inputs. Never add nominal net/gross mass or capacity as measured payload, waste mass, electricity, lifetime or Q. Returned opened units retain their actual state/custodian and acceptance validity; opening or quarantine is not automatic F or Waste. No-movement status changes replace records. Consumer takeback with still-valid S acceptance has its own declared purpose and cannot be relabelled failed sale. | bosch-twk4p440gb |
| sources | all inventory rows | Every actual source module retains original source_ID/version, scope, native positive independently evidenced D and complete typed vector B_x, or normalized z_x=B_x/D with exchange-unit per native reference-unit. Restore z_x*D before raw aggregation. Compare exact source/event/asset/stage extents, not provider names; assign every extent once. Provider remote capital/energy remains unless the same actual local extent is proved included and assigned exclusively to one module. Actual supplier/model/quantity remain collection requirements, never an invented existing bundle. |  |
| instruments | all inventory rows | Actual routine inspection/capture devices belong to the named assets or exact proved complete job BOM. Provider routine payload/intake weighing scale, container and clock calibration resources belong inside its measured logistics/treatment vector, with exact source-stage exclusions. Independent incremental LCA-study weighing/length/power instruments may be excluded only under prospectively frozen separate research purpose and disclosed boundary; their routine use revokes that exclusion. Unexpected routine instruments require named physical cards before completeness. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Boxed-kettle counter service | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |
| capital | Retail physical assets | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |
| consumables | Receipt and carry-bag consumption | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |
| digital | Digital and administration services | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |
| support | Cleaning and visual quality control | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |
| logistics | Source-owned road logistics | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |
| residual | Waste custody and actual treatment | required | Actual source presence/absence and whole-period coverage evidence; conditional rows only when physically present | Incremental retail service component | per reference flow |

### Process: Boxed-kettle counter service (`retail`)

#### Inputs

##### Product flows

###### Complete original boxed steel-body electric kettle, failed-retail responsibility (`failed_box`)

The complete original supplier dispatch object for definitive F originals only, including original base, filter, cable and factory packing. Link its exact per-original vector; never input successful S originals here.

- Selected flow: Complete original boxed steel-body electric kettle, failed-retail responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources: `bosch-twk4p440gb`

###### Electricity, alternating current (`site_electricity`)

Actual point-of-use retail electricity, including lit idle/closed periods and listed local devices; no nominal kettle-power estimate.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources:

#### Outputs

##### Product flows

###### Specialized-store counter retail service for one complete boxed steel-body electric kettle (`retail_service`)

One finally valid counter service, not one kettle manufacturing output.

- Selected flow: Specialized-store counter retail service for one complete boxed steel-body electric kettle
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources: `un-cpc62244`; `bosch-twk4p440gb`; `joe-graham-route`

### Process: Retail physical assets (`capital`)

#### Inputs

##### Product flows

###### Complete retail building structure lifecycle (`asset_building`)

Structure, foundation, roof, fixed finishes and fixed wiring; exclude separately listed racks, counter, luminaires, fan, meters and all equipment. Actual demolition material fractions and receiver intake belong to this lifecycle vector.

- Selected flow: Complete retail building structure lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete small-appliance display rack lifecycle (`asset_rack`)

One identified rack, including shelves, frame and fasteners; no assumed steel-only mass.

- Selected flow: Complete small-appliance display rack lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete checkout counter lifecycle (`asset_counter`)

One actual counter body and finish; exclude the POS, terminal, printer and their electricity.

- Selected flow: Complete checkout counter lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete retail luminaire lifecycle (`asset_light`)

One actual light fitting with driver and lamps; operational electricity is separate.

- Selected flow: Complete retail luminaire lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete portable ventilation fan lifecycle (`asset_fan`)

One actual mains fan with motor, guard, stand and cable; no refrigerant equipment is implied.

- Selected flow: Complete portable ventilation fan lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete POS workstation lifecycle (`asset_pos`)

One actual workstation assembly with computer, display and barcode scanner under a verified assembly BOM; exclude separate card terminal and printer.

- Selected flow: Complete POS workstation lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete card payment terminal lifecycle (`asset_terminal`)

One actual card terminal and its integral supply; exclude remote authorization processing.

- Selected flow: Complete card payment terminal lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete thermal receipt printer lifecycle (`asset_printer`)

One actual printer, integral power supply and cutter; paper roll is separate.

- Selected flow: Complete thermal receipt printer lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete network CPE router lifecycle (`asset_router`)

One actual router with integral supply and actual local cabling BOM; remote network assets remain in the access service.

- Selected flow: Complete network CPE router lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete security camera lifecycle (`asset_camera`)

One actual camera with housing and lens; exclude separately listed NVR.

- Selected flow: Complete security camera lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete network video recorder lifecycle (`asset_nvr`)

One actual NVR with its actual installed drives and supply; no duplicate separate drive manufacture.

- Selected flow: Complete network video recorder lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete electricity meter lifecycle (`asset_meter`)

One actual source electricity meter with its integral sensors and communications; exclude separately metered supply operation.

- Selected flow: Complete electricity meter lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete active-power logger lifecycle (`asset_powerlogger`)

One actual routine interval power logger with integral sensors; a prospectively declared dedicated LCA-study instrument is disclosed separately.

- Selected flow: Complete active-power logger lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete calibrated measuring tape lifecycle (`asset_tape`)

One actual routine retractable measuring tape including blade, case and spring for geometry/roll measurement; exact source supplied measurements may prove its absence.

- Selected flow: Complete calibrated measuring tape lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete administration workstation lifecycle (`asset_office`)

One actual back-office computer assembly, display and peripherals under its own verified BOM.

- Selected flow: Complete administration workstation lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(f_asset_h*n_asset)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

### Process: Receipt and carry-bag consumption (`consumables`)

#### Inputs

##### Product flows

###### Complete original thermal receipt paper roll (`paper_roll`)

One original roll-equivalent with actual paper, coating, core and original wrapping BOM. Measured first-use paper area owns the whole source; it is not a pure-paper mass input.

- Selected flow: Complete original thermal receipt paper roll
- Flow property / unit: Number of items / Item(s)
- Amount rule: sum(G_roll_h/A_roll)/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_consumables`
- Sources:

###### Complete unused kraft-paper carry bag (`carry_bag`)

One actual finished bag with handles, printing and adhesive in its supplier BOM; no duplicate constituent inputs.

- Selected flow: Complete unused kraft-paper carry bag
- Flow property / unit: Number of items / Item(s)
- Amount rule: G_bag_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_consumables`
- Sources:

### Process: Digital and administration services (`digital`)

#### Inputs

##### Product flows

###### Managed fixed internet access service (`network`)

Actual unique access-connection hours; remote network assets and operation remain included.

- Selected flow: Managed fixed internet access service
- Flow property / unit: Time / h
- Amount rule: q_network_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Card authorization attempt processing service (`payment`)

Distinct real authorization attempts, including refused, cancelled and repeated attempts.

- Selected flow: Card authorization attempt processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: q_payment_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Retail administration staff service (`administration`)

Actual administration processing and reserved staff time, including failed transaction work; exclude household use and commuting.

- Selected flow: Retail administration staff service
- Flow property / unit: Time / h
- Amount rule: q_admin_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Security video frame capture service (`capture`)

One distinct original frame_ID is one item; keep actual native capture production source.

- Selected flow: Security video frame capture service
- Flow property / unit: Number of items / Item(s)
- Amount rule: q_capture_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Security video data retention service (`storage`)

Measured bytes and actual retention duration, independently of capture production.

- Selected flow: Security video data retention service
- Flow property / unit: Data volume*time / GB*h
- Amount rule: q_storage_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

### Process: Cleaning and visual quality control (`support`)

#### Inputs

##### Product flows

###### Booked retail-surface cleaning service (`cleaning`)

A verified actual complete cleaning job measured by frozen booked reserved surface m2, including aborted and unused reservations, not only successfully cleaned area.

- Selected flow: Booked retail-surface cleaning service
- Flow property / unit: Area / m2
- Amount rule: q_clean_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Non-powered boxed-kettle visual inspection case handling service (`visual_qa`)

One distinct original inspection request/reservation case, starting at the earlier actual request receipt or actual reservation. Cancellation before execution, preparation, no-result and repeated subattempt resources remain included; actual executed attempts are independent outcomes, not the native denominator. Opening, powered testing and repair are outside this qualified route.

- Selected flow: Non-powered boxed-kettle visual inspection case handling service
- Flow property / unit: Number of items / Item(s)
- Amount rule: q_qa_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

### Process: Source-owned road logistics (`logistics`)

#### Inputs

##### Product flows

###### Loaded road freight service (`freight_loaded`)

One mode-specific activity with a matching actual provider vector. Include failed/reverse routes and F inbound; asset or job freight is first owned by that source, never additionally by this retail card.

- Selected flow: Loaded road freight service
- Flow property / unit: Goods transport / t*km
- Amount rule: T_loaded_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources:

###### Empty road vehicle repositioning service (`freight_empty`)

One mode-specific activity with a matching actual provider vector. Include failed/reverse routes and F inbound; asset or job freight is first owned by that source, never additionally by this retail card.

- Selected flow: Empty road vehicle repositioning service
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: T_empty_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources:

###### Powered stationary freight vehicle service (`freight_idle`)

One mode-specific activity with a matching actual provider vector. Include failed/reverse routes and F inbound; asset or job freight is first owned by that source, never additionally by this retail card.

- Selected flow: Powered stationary freight vehicle service
- Flow property / unit: Vehicle time / vehicle*h
- Amount rule: T_idle_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources:

### Process: Waste custody and actual treatment (`residual`)

#### Inputs

##### Product flows

###### Complete treatment of intact electric kettle waste (`treat_weee`)

Unique original pre-treatment intake kg actually completing the contracted full treatment, never dispatched or merely received kg.

- Selected flow: Complete treatment of intact electric kettle waste
- Flow property / unit: Mass / kg
- Amount rule: U_weee_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Partial kettle-waste handling service (`partial_weee`)

Actual same-stage handling/partial-processing hours including rejected, interrupted and returned portions, with their own native vector.

- Selected flow: Partial kettle-waste handling service
- Flow property / unit: Time / h
- Amount rule: H_weee_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Complete treatment of accepted dry packaging waste (`treat_pack`)

Unique original pre-treatment intake kg actually completing the contracted full treatment, never dispatched or merely received kg.

- Selected flow: Complete treatment of accepted dry packaging waste
- Flow property / unit: Mass / kg
- Amount rule: U_pack_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Partial packaging-waste handling service (`partial_pack`)

Actual same-stage handling/partial-processing hours including rejected, interrupted and returned portions, with their own native vector.

- Selected flow: Partial packaging-waste handling service
- Flow property / unit: Time / h
- Amount rule: H_pack_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

#### Outputs

##### Waste flows

###### Intact complete discarded electric kettle (`waste_weee`)

Actual net dispatched carrier kg; status and signed actual constituent acceptance are required. Keep original stock balance and independent receiving/completion quantities.

- Selected flow: Intact complete discarded electric kettle
- Flow property / unit: Mass / kg
- Amount rule: D_weee_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Receiver-accepted dry retail packaging waste carrier (`waste_pack`)

Actual net dispatched carrier kg; status and signed actual constituent acceptance are required. Keep original stock balance and independent receiving/completion quantities.

- Selected flow: Receiver-accepted dry retail packaging waste carrier
- Flow property / unit: Mass / kg
- Amount rule: D_pack_h/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| once | all inventory rows | Collect raw quantities before Q. For every exchange x assemble compatible raw core C_h_x plus disjoint source expansions B_h_x, then X_h_x=(C_h_x+sum(B_h_x))/Q exactly once. Card activity a_h expands only through its evidenced source z_x with the actual assigned amount, not a second whole-source share; exchange units may never be summed across kg/MJ/items/h. Only the final-valid Q reference denominator is common. |  |
| job_ownership | cleaning; visual_qa | Each actual job has independent original positive D_job: all booked reserved surface m2 for cleaning; all distinct original inspection request/reservation cases across ALL owners for QA, including pre-execution cancellation; task start is the earlier actual request receipt/reservation, independent of executed/successful outcomes. q_job_h is target-direct activity plus the frozen share of unassigned activity, independently of D_job. Partition B_job_all=B_job_unassigned+sum_allowners(B_job_exact_h), with disjoint original extent proofs. B_job_h=(q_job_h/D_job)*B_job_unassigned+B_job_exact_h; actual FINAL_OWNER quantities bypass only applied layers. q_job_h=0 never erases exact-owner resources. Staff/device processing sources may use reserved processing seconds including failed/unused reservations. Transport, waste treatment and asset sources first use their own fixed physical methods and enter job B once; they never receive another generic seconds/target share. If direct-only or proved absent unassigned source, omit its ratio before evaluation. | ghg-allocation |
| capital_ownership | capital | For each homogeneous actual asset model/BOM/source vector, n_asset counts distinct whole original objects and D_asset is independently measured original object count, not target exposure. Building exposure is actual reserved NET INDOOR FLOOR m2*h measured inside finished internal wall faces on each actual storey, excluding permanent inaccessible structural footprints. Rack exposure is actual reserved NET LOADABLE SHELF-PLANE m2*h on each identified physical shelf, excluding holes and fixed unusable shelf zones; it is never rack floor footprint or building floor area. Survey both geometries independently with their own original object/shelf/level IDs and calibrated/as-built measurement records. Partition every shared aisle into a complete mutually exclusive map by all actual beneficiary reserved building-floor area at the interval, retaining vacant reservations; do not add aisle area to shelf-plane exposure. Expected L and final all-history exposure use the same object-specific geometry/unit/owner-map basis as recorded e; never substitute one geometry for the other. Counter/light/fan/POS/terminal/printer/router/camera/NVR/office/meter/powerlogger/tape use actual reserved physical-device h, partitioned across simultaneous beneficiaries once by measured reserved processing seconds (camera by frozen FOV areas; lights/fan by actual served floor polygons); no duplicated channel/device time. Meter device-time partitions by actual served circuit floor-area*time; logger by complete measured-circuit reservation seconds and tape by actual booked measurement seconds including failed/idle reservations. A direct dedicated device omits the shared ratio; positive shared device sources require complete finite positive same-unit all-beneficiary driver maps, unknown is incomplete. e_asset_h is recorded target exposure. L_asset is the evidenced expected ALL-beneficiary lifetime in the SAME exposure unit. f_asset_h=e_asset_h/L_asset until final retirement. At final retirement use all-history f_asset_h=e_actual_h/sum_allowners(e_actual_h); revise every old historical record on any L/B/owner revision. For the SAME verified original asset_ID set construct V_asset_old_x=(n_asset_old/D_asset_old)*B_asset_old_x and V_asset_new_x=(n_asset_new/D_asset_new)*B_asset_new_x using each original source version, positive independent native object-count D, actual object count n and disjoint complete stage scope. Convert old/new x to the identical exchange unit before delta_h_x=f_asset_new_h*V_asset_new_x-f_asset_old_h*V_asset_old_x. Replace every historical numerator by its full new f*V, recording old/new source/object-set/count/native-D/scope proofs; a corrected count/version replaces the old source and never starts manufacture again. Keep the old original D with old B; do not use target exposure as either D or n. Sum fractions<=1; unexplained residual stays incomplete, never dumped on retirement period. Manufacture, installation, maintenance, component replacements, freight and actual end-of-life carriers form disjoint asset B stages before this single fraction. All ordinary current local operational electricity is excluded from asset B and remains site_electricity. Actual maintenance/job source stages and current-meter stages require measured exact source-ID subtraction only when the parent meter contains them; otherwise leave the independent disjoint meter intact. Unknown stage separation blocks completeness. Terminal net carrier direct weighing and component reconstruction are exclusive; do not subtract removed parts twice. | ghg-allocation |
| waste_ownership | residual | Physical D_h attribution uses the actual measured same-state portion kg in the complete original carrier-owner map once, independent of manufacture/first-use G and treatment completion; exact final-owner D starts the actual assigned kg. Unknown portions cannot be renormalized. Waste physical D dispatch, independent receiver R intake and unique full-completion ORIGINAL PRE-TREATMENT U kg are different gates. No receipt-only, rejected or unfinished portion receives a full-treatment factor. At EVERY shared source/consignment/carrier/owner layer full-treatment fractions use unique completed U only. For actual partial/handling sources measured in h allocate each same-stage amount using independently measured portion mass-residence integral integral(m_kg(t)dt); the same matching driver survives every lower layer. For each original portion_ID/partial_stage_ID record original calibrated partial_entry_timestamp and partial_exit_timestamp and all original partial_timestamp observations. Partial intervals [t_i,t_i_next] are a complete mutually exclusive partition from exact entry to exact exit for this same portion/stage, with no overlapping or unrecorded intervals. m_i=partial_gross_kg_i-partial_external_tare_kg_i, retaining the whole original carrier and only removing the external weighing container. partial_dt_s_i=t_i_next-t_i in measured seconds; A_partial_kg_s=sum_i((m_i+m_i_next)*partial_dt_s_i/2). Trapezoidal integration requires independent response/cadence validation and complete actual load-change records matching entry/exit boundaries; unresolved gaps or aliased changes block completeness. EVERY source/consignment/carrier/owner layer uses matching same-stage ORIGINAL A_partial_kg_s and complete all-beneficiary kg*s maps, not current intake mass. An independently integrated original is allowed only with identical verified portion/stage/interval/observation/calibration coverage. If original_partial_integral_unit=kg*h, A_partial_kg_s=3600*original_partial_integral_value; if kg*s, retain its value unchanged. This replaces the same series integral and is never added to it. Perform this conversion once before any layer; actual handling h/native provider D_partial_h remains independent, never integrated a second time. Never substitute receiving mass or stock residual. Direct assigned original scope starts its actual assigned amount and skips only evidenced applied layers. Exact target quantities receive no second share. Retain all failed handling, return transport and unfinished residues. Unknown completion blocks completeness. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | retail_service; failed_box | Original-unit custody and acceptance ledger |original_ID; event_ID; physical_event_date; custody_from_ID; custody_to_ID; seal_status; EAN; branch_ID; counter_receipt_ID; merchant_transaction_type; actual_no_demo_plant_register; landlord_shared_absence_proof; zero_sale_cohort_register; direct_shared_exception_logs; pool_ID; configuration_ID; final_valid_counter_acceptance; acceptance_date; reversal_date; financial_only; physical_event_class; K_open; N_receive; N_customer_return; N_transfer_in; N_gross_customer_handover; N_transfer_out; N_supplier_return; N_condemn; N_confirmed_missing; observed_close; event_state; recipient_ID; exception_state; source_ID; source_version; supplier_BOM; packing_list; actual_factory_pack_hierarchy; master_carton_ID; observed_original_count; supplier_original_reference_unit; original_status; W_original_x; I_original_x; vector_unit_x; supplier_D; stage_scope; owner_ID; actual_assigned_quantity; assignment_level; applied_layers; original_dispatch_gate; branch_receiving_gate; component_owner_proof; actual_region; instruction_revision_ID; actual_plug_type; sales_pack_ID; master_carton_ID; actual_kettles_per_sales_pack; measured_sales_pack_count; measured_master_carton_count; supplier_package_hierarchy_proof |Scan/record each original package ID and EAN at physical receiving, counter handover, actual return/transfer and observed close; match branch counter receipt, original supplier dispatch/BOM/packing list, final acceptance and separate financial-only changes. Enumerate all originals including missing/failed/zero-sale units. Observe seal/state and integral base/plug/filter configuration from matching supplier originals without opening sale stock. Reconcile independent close counts to event-derived K_close. For each original verify actual region/plug/instruction revision, retaining one-kettle retail sales-pack ID, actual master-carton ID, independent counts and supplier package-hierarchy proof. actual_kettles_per_sales_pack requires actual original evidence of exactly1; record measured master-carton contents separately, never default to manufacturer case packing-unit2 or count one master carton as a service or fabricate two services. Verify complete BOM from matched supplier originals without opening sale stock. | Item(s); each B_x exchange-unit; supplier_D native-unit; dates | Every custody/status event and every pool open/close; late corrections retained | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_electricity | retail | site_electricity | Circuit register or interval power observations | source_ID; source_version; E_s; meter_ID; mode; initial_register_kWh; final_register_kWh; reset_correction_kWh; replacement_record; interval_start; interval_end; mean_W; delta_seconds; parent_ID; contained_child_ID; circuit_stage_map; E_exact_h; E_shared_device; E_shared_floor; d_device_h; all_device_driver; d_floor_h; all_floor_driver; calibration_ID; supply_metadata; absent_shared_proof | At actual source meters record initial/final/reset/replacement registers; alternatively use calibrated mean active-power logger and actual interval seconds. Map parent inclusion and all direct/shared device/served-floor reservations before subtraction. Retain idle/closed coverage, outages and gaps; compare measured child-plus-residual kWh with measured parent and invoices as independent QA. | kWh; W; s; m2*s; ratios; MJ after conversion | Every register interval/reset/replacement or every logger interval; no gaps silently filled | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_assets | capital | asset_building; asset_rack; asset_counter; asset_light; asset_fan; asset_pos; asset_terminal; asset_printer; asset_router; asset_camera; asset_nvr; asset_meter; asset_powerlogger; asset_tape; asset_office | Persistent whole-asset source and exposure ledger | asset_ID; asset_model; asset_BOM; source_ID; source_version; B_asset_x; vector_unit_x; D_asset; n_asset; stage_scope; installation_events; maintenance_events; replacement_events; freight_sources; treatment_sources; geometry_polygons; inaccessible_polygons; building_floor_ID; finished_internal_wall_polygon; building_net_floor_m2; rack_ID; shelf_ID; shelf_net_loadable_polygon; shelf_void_polygon; fixed_unusable_shelf_polygon; shelf_net_reserved_area_m2; common_aisle_partition_map; source_exposure_basis; expected_lifetime_unit; history_actual_exposure_unit; geometry_measurement_record_ID; reserved_device_seconds; beneficiary_driver_map; vacant_reservations; FOV_map_version; e_asset_h; L_asset; lifetime_evidence; all_history_actual_exposure; prior_fractions; prior_vector_versions; asset_original_ID_set; n_asset_old; n_asset_new; D_asset_old; D_asset_new; B_asset_old_x; B_asset_new_x; source_version_old; source_version_new; asset_scope_old; asset_scope_new; old_exchange_unit; new_exchange_unit; unit_conversion_proof; f_asset_old_h; f_asset_new_h; prior_allocation_record_ID; original_object_count_correction_proof; final_retirement; terminal_carrier_net_kg; removed_part_ID; assignment_level; actual_assigned_quantity; applied_layers; direct_only_proof | Survey actual object/model/BOM and counted original source denominator; read manufacturer/supplier lifecycle inventories and actual stage records. Survey defined footprint polygons and all beneficiary reservation clocks, or one physical-device clock partitioned once. Record installation, repairs, freight, carrier changes and retirement with measured net carriers; retain every historical owner fraction/version and the same original asset-object set, actual old/new counts, independent old/new native D, source B/scope/unit versions and full new-versus-old f*V numerator deltas, replacing all old allocations on revisions. | Item(s); m2; h; device*s; m2*h; kg; each B_x exchange-unit/D_asset Item(s); fractions | Every asset exposure interval and installation/maintenance/replacement/retirement event | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_consumables | consumables | paper_roll; carry_bag | Original roll/bag first-use and source-origin stock ledger | consumable_source_ID; source_version; roll_ID; bag_ID; source_BOM; B_consumable_x; D_consumable; vector_unit_x; original_available_area; length_segments_m; width_segments_m; A_roll; received_bags; first_use_event_ID; owner_ID; pool_ID; first_printed_area; first_withdrawn_area; pre_use_loss_area; frozen_reservation_area_map; frozen_bag_reservation_map; line_rectangles; blank_cut_partition; first_handed_bags; pre_use_failed_bags; current_exclusive_state; cumulative_exports; original_area_final_exports; original_area_current_states; unique_bag_final_exports; bag_current_counts; uniformity_evidence; actual_measuring_asset_ID; observed_accounted_area; stock_transfer_ID; freight_sources; calibration_ID; direct_only_proof | Read traceable same-original calibrated supplier roll length/width-segment records, or measure actual roll segments at source receipt using the separately listed actual calibrated tape. Qualify actual same-source material/thickness/coating uniformity before area-based source ownership; otherwise obtain actual conserved segment vectors, never catalogue gsm. Retain actual BOM/core/wrap and first-print/withdrawal records. Capture measured line rectangles plus complete disjoint blank/cut partition, first-handover bag IDs, pre-use losses, procurement-frozen all-beneficiary reservations and exclusive cutoff stock. Reconcile actual independent area/count inventories to cumulative source exports; no catalogue gsm/tare substitutes. | m; m2; Item(s); each source B_x exchange-unit/native D; fractions | Every receipt, print/withdrawal, first handover, loss, transfer and pool close | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_digital | digital | network; payment; administration; capture; storage | Original access/authorization/staff/frame/retention observations | source_ID; source_version; stage_scope; independent_original_D_proof; all_owner_native_activity_map; D_network; D_payment; D_admin; D_capture; D_storage; B_digital_x; vector_unit_x; actual_source_activity; native_activity_unit; connection_ID; connection_start; connection_end; all_endpoint_reserved_seconds; target_endpoint_reserved_seconds; attempt_ID; basket_line_seconds_map; staff_active_task_seconds_map; staff_idle_reservation_seconds_map; frame_ID; n_frame; FOV_polygons; FOV_coverage_seconds; frozen_capture_owner_map; capture_source_ID; storage_source_ID; object_version_ID; bytes; retention_start; retention_end; retention_h; all_byte_time_map; assignment_level; actual_assigned_quantity; applied_layers; exact_owner_stage_map; direct_only_proof | Read actual provider source native units/counts and full vectors independently of target activity; collect connection start/end and endpoint reservations, distinct attempt/basket processing clocks, staff tasks/idle reservations, actual frame IDs and surveyed frozen FOV polygons/duration. Record actual bytes and retention start/end from object logs. Calibrate clocks and preserve missing intervals; audit all-owner maps and exact local/remote stage overlaps. | h; s; Item(s) attempts/frames; m2*s; bytes; byte*h; GB*h; B_x exchange-unit/D native-unit | Every connection/task/attempt/frame and each retention interval/version | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_support | support | cleaning; visual_qa | Actual bounded cleaning and visual-QA job records | job_ID; contract_ID; job_type; source_ID; source_version; D_job; all_owner_native_activity_map; independent_original_D_proof; target_direct_activity; unassigned_native_activity; frozen_surface_reservation_map; booked_surface_polygons; booked_reserved_surface_m2; completed_surface_m2; qa_case_ID; request_received_at; reservation_at; case_start_at; cancellation_at; case_status; all_original_case_register; new_case_authorization_ID; prior_case_ID; subattempt_stage_owner_map; attempt_ID; target_reserved_processing_seconds; all_reserved_processing_seconds; actual_executed_stages; failed_stage_records; actual_BOM; B_job_all; B_job_unassigned; B_job_exact_h; exact_owner_stage_map; vector_unit_x; cleaning_water_m3; effluent_carrier_kg; formulation_source_kg; wipe_carrier_kg; device_lifecycle_sources; calibration_ID; freight_sources; treatment_sources; qa_condemn_original_ID; qa_condemn_decision_ID; actual_goods_to_held_event_ID; no_physical_sample_exit_proof; assignment_level; actual_assigned_quantity; applied_layers; absent_shared_proof | Read signed actual job scope/BOM, independent all-owner original D and native reference. Survey booked surface polygons at booking; register every original inspection case from earlier request/reservation, including before-execution cancellation; retain actual case/subattempt timestamps, independent all-owner original case count and stage ownership, separately from executed/successful results. Observe all request/booking/cancellation/preparation/executed/aborted/no-result stages and original source IDs, direct/unassigned/exact-owner partitions and every included physical constituent/stage. Verify provider water/effluent/formulation/tool/equipment/transport/treatment records and calibrations, with exact carrier fates; absence requires full actual records, not a default. | m2 booked/completed; Item(s) original QA cases; s; m3 water; kg formulation/whole carriers; each B_x exchange-unit/D_job native-unit | Every original request/reservation/cancellation/subattempt and actual stage, including failed/unused reservations | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_transport | logistics | freight_loaded; freight_empty; freight_idle | Actual mode-specific source and route ledger | source_ID; source_version; trip_ID; segment_ID; mode; consignment_ID; carrier_ID; event_ID; original_owner_ID; pool_ID; purpose; original_inbound_ID; D_mode; B_mode_x; vector_unit_x; actual_source_activity; actual_assigned_quantity; assignment_level; applied_layers; payload_gross_kg; payload_tare_kg; payload_kg; segment_km; empty_km; powered_idle_h; frozen_reserved_capacity_kg_map; all_layer_payload_distance_maps; all_layer_empty_capacity_distance_maps; all_layer_idle_capacity_time_maps; mass_capacity_eligibility; vehicle_ID; technical_payload_limit_kg; vehicle_technical_payload_original; licensed_gross_limit_kg; legal_axle_limit_map_kg; actual_vehicle_operating_tare_kg; actual_vehicle_tare_axle_map_kg; actual_laden_gross_kg; actual_laden_axle_map_kg; qualified_axle_payload_allowance_kg; qualified_loading_plan_original; actual_cargo_dimensions_volume_map; usable_loadspace_geometry; all_original_reservation_IDs; reserved_parcel_gross_kg; reserved_external_container_tare_kg; reserved_net_cargo_kg; reservation_scale_calibration_ID; source_reserved_mass_kg; all_reservation_owner_mass_map; departure_freeze_time; failed_reservation_records; route_clock_records; weighing_calibration_ID; distance_clock_calibration_ID; provider_covered_stages; exact_overlap_exclusions; direct_only_proof | Collect measured payload gross/tare by original consignment, actual odometer/GPS segment distance and powered-idle clocks; freeze causal reserved mass-capacity and owner/purpose maps before departure, including failed/unused reservations. Read original vehicle technical payload and legal gross/axle constraints; independently measure operating tare and actual laden/axle weights with calibrations and exact loading-plan proof. Weigh each original reserved parcel gross/external-container tare before departure and freeze complete all-owner matching original net-kg maps including failed/unused reservations; factory/transport packaging remains cargo, never catalogue mass. Verify actual dimensions/loadspace and mass-binding eligibility, kg-to-t conversion, plus provider source B/native D/unit boundaries. Retain each lower-layer matching driver and actual assigned source amount, all applied-layer proof, scales/clocks/distance calibrations and exact covered empty/idle stages. | kg; t*km; km; h; vehicle*km; vehicle*h; kg*km; kg*h; each B_x exchange-unit/D_mode native-unit | Every source/segment/consignment/event and reservation freeze/revision | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |
| cp_residual | residual | waste_weee; treat_weee; partial_weee; waste_pack; treat_pack; partial_pack | Dispatch, independent intake and actual completion ledger | carrier_ID; consignment_ID; event_ID; portion_ID; original_owner_ID; pool_ID; source_ID; source_version; carrier_state; actual_constituents; signed_receiver_acceptance; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; W_hold_open; condemned_kg; returned_waste_kg; recovered_transfer_kg; confirmed_missing_waste_kg; observed_held_close; retained_portion_ID; held_interval_ID; held_start_at; held_end_at; held_start_gross_kg; held_start_external_tare_kg; held_end_gross_kg; held_end_external_tare_kg; endpoint_scale_ID; endpoint_scale_calibration_ID; endpoint_clock_calibration_ID; no_add_remove_sample_transfer_proof; event_free_endpoint_proof; retained_complete_interval_partition; independent_aggregate_close_kg; completion_proof; completed_original_intake_kg; actual_handling_h; partial_stage_portion_mass_time_series; partial_stage_ID; partial_entry_timestamp; partial_exit_timestamp; partial_timestamp; partial_interval_partition; partial_interval_coverage_proof; partial_gross_kg_i; partial_external_tare_kg_i; partial_gross_kg_next; partial_external_tare_kg_next; partial_dt_s_i; original_partial_integral_unit; original_partial_integral_value; load_change_records; independent_response_cadence_validation; sample_clock_records; sampling_cadence; gaps; calibration_ID; D_full_U_kg; D_partial_h; B_full_x; B_partial_x; original_carrier_owner_map; vector_unit_x; all_completed_U_maps; all_partial_mass_residence_maps; assignment_level; actual_assigned_quantity; applied_layers; exact_overlap_exclusions; direct_only_proof | At source weigh actual gross/tare carriers by consignment and state; obtain independent receiver pre-treatment gross/tare, signed constituent acceptance and original portion completion IDs. Physically weigh held opening/closing and actual returns/recoveries/missing carriers. Independently weigh same retained original portions at each event-free interval start/end with gross/external-tare/time/calibration and no-add/remove/sample/transfer proof, plus complete disjoint interval coverage and independent aggregate close. Record original partial-stage entry/exit and complete nonoverlapping observation intervals with actual gross/external-tare masses, seconds and validated response/cadence/gaps; preserve driver kg*s at every layer separately from executed handling h; retain all-owner completed-U and matching partial mass-residence maps at every layer. Receipt, dispatch and completion cannot be substituted. | kg whole carriers at D/R/U gates; h handling; kg*s portion residence; each B_full_x exchange-unit/D_full_U_kg kg; each B_partial_x exchange-unit/D_partial_h h | Every condemnation/dispatch/receipt/return/completion/partial-stage interval and held-stock close | Full prospectively declared pool, all source/failed/idle periods and late historical corrections | Actual branch and every included original supplier/provider/source gate with full all-beneficiary scope | per reference flow | Original signed events, independent source/receiver readings, calibration IDs, all-owner reconciliation and exact source/stage/version evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service; failed_box | Q=count(distinct original_ID with final_valid_counter_acceptance=true in the prospectively fixed same-configuration pool). Count one final service per original; financial-only refunds do not revoke it. Derive each N_event_class by counting unique original_ID/event_ID pairs in that physically observed event class, with from/to custody and date; status-only revisions do not enter physical counts. Gross physical events count unique(original_ID,event_ID) pairs: K_close=K_open+N_receive+N_customer_return+N_transfer_in-N_gross_customer_handover-N_transfer_out-N_supplier_return-N_condemn-N_confirmed_missing. Condemnation transfers goods to held waste; waste dispatch is not another goods subtraction. Failed external handovers remain original custody/responsibility records, not automatic waste. residual_count=observed_close-K_close; investigate both signs without forced correction. Q and goods stock are separate ledgers. Correct late acceptance revocation and actual historical numerator/fates in the original pool; retain zero-output cohorts. Q<=0 is unnormalizable, never erased. | original_ID; event_ID; physical_event_date; custody_from_ID; custody_to_ID; seal_status; EAN; branch_ID; counter_receipt_ID; merchant_transaction_type; actual_no_demo_plant_register; landlord_shared_absence_proof; zero_sale_cohort_register; direct_shared_exception_logs; pool_ID; configuration_ID; final_valid_counter_acceptance; acceptance_date; reversal_date; financial_only; physical_event_class; K_open; N_receive; N_customer_return; N_transfer_in; N_gross_customer_handover; N_transfer_out; N_supplier_return; N_condemn; N_confirmed_missing; observed_close; event_state; recipient_ID; exception_state | Q; K_close; residual_count |  |
| goods_background | failed_box | For every original supplier source keep one-hot S/F/T/O and W_original_x at manufacture/complete factory packing dispatch, and independent I_original_x from that dispatch to branch receiving. N_F=count(unique definitive F original_ID). failed_box=N_F/Q and its exact per-original background W_F_x/N_F expand W_F_x once. If exhaustive original-ID proof establishes N_F=0, omit the failed input and W_F_x/N_F branch BEFORE division. Unknown is not zero. S excludes W/I here; F includes W_F and separate I_F; T carries W/I to the named next owner; O remains provisional. Revised statuses replace all old W/I assignments across history. No environmental-vector split by component mass; whole original packing/device must retain the same owner, otherwise actual supplier component vectors and state-specific cards are required before completeness. Factory included base/filter/cable cannot reappear as extra new appliances. Any I bundled in W needs independently verified stage separation; unknown separation is incomplete. | original_ID; pool_ID; source_ID; source_version; supplier_BOM; packing_list; actual_factory_pack_hierarchy; master_carton_ID; observed_original_count; supplier_original_reference_unit; original_status; W_original_x; I_original_x; vector_unit_x; supplier_D; stage_scope; owner_ID; actual_assigned_quantity; assignment_level; applied_layers; original_dispatch_gate; branch_receiving_gate; component_owner_proof | N_F; W_F_x; I_F_x; failed_box | bosch-twk4p440gb |
| electricity | site_electricity | For each original disjoint circuit source s retain raw kWh E_s, initial/final registers, resets/replacements and actual interval. Exclusive modes are register-difference with reset corrections OR sum(mean_W*delta_seconds)/3600000, never both. First subdivide direct active devices, their idle/reserved intervals and fixed facility sources; reconcile compatible kWh sums to actual parent. Subtract a child only if that parent actually contains it. E_h=sum(E_exact_h)+sum(E_shared_device*d_device_h/sum_all(d_device))+sum(E_shared_floor*d_floor_h/sum_all(d_floor)). d_device=measured reserved physical-device seconds across all beneficiaries, including failed/empty reservations; d_floor=actual served floor polygon m2*seconds including closed/vacant periods. Direct-only or proved absent shared source omits the corresponding ratio before evaluation; positive shared sources require complete finite positive same-unit denominator. Convert only actual E_h: MJ=3.6*E_h. Keep supply mix/voltage/location and losses separate; no rating-times-hours default. | source_ID; source_version; E_s; meter_ID; mode; initial_register_kWh; final_register_kWh; reset_correction_kWh; replacement_record; interval_start; interval_end; mean_W; delta_seconds; parent_ID; contained_child_ID; circuit_stage_map; E_exact_h; E_shared_device; E_shared_floor; d_device_h; all_device_driver; d_floor_h; all_floor_driver; calibration_ID; supply_metadata; absent_shared_proof | E_h; site_electricity |  |
| asset_lifetime | asset_building; asset_rack; asset_counter; asset_light; asset_fan; asset_pos; asset_terminal; asset_printer; asset_router; asset_camera; asset_nvr; asset_meter; asset_powerlogger; asset_tape; asset_office | Apply capital_ownership independently to each actual homogeneous asset source, never sum different model/BOM vectors into one item. V_asset_x=(n_asset/D_asset)*B_asset_x is the actual complete original-asset source numerator before f_asset_h; source D and n have the SAME whole-object count unit. Historical corrections use the explicit old/new V_asset construction and full numerator replacement in capital_ownership, including n/D in both versions. asset_activity_h=sum(f_asset_h*n_asset). Every maintenance/replacement stage has actual event resources/part BOM and its own native D, with source-ID conservation; no second complete asset is manufactured on repair. Actual asset freight and treatment first form B_asset_x using transport_activity and waste_chain with their matched physical drivers, then the SAME all-history lifetime fraction once. Actual removed parts and terminal measured carriers are disjoint. Preserve every original pool record and corrections; expected lifespan is not measured retail exposure. | asset_ID; asset_model; asset_BOM; source_ID; source_version; B_asset_x; vector_unit_x; D_asset; n_asset; stage_scope; installation_events; maintenance_events; replacement_events; freight_sources; treatment_sources; geometry_polygons; inaccessible_polygons; building_floor_ID; finished_internal_wall_polygon; building_net_floor_m2; rack_ID; shelf_ID; shelf_net_loadable_polygon; shelf_void_polygon; fixed_unusable_shelf_polygon; shelf_net_reserved_area_m2; common_aisle_partition_map; source_exposure_basis; expected_lifetime_unit; history_actual_exposure_unit; geometry_measurement_record_ID; reserved_device_seconds; beneficiary_driver_map; vacant_reservations; FOV_map_version; e_asset_h; L_asset; lifetime_evidence; all_history_actual_exposure; prior_fractions; prior_vector_versions; asset_original_ID_set; n_asset_old; n_asset_new; D_asset_old; D_asset_new; B_asset_old_x; B_asset_new_x; source_version_old; source_version_new; asset_scope_old; asset_scope_new; old_exchange_unit; new_exchange_unit; unit_conversion_proof; f_asset_old_h; f_asset_new_h; prior_allocation_record_ID; original_object_count_correction_proof; final_retirement; terminal_carrier_net_kg; removed_part_ID; assignment_level; actual_assigned_quantity; applied_layers; direct_only_proof | f_asset_h; asset_activity_h; V_asset_x; V_asset_old_x; V_asset_new_x; delta_h_x; historical_replacement_records | ghg-allocation |
| first_use | paper_roll; carry_bag | Each original roll has actual measured full paper area A_roll from calibrated unwinding/length and width segment records, excluding core/wrap area; full source B includes their actual BOM. Freeze all beneficiary print reservations at procurement. first_printed_area and first_withdrawn_area are disjoint first-use original-portion classes: printing-first makes its later withdrawal QA only; cut/withdraw-first keeps source ownership on later printing. G_roll_h is cumulative uniquely identified first-use area owned by h plus pre-use loss area times the original frozen reservation-area share. Within a multi-line print job use measured disjoint line rectangles including failed blank lines; exclusive blank/cut outside those rectangles is assigned by all actual line reserved areas. Shared blank/cut is not allocated twice. G_bag_h counts actual distinct first-handed-over bags plus pre-use failed bags by frozen all-beneficiary reserved bag-count shares. Direct originals omit absent shared ratios. Sum_all(G_roll)<=A_roll and sum_all(G_bag)<=received_bags. Unused undamaged stock and supplier returns carry unassigned source; previously printed/used stock retains original ownership, never reacquires manufacture/inbound on withdrawal. Revisions replace histories. Physical source balances track cumulative unique final exports plus exclusive current unused/printed-WIP/reused/held-waste states, not repeated transitions. observed_accounted_area=sum(original_area_final_exports)+sum(original_area_current_states); bag_residual=sum(unique_bag_final_exports)+sum(bag_current_counts)-received_bags. residual_area=observed_accounted_area-original_available_area; investigate both signs, do not add residual to force closure. Whole source versus component vector modes are exclusive; no extra core/wrap manufacture when already inside original B. Freight enters the original source before the same first-use fraction; actual paper/bag waste treatment uses its own measured carrier event once. | consumable_source_ID; source_version; roll_ID; bag_ID; source_BOM; B_consumable_x; D_consumable; vector_unit_x; original_available_area; length_segments_m; width_segments_m; A_roll; received_bags; first_use_event_ID; owner_ID; pool_ID; first_printed_area; first_withdrawn_area; pre_use_loss_area; frozen_reservation_area_map; frozen_bag_reservation_map; line_rectangles; blank_cut_partition; first_handed_bags; pre_use_failed_bags; current_exclusive_state; cumulative_exports; original_area_final_exports; original_area_current_states; unique_bag_final_exports; bag_current_counts; uniformity_evidence; actual_measuring_asset_ID; observed_accounted_area; stock_transfer_ID; freight_sources; calibration_ID; direct_only_proof | G_roll_h; G_bag_h; residual_area; bag_residual; paper_roll; carry_bag |  |
| digital_services | network; payment; administration; capture; storage | Each native D_network/D_payment/D_admin/D_capture/D_storage is independent original ALL-owner provider activity, positive and complete. Never infer D from target q. q_network_h sums actual unique source connection h allocated by all actual reserved endpoint-connection seconds including failed/empty reservations. q_payment_h sums distinct attempts times within-basket measured processing-line seconds/sum_allline seconds; retain declined/repeated attempts. q_admin_h allocates measured staff h by active task seconds and separately frozen idle staff reservation seconds, reconciling pools before summation. q_capture_h sums actual original frames n_frame times their frozen disjoint FOV beneficiary m2*covered_s share; direct and shared frame_ID sets are disjoint, a whole frame is not repeated per SKU. Actual source production z_capture_x uses its own original D_capture=count(all original frame_ID), never future storage attribution. retention_h=(retention_end-retention_start) in measured hours for each immutable object version. q_storage_h uses actual original bytes*retention_h/1000000000 with the original capture-owner map; aggregate storage source amounts allocate by complete matching byte*h map once, direct assigned extents skip only applied layers. GB is decimal, GiB=1073741824 bytes. Native vector B/D restores correctly, with exact FINAL_OWNER resource amounts retained even q_h=0. Capture and storage source/stages are disjoint; remote provider assets/energy remain; local camera/NVR/CPE/power overlap requires exact source-stage evidence. Direct-only/evidenced absent shared sets omit ratios; positive sets require known finite positive complete all-owner denominators. | source_ID; source_version; stage_scope; independent_original_D_proof; all_owner_native_activity_map; D_network; D_payment; D_admin; D_capture; D_storage; B_digital_x; vector_unit_x; actual_source_activity; native_activity_unit; connection_ID; connection_start; connection_end; all_endpoint_reserved_seconds; target_endpoint_reserved_seconds; attempt_ID; basket_line_seconds_map; staff_active_task_seconds_map; staff_idle_reservation_seconds_map; frame_ID; n_frame; FOV_polygons; FOV_coverage_seconds; frozen_capture_owner_map; capture_source_ID; storage_source_ID; object_version_ID; bytes; retention_start; retention_end; retention_h; all_byte_time_map; assignment_level; actual_assigned_quantity; applied_layers; exact_owner_stage_map; direct_only_proof | q_network_h; q_payment_h; q_admin_h; q_capture_h; q_storage_h |  |
| bounded_jobs | cleaning; visual_qa | Apply job_ownership to each actual contract/job. Cleaning native activity is frozen positive booked reserved surface m2, surveyed as complete nonoverlapping actual floor/counter polygons at booking; cleaned/completed m2 is independent outcome QA, never D. q_clean_h includes target-direct reservations plus unassigned shared reservations by the frozen all-beneficiary map. Whole cleaning B must evidence all actual travel/setup/aborted/unused stages; actual cleaner/formulation/container BOM, water input and whole effluent/wipe carriers, mop/bucket/cloth/device lifecycle, operational energy, maintenance, freight and actual treatment, with all units/native D and exact local overlap IDs. QA native activity is the distinct original qa_case_ID admitted from the earlier actual request_received_at or reservation_at. D_job=count(ALL direct-owner original cases plus all unassigned original cases) is independently evidenced from the complete source case register, including later cancellation before execution; it is never target count or executed/success count. q_qa_h=count(target-direct original cases)+unassigned_native_activity*target_reserved_processing_seconds/all_reserved_processing_seconds. Later attempt_ID records remain subattempts of the same original case; create a new case only from a separately authorized new request/reservation with its own original case ID, excluding stages already owned by the earlier case. Retain actual application handling, booking, cancellation, preparation, no-result, refused, aborted and repeated-subattempt resources, including zero executed or successful attempts. QA B includes actual staff, visual/barcode devices, calibration, travel and consumables at their exact stages; no generic success factor. This unopened non-powered route requires no sacrificial physical sample exit. A real discard decision transfers the actual original goods to held waste through N_condemn/condemned_kg once and then only its real dispatch D_j; QA status alone is not F, Waste or dispatch. Physical QA handover, destruction or opening beyond this route is not applicable here and requires a specific state/process extension before completeness, never another qualified unopened service. Do not open sale boxes to invent BOM measurements. If exact source/stage/package evidence cannot verify a complete real job, completeness is blocked until actual named disjoint physical cards are authored and synced, never invent an existing full-service supplier. Transport/treatment/capital retained inside B follow their fixed physical methods once. | job_ID; contract_ID; job_type; source_ID; source_version; D_job; all_owner_native_activity_map; independent_original_D_proof; target_direct_activity; unassigned_native_activity; frozen_surface_reservation_map; booked_surface_polygons; booked_reserved_surface_m2; completed_surface_m2; qa_case_ID; request_received_at; reservation_at; case_start_at; cancellation_at; case_status; all_original_case_register; new_case_authorization_ID; prior_case_ID; subattempt_stage_owner_map; attempt_ID; target_reserved_processing_seconds; all_reserved_processing_seconds; actual_executed_stages; failed_stage_records; actual_BOM; B_job_all; B_job_unassigned; B_job_exact_h; exact_owner_stage_map; vector_unit_x; cleaning_water_m3; effluent_carrier_kg; formulation_source_kg; wipe_carrier_kg; device_lifecycle_sources; calibration_ID; freight_sources; treatment_sources; qa_condemn_original_ID; qa_condemn_decision_ID; actual_goods_to_held_event_ID; no_physical_sample_exit_proof; assignment_level; actual_assigned_quantity; applied_layers; absent_shared_proof | q_clean_h; q_qa_h; B_job_h | ghg-allocation |
| transport_activity | freight_loaded; freight_empty; freight_idle | Choose and retain actual segment mode. Loaded native activity is measured payload_t*distance_km with actual mass-capacity eligibility; empty native activity is actual vehicle*km; powered stationary idle is actual vehicle*h, never zero t*km. payload_kg=payload_gross_kg-payload_tare_kg. Provider original D_mode is independent full source native activity with matching disjoint B_mode_x. Starting at actual evidenced assignment level SOURCE/CONSIGNMENT/CARRIER/FINAL_OWNER, use the actual assigned activity amount, not whole source with a factor omitted. For every unapplied source-to-consignment-to-event-to-original-purpose-owner layer l use the SAME mode-matching driver: loaded=actual matching payload_kg*segment_km; empty=predeparture frozen causal reserved mass-capacity_kg*empty_km; idle=the corresponding reserved mass-capacity_kg*powered_idle_h. At each layer multiply d_target_l/sum_allbeneficiaries(d_l), preserving failed/unused reservations and finite positive complete denominators. Final native target sums are T_loaded_h/T_empty_h/T_idle_h; actual provider B/D remains separate from those drivers. Direct-only paths skip proved absent ratios. Include all actual aborted/reverse routes; keep source/consignment/owner/version proof. Current F status selects original inbound I_F; it never rewrites historical reverse/service-event owner maps. Asset/consumable/job freight stops at its original source numerator before its single own lifetime/first-use/job ownership; do not add it again to these retail cards. If any provider already includes the observed empty/idle stage, prove exact source-stage exclusion from separate card; unknown coverage is incomplete. Non-mass-capacity route needs a separately authored reviewed matching driver, not a silent switch. Establish mass_capacity_eligibility from the actual vehicle technical payload plate/certificate, licensed gross/axle limits and independently calibrated contemporaneous operating tare including crew, fuel and vehicle equipment but excluding all cargo/its packaging. Check actual laden gross and axle loading/placement against all applicable limits. allowed_payload_kg=min(technical_payload_limit_kg,licensed_gross_limit_kg-actual_vehicle_operating_tare_kg,qualified_axle_payload_allowance_kg); the axle allowance requires actual measured axle tare/loading and the frozen placement plan. Prove mass is the binding capacity for this original route using actual cargo dimensions/volume and usable load-space/placement records, not a label. Before departure freeze a complete independent ALL-owner original reservation map of actual reserved net cargo kg, measured from each original reserved shipping parcel gross minus external weighing-container tare with IDs/calibration; cargo factory packaging and real allocated shipping/pallet portions remain cargo, never tare. Retain failed/cancelled/unused original reservations and every lower-layer parcel/owner partition; sums reconcile to original reserved kg and physical loaded gross/tare. No catalogue0.9/1.2kg, nominal capacity or back-solved share. payload_t=payload_kg/1000 exactly, so loaded t*km=(payload_kg/1000)*segment_km; all lower loaded drivers remain kg*km and match the same actual portions/route. | source_ID; source_version; trip_ID; segment_ID; mode; consignment_ID; carrier_ID; event_ID; original_owner_ID; pool_ID; purpose; original_inbound_ID; D_mode; B_mode_x; vector_unit_x; actual_source_activity; actual_assigned_quantity; assignment_level; applied_layers; payload_gross_kg; payload_tare_kg; payload_kg; segment_km; empty_km; powered_idle_h; frozen_reserved_capacity_kg_map; all_layer_payload_distance_maps; all_layer_empty_capacity_distance_maps; all_layer_idle_capacity_time_maps; mass_capacity_eligibility; vehicle_ID; technical_payload_limit_kg; vehicle_technical_payload_original; licensed_gross_limit_kg; legal_axle_limit_map_kg; actual_vehicle_operating_tare_kg; actual_vehicle_tare_axle_map_kg; actual_laden_gross_kg; actual_laden_axle_map_kg; qualified_axle_payload_allowance_kg; qualified_loading_plan_original; actual_cargo_dimensions_volume_map; usable_loadspace_geometry; all_original_reservation_IDs; reserved_parcel_gross_kg; reserved_external_container_tare_kg; reserved_net_cargo_kg; reservation_scale_calibration_ID; source_reserved_mass_kg; all_reservation_owner_mass_map; departure_freeze_time; failed_reservation_records; route_clock_records; weighing_calibration_ID; distance_clock_calibration_ID; provider_covered_stages; exact_overlap_exclusions; direct_only_proof | T_loaded_h; T_empty_h; T_idle_h; I_F_x |  |
| waste_chain | waste_weee; waste_pack; treat_weee; treat_pack; partial_weee; partial_pack | For each typed carrier j record actual gross-tare dispatch D_j and independent receiver gross-tare R_j. W_hold_close=W_hold_open+condemned_kg+returned_waste_kg+held_state_change_kg-D_j-recovered_transfer_kg-confirmed_missing_waste_kg; actual internal condemnation appears once and actual dispatch is not corrected again by this QA balance. signed_residual_kg=observed_held_close-W_hold_close. For each retained same physical original portion and each event-free interval record independent held_start_gross_kg/held_start_external_tare_kg at held_start_at and held_end_gross_kg/held_end_external_tare_kg at held_end_at, with actual scale and clock calibration IDs, portion identity and independent proof of no additions/removals/sampling/transfers. Endpoint tare is only the external weighing container; original appliance components and original carrier packaging remain in net carrier mass. held_state_change_kg=sum((held_end_gross_kg-held_end_external_tare_kg)-(held_start_gross_kg-held_start_external_tare_kg)) over a complete mutually exclusive portion/interval partition of the retained stock. Separate actual events split intervals at independently observed endpoints; never infer change from closure or an unexplained mass residual. Independently measure aggregate closing stock and set observed_held_close=independent_aggregate_close_kg; missing endpoint/identity/event-free/coverage proof stays incomplete. A measured retained mass change is a stock change, not inferred air emission, water flow or new original manufacture; inadmissible changed carrier states still require a specifically authored state before completeness. Match every unique ORIGINAL PRE-TREATMENT portion_ID to completed treatment proof, deriving U_j only from actual complete portions; reprocessing the same portion does not create another original U. Dispatch/receiver changes and returned wet/altered states require actual state records and matching distinct carrier definition; neither a paper return nor financial reversal creates a movement. Native full-treatment D_full_U_kg is independently evidenced total unique completed original intake kg; native partial D_partial_h is independently measured all-source actually executed partial/handling h. They are never dispatched/received kg or target activity. z_full_x=B_full_x/D_full_U_kg and z_partial_x=B_partial_x/D_partial_h match those original source scopes. Apply waste_ownership to derive actual D_weee_h/D_pack_h, U_weee_h/U_pack_h and H_weee_h/H_pack_h. Waste outputs are physical chain transfers linked to actual full/partial treatment; characterize this actual chain once, not a second hypothetical treatment on the waste flow. Never apply a successful-treatment factor to mere received R. Actual WEEE must be the whole defined kettle with base/filter/cable, no separately duplicated contained metals or internal parts; whole packaging mixed carrier needs signed acceptance of actual cardboard/plastic/paper/bag constituents and state, not an assumed recycling credit. Stock at cutoff remains custody QA rather than a new period Product output. | carrier_ID; consignment_ID; event_ID; portion_ID; original_owner_ID; pool_ID; source_ID; source_version; carrier_state; actual_constituents; signed_receiver_acceptance; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; W_hold_open; condemned_kg; returned_waste_kg; recovered_transfer_kg; confirmed_missing_waste_kg; observed_held_close; retained_portion_ID; held_interval_ID; held_start_at; held_end_at; held_start_gross_kg; held_start_external_tare_kg; held_end_gross_kg; held_end_external_tare_kg; endpoint_scale_ID; endpoint_scale_calibration_ID; endpoint_clock_calibration_ID; no_add_remove_sample_transfer_proof; event_free_endpoint_proof; retained_complete_interval_partition; independent_aggregate_close_kg; completion_proof; completed_original_intake_kg; actual_handling_h; partial_stage_portion_mass_time_series; partial_stage_ID; partial_entry_timestamp; partial_exit_timestamp; partial_timestamp; partial_interval_partition; partial_interval_coverage_proof; partial_gross_kg_i; partial_external_tare_kg_i; partial_gross_kg_next; partial_external_tare_kg_next; partial_dt_s_i; original_partial_integral_unit; original_partial_integral_value; load_change_records; independent_response_cadence_validation; sample_clock_records; sampling_cadence; gaps; calibration_ID; D_full_U_kg; D_partial_h; B_full_x; B_partial_x; original_carrier_owner_map; vector_unit_x; all_completed_U_maps; all_partial_mass_residence_maps; assignment_level; actual_assigned_quantity; applied_layers; exact_overlap_exclusions; direct_only_proof | D_weee_h; D_pack_h; U_weee_h; U_pack_h; H_weee_h; H_pack_h; held_state_change_kg; A_partial_kg_s; W_hold_close; signed_residual_kg |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | all inventory rows | Bind each unverified row only after actual original public-state UUID/name/type/state/property/unit/compartment read and matching byte-integrity receipt. A similar name or prior review is insufficient. Obtain actual supplier/site/lot/BOM and matching complete background before a dataset is complete; candidate methodology is not scientific approval. | Per-row original response/receipt/hash; actual supplier stage inventory and contract |
| coverage | all inventory rows | Prove process presence/absence for the entire prospective pool including zero-sales, idle, closed, failed, returned and repeated events. Missing/unknown is incomplete, never zero or omitted. Branch actual sealed stock/counter acceptance is required; catalogues, nominal ratings and online preorder do not prove field quantity or route. | Complete event/source register, exceptions, temporal coverage and denominator closure |
| measure | all inventory rows | Record actual units, calibration certificates/IDs, clock synchronization, reset/replacement and observation uncertainties. Distinguish direct readings, provider original totals and already-normalized modules. No invented defaults/ranges or closing residual as measurement. Independent study instruments have the declared separate purpose only. | Original readings/time series, calibration and explicit gaps/uncertainty budgets |
| conservation | all inventory rows | Verify disjoint actual original extents, complete all-owner same-unit driver maps, independent positive native D, no second target attribution and one final Q. Direct-only and evidenced absent shared sets omit undefined ratios; unknown maps block completion. Reconcile cumulative asset fractions and all historical replacement versions, original goods/consumable stocks and independent D/R/U gates without forced balancing. | Source/vector/owner matrix, independent inventories and all-history correction ledger |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| valid_reference | retail_service | Q must be finite positive, final-valid distinct original service count; validate all required qualifiers and same unopened exact GB configuration. Preserve failed/zero-output cohorts and late changes. Without Q, report unnormalizable raw inventory and do not publish a unit service. |  |
| valid_methods | all inventory rows | Every actual card has one process, direction/type/state, actual property/unit and compatible method/protocol/raw inputs. Require complete source/current original scope, independent native D and matched physical source/owner maps before calculation; unknowns fail completeness. Exact-owner source amounts are actual assigned quantities, not source totals with a multiplier deleted. Confirm source B conservation and per-row final reference_flow basis. |  |
| valid_chain | waste_weee; waste_pack; treat_weee; treat_pack; partial_weee; partial_pack | Require signed actual carrier/receiver acceptance, independent R and unique completed U matching the actual provider, plus all failed handling/transport. Do not fabricate full treatment from dispatch or a recycling destination. Whole containers/devices and contained constituents must not duplicate. Unknown receiver, fate, changing state or source coverage stays incomplete. |  |
| valid_language | all inventory rows | Before candidate handoff independently read every bilingual card/rule/protocol/calculation/source and actual parsed fields. Preserve identical IDs, variables, directions/types, units, scope/negation, original D and once-Q meaning. Nonempty translated cells alone do not prove alignment or scientific review. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Incremental retail-service component per final-valid specified service |
| allowed_use | Qualified identical configuration/channel with complete original source and foreground evidence |
| excluded_use | Full kettle product footprint without separately adding S GOODS background once; generic appliance/parts retail; online/delivery/repair/open-box service |
| required_metadata | All required qualifiers, pool/cohort and correction versions, original supplier/provider native D/B and exact assignment maps |
| required_quality_disclosure | Actual coverage, original measured units/uncertainty/gaps, unbound identities, scientific review pending and no field data claimed by this PCR |
| update_trigger | Configuration/BOM/channel/gate/source-stage change, late acceptance/fate, calibration/lifetime or provider-vector correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62244 | official_guidance | UNSD CPC Version3.0, 62244 explanatory note and group448 breakdown. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62244 ; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/448 | Specialized-store trade in domestic appliances/parts is the leaf scope; exact kettle-box service is narrower. No field inventory or quantity. |
| bosch-twk4p440gb | handbook | Bosch TWK4P440GB official UK product page and manufacturer specification sheet, p1 Technical Data. https://www.bosch-home.co.uk/en/product/kitchen-tools/kettles/TWK4P440GB ; https://media3.bosch-home.com/Documents/specsheet/en-GB/TWK4P440GB.pdf | Exact model/EAN, 1.7L mains kettle, GB plug and original base/filter/cable configuration. Manufacturer nominal dimensions/mass/power/packing counts are specifications only, not actual retail electricity, payload, lifetime or Q; actual complete BOM/packing still required. |
| joe-graham-route | handbook | Joe Graham & Son Ltd, exact product listing TWK4P440GB and About Us showroom sections. https://www.joegraham.co.uk/bosch-twk4p440gb-silver-250832 ; https://www.joegraham.co.uk/about-us | First-party example of specialized appliance retailer and physical Luton showroom plus exact model listing. The listing says preorder; this does not prove site stock, branch purchase, actual device configuration or no-demo conditions. Actual in-person route requires branch event evidence. |
| ghg-allocation | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), Chapter9, printed p63 / PDF p65, Tables9.1/9.2. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision/physical-allocation consistency principles only. The PCR fixes the actual drivers and responsibility methods; no mandated numeric factor or complete-standard conformity claim. |
