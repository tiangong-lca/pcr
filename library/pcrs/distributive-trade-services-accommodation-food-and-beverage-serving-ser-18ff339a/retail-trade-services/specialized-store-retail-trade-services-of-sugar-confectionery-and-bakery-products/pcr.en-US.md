---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized confectionery-shop counter retail of original sealed fruit-flavour gummy bags

## 1. Scope and Applicability

This PCR defines a specific original sealed gummy-bag retail service, from actual shop receiving through final-valid counter acceptance and subsequent correction/fate records. Its whole incremental RETAIL inventory uses the fixed class methods and all named process cards; actual binding and collection remain mandatory. All rules and required fields below are mandatory for the admitted route. Public product/store pages support category feasibility only.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products |
| classification_refs | CPC:3.0:62225; narrower |
| covered_products | Specialized confectionery-shop counter service for original sealed bags of gelatin-set fruit-flavour gummies; actual brand, country, recipe revision and fill define g |
| excluded_products | Plant-gelled/gelatin-free, sour-coated or other confectionery routes; bulk/pick-and-mix, bakery/sugar/molasses/chocolate retail; case-unit service, manufacturing/serving/online/wholesale/non-specialized retail |
| representative_product | HARIBO Goldbears UK160g, catalogue2HAR160B and innerEAN5012035962142 are limited commercial cases only; no brand, country, code or nominal fill is prescribed |
| production_route | Physical confectionery-specialized shop, intact bag shelf/counter, consumer counter takeaway, evidenced no-serving-plant route |
| market_state | Original factory sealed ambient fruit flavour gums in their complete primary bag; actual labels, condition and receiving mass required |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized-store counter retail service for one original sealed fruit-flavour gummy bag |
| How much | 1 final-valid service for one distinct original bag |
| How well | Exact lot/specification and seal accepted; no manufacture, opening or serving |
| How long or cycle | Receiving pool through declared cutoff, including all late acceptance/fate replacements |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized-store counter retail service for one original sealed fruit-flavour gummy bag |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual SKU and innerEAN; country and formulation revision; lot label and primary-bag BOM; actual receiving contents/bag masses; intact seal and storage condition; physical specialized shop evidence; pool and cutoff/version; final-valid acceptance and late returns; S/F/T/O original background ownership; no-serving-plant evidence; complete incremental RETAIL source scope; provider and asset source boundaries |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_unit | retail_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference1 and output1 represent a service, not commodity mass. Q is service_count; all final amounts use per reference flow, with actual raw source units retained before division. |
| sealed_bag_count | failed_original; receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Original inner bags, never outer-case counts or nominal-fill-to-count inference. failed_original is a source-equivalent input; other specified rows are custody satellites. |
| carrier_mass | returned_opened; waste_intact; waste_opened | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Actual complete wet carrier net mass, with own bag and without external container. Distinct from original source manufacture reference kg or bag count. |
| electricity_unit | counter_ac | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert actual attributable kWh by3.6 once; AC provider remains unspecified. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual lot-verified original bag at shop receiving; W at supplier dispatch and independent inbound I remain owner-linked |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | CPC3.0 62225 narrower |
| recursive_input_rule | No automatic same-category service recursion; preserve actual original commodity source and responsibility |
| upstream_dataset_requirement | Complete lot/configuration W_i and independently bounded I_i for F; S only in GOODS; T/O retain continuing original history |
| disclosure | All included card scopes, exact source identities and route/no-plant evidence, Q and all unverified identities; complete RETAIL only after fixed assembly |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail; custody; residual | Admit original factory-sealed bags of gelatin-set fruit-flavour gummy confectionery sold unopened through specialized physical confectionery-shop counters. Fix actual country/recipe revision, full ingredient and gelatin species/source declaration, gelling/manufacturing route, lot, bag body/seal/print/adhesive BOM, actual receiving contents and package masses and provider boundary. Exclude plant-gelled/gelatin-free and sour-coated routes; certification claims never replace actual recipe/source evidence. A whole outer case is not the service unit; record its actual inner count and packaging shares rather than prescribing12. HARIBO manufacturer and distributor descriptions are separate limited case observations, not proof of current local stock, bag mass/BOM or identical recipe. Resolve conflicts through actual lot/release evidence before use. | haribo-goldbears; forrest-goldbears |
| class_scope | all inventory rows | Reusable class: ambient original sealed bags of gelatin-set fruit-flavour gummies, sold unopened by specialist physical confectionery counters. Brands/countries/nominal sizes may vary only with separate actual g data; gelatin species/source and actual ingredients are mandatory source fields, not inferred from brand or certification. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer or pack size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean bag/can or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-62225; haribo-goldbears; forrest-goldbears |
| channel_gate | retail | Require dated site assortment, shelf/counter observations and actual consumer selection/payment/counter-handover records proving a confectionery-specialized physical shop. HARIBO store directory establishes this channel exists, not this SKU at a named branch. Online ordering, delivery, wholesale case sales, non-specialized supermarkets, pick-and-mix, repacking, baking, confectionery manufacture, heating, sampling for customer consumption and beverage/food serving are excluded. Intact customer returns may be resold only after separately documented acceptance; no bag is opened for a valid service. Independent sacrificial routine QC samples remain admitted failures under goods_history. | un-cpc-62225; haribo-stores |
| core_boundary | all inventory rows | The incremental retail inventory includes: actual receiving/custody, target counter/shelf circuit electricity, failed original manufacture and actual two state-specific waste exports. On-site electricity includes facility/landlord-attributable retail circuits and excludes upstream/provider electricity. The named additional process cards cover facility, assets, support, routine QA, transport and treatment; all must be collected and verified before a complete RETAIL dataset claim. Successful merchandise manufacture and supplier-to-store inbound are outside RETAIL and belong only to separately named GOODS; their F portions remain mandatory in RETAIL. No service-input recursive tracing replaces original commodity vectors. | jrc-retail; ghgp-product |
| plant_gate | retail | This admitted ambient route requires documented absence of serving heating/cooling plant, purchased heat/cooling, stationary combustion and refrigerant equipment in every direct/shared/landlord/leased/temporary/standby served area across open/closed/idle/maintenance periods. This includes building conditioning, not just candy refrigeration. Log site/plant surveys, contracts, circuit/fuel maps and all-period landlord confirmation; unknown fails route admission. Necessary lighting, checkout, IT, security, network and administration are not excluded by this gate and remain in completion_map. A plant-served shop requires an independently reviewed scope extension with actual source/species/unit/medium methods before use, not zero plant inventory. | jrc-retail |
| goods_history | retail; custody; residual | Freeze one prospective same-SKU/configuration pool and original_ID ownership at receiving; retain zero-sale/failure/closed periods. Q counts distinct original_ID with currently final-valid service acceptance at cutoff, at most once despite return/resale. Acceptance revocation removes validity without requiring physical return; financial-only refunds/discounts leave valid acceptance unchanged. Record actual event date separately from original owner pool/version; all late custody/resource/fate changes replace the original owner numerator and Q, never migrate burdens to a new convenient pool. Entire Q=0 pools remain unnormalizable with raw burdens retained. Quarantine is neither valid output nor waste condemnation. | ghgp-product |
| original_responsibility | failed_original | Each original_ID has one current evidenced owner S/F/T/O: S finally accepted goods; F retailer-responsible condemned/lost/sacrificed or externally retained without valid acceptance and without signed onward responsibility; T named supplier/internal receiver accepting continuing whole-source responsibility; O identified still-open stock/quarantine. Unknown ownership is incomplete, not O or zero by default. W_i is the actual complete gums plus original primary-bag manufacture vector strictly at supplier dispatch, with actual source denominator D_i and original count/mass/BOM; independent inbound I_i is mandatory at the receiving gate. Verify exclusive stage separation if bundled. Whole bag W_i and I_i follow one owner once; descendants do not each acquire W_i. Reclassifications replace every historical owner/vector/version. For F, failed_original expands W_F once and transport_completion adds I_F once. T requires receiver/state/date/source continuity, even supplier credit; S manufacture/inbound is added only in GOODS. | ghgp-product |
| custody_satellites | receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | These six original sealed-bag custody cards are non-characterized physical satellites only. They never add merchandise backgrounds, another service, or credits. Count actual (original_ID,event_ID) pairs by disjoint receipt/customer-intact-return/internal-in/customer-handover/supplier-out/internal-out classes; edits without movement create no event. gross_handover includes accepted and never-accepted real departures. Externally retained invalid bags remain within that handover with named recipient/intact state/current background owner, not a second export or automatic retailer waste. Internal transfer pairs cancel by identical transfer_ID on rollup. An opened/damaged supplier/customer/internal product handover needs a matching concrete extension before completeness; opened customer waste returns use returned_opened instead. | ghgp-product |
| waste_gate | returned_opened; waste_intact; waste_opened | Measure each complete carrier net kg at the actual movement gate, state/lot/source IDs and retained bag/contents separately as QA. waste_intact is a complete unopened original gummy bag; waste_opened is the physically collected mixture of remaining fruit-flavour gelatin gummies and their own opened/damaged primary bag only. Do not assume pure plastic, dry matter, constant water or nominal 160 g/carrier. A mixed carrier needs signed receiver acceptance of its actual constituents and matching full treatment. No opening, bag separation, foreign refuse or change of state is hidden in either card: add actual atomic state-specific extensions first. Dispatch is not receiver intake or successful treatment; preserve rejected/returned/partial treatment resources and transport. Direct dispatch never subtracts held stock again. Contained substances are not duplicate elementary emissions. | jrc-retail |
| consumables_gate | retail; housekeeping; packaging | Admit only unheated water cleaning, electronic records/receipts and consumer-owned carrying, with actual full-period direct/shared/landlord/leased/routine-support absence evidence for formulated cleaning agents, disposable wipes, printed receipts, added shopping bags, additional incoming wrap/liners/straps and batteries outside the complete asset BOM. Unknown is incomplete, not absence. Actual source states/methods differ from this fixed route and require independent reviewed extension before applicability; do not hide them under a combined exchange. Routine QA consumables and sample treatment are inside the actual signed complete routine_qa provider only if exact original scope proves them; otherwise this route is incomplete. | jrc-retail |
| waste_provider_link | returned_opened; receiver_return_intact; receiver_return_opened; waste_intact; waste_opened; case_waste; case_return; effluent; treat_intact; treat_opened; treat_case; treat_effluent; partial_treatment; handling_service | Physical waste transfers link to exactly these explicit providers: waste_intact→treat_intact, waste_opened→treat_opened, case_waste→treat_case, effluent→treat_effluent; returned_opened/receiver_return_intact/receiver_return_opened/case_return restore actual custody and never constitute another full-treatment service. Do not additionally expand any waste transfer with a second treatment provider. Final U remains independent of every gross D/return event; actual incomplete processing and disjoint handling link to partial_treatment/handling_service once with source-origin carrier fractions and original event owner. Waste exports are therefore not untreated/unowned satellites. The admitted effluent route is a measured continuous pipe to a named receiver, without tanker return; other routes fail this route gate. | jrc-retail |
| case_custody_satellites | case_supplier_out; case_internal_out | These two actual unused-case output rows are non-characterized packaging-object custody satellites only, separate from the six original gummy-bag custody rows. Original contents are never included again. They retain actual receiver/state/source/vector/reference and signed continuing responsibility; no manufacture or credit, no responsibility-only physical movement. | ghgp-product |
| return_waste_gate | returned_opened; waste_intact; waste_opened; receiver_return_intact; receiver_return_opened | The admitted customer waste-return route is retailer-failure F only: require separate actual holder discard declaration, documented physical waste acceptance and current original S/F/T/O evidence establishing F for an independently evidenced retailer failure. Opening, nonconformance, refund, quarantine or physical return alone establishes neither waste nor F. Non-discarded opened/quarantined bags remain Product; they are outside the sealed-product route and cannot enter returned_opened until a reviewed state-specific product method exists. Still-valid S post-consumer takeback is a distinct non-target purpose/beneficiary excluded from this PCR; its actual resources receive that named beneficiary in every shared source and never Q or F manufacture. W_i/I_i follow evidenced current one-hot original responsibility only; a Waste input never changes that ownership by itself. Receiver-returned waste retains the original evidenced waste declaration and actual original event owner; no new condemnation. | ghgp-product; jrc-retail |
| shipment_source_conservation | failed_original; outer_case; loaded_freight; empty_freight; idle_freight | W_i at supplier dispatch contains gummy contents and complete primary bag only; outer_case manufacture contains complete empty corrugated carton body/print/joining adhesive only. Require actual supplier component/stage vectors with exact original native units and quantity records; an undecomposed whole-case/manufacture environmental vector cannot be split by unknown mass/count fractions. full_case_dispatch_kg means the actual whole loaded case gross kg including all original bags AND outer carton, excluding independently weighed external pallet/vehicle tare. It is physical shipment QA, never carton-body manufacturing/transport quantity beside all bag I_i. Independent net_case_dispatch_kg and summed original_complete_bag_dispatch_kg are measured same-gate same-shipment quantities, not nominal160g or derived unknown tare. For every actual transport source select exactly one source mode in shipment_quantity_modes; physical original bag/carton/source-portion IDs exhaust the shipment once and native assigned activities conserve original source. Original bag I_i excludes the carton-object share assigned to outer_case; carton inbound first-event ownership never repeats a whole shipment already assigned to bags. Exact whole-shipment provider scope may not be added again under a second card; unknown stage/component separation blocks completeness. | ghgp-product; jrc-retail |
| asset_stage_partition | all inventory rows | Each observed local utility/handling/transport source has immutable meter/pass/event/stage and asset_ID when applicable. Routine retail operation/cleaning/QA remains in counter_ac/fresh_water/effluent/support. Asset-specific installation, structural repair, maintenance or terminal handling resources enter that asset V_j in actual native units BEFORE its lifetime fraction; remove only those actually measured portions from a parent retail source that truly includes them, not from an independent disjoint meter/pass. K_source_s=K_retail_s+K_asset_tagged_s+K_other_s reconciles actual observed source extents; analogous independently metered water/effluent portions use actual same-gate net kg. Unknown subdivision is incomplete, never arbitrary residual allocation. Asset freight has one source owner asset_ID and no second current logistics entry. Exact remote manufacturing/repair/treatment provider stages keep all own necessary electricity/water/residues, excluding only the same actually source-key-matched LOCAL duplicated events. A blanket utility exclusion from remote providers is forbidden. | ghgp-product |
| scope_obligations | all inventory rows | All scope/foreground obligations are enforced through scope_gate, channel_gate, plant_gate, consumables_gate, return_waste_gate, original_responsibility, shipment_source_conservation, asset_stage_partition and the named quantity/collection/quality rules. Every actual admitted resource requires its existing named card/protocol; no absence, approval or numerical default is inferred from ordinary introductory prose or normative context alone. | ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Counter service and original-failure responsibility | required | Admitted exact sealed-bag route | Included retail sources with fixed assembly | retail_service |
| custody | Original sealed bag physical custody | required | Actual physical movements only | Non-characterized satellites and stock QA | Q |
| residual | Actual original bag waste carriers | conditional | Actual condemned/returned carrier; evidence of absence required, unknown incomplete | Wet carrier movement and full treatment linkage | Q |

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | assets | conditional | Actual presence and source activity; original absence evidence mandatory, unknown incomplete | Included complete RETAIL source class | Q |
| support | support | conditional | Actual presence and source activity; original absence evidence mandatory, unknown incomplete | Included complete RETAIL source class | Q |
| housekeeping | housekeeping | conditional | Actual presence and source activity; original absence evidence mandatory, unknown incomplete | Included complete RETAIL source class | Q |
| packaging | packaging | conditional | Actual presence and source activity; original absence evidence mandatory, unknown incomplete | Included complete RETAIL source class | Q |
| logistics | logistics | conditional | Actual presence and source activity; original absence evidence mandatory, unknown incomplete | Included complete RETAIL source class | Q |
| treatment | treatment | conditional | Actual presence and source activity; original absence evidence mandatory, unknown incomplete | Included complete RETAIL source class | Q |

