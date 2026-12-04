---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fruits-and-vegetables
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Counter retail of heat-preserved pineapple slices in juice in original metal cans

## 1. Scope and Applicability

This candidate method covers walk-in staff-assisted counter retail of factory-sealed, thermally preserved, peeled and cored Ananas comosus circular slices/rings in pineapple juice, optionally containing citric acid, in original metal cans released for ambient storage. The reusable class is independent of brand and can size. Each dataset is one homogeneous configuration g: manufacturer/site/region and lot; cultivar and slice style; actual recipe/juice concentration and acid status; thermal preservation route; can metal/body/end/seam/coating and attached label; nominal/measured fill; original pack and released storage/life. Different g values and source/provider/stage versions remain separate strata with their own quantities and vectors under sb_class and sb_native. No juice, acid, can, mass, recipe or storage value is inherited from a case. Fresh, frozen, chilled, syrup, mixed-fruit, other fruit/styles, nonmetal container, drained/repacked/retailer-processed and other-channel routes are excluded. Independent sacrificial QA is allowed; customer sale units remain unopened. This is a partial incremental RETAIL core with mandatory actual support/freight/treatment completion under calc_complete; successful merchandise production is added only in a separately named GOODS system. CPC62221 also covers012/013/213/214; this is a narrower214 subset. Del Monte20oz and15.25oz manufacturer presentations are examples only; their conflicting juice/heavy-syrup wording proves neither actual lot recipe, complete BOM, LCI nor store qualification.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fruits-and-vegetables |
| classification_refs | CPC3.0 62221; narrower |
| covered_products | Physical fruit-specialist counter service for one homogeneous g of original metal-can heat-preserved pineapple circular slices/rings in pineapple juice, optional citric acid; brand and size are parameters |
| excluded_products | Fresh/frozen/chilled/mixed/syrup/other-fruit/other-style/nonmetal/drained/retailer-cut/repacked goods and other channels |
| representative_product | Del Monte juice-slice can presentations20oz and15.25oz are evidence cases only; any manufacturer meeting sb_class may use its own g/BOM/release/source records |
| production_route | Supplier thermal processing/sealing->receipt->ambient holding/display->assisted counter acceptance; separate refusal/rework/returns/sacrificial QA |
| market_state | Unopened original-can sale; independent sacrificial QA yields no service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Counter retail service for one finally accepted original metal can of heat-preserved pineapple slices in pineapple juice |
| How much | One final-valid accepted original-can retail service |
| How well | Physical/release/integrity acceptance under sb_spec, not payment alone |
| How long or cycle | Prospectively fixed pool from receiving through final acceptance, late events replace original version |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Counter retail service for one finally accepted original metal can of heat-preserved pineapple slices in pineapple juice |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | producer region and SKU/GTIN; species and slice style; recipe revision and liquid medium; nominal and measured original fill; complete can and packing BOM; thermal process and shelf-life release; specialist branch and counter channel; receiving and final acceptance gates; pool period cutoff and version; no-plant full-area/time evidence; source provider and ownership boundaries; partial core and RETAIL/GOODS completion |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | retail_service; failed_original; customer_custody; supplier_custody | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Service Q, original background units and physical events are independently counted; no nominal-fill or drained-mass conversion to service |
| measure_mass | cleaning_water; cleaning_effluent; whole_can_waste; opened_qa_waste; carton_waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Actual same-state whole carrier net mass, inlet/outlet density under calc_clean; no substitute for original manufacture reference |
| measure_energy | retail_ac; hygiene_ac; qa_ac | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | calc_power fixes3.6MJ/kWh; operating measurement is not rated power |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Retail receiving custody of heat-processed sealed original can |
| starting_condition_role | foreground_service |
| product_classification_scope | Narrower214 preserved-fruit subset of62221 |
| recursive_input_rule | No recursive retail-service manufacture; failed W_F is actual Product input, only two custody satellites are uncharacterized |
| upstream_dataset_requirement | Complete W, independent I and actual support under calc_complete; successful S only in GOODS |
| disclosure | Partial core, mandatory completion, gaps, uncertainty and exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_class | all inventory rows | Admit only ambient-released original metal cans of heat-preserved peeled/cored Ananas comosus circular slices/rings in pineapple juice with optional citric acid, unopened for customer sale in the sb_route physical specialist counter channel. Brand, manufacturer, cultivar, original can size and acid presence may vary only as separate homogeneous g strata with actual recipe, juice concentration, thermal route, can metal/coating/closure/label/BOM, fill, packing, release and supplier evidence. No cross-g exchange equivalence or averaging by nominal can count; publish each g reference separately. Another manufacturer follows these same ownership, physical-ledger, source-restoration, all-beneficiary and final-Q methods using its own verified data. Exclude other fruit/style, syrup/mixed/additional ingredients, fresh/frozen/chilled, nonmetal/aseptic pouch/glass, drained/repacked/retailer processing and other channels. Retail rework means inspection/quarantine/administrative re-entry only; opening/resealing/repacking never becomes an admitted sale. Case pages and old Codex define possible class structure only, not current compliance, complete BOM, LCI or actual store eligibility. | codex-pineapple-1981; un-cpc-62221 |
| sb_native | all inventory rows | Retain original g; source k; component X; actual native activity n_gk; source exchange numerator A_gkr; original reference denominator D_gk with unit/output gate/period/state; and all-beneficiary allocation h separately. Three mutually exclusive source representations per source-stage-extent: RAW uses A_gkr*n_gk/D_gk; NORMALIZED uses x_gkr*n_gk with evidenced x=A/D (restore A=x*D only once for source reconciliation); EXACT_ATTRIBUTED_RAW uses proven already-attributed original exchange numerator for its exact g/h/pool/version and skips only documented applied layers. Never multiply an already raw source by D, use reference D as observed activity, or pass an already Q-normalized final vector through allocation again. Native mass/count/area/energy is preserved and converted only by measured same-g reference mass or actual composition; n is not sale Q. Sum disjoint source/component numerators, attribute once using method-specific h layers, divide final Q once. Complete can/asset/contract packages and included X are mutually exclusive with separate components; partial sources require a signed disjoint X/stage coverage map and named atomic cards for gaps before completion. Positive activity with unknown/zero compatible D or unknown scope blocks completion, never zero. | ghgp-product-2011 |
| sb_executed | all inventory rows | Maintain independent original-source S/F/T/O ownership and actual retail-event burden ledgers. Preserve original_ID/g during return, rejection, administrative rework, stock re-entry, sampling, loss and resale; service counts each finally accepted original at most once. Original W/I follows current responsibility; every already executed receipt, rejection, return, idle, cleaning, maintenance, transport and treatment keeps its actual original event-pool numerator even after later sale/transfer/refund. Physical custody, responsibility and invoice cancellation are distinct; unknown is retained. Record pre-use asset breakage/loss and executed repair/installation/carriage even if no exposure or output occurs; never vanish them through zero service or salvage credit. Quarantine nonconforming-route activity in a disclosed separate stratum; retain its real resources and responsibility, never silently make it eligible. | ghgp-product-2011 |
| sb_lifetime | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | For each actual asset j, expected lifetime denominator L_expected_j spans its evidenced full all-owner/all-use life in the same exposure unit, not current g/pool Q or current reservations. At retirement E_actual_j includes every historical beneficiary, other product classes and owners, closed/idle reservations and measured use; historical f updates replace all prior owner versions. Operation uses current all-beneficiary measured drivers independently of manufacture/lifetime f. Repair, maintenance, freight and EOL first attach to the exact asset scope and share that life once unless proven already attributed. Zero measured lifetime after pre-use loss cannot justify 0/0: retain whole actual manufacturing/installation/repair/carriage/loss treatment in the prospectively documented procurement-purpose/reserved-capacity beneficiary ledger across all beneficiaries; unknown ownership/reservation blocks completion. No arbitrary default lifetime or loss-free assumption. | ghgp-product-2011 |
| sb_route | all inventory rows | Require dated branch assortment/merchandising records proving fruit/vegetable specialization, the actual admitted configuration g physically on shelf, staff-assisted consumer counter transaction and actual custody transfer. Online/wholesale/delivery listings establish none of these. Exclude mixed-assortment non-specialized stores, wholesale, online selling, click-and-collect, delivery and food service. Survey every serving receiving/backroom/display/counter/return/held-waste/staff/sanitary/support area, including direct/shared/landlord/leased/temporary/standby facilities. For the entire pool including open/closed/idle/maintenance intervals require agreeing inventory/contracts, landlord records, circuit surveys and dated inspections proving no product/facility heating/cooling (including purchased and nonrefrigerant), stationary combustion or refrigerant equipment. Unknown or actual serving plant fails applicability until reviewed typed plant-specific operation/leak/medium methods exist. Necessary lighting, POS, network, security, administration, cleaning and QA remain included. | un-cpc-62221; jrc-retail-2013 |
| sb_spec | failed_original; retail_service; customer_custody; supplier_custody | For the Del Monte evidence case only, page title and ingredients identify juice/acid while marketing says heavy syrup; retain the conflict and obtain actual lot evidence rather than inheriting either claim. Pictured20 oz(567g) and listed15.25oz are examples, not class size limits or measured fill; nutrition serving arithmetic never establishes whole-can contents. Before completion verify actual lot/GTIN/region/recipe, thermal/storage/shelf-life release, original fruit/juice/acid quantities with contained water, measured original net contents; drained fruit is a distinct quantity and cannot be inferred from net fill. Obtain complete can body/end/seam/coating/label/ink/adhesive and secondary/tertiary packing BOM with actual masses and vectors. Non-BPA does not identify coating chemistry; appearance does not identify metal. W_i is strictly the original contents plus can body/end/seam/coating and directly attached label/ink/adhesive manufacture at supplier dispatch; it EXCLUDES the separately inventoried corrugated carton and any other separately inventoried secondary/tertiary packing. W_c/I_c belong only to that complete carton, while I_i belongs only to the can source portion of initial inbound; shared shipment activity is partitioned by actual source portions under calc_transport, never assigned in full to both. If an original supplier W or I already bundles cartons/packing, require signed original stage/component inventory evidence to separate or reconstruct the exclusive can and carton vectors, preserving original source totals and exact stage/source IDs; no arbitrary mass split of environmental vectors. Unknown separation blocks completion. No component add-on duplicates W_i. A complete disjoint component alternative needs separate cards first. Sale acceptance requires intact can, legible lot/date, valid released life and documented inspection; seam/dent/corrosion/leak/bulge/rejected units are quarantined. No numerical safety limit is invented. | delmonte-pineapple-juice; codex-pineapple-1981 |
| sb_owner | failed_original; retail_service; customer_custody; supplier_custody | Begin at retailer receiving custody; end at final-valid physical consumer acceptance with later reversal corrections to the original pool. W_i covers only the complete can/contents/direct-label object at supplier dispatch, excluding separate carton/packing under sb_spec; I_i is only its exclusive source portion of first inbound from dispatch to receiving, separate from I_c. Bundled inbound needs proven stage separation and one count; unknown separation is incomplete. At each cutoff one-hot S_i/F_i/T_i/O_i sum1: final-valid sale; failed/lost/sacrificed/nonvalid externally retained under retailer responsibility; documented transfer of continuing W/I responsibility; and open/unresolved stock. T needs recipient/system/source transfer agreement; supplier return never automatically cancels background. RETAIL includes W_F by failed_original and independent I_F by completion. S W/I belongs only to separate GOODS; T/O carries original sources. Resale never repeats W/I. Financial refund with valid acceptance changes neither Q nor movement; revocation without return removes service and revises original numerator/ownership even if goods stay outside. Current S/F/T/O reassigns original W_i and initial I_i only; actual retailer rework/return/QA/waste/other event burdens remain with their original event pool regardless of later S or T. Late revisions replace measured event records only when corrected, and recalculate their original-pool final Q, never erase real events. | ghgp-product-2011 |
| sb_integrity | all inventory rows | Thermal processing makes a fresh-produce respiration equation inappropriate; sealing does not establish zero permeability/leakage, constant wet mass or zero outside flux. Record actual integrity events and independent intact/held-carrier endpoint weights. Quarantine failed cans in identified contained carriers. Internal juice, vapor or captured condensate is not an outdoor elementary exchange; measure actual whole carriers/capture stocks/sample fates. Do not infer gas/dry mass from wet loss. Actual exterior transfer, fermentation suspicion or unexplained change needs a reviewed species/state/path-specific atomic extension with independent validated measurement/background/direction handling before completeness; unknown stays incomplete, never zero. No generic gas model is imposed on the admitted processed route. | codex-pineapple-1981 |
| sb_complete | all inventory rows | The displayed core is partial: asset cards cover manufacture/installation; AC covers local operation. calc_complete mandates disjoint I_F, all actual carton/source/asset/QA/waste carriage, backend service vectors, asset repair/EOL and actual full/partial treatment. Only customer_custody and supplier_custody are uncharacterized physical satellites; waste outputs require treatment. Any real extra cleaner, paper, bag, film/pallet, sanitary resource, absorbent, gas or changed carrier needs a named bilingual atomic card/protocol/method and sync before completeness. No generic other-input or zero omission. Customer travel/use/cooking/household can disposal is excluded/disclosed; no substitution credit. Necessary staff/support occupation stays in completion. Full RETAIL does not require S manufacture. | ghgp-product-2011; jrc-retail-2013 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receiving | Receiving and source ownership | required | All accepted/rejected/missing original receipts and original packing | foreground service | Q |
| retail | Ambient holding and assisted counter transfer | required | Whole pool including failed/idle/late-return events | foreground service | Q |
| infrastructure | Complete asset manufacture and lifetime attribution | required | Actual serving structural/display/checkout/light/network/security/cloth assets | foreground service | Q |
| hygiene | Water-only exterior shelf cleaning | required | Actual passes plus documented no-event intervals and sanitary completion | foreground service | Q |
| quality | Routine inspection and sacrificial verification | required | Routine records and independent sample runs including failures | foreground service | Q |
| residual | Contained carrier holding and dispatch | required | Every condemnation/sample/dispatch/return and retained stock interval | foreground service | Q |
| transport | Disjoint carriage and final vector completion | required | Every actual original source leg and omitted-stage module, proven absence if none | foreground service | Q |

