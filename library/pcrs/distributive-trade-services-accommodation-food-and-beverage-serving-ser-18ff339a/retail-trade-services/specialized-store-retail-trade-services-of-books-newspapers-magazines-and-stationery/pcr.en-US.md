---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Specialized physical-bookshop retail of new complete unwrapped literary-novel paperbacks

## 1. Scope and Applicability

This candidate methodology covers new complete printed literary-novel paperbacks with flexible printed covers and bound text blocks, no individual retail wrapping, specialist physical-bookshop counter retail under the supported scope_gate and class_scope rules. Title, author, publisher, ISBN/edition/printing/date, language, collation/page count, dimensions, paper/inks/coatings/adhesives/thread/inserts and binding route are actual g fields. No specific title/publisher/year/192pages/ISBN requirement. Resolve actual supplier/copyright/collation conflicts; case176-vs192 pages is not a universal page count. One complete book is one service, never pages or paper kg; browsing and card-payment route remain under existing methods. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery |
| classification_refs | CPC3.0:62251; narrower |
| covered_products | new complete printed literary-novel paperbacks with flexible printed covers and bound text blocks, no individual retail wrapping, specialist physical-bookshop counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate |
| excluded_products | Other binding/product routes, wrapped or used books, newspapers/magazines/stationery/pens/ebooks; wholesale/online/delivery under route_exclusions |
| representative_product | Penguin Modern Classics The Great Gatsby; ISBN9780141182636; publisher27-Feb-2025/192pages; actual printing requires field admission; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Supplier dispatch, bookshop receipt/inspection, shelving/browsing, counter handover and acceptance/reverse corrections; printing/binding manufacture follows goods_boundary |
| market_state | New complete paperback; damaged return, discard and externally held states separately recorded |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized physical-bookshop retail service for the specified complete printing |
| How much | One service for one distinct finally valid accepted original book |
| How well | Actual ISBN/printing/collation/complete cover and binding; qualified original customer acceptance and edition evidence |
| How long or cycle | Prospectively frozen original-pool receipt through final acceptance/reverse responsibility cycle; late correction revises original pool |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized bookshop retail service for one accepted complete literary-novel paperback |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual assigned ISBN where present and printing/colophon proof; Actual complete collation/page count and full book BOM; Specialized physical shop and counter route; Original book IDs and pool version; Final acceptance and Q; S/F/T/O and recipient continuation; Original W and independent inbound I; All actual shared beneficiaries; Serving-plant absence admission proof; Native provider B and D scope; Asset lifetime and historical corrections; Uncertainty and unbound identities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | retail_service | Number of items | Item(s) | Q is final-valid distinct original count; every final card amount and basis.kind is reference_flow. Intermediate raw count/kg ledgers are independent; nominal mass never converts count. |
| energy_conversion | shop_electricity | Net calorific value | MJ | E_MJ=3.6*E_kWh; electricity_partition. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual original-book supplier-dispatch sources and independent logistics, with independent physical state at shop receipt |
| starting_condition_role | Declared gates for incremental retail service, not a whole-book lifecycle conclusion |
| product_classification_scope | Admitted literary-novel paperback class within printed-book group322 and CPC3.0 62251; narrower |
| recursive_input_rule | Do not recurse same-category retail service as original-book manufacture; original production W and I follow goods_boundary |
| upstream_dataset_requirement | Original B/D matched to complete object constituents/state and actual native reference denominator; unknown is incomplete |
| disclosure | Disclose actual printing admission, gates/scope, original pool/version, all beneficiaries, exclusions, unresolved identities and author method choices; no field-data or scientific approval claim |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | Admit original new complete unwrapped printed literary-novel paperbacks at actual specialized physical bookshops: shelf selection/browsing, in-person card-payment counter transaction and customer handover. Title/publisher/year/ISBN/page count are actual configuration fields, not Penguin/Gatsby2025/192page gates. Verify actual edition/printing line/lot, copyright/collation, binding/text block/printed flexible cover, paper/inks/coatings/adhesives and actual thread/inserts BOM plus proven absence of individual retail wrap. The publisher/shop examples prove marketed books/channels only; resolve their176-vs192page conflict against actual lot documents rather than prescribing either value for other books. No nominal dimensions/page count/web mass is measured mass, paper gsm conversion, source activity or impact fraction. Other product/binding, wrapped/used, ebook/periodical/stationery, wholesale/online/delivery routes remain excluded. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | un-62251; penguin-gatsby; wells-gatsby; wells-about |
| class_scope | all inventory rows | Reusable class: new complete printed literary-novel paperbacks with flexible printed covers and bound text blocks, no individual retail wrapping, specialist physical-bookshop counter retail. Title, author, publisher, ISBN/edition/printing/date, language, collation/page count, dimensions, paper/inks/coatings/adhesives/thread/inserts and binding route are actual g fields. No specific title/publisher/year/192pages/ISBN requirement. Resolve actual supplier/copyright/collation conflicts; case176-vs192 pages is not a universal page count. One complete book is one service, never pages or paper kg; browsing and card-payment route remain under existing methods. Define homogeneous configuration g before collection by publisher/manufacturer/site/region, actual title/language/edition/printing/lot and assigned ISBN where present, physical colophon and full collation, paper/cover/ink/coating/adhesive/thread/insert BOM and binding route, unwrapped state, independently measured book dimensions/mass and complete-book acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-62251; penguin-gatsby; wells-gatsby; wells-about |
| route_exclusions | all inventory rows | Exclude newspapers, periodicals, stationery, writing pens, ebooks, other physical product/binding routes, used books, wholesale, non-specialized stores, online-order fulfilment, delivery to customers, cash-payment events, individually wrapped retail books, rebinding/repair, gift wrap and added shopping bags. Master cartons and kraft cushioning are separately tracked; any polymer wrapping or other material requires named matching cards and methods before completeness. Browsing without permanent appropriation retains the same original_ID; a permanently retained reading/display copy is outside this route and must not be charged F plus a new asset. No sale is inferred from opening, browsing, payment or customer retention alone. | un-62251 |
| plant_gate | all inventory rows | The admitted shop has no serving heating/cooling plant, purchased heat/cold, combustion or refrigerant equipment. Obtain full-period facility/landlord/shared/leased/temporary/standby evidence for every served area and open/closed/idle/maintenance interval. General lighting, nonconditioned fan and named IT remain included. Presence requires a new reviewed route with concrete fuel, heat, refrigerant and external-medium methods; complete proved absence omits only that absent source; unknown blocks completeness. Local-only CCTV is allowed; remote security/capture/storage services are excluded unless separately authored with complete actual contracts and methods. This is an applicability condition, not a claim that P&G Wells premises satisfy it. |  |
| goods_boundary | failed_book_original; retail_service | Incremental RETAIL begins at actual supplier dispatch for its disjoint attributable logistics and at store receipt for custody; whole-book manufacture W at supplier dispatch is included only for final F originals, via failed_book_original. W includes all actual original book constituents and production stages but no separately tracked master carton/kraft, final inbound I or retail work. Whole-source and component-vector modes are exclusive with source/stage conservation. S belongs to a separately declared downstream GOODS system; T transfers the unchanged original responsibility only with recipient continuation; O remains pending. S+F+T+O=1 for each original source. Incoming and reverse service resources retain their actual historical event purpose; later fate does not rewrite them. Independent F inbound I is mandatory and cannot be inferred from W. If W bundles I, separate verified stages and count each once; unknown separation is incomplete. | ghg-product |
| complete_sources | all inventory rows | Each actual row remains unverified until object/state/property/unit, complete native provider B_x and positive independent D, actual activity, original source/event/stage/owner/pool/version and overlap proof exist. Remote provider capital/energy is retained. Named support activities may remain one bounded original service only with actual full scope and stage records; this PCR does not assert an existing supplier or invent a contract. Proved absence omits only that actual absent exchange and undefined absent ratios; unknown is never zero. All observed additional exchanges need named bilingual cards and protocols before a complete dataset. Dedicated incremental LCA-research instruments are excluded only by a prospectively fixed separate research purpose; actual routine trade/inspection devices remain covered by named assets or proven exact-contained sources. At prospective protocol freeze, instruments already serving ordinary retail/QA are included. Exclusion applies only while an instrument has an actually prospectively fixed and continuously separate incremental LCA-study purpose and activity boundary, supported by retained original purpose/time/object evidence. If ordinary retail/QA or mixed use actually begins later, record its true first use and every actual purpose interval and all beneficiaries; assign those actual resources under asset_lifetime, asset_exposure, electricity_partition and the applicable source/transport/treatment rules. Preserve the original source identity and complete lifetime history, including genuine research periods; actual purpose change does not erase earlier resources or restart manufacture. Never retrospectively relabel the original purpose to reduce burden, and never perpetually exclude ordinary use because of its initial research label. If newly ordinary use involves an object not already named, include it under an actually matching complete named object/scope/measurement method or add its concrete named extension before dataset completeness; do not automatically add unrelated research instruments to this retail route. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| stock | Edition verification and book custody | required | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | Receipt, shelving, browsing, checkout and acceptance/reverse history | per reference flow; native raw activities independently collected |
| operation | Shop electricity | conditional | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | Disjoint measured local operating electricity | per reference flow; native raw activities independently collected |
| materials | Carton, cushioning paper, thermal receipt paper, roll core and wrapper | conditional | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | Original material-source ownership and complete original roll-core/wrapper lifecycle | per reference flow; native raw activities independently collected |
| assets | Identified retail physical assets | conditional | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | Complete physical-object lifecycle excluding independently counted operation | per reference flow; native raw activities independently collected |
| support | Bounded retail support activities | conditional | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | Independently evidenced original activities and executed source stages | per reference flow; native raw activities independently collected |
| transport | Actual road logistics | conditional | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | All observed loaded, empty and powered-idle movements | per reference flow; native raw activities independently collected |
| residual | Book and packaging residual management | conditional | Include actual presence by named methods; omit only completely proved absent items; unknown is incomplete | Actual carriers, receiver gates and disjoint treatment stages | per reference flow; native raw activities independently collected |

### Process: Edition verification and book custody (`stock`)

#### Inputs

##### Product flows

###### Original complete literary-novel paperback at supplier dispatch (`failed_book_original`)

Only originals whose final source responsibility is F enter this production input; a current wet waste mass never substitutes for the original book count or supplier vector.

- Selected flow: Original complete literary-novel paperback at supplier dispatch
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: penguin-gatsby

#### Outputs

##### Product flows

###### Specialized bookshop retail service for one accepted complete literary-novel paperback (`retail_service`)

One finally valid accepted service for the specified whole edition, after original-ID acceptance revisions. Physical return, quarantine and financial adjustment are independent events.