### Process: Counter retail (`retail`)

#### Inputs

##### Product flows

###### Failed original complete bag at supplier dispatch (`failed_original`)

Source-equivalent manufacture input for retailer-responsible failed originals; not a second physical receipt. Apply failed_background with actual whole original W_i and no duplicate primary bag.

- Selected flow: Original fruit-flavour gummy sealed bag, complete manufacture at supplier dispatch
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_F/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_failed`
- Sources: haribo-goldbears; forrest-goldbears

###### All actual on-site point-of-use electricity (`counter_ac`)

Actual retail operational and routine support electricity after measured source-stage partition. Read original meter registers/resets/replacements or exclusive raw power logger under power_quantity; identify actual asset-work portions under asset_stage_partition before direct/shared retail allocation, never subtract a disjoint meter twice. Remote provider electricity remains in its own matched source.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*K_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: jrc-retail

#### Outputs

##### Product flows

###### Final-valid retail service output (`retail_service`)

One valid service for one exact original sealed bag, after acceptance corrections; apply service_count. It is neither a bag manufacturing output nor an outer-case service.

- Selected flow: Specialized-store counter retail service for one original sealed fruit-flavour gummy bag
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_events`
- Sources: un-cpc-62225

### Process: Sealed goods custody (`custody`)

#### Inputs

##### Product flows

###### Original sealed supplier receipt (`receipt_pack`)

Measured gross event-class count at this gate. Apply custody_satellites and goods_balance; non-characterized physical satellite only, not a manufacture source or credit.

- Selected flow: Original fruit-flavour gummy sealed bag in physical custody
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_R/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`
- Sources: forrest-goldbears

###### Actual intact customer return (`return_pack`)

Measured gross event-class count at this gate. Apply custody_satellites and goods_balance; non-characterized physical satellite only, not a manufacture source or credit.

- Selected flow: Original fruit-flavour gummy sealed bag in physical custody
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_CR/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`
- Sources: forrest-goldbears

###### Actual intact internal transfer in (`transfer_in`)

Measured gross event-class count at this gate. Apply custody_satellites and goods_balance; non-characterized physical satellite only, not a manufacture source or credit.

- Selected flow: Original fruit-flavour gummy sealed bag in physical custody
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_TI/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`
- Sources: forrest-goldbears

#### Outputs

##### Product flows

###### Gross original sealed customer handover (`gross_handover`)

Measured gross event-class count at this gate. Apply custody_satellites and goods_balance; non-characterized physical satellite only, not a manufacture source or credit.

- Selected flow: Original fruit-flavour gummy sealed bag in physical custody
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_H/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`
- Sources: forrest-goldbears

###### Actual original sealed supplier handoff (`supplier_pack`)

Measured gross event-class count at this gate. Apply custody_satellites and goods_balance; non-characterized physical satellite only, not a manufacture source or credit.

- Selected flow: Original fruit-flavour gummy sealed bag in physical custody
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_P/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`
- Sources: forrest-goldbears

###### Actual intact internal transfer out (`transfer_out`)

Measured gross event-class count at this gate. Apply custody_satellites and goods_balance; non-characterized physical satellite only, not a manufacture source or credit.

- Selected flow: Original fruit-flavour gummy sealed bag in physical custody
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_TO/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`
- Sources: forrest-goldbears

### Process: Original bag residual handling (`residual`)

#### Inputs

##### Waste flows

###### Actual opened customer waste return (`returned_opened`)

Actual whole wet carrier movement, with original primary bag retained inside the carrier and no external transport-container tare. Apply waste_gate and held_waste; manufacture/inbound remain governed only by original_responsibility, not by this waste exchange. Apply return_waste_gate: only independently evidenced retailer-failure F discarded customer returns; never still-valid S post-consumer takeback or non-discarded quarantine.

- Selected flow: Waste remaining fruit-flavour gelatin gummies with their own opened primary bag
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_RW/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail

###### Actual receiver waste return receiver_return_intact (`receiver_return_intact`)

Actual same-state carrier kg physically returned after refused/incomplete treatment, linked to original carrier/consignment/attempt/return IDs. Part of M_TR in held_waste, never new manufacture/condemnation. Status-only revisions without movement create no exchange; changed states use the actual named state card, retaining original-source history. Apply return_waste_gate: only independently evidenced retailer-failure F discarded customer returns; never still-valid S post-consumer takeback or non-discarded quarantine.

- Selected flow: Waste complete unopened original fruit-flavour gummy bag
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_TR_intact/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail

###### Actual receiver waste return receiver_return_opened (`receiver_return_opened`)

Actual same-state carrier kg physically returned after refused/incomplete treatment, linked to original carrier/consignment/attempt/return IDs. Part of M_TR in held_waste, never new manufacture/condemnation. Status-only revisions without movement create no exchange; changed states use the actual named state card, retaining original-source history. Apply return_waste_gate: only independently evidenced retailer-failure F discarded customer returns; never still-valid S post-consumer takeback or non-discarded quarantine.

- Selected flow: Waste remaining fruit-flavour gelatin gummies with their own opened primary bag
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_TR_opened/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail

#### Outputs

##### Waste flows

###### Actual unopened condemned carrier dispatch (`waste_intact`)

Actual whole wet carrier movement, with original primary bag retained inside the carrier and no external transport-container tare. Apply waste_gate and held_waste; manufacture/inbound remain governed only by original_responsibility, not by this waste exchange. Apply return_waste_gate: only independently evidenced retailer-failure F discarded customer returns; never still-valid S post-consumer takeback or non-discarded quarantine.

- Selected flow: Waste complete unopened original fruit-flavour gummy bag
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_D_intact/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail

###### Actual opened or damaged own-bag carrier dispatch (`waste_opened`)

Actual whole wet carrier movement, with original primary bag retained inside the carrier and no external transport-container tare. Apply waste_gate and held_waste; manufacture/inbound remain governed only by original_responsibility, not by this waste exchange. Apply return_waste_gate: only independently evidenced retailer-failure F discarded customer returns; never still-valid S post-consumer takeback or non-discarded quarantine.

- Selected flow: Waste remaining fruit-flavour gelatin gummies with their own opened primary bag
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_D_opened/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: jrc-retail

### Process: assets (`assets`)

#### Inputs

##### Product flows