### Process: Receiving and source ownership (`receiving`)

#### Inputs

##### Product flows

###### Original complete metal can of heat-preserved pineapple slices in pineapple juice (`failed_original`)

Only original source equivalents with current F responsibility enter manufacture, including failed, missing and sacrificed units; this is not all receipts. Use per-original complete dispatch vector W_i and independent inbound completion. Calculation methods: calc_goods. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Original complete metal can of heat-preserved pineapple slices in pineapple juice
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_F/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: delmonte-pineapple-juice; ghgp-product-2011

###### Complete original corrugated shipping carton for one admitted can configuration (`carton_input`)

One actual homogeneous carton model with all board, print, adhesive and closures; original complete container count, not contained can kg. Calculation methods: calc_carton. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete original corrugated shipping carton for one admitted can configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributed original carton count/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carton`
- Sources: jrc-retail-2013

### Process: Ambient holding and assisted counter transfer (`retail`)

#### Inputs

##### Product flows

###### Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`retail_ac`)

Local lighting, POS, router, security and actually serving support electricity at point of use, with disjoint active/idle/fixed sources. Provider/voltage/mix are not established by the flow UUID. Calculation methods: calc_power. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_h_MJ/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail_power`
- Sources: ghgp-product-2011

###### Contracted branch network access connection (`network_access`)

Actual original connection source hours, provider excludes endpoint electricity/capital and payment/admin/capture/storage services. Calculation methods: calc_digital. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Contracted branch network access connection
- Flow property / unit: Duration / h
- Amount rule: sum_z(sourceh_z*endpoint_reserved_seconds_z_h/all_endpoint_reserved_seconds_z)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: ghgp-product-2011

###### Complete backend counter payment-authorization event (`payment_event`)

One actual protocol-defined authorization attempt including failed attempt handling; mixed-basket processing shares are measured. Calculation methods: calc_digital. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete backend counter payment-authorization event
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_z(n_z*target_processing_seconds_z_h/all_processing_seconds_z)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: ghgp-product-2011

###### Complete backend branch stock-record processing event (`admin_event`)

One actual fixed record-processing operation with constituent/source scope, not a generic overhead item. Calculation methods: calc_digital. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete backend branch stock-record processing event
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_z(n_z*target_processing_seconds_z_h/all_processing_seconds_z)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: ghgp-product-2011

###### Backend production of one original branch security capture frame (`capture_event`)

One ORIGINAL FRAME is this card unit. Collect original n_capture_c and original D_capture_frames both in original frames and B_capture scope, with frozen FOV map. Other provider units fail this frame method. Local camera operation/capital stays separate. Calculation methods: calc_digital. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Backend production of one original branch security capture frame
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_c(n_capture_c*a_c_h)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: ghgp-product-2011

###### Backend retention of original branch security data (`storage_service`)

Actual disjoint original packet byte-time, one GiB=2^30 bytes and one h=3600s. Retention excludes capture production and local devices. Calculation methods: calc_digital. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Backend retention of original branch security data
- Flow property / unit: Data volume times duration / GiB*h
- Amount rule: Attributed storage GiB*h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: ghgp-product-2011

#### Outputs

##### Product flows

###### Counter retail service for one finally accepted original metal can of heat-preserved pineapple slices in pineapple juice (`retail_service`)

One final-valid homogeneous-can service, not merchandise manufacture. Physical custody and corrected service are separate ledgers. Calculation methods: calc_goods. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Counter retail service for one finally accepted original metal can of heat-preserved pineapple slices in pineapple juice
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_sale`
- Sources: ghgp-product-2011

###### Intact original pineapple-slice can physically handed to consumer (`customer_custody`)

Gross real intact-can handovers H, including initially unaccepted moves, tracked once per original/event. Uncharacterized custody satellite, no extra W/I. Changed/opened state needs extension. Calculation methods: calc_goods. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Intact original pineapple-slice can physically handed to consumer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: H/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sale`
- Sources: ghgp-product-2011

###### Intact original pineapple-slice can physically returned to supplier (`supplier_custody`)