- Selected flow: Specialized bookshop retail service for one accepted complete literary-novel paperback
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_stock`
- Sources: ghg-product

### Process: Shop electricity (`operation`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`shop_electricity`)

Metered local electricity at point of use; provider, voltage and region require actual matching background. The identity alone supplies no energy quantity or LCI.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_MJ / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources:

### Process: Carton, cushioning paper, thermal receipt paper, roll core and wrapper (`materials`)

#### Inputs

##### Product flows

###### Corrugated fibreboard master carton at original dispatch (`corrugated_carton`)

The complete actual carton includes its original adhesives and printing; incoming whole-book source scope must exclude this separately represented carton.

- Selected flow: Corrugated fibreboard master carton at original dispatch
- Flow property / unit: Mass / kg
- Amount rule: G_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources:

###### Kraft paper cushioning at original dispatch (`kraft_cushion`)

Actual original cushioning paper, excluding the master carton. Reuse creates no second production input.

- Selected flow: Kraft paper cushioning at original dispatch
- Flow property / unit: Mass / kg
- Amount rule: G_kraft / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources:

###### Unprinted thermal receipt paper at original dispatch (`receipt_paper`)

Actual net paper includes its coating, excludes core and transport wrapping; used paper carries original-source responsibility across periods.

- Selected flow: Unprinted thermal receipt paper at original dispatch
- Flow property / unit: Mass / kg
- Amount rule: G_receipt / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources:

###### Complete original receipt-roll core lifecycle (`receipt_roll_core`)

One identified complete actual roll core, if present, with full BOM/native count source and all actual manufacture, inbound, handling and terminal stages; independent paper input excludes it.

- Selected flow: Complete original receipt-roll core lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: C_core / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources:

###### Complete original receipt-roll outer-wrapper lifecycle (`receipt_roll_wrapper`)

One physically complete identified original outer wrapper, if present; actual complete material/additive/closure BOM and native count vector are required, never a guessed pure-polymer kg flow.

- Selected flow: Complete original receipt-roll outer-wrapper lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: C_wrapper / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources:

### Process: Identified retail physical assets (`assets`)

#### Inputs

##### Product flows

###### Complete shop building structure (`shop_structure`)

Actual structural shell, internal finishes and fixed sanitary plumbing; excludes separately named racks, counter, lamps, fan, electronics, cleaning equipment and all operational utilities. Demolition means actual demolition-material carriers within its lifecycle source.

- Selected flow: Complete shop building structure
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_shop_structure / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete book shelving rack (`book_rack`)

One identified assembled rack with every shelf, support and finish; count whole object, never nominal wood kg.

- Selected flow: Complete book shelving rack
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_book_rack / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete checkout counter (`checkout_counter`)

One identified counter including actual worktop and frame; excludes electronics mounted on it.

- Selected flow: Complete checkout counter
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_checkout_counter / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete shop lighting fixture (`lighting_fixture`)

One actual luminaire with contained light source, driver and mounting; operating electricity belongs to shop_electricity.

- Selected flow: Complete shop lighting fixture
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_lighting_fixture / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete nonconditioned ventilation fan (`ventilation_fan`)

One actual fan and its integral motor/control; heating and cooling plant are outside the admitted route, not hidden in this object.

- Selected flow: Complete nonconditioned ventilation fan
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_ventilation_fan / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete point-of-sale computer (`pos_computer`)

Actual computer and integral display/power supply; excludes independently identified payment terminal, scanner and printer.

- Selected flow: Complete point-of-sale computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_pos_computer / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete payment terminal (`payment_terminal`)

One identified payment device including contained battery if fitted, charger and actual necessary integral components.

- Selected flow: Complete payment terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment_terminal / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete ISBN barcode scanner (`barcode_scanner`)

One identified complete scanner and its actual connection/power components.

- Selected flow: Complete ISBN barcode scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_barcode_scanner / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete thermal receipt printer (`receipt_printer`)

One actual printer including spindle and cutter; receipt-paper consumption and operation are excluded from its lifecycle vector.

- Selected flow: Complete thermal receipt printer
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_receipt_printer / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete shop router and network termination device (`network_router`)

One evidenced integrated device with actual power supply; a separate modem is a distinct actual object, with its own asset record, not an assumed contained component.

- Selected flow: Complete shop router and network termination device
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_network_router / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete separate network modem (`network_modem`)

An actual separately identified modem/termination object only when not physically contained in the router source; include its full housing/electronics/power and one independent lifetime record.

- Selected flow: Complete separate network modem
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_network_modem / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete local CCTV camera (`cctv_camera`)

One actual local-only camera with contained optics, electronics, mount and power components; no cloud-capture or cloud-retention source is admitted.

- Selected flow: Complete local CCTV camera
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_cctv_camera / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete local CCTV recorder (`cctv_recorder`)

One actual recorder including its evidenced disk and power supply; local storage operation is separately metered electricity.

- Selected flow: Complete local CCTV recorder
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_cctv_recorder / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete routine trade or waste balance (`routine_balance`)

An actual routine site balance if used for receipt or residual QA, including platform, display and power supply; its tare removal never removes its lifecycle.

- Selected flow: Complete routine trade or waste balance
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_routine_balance / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete reusable book-waste collection bin (`waste_bin`)

One actual container with body, lid and integral handles; a removable disposable liner is outside this route unless expressly inside the complete cleaning source.

- Selected flow: Complete reusable book-waste collection bin
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_waste_bin / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

### Process: Bounded retail support activities (`support`)

#### Inputs

##### Product flows

###### Shop internet connection service (`internet_access`)

Actual unique endpoint connection intervals; provider remote capital and energy remain included; local router operation is excluded.

- Selected flow: Shop internet connection service
- Flow property / unit: Time / h
- Amount rule: H_net / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_internet_access`
- Sources:

###### Basket payment authorization original request (`payment_authorization`)

One original authorization request begins at first resource reservation or application, including refused, cancelled and repeated child attempts.

- Selected flow: Basket payment authorization original request
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_payment / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment_authorization`
- Sources:

###### Book stock and accounts administration original task (`retail_administration`)

A traceable original stocking or reconciliation request, including actual failed/reserved processing; unrelated payment or collation work is excluded.

- Selected flow: Book stock and accounts administration original task
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_admin / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail_administration`
- Sources:

###### ISBN collation and binding inspection original task (`book_inspection`)

One original receipt/return inspection request, independently counted before specimen movement or success; outsourced or self-provided sources need the same complete executed-stage evidence.

- Selected flow: ISBN collation and binding inspection original task
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_qa / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_book_inspection`
- Sources:

###### Shelf-price label printing original task (`label_printing`)

One original homogeneous shelf-label job includes actual paper, ink/toner, device lifecycle, operation, setup failures and its own residual treatment; these sources are not counted again as free-standing material or assets.

- Selected flow: Shelf-price label printing original task
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_label / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_label_printing`
- Sources:

###### Reserved shop-floor cleaning service (`floor_cleaning`)

Actual positive originally reserved contract surface area, not successful cleaned area; all actual booking, travel, setup, aborted work, tools, formulation, water and effluent stages require complete original evidence.

- Selected flow: Reserved shop-floor cleaning service
- Flow property / unit: Area / m2
- Amount rule: M_clean / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_floor_cleaning`
- Sources:

###### Sanitary facility access original occasion (`sanitary_access`)

A unique original facility access occasion including its reserved/performed supply, drainage and sanitary-cleaning source; building plumbing manufacture remains with shop_structure.

- Selected flow: Sanitary facility access original occasion
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_sanitary / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sanitary_access`
- Sources:

### Process: Actual road logistics (`transport`)

#### Inputs

##### Product flows

###### Loaded road freight carriage (`loaded_road`)

Actual mass-distance activity for eligible mass-constrained loaded segments; whole original source/provider units remain independent.

- Selected flow: Loaded road freight carriage
- Flow property / unit: Transport activity / t*km
- Amount rule: T_loaded / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources:

###### Empty road freight vehicle travel (`empty_road`)

Actual empty vehicle distance remains nonzero and follows frozen original causal capacity-distance reservations.

- Selected flow: Empty road freight vehicle travel
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: T_empty / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources:

###### Powered stationary road freight vehicle idling (`idle_road`)

Actual powered stationary duration follows reserved capacity-time; zero distance does not erase it.

- Selected flow: Powered stationary road freight vehicle idling
- Flow property / unit: Vehicle time / vehicle*h
- Amount rule: T_idle / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources:

### Process: Book and packaging residual management (`residual`)

#### Inputs

##### Product flows

###### Original complete paperback-waste management request (`book_residual_job`)

One actual original carrier-management request from first application/reservation through its final evidenced recipient/state, retaining every performed/reserved transport, handling, storage, incomplete and fully completed treatment stage. Native original requests are counted independently of successful outcomes; an actual complete scope/vector is required, never presumed from a provider name.

- Selected flow: Original complete paperback-waste management request
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_book_residual_job / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

###### Original complete corrugated-carton waste management request (`carton_residual_job`)

One actual original carrier-management request from first application/reservation through its final evidenced recipient/state, retaining every performed/reserved transport, handling, storage, incomplete and fully completed treatment stage. Native original requests are counted independently of successful outcomes; an actual complete scope/vector is required, never presumed from a provider name.

- Selected flow: Original complete corrugated-carton waste management request
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_carton_residual_job / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

###### Original complete kraft-paper waste management request (`kraft_residual_job`)

One actual original carrier-management request from first application/reservation through its final evidenced recipient/state, retaining every performed/reserved transport, handling, storage, incomplete and fully completed treatment stage. Native original requests are counted independently of successful outcomes; an actual complete scope/vector is required, never presumed from a provider name.

- Selected flow: Original complete kraft-paper waste management request
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_kraft_residual_job / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

###### Original complete thermal-paper waste management request (`receipt_residual_job`)

One actual original carrier-management request from first application/reservation through its final evidenced recipient/state, retaining every performed/reserved transport, handling, storage, incomplete and fully completed treatment stage. Native original requests are counted independently of successful outcomes; an actual complete scope/vector is required, never presumed from a provider name.

- Selected flow: Original complete thermal-paper waste management request
- Flow property / unit: Number of items / Item(s)
- Amount rule: J_receipt_residual_job / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

#### Outputs

##### Waste flows

###### Discarded complete paperback book (`discarded_book`)

Actual paper/cover/adhesive/ink carrier admitted by the named receiver; damaged whole books remain complete book carriers, loose separated pages require an explicit matching extension.

- Selected flow: Discarded complete paperback book
- Flow property / unit: Mass / kg
- Amount rule: D_discarded_book / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

###### Discarded corrugated fibreboard carton (`discarded_carton`)

Actual complete corrugated carton carrier; no separately repeated contained adhesive or ink.

- Selected flow: Discarded corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: D_discarded_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

###### Discarded kraft cushioning paper (`discarded_kraft`)

Actual cushioning-paper waste carrier distinct from carton and book.

- Selected flow: Discarded kraft cushioning paper
- Flow property / unit: Mass / kg
- Amount rule: D_discarded_kraft / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

###### Discarded thermal receipt paper (`discarded_receipt`)

Actual physically discarded thermal-coated receipt-paper carrier, in its observed printed or unprinted state, including actual unprinted trimming and paper discarded before first use. Preserve coating and measured state/mixture; this card excludes roll cores and outer wrappers. A pre-use loss or stock residual does not itself prove physical waste or dispatch. One carrier/treatment identity is usable only when actual signed receiver acceptance and complete treatment scope explicitly match all observed printed/unprinted states and their actual mixture; otherwise add the concrete matching state-specific carrier/source extension before completeness, without inventing acceptance.