###### Complete shop structural shell (`building_shell`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual shop building structural shell, excluding fitout and equipment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete fixed shop fitout (`fixed_fitout`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual fixed shop fitout, excluding structural shell and all separately listed equipment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete display shelf (`display_shelf`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual display shelving unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete checkout counter (`checkout_counter`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual checkout counter furniture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete lighting luminaire (`luminaire`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual retail lighting luminaire including its light source
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete nonrefrigerating air fan (`air_fan`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual electric air-circulation fan without heating or refrigerant
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete POS computer terminal (`pos_terminal`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual POS computer terminal with its own display and original internal components
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete payment reader (`payment_reader`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual card payment reader device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete network router (`network_router`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual network router device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete security camera (`security_camera`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual security camera device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete administration computer (`admin_computer`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual administration computer including its own display
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete routine QA balance (`qa_balance`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual calibrated QA weighing balance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete reusable cleaning mop (`cleaning_mop`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual reusable cleaning mop with its assembled handle and head
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

###### Complete reusable cleaning cloth (`cleaning_cloth`)

This card j is the exact complete physical instance/model/BOM named here. Apply asset_instance_quantity to restore V_j from each actual supplier D_provider/unit and measured same-object quantity; complete-object kg uses actual calibrated net mass, never a pure constituent. Apply asset_lifetime for the fixed own geometry/device-time/cleaned-area exposure, all-history replacement and one D_j*f_jh*(V_j/D_j). asset_stage_partition fixes local installation/maintenance/end-of-life utility and freight ownership before f, excluding duplicate routine retail events while retaining remote providers own necessary resources.

- Selected flow: Complete actual reusable microfiber cleaning cloth
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_j*f_jh/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: ghgp-product; jrc-retail

### Process: support (`support`)

#### Inputs

##### Product flows

###### Measured endpoint connection access (`network_access`)

Actual original provider unit and denominator are mandatory; apply support_attribution and support_card_quantity. Preserve direct subdivision and failed/idle/empty reservations; no double on-site power/capital or another remote provider stage. Routine QA tests require actual signed complete analytical/service scope and test method, original unit, resources and sample fate; exclude original gummy manufacture/inbound (failed_original) and customer serving. Method research is separate only with preplanned purpose and actual source attribution.

- Selected flow: External network endpoint connection service, excluding on-site router and electricity
- Flow property / unit: Duration / h
- Amount rule: n_network_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: ghgp-product; jrc-retail

###### Actual payment processing attempt (`payment_processing`)

Actual original provider unit and denominator are mandatory; apply support_attribution and support_card_quantity. Preserve direct subdivision and failed/idle/empty reservations; no double on-site power/capital or another remote provider stage. Routine QA tests require actual signed complete analytical/service scope and test method, original unit, resources and sample fate; exclude original gummy manufacture/inbound (failed_original) and customer serving. Method research is separate only with preplanned purpose and actual source attribution.

- Selected flow: External card-payment authorization processing attempt, including its remote backend only
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: n_payment_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: ghgp-product; jrc-retail

###### Actual retail administration processing (`admin_processing`)

Actual original provider unit and denominator are mandatory; apply support_attribution and support_card_quantity. Preserve direct subdivision and failed/idle/empty reservations; no double on-site power/capital or another remote provider stage. Routine QA tests require actual signed complete analytical/service scope and test method, original unit, resources and sample fate; exclude original gummy manufacture/inbound (failed_original) and customer serving. Method research is separate only with preplanned purpose and actual source attribution.

- Selected flow: External retail administrative record processing service, excluding on-site workstation and electricity
- Flow property / unit: Duration / h
- Amount rule: n_admin_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: ghgp-product; jrc-retail

###### Original remote security video processing (`video_processing`)

One Item(s) is one actual processed frame. Apply support_card_quantity: original capture_n_s/capture_D_s are matching frame counts, direct/shared frame-ID sets disjoint, remote processing scope excludes on-site camera/electricity and byte-duration storage.

- Selected flow: Remote security video frame processing service, excluding on-site camera and its electricity
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: n_video_frames_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: ghgp-product; jrc-retail

###### Actual remote video storage (`video_storage`)

Actual original provider unit and denominator are mandatory; apply support_attribution and support_card_quantity. Preserve direct subdivision and failed/idle/empty reservations; no double on-site power/capital or another remote provider stage. Routine QA tests require actual signed complete analytical/service scope and test method, original unit, resources and sample fate; exclude original gummy manufacture/inbound (failed_original) and customer serving. Method research is separate only with preplanned purpose and actual source attribution.

- Selected flow: Remote security-video byte-duration storage service, excluding original frame processing
- Flow property / unit: Data storage*time / GB*h
- Amount rule: n_storage_GBh_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: ghgp-product; jrc-retail

###### Actual routine retail quality test (`routine_qa`)

One Item(s) is one real executed QA attempt for a submitted original bag, counted once regardless of successful/failed/aborted/no-result stage path. support_card_quantity reconstructs each actual attempt vector from all actually executed stage native quantities and providers; no full-success scaling. Repeated real attempts retain their resources, zero-success raw pools remain; the original sacrificed F bag background occurs once.

- Selected flow: Actual contracted QA attempt for one submitted original gummy-bag job
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: n_qa_attempts_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: ghgp-product; jrc-retail

### Process: housekeeping (`housekeeping`)

#### Inputs

##### Product flows

###### Actual unheated cleaning water supply (`fresh_water`)

Use independent supply/outlet meters, actual representative known-volume density samples and the separately measured dedicated receiver pipe gate under water_measurement. Apply water_only_quantity once to actual directly subdivided or cleaned-m2 shared quantities, then /Q. Store outlet whole effluent is not receiver U; all actual source-stage/asset-work portions remain separate under asset_stage_partition.

- Selected flow: Tap Water `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: W_clean_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cleaning`
- Sources: jrc-retail

#### Outputs

##### Waste flows

###### Actual full cleaning effluent discharge (`effluent`)

Use independent supply/outlet meters, actual representative known-volume density samples and the separately measured dedicated receiver pipe gate under water_measurement. Apply water_only_quantity once to actual directly subdivided or cleaned-m2 shared quantities, then /Q. Store outlet whole effluent is not receiver U; all actual source-stage/asset-work portions remain separate under asset_stage_partition.

- Selected flow: Whole aqueous retail-cleaning effluent containing collected shop dust
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: E_clean_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cleaning`
- Sources: jrc-retail

### Process: packaging (`packaging`)

#### Inputs

##### Product flows

###### Original complete shipping case (`outer_case`)

Actual complete EMPTY carton manufacture includes own print/adhesive and excludes all gummy contents/primary bags, with independently verified supplier component/source quantities. case_quantity assigns exclusive first opening/pre-opening failure once; shipment_source_conservation and shipment_quantity_modes fix direct carton, shared physical trip or actual provider-assigned native quantities. full_case_dispatch_kg is loaded case gross QA only, never carton-body kg beside full bag inbound.

- Selected flow: Complete actual corrugated-paperboard shipping case including its own print and joining adhesive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: C_case_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packaging`
- Sources: forrest-goldbears; jrc-retail

##### Waste flows

###### Actual same-state empty case waste return (`case_return`)

Actual whole empty carrier kg physically returned by receiver, never a new case input or condemnation. Keep original source/attempt/return IDs and actual transport; raw current stock and final U remain separate.

- Selected flow: Waste empty original corrugated-paperboard shipping case with its own print and joining adhesive
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_case_R_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packaging`
- Sources: jrc-retail

#### Outputs

##### Product flows

###### Actual unused original case supplier transfer (`case_supplier_out`)

Actual unused complete outer-carton object count physically handed to named receiver, excluding gummy contents already counted in sealed-bag custody. This is an explicitly non-characterized packaging custody satellite, no manufacturing/credit. Transfer original unassigned case-source vector and independent inbound reference to signed continuing receiver history; do not convert responsibility changes into physical movement. Apply case_balance and case_transfer_quantity.

- Selected flow: Unused original complete corrugated-paperboard shipping case, packaging object only
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: C_unused_supplier_out/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packaging`
- Sources: jrc-retail

###### Actual unused original case internal transfer (`case_internal_out`)

Actual unused complete outer-carton object count physically handed to named receiver, excluding gummy contents already counted in sealed-bag custody. This is an explicitly non-characterized packaging custody satellite, no manufacturing/credit. Transfer original unassigned case-source vector and independent inbound reference to signed continuing receiver history; do not convert responsibility changes into physical movement. Apply case_balance and case_transfer_quantity.

- Selected flow: Unused original complete corrugated-paperboard shipping case, packaging object only
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: C_unused_internal_out/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packaging`
- Sources: jrc-retail

##### Waste flows

###### Actual empty original carton waste dispatch (`case_waste`)

Actual complete net kg at each physical dispatch; original case manufacture is assigned by case_quantity once. Retained/reused actual carton stock is independent QA, never subtracted again from dispatch. Full state-specific treatment follows treatment_quantity.

- Selected flow: Waste empty original corrugated-paperboard shipping case with its own print and joining adhesive
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: M_case_D_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packaging`
- Sources: jrc-retail

### Process: logistics (`logistics`)

#### Inputs

##### Product flows

###### Actual loaded road freight service for the recorded consignment and segment (`loaded_freight`)

Use mass-based transport_mode_shares for loaded tkm, predeparture reserved-kg empty vehiclekm or reserved-kg*time idle vehicleh. transport_card_quantity starts actual proved source/consignment/portion/event-owner assigned quantity and applies only remaining same-mode layers; no empty-payload kg0/0. Original event owner/pool is frozen; only original merchandise inbound I_i is later screened for I_F. Asset freight enters V_j once before lifetime; actual bag/carton portions conserve the trip under shipment_quantity_modes.

- Selected flow: Actual loaded road freight service for the recorded consignment and segment
- Flow property / unit: Mass*distance / tkm
- Amount rule: T_loaded_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: jrc-retail

###### Actual empty road vehicle movement service for the recorded causal trip (`empty_freight`)

Use mass-based transport_mode_shares for loaded tkm, predeparture reserved-kg empty vehiclekm or reserved-kg*time idle vehicleh. transport_card_quantity starts actual proved source/consignment/portion/event-owner assigned quantity and applies only remaining same-mode layers; no empty-payload kg0/0. Original event owner/pool is frozen; only original merchandise inbound I_i is later screened for I_F. Asset freight enters V_j once before lifetime; actual bag/carton portions conserve the trip under shipment_quantity_modes.

- Selected flow: Actual empty road vehicle movement service for the recorded causal trip
- Flow property / unit: Vehicle distance / vehiclekm
- Amount rule: T_empty_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: jrc-retail

###### Actual powered stationary road-vehicle idle service for the recorded trip (`idle_freight`)

Use mass-based transport_mode_shares for loaded tkm, predeparture reserved-kg empty vehiclekm or reserved-kg*time idle vehicleh. transport_card_quantity starts actual proved source/consignment/portion/event-owner assigned quantity and applies only remaining same-mode layers; no empty-payload kg0/0. Original event owner/pool is frozen; only original merchandise inbound I_i is later screened for I_F. Asset freight enters V_j once before lifetime; actual bag/carton portions conserve the trip under shipment_quantity_modes.

- Selected flow: Actual powered stationary road-vehicle idle service for the recorded trip
- Flow property / unit: Vehicle duration / vehicleh
- Amount rule: T_idle_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: jrc-retail

### Process: treatment (`treatment`)

#### Inputs

##### Product flows

###### Complete unopened gummy-carrier treatment (`treat_intact`)

Actual unique matching pre-treatment receiver net kg with independent same-intake complete-processing proof, not retailer dispatch or receipt-only kg. Apply complete-kg mode in treatment_quantity; retained actual assigned kg at consignment/portion/event-owner scope skips only proved layers. Its physical waste transfer attaches no second full provider. Preserve all separate failed/partial/handling resources in their actual executed-stage modes.

- Selected flow: Complete state-matched treatment service for waste_intact
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: U_waste_intact_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: jrc-retail

###### Complete own-bag gummy-mixture treatment (`treat_opened`)

Actual unique matching pre-treatment receiver net kg with independent same-intake complete-processing proof, not retailer dispatch or receipt-only kg. Apply complete-kg mode in treatment_quantity; retained actual assigned kg at consignment/portion/event-owner scope skips only proved layers. Its physical waste transfer attaches no second full provider. Preserve all separate failed/partial/handling resources in their actual executed-stage modes.

- Selected flow: Complete state-matched treatment service for waste_opened
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: U_waste_opened_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: jrc-retail

###### Complete empty original case treatment (`treat_case`)

Actual unique matching pre-treatment receiver net kg with independent same-intake complete-processing proof, not retailer dispatch or receipt-only kg. Apply complete-kg mode in treatment_quantity; retained actual assigned kg at consignment/portion/event-owner scope skips only proved layers. Its physical waste transfer attaches no second full provider. Preserve all separate failed/partial/handling resources in their actual executed-stage modes.

- Selected flow: Complete state-matched treatment service for case_waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: U_case_waste_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: jrc-retail

###### Complete actual aqueous cleaning effluent treatment (`treat_effluent`)

Actual unique matching pre-treatment receiver net kg with independent same-intake complete-processing proof, not retailer dispatch or receipt-only kg. Apply complete-kg mode in treatment_quantity; retained actual assigned kg at consignment/portion/event-owner scope skips only proved layers. Its physical waste transfer attaches no second full provider. Preserve all separate failed/partial/handling resources in their actual executed-stage modes.

- Selected flow: Complete state-matched treatment service for effluent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: U_effluent_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: jrc-retail

###### Actual incomplete treatment operation (`partial_treatment`)

Actual executed homogeneous plant-processing or handling hours, retained for failed/aborted/repeated attempts. Under treatment_quantity source→consignment uses ALL consignment reserved seconds with no target h; only then use measured same-gate source-portion/original-event-owner mass shares, or direct measured subdivision. Retain actual assigned source/consignment/portion/final-owner hours and matching provider-hour numerator/denominator; exclude only proved same executed source-stage overlap, never resources because completion failed.

- Selected flow: Measured waste-treatment plant operation time for the recorded incomplete processing attempt
- Flow property / unit: Duration / h
- Amount rule: H_partial_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: jrc-retail

###### Actual receiver carrier-handling operation (`handling_service`)

Actual executed homogeneous plant-processing or handling hours, retained for failed/aborted/repeated attempts. Under treatment_quantity source→consignment uses ALL consignment reserved seconds with no target h; only then use measured same-gate source-portion/original-event-owner mass shares, or direct measured subdivision. Retain actual assigned source/consignment/portion/final-owner hours and matching provider-hour numerator/denominator; exclude only proved same executed source-stage overlap, never resources because completion failed.

- Selected flow: Measured receiver waste-carrier handling service time for the recorded attempt
- Flow property / unit: Duration / h
- Amount rule: H_handling_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: jrc-retail

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| power_allocation | counter_ac | Use independently calibrated disjoint target circuit kWh first. For each genuinely shared source interval s, retain q_direct_h and shared remainder q_shared_s after known direct subdivision, allocate target counter/device source by measured reserved device-seconds r_h/sum_all(r), and common physical lighting source by measured served area*time a_h/sum_all(a), using separate same-unit source pools. q_h=q_direct_h+q_shared_s*driver_h/sum_all(driver). Include idle/closed/failed/empty reserved beneficiaries; unknown or zero all-beneficiary denominator is incomplete. Sum compatible kWh only; all beneficiaries reconcile to parent. Subtract a submeter only when the actual parent includes it; disjoint meters are not subtracted again. | ghgp-product; jrc-retail |
| completion_map | all inventory rows | A signed non-overlap source register shall supply the following included cards: complete building structure and fixed fitout; shelf/counter; lamps/fans; checkout/cash equipment; QA scales/tools; cleaning tools; IT/network/payment/security/administration; routine QA services/materials and sacrificial/sample fates; site cleaning water/formulations/effluent; all added bags/receipts/outer cartons and their waste; F inbound and service/waste/asset logistics; full actual waste treatment. Actual absence needs original period-wide evidence, never unknown=0. Each included atomic card requires its actual homogeneous model, state, source vector and denominator and protocol evidence under the fixed class methods. The register fixes class/model/site/stage/source_ID and exact included constituents/events; a provider bundle may remain only with actual signed complete scope/BOM/original unit and no duplicate utilities/maintenance/transport/treatment. A module list alone is incomplete. | jrc-retail |
| asset_lifetime | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | Use actual geometry per instance: shell and fixed fitout use the measured horizontal internal-floor polygons within inner wall faces minus actual floor voids for every served level, with the provider using the identical area definition; shelf uses the sum of usable horizontal deck areas at each level, counter its usable worktop horizontal polygon, not rack floor footprint or mixed definitions. Calibrated tape/laser survey and signed dimensioned drawings define area A_j; record independent check dimensions, voids and revisions. Partition each same asset-area/time interval among all actual beneficiary reservations including closed/idle/failed/unused reservations, with no overlapping area assignments. e_recorded_jh=sum(reserved_area_m2_jh*interval_hours); L_j=A_j*evidenced_expected_lifetime_hours on that SAME geometry/exposure basis. Powered devices and QA balance use reserved device-h; reusable mop/cloth actual cleaned-m2, with L_j in the identical own unit. f_jh=e_recorded_jh/L_j, cumulative shares<=1. At retirement E_j=sum_all_history(e_actual_jh), f_final_jh=e_actual_jh/E_j; zero/unknown full exposure is incomplete, not residual allocation. Each model/geometry/lifetime/vector revision replaces EVERY historical owner: delta_jh=f_new_jh*V_new_j-f_old_jh*V_old_j. V_j includes actual asset-specific manufacture/installation, freight, maintenance and end-of-life, with exact source_event_ID/stage keys. Apply asset_stage_partition: routine local retail resources remain operational; directly measured asset-specific local work enters V_j and is removed only from its actually inclusive retail parent source. Remote manufacturing/maintenance/treatment providers retain their own necessary water/electricity/residues; a proved complete provider includes its own contained terminal carriers once. Independent asset freight first joins V_j then receives f once, never current-period logistics too. Whole-device direct net weight and BOM reconstruction are exclusive; do not subtract removed parts twice. | ghgp-product |
| support_attribution | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | External support uses actual original provider activity n_s in its own unit and vector B_s/D_s. Direct target subdivision has priority. Shared checkout/payment/admin events allocate by measured within-event line-processing seconds/total_all_line_seconds including failed lines, each unique event once; fixed device/network intervals allocate by all-beneficiary reserved endpoint-connection seconds; common facility services by served-area*time. Security capture requires original measured capture activity and frozen disjoint FOV area*time map including empty reservations; storage separately uses actual bytes*time (GB=10^9 bytes, GiB=2^30), retaining original capture owner map. Actual packet original unit/denominator/stages must be verified; internet alone never stands for payment/admin/security. Original capture production is never reallocated by later storage. Actual attributable n_sh=n_direct_sh+n_shared_s*a_sh is used, never whole n_s with an allocation factor silently omitted. | ghgp-product |
| transport_completion | loaded_freight; empty_freight; idle_freight; building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | Transport admits mass-based road consignments: loaded activity tkm uses actual complete-object payload tonnes times segment km; empty vehiclekm and powered stationary-idle vehicleh use independently evidenced mass-capacity reservations in kg frozen before departure, not m3 or empty actual payload. All source→consignment→original physical portion→original event-owner layers use transport_mode_shares. Event ownership is frozen from actual loading/reservation manifests and receiving owner/pool/version; later S/F/T/O cannot rewrite already-performed service/reverse-operation ownership. Only original merchandise inbound I_i is filtered by current F to enter I_F; an evidence-based attribution correction replaces all affected source records/versions instead of creating new activity. Asset transport enters V_j before its lifetime fraction. Bundled providers replace only proved identical complete observed legs including empty/powered-stationary operating energy; no duplicated transport/fuel. Record the actual vehicle powertrain and matching provider class for powered stationary operation; do not apply a generic internal-combustion engine-idle factor. | jrc-retail; ghgp-product |
| direct_shared_gate | all inventory rows | Direct measurements or exact final-owner assigned quantities have priority. Evaluate a shared-source ratio only where a measured nonzero shared remainder actually exists; direct-only records never evaluate0/0. Every shared all-beneficiary denominator and its members must be known, finite, strictly positive and same-unit, with idle/closed/failed/unused reservations retained; an unexplained zero/unknown driver fails completeness. Source attribution_level evidence records original actual source, assigned numerator, extent, consignment/carrier/original-owner/pool/version; skipping a proved allocation layer retains that actual already-assigned quantity, never the whole source with a factor merely removed. | ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | retail | retail_service | acceptance history | original_ID; SKU; EAN; lot_ID; original_label; formulation_revision; primary_bag_BOM; actual_receiving_content_kg; actual_receiving_bag_kg; actual_receiving_state; event_ID; actual_event_date; final_valid; revocation_reason; financial_only; recipient; owner_pool; cutoff; version; site_channel_evidence; Q; configuration_g; manufacturer_site_region; full_ingredient_declaration; gelatin_species; gelatin_source; gelatin_source_evidence_ID; gelling_route; source_version; | Reconcile original supplier labels and batch records with timestamped POS/consumer acceptance and physical observations; maintain immutable event IDs and replacing final-state versions. Aggregation method: service_count gives Q; retain raw events, normalize once per reference flow  Obtain the actual manufacturer/site/region signed release and full ingredient declaration, gelatin species/source statement and exact original evidence ID for this g/lot/version; a generic gelatine label or certification alone cannot supply species/source. | count; kg; date; state; identifiers | each original and state edit | prospective pool including late corrections and Q=0 | named shop, complete target SKU and all unsuccessful attempts | per reference flow | dated labels, receipt, branch/counter evidence, no duplicate original and reasoned revocation audit |
| cp_failed | retail | failed_original | original background responsibility ledger | original_ID; owner; owner_reason; owner_pool; version; N_F; W_i; D_i; original_count; original_content_kg; primary_bag_BOM; I_i; dispatch_gate; inbound_gate; provider_ID; stage_overlap; recipient; receiver_signature; Q; configuration_g; manufacturer_site_region; full_ingredient_declaration; gelatin_species; gelatin_source; gelatin_source_evidence_ID; gelling_route; source_version; | Verify each original lot at supplier dispatch with actual complete manufacture vector and original provider denominator; map receiving inbound separately and replace current S/F/T/O ownership. No SKU page is an LCI. Aggregation method: failed_background once per reference flow; preserve W_i/I_i raw | original bag count; kg; source-vector units; provider denominator | each original and ownership/version change | all historical owners through cutoff and reopening | entire supplier-dispatch to receiving history | per reference flow | signed supplier vectors and stage separation; original/receiver chain; unresolved source blocks completeness |
| cp_power | retail | counter_ac | meter records | meter_ID; meter_serial; source_ID; interval_ID; register_open_kWh; register_close_kWh; register_open_time; register_close_time; meter_multiplier; reset_ID; reset_before_kWh; reset_after_kWh; replacement_ID; old_meter_close_kWh; new_meter_open_kWh; rollover_ID; verified_rollover_kWh; meter_mode; mean_W_s; delta_seconds_s; circuit_map; parent_ID; direct_source_kWh; shared_source_kWh; driver_h; sum_all_driver_s; q_direct_h; q_shared_s; K_source_s; K_h; Q; K_retail_s; K_asset_tagged_s; K_other_s; asset_ID; local_source_stage_key; meter_calibration; clock_check; gap_ID; register_range_kWh; raw_read_photo_ID | Read and photograph cumulative meter registers/serials and synchronized opening/closing timestamps at every actual source/pool boundary; record meter multiplier, calibration certificate and circuit-inclusion map. Observe each reset before/after and each old/new meter replacement reading; split verified rollover with actual range evidence. Log raw mean W and measured seconds only in the exclusive logger mode. Independently measure direct subcircuits and freeze device-second or lighting-area*time reservations for every beneficiary; identify asset-tagged local events before allocation, reconcile complete source/parent topology and retain gaps/negative observations as incomplete. Apply power_quantity; no already-attributed kWh replaces original reads. Aggregation method: power_allocation then power_quantity once per reference flow | kWh raw registers; W; s; h; m2*h; device*s; dimensionless meter multiplier and share | continuous log or each complete meter interval | all open, closed, idle, failure periods | target circuit and every shared source beneficiary | per reference flow | Calibrated actual gate/source records, independent complete all-beneficiary/source/quantity reconciliation, signed scope/stage evidence and uncertainty; missing actual observation remains incomplete. |
| cp_custody | custody | receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | sealed goods physical events | N0; N_R; N_CR; N_TI; N_H; N_P; N_TO; N_C; N_M; N1; original_ID; event_ID; event_class; transfer_ID; actual_event_date; sealed_state; recipient; final_valid; owner; owner_pool; version; Q; confirmed_missing_evidence | Scan/count every original bag at actual movement gate, use original labels and a persistent single-item history, independently count opening/closing goods stock; quarantine remains goods. Never infer a physical event from refunds or responsibility changes. Aggregation method: goods_balance; gross class totals /Q once per reference flow; final-valid Q separate | bag count; date; state; identifiers | each real movement and independent opening/closing counts | full pool and all late movements, failed and zero-sale histories | all custody locations and named external recipients | per reference flow | paired transfer IDs, independently signed stock count, seal status and missing/residual investigation |
| cp_waste | residual | returned_opened; waste_intact; waste_opened; receiver_return_intact; receiver_return_opened | carrier weighing and fate records | H0; M_C; M_RW; M_TR; Delta_state; M_D; M_sample; M_missing; H1; M_D_intact; M_D_opened; U; carrier_ID; consignment_ID; attempt_ID; return_ID; sample_ID; state; source_ID; Q; M_state_in; M_state_out; transition_ID; R_sc; m_return_sci; m_return_scih; d_ci; b_ih; M_TR_intact; M_TR_opened; M_case_R_h; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; actual_assigned_quantity; attribution_level; holder_discard_declaration_ID; actual_waste_acceptance_ID; independent_retail_failure_evidence; current_original_onehot_owner; original_owner_evidence_ID; non_target_S_takeback_beneficiary; non_discarded_product_state; original_event_owner_record | Calibrated gross minus actual external-container tare net weighing per real movement; primary bag belongs inside carrier net. Independently weigh retained same portions at event-free endpoints and total close; identify samples and state transfers. Preserve receiver acceptance/processing and every rejection/return attempt. Aggregation method: held_waste gives direct kg/Q once per reference flow; balances remain independent QA | kg wet whole carrier; date; state; identifiers | every movement/sample/state transition; independent inventory endpoints | all holding, rejected, returned, partially treated and final histories | retailer, customer-return gate and actual receiver | per reference flow | calibration, tare, state photos, signed actual constituent acceptance, measured receiver intake and complete-treatment proof |
| cp_completion | retail | retail_service | external completion original source register | source_ID; original_denominator; original_raw_numerator; normalized_value; assigned_activity; actual_assigned_scope; event_ID; stage; owner; owner_pool; version; X_direct_k; B_sk; D_s; z_sk; n_sh; W_i; I_i; Q; source_hash; duplicate_source_keys; presence_absence_evidence | Acquire actual original signed provider LCIs/activity invoices and measured source/driver records. Inspect full object/BOM/stage, all beneficiaries, direct subdivision and all-period plant absence; keep immutable originals and version replacement. Shared views reuse original records once. Aggregation method: fixed class rules keep raw assigned numerators; assemble_retail restores original denominators and divides final Q once per reference flow | typed original exchange units; source activity units; ratio; identifiers | each original source, event, interval and revision | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | original source hashes, signed scope, full driver reconciliation and disjoint stages; missing atomic extensions mean partial only |
| cp_assets | assets | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | identified whole-instance supplier and lifetime measurement ledger | asset_ID; model; BOM; stage; V_j; e_recorded_jh; L_j; e_actual_jh; E_j; f_old_jh; f_new_jh; V_old_j; V_new_j; actual_reserved_area_m2; actual_duration_h; actual_reserved_device_h; original_owner_pool; version; terminal_net_kg; removed_parts_kg; measurement_mode; D_j; f_jh; D_provider; provider_unit; B_provider; z_provider; provider_raw_or_normalized; q_jl; stage_ID; exact_complete_object_scope; measured_instance_count; M_j; gross_object_kg; excluded_transport_pack_kg; scale_ID; scale_calibration; geometry_ID; measured_length_m; measured_width_m; polygon_coordinates_m; void_polygon_m2; shell_floor_area_m2; fitout_floor_area_m2; rack_deck_area_m2; counter_top_area_m2; reserved_area_m2_jh; interval_hours; expected_lifetime_hours; source_event_ID; local_source_stage_key; remote_provider_scope; Q; A_j; provider_area_definition; actual_complete_object_net_mass_evidence; maintenance_event_ID; replacement_part_ID; replacement_complete_BOM; actual_replacement_quantity; replacement_provider_unit; replacement_stage_source; whole_device_net_kg; actual_cleaned_m2; lifetime_expected_cleaned_m2; geometry_calibration; drawing_revision; independent_check_dimension_m; local_asset_work_quantity; local_asset_work_unit; local_meter_or_pass_ID; local_parent_includes; all_historical_owner_records; source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record; T_loaded_h; T_empty_h; T_idle_h; payload_gross_kg_scih; payload_external_tare_kg_scih; distance_measurement_mode; odometer_close_km; odometer_open_km; GPS_distance_km; raw_powered_stationary_seconds | Identify serial/site/model/BOM and independently count each complete physical instance. Retain actual provider original raw/normalized numerator, D_provider, unit, whole-object scope and source-stage evidence. For whole-object kg background use calibrated scale actual gross and separately weighed actual transport packaging, or direct already-net mode; never infer net by catalogue tare/pure-material substitutions. Survey shell/fitout inner-wall floor polygons and floor voids, each rack usable deck width*depth and counter worktop polygon using calibrated tape/laser plus independent check dimensions and signed dated drawings; log actual area reservations and start/end times across all beneficiary/lifetime periods. Record actual expected lifetime basis, retirements and every revision. Separately meter and tag local asset-work resources before V_j restoration; preserve exact remote provider resources and stage keys. Apply asset_instance_quantity, asset_lifetime and asset_stage_partition. Reuse original freight/repair/terminal segment records as an asset-only view with actual asset_ID owner and native quantities before lifetime allocation; all vehicle/cargo/reservation/unit/source-layer evidence follows cp_transport methods without collecting or normalizing it a second time. Aggregation method: per reference flow | Item(s); actual provider native units; kg; m; m2; m2*h; device*h; cleaned m2; dimensionless lifetime share | each original source, event, interval and revision | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | Calibrated actual gate/source records, independent complete all-beneficiary/source/quantity reconciliation, signed scope/stage evidence and uncertainty; missing actual observation remains incomplete. |
| cp_support | support | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | actual provider frame connection event and QA attempt-stage logs | source_ID; provider_ID; original_interval_ID; n_s; D_s; B_s; n_direct_sh; n_shared_s; a_sh; n_sh; actual_line_seconds_h; all_line_seconds; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; served_area_time_h; all_served_area_time; capture_n_s; capture_D_s; FOV_zone_ID; FOV_area_m2; FOV_duration_h; frozen_capture_owner; storage_bytes; storage_duration_h; storage_D_s; storage_stage; GB_or_GiB; original_owner_pool; version; n_network_h; n_payment_h; n_admin_h; n_video_frames_h; n_qa_attempts_h; n_storage_GBh_h; original_capture_share; direct_frame_count_h; shared_frame_count_s; frozen_capture_share_h; frame_ID; frame_timestamp; camera_ID; capture_source_ID; direct_frame_ID_set; shared_frame_ID_set; direct_frame_count; shared_frame_count; frame_provider_unit; frozen_capture_share; QA_job_ID; QA_attempt_ID; QA_stage_ID; QA_stage_status; submitted_original_ID; actual_stage_attempt_count; executed_stage_source_quantity; executed_stage_provider_unit; executed_stage_B; executed_stage_D; original_QA_owner; QA_abort_time; QA_result_state; Q; q_QA_stage; B_QA_stage; D_QA_stage; z_QA_stage; V_QA_attempt; actual_QA_stage_unit; actual_QA_attempt_source; FOV_area_m2_h; all_FOV_area_duration; test_processing_seconds_h; all_test_processing_seconds; storage_attribution_mode; bytes_h; bytes_s; duration_h; original_capture_source_ID; original_capture_owner; actual_stage_start; actual_stage_end; actual_stage_quantity; actual_stage_unit; actual_stage_provider_scope; actual_stage_resources; actual_stage_result; actual_discard_declaration; original_F_evidence; all_source_frame_IDs; actual_provider_source_scope; original_provider_D; original_provider_unit; original_provider_raw_numerator; processing_event_ID; provider_frame_counter_open; provider_frame_counter_close; actual_frame_processing_time; QA_submitted_time; QA_attempt_start; QA_attempt_end; actual_executed_stage_IDs | Read actual original provider interval/activity vectors and independently measured beneficiary drivers. Routine QA is fixed as lot-label/EAN/recipe-revision verification, documented whole-seal visual inspection and independent sacrificial net weighing of contents and bag on a calibrated balance; no invented microbial/safety certification. Match full actual remote analytical resources/contained sample fate and scope exclusions. One sacrificed original becomes F once; its physical sample exit is recorded once. No nominal label replaces measured net kg. Export actual source/camera/remote processing frame records with frame_ID, processing_event_ID, source timestamp and original provider frame count/denominator; reconcile actual counted frame occurrences and disjoint direct/shared record sets, never nominal fps*time or successful detections. Read QA submitted-job and actual attempt/stage start/end/result/resource logs; capture every failed/aborted/no-result/repeated real attempt and actual stage native-unit quantity/provider source. Aggregation method: per reference flow | connection h; payment attempts; administration h; Item(s)=one processed frame; original frame-count denominator; Item(s)=one actual executed QA attempt; each executed-stage native unit; byte*h; GB*h; kg; m2; s | each original source, event, interval and revision | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | original source hashes, signed scope, full driver reconciliation and disjoint stages; missing atomic extensions mean partial only |
| cp_cleaning | housekeeping | fresh_water; effluent | independent meter density composite and receiver-pipe records | pass_ID; fresh_water_m3_c; fresh_water_density_c; V_out_c; rho_out_c; W_direct_h; E_direct_h; W_shared_c; E_shared_c; cleaned_m2_ch; all_cleaned_m2_c; a_ch; W_clean_h; E_clean_h; Q; supply_meter_ID; outlet_meter_ID; supply_open_m3; supply_close_m3; outlet_open_m3; outlet_close_m3; water_reset_ID; water_before_reset_m3; water_after_reset_m3; meter_factor; sample_supply_gross_kg; sample_supply_tare_kg; sample_supply_volume_m3; sample_effluent_gross_kg; sample_effluent_tare_kg; sample_effluent_volume_m3; sample_supply_temperature_C; sample_effluent_temperature_C; composite_increment_time; composite_increment_volume_m3; composite_source_ID; mixing_method; suspended_solids_representativeness; W_c; E_c; actual_receiver_pipe_ID; receiver_branch_meter_ID; receiver_intake_event_ID; receiver_volume_m3; receiver_density_kg_m3; pipe_opening_stock_kg; pipe_closing_stock_kg; source_portion_ID; original_event_ID; supply_meter_factor; outlet_meter_factor; receiver_open_m3; receiver_close_m3; receiver_meter_factor; receiver_reset_ID; receiver_replacement_ID; meter_serial; reset_before_time; reset_after_time; replacement_ID; inlet_meter_calibration; outlet_meter_calibration; balance_calibration; volume_vessel_calibration; temperature_calibration; composite_replicate_ID; composite_mixing_time; settling_check; solid_recovery_check; raw_density_sample_ID; actual_source_stage_key; asset_ID; asset_work_water_kg; asset_work_effluent_kg; receiver_meter_calibration; receiver_sample_ID; pipe_source_residence_records; unrelated_mix_absence | Read independent calibrated fresh-water inlet and whole-effluent outlet registers at each pass/source opening/closing; log timestamps, factors and every reset/replacement before/after. Collect separate inlet and flow-proportional outlet composite increments over every actual pass, retain full suspended carrier solids without screening, mix in sealed vessels, measure actual temperature and weigh calibrated known-volume aliquots minus their own measured vessel tare with replicate/settling/solid-recovery checks. Record actual cleaned polygons/pass IDs and every beneficiary for direct/shared attribution. At the dedicated identifiable pipe receiver branch before unrelated mixing, independently read receiver volume and sample its own representative density with actual intake IDs and completion status; measure pipeline opening/closing stocks independently and match source/time residence records. Use water_measurement, never shop discharge as assumed receiver U. Asset-work portions are independently source-tagged under asset_stage_partition. Aggregation method: per reference flow | m3 raw inlet/outlet/receiver registers; sample kg; sample m3; kg/m3; degrees C; m2 per pass; h; ratio | Every inlet/outlet segment and pass; flow-proportional composite increments and independent receiver intake | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | Calibrated actual gate/source records, independent complete all-beneficiary/source/quantity reconciliation, signed scope/stage evidence and uncertainty; missing actual observation remains incomplete. |
| cp_packaging | packaging | outer_case; case_waste; case_return; case_supplier_out; case_internal_out | independent package count weigh stock and source-mode records | case_ID; first_open_ID; prefirst_failure_ID; first_event_count; reserved_original_bag_count_h; all_reserved_original_bag_count; c_h; C_case_h; full_case_vector; full_case_reference_count; full_case_dispatch_kg; current_empty_kg; current_wet_kg; gross_case_exports_kg; actual_case_returns_kg; unused_case_stock; reused_case_stock; held_case_stock; confirmed_case_missing; M_case_D_h; Q; C0; C_received; C_internal_in; C_firstopen; C_preopenfailure; C_unused_supplier_out; C_unused_internal_out; C_confirmed_missing; C1; empty_opening_kg; empty_generation_kg; empty_return_kg; independent_state_change_kg; empty_dispatch_kg; sample_exit_kg; confirmed_missing_kg; empty_closing_kg; R_sc; m_return_sci; m_return_scih; d_ci; b_ih; M_TR; M_TR_intact; M_TR_opened; M_case_R_h; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; carrier_ID; consignment_ID; attempt_ID; return_ID; actual_assigned_quantity; attribution_level; event_ID; transfer_ID; recipient_ID; receiver_signature; original_case_vector; original_case_reference; original_case_inbound; original_owner_pool; version; shipment_ID; supplier_ID; original_bag_ID; source_portion_ID; source_mode; net_case_dispatch_kg; original_complete_bag_dispatch_kg; external_pallet_tare_kg; measured_gross_kg; bag_component_vector; case_component_vector; component_provider_unit; component_D_provider; component_measured_quantity; original_source_n_s; actual_bag_assigned_activity; actual_case_assigned_activity; other_assigned_activity; actual_assigned_unit; provider_scope; provider_stage; distance_km_s; reserved_capacity_kg_scih; endpoint_portion_ID; endpoint_open_kg; endpoint_close_kg; endpoint_open_time; endpoint_close_time; event_free_evidence; actual_addition_kg; actual_removal_kg; actual_sample_exit_kg; independent_aggregate_close_kg; scale_ID; scale_calibration; external_container_tare_kg; actual_case_destination; actual_case_receiver_acceptance; source_component_stage_evidence; carton_vs_bag_scope; original_supplier_component_vector; original_supplier_component_reference; raw_dispatch_time; raw_return_time; actual_original_inner_count; case_BOM; configuration_g; | Independently count opening/closing unused cases by unique case_ID and scan each receipt/opening/pre-opening failure/internal/supplier movement. Weigh actual complete EMPTY matched case with own print/adhesive on calibrated scale; independently weigh original complete bags and loaded whole-case gross at the same supplier dispatch gate, recording external pallet/container tare separately. Never use whole loaded gross as empty carton kg. Separately weigh each actual empty-waste dispatch/receiver return and independently inventory held unused/reused/waste stocks, retaining actual destination/acceptance. For state-change kg, identify the SAME retained portions, obtain independent opening/closing wet weights over verified event-free intervals, and independently weigh aggregate close; actual additions/removals/samples are separate events, not closure-derived moisture. Record source modes, native provider assignments, all trip portions, first-open/pre-loss reservations and original receiver ownership. Apply case_quantity/case_balance/shipment_quantity_modes; signed residuals remain investigated. Aggregation method: per reference flow  Count the actual original inner bags per identified case and verify that case complete BOM/model for the same g; retain count and measured empty-case source separately, without default12 or a nominal case-to-bag conversion. | case/bag counts; gross/empty/original-source kg; net kg; actual provider activity units; date/time; ratio | Each physical movement and independent stock endpoints; paired same-portion event-free weights | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | Calibrated actual gate/source records, independent complete all-beneficiary/source/quantity reconciliation, signed scope/stage evidence and uncertainty; missing actual observation remains incomplete. |
| cp_transport | logistics | loaded_freight; empty_freight; idle_freight | actual segment odometer payload reservation and owner records | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record; T_loaded_h; T_empty_h; T_idle_h; payload_gross_kg_scih; payload_external_tare_kg_scih; distance_measurement_mode; odometer_close_km; odometer_open_km; GPS_distance_km; raw_powered_stationary_seconds; shipment_ID; supplier_ID; original_bag_ID; case_ID; source_mode; full_case_dispatch_kg; net_case_dispatch_kg; original_complete_bag_dispatch_kg; external_pallet_tare_kg; measured_gross_kg; bag_component_vector; case_component_vector; component_provider_unit; component_D_provider; component_measured_quantity; original_source_n_s; actual_bag_assigned_activity; actual_case_assigned_activity; other_assigned_activity; provider_scope; provider_stage; version; vehicle_ID; trip_ID; departure_time; arrival_time; GPS_trace_ID; GPS_calibration; scale_ID; scale_calibration; payload_gross_kg; payload_external_tare_kg; ignition_state; powered_idle_start; powered_idle_end; raw_stationary_seconds; original_reservation_manifest; loading_manifest_ID; provider_source_extent; actual_source_native_unit; all_beneficiary_manifest; parent_source_ID; source_stage_key; native_activity_reconciliation; actual_powertrain_class; actual_provider_class | For every real segment record vehicle/route/trip/source and synchronized departure/arrival odometer or calibrated GPS km, actual powertrain/provider class and powered-state and independently timed stationary-idle seconds. Loaded payload tonnes comes from calibrated actual original bag/carton or consignment gross-minus-external-tare scale records at that loading gate, linked to all source portions; empty odometer km remains nonzero with zero payload. Before departure freeze actual binding mass-capacity kg reservations by consignment/physical portion/original event-owner, including failed/unused reservations; retain original receiving owner/pool/version and full all-beneficiary manifest. Provider source n_s retains original tkm/vehiclekm/vehicleh unit, denominator and operating-energy/leg boundary. Record actual assigned quantities separately at source/consignment/portion/final-owner scope and reconcile all native activities and carton/bag portions to the original trip. Failed/reversed/idle segments and calibration/clock uncertainty remain. Aggregation method: per reference flow | kg; t; km; seconds; h; tkm; vehiclekm; vehicleh; reserved kg; kg*km; kg*h; ratio | Every actual loaded/empty/idle segment and frozen reservation; all failed/reverse legs | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | Calibrated actual gate/source records, independent complete all-beneficiary/source/quantity reconciliation, signed scope/stage evidence and uncertainty; missing actual observation remains incomplete. |
| cp_treatment | treatment | treat_intact; treat_opened; treat_case; treat_effluent; partial_treatment; handling_service | receiver gate weighing actual operation and completion records | source_ID; provider_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; U_s; U_sc; U_sci; U_scih; U_sc_actual; U_sci_actual; U_scih_actual; intake_gross_kg; intake_container_tare_kg; intake_net_kg; complete_certificate_ID; intake_event_ID; complete_state; complete_time; H_s; E_sc; E_s; m_scih; m_sci; m_sc; a_sc; d_ci; b_ih; H_sc_actual; H_sci_actual; H_scih_actual; H_scih; source_processing_hours; source_handling_hours; pre_treatment_intake_kg; U_waste_intact_h; U_waste_opened_h; U_case_waste_h; U_effluent_h; H_partial_h; H_handling_h; B_s; D_s; Q; gate_measurement_mode; receiver_volume_m3; receiver_density_kg_m3; treatment_owner_mode; g_owner_ih; all_original_event_owner_driver; cleaned_m2_owner_ih; original_owner_driver_unit; source_portion_origin_pass_ID; measured_gate_net_kg; observed_source_portion_sum_kg; signed_source_partition_residual_kg; receiver_gate_ID; intake_scale_ID; intake_scale_calibration; intake_time; intake_state_photo; source_portion_weighing_ID; original_waste_declaration; original_retail_failure_evidence; actual_plant_ID; plant_counter_open_h; plant_counter_close_h; powered_process_start; powered_process_end; plant_power_state; handling_start; handling_end; handling_clock_calibration; consignment_reservation_seconds; all_consignment_reservation_seconds; mass_capacity_eligibility_evidence; source_stage_key; final_provider_included_stage; actual_processing_resources; actual_contained_residue_fate; actual_rejected_return_event; actual_partial_output_state | At the actual receiver PRE-TREATMENT gate independently weigh incoming whole carrier gross and actual external transport-container tare on calibrated scales; retain measured net kg, source-portion wet kg samples/weighings before mixing, state/photos and unique intake event/consignment/attempt IDs. Link original source portions and immutable original waste-event owners. Receipt/acceptance alone is not completion: verify dated actual completed processing batch/state records/certificate for that same unique intake; track partial outputs, rejections/returns and changed states separately. Read actual named plant-unit operating counter or synchronized powered-start/stop log for incomplete processing hours, and independent handling start/stop/stopwatch or equipment logs for handling hours. Measure/freeze ALL consignment reserved plant/handling seconds first, not target-owner seconds; record actual same-gate portion/owner kg and signed within-consignment mass-capacity eligibility or direct measured subdivision. Keep actual source, consignment, portion and final-owner assigned quantities/units plus original provider stage/denominator/resources/residue fate; check exact final-provider/transport/local overlap without deleting failed work. For the admitted effluent pipe, read its independent receiver-branch volume meter and measured representative receiver density, not a fictitious vehicle gross/tare scale; use the exclusive pipe intake mode. Record original carrier-event owner kg or cleaning-pass cleaned-m2 numerator/full same-unit denominator before any target attribution; retain whether the U/H was already exact-owner assigned. Aggregation method: per reference flow | gross/tare/intake/source-portion kg; plant s and h; handling s and h; reserved seconds; provider native units; ratio; receiver m3; receiver kg/m3; original cleaned-m2 owner driver | Every receiver intake/actual executed process/handling/return attempt and verified complete batch | whole source lifetime and all beneficiary periods, including zero-sale | all necessary direct, shared, landlord, leased and provider scopes | per reference flow | Calibrated actual gate/source records, independent complete all-beneficiary/source/quantity reconciliation, signed scope/stage evidence and uncertainty; missing actual observation remains incomplete. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service | Q=count(distinct original_ID with final_valid=true at cutoff); retail_service=Q/Q=1 Item(s) for Q>0. Never subtract revocations again from this final-state count. Q=0 is unnormalizable. | original_ID; final_valid; cutoff; owner_pool; version; cp_events | Q; retail_service | ghgp-product; jrc-retail |
| goods_balance | receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | Goods-only prediction N_pred=N0+N_R+N_CR+N_TI-N_H-N_P-N_TO-N_C-N_M; signed residual R_N=N1-N_pred (positive excess, negative shortfall). N_C is internal condemnation/sacrificial transfer into held waste, not waste dispatch. Count distinct physical (original_ID,event_ID) by class; no-movement edits do not alter N. N_M is confirmed missing, separate from unresolved signed R_N. Q is independent of physical balances; customer retention alone is not valid service. Each satellite amount is its gross actual class total/Q, with no new background. | N0; N_R; N_CR; N_TI; N_H; N_P; N_TO; N_C; N_M; N1; original_ID; event_ID; event_class; transfer_ID; Q; cp_custody | R_N; normalized custody class counts | ghgp-product; jrc-retail |
| failed_background | failed_original | N_F=count original_ID currently owned F; failed_original=N_F/Q original bag-equivalents. Expand with actual W_F/N_F=sum_F(W_i)/N_F once, not nominal 0.160 kg and not each waste descendant. If N_F=0 is verified, this input is absent and no W_F/N_F division is performed. Independent I_F=sum_F(I_i) uses transport_completion, excludes W_i and is added once. Keep W_i actual lot reference vector/denominator/BOM and source identity, even when eventual waste kg changed. | original_ID; owner; N_F; W_i; D_i; original_count; original_content_kg; primary_bag_BOM; I_i; Q; cp_failed | failed_original; W_F; I_F | ghgp-product; jrc-retail |
| power_quantity | counter_ac | Before attribution, split the raw cumulative register at every reset, replacement, verified rollover and pool boundary, retaining each meter serial and actual before/after readings/times. For each uninterrupted meter segment K_source_s=(register_close_kWh-register_open_kWh+verified_rollover_kWh)*meter_multiplier; rollover term is nonzero only with actual documented register range/event, never an assumed correction. Reset old segment ends at its actual before-reading and new segment begins at actual after-reading; replacement similarly uses independent old close/new open. Missing endpoints/gaps require an independently measured disjoint logger/meter source or remain incomplete, never zero. Logger mode K_source_s=sum(mean_W_s*delta_seconds_s)/3600000 is exclusive for those same physical intervals. No double integration, negative clamp, unknown multiplier or netted import/export; unresolved negative readings need investigation. First reconcile measured K_source_s=K_retail_s+K_asset_tagged_s+K_other_s under asset_stage_partition. Subdivide K_retail_s into direct_source_kWh and shared_source_kWh before power_allocation; q_direct_h is the actual direct quantity, q_shared_s the actual remainder. K_h=sum_s(q_direct_h+q_shared_s*driver_h/sum_all_driver_s), only evaluating a shared ratio for a nonzero remainder; counter_ac=3.6*K_h/Q MJ. All disjoint source segments and beneficiaries reconcile to the raw parent extent. | meter_ID; meter_serial; source_ID; interval_ID; register_open_kWh; register_close_kWh; register_open_time; register_close_time; meter_multiplier; reset_ID; reset_before_kWh; reset_after_kWh; replacement_ID; old_meter_close_kWh; new_meter_open_kWh; rollover_ID; verified_rollover_kWh; meter_mode; mean_W_s; delta_seconds_s; circuit_map; parent_ID; direct_source_kWh; shared_source_kWh; driver_h; sum_all_driver_s; q_direct_h; q_shared_s; K_source_s; K_h; Q; cp_power; K_retail_s; K_asset_tagged_s; K_other_s; asset_ID; local_source_stage_key | counter_ac in MJ | ghgp-product; jrc-retail |
| held_waste | returned_opened; waste_intact; waste_opened | For each same-state carrier, H_pred=H0+M_C+M_RW+M_TR+M_state_in-M_state_out+Delta_state-M_D-M_sample-M_missing; R_H=H1-H_pred (positive excess, negative shortfall). M_C is measured condemned whole-carrier kg, linked to N_C but never inferred from count*nominal net mass. M_RW is actual opened customer waste-return kg; M_TR is actual waste physically returned after failed treatment; no-movement status changes add none. M_D is gross actual dispatch kg, not receiver intake. Delta_state is independently measured event-free same-retained-portion wet mass change, not reverse-calculated closure or inferred emission; retain actual additions/removals separately. M_sample is actual destructive sample exit from held waste, never a second goods condemnation. Confirmed M_missing remains separate from unresolved R_H. waste_intact=M_D_intact/Q; waste_opened=M_D_opened/Q; returned_opened=M_RW/Q. Full treatment uses separately measured unique same-state completely-treated receiver net U, not repeated dispatch attempts or intake-only records; rejects/partial states need actual atomic extensions and resources. M_state_in and M_state_out are actual measured internal carrier-state transfers linked by one transition_ID; they cancel in union, and opening a condemned intact bag never condemns the original again. | H0; M_C; M_RW; M_TR; Delta_state; M_D; M_sample; M_missing; H1; M_D_intact; M_D_opened; U; carrier_ID; consignment_ID; attempt_ID; return_ID; sample_ID; state; source_ID; Q; cp_waste; M_state_in; M_state_out; transition_ID | R_H; normalized carrier kg; U | ghgp-product; jrc-retail |
| assemble_retail | all inventory rows | For each compatible exchange k (identical identity/direction/type/state/property/unit), retain actual raw retail-process numerator X_direct_k and each disjoint included other-process source B_sk with original denominator D_s. If supplied normalized z_sk, restore B_sk=z_sk*D_s first. Actual assigned source activity n_sh uses support_attribution/transport_completion or asset_lifetime, not a whole source with share omitted. X_linked_k=sum_s(n_sh*B_sk/D_s); RETAIL_k=(X_direct_k+X_linked_k)/Q once. Asset V already includes n before f; do not apply manufacture fraction twice to terminal carriers. Retain unique source/event/stage/owner/pool/version keys and replace corrections, never sum versions. No custody satellite is characterized. Do not add different units or already normalized core to raw external totals. GOODS_k=RETAIL_k+sum_S(W_ik+I_ik)/Q only under separate GOODS identity; successful S is never a condition of completing RETAIL. | X_direct_k; B_sk; D_s; z_sk; n_sh; source_ID; event_ID; stage; owner; owner_pool; version; Q; W_i; I_i; cp_completion | RETAIL_k; separately named GOODS_k | ghgp-product; jrc-retail |
| asset_lifetime_quantity | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | Apply asset_lifetime to actual collected fields and original source numerators, preserving the stated source units and every allocation layer; retain raw numerator until assemble_retail performs one final /Q. | asset_ID; model; BOM; stage; V_j; e_recorded_jh; L_j; e_actual_jh; E_j; f_old_jh; f_new_jh; V_old_j; V_new_j; actual_reserved_area_m2; actual_duration_h; actual_reserved_device_h; original_owner_pool; version; terminal_net_kg; removed_parts_kg; measurement_mode; cp_assets | actual assigned raw numerator; source-unit ledger | ghgp-product; jrc-retail |
| support_attribution_quantity | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | Apply support_attribution to actual collected fields and original source numerators, preserving the stated source units and every allocation layer; retain raw numerator until assemble_retail performs one final /Q. | source_ID; provider_ID; original_interval_ID; n_s; D_s; B_s; n_direct_sh; n_shared_s; a_sh; n_sh; actual_line_seconds_h; all_line_seconds; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; served_area_time_h; all_served_area_time; capture_n_s; capture_D_s; FOV_zone_ID; FOV_area_m2; FOV_duration_h; frozen_capture_owner; storage_bytes; storage_duration_h; storage_D_s; storage_stage; GB_or_GiB; original_owner_pool; version; cp_support | actual assigned raw numerator; source-unit ledger | ghgp-product; jrc-retail |
| transport_completion_quantity | loaded_freight; empty_freight; idle_freight; building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | Apply the mass-based transport_mode_shares and exact actual-assigned-scope transport_card_quantity. Keep the provider B_s/D_s in the same measured loaded tkm, empty vehiclekm or idle vehicleh unit; no loaded m3 driver and no generic carrier-mass share after empty/idle reservation allocation. Restore source numerator and preserve all source/consignment/portion/event-owner quantities before the one final Q division. | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; cp_transport; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record | actual assigned raw numerator; source-unit ledger | ghgp-product; jrc-retail |
| asset_instance_quantity | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | One j is one identified actual complete physical instance/model/BOM, D_j is its counted reference in Item(s), and V_j its full same-instance lifecycle numerator. For each disjoint supplier/stage l, retain original D_provider and provider_unit. If supplied z_provider normalized, restore B_provider=z_provider*D_provider; otherwise keep raw B_provider. V_j=sum_l(q_jl*B_provider/D_provider), with actual q_jl measured in that EXACT provider unit and exact complete-object/stage scope. Count mode q_jl=measured_instance_count; Complete-object MANUFACTURE kg mode q_jl=M_j only for a provider explicitly describing the same COMPLETE object/BOM per kg, never pure wood/metal/plastic or unrelated repair-material kg. Weigh that same actual object on calibrated appropriate-capacity scale: M_j=gross_object_kg-excluded_transport_pack_kg with independently weighed actual transport packaging; direct already-net weighing never deducts it again. Building kg sources require actual supported complete-structure mass evidence, not geometry*density guesses. Unknown complete-object source alignment/mass is incomplete. Other lifecycle stage quantities retain their actual native units and asset_ID before lifetime allocation. A_jh=D_j*f_jh/Q; expanding A_jh*(V_j/D_j)=f_jh*V_j/Q once. Preserve and replace all old historical asset numerators under asset_lifetime. Exact same-geometry area-provider mode uses q_jl=A_j only when the provider unit/area definition matches asset_lifetime survey geometry; no count/kg/m2 conversion is inferred. Structural-shell/fitout kg mode is unavailable without actual same-complete-object traceable net-mass measurement; a material-density estimate or sum of unrelated material masses is not that measurement. Actual event-maintenance/replacement stages instead use their own evidenced complete replacement part/material/service identity, measured q_jl and provider native unit/BOM/stage, not M_j of the full asset or a sum of unrelated repair masses. These stage vectors join V_j once under asset_ID; the counted asset instance and its manufacturing reference are unchanged. For asset freight/repair/terminal logistics the transport event owner h is the actual asset_ID, not the retirement/current retail pool: restore its actual already asset-assigned native q_jl using transport_mode_shares/transport_card_quantity before V_j, then apply lifetime f only once. cp_assets is the same original source/segment ledger asset-process view, not a new measurement or current logistics normalization. | asset_ID; model; BOM; D_j; V_j; f_jh; D_provider; provider_unit; B_provider; z_provider; provider_raw_or_normalized; q_jl; stage_ID; exact_complete_object_scope; measured_instance_count; M_j; gross_object_kg; excluded_transport_pack_kg; scale_ID; scale_calibration; geometry_ID; measured_length_m; measured_width_m; polygon_coordinates_m; void_polygon_m2; shell_floor_area_m2; fitout_floor_area_m2; rack_deck_area_m2; counter_top_area_m2; reserved_area_m2_jh; interval_hours; expected_lifetime_hours; L_j; e_recorded_jh; e_actual_jh; E_j; source_event_ID; local_source_stage_key; remote_provider_scope; Q; cp_assets; A_j; provider_area_definition; actual_complete_object_net_mass_evidence; maintenance_event_ID; replacement_part_ID; replacement_complete_BOM; actual_replacement_quantity; replacement_provider_unit; replacement_stage_source | asset instance-equivalent quantity | ghgp-product; jrc-retail |
| support_card_quantity | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | For network/payment/admin preserve actual direct n_direct_sh plus actual shared n_shared_s*a_sh once, with same-unit original B_s/D_s. For video_processing one Item(s) means exactly one actual processed source frame; capture_n_s and capture_D_s must BOTH be frame counts for the same source/time/stage, not seconds, clips, successful detections or storage bytes. Actual direct_frame_ID_set and shared_frame_ID_set are disjoint and exhaust the source frame IDs; direct frame activity remains assigned once, shared frame count uses the frozen disjoint FOV map once. n_video_frames_h=direct_frame_count_h+sum(shared_frame_count_s*frozen_capture_share_h), with exact frame IDs/time/camera/source and provider frame denominator retained. video_storage remains its separate bytes*time source and never reallocates original frame production. routine_qa counts distinct actual QA_attempt_ID for one submitted original-bag QA_job_ID, with at least one actually executed intake/administrative/analytical stage. One attempt is counted once regardless of stage count or result. n_qa_attempts_h=count distinct actual executed attempts assigned to the original QA event owner; failed/aborted/no-result/repeated real attempts remain, status edits create none. For each attempt keep the exact executed-stage list, quantities q_QA_stage in each original provider unit and actual stage B_QA_stage/D_QA_stage; V_QA_attempt=sum_stage(q_QA_stage*B_QA_stage/D_QA_stage), restoring B_QA_stage=z_QA_stage*D_QA_stage when a normalized stage vector is supplied. The actual attempt numerator uses this executed-stage vector, not a complete-success test factor; for a pool n_qa_attempts_h/Q expands sum_actual_attempts(V_QA_attempt)/n_qa_attempts_h once when positive. A zero-attempt/zero-success pool retains all actual intake/queue/admin source resources under their real original event/stage; if such a stage occurred it is an executed attempt or its separate admin_processing source, never erased or counted twice. An unverified stage source remains incomplete, not zero. Original sacrificed bag manufacture/inbound is independently evidenced F once per original bag, never per attempt/stage; provider sample handling/fates exclude that original background but retain own actual resources. | n_direct_sh; n_shared_s; a_sh; n_network_h; n_payment_h; n_admin_h; n_video_frames_h; n_qa_attempts_h; n_storage_GBh_h; storage_bytes; storage_duration_h; original_capture_share; B_s; D_s; direct_frame_count_h; shared_frame_count_s; frozen_capture_share_h; capture_n_s; capture_D_s; frame_ID; frame_timestamp; camera_ID; capture_source_ID; direct_frame_ID_set; shared_frame_ID_set; direct_frame_count; shared_frame_count; frame_provider_unit; frozen_capture_share; QA_job_ID; QA_attempt_ID; QA_stage_ID; QA_stage_status; submitted_original_ID; actual_stage_attempt_count; executed_stage_source_quantity; executed_stage_provider_unit; executed_stage_B; executed_stage_D; original_QA_owner; QA_abort_time; QA_result_state; Q; cp_support; q_QA_stage; B_QA_stage; D_QA_stage; z_QA_stage; V_QA_attempt; actual_QA_stage_unit; actual_QA_attempt_source | typed support quantities | ghgp-product; jrc-retail |
| water_only_quantity | fresh_water; effluent | For each cleaning pass c, raw input W_c=fresh_water_m3_c*fresh_water_density_c, whole actual effluent E_c=V_out_c*rho_out_c. Direct target meters W_direct_h and E_direct_h have priority. Shared remainder uses actual cleaned_m2_ch/all_cleaned_m2_c independently for supply and carrier; W_clean_h=sum(W_direct_h+W_shared_c*a_ch); E_clean_h=sum(E_direct_h+E_shared_c*a_ch). All beneficiary shares reconcile whole measured source/pass totals. Keep actual gross physical discharge/return stock QA distinct from attributed target treatment U. No reuse/evaporation/stock deduction from actual import or discharge. Fixed unheated water-only route excludes formulations/chemicals/disposable wipes; verify all-period absence in direct/shared/landlord work or fail applicability, never infer zero. | pass_ID; fresh_water_m3_c; fresh_water_density_c; V_out_c; rho_out_c; W_direct_h; E_direct_h; W_shared_c; E_shared_c; cleaned_m2_ch; all_cleaned_m2_c; a_ch; W_clean_h; E_clean_h; Q; cp_cleaning | attributed water and full effluent kg | ghgp-product; jrc-retail |
| case_quantity | outer_case; case_waste | For each actual complete original case_ID, first opening OR pre-first-opening complete-case failure is one mutually exclusive source-owner event. Actual reserved original-bag-count_h/all_reserved_original_bag_count across all recipients, including failed/unused reservations, fixes target share c_h. C_case_h=sum(first_event_count*c_h), and complete case manufacturing plus independently measured inbound follows c_h once. After first opening all reuse/state changes add no second manufacture/inbound. Track each original full-case source vector/reference count and original full-case dispatchkg, current empty/current wet cartonkg, gross exports/returns, current unused/reused/held stock and confirmed missing separately. case_waste uses actual M_case_D_h/Q with direct actual dispatch priority, not opening+generation minus closing correction. full_case_vector means the complete EMPTY carton component numerator only, under shipment_source_conservation; loaded full_case_dispatch_kg is independent gross QA and never scales this numerator or duplicates bag I_i. | case_ID; first_open_ID; prefirst_failure_ID; first_event_count; reserved_original_bag_count_h; all_reserved_original_bag_count; c_h; C_case_h; full_case_vector; full_case_reference_count; full_case_dispatch_kg; current_empty_kg; current_wet_kg; gross_case_exports_kg; actual_case_returns_kg; unused_case_stock; reused_case_stock; held_case_stock; confirmed_case_missing; M_case_D_h; Q; cp_packaging | complete case count and actual dispatched carrier kg | ghgp-product; jrc-retail |
| transport_card_quantity | loaded_freight; empty_freight; idle_freight | Starting scope is proved by actual_assigned_quantity/unit and original event/source extent. Source scope starts n_s and applies a_sc*d_ci*b_ih; consignment scope starts the actual N_sc_actual and applies d_ci*b_ih; original-portion scope starts actual N_sci_actual and applies b_ih; exact final-event-owner scope retains actual N_scih_actual with no ratio. Never replace any assigned quantity by whole n_s while merely deleting a factor. Same actual source is represented in one mode/scope only. Sum final-owner n_scih separately into T_loaded_h (tkm), T_empty_h (vehiclekm), T_idle_h (vehicleh), retaining failed/return/idle activity, then divide each by Q once. Ownership evidence includes actual g_scih numerator, full g_sci denominator, loading/reservation timestamp, immutable event-owner/pool/version and all beneficiaries. Manufacture ownership changes only select original I_F, not these operating-event owners. | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; cp_transport; T_loaded_h; T_empty_h; T_idle_h; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record | typed assigned transport activities | ghgp-product; jrc-retail |
| treatment_quantity | treat_intact; treat_opened; treat_case; treat_effluent; partial_treatment; handling_service | Complete-treatment kg and incomplete/handling h are separate modes. For complete kg, independently measure original receiver pre-treatment intake: weighed-carrier mode U_sc=intake_gross_kg-intake_container_tare_kg, or the admitted dedicated-pipe mode U_sc=receiver_volume_m3*receiver_density_kg_m3 from its independent receiver meter and representative same-gate density. Modes are exclusive for each intake event. Independently measure same-gate source portions U_sci before unrelated mixing; assign original-event-owner U_scih=U_sci*b_ih under the fixed treatment_owner_mode, without pretending an attributed target portion is another directly weighed intake, and retain original intake_event_ID plus unique proof that this matching same-state intake was actually completely treated. Define U_sci=sum_h(U_scih), U_sc=sum_i(U_sci), U_s=sum_c(U_sc). Only completed matching intake IDs enter U; neither gross dispatch D nor receipt-only/repeated arrivals do. Whole-source kg→consignment uses U_sc/U_s; consignment→portion uses U_sci/U_sc; portion→original event owner uses measured original event driver b_ih=g_owner_ih/sum_h(g_owner_ih), equivalent to the resulting assigned U_scih/U_sci but never applied twice. Thus source U_s times these fractions equals actual U_scih, not target kg allocated twice. Direct final-owner intake kg skips all proved layers. For incomplete-processing and handling separately, H_s is actual source plant-operation or handling hours; E_sc is measured reserved plant/handling seconds for consignment c across ALL beneficiaries (no target h yet), E_s=sum_c(E_sc). First a_sc=E_sc/E_s; within that consignment d_ci=m_sci/m_sc uses independently weighed same-gate source-portion kg; then b_ih uses the same measured original-event-owner driver below, with signed evidence that mass is the causal within-consignment capacity basis; otherwise direct measured subdivision is required. H_scih=H_s*a_sc*d_ci*b_ih. Starting at actual H_sc_actual skips a_sc, actual H_sci_actual skips a_sc*d_ci, actual H_scih_actual retains actual assigned hours; complete kg analogously starts actual U_sc_actual/U_sci_actual/U_scih_actual. Ratios are not evaluated in direct-only mode; shared denominators must be complete finite positive. Fixed treatment_owner_mode: gummy/carton carriers use actual recorded source-portion kg by original waste event/owner as g_owner_ih (kg); shared cleaning-effluent source pass uses actual independently surveyed cleaned_m2_owner_ih for that original pass as g_owner_ih (m2), not fictitious separated owner kg. Denominator is the complete SAME event driver/unit across all beneficiaries, frozen at actual generation/dispatch and carried through receiver events. A previously exact owner-assigned U or H skips only that owner layer and retains its actual assigned amount. Freeze original waste-generation/dispatch event owner with this driver numerator/denominator and pool/version; later S/F/T/O or treatment outcome never reallocates already-used resources. Sum completed matching U by state into U_waste_intact_h/U_waste_opened_h/U_case_waste_h/U_effluent_h; sum disjoint incomplete and handling hours separately. Provider B_s/D_s must match kg versus plant-h/handling-h and actual executed stage/resource/contained-residue scope; exclude exactly measured overlap with the final full provider, never failed resources. All final quantities /Q once. Keep independently measured U_sc/m_sc and separately observed source-portion sums as two QA records; positive residual means portion-sum excess over measured gate mass, negative means shortfall. Unknown portions are incomplete and known shares are never renormalized to hide them; do not force the independent gate measurement to equal its reconstruction. | source_ID; provider_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; U_s; U_sc; U_sci; U_scih; U_sc_actual; U_sci_actual; U_scih_actual; intake_gross_kg; intake_container_tare_kg; intake_net_kg; complete_certificate_ID; intake_event_ID; complete_state; complete_time; H_s; E_sc; E_s; m_scih; m_sci; m_sc; a_sc; d_ci; b_ih; H_sc_actual; H_sci_actual; H_scih_actual; H_scih; source_processing_hours; source_handling_hours; pre_treatment_intake_kg; U_waste_intact_h; U_waste_opened_h; U_case_waste_h; U_effluent_h; H_partial_h; H_handling_h; B_s; D_s; Q; cp_treatment; gate_measurement_mode; receiver_volume_m3; receiver_density_kg_m3; treatment_owner_mode; g_owner_ih; all_original_event_owner_driver; cleaned_m2_owner_ih; original_owner_driver_unit; source_portion_origin_pass_ID; measured_gate_net_kg; observed_source_portion_sum_kg; signed_source_partition_residual_kg | unique full-treatment kg and disjoint actual incomplete/handling hours | ghgp-product; jrc-retail |
| case_balance | outer_case; case_waste; case_return | Unused complete-case predicted count C_pred=C0+C_received+C_internal_in-C_firstopen-C_preopenfailure-C_unused_supplier_out-C_unused_internal_out-C_confirmed_missing; R_C=C1-C_pred (positive excess, negative shortfall). Unused supplier/internal outgoing retains original unassigned source vector and named receiver, never manufacturing at this pool; record real event/count/state. For empty held case waste H_case_pred=empty_opening_kg+empty_generation_kg+empty_return_kg+independent_state_change_kg-empty_dispatch_kg-sample_exit_kg-confirmed_missing_kg; R_case=empty_closing_kg-H_case_pred with same sign. Opening a case is not waste export. Actual supplier/internal unused transfers are allowed only as intact original whole case with verified source history; no status-only movement or stock-correction fictional export. | C0; C_received; C_internal_in; C_firstopen; C_preopenfailure; C_unused_supplier_out; C_unused_internal_out; C_confirmed_missing; C1; empty_opening_kg; empty_generation_kg; empty_return_kg; independent_state_change_kg; empty_dispatch_kg; sample_exit_kg; confirmed_missing_kg; empty_closing_kg; cp_packaging | independent count and held-carrier residuals | ghgp-product; jrc-retail |
| receiver_return_quantity | receiver_return_intact; receiver_return_opened; case_return | For actual same-state receiver waste returns measure R_sc as the whole actual returned carrier net kg; independently weigh each returned original source portion m_return_sci and its original-event-owner portion m_return_scih. Direct exact target returns retain actual assigned kg. Otherwise d_ci=m_return_sci/R_sc and b_ih=m_return_scih/m_return_sci, giving target actual return kg R_sc*d_ci*b_ih once. Freeze original event owner/pool/version from the admitted original waste event, not current S/F/T/O; retain actual changed-state evidence instead of assuming original ratios survive. M_TR=M_TR_intact+M_TR_opened; normalize these and M_case_R_h by Q once. No physical movement on status edits; no new condemnation/manufacture, no automatic F. Customer returned_opened separately requires return_waste_gate. | R_sc; m_return_sci; m_return_scih; d_ci; b_ih; M_TR; M_TR_intact; M_TR_opened; M_case_R_h; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; carrier_ID; consignment_ID; attempt_ID; return_ID; actual_assigned_quantity; attribution_level; Q; cp_waste; cp_packaging | actual same-state physical return kg | ghgp-product; jrc-retail |
| transport_mode_shares | loaded_freight; empty_freight; idle_freight | For each source segment s and each consignment c, original physical portion i and original event owner h, freeze measured g_scih: loaded=payload_tonnes_scih*distance_km_s (tkm); empty=reserved_capacity_kg_scih*empty_distance_km_s (kg*km); idle=reserved_capacity_kg_scih*idle_duration_h_s (kg*h). Reservations include failed/unused slots and every real beneficiary. g_sci=sum_h(g_scih), g_sc=sum_i(g_sci), g_s=sum_c(g_sc); a_sc=g_sc/g_s, d_ci=g_sci/g_sc, b_ih=g_scih/g_sci. For a truly shared source n_scih=n_s*a_sc*d_ci*b_ih. Each ratio uses the same mode and same original event; do not use current carrier kg for empty/idle or recompute owner shares after returns/S/F/T/O. All nonzero-shared denominators and complete members must be finite known positive; direct-only does not evaluate ratios. Loaded direct-owner activity may instead be directly measured payload_tonnes_scih*distance_km_s, exclusive with shared-source mode. Raw conversion: payload_tonnes_scih=(payload_gross_kg_scih-payload_external_tare_kg_scih)/1000 for the actual same-gate complete object; actual original bag plus carton portions exclude each other. Odometer mode distance_km_s=odometer_close_km-odometer_open_km; independently calibrated GPS-distance mode uses actual GPS_distance_km exclusively for that segment. idle_duration_h_s=raw_powered_stationary_seconds/3600 from synchronized actual powered stationary start/stop observations, not distance0 or total stopped time. Empty n_s uses observed empty km, idle n_s uses observed powered idle h; loaded n_s uses actual source cargo tkm. | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; cp_transport; payload_gross_kg_scih; payload_external_tare_kg_scih; distance_measurement_mode; odometer_close_km; odometer_open_km; GPS_distance_km; raw_powered_stationary_seconds; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record | separate loaded empty and idle source shares | ghgp-product; jrc-retail |
| support_mode_shares | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | For shared network intervals a_sh=reserved_endpoint_seconds_h/all_reserved_endpoint_seconds. For shared payment/admin event sources a_sh=actual_line_seconds_h/all_line_seconds. Original remote video processing a_sh=(FOV_area_m2_h*FOV_duration_h)/all_FOV_area_duration with disjoint source/time footprints; freeze source→original owner map at capture. Routine QA uses actual executed attempts with actual stage resources reconstructed under support_card_quantity, with direct original job/event ownership first; genuinely shared stage resources use actual measured executed test-processing seconds_h/all_test_processing_seconds, including failed/aborted/no-result stages, never successful test or sale count. Storage modes are exclusive: direct_final_owner uses actual assigned target bytes_h*duration_h/10^9; shared_original_capture uses actual source bytes_s*duration_h*frozen_capture_share/10^9. Both retain original capture owner/pool/version; apply a frozen capture share once only in shared mode. Actual already-final-owner source activity keeps its assigned amount without another share. Evaluate ratios only for actual shared remainders with complete positive finite denominators. | reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; actual_line_seconds_h; all_line_seconds; FOV_area_m2_h; FOV_duration_h; all_FOV_area_duration; test_processing_seconds_h; all_test_processing_seconds; storage_attribution_mode; bytes_h; bytes_s; duration_h; frozen_capture_share; original_capture_source_ID; original_capture_owner; original_owner_pool; version; a_sh; cp_support | mode-specific actual source shares | ghgp-product; jrc-retail |
| case_transfer_quantity | case_supplier_out; case_internal_out | case_supplier_out=C_unused_supplier_out/Q and case_internal_out=C_unused_internal_out/Q for unique actual(case_ID,event_ID) movements; pair transfer_ID in rollup. Original unassigned case manufacture/inbound follows named receiver with exact original vector/reference/state and version. Never add it to C_case_h until the exclusive first-open/pre-open-failure event actually belongs to target; no fictitious movement from source ownership edits. | C_unused_supplier_out; C_unused_internal_out; case_ID; event_ID; transfer_ID; recipient_ID; receiver_signature; original_case_vector; original_case_reference; original_case_inbound; original_owner_pool; version; Q; cp_packaging | actual unused-case custody counts | ghgp-product; jrc-retail |
| water_measurement | fresh_water; effluent | In each uninterrupted known-factor register segment fresh_water_m3_c=(supply_close_m3-supply_open_m3)*supply_meter_factor and V_out_c=(outlet_close_m3-outlet_open_m3)*outlet_meter_factor; split each reset/replacement using independently observed before/after reads, never infer missing volume. Supply and discharge meters are independent. At actual pass temperatures, known-volume sealed representative aliquots give fresh_water_density_c=(sample_supply_gross_kg-sample_supply_tare_kg)/sample_supply_volume_m3 and rho_out_c=(sample_effluent_gross_kg-sample_effluent_tare_kg)/sample_effluent_volume_m3. Use flow-proportional outlet increments spanning the whole pass, a mixed full-carrier composite retaining actual suspended dust, calibrated volumetric vessel/thermometer and balance, actual sample tare, documented settling/solid-recovery representativeness and replicates; no water-only density for whole effluent. Then W_c=fresh_water_m3_c*fresh_water_density_c; E_c=V_out_c*rho_out_c before water_only_quantity attribution. Require a dedicated identifiable metered pipe/branch up to the named receiver gate BEFORE any unrelated mixing, independently metered receiver intake and its own representative density, source residence/event linkage and measured opening/closing pipe stock. Store outlet E_c is not receiver U; any unknown delivery/stock/mixing remains incomplete. The dedicated-route gate does not assume universal municipal sewer equivalence. Receiver register mode independently gives receiver_volume_m3=(receiver_close_m3-receiver_open_m3)*receiver_meter_factor with actual receiver reset/replacement segments; each inlet/outlet/receiver factor belongs to its own meter_ID, never copied between meters. | pass_ID; supply_meter_ID; outlet_meter_ID; supply_open_m3; supply_close_m3; outlet_open_m3; outlet_close_m3; water_reset_ID; water_before_reset_m3; water_after_reset_m3; meter_factor; sample_supply_gross_kg; sample_supply_tare_kg; sample_supply_volume_m3; sample_effluent_gross_kg; sample_effluent_tare_kg; sample_effluent_volume_m3; sample_supply_temperature_C; sample_effluent_temperature_C; composite_increment_time; composite_increment_volume_m3; composite_source_ID; mixing_method; suspended_solids_representativeness; fresh_water_m3_c; fresh_water_density_c; V_out_c; rho_out_c; W_c; E_c; actual_receiver_pipe_ID; receiver_branch_meter_ID; receiver_intake_event_ID; receiver_volume_m3; receiver_density_kg_m3; pipe_opening_stock_kg; pipe_closing_stock_kg; source_portion_ID; original_event_ID; Q; cp_cleaning; supply_meter_factor; outlet_meter_factor; receiver_open_m3; receiver_close_m3; receiver_meter_factor; receiver_reset_ID; receiver_replacement_ID | independent supply discharge density and receiver-gate quantities | ghgp-product; jrc-retail |
| shipment_quantity_modes | failed_original; outer_case; loaded_freight; empty_freight; idle_freight | Mode packaging_direct uses actual independently assigned carton-object source activity or net_case_dispatch_kg*distance_km_s/1000 loaded tkm from an independently bounded carton-only transport source; no bag share is present in that source extent. Mode shared_physical_trip starts ONE actual whole-trip original_source_n_s; use transport_mode_shares with each original bag and carton as disjoint physical portions: loaded actual gross-object tonnes, empty/idle their predeparture reserved capacity kg, including every beneficiary. full_case_dispatch_kg=net_case_dispatch_kg+sum(original_complete_bag_dispatch_kg) is an independent signed QA comparison, not a manufactured mass closure; investigate observed residual, never use whole gross for carton too. Mode provider_assigned starts the supplier actually assigned native quantity for the exact bag-object/carton-object/whole-shipment scope, with original raw denominator/unit/stages and owner extent; skip only proven allocation layers under transport_card_quantity. In every mode sum(actual_bag_assigned_activity)+actual_case_assigned_activity+other_assigned_activity=original_source_n_s within the SAME source/native unit and observed extent. Whole-shipment already assigned remains one source extent, not a second carton charge; provider-authorized object decomposition is required if further splitting is needed. Do not mass-split an environmental vector whose physical component/stage identity is unverified. | shipment_ID; supplier_ID; original_bag_ID; case_ID; source_portion_ID; source_mode; full_case_dispatch_kg; net_case_dispatch_kg; original_complete_bag_dispatch_kg; external_pallet_tare_kg; measured_gross_kg; bag_component_vector; case_component_vector; component_provider_unit; component_D_provider; component_measured_quantity; original_source_n_s; actual_bag_assigned_activity; actual_case_assigned_activity; other_assigned_activity; actual_assigned_quantity; actual_assigned_unit; provider_scope; provider_stage; distance_km_s; reserved_capacity_kg_scih; original_event_ID; event_owner_pool; version; Q; cp_packaging; cp_transport | conserved original shipment activity and separate bag carton sources | ghgp-product; jrc-retail |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_quality | retail; custody; residual | All unbound flows require direct official product/waste identity/type/property/unit/state verification; the reference service is not the merchandise flow. AC identity confirms no provider, voltage, geography or upstream LCI. Actual supplier vectors, lot/BOM, site route and every original condition remain independently required. | Official direct reads with integrity originals; actual supplier/site records |
| closure_quality | custody; residual | Keep count and wet-carrier kg ledgers separate; no nominal net-to-gross, dry-matter or moisture/emission default. Every signed residual, confirmed missing and known held stock remains explicit; investigate against uncertainty and original evidence without forcing zero or automatic credits. Source baseline corrections replace all original quantities/vectors/denominators and historical owners together. | Independent original counts and weights, transitions, uncertainty and signed investigation |
| completion_quality | retail; residual | Verify every named process card before a complete RETAIL dataset claim. Missing provider identity, quantity, original denominator, stage separation, full beneficiary driver, original ownership, required atomized cards or no-plant evidence blocks complete use. Routine retail QA resources/transport/sacrificial failures are included; separately disclosed method research needs preplanned purpose and actual source allocation, never burden-driven relabelling. | Signed completion register and every raw source/driver/owner/version ledger |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | retail; custody; residual | Pass only the actual lot-verified original sealed gelatin-set fruit-flavour gummy bag configuration under scope_gate/class_scope and the physical specialized-counter route with plant_gate evidence; brand, country, nominal fill and case inner count are actual parameters, never fixed eligibility values; do not infer branch stock, safe-use approval, full-standard conformity or packaging LCI from public catalogue pages. | un-cpc-62225; haribo-goldbears; haribo-stores; forrest-goldbears |
| validate_ledgers | retail; custody; residual | Check goods_history, original_responsibility, goods_balance and held_waste jointly. Distinct final-valid Q, gross physical events, state changes, source ownership and current waste kg must reconcile independently; no denominator double subtraction, assumed fate, automatic credit or unknown zero. Reopening replaces original numerators/Q/versions and all source ownership. | ghgp-product |
| validate_completion | retail; residual | Report every included source class and every remaining identity/quantity uncertainty explicitly. Complete RETAIL requires completion_map, fixed class methods, exact provider/source-stage deduplication, actual waste processing, all-history asset revisions, atomic bilingual extensions and assemble_retail; exclude six custody satellites from characterization. Report checks performed/skipped, unresolved identities and scientific review separately. No numerical default or candidate status establishes methodological approval. | jrc-retail; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Complete incremental retail-service method; dataset completeness requires all included cards and qualified source assembly |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Actual homogeneous gelatin-set fruit-flavour gummy bag configuration and admitted route with verified scope; brand/country/fill are parameters; retain RETAIL/GOODS identities separately |
| excluded_use | Whole-leaf claim or an incomplete dataset represented as complete; commodity manufacture identity, wholesale, serving, incompatible gelling/coating routes or unverified local availability |
| required_metadata | All reference qualifiers, site/route/pool/cutoff/version, provider original sources and denominators, actual source uncertainties and owner/state ledger |
| required_quality_disclosure | Identity and scientific review pending, actual checks/skips, measurement uncertainty/residuals, late corrections and incomplete modules |
| update_trigger | Label/recipe/BOM/route change, plant presence, new actual exchange, provider/vector/lifetime revision, late acceptance or fate correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62225 | official_guidance | UNSD CPC Version 3.0, subclass 62225, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62225 | Classification includes groups234/235/236; this original sealed confectionery service is a narrower subset, not whole leaf coverage. |
| haribo-goldbears | literature | HARIBO UK, Goldbears, https://www.haribo.com/en-gb/products/haribo/goldbears | First-party fruit-flavour-gum recipe identity observation; no quantified LCI, actual local lot or bag BOM. |
| haribo-stores | web_evidence | HARIBO UK, Our UK Stores, https://www.haribo.com/en-gb/stores | Physical specialized HARIBO confectionery shops exist; not evidence this SKU is stocked at a branch or of actual plant absence. |
| forrest-goldbears | literature | Forrest Foods, Haribo Gold Bears160g, SKU2HAR160B, inner EAN5012035962142, https://forrestfoods.com/products/haribo-gold-bears-160g | First-party supplier listing of160g inner unit and case12; observed longer-lead-time notice, not proof of available stock/current label or complete formulation equivalence. |
| jrc-retail | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector, EUR25998EN (2013), PDF pp18–19,149–150,351,361–362, https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Retail source coverage: lighting, logistics, water/chemicals, waste; no benchmark quantity/factor adopted. The fixed equations are declared foreground design, not a quotation or standard mandate. |
| ghgp-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp29–34,64–66, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service unit and subdivision/physical-allocation principles; PCR-specific attribution/ownership equations are declared methods, without full-conformity claim. |