Actual gross supplier-return handovers N_supplier_out; T responsibility requires separate continuing-source agreement and need not equal physical count. Uncharacterized custody satellite. Calculation methods: calc_goods. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Intact original pineapple-slice can physically returned to supplier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_supplier_out/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sale`
- Sources: ghgp-product-2011

### Process: Complete asset manufacture and lifetime attribution (`infrastructure`)

#### Inputs

##### Product flows

###### Complete branch structural building package (`building_asset`)

One actual building foundation/envelope/floors model and installation vector, excluding movable shelves and all powered devices and operation. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete branch structural building package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

###### Complete ambient display shelf unit (`shelf_asset`)

One homogeneous complete shelf model and assembly including coatings/fasteners, not principal metal kg. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete ambient display shelf unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

###### Complete counter POS terminal (`pos_asset`)

One actual complete terminal model/BOM, no separate electronic subcomponents already inside. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete counter POS terminal
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

###### Complete branch security camera (`camera_asset`)

One actual complete camera model/BOM, separate backend service and operation. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete branch security camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

###### Complete branch lighting luminaire (`luminaire_asset`)

One actual complete luminaire model including driver/fixture, separate local operating AC. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete branch lighting luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

###### Complete branch network router (`router_asset`)

One actual complete router model/BOM, separate access service and local AC. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete branch network router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

###### Complete reusable cotton shelf-cleaning cloth (`cloth_asset`)

One actual complete cloth model with seams, measured cleaned-area lifetime; retained wet liquid is stock QA, not cotton manufacture. Calculation methods: calc_asset. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete reusable cotton shelf-cleaning cloth
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: sum_j(e_recorded_j_h/L_expected_j)/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product-2011

### Process: Water-only exterior shelf cleaning (`hygiene`)

#### Inputs

##### Product flows

###### Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`hygiene_ac`)

Actual metered local cleaning equipment task electricity only; direct absence needs equipment and whole-period logs, not blank data. Calculation methods: calc_power. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_h_MJ/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene_power`
- Sources: ghgp-product-2011

###### Potable cleaning water at branch inlet (`cleaning_water`)

Actual water-only exterior-shelf cleaning import, distinct from juice water, water held in cloth and sanitary completion. Calculation methods: calc_clean. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Tap Water `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed water kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: jrc-retail-2013

#### Outputs

##### Waste flows

###### Whole liquid effluent from water-only shelf cleaning (`cleaning_effluent`)

Actual whole liquid carrier exported only at the external retailer custody gate, including entrained dirt. Internal generation/collection/holding/transfers are state QA, not this exchange; receiver intake/full-treatment qualification is independent. Calculation methods: calc_clean; calc_waste. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Whole liquid effluent from water-only shelf cleaning
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: sum actual exterior D_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: jrc-retail-2013

### Process: Routine inspection and sacrificial verification (`quality`)

#### Inputs

##### Product flows

###### Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`qa_ac`)

Local inspection scale/instrument operation outside the verified complete QA provider boundary. Calculation methods: calc_power. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_h_MJ/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_qa_power`
- Sources: ghgp-product-2011

###### Complete contracted original-can fill and pack verification run (`qa_service`)