- Selected flow: Discarded thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: D_discarded_receipt / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_and_acceptance | all inventory rows | Prospectively freeze one same-edition/configuration site-period pool including all failed/zero-sale cohorts and idle/closed resources. Q=count distinct original_ID with final valid qualified acceptance; repeat sales, status revisions and rescans do not add originals. Revocation revises original Q and its numerator/fates even without movement; financial-only changes with valid acceptance do not. Late returns revise the original pool/version, never create unassigned burden in a later pool. A wholly zero-Q pool is retained raw and unnormalizable. Pool closure needs complete O responsibility; no unknown stock or unresolved failure is discarded to improve Q. |  |
| source_subdivision | all inventory rows | Use actual direct measured subdivision before shared allocation. For every compatible exchange unit q_h=q_direct_h+q_shared*d_h/sum_all(d), only for an actually present positive shared source with complete same-stage finite positive drivers. Direct-only or proved absent shared sources evaluate q_h=q_direct_h without an undefined ratio. All beneficiaries, failures, idle/unused reservations and actual exact-assigned quantities remain. Source IDs alone do not prove disjointness: reconcile physical constituents, object, event, time, stage and already-applied layers. Monetary spend and sales count are not default physical drivers. | ghg-product |
| asset_lifetime | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | Each asset a is one actually identified complete object with object_count=1 and one original source history. Fix asset_source_mode as COMPLETE_PACKAGE or STAGE_ASSEMBLY, mutually exclusive. COMPLETE_PACKAGE permits V_owned_x=object_count*B_asset_x/D_asset only when the independently positive original D_asset is a count of the matched complete objects and package_extent_proof establishes the same actual object/model/BOM and COMPLETE manufacture, installation, actual maintenance/repair, inbound/other asset transport, and terminal-carrier handling/full/partial treatment extent. All actual stages must be included in that same package extent. Do not add a single-object maintenance, transport or treatment event to a multi-object package B and then divide that event by D_asset; do not add any already-contained stage again. If an actual stage is absent from the proved package, obtain a genuinely revised same-extent complete package or use STAGE_ASSEMBLY; unknown coverage is incomplete. In STAGE_ASSEMBLY B_asset_x/D_asset is explicitly PURCHASE-MANUFACTURE ONLY, with actual original purchase object_count=1 and its independent provider count D_asset. V_purchase_x=object_count*B_asset_x/D_asset. Every disjoint other stage j first reaches this original asset using its fixed transport_modes, treatment_stages and source-subdivision rules. For stage_mode PROVIDER_NATIVE, V_stage_j_x=stage_actual_native_activity_j*stage_provider_B_j_x/stage_provider_D_j; the actual activity and independent positive stage_provider_D_j use the same actual native stage unit. For stage_mode OWNED_RAW, V_stage_j_x=stage_owned_raw_j_x, an actual already-expanded x vector of the proved original asset stage; do not divide it by either stage_provider_D_j or manufacturing D_asset, or multiply its already-applied activity/asset share again. V_owned_x=V_purchase_x+sum_disjoint_j(V_stage_j_x). Existing maintenance_B_x/maintenance_D/maintenance_actual_activity are aliases of the corresponding real maintenance stage fields, not a second source. Each original stage retains actual source/event/object/extent/native unit/owner/pool/version/applied-layer proofs; reconcile every original provider extent and every same-object stage exactly once. Independent operating electricity and all exact label/cleaning/provider-contained sources stay excluded from this asset vector. Whole terminal net weighing already excludes removed parts and is not corrected again; building end-of-life means its actual demolition-material carriers. No additional foreground waste or transport is created by assembling this already-bounded object lifecycle. After either mode, partition the actually complete object vector V_owned_x=V_unassigned_asset_x+sum_all_h(V_exact_asset_h_x). An exact h portion needs actual source-stage/native-extent and matching fixed lifetime-owner/version proof, not a label. Preserve actual exact h quantities; never reapply f_h. Only the unassigned object extent receives f_h. Numerator_asset_h_x=f_h*V_unassigned_asset_x+V_exact_asset_h_x. A source/event/stage portion cannot enter both branches. |  |
| asset_exposure | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | For shop_structure and checkout_counter e_h is actual disjoint served horizontal floor-footprint m2*h; L is the evidenced expected all-beneficiary lifetime of that same m2*h geometry. For book_rack use actual reserved net usable horizontal shelf surface m2*h across every shelf, with measured interior polygon excluding voids and identical L geometry; no front/floor-area substitution. For lighting_fixture, ventilation_fan, POS, terminal, scanner, printer, router, modem and balance use ONE physical-object interval h from actual time seconds/3600, partitioned by measured beneficiary reserved-use seconds; concurrent reservations partition this same physical h, never create new device hours. Empty/failed reservations remain. Camera h partitions by the frozen original union of disjoint field-of-view beneficiary floor footprints*time, including empty reservations; recorder retention uses the specific byte-time method below and preserves original capture ownership, never later sales. No cloud source is admitted. Direct-only evidence uses whole measured e_h without a shared ratio. f_h=e_recorded_h/L before retirement; at final retirement f_h=e_actual_h/sum_all_history(e_actual). In both cases e and denominator have the exact same declared unit. Replace EVERY historical numerator after life/BOM/version correction: delta_asset_h_x=(new_f_h*new_V_unassigned_asset_x+new_V_exact_asset_h_x)-(old_f_h*old_V_unassigned_asset_x+old_V_exact_asset_h_x) under asset_lifetime, preserving every old/new actual object count1/nativeD and disjoint stage extent. Never restart manufacture or allocate unexplained residual to the retirement period; unresolved lifetime history is incomplete. Explicitly e_floor_h=sum(served_footprint_m2_h*physical_interval_seconds/3600), e_shelf_h=sum(reserved_shelf_m2_h*physical_interval_seconds/3600). For a positive shared physical device interval e_device_h=(physical_interval_seconds/3600)*(reserved_use_seconds_h/all_reserved_use_seconds); for a camera replace the driver ratio by capture_union_m2h_h/all_capture_union_m2h. Direct-only e_device_h is its actual physical interval h. These equations define e_recorded_h without mixing hours and seconds. Cumulative currently allocated historical fractions must be <=1; an exposure over expected L requires an evidenced lifetime/version replacement for every old pool, never a clamp. For the bin specifically partition ONE physical interval h by measured actual all-beneficiary reserved internal bin-capacity m3*seconds; actual internal geometry and unused/failed reservations are retained. For the recorder specifically, replace the generic capture-union share: partition ONE physical interval h by the actual disjoint storage/recording slot reserved byte-seconds across all blocks, including empty/failed reservations. Target driver=sum(block_reserved_byte_seconds*original_capture_owner_share) across the actual same interval; full denominator=sum_all_blocks(block_reserved_byte_seconds). original_capture_owner_share is the frozen measured original capture-union floor-area*time share (or actual direct-purpose reservation for an empty block). Every block has original capture_ID, slot, interval and owner/pool/version; retained blocks never acquire a later sales share. These bin/recorder special rules supersede the generic driver for those objects and their allocated local operation. Physical timeline hours stay single and e/L units remain h; actual positive shared source needs a positive complete capacity-time denominator, direct-only retains actual physical h. Explicit bin equation: e_bin_h=(physical_interval_seconds/3600)*reserved_bin_m3seconds_h/all_reserved_bin_m3seconds for a positive shared interval. Explicit recorder equation: all_block_reserved_byte_seconds=sum_all_blocks(block_reserved_byte_seconds); recorder_target_byte_seconds=sum_all_blocks(block_reserved_byte_seconds*original_capture_owner_share); e_recorder_h=(physical_interval_seconds/3600)*recorder_target_byte_seconds/all_block_reserved_byte_seconds. Direct-only omits these shared ratios. For a camera field-of-view ground zone shared by vertically stacked shelf beneficiaries, count its ground polygon once and partition that same zone floor-area*time by actual visible_zone_reserved_shelf_m2_h/all_visible_zone_reserved_shelf_m2 measured at original capture, including empty reservations; do not duplicate the ground polygon per shelf. Positive shared-zone denominator must be complete and positive; direct-only uses its actual zone area*time. Freeze the resulting original capture map and retain original geometry/time/reservations. |  |
| job_ownership | payment_authorization; retail_administration; book_inspection; label_printing; floor_cleaning; sanitary_access; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | Each original job begins at the first actual application or resource reservation, whichever earlier; its native all-owner D_job is independently evidenced and positive, not target tasks plus a selected shared set. Count all original jobs even if cancelled, no specimen handoff, no execution or zero successes; repeat attempts are child stages unless a genuinely new original request exists. For task-count services q_job_h=direct_original_count_h+sum_shared_jobs(w_job_h); within a shared basket/payment/admin/inspection/label job w_job_h=measured reserved line-processing seconds_h/sum_all_same_job(reserved line-processing seconds). The shares sum1 with failed/blank lines and idle reservations. Sanitary access uses distinct occasion IDs with direct actual owner; a shared original access source uses measured all-beneficiary reserved facility seconds. Cleaning uses the original booked positive reserved floor m2, partitioned by frozen disjoint beneficiary booked footprint including unused/failed reservations; successful worked m2 is independent QA. Do not allocate actual transport, treatment or capital by processing seconds: first form job source under their own physical rules once. For sanitary shared-purpose occasions reserved_facility_seconds_h is the actual accesser original visit/workshift disjoint reserved onsite purpose seconds, not a duplicated full toilet duration for every SKU. Collect the actual accesser_visit_shift_ID and original time-stamped nonoverlapping all-purpose reservation map, including idle/failed periods; a genuine directly identified sole purpose retains one original occasion. Never use sales count as its driver. |  |
| job_source_partition | payment_authorization; retail_administration; book_inspection; label_printing; floor_cleaning; sanitary_access; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | For EACH source-stage exchange x partition B_job_all_x=B_unassigned_job_x+sum_allh(B_exact_h_x), with independent original native D_job and exact source/native-unit proofs. B_job_h_x=(q_job_h/D_job)*B_unassigned_job_x+B_exact_h_x. Only JOB-unassigned extents receive the frozen service share; actual exact FINAL_OWNER quantities retain their real original native vector and skip only already-applied layers. A nominal service activity never re-expands an exact-owner source with a whole-job factor. Staff processing sources may use reserved processing seconds; complete assets use asset_lifetime/asset_exposure, actual transport transport_modes and full/partial treatment treatment_stages first. Reconcile all stage partitions to complete actual original B, with no source/event/stage in both branches. Source operating supplies, consumables, maintenance, transport and actual terminal treatment are mandatory within the evidenced bounded job, not presumed from a service name. Local and remote components have exact overlap exclusions. Residual-management requests are restricted to one actual carrier state and one original purpose-owner/pool per original request. J_book_residual_job,J_carton_residual_job,J_kraft_residual_job,J_receipt_residual_job are actual direct original request counts. Their physical source stages first reach that exact FINAL_OWNER under transport_modes/treatment_stages/asset_exposure; preserve those actual B_exact_h_x. Do not apply the generic shared line-seconds or request-count share to those physical sources. This request count is a linkage/QA activity only, never permission to multiply the exact-stage vector by a whole-success factor. If an actual request mixes owners or states without a complete fixed physical partition, it fails this route rather than inventing a share. More generally all job physical subsource stages must reach final owner under their actual fixed physical rule and enter B_exact_h_x; B_unassigned_job_x may contain only genuine same-stage staff/processing extents whose actual homogeneous source intensity and reserved processing relationship is evidenced. An actual original heterogeneous-job vector cannot be averaged by task count. |  |
| transport_modes | loaded_road; empty_road; idle_road | At every SOURCE->CONSIGNMENT->EVENT->ORIGINAL-PURPOSE-OWNER layer use the same actual mode-matching causal driver: loaded measured payload t*km; empty predeparture frozen causal reserved payload-capacity t*empty-km; powered idle frozen reserved payload-capacity t*idle-h. Retain all failed/unused reservations and nonzero empty/idle activity. This route admits mass-constrained road service only after actual vehicle technical/operational allowable payload, actual tare and measured cargo/reservations prove mass is the binding capacity; kg/1000=t and seconds/3600=h once. Volume-constrained or another binding basis requires an explicit reviewed matching extension, not nominal book dimensions. Start at the actual assigned quantity when scope is already CONSIGNMENT/EVENT/FINAL_OWNER and skip only evidenced applied layers; never start the whole-source total with a share omitted. At every remaining layer target driver and all-driver denominator are independently measured finite same-unit and positive for a positive shared source. A consignment attribution does not remove remaining original-owner allocation. Actual final-owner event resources keep their historical purpose; only original F manufacture/inbound follows F. Asset transport first enters its full asset vector before lifetime fraction, not current Q. Provider B_transport_x/D_transport uses the actual independent same-native-unit original vector; exact whole-route inclusion eliminates only identical observed segments and stages. Record source_destination exactly as RETAIL, GOODS_F, MATERIAL_source_ID, ASSET_asset_ID or JOB_job_ID. Standalone T cards carry only disjoint RETAIL/GOODS_F activity plus separately tagged first-use material inbound after its G/m0 ownership once. Actual ASSET/JOB transport is restored inside that original lifecycle/job vector and excluded from standalone T; source manufacture/inbound ledgers link the same original transport IDs, not another vector. |  |
| treatment_stages | discarded_book; discarded_carton; discarded_kraft; discarded_receipt | Waste stock dispatch D, independent receiver intake R and unique actually fully-treated ORIGINAL PRE-TREATMENT portions U are distinct. Full-treatment B_full_x/D_full is expanded by unique U only; completed-U shared sources use only completed-U mass drivers at every source/consignment/carrier/owner layer, excluding rejected and unfinished portions. Partial/handling stage sources use actual kg*h mass-residence integrals at every layer: measured portion gross/tare/time entry, exit and each event boundary plus prospectively qualified calibrated cadence samples; integrate disjoint trapezoids of net kg against actual seconds/3600. Preserve configuration/response/cadence/gaps/uncertainty and complete lineage through splits. Receiving kg or stock residual cannot replace the integral. Direct measured subdivisions retain actual amounts; present positive shared sources require complete finite positive same-stage driver sums. Exact-assigned source-stage quantities skip only documented already-applied layers. Failed receipt, rejection, returns and incomplete processing retain actual handling/transport/partial sources, never a full-success factor. Stock dispatch does not prove treatment completion. The matching full carrier includes contained constituents once, with actual signed receiver acceptance and source boundaries; no automatic recycling credit or repeated contained substance emissions. Specifically discarded_receipt means the actual thermal-coated receipt-paper carrier regardless of whether its recorded state is printed, unprinted trimming or physically discarded pre-use paper; it never includes the roll core/wrapper. Before using one receiver/treatment flow, require actual signed receiver_paper_state_acceptance and receiver_treatment_paper_state_scope covering the observed paper_print_state, thermal_coating_scope and paper_state_mixture. Printed-only acceptance or a printed-only treatment source cannot cover unprinted paper. Actual incompatible states need concrete matching carrier/source extensions before completeness; missing proof is incomplete, not assumed acceptance or zero. |  |
| completion_once | all inventory rows | Card native activities are links to original sources, not already characterized totals. For failed_book_original with N_F>0 define W_F=sum original actual F manufacturing vectors and provider per-original W_F/N_F; (N_F/Q)*(W_F/N_F)=W_F/Q once. If exhaustive original-ID evidence proves N_F=0, omit this source and ratio; unknown is incomplete. For every other source use actual native activity and original B/D, or retain raw B directly; normalized module z_x has unit exchange-unit per original D-reference-unit and restores B_x=z_x*D. Form disjoint raw core and external numerators by identical actual exchange/property/unit only, including independent F inbound, support exact-owner branches and asset delta replacements, then final/Q once. Do not add unlike units, omit raw core terms, multiply another target share or re-add a source already in an actual complete package. No formal full-standard conformity or scientific approval is claimed. | ghg-product |
| physical_stock | failed_book_original; retail_service | Goods count ledger: C_pred=C_open+N_receipt+N_customer_return+N_internal_in-N_customer_handover-N_supplier_handover-N_internal_out-N_condemned-N_confirmed_missing; epsilon_count=C_close_observed-C_pred (positive means observed excess, negative observed deficit). Gross customer handover includes accepted and never-accepted physical events; never subtract a second overlapping failed-handover set. Count unique(original_ID,event_ID); internal matching transfer IDs cancel on rollup. Condemnation is a goods-to-held-waste transition, not a dispatch. No-movement acceptance/status edits create no movement. Keep actual original state and signed receiver/supplier handover and background continuation for intact/damaged returns; opened returns are not automatically F or waste, quarantine does not itself revoke S, external retained failure requires recipient/state/responsibility and is not retailer waste. Cutoff external stock is QA, not a period Product output. |  |
| material_origin | corrugated_carton; kraft_cushion; receipt_paper | Each source s retains measured actual original net mass m0_s, material/BOM/state and original provider B_source_x/D_source or actual already-owned raw-source total, excluding core or wrapping outside that source. Carton and kraft first-use portions G_s_h follow actual initial packing event owner map: direct portions first; positive shared source portions multiply measured actual reserved packed-content m3_h/sum_all(m3), including all bookshop, stationery, bindery, event, school and other purposes and failed reservations. Record actual measured dimensions/net reserved geometry and void partition, never webpage book dimensions. Pre-first-use loss/condemnation uses the frozen original same-unit intended reservation map; later reuse or damage does not reacquire manufacture. For receipt paper, actual printed-job line rectangles including failed blank lines, exclusive blank/cut and shared blank/cut are a disjoint complete area partition. Shared blank/cut uses all actual reserved line area. Original source mass expands by measured used area/source total area only with actual lot spatial areal-density uniformity evidence; otherwise directly weigh the matching source segments and preserve uncertainty, no nominal gsm conversion. One original-source portion is first-used or pre-use-failed once, with historical original owner/pool/version. Current unused/used/held/externally transferred stocks and cumulative final exports are exclusive source-origin states; transition replaces old state. m0=all cumulative final source-origin exports+all current exclusive source-origin states, with signed observed-minus-predicted residual, explicit confirmed missing and unknown gaps. First-use G is a cumulative ownership ledger, never a second physical export. First restore the complete owned manufacturing vector under material_source_extent; its unassigned original extent follows G_s_h/m0_s once, while exact final-owner portions remain actual amounts; inbound follows its original transport pointers once; whole incoming book sources must exclude these separately counted materials. Independent original material inbound is represented by the matching original transport sources under transport_modes and their standalone T cards, with G/m0 once; original_inbound_x is that same attributed source pointer for reconciliation, not an additional numerator. |  |
| electricity_partition | shop_electricity | Retain actual meter initial/final/reset/replacement timestamps and registers. E_kWh is independent direct circuit use plus allocated disjoint shared sources. Subtract a submeter only when its parent actually contains it; disjoint meters are added without subtraction. Integrate power as sum(mean_W*delta_seconds)/3600000, or use register differences, mutually exclusive per interval; not an integral times duration again. Shared active devices use measured reserved processing seconds, idle/fixed electronics use measured reserved physical-device seconds; shared room lighting/fan operation uses actual served disjoint floor-area*time. Split source kWh by these measured modes first, reconcile complete parent kWh and all beneficiaries/idle/closed/failed reservations; do not add unlike driver units. Already FINAL_OWNER source keeps actual assigned kWh. E_MJ=3.6*E_kWh; exclude exact local electricity sources already in label, cleaning, sanitary or other complete service jobs, retain provider remote operation. |  |
| network_partition | internet_access | For each unique actual connection interval source_hours, partition by measured all-beneficiary reserved endpoint-connection seconds: H_net=sum(interval_direct_h+interval_shared_h*endpoint_seconds_h/sum_all(endpoint_seconds)). Count one physical interval once, including closed/failed/unused reservations; endpoints are actual connection reservations, not bytes, sales or device-power hours. Direct-only and exact FINAL_OWNER quantities retain actual assigned hours. Native positive D_net is the independently evidenced provider connection-hour reference; expand original B_net_x/D_net once. The connection includes actual remote network infrastructure/energy but excludes local router/electricity already counted and unrelated payment, accounts or security backends. Only an actual evidenced integrated router/modem is one asset; separate physical devices each need their own full object record. |  |
| roll_support_lifecycle | receipt_roll_core; receipt_roll_wrapper | For each original receipt roll retain actual paper-only m_roll>0, independent of core/wrapper mass. Each actual core or wrapper is support_object_count=1 with its own complete real BOM, original source and single-roll scope. Modes support_source_mode COMPLETE_PACKAGE and STAGE_ASSEMBLY are exclusive. COMPLETE_PACKAGE retains V_owned_support_x=support_object_count*support_B_x/support_D_count only with independent positive matched complete-object count support_D_count and support_package_extent_proof for the SAME original object and ALL actual manufacture, original inbound, storage/handling and terminal carrier transport/full/partial treatment stages. Do not add a single-object inbound/terminal event into a multi-object package B before dividing by support_D_count; actual complete same-extent packages may stay intact. Uncovered stages require a genuinely revised complete package or STAGE_ASSEMBLY, not presumed inclusion. In STAGE_ASSEMBLY support_B_x/support_D_count is PURCHASE-MANUFACTURE ONLY, with actual original count1: V_support_purchase_x=support_object_count*support_B_x/support_D_count. Each disjoint additional support stage j first reaches this same original object under transport_modes/treatment_stages. PROVIDER_NATIVE gives V_support_stage_j_x=support_stage_actual_native_activity_j*support_stage_provider_B_j_x/support_stage_provider_D_j with actual matching activity and independent positive native D; OWNED_RAW retains the actual already-expanded support_stage_owned_raw_j_x directly. V_owned_support_x=V_support_purchase_x+sum_disjoint_j(V_support_stage_j_x). Already original-object stage quantities are not divided again by upstream manufacturing D and their actual activity/object shares are not repeated. Preserve same original roll/object/native extent/stage/owner/pool/version and applied-layer proofs and complete source conservation. Partition V_owned_support_x=V_unassigned_support_x+sum_all_h(V_exact_support_h_x), with exact h portions proved already assigned by the SAME original-roll paper ownership rule. f_h=roll_G_paper_kg_h/m_roll; only V_unassigned_support_x receives this fraction, so Numerator_support_h_x=f_h*V_unassigned_support_x+V_exact_support_h_x. Do not multiply an exact final-owner portion by G/m_roll or a whole-request share again. C_core/C_wrapper=sum actual f_h count equivalents are linkage quantities; expand each original object separately, never an averaged heterogeneous vector. Any paper baseline/ownership/BOM/source correction replaces EVERY historical numerator: delta_support_h_x=(support_new_f_h*support_new_V_unassigned_x+support_new_V_exact_h_x)-(support_old_f_h*support_old_V_unassigned_x+support_old_V_exact_h_x). Every old/new V retains original physical count1, correct package or purchase nativeD and actual stage extents; source baseline correction does not restart manufacture. Cumulative f<=1 and unassigned unused paper retains its original unassigned support share. Core/wrapper custody and actual receiver carrier weights remain QA or physical stages inside this same source; no additional foreground transport or waste. Proved no core/no wrapper omits only that absent object; unknown is incomplete. Each admitted object serves one original roll; another-roll refill needs an explicitly authored lifetime method. |  |
| material_source_extent | corrugated_carton; kraft_cushion; receipt_paper | For each original material source s retain its measured original net mass m0_s>0 and complete actual source/BOM/state. Define the complete already-owned manufacturing vector V_material_s_x before assigning any owner. Modes are exclusive: OWNED_RAW retains actual material_owned_raw_x for this same complete original source, with original extent/unit proof; it is already in exchange unit x and is never divided by a provider D again. PROVIDER_NATIVE uses V_material_s_x=source_actual_native_activity*source_B_x/source_D, where source_D is the independently evidenced positive provider reference in source_native_unit and source_actual_native_activity is the actual quantity of this SAME original source in that same native unit. If that unit is kg, equality source_actual_native_activity=m0_s requires actual same-state/full-BOM scope proof. If it is Item(s), use the actual identified source_original_count, including complete original object scope; never substitute kg or silently set provider source_D=m0_s. Other native units require the same actual original-source quantity/unit proof. If provider input is NORMALIZED, first restore its original source_B_x=external_z_x*external_D with independent original reference-unit proof, then apply the actual native activity; RAW provider B is not restored again. When no exact FINAL_OWNER portion is present, assign Mfg_s_h_x=(G_s_h/m0_s)*V_material_s_x once. In that no-exact mode the G_s_h/Q card links only the derived original-source background V_material_s_x/m0_s (x/kg), so (G_s_h/Q)*(V_material_s_x/m0_s)=Mfg_s_h_x/Q; never multiply another G/m0 or another actual-source extent. Actual exact FINAL_OWNER manufacturing quantities remain their actual x with original source/owner/pool/version/applied-layer proof, as disjoint portions of V_material_s_x; only the unassigned original-source portion receives G/m0, and the complete source/owner partition must reconcile. Inbound original_inbound_x remains the pointer to the SAME independently measured original transport IDs under transport_modes; its actual activity/native denominator and remaining ownership layers are applied there once, not as an extra manufacturing vector. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | stock | failed_book_original; retail_service | Original edition, custody and acceptance ledger | ledger_ID; record_ID; original_ID; event_ID; event_time; pool_ID; pool_version; ISBN; printing_line; lot_ID; copyright_image; page_collation; binding_state; book_BOM; source_ID; source_version; W_original_x; W_native_D; W_native_unit; I_original_x; S; F; T; O; final_acceptance; revocation_event; financial_only; recipient_ID; recipient_state; continuation_proof; C_open; N_receipt; N_customer_return; N_internal_in; N_customer_handover; N_supplier_handover; N_internal_out; N_condemned; N_confirmed_missing; C_close_observed; bookshop_channel_proof; shared_beneficiary_map; plant_absence_evidence; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | At receiving inspect the physical colophon/printing line, independently collate pages including preliminary and numbered leaves, complete binding/cover and supplier lot BOM without assuming 176+16=192. Count and barcode each original and every actual custody event at the actual store/recipient gate; freeze final acceptance and background state separately. Reconcile supplier originals, invoice, branch shelf/counter evidence and physical stock. Record bookstore, bindery, events, schools, stationery and other actual shared beneficiaries, not historical building-floor descriptions. Review all-period serving-plant absence with facility/landlord records. One ledger feeds both cards without duplicate measurements. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Original/event/book count; each W/I exchange unit and its native provider reference unit; dates and dimensionless states; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Every original receipt, physical event and acceptance revision; complete opening/closing census | Whole declared pool and earlier/later correction history | Actual supplier dispatch, specialized bookshop and named recipient gates | per reference flow | Original colophon/BOM, source vectors, signed handovers and acceptance version trail; unresolved lineage is incomplete |
| cp_operation | operation | shop_electricity | Disjoint meter and power-interval register | source_ID; source_version; meter_ID; parent_meter_ID; contained_submeter_proof; initial_register_kWh; final_register_kWh; initial_time; final_time; reset_delta_kWh; replacement_delta_kWh; measurement_mode; mean_W; delta_seconds; direct_kWh_h; shared_kWh; mode_ID; reserved_processing_seconds_h; all_reserved_processing_seconds; reserved_device_seconds_h; all_reserved_device_seconds; served_floor_m2h_h; all_served_floor_m2h; exact_assigned_kWh_h; applied_layers; overlap_source_stage_ID; calibration_ID; clock_ID; gap_records; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Acquire actual initial/final/reset/replacement readings with parent circuit map at every interval boundary. In power mode use calibrated recorded mean active W over the actual timestamped interval; retain gaps and uncertainty. Subdivide direct/shared active/idle/facility pools and all actual beneficiary reservations independently; validate full-period parent totals and exact contained-source exclusions under electricity_partition. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | kWh; W; seconds; m2*h; MJ after conversion; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each meter/power interval and every reset/replacement | All open, closed, idle, failed and maintenance intervals | Actual disjoint shop and served/shared circuits | per reference flow | Calibration, circuit inclusion map, interval completeness and all-beneficiary reconciliation |
| cp_materials | materials | corrugated_carton; kraft_cushion; receipt_paper; receipt_roll_core; receipt_roll_wrapper | Persistent original material-source record | source_ID; source_version; source_material; source_BOM; source_state; m0_s; original_net_gross_kg; original_tare_kg; original_total_area_m2; source_B_x; source_D; source_native_unit; original_inbound_x; source_portion_ID; first_use_event_ID; preuse_failure_event_ID; original_owner_ID; original_pool_ID; owner_version; direct_source_kg_h; shared_source_kg; reserved_packed_m3_h; all_reserved_packed_m3; actual_geometry; void_partition; line_rectangle_m2_h; all_line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; direct_segment_net_kg; used_area_m2; cumulative_final_origin_export_kg; current_exclusive_origin_states_kg; confirmed_missing_origin_kg; source_origin_residual_kg; scale_calibration_ID; geometry_calibration_ID; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; roll_ID; roll_paper_source_ID; roll_paper_original_net_kg; roll_G_paper_kg_h; core_ID; wrapper_ID; core_wrapper_presence_proof; support_object_BOM; support_object_count; support_B_x; support_D_count; support_native_unit; support_source_ID; support_source_version; support_scope_stage_map; support_old_f_h; support_new_f_h; support_old_V_x; support_new_V_x; support_all_history_owner_map; transport_stage_records; treatment_stage_records; support_old_source_ID; support_old_source_version; support_old_B_x; support_old_D_count; support_new_source_ID; support_new_source_version; support_new_B_x; support_new_D_count; material_source_mode; material_owned_raw_x; material_raw_extent_proof; source_actual_native_activity; source_original_count; source_native_extent_proof; V_unassigned_material_s_x; V_exact_material_s_h_x; material_owner_extent_partition; material_applied_layer_proof; support_source_mode; support_package_extent_proof; support_purchase_scope_proof; support_stage_ID; support_stage_mode; support_stage_object_ID; support_stage_scope_proof; support_stage_actual_native_activity_j; support_stage_provider_B_j_x; support_stage_provider_D_j; support_stage_native_unit_j; support_stage_owned_raw_j_x; support_stage_source_ID; support_stage_source_version; support_stage_event_ID; support_stage_attribution_level; support_stage_applied_layers; V_unassigned_support_x; V_exact_support_h_x; support_owner_extent_partition; support_exact_paper_owner_proof; support_old_V_unassigned_x; support_new_V_unassigned_x; support_old_V_exact_h_x; support_new_V_exact_h_x | At original dispatch/receipt weigh actual complete source net kg by independent gross/tare with a calibrated suitable balance; inspect source BOM and supplier native vector. At initial packing measure actual reserved content geometry including every beneficiary/void and freeze purpose map. At printing record actual line/blank/cut geometry and measured same-lot spatial areal-density evidence, or direct matching source-segment net weighing; no catalogue gsm. Track every source portion first-use/preuse failure and subsequent state replacements through the full history under material_origin. Routine balances/containers remain covered assets; dedicated prospective research instruments follow complete_sources. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. For roll core/wrapper collect actual roll_ID and matching roll_paper_source_ID, paper-only initial gross/tare net mass, actual core/wrapper presence/BOM/count1 and complete native lifecycle vectors, nested actual transport/treatment records and old/new source/version/B/D before executing roll_support_lifecycle. roll_G_paper_kg_h is exactly the material_origin G_s_h for that same roll_paper_source_ID and roll_paper_original_net_kg is its original m0_s; neither is a separately estimated share. Full support source is disjoint from original paper, standalone T and dispatch waste sources. Independently verify material_source_mode, actual original source native activity/count and provider D units, or already-owned raw original extent, before material_source_extent. For each real roll core/wrapper verify support_source_mode and complete same-object package extent, or disjoint purchase-only plus every actual original-object stage/native activity/B/D/raw extent and applied layers under roll_support_lifecycle. Collect and reconcile exact-owner/unassigned partitions and old/new original vectors without another manufacturer D or ownership share. | kg; m3 packing reservations; m2 paper geometry; each vector exchange unit/source native D unit; complete core/wrapper actual object count and native source D count; their paper-throughput allocation driver kg/actual same-roll original kg; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit); material original m0/G kg, actual native source activity and provider D in identical proved native units (including actual Item(s) counts); owned/raw Mfg and support vectors in x, normalized provider B/D in x/native-unit, no-exact derived material V/m0 in x/kg | Each source receipt, packing/print event and state transition; opening/closing source census | Persistent original-source history across all periods and owners | Actual supplier/packing point, printer and material stores | per reference flow | Gross/tare, calibration, actual geometry, source/BOM/nativeD and state/ownership conservation |
| cp_assets | assets | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | Individual whole-object lifecycle and all-history exposure ledger | asset_ID; model_ID; object_set_ID; BOM; object_count; asset_source_ID; asset_version; B_asset_x; D_asset; native_unit; scope_stage_map; maintenance_source_ID; maintenance_B_x; maintenance_D; maintenance_native_unit; maintenance_actual_activity; transport_stage_records; treatment_stage_records; old_source_ID; old_version; old_B_asset_x; old_D_asset; old_f_h; new_f_h; old_V_owned_x; new_V_owned_x; geometry_vertices; void_geometry; shelf_level_ID; served_footprint_m2; reserved_shelf_m2; interval_start; interval_end; physical_interval_seconds; reserved_use_seconds_h; all_reserved_use_seconds; capture_union_m2h_h; all_capture_union_m2h; original_capture_map_ID; direct_only_proof; e_recorded_h; L_expected; lifetime_unit; all_history_actual_e; retirement_evidence; terminal_gross_kg; terminal_tare_kg; terminal_net_kg; removed_part_ID; already_contained_source_stage_ID; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; bin_internal_geometry; reserved_bin_m3seconds_h; all_reserved_bin_m3seconds; capture_ID; storage_slot_ID; block_ID; block_interval_start; block_interval_end; block_reserved_byte_seconds; all_block_reserved_byte_seconds; original_capture_owner_share; capture_owner_pool_version; served_footprint_m2_h; reserved_shelf_m2_h; field_of_view_zone_ID; field_of_view_polygon; capture_time; visible_zone_reserved_shelf_m2_h; all_visible_zone_reserved_shelf_m2; instrument_purpose_at_freeze; purpose_freeze_time; sole_incremental_study_proof; purpose_change_event_ID; actual_use_purpose; actual_use_start; actual_use_end; actual_use_beneficiaries; asset_source_mode; package_extent_proof; purchase_scope_proof; stage_ID; stage_mode; stage_object_ID; stage_scope_proof; stage_actual_native_activity_j; stage_provider_B_j_x; stage_provider_D_j; stage_native_unit_j; stage_owned_raw_j_x; stage_source_ID; stage_source_version; stage_event_ID; stage_attribution_level; stage_applied_layers; V_unassigned_asset_x; V_exact_asset_h_x; asset_owner_extent_partition; exact_lifetime_owner_proof; old_V_unassigned_asset_x; new_V_unassigned_asset_x; old_V_exact_asset_h_x; new_V_exact_asset_h_x | Inventory each actual whole object separately, count1, document complete BOM/native provider denominator and disjoint lifecycle stages; no heterogeneous summed objects. Measure actual structure/counter floor polygons and each usable shelf polygon/void; timestamp each physical device interval and beneficiary reservations. Camera uses the original disjoint measured capture union; recorder uses original capture ownership plus actual disjoint slot byte-seconds under asset_exposure; each has one physical timeline. Record expected lifetime evidence in the exact e unit, all historical actual exposure and final retirement; execute asset_lifetime and asset_exposure for every version including independent maintenance/transport/treatment. Whole-object terminal direct net weighing and component reconstruction are exclusive; retained direct mode does not subtract removed parts again. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. Preserve original instrument purpose at protocol freeze and record every real later research/ordinary/mixed-use transition by purpose_change_event_ID, actual_use_purpose, actual_use_start, actual_use_end and actual_use_beneficiaries; apply complete_sources rather than a permanent initial-purpose exclusion. Before summation verify mutually exclusive complete same-object package extent or purchase-manufacture-only extent plus individually actual original-object stage quantities under asset_lifetime. For each stage collect native activity/unit/own provider D, or proof of an already-expanded owned raw vector, source/event/object scope and applied layers; never place a single-object event inside multi-object manufacturer B for another division. Collect actual whole-source unassigned/exact-lifetime-owner partitions and every old/new vector/extent for historical replacement. | Count1 per asset; native D whole-object count; every vector exchange unit; geometry m2, physical interval seconds and driver seconds, structure/counter/shelf e and L in identical m2*h or physical-device e and L in identical h; camera floor m2*h and recorder/bin capacity-byte/volume*time drivers; terminal kg; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit); package/purchase actual count1 and independent native D count; stage actual activity and its independent stage D share the proved native unit; owned stage/object/owner vectors and replacement deltas are x before final Q | Every asset, exposure interval, source/lifetime change, maintenance event and final retirement | Complete object life, every historical beneficiary and source version | All actual own/leased/shared objects serving retail, including closed/unused reservation | per reference flow | Object/BOM/nativeD proof, calibrated geometry/clocks, immutable old/new records and all-history reconciliation |
| cp_internet_access | support | internet_access | Unique network connection interval record | connection_interval_ID; provider_ID; source_ID; source_version; interval_start; interval_end; source_hours; interval_direct_h; interval_shared_h; endpoint_ID; endpoint_seconds_h; all_endpoint_seconds; exact_assigned_hours_h; D_net; B_net_x; source_exchange_unit; source_native_unit; original_owner_ID; original_pool_ID; owner_version; applied_layers; local_router_overlap_ID; remote_boundary; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Read original provider native connection-hour scope and actually timestamped unique interval, all actual endpoint reservations including failed/unused reservations and exact assignments; independently verify full remote source and local overlap exclusions under network_partition. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Actual source/assigned h; endpoint reservation seconds; original provider D h; each source exchange unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Every connection/reservation interval and provider/scope revision | Whole pool including closed/idle/failed intervals | Actual shop endpoints and original provider scope | per reference flow | Original contract/native vector, interval/endpoint completeness, clock and attribution proofs |
| cp_payment_authorization | support | payment_authorization | Original Basket payment authorization original request record | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Collect every real original Basket payment authorization original request beginning with first actual application/reservation, independent all-owner native D and complete actual stage/vector/constituent records; One original authorization request begins at first resource reservation or application, including refused, cancelled and repeated child attempts. Use job_ownership and job_source_partition. All actual necessary local routine tools/devices and service materials must be individually evidenced inside the actual bounded source or on disjoint named cards. Inspect source-native activity and actual assigned scope; no successful-result proxy. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Actual original task/occasion count and independent native D_job count; seconds drivers; every vector exchange unit and original native source D unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each original request/reservation, child stage, cancellation and source revision | Entire original job including failed, aborted and unused reserved stages | Actual original service location/provider and all beneficiaries | per reference flow | Original native D/all-owner map, executed/reserved scope and exact source-stage conservation |
| cp_retail_administration | support | retail_administration | Original Book stock and accounts administration original task record | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Collect every real original Book stock and accounts administration original task beginning with first actual application/reservation, independent all-owner native D and complete actual stage/vector/constituent records; A traceable original stocking or reconciliation request, including actual failed/reserved processing; unrelated payment or collation work is excluded. Use job_ownership and job_source_partition. All actual necessary local routine tools/devices and service materials must be individually evidenced inside the actual bounded source or on disjoint named cards. Inspect source-native activity and actual assigned scope; no successful-result proxy. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Actual original task/occasion count and independent native D_job count; seconds drivers; every vector exchange unit and original native source D unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each original request/reservation, child stage, cancellation and source revision | Entire original job including failed, aborted and unused reserved stages | Actual original service location/provider and all beneficiaries | per reference flow | Original native D/all-owner map, executed/reserved scope and exact source-stage conservation |
| cp_book_inspection | support | book_inspection | Original ISBN collation and binding inspection original task record | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Collect every real original ISBN collation and binding inspection original task beginning with first actual application/reservation, independent all-owner native D and complete actual stage/vector/constituent records; One original receipt/return inspection request, independently counted before specimen movement or success; outsourced or self-provided sources need the same complete executed-stage evidence. Use job_ownership and job_source_partition. All actual necessary local routine tools/devices and service materials must be individually evidenced inside the actual bounded source or on disjoint named cards. Inspect source-native activity and actual assigned scope; no successful-result proxy. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Actual original task/occasion count and independent native D_job count; seconds drivers; every vector exchange unit and original native source D unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each original request/reservation, child stage, cancellation and source revision | Entire original job including failed, aborted and unused reserved stages | Actual original service location/provider and all beneficiaries | per reference flow | Original native D/all-owner map, executed/reserved scope and exact source-stage conservation |
| cp_label_printing | support | label_printing | Original Shelf-price label printing original task record | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Collect every real original Shelf-price label printing original task beginning with first actual application/reservation, independent all-owner native D and complete actual stage/vector/constituent records; One original homogeneous shelf-label job includes actual paper, ink/toner, device lifecycle, operation, setup failures and its own residual treatment; these sources are not counted again as free-standing material or assets. Use job_ownership and job_source_partition. All actual necessary local routine tools/devices and service materials must be individually evidenced inside the actual bounded source or on disjoint named cards. Inspect source-native activity and actual assigned scope; no successful-result proxy. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Actual original task/occasion count and independent native D_job count; seconds drivers; every vector exchange unit and original native source D unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each original request/reservation, child stage, cancellation and source revision | Entire original job including failed, aborted and unused reserved stages | Actual original service location/provider and all beneficiaries | per reference flow | Original native D/all-owner map, executed/reserved scope and exact source-stage conservation |
| cp_floor_cleaning | support | floor_cleaning | Original Reserved shop-floor cleaning service record | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; shared_original_job_ID; booked_reserved_m2_h; all_booked_reserved_m2; successful_worked_m2; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | Collect every real original Reserved shop-floor cleaning service beginning with first actual application/reservation, independent all-owner native D and complete actual stage/vector/constituent records; Actual positive originally reserved contract surface area, not successful cleaned area; all actual booking, travel, setup, aborted work, tools, formulation, water and effluent stages require complete original evidence. Use job_ownership and job_source_partition. All actual necessary local routine tools/devices and service materials must be individually evidenced inside the actual bounded source or on disjoint named cards. Inspect source-native activity and actual assigned scope; no successful-result proxy. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Native reserved booked m2 and D_job m2; worked m2 QA; seconds drivers; every vector exchange unit and original native source D unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each original request/reservation, child stage, cancellation and source revision | Entire original job including failed, aborted and unused reserved stages | Actual original service location/provider and all beneficiaries | per reference flow | Original native D/all-owner map, executed/reserved scope and exact source-stage conservation |
| cp_sanitary_access | support | sanitary_access | Original Sanitary facility access original occasion record | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_facility_seconds_h; all_reserved_facility_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; accesser_visit_shift_ID; purpose_interval_start; purpose_interval_end; purpose_assignment_proof | Collect every real original Sanitary facility access original occasion beginning with first actual application/reservation, independent all-owner native D and complete actual stage/vector/constituent records; A unique original facility access occasion including its reserved/performed supply, drainage and sanitary-cleaning source; building plumbing manufacture remains with shop_structure. Use job_ownership and job_source_partition. All actual necessary local routine tools/devices and service materials must be individually evidenced inside the actual bounded source or on disjoint named cards. Inspect source-native activity and actual assigned scope; no successful-result proxy. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | Actual original task/occasion count and independent native D_job count; seconds drivers; every vector exchange unit and original native source D unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Each original request/reservation, child stage, cancellation and source revision | Entire original job including failed, aborted and unused reserved stages | Actual original service location/provider and all beneficiaries | per reference flow | Original native D/all-owner map, executed/reserved scope and exact source-stage conservation |
| cp_transport | transport | loaded_road; empty_road; idle_road | Mode-matched actual trip/consignment/event/owner ledger | source_ID; source_version; provider_ID; vehicle_ID; vehicle_technical_payload_kg; operational_allowable_payload_kg; actual_tare_kg; capacity_eligibility_proof; mode; segment_ID; segment_start; segment_end; actual_loaded_payload_kg; actual_distance_km; idle_seconds; consignment_ID; event_ID; original_purpose_owner_ID; original_pool_ID; owner_version; predeparture_reservation_time; frozen_reserved_payload_kg; driver_target_by_layer; driver_all_by_layer; actual_source_activity; actual_assigned_activity; assigned_scope; applied_layers; transport_B_x; transport_D; transport_native_unit; source_exchange_unit; goods_F_original_ID; asset_ID; job_ID; overlap_source_stage_ID; route_clock_ID; weigh_calibration_ID; distance_calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; source_destination | Record actual loaded weights, calibrated route distances and powered stationary clocks, independently verified technical/operational payload and actual tare, and original predeparture all-beneficiary reservations at each source/consignment/event/owner layer. Match actual assigned scope and native provider activity under transport_modes. Retain failed/reverse/empty/idle routes, including supplier returns and actual waste/asset/job transport, with exact stage inclusion maps. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. | kg/1000=t; km; seconds/3600=h; loaded t*km; empty reserved t*km; idle reserved t*h; provider actual t*km/vehicle*km/vehicle*h; each vector exchange unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit) | Every actual trip segment, reservation, failed/reverse stage and assignment revision | All original inbound, retail/reverse, material, asset, support and waste routes | Actual dispatch/receipt/receiver routes and provider sources | per reference flow | Actual trip/vehicle/capacity/nativeD proof, route coverage and complete per-layer reservation conservation |
| cp_residual | residual | discarded_book; discarded_carton; discarded_kraft; discarded_receipt; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | Actual carrier stock, receiver and processing-stage ledger | carrier_ID; source_origin_ID; original_ID; consignment_ID; event_ID; attempt_ID; return_ID; portion_ID; parent_portion_ID; state; receiver_ID; receiver_acceptance; D_dispatch_kg; R_intake_kg; U_unique_pretreatment_kg; full_completion_proof; full_B_x; full_D; full_native_unit; partial_B_x; partial_D; partial_native_unit; source_exchange_unit; actual_assigned_stage_quantity; assigned_scope; applied_layers; gross_kg; external_holder_tare_kg; net_kg; entry_time; exit_time; event_boundary_time; sample_time; sample_gross_kg; sample_tare_kg; qualified_cadence; response_configuration; gap_start; gap_end; coverage; measurement_uncertainty; stage_target_kg_h; all_stage_kg_h; completed_U_target_kg; all_completed_U_kg; original_owner_ID; original_pool_ID; owner_version; held_open_kg; condemned_added_kg; actual_returned_carrier_kg; physical_dispatch_kg; sample_exit_kg; confirmed_missing_held_kg; retained_portion_ID; retained_start_gross_kg; retained_start_tare_kg; retained_end_gross_kg; retained_end_tare_kg; retained_start_time; retained_end_time; event_free_proof; held_close_observed_kg; scale_calibration_ID; holder_asset_ID; clock_ID; overlap_source_stage_ID; job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; absence_proof; calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; request_single_carrier_state_proof; request_single_owner_pool_proof; paper_print_state; thermal_coating_scope; paper_state_mixture; receiver_paper_state_acceptance; receiver_treatment_paper_state_scope | Independently weigh actual source dispatch and receiver intake by calibrated gross and external-holder tare, retaining same-state carrier/portion identity and signed acceptance. Observe actual original pre-treatment U completion and each actual partial/handling portion trajectory under treatment_stages; collect calibrated timed mass samples at entry/exit/event boundaries and qualified cadence with gaps. Independent held-stock close and event-free same retained-portion endpoint net changes are QA; never solve state change from closure. Record actual returned waste and confirmed missing separately. Tare-holder/balance lifecycle remains with actual routine asset or proved receiver source. No-movement receipt edits replace records, not physical movements. Original source modes are exclusive: RAW retains actual external_B_x; NORMALIZED restores external_B_x=external_z_x*external_D using independent positive original external_D/reference unit, preserving each actual exchange unit and source/version. These are exact aliases for the specific original source vector in this protocol, never additional sources. Each residual request also retains independently observed first application/reservation, original request_ID, native all-owner D_job, actual direct request count and full source-stage vector. Verify one carrier state and one original owner/pool per request; every actual physical stage reaches that exact owner under its fixed physical rule before B_exact_h_x, without another whole-job count share. All rejected/unfinished stages remain. For discarded_receipt observe and retain actual printed/unprinted trimming/pre-use-discard state, thermal coating and actual state mixture at dispatch and receiver gates. Read the actual signed receiver state acceptance and complete treatment-state scope; do not infer acceptance from a waste name, permit or previous printed-only source. Exclude all core/wrapper portions already inside their complete original support lifecycle sources. Incompatible or unknown state/source coverage requires a concrete matching state-specific extension or remains incomplete. | Whole actual carrier kg; separate source-origin kg; seconds/3600=h and partial kg*h; full nativeD original pre-treatment kg or proved provider native unit; each vector exchange unit; external source vector exchange unit and its independent original reference unit (z has exchange-unit/reference-unit); original residual request count and independent all-owner native D_job count; paper print/coating/mixture state labels and signed state-scope evidence are descriptive, not numerical activity units | Every actual dispatch/return/intake, portion processing boundary/sample and stock census | Whole pool and retained/processing portions through actual final outcomes | Actual shop waste store, carrier and named receiver/process gates | per reference flow | Signed carrier acceptance/full completion, independent gate weights, clocks/calibration, trajectory coverage and stock reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| acceptance_and_original | failed_book_original; retail_service | Q=count distinct original_ID with final_acceptance valid; N_F=count distinct original_ID with F=1. C_pred=C_open+N_receipt+N_customer_return+N_internal_in-N_customer_handover-N_supplier_handover-N_internal_out-N_condemned-N_confirmed_missing; epsilon_count=C_close_observed-C_pred. Follow physical_stock and pool_and_acceptance. For actual F original sources W_F=sum(W_original_x with F=1); N_F>0 links N_F/Q to W_F/N_F exactly once, while independent I_original_x for F is included separately. Exhaustively proved N_F=0 omits W_F/N_F; unknown blocks completeness. | original_ID; final_acceptance; F; W_original_x; W_native_D; W_native_unit; I_original_x; C_open; N_receipt; N_customer_return; N_internal_in; N_customer_handover; N_supplier_handover; N_internal_out; N_condemned; N_confirmed_missing; C_close_observed | Q and N_F in original book counts; epsilon_count QA; raw F manufacture/inbound vectors |  |
| electricity_amount | shop_electricity | Use electricity_partition. Register interval kWh=final_register_kWh-initial_register_kWh+reset_delta_kWh+replacement_delta_kWh, with documented signed corrections; exclusive power mode kWh=sum(mean_W*delta_seconds)/3600000. E_kWh=sum disjoint direct/exact assigned kWh plus each active, idle-device or facility shared source kWh times its own fixed same-unit complete driver share; omit proved absent shared ratios. E_MJ=3.6*E_kWh. | source_ID; source_version; meter_ID; parent_meter_ID; contained_submeter_proof; initial_register_kWh; final_register_kWh; initial_time; final_time; reset_delta_kWh; replacement_delta_kWh; measurement_mode; mean_W; delta_seconds; direct_kWh_h; shared_kWh; mode_ID; reserved_processing_seconds_h; all_reserved_processing_seconds; reserved_device_seconds_h; all_reserved_device_seconds; served_floor_m2h_h; all_served_floor_m2h; exact_assigned_kWh_h; applied_layers; overlap_source_stage_ID; calibration_ID; clock_ID; gap_records; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | E_MJ, actual raw MJ before final Q |  |
| original_material_amount | corrugated_carton; kraft_cushion; receipt_paper | Under material_origin G_s_h=direct_source_kg_h+shared_source_kg*reserved_packed_m3_h/all_reserved_packed_m3 for an actual positive shared carton/kraft source; direct-only omits the ratio. Receipt G_s_h uses the disjoint measured line/blank/cut first-use/preuse-failure source-paper portions and qualified uniform-area or direct-segment mode. G_carton,G_kraft,G_receipt sum their respective actual source kg. Under material_source_extent, OWNED_RAW gives V_material_s_x=material_owned_raw_x; PROVIDER_NATIVE gives V_material_s_x=source_actual_native_activity*source_B_x/source_D. This original native activity is m0_s only with actual matching kg/source proof; actual source_original_count is used for a matching Item(s) source. Let V_material_s_x=V_unassigned_material_s_x+sum_all_h(V_exact_material_s_h_x), with actual final-owner extent/applied-layer proof. Mfg_s_h_x=(G_s_h/m0_s)*V_unassigned_material_s_x+V_exact_material_s_h_x. In the no-exact-portion case only, the G_s_h/Q card expands with V_material_s_x/m0_s once. Otherwise that card is linkage/QA and the disjoint raw Mfg_s_h_x is used; never apply G/m0 to exact portions. Original inbound IDs remain their existing disjoint transport pointer, not an additional numerator. Source physical conservation and cumulative ownership G remain distinct. | source_ID; source_version; source_material; source_BOM; source_state; m0_s; original_net_gross_kg; original_tare_kg; original_total_area_m2; source_B_x; source_D; source_native_unit; original_inbound_x; source_portion_ID; first_use_event_ID; preuse_failure_event_ID; original_owner_ID; original_pool_ID; owner_version; direct_source_kg_h; shared_source_kg; reserved_packed_m3_h; all_reserved_packed_m3; actual_geometry; void_partition; line_rectangle_m2_h; all_line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; direct_segment_net_kg; used_area_m2; cumulative_final_origin_export_kg; current_exclusive_origin_states_kg; confirmed_missing_origin_kg; source_origin_residual_kg; scale_calibration_ID; geometry_calibration_ID; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; roll_ID; roll_paper_source_ID; roll_paper_original_net_kg; roll_G_paper_kg_h; core_ID; wrapper_ID; core_wrapper_presence_proof; support_object_BOM; support_object_count; support_B_x; support_D_count; support_native_unit; support_source_ID; support_source_version; support_scope_stage_map; support_old_f_h; support_new_f_h; support_old_V_x; support_new_V_x; support_all_history_owner_map; transport_stage_records; treatment_stage_records; support_old_source_ID; support_old_source_version; support_old_B_x; support_old_D_count; support_new_source_ID; support_new_source_version; support_new_B_x; support_new_D_count; material_source_mode; material_owned_raw_x; material_raw_extent_proof; source_actual_native_activity; source_original_count; source_native_extent_proof; V_unassigned_material_s_x; V_exact_material_s_h_x; material_owner_extent_partition; material_applied_layer_proof; support_source_mode; support_package_extent_proof; support_purchase_scope_proof; support_stage_ID; support_stage_mode; support_stage_object_ID; support_stage_scope_proof; support_stage_actual_native_activity_j; support_stage_provider_B_j_x; support_stage_provider_D_j; support_stage_native_unit_j; support_stage_owned_raw_j_x; support_stage_source_ID; support_stage_source_version; support_stage_event_ID; support_stage_attribution_level; support_stage_applied_layers; V_unassigned_support_x; V_exact_support_h_x; support_owner_extent_partition; support_exact_paper_owner_proof; support_old_V_unassigned_x; support_new_V_unassigned_x; support_old_V_exact_h_x; support_new_V_exact_h_x | G_carton,G_kraft,G_receipt kg; V_material_s_x and Mfg_s_h_x in actual raw exchange unit x; derived V_material_s_x/m0_s in x/kg only in the no-exact-portion mode; original inbound transport pointers unchanged |  |
| asset_amount | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | Apply asset_lifetime exclusive source modes to each actual object_count=1. COMPLETE_PACKAGE: V_owned_x=object_count*B_asset_x/D_asset with proved complete same-object/same-extent package. STAGE_ASSEMBLY: V_purchase_x=object_count*B_asset_x/D_asset for purchase-manufacture only; V_owned_x=V_purchase_x+sum_disjoint_j(V_stage_j_x), where provider-native stages use actual stage activity*their own B/D and already-owned raw stages retain their actual x without another D or activity share. Partition V_owned_x=V_unassigned_asset_x+sum_all_h(V_exact_asset_h_x) under actual source/lifetime-owner proofs. f_h=e_recorded_h/L_expected before final retirement; at retirement f_h=e_actual_h/sum_all_history(e_actual). Numerator_asset_h_x=f_h*V_unassigned_asset_x+V_exact_asset_h_x. A_asset=sum actual f_h count equivalents is linkage/QA; never multiply it by an averaged class vector or by a source already assigned to h. At every life/BOM/source correction replace each original historical numerator using delta_asset_h_x=(new_f_h*new_V_unassigned_asset_x+new_V_exact_asset_h_x)-(old_f_h*old_V_unassigned_asset_x+old_V_exact_asset_h_x). Every old/new vector retains its actual same object_count1/nativeD and separate stage extents. No single-object event is added into multi-object manufacturing B before division. Exposure units and all-history rules remain asset_exposure. | asset_ID; model_ID; object_set_ID; BOM; object_count; asset_source_ID; asset_version; B_asset_x; D_asset; native_unit; scope_stage_map; maintenance_source_ID; maintenance_B_x; maintenance_D; maintenance_native_unit; maintenance_actual_activity; transport_stage_records; treatment_stage_records; old_source_ID; old_version; old_B_asset_x; old_D_asset; old_f_h; new_f_h; old_V_owned_x; new_V_owned_x; geometry_vertices; void_geometry; shelf_level_ID; served_footprint_m2; reserved_shelf_m2; interval_start; interval_end; physical_interval_seconds; reserved_use_seconds_h; all_reserved_use_seconds; capture_union_m2h_h; all_capture_union_m2h; original_capture_map_ID; direct_only_proof; e_recorded_h; L_expected; lifetime_unit; all_history_actual_e; retirement_evidence; terminal_gross_kg; terminal_tare_kg; terminal_net_kg; removed_part_ID; already_contained_source_stage_ID; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; bin_internal_geometry; reserved_bin_m3seconds_h; all_reserved_bin_m3seconds; capture_ID; storage_slot_ID; block_ID; block_interval_start; block_interval_end; block_reserved_byte_seconds; all_block_reserved_byte_seconds; original_capture_owner_share; capture_owner_pool_version; served_footprint_m2_h; reserved_shelf_m2_h; field_of_view_zone_ID; field_of_view_polygon; capture_time; visible_zone_reserved_shelf_m2_h; all_visible_zone_reserved_shelf_m2; instrument_purpose_at_freeze; purpose_freeze_time; sole_incremental_study_proof; purpose_change_event_ID; actual_use_purpose; actual_use_start; actual_use_end; actual_use_beneficiaries; asset_source_mode; package_extent_proof; purchase_scope_proof; stage_ID; stage_mode; stage_object_ID; stage_scope_proof; stage_actual_native_activity_j; stage_provider_B_j_x; stage_provider_D_j; stage_native_unit_j; stage_owned_raw_j_x; stage_source_ID; stage_source_version; stage_event_ID; stage_attribution_level; stage_applied_layers; V_unassigned_asset_x; V_exact_asset_h_x; asset_owner_extent_partition; exact_lifetime_owner_proof; old_V_unassigned_asset_x; new_V_unassigned_asset_x; old_V_exact_asset_h_x; new_V_exact_asset_h_x | A_shop_structure,A_book_rack,A_checkout_counter,A_lighting_fixture,A_ventilation_fan,A_pos_computer,A_payment_terminal,A_barcode_scanner,A_receipt_printer,A_network_router,A_network_modem,A_cctv_camera,A_cctv_recorder,A_routine_balance,A_waste_bin count-equivalents and individual raw asset vectors/deltas; Numerator_asset_h_x and delta_asset_h_x in actual raw exchange unit x, source extents restored before lifetime ownership |  |
| bounded_job_amount | payment_authorization; retail_administration; book_inspection; label_printing; floor_cleaning; sanitary_access; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | Use job_ownership and job_source_partition. J_payment,J_admin,J_qa,J_label are sums of actual direct original task counts plus complete shared original request shares. J_sanitary sums direct original occasion counts or fixed reserved-facility-second shares; M_clean sums the original frozen booked reserved m2, never successful_worked_m2. Independent native all-owner D_job remains fixed. For each original source-stage B_job_all_x=B_unassigned_job_x+sum_allh(B_exact_h_x); B_job_h_x=(q_job_h/D_job)*B_unassigned_job_x+B_exact_h_x, restoring source-native normalized components by their independent source_native_D before this once-only partition. Exact-owner extents never receive a second job share. All source transport, treatment and asset contributions first use their matching physical methods. Residual J_book_residual_job,J_carton_residual_job,J_kraft_residual_job,J_receipt_residual_job use the same original all-owner task count and source-stage partition, with U/full and actual partial/handling physical sources under treatment_stages. Their complete original source includes actual transport once; do not expand it again through standalone transport or the physical waste-dispatch cards. | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; reserved_facility_seconds_h; all_reserved_facility_seconds; booked_reserved_m2_h; all_booked_reserved_m2; successful_worked_m2; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps | J_payment,J_admin,J_qa,J_label,J_sanitary original task/occasion count; M_clean reserved m2; typed raw B_job_h_x; J_book_residual_job,J_carton_residual_job,J_kraft_residual_job,J_receipt_residual_job original request count |  |
| network_amount | internet_access | H_net=sum(interval_direct_h+interval_shared_h*endpoint_seconds_h/all_endpoint_seconds), only for actual positive shared intervals; direct-only uses interval_direct_h, exact FINAL_OWNER starts exact_assigned_hours_h. Apply network_partition and original B_net_x/D_net once. | connection_interval_ID; provider_ID; source_ID; source_version; interval_start; interval_end; source_hours; interval_direct_h; interval_shared_h; endpoint_ID; endpoint_seconds_h; all_endpoint_seconds; exact_assigned_hours_h; D_net; B_net_x; source_exchange_unit; source_native_unit; original_owner_ID; original_pool_ID; owner_version; applied_layers; local_router_overlap_ID; remote_boundary; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | H_net h and raw network source vector |  |
| transport_amount | loaded_road; empty_road; idle_road | For each source segment raw loaded activity=(actual_loaded_payload_kg/1000)*actual_distance_km; empty activity=actual_distance_km; powered-idle activity=idle_seconds/3600. Start actual_assigned_activity at its proven scope or actual_source_activity at SOURCE, apply only remaining layers of transport_modes using driver_target_by_layer/driver_all_by_layer for that same mode. Sum T_loaded in t*km, T_empty in vehicle*km and T_idle in vehicle*h separately; original transport_B_x/transport_D expands in each matching native unit. Assets/support/material sources receive their actual original-purpose share before their own fixed ownership/lifetime rules; do not charge them again as a free-standing retail transport source. | source_ID; source_version; provider_ID; vehicle_ID; vehicle_technical_payload_kg; operational_allowable_payload_kg; actual_tare_kg; capacity_eligibility_proof; mode; segment_ID; segment_start; segment_end; actual_loaded_payload_kg; actual_distance_km; idle_seconds; consignment_ID; event_ID; original_purpose_owner_ID; original_pool_ID; owner_version; predeparture_reservation_time; frozen_reserved_payload_kg; driver_target_by_layer; driver_all_by_layer; actual_source_activity; actual_assigned_activity; assigned_scope; applied_layers; transport_B_x; transport_D; transport_native_unit; source_exchange_unit; goods_F_original_ID; asset_ID; job_ID; overlap_source_stage_ID; route_clock_ID; weigh_calibration_ID; distance_calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; source_destination | T_loaded,T_empty,T_idle and disjoint original-purpose raw transport vectors |  |
| residual_amount | discarded_book; discarded_carton; discarded_kraft; discarded_receipt | D_carrier=sum actual physical D_dispatch_kg for unique carrier/event dispatches; do not subtract stock/returns again. H_pred=held_open_kg+condemned_added_kg+actual_returned_carrier_kg+delta_retained_net_kg-physical_dispatch_kg-sample_exit_kg-confirmed_missing_held_kg. delta_retained_net_kg=sum((retained_end_gross_kg-retained_end_tare_kg)-(retained_start_gross_kg-retained_start_tare_kg)) only for independently identified same retained event-free portions with both times/calibrations. epsilon_held=held_close_observed_kg-H_pred; positive is observed excess and negative observed deficit. Never infer delta from epsilon. Full raw treatment expands only unique U_unique_pretreatment_kg with matching full_B_x/full_D. Here net_kg_i=sample_gross_kg_i-sample_tare_kg_i and time_i=sample_time_i for each actually observed sample; entry/exit/event-boundary samples use the same named series. Partial stage kg*h=sum(((net_kg_i+net_kg_next)/2)*(time_next-time_i)/3600) over complete disjoint observed intervals; propagate sample/clock uncertainty and gaps, retaining event boundaries/lineage. Every shared lower layer follows completed-U or the same actual kg*h under treatment_stages. D/R/U and outcome edits remain independent. | carrier_ID; source_origin_ID; original_ID; consignment_ID; event_ID; attempt_ID; return_ID; portion_ID; parent_portion_ID; state; receiver_ID; receiver_acceptance; D_dispatch_kg; R_intake_kg; U_unique_pretreatment_kg; full_completion_proof; full_B_x; full_D; full_native_unit; partial_B_x; partial_D; partial_native_unit; source_exchange_unit; actual_assigned_stage_quantity; assigned_scope; applied_layers; gross_kg; external_holder_tare_kg; net_kg; entry_time; exit_time; event_boundary_time; sample_time; sample_gross_kg; sample_tare_kg; qualified_cadence; response_configuration; gap_start; gap_end; coverage; measurement_uncertainty; stage_target_kg_h; all_stage_kg_h; completed_U_target_kg; all_completed_U_kg; original_owner_ID; original_pool_ID; owner_version; held_open_kg; condemned_added_kg; actual_returned_carrier_kg; physical_dispatch_kg; sample_exit_kg; confirmed_missing_held_kg; retained_portion_ID; retained_start_gross_kg; retained_start_tare_kg; retained_end_gross_kg; retained_end_tare_kg; retained_start_time; retained_end_time; event_free_proof; held_close_observed_kg; scale_calibration_ID; holder_asset_ID; clock_ID; overlap_source_stage_ID; job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; absence_proof; calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; request_single_carrier_state_proof; request_single_owner_pool_proof; paper_print_state; thermal_coating_scope; paper_state_mixture; receiver_paper_state_acceptance; receiver_treatment_paper_state_scope | D_discarded_book,D_discarded_carton,D_discarded_kraft,D_discarded_receipt kg; epsilon_held QA; raw complete/partial treatment vectors |  |
| final_inventory | all inventory rows | Apply completion_once: final_x=(raw_core_x+sum_disjoint_external_raw_x+sum_historical_replacement_delta_x)/Q with source/event/object/stage/owner/pool/version deduplication. raw_core_x includes actual F manufacture and independent F inbound, local electricity/materials and each actual asset/support/logistics/treatment branch under their own rules. Every B_x/D has its own independent positive native denominator; restore normalized z_x*D before addition, and never restore a raw B again. Physical waste dispatch cards describe movements and must not automatically link all D to a full-treatment provider; only independently verified U/partial sources characterize treatment. Q>0 and complete identities, sources, unknowns and responsibility histories are prerequisites. Here raw_core_x is the already formed compatible raw sum of acceptance_and_original/electricity_amount/original_material_amount/asset_amount/bounded_job_amount/network_amount/transport_amount/residual_amount; historical_replacement_delta_x is the actual asset_amount delta. external_B_x,external_z_x,external_D are the protocol-collected original source aliases, each reconciled to its one existing core/support source. Define external_raw_x as only a source extent absent from raw_core_x, after exact source/event/stage/pool/version comparison; if all required sources already sit in raw_core_x the external sum is empty. Every lifetime correction either replaces its old core entry before summation OR appears as the matching delta beside an unreplaced old entry, exclusively, never both. external_reference_unit and external_exchange_unit are distinct. No arbitrary unspecified completion module is admitted. roll_support_amount contributes each disjoint complete core/wrapper raw lifecycle source once; these are absent from standalone transport/waste-source sums. | Q; N_F; E_MJ; G_carton; G_kraft; G_receipt; A_asset; J_payment; J_admin; J_qa; J_label; J_sanitary; M_clean; H_net; T_loaded; T_empty; T_idle; D_carrier; raw_core_x; external_B_x; external_D; external_z_x; historical_replacement_delta_x; source_ID; event_ID; asset_ID; actual_stage_ID; original_owner_ID; original_pool_ID; owner_version; C_core; C_wrapper | final_x per one accepted reference service, separately by actual exchange/property/unit |  |
| roll_support_amount | receipt_roll_core; receipt_roll_wrapper | m_roll=roll_paper_original_net_kg; f_h=roll_G_paper_kg_h/m_roll, using the same original source G and m0. Each support_object_count=1. Under roll_support_lifecycle COMPLETE_PACKAGE, V_owned_support_x=support_object_count*support_B_x/support_D_count only for actual proved complete same-object/same-extent source. In STAGE_ASSEMBLY this count1/nativeD term is purchase-manufacture only; add each already-original-object stage once using its actual native activity*own B/D, or preserve actual already-expanded raw x directly. Never divide those single-object stages by manufacturing support_D_count. Partition V_owned_support_x=V_unassigned_support_x+sum_all_h(V_exact_support_h_x); Numerator_support_h_x=f_h*V_unassigned_support_x+V_exact_support_h_x, without a second G/m_roll on exact portions. C_core,C_wrapper sum actual f_h count equivalents as linkage only. Every old/new historical numerator and delta_support_h_x follows roll_support_lifecycle, retaining original count1 and actual independent native stage denominators. Proved absent object omits its branch; actual positive m_roll and every D that is evaluated remain mandatory. | source_ID; source_version; source_material; source_BOM; source_state; m0_s; original_net_gross_kg; original_tare_kg; original_total_area_m2; source_B_x; source_D; source_native_unit; original_inbound_x; source_portion_ID; first_use_event_ID; preuse_failure_event_ID; original_owner_ID; original_pool_ID; owner_version; direct_source_kg_h; shared_source_kg; reserved_packed_m3_h; all_reserved_packed_m3; actual_geometry; void_partition; line_rectangle_m2_h; all_line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; direct_segment_net_kg; used_area_m2; cumulative_final_origin_export_kg; current_exclusive_origin_states_kg; confirmed_missing_origin_kg; source_origin_residual_kg; scale_calibration_ID; geometry_calibration_ID; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; roll_ID; roll_paper_source_ID; roll_paper_original_net_kg; roll_G_paper_kg_h; core_ID; wrapper_ID; core_wrapper_presence_proof; support_object_BOM; support_object_count; support_B_x; support_D_count; support_native_unit; support_source_ID; support_source_version; support_scope_stage_map; support_old_f_h; support_new_f_h; support_old_V_x; support_new_V_x; support_all_history_owner_map; transport_stage_records; treatment_stage_records; support_old_source_ID; support_old_source_version; support_old_B_x; support_old_D_count; support_new_source_ID; support_new_source_version; support_new_B_x; support_new_D_count; material_source_mode; material_owned_raw_x; material_raw_extent_proof; source_actual_native_activity; source_original_count; source_native_extent_proof; V_unassigned_material_s_x; V_exact_material_s_h_x; material_owner_extent_partition; material_applied_layer_proof; support_source_mode; support_package_extent_proof; support_purchase_scope_proof; support_stage_ID; support_stage_mode; support_stage_object_ID; support_stage_scope_proof; support_stage_actual_native_activity_j; support_stage_provider_B_j_x; support_stage_provider_D_j; support_stage_native_unit_j; support_stage_owned_raw_j_x; support_stage_source_ID; support_stage_source_version; support_stage_event_ID; support_stage_attribution_level; support_stage_applied_layers; V_unassigned_support_x; V_exact_support_h_x; support_owner_extent_partition; support_exact_paper_owner_proof; support_old_V_unassigned_x; support_new_V_unassigned_x; support_old_V_exact_h_x; support_new_V_exact_h_x | C_core,C_wrapper count-equivalent linkage; V_owned_support_x,Numerator_support_h_x,delta_support_h_x in actual raw exchange unit x |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| edition_admission | all inventory rows | Verify each actual colophon, printing line, complete collation and supplier whole-book BOM; resolve any actual source discrepancy against that printing. The historical192/176-page conflict applies to the Gatsby example only, not every class member. No composition or field mass is inferred from public metadata. Where assigned, the actual ISBN is traceability evidence and cannot replace printing/collation proof. | Actual lot originals, independently recorded collation and source-stage/BOM coverage |
| quantity_lineage | all inventory rows | All collection fields retain typed raw units, actual state/medium, interval and unique original lineage, with positive native D/L/Q wherever evaluated. Only fully proved absent conditional sources may be omitted; unknown is incomplete. Measure per protocol; nominal values and balance residuals never substitute for actual quantities. | Calibration, original register/trajectory records, clock coverage, uncertainty and independent QA |
| source_package_completeness | all inventory rows | Verify each actual complete physical object or bounded service against full real constituents/stages/native D and actual assigned scope. No supplier webpage proves an LCI. Every necessary routine object, provider remote source, failed/idle/reverse stage and carrier treatment is accounted once. All bookshop, bindery, event, school, stationery and other beneficiaries remain in shared denominators. | Original scope/BOM/native vectors, overlap map and source-stage conservation |
| bilingual_machine_quality | all inventory rows | Actual English/Chinese reference, row identity/direction/type/name/property/unit/formula/basis, rule conditions, protocol12 fields, raw lists, Inputs and source Used for must agree substantively. Unbound row identities need actual official original-state/name/property/unit/compartment verification before use. Candidate alignment or finite checks do not establish scientific approval. | Independent actual parsed-field audit, original identity receipts/hashes and scientific review record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| reference_validity | retail_service | Require the same admitted actual whole edition and final original-ID Q>0; no double revocation subtraction or new count for resale/status changes. Preserve every failed/zero-output raw pool. |  |
| balance_and_fate | all inventory rows | Require independent physical count and carrier kg stock checks with consistent observed-minus-predicted signs, actual state-change measurements, distinct confirmed missing and unresolved residuals. S/F/T/O conservation and recipient continuation must close without making external retained failures waste or quarantine a revoked sale. |  |
| native_coverage | all inventory rows | All actual core/support/assets/transport/full and partial treatment sources need fixed executed methods, typed original B/D, original owner/pool/version and complete lower-layer drivers. Exact-assigned amounts remain actual amounts; no second owner/job/lifetime fraction. Complete proved absence omits only the absent branch; unknown remains incomplete. |  |
| machine_projection | all inventory rows | Every card/process/protocol/rule/source ID and every12 protocol semantic column must appear in actual bilingual parsed business fields. Required ordinary-prose obligations are in these supported rule tables; generated source retention and schema/fingerprint checks alone are insufficient. Pending official row binding and independent scientific/translation review prevent publication. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Incremental RETAIL service only for the same admitted route; separately declared GOODS may add original S complete manufacture and I once |
| allowed_use | Transparent same-printing route modelling after complete actual data/native source matching |
| excluded_use | No representation of whole62251, incompatible physical product/binding routes or whole-book environmental claims; candidate/finite checks do not imply approval |
| required_metadata | All required qualifiers, original source reference-unit B/D, responsibility/event/stage/version and shared beneficiaries |
| required_quality_disclosure | Disclose source conflicts, unbound identities, field gaps, uncertainty, lifetime revisions and all exclusions; unknown completeness cannot be labelled complete |
| update_trigger | Printing/BOM, route/plant, beneficiaries, source stage, return/acceptance, lifetime or treatment changes replace affected original versions |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-62251 | official_guidance | UNSD CPC Version3.0 subclass62251, explanatory note: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62251 | Classifies specialized trade in printed-book group322 and other listed print/stationery groups; this admitted literary-novel paperback class is narrower. |
| penguin-gatsby | handbook | Penguin, The Great Gatsby, ISBN9780141182636, current paperback Details, published27/02/2025: https://www.penguin.co.uk/books/56606/the-great-gatsby-by-fitzgerald-f-scott/9780141182636 | Original publisher edition identity and192-page configuration only; nominal dimensions/mass are not actual lot/BOM/LCI quantities. |
| wells-gatsby | handbook | P&G Wells Booksellers, The Great Gatsby product page, SKU9780141182636: https://www.pgwells.co.uk/shop/classics/the-great-gatsby-3/ | Actual specialist offer and conflicting176-page metadata; not proof of matching2025 printing, counter stock or environmental inventory. |
| wells-about | handbook | P&G Wells Booksellers, About: https://www.pgwells.co.uk/about/ | Real11CollegeStreet physical bookshop history and premises context; no current measured geometry, heating absence or branch throughput claim. |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, sections6.3.4,7.2,9.2, Tables9.1/9.2 (PDF pages33–36,64–67): https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional-unit, declared boundary and subdivision/physical-allocation principles. Exact PCR equations, asset inclusion and no-plant route are author methods, not source-prescribed defaults or a full-conformity claim. |