One fixed homogeneous inspection protocol run with signed complete reagent/instrument/sample/waste scope, not a measured-hour proxy; actual sample fate remains visible. Calculation methods: calc_qa. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Complete contracted original-can fill and pack verification run
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: count distinct run_ID/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_qa`
- Sources: codex-pineapple-1981

### Process: Contained carrier holding and dispatch (`residual`)

#### Outputs

##### Waste flows

###### Whole contained rejected intact pineapple cans with food and original labels (`whole_can_waste`)

Actual current whole carrier including intact can/contents/label; excludes opened QA cans and separated cartons. Calculation methods: calc_waste. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Whole contained rejected intact pineapple cans with food and original labels
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed actual dispatch kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail-2013

###### Contained opened pineapple QA residue with original can and label (`opened_qa_waste`)

Actual retailer-retained opened QA food/can/label carrier, excluding provider-contained disposal and extra laboratory chemicals. Added actual constituents need matching extension. Calculation methods: calc_waste. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Contained opened pineapple QA residue with original can and label
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed actual dispatch kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail-2013

###### Separated used complete corrugated shipping-carton waste (`carton_waste`)

Actual current paperboard/print/adhesive/closure carrier, separate from original carton manufacturing count and food-can carriers. Calculation methods: calc_waste. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Separated used complete corrugated shipping-carton waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed actual dispatch kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail-2013

### Process: Disjoint carriage and final vector completion (`transport`)

#### Inputs

##### Product flows

###### Nonrefrigerated weight-bound road freight carriage, loaded leg (`loaded_freight`)

Fix actual homogeneous vehicle/provider/route and original denominator for this mode. All fuel/operation within verified module; equipment manufacture/maintenance included only when declared and deduplicated. Calculation methods: calc_transport. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Nonrefrigerated weight-bound road freight carriage, loaded leg
- Flow property / unit: Mass times distance / tkm
- Amount rule: Assigned loaded activity/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: ghgp-product-2011

###### Nonrefrigerated road freight vehicle travel, empty leg (`empty_freight`)

Fix actual homogeneous vehicle/provider/route and original denominator for this mode. All fuel/operation within verified module; equipment manufacture/maintenance included only when declared and deduplicated. Calculation methods: calc_transport. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Nonrefrigerated road freight vehicle travel, empty leg
- Flow property / unit: Vehicle distance / vehiclekm
- Amount rule: Assigned empty activity/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: ghgp-product-2011

###### Powered stationary idle of nonrefrigerated freight vehicle (`idle_freight`)

Fix actual homogeneous vehicle/provider/route and original denominator for this mode. All fuel/operation within verified module; equipment manufacture/maintenance included only when declared and deduplicated. Calculation methods: calc_transport. Instantiate this card for exactly one actual g/object/state/source/stage/provider version; keep separate source instances for unlike specifications and preserve native A/D/n/X under sb_native, with one final h/Q. The label is a class-role template, never a multi-object exchange.

- Selected flow: Powered stationary idle of nonrefrigerated freight vehicle
- Flow property / unit: Vehicle duration / vehicleh
- Amount rule: Assigned idle activity/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: ghgp-product-2011

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_source | all inventory rows | Every card sums only records matching its own exact object/model/state/provider/stage, not other rows. Direct subdivision first: for each same-unit homogeneous source k and all beneficiaries h, q_k_h=q_direct_k_h+q_shared_k*d_k_h/all_d_k. Split active/idle/fixed same-unit components and reconcile parent before allocation, never mix driver dimensions. Active POS/router uses measured active device seconds; idle/fixed uses reserved device seconds. Zone lighting/general facility uses served m2*s. Include closed/idle/failed/empty reservations. q_k_h is already attributed, not reallocated later. Subtract a submeter only from a parent actually containing it. Unknown/zero all-beneficiary driver is incomplete, not equal allocation. | ghgp-product-2011 |
| alloc_asset | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | calc_asset uses each complete actual homogeneous model/BOM, not principal material. Building structural package excludes shelves/devices/lights/router/cloth and operations; other asset cards exclude one another. Building and shelf use independently measured served m2*h, powered devices reserved device h, reusable cloth cleaned m2. Preserve original measured e_recorded for every historical owner and original vector/stage. All maintenance/freight/EOL is separate unless exact verified complete lifecycle package removes overlapping vectors. Cumulative expected fractions<=1, unknown exposure/lifetime or residual is incomplete. | ghgp-product-2011; jrc-retail-2013 |
| alloc_waste | whole_can_waste; opened_qa_waste; carton_waste; cleaning_effluent | Measured net dispatch is whole-carrier quantity, stock is independent QA. Retain every dispatch/return attempt and U as the unique independently measured same-state PRE-treatment wet intake qualified by actual complete-treatment evidence under calc_waste, never post-treatment residue. Require signed acceptance of actual constituents/state and full treatment boundary, not a license/receipt alone. Rejection/partial process is not full treatment; changed/segregated carriers need new atomic extension and maps. Food/metal/liquid inside whole carrier is not duplicate component waste or elementary emission. Direct subdivision before same-state measured source shares; cleaning water uses actual per-pass cleaned-m2 all-beneficiary shares, and generated effluent retains its independently recorded pass-owner shares through holding to actual exterior export; never reapply a cleaned-area share to an already attributed exterior carrier. No double composition/destination fraction or stock correction. | jrc-retail-2013 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | receiving | failed_original | original event/interval/source ledger | original_ID; event_ID; pool_ID; version; cutoff; acceptance; S_i; F_i; T_i; O_i; W_i; I_i; N_open; N_receipt; N_internal_in; R; H; N_supplier_out; N_internal_out; N_condemn; N_missing; N_close; recipient; state; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; origin_event_ID; origin_event_pool; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Receiver scans original/event IDs and documents labels/producer release/BOM, calibrated whole-can receipt weights and independent census at cutoff. Master goods/source ledger also read by cp_sale; one original record, no repeated measurement. Independently planned initial/terminal sacrificial fill/pack checks use distinct samples and calc_qa, not presumed same consumed sample. Collect W_i_scope/I_i_scope, carton W_c_scope/I_c_scope, provider_packing_split_evidence and source_stage_dedup_ID from actual supplier originals; compare exclusive source/stage totals with cp_carton. Keep raw unnormalized; aggregate under calc_goods, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | count; kg; dimensionless responsibility; date | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | All accepted/rejected/missing original receipts and original packing | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_sale | retail | retail_service; customer_custody; supplier_custody | original event/interval/source ledger | original_ID; event_ID; pool_ID; version; cutoff; acceptance; S_i; F_i; T_i; O_i; W_i; I_i; N_open; N_receipt; N_internal_in; R; H; N_supplier_out; N_internal_out; N_condemn; N_missing; N_close; recipient; state; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; origin_event_ID; origin_event_pool; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Counter operator records every physical handover/return/refusal/rework/internal-in/internal-out with original/event/recipient/state and acceptance history. Independent cutoff reviewer freezes Q and S/F/T/O; read the same master ledger as cp_goods, not duplicate receipts. Cash-only adjustment is distinct from acceptance revocation. Keep raw unnormalized; aggregate under calc_goods, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | count; date; dimensionless responsibility; reused kg QA | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Whole pool including failed/idle/late-return events | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_retail_power | retail | retail_ac | original event/interval/source ledger | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Energy technician maps circuit and source boundaries, reads calibrated start/end meters or exclusive interval power logger, logs every interval and disjoint active/idle/fixed/all-beneficiary drivers; retain calibration certificates, clock synchronization and parent/submeter topology. Keep raw unnormalized; aggregate under calc_power, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | kWh; W; s; MJ; m2*s; dimensionless shares | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Whole pool including failed/idle/late-return events | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_hygiene_power | hygiene | hygiene_ac | original event/interval/source ledger | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Energy technician maps circuit and source boundaries, reads calibrated start/end meters or exclusive interval power logger, logs every interval and disjoint active/idle/fixed/all-beneficiary drivers; retain calibration certificates, clock synchronization and parent/submeter topology. Keep raw unnormalized; aggregate under calc_power, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | kWh; W; s; MJ; m2*s; dimensionless shares | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Actual passes plus documented no-event intervals and sanitary completion | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_qa_power | quality | qa_ac | original event/interval/source ledger | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Energy technician maps circuit and source boundaries, reads calibrated start/end meters or exclusive interval power logger, logs every interval and disjoint active/idle/fixed/all-beneficiary drivers; retain calibration certificates, clock synchronization and parent/submeter topology. Keep raw unnormalized; aggregate under calc_power, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | kWh; W; s; MJ; m2*s; dimensionless shares | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Routine records and independent sample runs including failures | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_digital | retail | network_access; payment_event; admin_event; capture_event; storage_service | original event/interval/source ledger | source_ID; event_ID; interval_ID; capture_ID; packet_ID; B_z; D_z; provider_unit; sourceh_z; endpoint_reserved_seconds_z_h; all_endpoint_reserved_seconds_z; n_z; target_processing_seconds_z_h; all_processing_seconds_z; n_capture_c; FOV_m2_seconds_c_h; all_FOV_m2_seconds_c; a_capture_p_h; storage_mode; byte_seconds_p; source_GiBh_z; target_byte_seconds_z; all_byte_seconds_z; attribution_level; original_owner; original_pool; version; Q; B_capture; D_capture_frames; capture_unit; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | IT/controller retains signed constituent-stage scope and original B/D/unit for each provider. Export original connection intervals/endpoint reserved seconds, unique authorization/admin processing timestamps, original frame counts and time-stamped disjoint FOV footprint maps; freeze all beneficiaries including empty reservations. Storage custodian exports packet actual bytes/start-stop times and capture links. Independently reconcile provider originals and source/time dedup register; missing source/cadence/map remains incomplete. The original capture export explicitly reports n_capture_c and D_capture_frames as original frame counts, capture_unit=frame and B_capture original scope; another unit is unqualified, not renamed. Keep raw unnormalized; aggregate under calc_digital, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | h; event count; ORIGINAL FRAMES for n_capture_c and D_capture_frames; s; m2*s; bytes*s; GiB*h; other services actual original provider units | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Whole pool including failed/idle/late-return events | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_assets | infrastructure | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | original event/interval/source ledger | asset_ID; model; BOM; source_ID; V_j; e_recorded_j_h; L_expected_j; e_actual_j_h; E_actual_j; f_old_j_h; f_new_j_h; V_old_j; V_new_j; all_history_owner; original_pool; version; repair_vector; freight_vector; terminal_net_kg; removed_parts; attribution_level; preuse_loss_ID; procurement_reserved_exposure_jh; all_procurement_reserved_exposure_j; reservation_record_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Asset custodian logs every serial/model/BOM, stage-complete vector and measured original-pool exposure by zone/device/cloth pass, including idle reservations and all beneficiaries. Measure area with surveyed geometry and clocks, device reservations with timestamp logs, cloth cleaned area per pass. Keep lifetime estimate evidence/version and all-history repair/freight/retirement records. At retirement physically weigh complete terminal object net and reconcile removed parts independently; update every historical owner, no residual retirement charge. Keep raw unnormalized; aggregate under calc_asset, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | count; m2*h; h; cleaned m2; terminal kg; original vector units | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Actual serving structural/display/checkout/light/network/security/cloth assets | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_clean | hygiene | cleaning_water; cleaning_effluent | original event/interval/source ledger | pass_ID; source_ID; origin_event_ID; origin_event_pool; external_gate_ID; dispatch_time; return_gate_ID; V_in_m3; rho_in_kg_m3; V_out_m3; rho_out_kg_m3; q_direct_water_p_h; q_shared_water_p; generated_collected_kg; V_collect_m3; rho_collect_kg_m3; q_direct_effluent_p_h; q_shared_effluent_p; q_water_p_h; q_effluent_p_h; pass_owner_fraction_p_h; A_cleaned_p_h; all_A_cleaned_p; liquid_open_kg; liquid_close_kg; actual_additions_kg; actual_removals_kg; sample_exit_kg; observed_evaporation_kg; internal_transfer_ID; cloth_retained_kg; Q; carrier_ID; consignment_ID; attempt_ID; return_ID; state; state_time; gross_a; tare_a; D_a; R_a; intake_ID; receiver_gate_ID; intake_time; intake_kg_c; complete_treatment_evidence_ID; U_c; D_h; R_h; U_h; stage_ID; stage_unit; Y_k; y_k_c; all_y_k; b_k_c; B_k; D_provider; m_c_s; whole_c_state_kg; a_c_s; version; e_s_h; attribution_level; attribution_evidence; held_open; condemned_actual_kg; returned_actual_kg; retained_portion_ID; endpoint_initial_kg; endpoint_final_kg; delta_state_kg; dispatched_actual_kg; sample_fate; confirmed_missing_kg; held_close; stage_resource_source_ID; constituent_ID; Y_provider_k_c_actual; Y_provider_k_c_s_actual; Y_provider_k_c_s_h_actual; Y_provider_k_h_actual; Y_provider_k_extent_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; remaining_stage_share; remaining_layer_records; remaining_layer_denominators; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Cleaner records actual pass/zone/beneficiary area, cloth and origin-event ownership. Calibrated supply meter measures V_in; independent internal V_collect/rho_collect meters measure generation/collection, while these and holding/internal-transfer records are STATE QA only. The fixed V_out meter is at the actual external custody-export gate with dispatch time, not the internal drain. Density is contemporaneous whole-liquid gravimetric known-volume aliquot with measured temperature/scale/vessel calibration; no nominal dirty-water density. Preserve pass-source owner maps through held stock and actual export/return, reading the same original D_a once in calc_waste. Independently obtain receiver pre-treatment intake_kg_c/intake_ID/state/time and actual whole-treatment evidence, never derive intake from dispatch. Use separate independent initial/close/cloth stocks/additions/removals/samples/evaporation to reconcile; no deduction from a directly metered export. Unknown mixing/state source portions or no actual external transfer never creates a discharge/treatment result. Keep raw unnormalized; aggregate under calc_clean; calc_waste, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | m3; kg/m3; internal/exterior/receiver wet kg separately; degC; m2; pass count; dimensionless source/owner/stage shares; actual stage provider units | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Actual passes plus documented no-event intervals and sanitary completion | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_carton | receiving | carton_input | original event/interval/source ledger | carton_ID; source_ID; model; BOM; original_dispatch_kg; W_c; I_c; first_open_event; preopen_loss_event; r_c_h; all_r_c; original_owner; original_pool; version; current_wet_kg; Q; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Receiver verifies complete carton model/BOM and dispatch reference masses against supplier original records. Scan unique carton IDs and mutually exclusive first opening or pre-opening complete loss; freeze actual reserved-can count map before event. Keep original source W/I plus all current unused/used/transfer/missing states and historical ownership; residual is investigated, never forced closed. Collect the same original scope/split/dedup fields as cp_goods; I_c is the carton portion of shared carriage, not a second whole shipment. Keep raw unnormalized; aggregate under calc_carton, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | count; original kg; current wet kg; dimensionless shares | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | All accepted/rejected/missing original receipts and original packing | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_qa | quality | qa_service | original event/interval/source ledger | run_ID; protocol_revision; instrument_ID; calibration; original_ID; sample_ID; aliquot_ID; sample_kg; whole_can_kg; vessel_with_contents_kg; vessel_tare_kg; recovered_contents_kg; original_packaging_residue_kg; retained_kg; spilled_kg; sampling_recovery; result; provider_scope; provider_D; provider_vector; provider_contained_waste; research_plan; source_allocation; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | QA lead prospectively fixes protocol and separate routine/research purpose, instruments, sample plan, acceptance instructions and laboratory scope. Record every actual run and distinct initial/terminal/split sample recovery and scaling; independent analyst audits calibration, chain of custody, sacrificial F and actual opened-carrier fate. No invented compliant/zero result from missing test. Keep raw unnormalized; aggregate under calc_qa, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | run count; kg; dimensionless recovery; provider original units | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Routine records and independent sample runs including failures | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_waste | residual | whole_can_waste; opened_qa_waste; carton_waste | original event/interval/source ledger | carrier_ID; consignment_ID; attempt_ID; return_ID; external_gate_ID; return_gate_ID; dispatch_time; state; state_time; source_ID; gross_a; tare_a; D_a; R_a; intake_ID; receiver_gate_ID; intake_time; intake_kg_c; complete_treatment_evidence_ID; U_c; D_h; R_h; U_h; stage_ID; stage_unit; Y_k; y_k_c; all_y_k; b_k_c; B_k; D_provider; m_c_s; whole_c_state_kg; a_c_s; origin_event_ID; origin_event_pool; version; e_s_h; pass_owner_fraction_p_h; attribution_level; attribution_evidence; held_open; condemned_actual_kg; returned_actual_kg; actual_additions_kg; retained_portion_ID; endpoint_initial_kg; endpoint_final_kg; delta_state_kg; dispatched_actual_kg; sample_exit_kg; sample_fate; confirmed_missing_kg; held_close; stage_resource_source_ID; constituent_ID; Q; Y_provider_k_c_actual; Y_provider_k_c_s_actual; Y_provider_k_c_s_h_actual; Y_provider_k_h_actual; Y_provider_k_extent_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; remaining_stage_share; remaining_layer_records; remaining_layer_denominators; carton_ID; model; BOM; original_dispatch_kg; W_c; I_c; first_open_event; preopen_loss_event; r_c_h; all_r_c; original_owner; original_pool; current_wet_kg; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Waste custodian separately calibrates and records each actual external dispatch/return gate and independent receiver PRE-treatment wet intake with unique intake/state/time and actual complete-treatment evidence. Retain same-state measured source portions/whole-carrier denominator and each original event-pool owner map. For every full, failed, rejected, returned and partial stage collect actual Y_k/y_k_c/unit/D_provider/B_k and stage-specific attribution evidence for each separate allocation layer; do not infer quantities from a receipt. Independently weigh close and event-free same retained portions at both endpoints. Read carton source scope/dedup ledger only for QA, not another manufacture; actual past retail-event handling/transport remains with its origin pool. Changed state/missing stage quantities/unknown source fractions stay incomplete. A skipped layer requires the corresponding original actual Y_provider_k_c_actual/Y_provider_k_c_s_actual/Y_provider_k_c_s_h_actual/Y_provider_k_h_actual or exactly documented Y_provider_k_extent_actual, its stage scope/unit and original quantity record. Recompute only remaining-layer denominators within that actual extent; unassigned whole Y_k is never retained while removing its share. D_provider/B_k describe a reference vector, not actual activity. Keep raw unnormalized; aggregate under calc_waste; calc_carton, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | external/returned/pre-treatment intake wet kg separately; count QA; dates; dimensionless source/consignment/event-owner shares; actual same-unit stage activity and provider denominators; original actual stage units for each already-attributed extent (same unit as D_provider) | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Every condemnation/sample/dispatch/return and retained stock interval | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |
| cp_transport | transport | loaded_freight; empty_freight; idle_freight | original event/interval/source ledger | source_ID; trip_ID; segment_ID; consignment_ID; original_source_ID; original_owner; original_pool; version; mode; transport_purpose; origin_event_ID; origin_event_pool; event_pool_share_s_h; g_carton_source_h; F_i; ownerfactor_s_h; source_stage_scope; attribution_level; attribution_evidence; B_z; D_z; provider_unit; weighed_payloadkg_t_c; idle_seconds_t; payload_tonnes_t_c; all_payload_tonnes_t; distance_km; empty_km_t; predeparture_reserved_kg_t_c; reserved_kg_t_c; idle_h_t; all_reserved_capacity_distance; all_reserved_capacity_time; o_c_h; source_payloadkg_c_s; all_sourcepayloadkg_c; reserved_sourcekg_c_s; all_reserved_sourcekg_c; source_idle_h_c_s; all_source_reservedkg_h_c; source_fraction_c_s; capacity_evidence; provider_coverage; Q; A_provider_z_c_actual; A_provider_z_c_h_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; r_remaining_z_c_h; remaining_layer_records; remaining_layer_denominators; pool_ID; cutoff; CORE_RAW_x; EXTERNAL_RAW_z_x; z_x; activity_ID; stage_ID; owner_ID; constituent_ID; source_scope; duplicate_register; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | Logistics owner obtains actual source module B/D/unit/scope and attribution level, trip/segment/GPS/odometer and calibrated payload weighbridge records, predeparture reservations and stationary powered-idle clocks. Include all beneficiaries/failed/empty legs, match source->consignment->original owner and asset histories. Controller restores original compatible external raw vectors and reconciles full source and duplicate register before one final Q. A receipt/status edit is no physical trip. Capture transport_purpose and origin_event_ID/origin_event_pool/event_pool_share_s_h separately from current goods F_i and carton original-source/asset lifetime ownership; verify source_stage_scope and stage-specific already-attributed-layer evidence. For each quantity mode collect original actual A_provider_z_c_actual or A_provider_z_c_h_actual, provider_actual_record_ID, activity scope/unit and applied-layer evidence. Whole-segment A_t remains source-mode QA only in a smaller-extent mode; never reuse it as that mode actual numerator. Preserve the remaining-layer measured records/denominators within the actual attributed extent. D_z and normalized B_z are not activity records. Keep raw unnormalized; aggregate under calc_transport; calc_complete, attribute and divide final Q once. Capture g/source representation/native numerator and denominator/unit/gate, required native activity, component coverage, exact original quantity and applied-layer evidence from signed original records; reconcile exclusive whole/component totals under sb_native before any h or Q. Own-operation collection needs no fictitious provider contract; a contracted complete package needs actual complete stage evidence. | t; km; tkm; vehiclekm; vehicleh; reserved kg; kg*km; kg*h; provider original units; actual provider activity units for each captured quantity extent (same unit as D_z) | Every event/interval; independent opening/closing check | Whole pool incl closed/idle/failure and late corrections | Every actual original source leg and omitted-stage module, proven absence if none | per reference flow | Named owner signs originals, calibration, provider scope and independent reconciliation; missing is not zero, uncalibrated/unknown coverage is incomplete |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_goods | failed_original; retail_service; customer_custody; supplier_custody | Q=count distinct original_ID with final-valid acceptance at cutoff, at most once each; the reference output is1 Item(s)=Q/Q when Q>0. H counts unique(original_ID,event_ID) gross physical customer handovers including never-accepted; R counts actual customer returns. Status edits create no move. Goods-only predicted close=N_open+N_receipt+N_internal_in+R-H-N_supplier_out-N_internal_out-N_condemn-N_missing; N_close is independent census. residual_N=N_close-predicted_close: positive observed excess, negative shortage. Cancel identical internal transfer IDs on rollup. Condemnation is goods->held waste once, not dispatch. Whole sacrificed QA originals become F and N_condemn once; later aliquots are held-waste exits, not another goods exit. N_F=sum_i F_i; W_F=sum_i F_i*W_i. failed_original N_F/Q expands each original W_i once; never add W_F again. T/O preserve sources. Late returns/revocations replace original Q and current W/I ownership/numerator versions; retain actual retail-event raw numerators in their original pool and revise their normalized values by that pool final Q, with no extra manufacture. Separate GOODS may add sum_i S_i*(W_i+I_i)/Q to completed RETAIL. W_i_scope/I_i_scope explicitly exclude carton/other separately inventoried packing; retain provider_packing_split_evidence and source_stage_dedup_ID against W_c_scope/I_c_scope. S/F/T/O revisions never delete original event-pool retail resources or carriage; correct their original Q separately. | original_ID; event_ID; pool_ID; version; cutoff; acceptance; S_i; F_i; T_i; O_i; W_i; I_i; N_open; N_receipt; N_internal_in; R; H; N_supplier_out; N_internal_out; N_condemn; N_missing; N_close; recipient; state; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; origin_event_ID; origin_event_pool | Q; N_F; W_F; residual_N; physical counts | ghgp-product-2011 |
| calc_power | retail_ac; hygiene_ac; qa_ac | E_k_kWh=meter_close_kWh-meter_open_kWh+rollover+calibration_correction OR sum(mean_W*delta_seconds)/3600000, exclusive for the same circuit. Never integrate a duration product again. Apply alloc_source, sum already attributed E_h_kWh, convert E_h_MJ=3.6*E_h_kWh; final each row=its E_h_MJ/Q. retail/hygiene/QA circuits/task IDs are disjoint; nested submeter subtraction occurs once only where parent_contains is proven. | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q | Attributed MJ/Q | ghgp-product-2011 |
| calc_clean | cleaning_water; cleaning_effluent | For each actual water-only pass p, inlet water kg=V_in_m3*rho_in_kg_m3. Water attribution q_water_p_h=q_direct_water_p_h+q_shared_water_p*A_cleaned_p_h/all_A_cleaned_p; input amount=sum_p q_water_p_h/Q. Independently meter V_collect_m3 and contemporaneous whole-liquid rho_collect_kg_m3 at the internal generation/collection point; generated_collected_kg=V_collect_m3*rho_collect_kg_m3. Record its source ownership q_effluent_p_h=q_direct_effluent_p_h+q_shared_effluent_p*A_cleaned_p_h/all_A_cleaned_p, recording pass_owner_fraction_p_h=q_effluent_p_h/generated_collected_kg with complete source fractions and positive known denominator. These are raw internal liquid-state/owner records, NOT external output or treatment. The sole liquid export gate is actual transfer out of retailer custody to the external sewer/receiver: at that gate and actual dispatch time D_a=V_out_m3*rho_out_kg_m3, using the contemporaneous whole-liquid density. V_out is this exterior meter only, never an internal drain/collection/holding/transfer meter. Liquid returns are separately measured at the actual return gate. The cleaning_effluent card is sum exterior D_h/Q after calc_waste carries each pass-source owner map to the actual dispatch once; this is the SAME original D_a, not a second quantity or second cleaned-area allocation. Collected/held liquid with no actual exterior movement has no dispatch output. Receiver pre-treatment intake U_c is independently measured at its own gate, never inferred from D_a or receipt alone. Supply already excludes internal reuse. Independently measured generated/collected, open/close liquid/cloth stock, additions/removals/samples/evaporation and internal transfers reconcile states but never subtract from a directly metered D_a or create complete treatment. Unknown mixed/changed source map remains incomplete. No water-only reconstruction; no heated water/added cleaner/single-use wipe in this core, and actual extra resources require a named extension before completeness. | pass_ID; source_ID; origin_event_ID; origin_event_pool; external_gate_ID; dispatch_time; return_gate_ID; V_in_m3; rho_in_kg_m3; V_out_m3; rho_out_kg_m3; q_direct_water_p_h; q_shared_water_p; generated_collected_kg; V_collect_m3; rho_collect_kg_m3; q_direct_effluent_p_h; q_shared_effluent_p; q_water_p_h; q_effluent_p_h; pass_owner_fraction_p_h; A_cleaned_p_h; all_A_cleaned_p; liquid_open_kg; liquid_close_kg; actual_additions_kg; actual_removals_kg; sample_exit_kg; observed_evaporation_kg; internal_transfer_ID; cloth_retained_kg; Q | Input water kg/Q; actual exterior liquid dispatch kg/Q; separate internal state kg | jrc-retail-2013 |
| calc_asset | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | For homogeneous asset j with complete manufacture/installation V_j per1 object, displayed count numerator=sum_j e_recorded_j_h/L_expected_j. e_recorded is original-pool MEASURED exposure; expected L has same unit: building/shelf m2*h, powered devices h, cloth cleaned m2. Final E_actual_j=sum_all_history_h e_actual_j_h; f_final_j_h=e_actual_j_h/E_actual_j. Every lifetime/vector revision replaces EVERY historical owner numerator f_new_j_h*V_new_j with delta=f_new_j_h*V_new_j-f_old_j_h*V_old_j. Never restart manufacture or assign residual to retirement period. Disjoint repair/freight/terminal carrier vectors attach to asset first then same all-history f once; no additional manufacture fraction. Already exact original-owner/pool/version-attributed provider skips that layer only. Whole terminal direct net weighing already excludes removed parts, never subtract again. Unknown exposure/lifetime/stage/vector or residual blocks completion. For a documented complete pre-use loss with E_actual_j=0, collect prospectively signed procurement reservations procurement_reserved_exposure_jh in the same exposure unit as that asset (building/shelf m2*h, devices h, cloth planned cleaned m2). Freeze before loss, sum over every procurement beneficiary including failed/unused reservations: all_procurement_reserved_exposure_j=sum_all_h procurement_reserved_exposure_jh>0. Set pre-use-loss f_jh=procurement_reserved_exposure_jh/all_procurement_reserved_exposure_j for whole actual manufacture/installation and its disjoint executed repair/carriage/loss treatment, each once. Direct exclusive procurement is a documented single-beneficiary share1 in this same ledger. Never use zero actual exposure or sale Q as this denominator; unknown/zero evidenced reservation total blocks completion, with no retrospective equal/default split. Divide core asset numerator by Q once. | asset_ID; model; BOM; source_ID; V_j; e_recorded_j_h; L_expected_j; e_actual_j_h; E_actual_j; f_old_j_h; f_new_j_h; V_old_j; V_new_j; all_history_owner; original_pool; version; repair_vector; freight_vector; terminal_net_kg; removed_parts; attribution_level; preuse_loss_ID; procurement_reserved_exposure_jh; all_procurement_reserved_exposure_j; reservation_record_ID; Q | Complete asset equivalent count/Q and historical replacement vectors | ghgp-product-2011 |
| calc_digital | network_access; payment_event; admin_event; capture_event; storage_service | Each original provider vector B_z retains its actual unit/D_z. Network raw sourceh_z is assigned by endpoint_reserved_seconds_z_h/all_endpoint_reserved_seconds_z, including empty/failed reservations. Unique payment/admin event count n_z is assigned by target_processing_seconds_z_h/all_processing_seconds_z over actual within-event lines, sum shares1 and retain failures. For capture_event ONLY, n_capture_c is actual measured ORIGINAL FRAMES and D_capture_frames is the original provider denominator in ORIGINAL FRAMES; capture_unit must be frame. Other provider units require separately reviewed matching scope/card, never relabel them as frames. B_capture is the provider vector for exactly D_capture_frames original frames; a_c_h=FOV_m2_seconds_c_h/all_FOV_m2_seconds_c from frozen disjoint dated FOV footprints including empty reservations. Capture numerator=n_capture_c*a_c_h, never bytes. Storage direct mode=sum_p byte_seconds_p/(2^30*3600)*a_capture_p_h in GiB*h. Exclusive aggregate mode assigns source_GiBh_z by target_byte_seconds_z/all_byte_seconds_z, target_byte_seconds_z=sum_p(byte_seconds_p*a_capture_p_h) and all_byte_seconds_z=sum_all_p byte_seconds_p over the same disjoint provider scope; packets retain original frozen a_capture_p_h. Storage never reallocates capture production. Each activity/Q once; the capture vector numerator=(sum_c n_capture_c*a_c_h/D_capture_frames)*B_capture. Other service vector numerators=(activity/D_z)*B_z with their original actual units. Keep capture/storage/network/payment/admin source-stage IDs disjoint, excluding local AC and device capital. A source tag is not final-owner attribution; skip only a proven already-applied exact original owner/pool/version layer. Unknown scope/D/unit/map/cadence is incomplete. | source_ID; event_ID; interval_ID; capture_ID; packet_ID; B_z; D_z; provider_unit; sourceh_z; endpoint_reserved_seconds_z_h; all_endpoint_reserved_seconds_z; n_z; target_processing_seconds_z_h; all_processing_seconds_z; n_capture_c; FOV_m2_seconds_c_h; all_FOV_m2_seconds_c; a_capture_p_h; storage_mode; byte_seconds_p; source_GiBh_z; target_byte_seconds_z; all_byte_seconds_z; attribution_level; original_owner; original_pool; version; Q; B_capture; D_capture_frames; capture_unit | Network h/Q, event/capture count/Q, storage GiB*h/Q | ghgp-product-2011 |
| calc_carton | carton_input; carton_waste | Freeze actual complete original corrugated-carton model/BOM, dispatch mass, W_c manufacture and separate I_c inbound. Unique carton_ID first opening OR disjoint pre-opening complete-carton damage/loss assigns manufacture/inbound once by pre-event actual reserved can-count r_c_h/all_r_c, including failed/unused reservations. Later used-carton damage creates no new source. Final carton_input=sum attributed original carton count/Q; unopened retained/transferred stock carries unassigned sources. Current wet kg is QA, not manufacture quantity. Separated actual carton waste uses whole current carrier kg under calc_waste; exclude cartons from whole-can/QA carriers. Other original packing needs a named additional card/source history. W_c_scope/I_c_scope cover only the complete carton, exclusive of can W_i/I_i and other packing. A bundled supplier source must be separated/reconstructed using provider_packing_split_evidence and reconciled original stage totals under sb_spec before either card is complete. First-use carton-source allocation never removes later actual retail-event transport or disposal resources. | carton_ID; source_ID; model; BOM; original_dispatch_kg; W_c; I_c; first_open_event; preopen_loss_event; r_c_h; all_r_c; original_owner; original_pool; version; current_wet_kg; Q; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID | Original carton count/Q and separate waste kg/Q | jrc-retail-2013 |
| calc_waste | whole_can_waste; opened_qa_waste; carton_waste; cleaning_effluent | For each physical solid-carrier attempt a, D_a=gross_a-tare_a at the actual external retailer dispatch gate; R_a is independently measured actual return at the return gate. For cleaning liquid D_a is the SAME external-gate V_out_m3*rho_out_kg_m3 from calc_clean, not an internal collection quantity or a second net-weigh correction. No generation/stock deduction from either direct dispatch measure. At the receiver, separately measure pre-treatment same-carrier/same-state wet net intake_kg_c BEFORE any treatment; bind unique intake_ID, carrier_ID, consignment_ID, state/time and actual complete_treatment_evidence_ID. U_c is that ONE pre-treatment intake mass only when evidence proves its whole stated intake actually fully treated by the matching complete provider. U_c is not post-treatment residue, all dispatches, repeated attempts, a receipt alone, or a partial-process quantity. Retain actual provider intake differences/returns without forcing D=U. Maintain every physical D_a/R_a, original gross QA and attributed D_h/R_h/U_h separately. Attribution has THREE explicit levels per actual stage k: Y_k is measured original provider-stage activity in its actual unit, y_k_c is independently measured same-unit consignment/attempt activity, all_y_k=sum_all_c y_k_c reconciles to Y_k, and b_k_c=y_k_c/all_y_k. For a complete-treatment wet-kg stage set y_k_c=U_c and Y_k=sum_all_c U_c within that exact provider scope; D_provider is pre-treatment wet kg and B_k is the verified full-treatment vector for that intake state. Within each actual dispatch/return/intake state map measure original source portion m_c_s and independent whole_c_state_kg, with a_c_s=m_c_s/whole_c_state_kg and sum_all_s m_c_s=whole_c_state_kg. These are real current carrier-source portions, not fractions of original manufacture W. e_s_h is the frozen original retail-event owner partition under origin_event_ID/origin_event_pool/version, for each non-liquid source s equal1 for its proved original retail-event pool and0 for other known pools; shared consignments are already physically subdivided by m_c_s before this owner gate. Unknown original owner is incomplete, never an invented share; later S/F/T/O never erases actual stage burdens. For liquid pass sources e_s_h is the recorded pass_owner_fraction_p_h from calc_clean, carried once through actual retained/dispatch/intake records, not another cleaned-area allocation. In SOURCE mode only, assigned stage numerator N_k_c_s_h=(Y_k/D_provider)*B_k*b_k_c*a_c_s*e_s_h uses the actual unassigned whole-source Y_k. Direct/proven already-attributed modes MUST switch to the original actual provider activity for that captured extent when skipping any layer: consignment actual Y_provider_k_c_actual gives N=(Y_provider_k_c_actual/D_provider)*B_k*a_c_s*e_s_h; source-portion actual Y_provider_k_c_s_actual gives N=(Y_provider_k_c_s_actual/D_provider)*B_k*e_s_h; fully proven original c/s/h actual Y_provider_k_c_s_h_actual gives N=(Y_provider_k_c_s_h_actual/D_provider)*B_k. If only final-owner attribution is proven, retain actual Y_provider_k_h_actual, skip e only and apply remaining b/a under their existing measured activity/mass definitions but restricted to THAT actual owner-record extent, not whole-source denominators. For any other evidenced applied-layer combination use original Y_provider_k_extent_actual and N=(Y_provider_k_extent_actual/D_provider)*B_k*remaining_stage_share, the product of only unassigned layers measured within that same actual extent. Thus removing a factor NEVER leaves the unassigned whole Y_k as its base. Collect provider_actual_record_ID, provider_activity_scope/unit, applied_layers and actual remaining-layer records/denominators for each specific stage. Missing original actual activity or extent proof is incomplete. D_provider is ONLY the original reference denominator of B_k and B_k the normalized vector; neither supplies actual Y or an already-attributed numerator. Attribution for another stage, or a source/recipient tag, skips nothing. Unknown portions are not renormalized. Failed, rejected, returned and partially processed attempts retain each actual stage k with measured Y_k/y_k_c in the SAME actual activity unit as D_provider and matching stage-specific B_k; apply the same N_k_c_s_h formula to their actual handling/processing resources and separate calc_transport carriage, even if no U qualifies. Never apply a full-treatment kg vector to receipt-only/partial processing; missing stage quantities/unit/scope is incomplete. Compare original activity/source/time/asset/constituent IDs against core AC and provider-contained stages to prevent duplication. Changed/segregated states need their own measured state map and matching atomic carrier before completeness. Held predicted_close=held_open+condemned_actual_kg+returned_actual_kg+actual_additions_kg+delta_state_kg-dispatched_actual_kg-sample_exit_kg-confirmed_missing_kg. Independently weigh held_close and event-free SAME retained_portion_ID endpoint_initial_kg/endpoint_final_kg for delta_state_kg; never infer change from closure. residual_kg=held_close-predicted_close is positive observed excess, negative shortage. Whole QA sacrifice condemns once; distinct later aliquots exit held waste once with actual fate. Known missing is separate from signed residual. Every waste card amount is sum actual external attributed D_h/Q; complete/partial stage vectors enter calc_complete separately from this physical flow, with one final Q. Provider-contained waste is not a second foreground disposal. | carrier_ID; consignment_ID; attempt_ID; return_ID; external_gate_ID; return_gate_ID; dispatch_time; state; state_time; source_ID; gross_a; tare_a; D_a; R_a; intake_ID; receiver_gate_ID; intake_time; intake_kg_c; complete_treatment_evidence_ID; U_c; D_h; R_h; U_h; stage_ID; stage_unit; Y_k; y_k_c; all_y_k; b_k_c; B_k; D_provider; m_c_s; whole_c_state_kg; a_c_s; origin_event_ID; origin_event_pool; version; e_s_h; pass_owner_fraction_p_h; attribution_level; attribution_evidence; held_open; condemned_actual_kg; returned_actual_kg; actual_additions_kg; retained_portion_ID; endpoint_initial_kg; endpoint_final_kg; delta_state_kg; dispatched_actual_kg; sample_exit_kg; sample_fate; confirmed_missing_kg; held_close; stage_resource_source_ID; constituent_ID; Q; Y_provider_k_c_actual; Y_provider_k_c_s_actual; Y_provider_k_c_s_h_actual; Y_provider_k_h_actual; Y_provider_k_extent_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; remaining_stage_share; remaining_layer_records; remaining_layer_denominators | Exterior dispatch kg/Q; independent pre-treatment U; source-mode or actual already-attributed stage vector numerators and signed stock residual | jrc-retail-2013 |
| calc_qa | qa_service; qa_ac; opened_qa_waste; failed_original | Routine QA includes receiving/stock/return inspection and independent sacrificial fill/pack verification. The fixed routine protocol inspects labels/seams/leaks and weighs a complete can, then opens a distinct sacrificial original and quantitatively transfers original contents to a calibrated tared vessel without added rinse: recovered_contents_kg=vessel_with_contents_kg-vessel_tare_kg. Independently weigh original packaging with retained residue and collect separately retained/spilled/sample portions; compare their sum to whole_can_kg, disclose recovery/uncertainty and investigate uncollected residue. This is wet contents, not dry or drained mass. Repeat on a distinct terminal sample; never reuse a consumed initial sample. One run covers only one homogeneous configuration g; a shared multi-SKU run needs measured direct protocol subdivision before a whole-run input. A run is one fixed protocol_revision with run_ID/instruments/calibration, distinct original sample_ID/aliquot_ID, amounts/outcomes; count actual protocol runs, never replace lab time by inspected-can count. A complete contracted vector per1 same protocol run includes actual reagents, instrument manufacture/operation, sample handling and provider-contained waste. Its stage evidence must exclude local qa_ac and retailer-disposed sample carrier when separately counted. Missing constituent scope requires atomic extension/disjoint measured module. Whole sacrificed original is F once; retained opened contents/can/label carrier uses opened_qa_waste, not intact identity. Routine resources and freight remain. Independently planned method research has predeclared purpose and actual shared-source allocation before results; never relabel after seeing burdens. | run_ID; protocol_revision; instrument_ID; calibration; original_ID; sample_ID; aliquot_ID; sample_kg; whole_can_kg; vessel_with_contents_kg; vessel_tare_kg; recovered_contents_kg; original_packaging_residue_kg; retained_kg; spilled_kg; sampling_recovery; result; provider_scope; provider_D; provider_vector; provider_contained_waste; research_plan; source_allocation; Q | QA run count/Q and sample source/fate | codex-pineapple-1981 |
| calc_transport | all inventory rows | Each original source z/segment t/consignment c retains B_z, D_z, actual unit/stage and attribution_level. Convert weighed_payloadkg_t_c/1000 to payload_tonnes_t_c and idle_seconds_t/3600 to idle_h_t. Loaded A_t=sum(payload_tonnes_t_c*distance_km), empty A_t=actual vehiclekm, powered stationary idle A_t=actual vehicleh: require matching providers and retain actual fuel, never zero tkm for empty/idle. Proven weight-bound capacity is required; volume-bound/unknown capacity needs reviewed replacement. Loaded b_t_c=payload_tonnes_t_c/all_payload_tonnes_t. Empty b_t_c=(predeparture_reserved_kg_t_c*empty_km_t)/all_reserved_capacity_distance. Idle b_t_c=(reserved_kg_t_c*idle_h_t)/all_reserved_capacity_time; each denominator sums the same numerator over ALL actual consignments including failed/unused reservations. Within c, loaded source_fraction_c_s=source_payloadkg_c_s/all_sourcepayloadkg_c; empty uses reserved_sourcekg_c_s/all_reserved_sourcekg_c; idle uses reserved_sourcekg_c_s*source_idle_h_c_s/all_source_reservedkg_h_c. Source portions include exclusive can/carton/asset/carrier identities, not two whole allocations; collect source_stage_scope and original source masses/reservations, with all source shares summing1. Unknown/zero denominator is incomplete. Fix transport_purpose and ownerfactor_s_h: initial_goods_inbound uses current F_i ONLY for original first-inbound I_i; carton_original_inbound uses frozen g_carton_source_h from first-opening/pre-opening-loss source ownership; asset_related attaches to the asset numerator with factor1 then the same all-history lifetime f once; actual retail_event (rework, supplier/customer return, QA, failed/partial/waste attempts and other real retail carriage) uses frozen origin_event_ID/origin_event_pool and event_pool_share_s_h, equal1 for the proved original retail pool of each source s and0 for other known pools. Shared events are first subdivided into the already defined measured mode-specific source portions/reservations linked to each original event pool; never add another freely chosen owner driver or infer owner from current S/F/T/O. Unknown event-source ownership is incomplete. Later S/T/O/F changes do NOT zero or reassign these actual retail events. o_c_h=sum_s(source_fraction_c_s*ownerfactor_s_h). Fix mutually exclusive provider quantity modes from original provider_actual_record_ID/activity_scope/unit and layer evidence. SOURCE mode uses actual whole-segment A_t and assigned=A_t*b_mode_t_c*o_c_h. CONSIGNMENT mode requires the original actual activity A_provider_z_c_actual for THIS c in provider_activity_unit matching D_z; assigned=A_provider_z_c_actual*o_c_h, retaining the remaining source/original-owner shares for that same recorded c extent. It MUST NOT use whole A_t while skipping b. EXACT FINAL-OWNER mode retains its original actual A_provider_z_c_h_actual and assigned=A_provider_z_c_h_actual*r_remaining_z_c_h; r_remaining_z_c_h is the product only of layers not already applied, using the existing source/owner definitions and measured denominators restricted to that exact captured actual-record extent; it is1 only when all applicable layers are proven applied. Never return to whole A_t or apply a whole-source denominator to the smaller record. Stage-specific attribution_evidence must identify each applied layer, original source/consignment/owner/pool/version and actual amount; a label alone or missing actual quantity is incomplete. D_z is ONLY the original vector reference denominator, B_z its normalized provider vector: neither is an observed activity or a substitute for A_provider_z_c_actual/A_provider_z_c_h_actual. Asset source freight receives lifetime f once after the asset numerator. Proven complete provider stage/empty/idle coverage removes overlaps; unknown coverage remains incomplete. Per-stage vector numerator=(assigned activity/D_z)*B_z; preserve every failed/return leg. | source_ID; trip_ID; segment_ID; consignment_ID; original_source_ID; original_owner; original_pool; version; mode; transport_purpose; origin_event_ID; origin_event_pool; event_pool_share_s_h; g_carton_source_h; F_i; ownerfactor_s_h; source_stage_scope; attribution_level; attribution_evidence; B_z; D_z; provider_unit; weighed_payloadkg_t_c; idle_seconds_t; payload_tonnes_t_c; all_payload_tonnes_t; distance_km; empty_km_t; predeparture_reserved_kg_t_c; reserved_kg_t_c; idle_h_t; all_reserved_capacity_distance; all_reserved_capacity_time; o_c_h; source_payloadkg_c_s; all_sourcepayloadkg_c; reserved_sourcekg_c_s; all_reserved_sourcekg_c; source_idle_h_c_s; all_source_reservedkg_h_c; source_fraction_c_s; capacity_evidence; provider_coverage; Q; A_provider_z_c_actual; A_provider_z_c_h_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; r_remaining_z_c_h; remaining_layer_records; remaining_layer_denominators | Assigned original actual source/consignment/final-owner activity and disjoint vector numerators; asset freight before lifetime share | ghgp-product-2011 |
| calc_complete | all inventory rows | For fixed original pool/cutoff/version and Q>0, RETAIL_COMPLETE_x=(CORE_RAW_x+sum_z EXTERNAL_RAW_z_x)/Q for each compatible exchange/property/unit x. CORE_RAW includes failed_original W_F and AC once. Restore normalized z_x only by its evidenced original D_z, OR retain already-raw numerator, exclusively. Add I_F, carton inbound, actual other source/QA/carrier transport incl failed returns, historical asset repair/freight/EOL, backend services and unique full/actual partial treatment with fixed original scopes. Do not add unlike kg/MJ/count, raw to normalized, W_F twice or provider-contained stages again. Deduplicate exact source/activity/time/asset/stage/constituent IDs, not just provider names. Satellites track counts only; waste still needs treatment. Missing identity/quantity/provider/scope/additional exchange blocks completed RETAIL, not requiring S manufacture. Keep entirely zero-Q raw pools unnormalizable; only prospectively declared same-g/configuration longer pool may merge, preserving all idle/failure periods. | pool_ID; cutoff; version; Q; CORE_RAW_x; EXTERNAL_RAW_z_x; z_x; D_z; source_ID; activity_ID; stage_ID; owner_ID; constituent_ID; source_scope; duplicate_register | Completed RETAIL vector/Q; optional separate GOODS | ghgp-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | all inventory rows | Complete site/channel/product/no-plant gates; candidate does not prove site qualification | sb_route/sb_spec physical and contractual evidence |
| quality_units | all inventory rows | Calibration/clocks/state/dimensions/all-beneficiary denominator; raw quantities never predivide Q | Each cp original and independent audit |
| quality_identity | all inventory rows | Verify each row identity/background separately; unknown not zero, no search-only binding | Official original response/receipt and provider scope |
| quality_history | all inventory rows | Preserve all-history replacements, actual sample/failed-carrier fates and signed unexplained residuals | calc_goods/calc_asset/calc_waste master ledger versions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| val_scope | all inventory rows | Verify sb_route, sb_spec and sb_integrity evidence before claiming applicability. Unknown is not zero or compliance. Verify29 atomic rows against actual object/state/direction/type/property/unit and provider scope; changed real state or extra source requires reviewed bilingual extension, not generic selector. | un-cpc-62221; delmonte-pineapple-juice |
| val_measure | all inventory rows | Check unique original/event/source IDs, independent goods-only count and held-current-wet kg equations, consistent observed-minus-predicted residual sign, complete S/F/T/O and Q>0. Never subtract physical condemnation twice, conflate wet change with original source background, or normalize a zero-output pool. Review all sampling uncertainty/calibration and coverage; unresolved residual/integrity/driver/provider remains incomplete. | ghgp-product-2011 |
| val_identity | all inventory rows | A flow UUID binds only with official original response and integrity receipt confirming exact object/state/type, bilingual name, property/unit and environmental compartment where applicable. The generic AC UUID establishes point-of-use Product electricity with unspecified provider/voltage, not supply impacts. Count/mass/energy support identities do not bind an unverified service/good/waste flow. Every non-AC flow remains specifically unbound until its own official direct read and provider background are verified. No invented UUID or search-only binding. | ghgp-product-2011 |
| val_complete | all inventory rows | Verify each supported method/raw field/formula/Inputs/Output/protocol/card linkage in both language parsers, qualifiers as12 separate ordered semicolon items, same reference_flow basis and one final Q. Reconcile source totals, all-history replacements, provider stage/source-level deduplication and calc_complete raw core plus actual omitted vectors. Passing schema/fingerprint/finite measurement is not scientific approval or complete field data. Report performed/skipped checks, uncertainty and unfinished site/provider/identity gates; candidate authorship and aligned Chinese do not establish reviewed methodology/publication/mapping acceptance. | ghgp-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Incremental counter-retail partial core, separate RETAIL_COMPLETE after completion |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only one homogeneous g meeting sb_class/sb_route/sb_spec/sb_native, completed by calc_complete with provenance |
| excluded_use | Whole62221 coverage, fresh/cold-chain/syrup/mixed/other-fruit/nonmetal-container routes or other channels, payment-only service, scientific/publication approval |
| required_metadata | producer region and SKU/GTIN; species and slice style; recipe revision and liquid medium; nominal and measured original fill; complete can and packing BOM; thermal process and shelf-life release; specialist branch and counter channel; receiving and final acceptance gates; pool period cutoff and version; no-plant full-area/time evidence; source provider and ownership boundaries; partial core and RETAIL/GOODS completion |
| required_quality_disclosure | Candidate/unbound identities, site/provider gaps, partial core/completion vector, performed/skipped checks, uncertainty/residuals |
| update_trigger | SKU/recipe/packing/channel/plant/source/lifetime/acceptance change or late event |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62221 | official_guidance | UNSD CPC Version3.0,62221, hierarchy and explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62221 | 012/013/213/214 scope; selected214 subset is not whole leaf |
| delmonte-pineapple-juice | official_guidance | Del Monte, Pineapple Slices in100%Juice, manufacturer webpage and linked original20oz can image. https://www.delmonte.com/products/fruits/pineapple/pineapple-slices-100-juice | Real presentation and conflict disclosure; no actual site/lot/BOM/LCI or compliance proof |
| codex-pineapple-1981 | standard | CODEX STAN42-1981, Canned Pineapple, retained9-page original, sections1,2.1,6,7,8. https://www.fao.org/input/download/standards/234/CXS_042e.pdf | Pineapple/slices/heat/liquid-medium definition and net/drained distinction; no current-conformity claim using old limits |
| ghgp-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard(2011), chapters6,7,9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service unit, transparent boundary and subdivision priority; PCR-specific equations defined by foreground protocols, no whole-standard conformity |
| jrc-retail-2013 | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector(2013), executive summary,2.1.6.7,2.4.6.1–2. https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Qualitative lighting/energy/water/logistics/food and packaging waste screening, no numeric benchmark |
