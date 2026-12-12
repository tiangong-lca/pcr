---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-cloth-039bb51b
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Market-stall retail service for new finished knitted T-shirts

## 1. Scope and Applicability

This reusable class covers face-to-face supply of new finished knitted T-shirts to final users at staffed market stalls. Plain and printed garments, different fibres, blends, sizes and designs qualify when their actual configuration is recorded; there is no brand, fibre percentage, colour or size threshold. A T-shirt is a complete ready-to-wear upper-body garment, not fabric, yarn, a shirt-making service or a bundle of accessories. Finished state separates retail from knitting, cutting, sewing and printing; stall route separates this service from store and Internet retail. The Greenwich Market originals establish a real stall selling printed cotton T-shirts, not a universal specification or measured inventory. All formulas below are prospective foreground collection requirements.

Used/refurbished garments, fur, singlets, other apparel and accessories; wholesale, fixed shops, Internet/mail order, vending and doorstep sales; retailer laundering, printing, repair or alteration. Actual excluded interventions require an extended reviewed methodology before use, not omission of their burdens. Consumer travel, wearing, washing and final household disposal after retained handover are outside this service boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-cloth-039bb51b |
| classification_refs | CPC 3.0 62433; narrower |
| covered_products | Market-stall retail service for new finished knitted T-shirts |
| excluded_products | Used/refurbished garments, fur, singlets, other apparel and accessories; wholesale, fixed shops, Internet/mail order, vending and doorstep sales; retailer laundering, printing, repair or alteration. Actual excluded interventions require an extended reviewed methodology before use, not omission of their burdens. Consumer travel, wearing, washing and final household disposal after retained handover are outside this service boundary. |
| representative_product | One finished knitted T-shirt in its actual g; no brand eligibility |
| production_route | Supplier finished-goods dispatch → accountable storage/road freight → staffed stall → qualified handover/claims closure |
| market_state | New, intact, finished ready-to-wear garment; actual composition/print/size recorded |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail service for new finished knitted T-shirts |
| How much | One fulfilled closed original sale entitlement e for a new conforming T-shirt; physical retained count H_ret is separate |
| How well | Actual g, new conforming complete garment accepted at last handover |
| How long or cycle | One reconciled custody/claim cohort under b_cohort; no universal wearing duration |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail service for one fulfilled original knitted T-shirt sale entitlement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual garment configuration g: fibre composition, knit construction, size, net garment mass, trims/print and finished-state acceptance; supplier/lot and upstream gate; stall/location, custody and claim period; observed packaging and payment route; physical unit IDs, final retained entitlement, source ownership and uncertainty. Different configurations are separately reported; one service count is not equal wear life or performance across sizes/materials. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items | Item(s) | One defined service entitlement; Q is counted under c_reference, never money or kg. |
| m_native | all inventory rows |  |  | All rows per reference flow; divide the attributable cohort native numerator by Q exactly once; c_units preserves units. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Finished-garment supplier dispatch with complete upstream manufacture; accountable retail through claim/waste closure |
| starting_condition_role | Goods-inclusive upstream interface |
| product_classification_scope | CPC 3.0 62433; narrower |
| recursive_input_rule | No recursively purchased equivalent retail service; original returns/stock inherit original vectors |
| upstream_dataset_requirement | b_goods; b_source; b_capital; a_pool |
| disclosure | Actual garment configuration g: fibre composition, knit construction, size, net garment mass, trims/print and finished-state acceptance; supplier/lot and upstream gate; stall/location, custody and claim period; observed packaging and payment route; physical unit IDs, final retained entitlement, source ownership and uncertainty. Different configurations are separately reported; one service count is not equal wear life or performance across sizes/materials. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | retail | This reusable class covers face-to-face supply of new finished knitted T-shirts to final users at staffed market stalls. Plain and printed garments, different fibres, blends, sizes and designs qualify when their actual configuration is recorded; there is no brand, fibre percentage, colour or size threshold. A T-shirt is a complete ready-to-wear upper-body garment, not fabric, yarn, a shirt-making service or a bundle of accessories. Finished state separates retail from knitting, cutting, sewing and printing; stall route separates this service from store and Internet retail. The Greenwich Market originals establish a real stall selling printed cotton T-shirts, not a universal specification or measured inventory. All formulas below are prospective foreground collection requirements. Used/refurbished garments, fur, singlets, other apparel and accessories; wholesale, fixed shops, Internet/mail order, vending and doorstep sales; retailer laundering, printing, repair or alteration. Actual excluded interventions require an extended reviewed methodology before use, not omission of their burdens. Consumer travel, wearing, washing and final household disposal after retained handover are outside this service boundary. | unsd-624; unsd-62433; greenwich-tees; greenwich-stalls |
| b_cohort | retail | Open a physical stock cohort at accountable supplier dispatch and follow storage, gross handovers, physical returns, transfers, claims and waste. An original entitlement e is one separately agreed paid or otherwise valid original sale obligation for one new conforming T-shirt; record e before handover and link every original/replacement/compensation garment ID to it. Q counts distinct e finally fulfilled and closed after actual applicable return/claim rights are resolved, with at least one finally retained conforming garment. Replacement or free compensation under e never creates another Q, even when both original and replacement are retained. A genuinely separate original sale has a separately evidenced e. H_ret counts all distinct conforming physical garments finally retained across these e; H_ret can exceed Q. Nonconforming retained pieces have separate state-specific outputs and do not inflate H_ret or Q. A refund alone changes neither physical custody nor valid entitlement: goodwill refunds with continuing valid fulfilled e do not cancel Q. Cancelled/unfulfilled e, returned-only, lost and destroyed goods do not enter Q. Repeated handovers do not add e or duplicate physical IDs. Require Q>0; no default return window. |  |
| b_goods | garment_in | Include garment manufacture from actual fibre production through spinning, knitting, wet finishing, cutting/sewing, trims and actual print, all capital/maintenance, utilities, emissions and waste, through finished-garment supplier dispatch. Source gate and packaging ownership must be explicit: garment source excludes separately inventoried removable carton/film/bag but includes sewn labels, trims and print; no double cotton, dye or electricity input. No burden-free purchased goods. A shared upstream source is admissible only with an already accepted stage-specific decision contract identifying each coproduct stage, common output gate, physical output basis, allocation formula and every beneficiary, plus explicit review reference. The source contract executes the finite hierarchy below; missing records are instance admission gaps, not a later free choice or a demand for a new PCR method. Under GHG Product chapter 9, first subdivide and directly attribute actual stage operations. A physical share requires independently reviewed source-specific causal resource/output equations or controlled evidence, complete all-output quantities/states/functions, applicable conditions and fixed formula, consistently applied to every output and purchaser; equal dry mass alone does not establish causality (including cotton lint/seed). If the remaining inseparable different-function pool intrinsically cannot establish or use a representative physical allocation basis, use economic allocation for the entire common residual: X_j=Direct_j+R*q_j*p_j/sum_all(q*p). Use independently measured common-gate useful output quantities and matched twelve-month production-year quantity-weighted net common-gate unit values, common currency/base date and documented downstream-cost deductions where needed. Direct operations remain separate and do not remove joint beneficiaries. Waste/disposal fees/imaginary avoided outputs receive no denominator value or credit. Missing obtainable physical records or q/price values cannot trigger economic fallback. Source engineer/custodian and independent reviewer document physical usability/inapplicability, actual primary records and one fixed source-version/validity decision before source admission; no supplier menu. Reconcile all output/component vectors and preserve source uncertainty/sensitivity. For every upstream branch reconcile V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage using disjoint original finished/WIP/other-transfer sets and matched gate/state/version. Only actual same-output native D_dispatch_stage>0 divides this dispatch vector; final garment source D is the independently counted same dispatched finished garments, not all production or final Q. Retain precommitted campaign failures/rework/setup and all original stock/source corrections; no full production vector divided by smaller dispatch count or stock estimate from changed retail wet mass. At every economic gate all actual useful-output q_j are nonnegative and their verified same-gate values are nonnegative; keep genuinely zero-priced useful outputs explicitly in the output/value register, with their actual zero share rather than omitting their identity or stock. Negative-price disposal is classified with its actual waste/treatment responsibility, never a useful-output credit or negative denominator; an unresolved negative value remains a classification/valuation gap. R=0 retains direct vectors without forming an economic fraction. If R>0 and the complete matched total gate value is nonpositive or unknown, retain absolute common-pool responsibility and incomplete allocation; do not invent prices, equal shares, drop outputs or switch method. | ghg-product-allocation |
| b_source | all inputs | Each provider or owned-operation instance must identify object, state/composition, start/end gates, geography/period, native output A, complete resource vector B, denominator and exact included components/stages. B includes applicable energy, water, materials, capital manufacture/maintenance/end-of-life, direct emissions and waste treatment. Include setup, idle, failed sales, returns and claim work. Source documents plus asset/meter/contract inspection must prove occurrence or absence; missing records are unknown, never zero. Unexpected energy carriers, cleaning chemicals, packaging, releases or interventions require exact atomic cards and protocols before completion. No monetary fee is a physical input. |  |
| b_capital | space rack hanger terminal | Local components are stall space/shelter/table, rack, hanger and terminal. The stall-space row owns shelter/table/land; a verified whole stall contract may also own explicitly identified rack/hanger/terminal components. Suppress only the separate row contribution for the exact included component, location and time; retain every uncovered contribution. Do not split a verified whole contract merely to force separate assets. Storage is a separate bounded service under b_storage and never implicitly included in stall space. Each component k has lifetime B_k and all-user lifetime D_k: occupied m2*h for space; occupied h for each rack, hanger and terminal, summed across every beneficiary. B_k includes manufacture, maintenance, disposal and full idle/setup/standby resources; unoccupied burden is distributed across all occupied users, not deleted. Record measured lifetime or justified life estimate with sensitivity. For each resource use direct/residual/already-attributed paths in a_pool; zero-used yet attributable resources use absolute X/Q. Concurrent use of distinct assets is not duplicate ownership. |  |
| b_storage | storage | Conditional storage spans each merchant-controlled stock admission to withdrawal, including nights, unsold/returned stock and claims custody; exact site and timestamps required. Native A_storage is occupied floor m2*h, with shelf height/configuration recorded for comparability. Its bounded B includes building/racks/land capital, maintenance, lighting/climate/security operating resources and cleaning/waste attributable to storage; source must identify every included component and actual condition. Lifetime capital uses complete all-user lifetime occupied m2*h; operating period pools use all-user occupied m2*h after direct metered/assigned slices are removed. Preserve full idle/setup/empty-space burden under a_pool and absolute attributable X/Q at zero activity. Remove exact storage-included electricity/rack/handling components from other rows only for matching location/time; stall assets remain separate. No unknown source is admitted as zero. |  |
| b_waste | waste rows | Record generation W, external inward I_w (excluding receiver returns), gross outward G_w, receiver returns R_w, first chain entry E_w, transformation inputs/outputs, stocks and completed stages separately under c_waste. One complete chain is charged once per lineage and first entry; rejection, redispatch or separated descendants within that chain do not create another whole-chain entry. Its exact B declares included successful, partial and failed stages. Add absolute failed-stage X/Q only for documented component/stage resources excluded from B; otherwise B already owns them. Physical waste cards carry mass; treatment input native amount is E_w/Q kg; only the resource rule applies matching B/A. A verified complete T-shirt carrier may stay intact with real fibre/print/trim composition. On physical separation retire parent contribution and create measured children; same carrier/contained matter cannot be counted twice. All final fates/stage ownership must be traced; unresolved stock or destination remains incomplete. A custody transfer alone cannot establish treatment completion: complete-chain reporting still requires terminal treatment/fate receipts and resources for all actual stages. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Market-stall retail service for new finished knitted T-shirts | required | Eligible staffed-stall cohort | foreground | retail_service |

### Process: Market-stall retail service for new finished knitted T-shirts (`retail`)

#### Inputs

##### Product flows

###### New finished knitted T-shirt (`garment_in`)

One intact ready-to-wear garment per counted item; actual fibre/print/trim configuration g, supplier dispatch gate. Original customer returns are internal, not extra purchased garments.

- Selected flow: New finished knitted T-shirt
- Flow property / unit: Number of items / Item(s)
- Amount rule: N / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`

###### Low-voltage electricity (`electricity`)

Retail lighting and terminal use, only where absent from a bounded provider source; include standby and setup.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: K_e / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_meter`

###### Stock storage service (`storage`)

Independently record actual occupied stock storage under b_storage; distinguish stall space and assign included components once by location/time.

- Selected flow: Storage service for finished knitted T-shirt stock
- Flow property / unit: Area*time / m2*h
- Amount rule: A_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_storage`

###### Corrugated paperboard carton (`carton`)

Conditional on observed occurrence; exact grade and adhesives/coatings/composition recorded. Upstream manufacture to dispatch included; no garment-source packaging duplication. Unlisted materials require added atomic cards.

Attributed actual consumed material kg/Q; cp_pack and c_pack.

- Selected flow: Corrugated paperboard carton
- Flow property / unit: Mass / kg
- Amount rule: P_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pack`

###### Low-density polyethylene wrapping film (`film`)

Conditional on observed occurrence; exact grade and adhesives/coatings/composition recorded. Upstream manufacture to dispatch included; no garment-source packaging duplication. Unlisted materials require added atomic cards.

Attributed actual consumed material kg/Q; cp_pack and c_pack.

- Selected flow: Low-density polyethylene wrapping film
- Flow property / unit: Mass / kg
- Amount rule: P_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pack`

###### Kraft paper carrier bag (`bag`)

Conditional on observed occurrence; exact grade and adhesives/coatings/composition recorded. Upstream manufacture to dispatch included; no garment-source packaging duplication. Unlisted materials require added atomic cards.

Attributed actual consumed material kg/Q; cp_pack and c_pack.

- Selected flow: Kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: P_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pack`

###### Staffed market-stall space provision (`space`)

Stall space provision includes only identified shelter/table/land unless a verified whole contract explicitly includes named rack/hanger/terminal components. Suppress corresponding separate contributions only for those covered slices; retain whole validated contract and all uncovered components. b_capital fixes lifetime/all-user basis.

- Selected flow: Staffed market-stall space provision
- Flow property / unit: Area*time / m2*h
- Amount rule: A_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`

###### Garment display rack provision (`rack`)

One garment-display rack component with actual construction and occupancy. Its separate contribution is suppressed only where the same rack/location/time is already included in stall-space or storage source; otherwise retain it.

- Selected flow: Garment display rack provision
- Flow property / unit: Time / h
- Amount rule: A_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`

###### Garment hanger provision (`hanger`)

One garment hanger component with actual material and occupied hanger-hours. Suppress only the exact hanger/location/time contribution already included in stall or storage contract, never unrelated display assets.

- Selected flow: Garment hanger provision
- Flow property / unit: Time / h
- Amount rule: A_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`

###### Payment terminal provision (`terminal`)

One local payment terminal component with actual configuration and occupied time. Suppress only this exact component contribution if the stall source includes it. Remote payment excludes local terminal; separately metered local electricity is not terminal capital.

- Selected flow: Payment terminal provision
- Flow property / unit: Time / h
- Amount rule: A_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`

###### Retail staff work (`staff`)

Receiving, setting up, selling, packing, stock counting, claims and waste handoff. Record staff time as activity, with operational tools/energy/commute contract scope disclosed; household nutrition and private living outside work are excluded, not invented. Work source excludes assets/electricity already listed.

- Selected flow: Retail staff work
- Flow property / unit: Time / h
- Amount rule: H_staff / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_work`

###### Road freight transport of retail stock (`road_transport`)

Includes supplier-dispatch to stall/storage and merchant return movements; waste-chain haul belongs to treatment. Actual gross cargo mass includes packaging; no customer travel.

- Selected flow: Road freight transport of retail stock
- Flow property / unit: Mass*length / t*km
- Amount rule: A_road / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_transport`

###### Card payment authorisation and settlement service (`payment`)

Conditional card route. One item is one identified request of a declared type: authorisation, settlement, refund or failed retry, separately instantiated. Provider gate includes network/data-centre operation, capital, energy and waste; excludes local terminal and local electricity. Monetary value is never event count; cash does not prove zero administrative work.

- Selected flow: Card payment authorisation and settlement service
- Flow property / unit: Number of items / Item(s)
- Amount rule: C_event / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_payment`

###### Complete-chain treatment of discarded complete knitted t-shirt (`treatment_tee`)

One treatment contract per actual carrier/state and receiver-chain ID. Native kg is first-entry carrier mass, not net discharge or every redelivery. B includes collection, haul, actual stages, process energy/materials/capital and final residues/emissions; never includes original garment manufacture.

- Selected flow: Complete-chain treatment of discarded complete knitted t-shirt
- Flow property / unit: Mass / kg
- Amount rule: E_w / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

###### Complete-chain treatment of discarded corrugated paperboard carton (`treatment_cardboard`)

One treatment contract per actual carrier/state and receiver-chain ID. Native kg is first-entry carrier mass, not net discharge or every redelivery. B includes collection, haul, actual stages, process energy/materials/capital and final residues/emissions; never includes original garment manufacture.

- Selected flow: Complete-chain treatment of discarded corrugated paperboard carton
- Flow property / unit: Mass / kg
- Amount rule: E_w / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

###### Complete-chain treatment of discarded low-density polyethylene film (`treatment_ldpe`)

One treatment contract per actual carrier/state and receiver-chain ID. Native kg is first-entry carrier mass, not net discharge or every redelivery. B includes collection, haul, actual stages, process energy/materials/capital and final residues/emissions; never includes original garment manufacture.

- Selected flow: Complete-chain treatment of discarded low-density polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: E_w / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

###### Complete-chain treatment of discarded kraft paper bag (`treatment_paperbag`)

One treatment contract per actual carrier/state and receiver-chain ID. Native kg is first-entry carrier mass, not net discharge or every redelivery. B includes collection, haul, actual stages, process energy/materials/capital and final residues/emissions; never includes original garment manufacture.

- Selected flow: Complete-chain treatment of discarded kraft paper bag
- Flow property / unit: Mass / kg
- Amount rule: E_w / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Market-stall retail service for one fulfilled original knitted T-shirt sale entitlement (`retail_service`)

One fulfilled closed original sale entitlement e under b_cohort; replacements and free compensation linked to e never add another service output.

- Selected flow: Market-stall retail service for one fulfilled original knitted T-shirt sale entitlement
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`

###### Retained new finished knitted T-shirt (`garment_delivered`)

All conforming physical garments finally retained under the closed original entitlements, including original plus retained replacement/free compensation when both remain. Quantity H_ret/Q may exceed one; no independent coproduct allocation or second manufacture charge. Nonconforming retained pieces require their separate state-specific output.

- Selected flow: Retained new finished knitted T-shirt
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_ret / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`

##### Waste flows

###### Discarded complete knitted T-shirt (`waste_tee`)

Conditional actual carrier, weighed as received with composition/state and receiver route recorded; no product-material credit or contained-material duplication.

(G_w-R_w)/Q; generation and pending stocks separately reconciled by c_waste.

- Selected flow: Discarded complete knitted T-shirt
- Flow property / unit: Mass / kg
- Amount rule: (G_w - R_w) / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

###### Discarded corrugated paperboard carton (`waste_cardboard`)

Conditional actual carrier, weighed as received with composition/state and receiver route recorded; no product-material credit or contained-material duplication.

(G_w-R_w)/Q; generation and pending stocks separately reconciled by c_waste.

- Selected flow: Discarded corrugated paperboard carton
- Flow property / unit: Mass / kg
- Amount rule: (G_w - R_w) / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

###### Discarded low-density polyethylene film (`waste_ldpe`)

Conditional actual carrier, weighed as received with composition/state and receiver route recorded; no product-material credit or contained-material duplication.

(G_w-R_w)/Q; generation and pending stocks separately reconciled by c_waste.

- Selected flow: Discarded low-density polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: (G_w - R_w) / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

###### Discarded kraft paper bag (`waste_paperbag`)

Conditional actual carrier, weighed as received with composition/state and receiver route recorded; no product-material credit or contained-material duplication.

(G_w-R_w)/Q; generation and pending stocks separately reconciled by c_waste.

- Selected flow: Discarded kraft paper bag
- Flow property / unit: Mass / kg
- Amount rule: (G_w - R_w) / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared resources | Use absolute directly traced X_direct first. For each component/resource pool, R=B-sum(X_direct,all beneficiaries); X_target=X_direct,target+R*d_target/sum(d_all). Direct and residual beneficiaries are disjoint at resource slice level; sum shares equals one. Already attributed X_target is used unchanged, not allocated again. Normalize X_target/Q once. Use timed task minutes for staff, occupied area-time for space and occupied rack/hanger/terminal-hours for their local assets; shared merchant electricity is submetered first and residual device use follows independently measured load*time across all users. Area-time applies only to demonstrably uniform shared lighting of the same circuit/period, never to arbitrary terminal/device loads; record all product classes/users in each denominator. No revenue allocation for these retail service/component pools, no credit or omitted idle/failed-sale burden; b_goods separately governs intrinsically nonphysical upstream joint-production pools. For each component pair removal of direct resources with independently measured same-component covered native demand: d_remaining=d_total-d_covered. Fully covered scopes leave both residual resources and demand; partially direct scopes retain unmatched work/capacity, and direct work using separate shared base/capital keeps that separate residual driver. In a_pool/a_payment/b_storage residual formulas d means these remaining drivers, not all original events. A resource amount or its cost fraction cannot establish covered physical demand. Preserve complete gross/direct receipts, all users, failures/idle and source version; positive residual with zero/unknown remaining denominator remains absolute and incomplete. |  |
| a_transport | road_transport | Merchant owns freight from supplier dispatch through all accountable storage/stall/return gates; treatment contracts exclusively own their waste haul. Carrier B covers every loaded/empty/idle leg in one closed tour, vehicle manufacture/maintenance/disposal, operating fuel/electricity and emissions. For each actual vehicle component, allocate its complete lifetime capital/maintenance vector by actual tour vehicle-km over lifetime vehicle-km across all users; include empty km and all calendar idle/standby burdens in the lifetime numerator. Evidence-based lifetime estimates need sensitivity. For tour operating and attributed capital pools, first remove direct resource slices: R=B-sum(X_direct,all); A_target=sum(gross target cargo kg*loaded km/1000); X_target=X_direct,target+R*A_remaining_target/sum(A_remaining_all), where A_remaining is only measured same-component cargo work not already direct-covered. Native A_target remains the full independently measured target tkm for Factor=X_target/A_target. All cargo including equipment and other users is in A_all. Match exact included haul/component slices; no extra vehicle/fuel row for covered resources. Already attributed X uses X/Q unchanged. A_target>0 permits Factor=X_target/A_target and Factor*(A_target/Q); zero-activity attributable trips use absolute X/Q, never invented tonne-km or omitted burden. Road segment resources are owned by the exact road-infrastructure source within carrier B, not implicitly by vehicle manufacture. For every actually traversed segment s identify its road authority/provider, physical extent, construction/land, maintenance/renewal and end-of-life resource vector B_s, lifetime and all-user traffic ledger. Lifetime capital/maintenance uses actual segment vehicle-km summed over all vehicle classes and users over the same complete lifetime, including loaded and empty passages; full closure/idle resources remain in B_s. Operating-period resources use the same segment all-user vehicle-km over that period. Do not assume a road factor, load-equivalence factor or omit passenger/non-target users. For each segment pool subtract all directly traced user slices first: R_s=B_s-sum(Direct_s,all); X_s,tour=Direct_s,tour+R_s*v_remaining,s,tour/sum(v_remaining,s,all), with remaining same-component vehicle-km after paired direct-covered scopes; full actual vehicle-km remains the physical traffic record. Already attributed X_s,tour remains unchanged; zero-traffic but demonstrably attributable resources use absolute X/Q, not a fabricated denominator. Add X_s,tour to the tour resource B once before its cargo allocation; if the verified carrier source already includes that exact segment/resource interval, do not add it again. Obtain measured lifetime/traffic or justified documented estimates with uncertainty and sensitivity; unavailable segment ownership, lifetime, maintenance coverage or all-user driver keeps freight source admission incomplete. |  |
| a_payment | payment | Separate remote provider components and event types: processor/chassis excluding separately inventoried memory/disks uses CPU core-hours; memory hardware uses GB*h; persistent storage uses occupied GB*h; network hardware uses transmitted bytes; facility capital uses occupied equipment m2*h. Each capital numerator covers complete lifetime manufacture, maintenance, replacement and end-of-life plus idle/setup; its denominator is the same native driver over all users for that lifetime. Component operating pools retain full period idle/setup energy and other resources; remove directly traced slices then apply residual same-component all-user driver shares under a_pool. Never add unlike CPU, memory, storage or network units to one denominator. Map every actual target typed request ID to its physically attributed component vector and sum only those as X_type_target. Independently count the same target request set as C_event_target; for positive count the sole factor is F_type_target=X_type_target/C_event_target. All-provider B_type/A_type counts are reconciliation diagnostics, never the denominator of target X or a second target/event fraction. Already attributed event vectors remain X/Q; zero-event attributable failure/setup vectors use X/Q. A verified whole-provider source is admissible with this complete nonoverlap component accounting; never add whole hardware after its included parts. Local terminal/electricity remain outside remote source. |  |
| a_goods | garment_in | Track original garment IDs with original manufacture and already accumulated custody vectors. V_available=V_opening+V_external+V_incurred; V_service=V_available-V_T, where T is the disjoint union of closing-stock transfer T_close and other supplier/merchant transfers T_other. Each outgoing ID carries its original goods vector and accumulated attributable storage/handling/transport vector through its transfer gate; later receivers inherit them unchanged. Never subtract T twice or add V_incurred again when already represented by input rows. Original customer returns are internal, not new upstream goods. N=O+I-T_count is net consumed original garment count; original-ID vectors, not a uniform average replacing different g, determine its upstream burden. Retained, discarded, lost and nonqualifying goods remain accounted. No avoided-production credit for donation, return or salvage. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | garment_in; retail_service; garment_delivered | foreground_record | object ID; g; O; I; G; R; T; Q; loss; waste; acceptance; entitlement; dates; original entitlement e and linked original/replacement/compensation IDs; H_ret; T_close/T_other/C_hold; original and accumulated custody vectors. Execute revised c_reference/c_stock and a_goods.; stage_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Merchant records every receipt, scan/count, handover, physical return and final disposition; count complete garments, measure actual net mass on calibrated scales, retain fibre/print/BOM and supplier gate records; separate monetary refunds. c_reference and c_stock; per reference flow Original entitlement e and linked original/replacement/compensation IDs; H_ret; T_close/T_other/C_hold; original and accumulated custody vectors. Execute revised c_reference/c_stock and a_goods. | Item(s); kg | Every event plus opening/closing count; entire stock/claim cohort | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_meter | retail | electricity | foreground_record | meter ID; component; timestamps; opening/closing kWh; all-user matched device-load-time and uniform-lighting area-hours; direct slices; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; measured_device_load_time; uniform_lighting_evidence | Merchant reads calibrated submeters each trading/standby period; reconcile bills, equipment rated data are not accepted as a consumption substitute; missing metered consumption remains incomplete, and provider inclusion ledger. a_pool; attributed kWh/Q per reference flow | kWh | Each session and closure; full setup/idle coverage | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_pack | retail | carton; film; bag | foreground_record | material grade; original pack ID; tare mass; opening; receipts; closing; outgoing transfers; waste | Merchant weighs material-specific separable packs on calibrated scale each lot; count reuse cycles without repurchasing originals; reconcile supplier packaging inclusion and stock. c_pack; attributed kg/Q per reference flow | kg | Each lot/use/disposal; full cohort | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_storage | retail | storage | foreground_record | site/component ID; admission/withdrawal timestamps; occupied m2; all-user area-hours; lifetime B_k/D_k; period B; direct slices; idle; actual conditions; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version | Storage owner measures occupied floor area and records time at each admission/withdrawal/occupancy change; retain site plan, calibrated dimensions/timing, stock IDs, operating meters and assets; reconcile A_i/component ownership under b_storage and a_pool, with measured lifetime or justified estimate/sensitivity | m2*h | Every admission/withdrawal/occupancy/condition change | Entire cohort and applicable complete lifetime | Named actual storage sites/owners | per reference flow | Owner signature; original/hash; calibration; all-user denominator; source gates; uncertainty |
| cp_asset | retail | space; rack; hanger; terminal | foreground_record | asset/component ID; construction; occupied area/time; all-user lifetime drivers; life; idle; maintenance; B_k; D_k; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version | Owner keeps asset register and interval occupancy log, measured dimensions and timers, retirement/repair evidence and source component ownership; actual complete lifetime or justified life estimate with sensitivity. b_capital and a_pool; attributable A_target/Q per reference flow | m2*h; h | Every session, repair and life revision; complete asset life | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_work | retail | staff | foreground_record | worker ID; task; start/end; beneficiary; setup/idle; work-source resources; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version | Merchant records person-time with observed task logs including unsold stock/claims; supervisor reconciles roster hours and ownership of tools, energy and contracted commute. a_pool; attributed person-hours/Q per reference flow | h | Each task and shift; entire cohort | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_transport | retail | road_transport | foreground_record | tour/leg ID; all cargo gross kg; km; loaded/empty; fuel/resource vector; direct allocations; beneficiaries; vehicle/component lifetime km, all-user tour km, idle/setup resources and matched own/contract boundaries; apply a_transport without unmeasured distance estimates. Road segment ID/extent; authority/provider and source hash; construction/land/maintenance/renewal/end-of-life scope; segment lifetime; all-user vehicle classes, loaded/empty vehicle-km over lifetime and operating period; direct slices; source-included road intervals; uncertainty/sensitivity.; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; A_remaining_target; A_remaining_all; v_remaining_tour; v_remaining_all | Carrier provides calibrated weights, odometer/GPS route records and resource contract; owner reconciles every departure/return including empty legs and failed trips; no proxy distance is admitted; missing matched route distance remains incomplete. a_transport; A_target/Q or traced X_target/Q per reference flow Vehicle/component lifetime km, all-user tour km, idle/setup resources and matched own/contract boundaries; apply a_transport without unmeasured distance estimates. Carrier and road-source owner reconcile each GPS/odometer leg to actual segments and source coverage; obtain segment lifecycle and all-user traffic records, apply the segment formula in a_transport, and match included road contributions before cargo allocation. Missing road evidence remains incomplete. | t*km | Each closed tour; full accountable transport | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_payment | retail | payment | foreground_record | request ID; type; timestamp; outcome; provider; native event denominator; B; terminal boundary; component ID, CPU core-hours, memory/storage GB*h, network bytes, facility m2*h, all-user period/lifetime denominators, direct slices and source-covered components; execute a_payment before target F_type_target=X_type_target/C_event_target.; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; target_request_IDs; C_event_target; X_type_target; F_type_target | Merchant exports event logs including failed/reversed requests; provider supplies exact per-type service resources and denominator; reconcile payment ledger without converting fees to events. c_service; typed events/Q per reference flow Component ID, CPU core-hours, memory/storage GB*h, network bytes, facility m2*h, all-user period/lifetime denominators, direct slices and source-covered components; execute a_payment before target F_type_target=X_type_target/C_event_target. | Item(s) | Each request; whole cohort including claims | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |
| cp_waste | retail | waste_tee; treatment_tee; waste_cardboard; treatment_cardboard; waste_ldpe; treatment_ldpe; waste_paperbag; treatment_paperbag | foreground_record | carrier ID; parent/child; state/composition; W; G_w; R_w; E_w; stock; stage ID; receiver; contract B/A; I_w; paired T_in/T_out; parent retirement and child masses; measured E_in/E_out with species/medium/direction; exact chain lineage and B-included stage IDs; X_excluded evidence; final fate and closing-stock owner. Execute c_waste and b_waste.; carrier_state_compatibility; net_direction; exact_inward_outward_IDs | Merchant weighs each actual carrier with calibrated scale at generation and all handoffs; receiver confirms returns/acceptance/completed stages; retain manifests and treatment resource boundaries through final closure. c_waste and b_waste; carrier and service amounts/Q per reference flow I_w; paired T_in/T_out; parent retirement and child masses; measured E_in/E_out with species/medium/direction; exact chain lineage and B-included stage IDs; X_excluded evidence; final fate and closing-stock owner. Execute c_waste and b_waste. | kg | Each generation, dispatch, return and stage; through closure | Entire identified cohort and lifetime where applicable | Merchant and actual contracted providers | per reference flow | Responsible owner; original records/hash; calibration; reconciliation; uncertainty under q_collection |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service, garment_delivered | Q=count(distinct fulfilled closed original entitlement e under b_cohort); H_ret=count(distinct conforming physical garment IDs finally retained under those e). Reference service=1 Item(s); physical companion=H_ret/Q. Replacement/free compensation IDs share e and do not add Q. | original entitlement e; linked garment IDs; closure; cp_stock | Q; H_ret; physical companion |  |
| c_stock | garment_in | For each g, O+I+R=G+T_count+W_count+L+C_hold. T=T_close disjoint-union T_other; T_count counts its unique physical IDs. C_hold is still-owned unresolved custody, explicitly excluded from T_close and T_other. At closure C_hold must be zero, or transferred into T_close with corresponding vector exactly once; unresolved claims remain incomplete. N=O+I-T_count. G/R are repeated physical movements, Q is entitlement count and H_ret is retained qualified physical count, so G-R is not automatically Q. Apply a_goods to original and accumulated custody vectors; require separate state-specific retained nonconforming outputs. | O; I; R; G; T_count; W_count; L; C_hold; original IDs; cp_stock; stage_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs | N; disjoint physical stock ledger; inherited vectors |  |
| c_pack | carton, film, bag | Consumed material P=opening+new external receipts-closing-disjoint outward unused transfers. Weighed per material and actual composition; attributed P/Q. Material handed to consumers is included P, not retail waste. Returned original packaging is internal; no new manufacture on reuse. | opening; receipts; closing; transfers; cp_pack | P; normalized packaging |  |
| c_service | space, storage, rack, hanger, terminal, staff, payment | For each bounded instance, first assemble target_source_X from a_pool/a_payment and component capital, then independently measure the same target_native_A. For positive target_native_A, only F_target=target_source_X/target_native_A applies to that same native a=target_native_A, so F_target*a/Q=target_source_X/Q. Whole-provider B/A cannot replace this physically attributed target profile. If source supplies already attributed X, use X/Q instead. Keep zero-activity incurred resources as traced X/Q, and never divide twice. Component lifetime D_k replaces A only for its capital fraction. | B; A; a; X; Q; D_k; cp_asset; cp_storage; cp_work; cp_payment; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; target_request_IDs; C_event_target; X_type_target; F_type_target | normalized service resources |  |
| c_waste | all waste and treatment rows | Per physical carrier/state, S_close=S_open+W+I_w+R_w+T_in+E_in-G_w-T_out-E_out. I_w is external inward transfer excluding R_w; T_in is measured child creation/internal transformation inflow; T_out is parent retirement/internal transformation outflow. Paired internal transfers cancel across the complete ledger; W excludes child creation already T_in. E_in/E_out are actual measured external mass exchanges with separately identified substance/medium/direction, never unexplained balance residuals. Add exact inward waste/elementary/child cards if they occur. Current outward card=(G_w-R_w)/Q; treatment native quantity=E_w/Q, where E_w counts original lineage first entry once and excludes redispatch/descendant re-entry within that same chain. Treatment resources=(B_chain/A_chain)*(E_w/Q)+X_excluded/Q; A_chain is matching first-entry kg and X_excluded includes only incurred stages proven absent from B_chain. Record parent-child/stage IDs, conservation, acceptance and final fate. Close S_close to zero through evidenced fate or explicitly transferred stock with inherited vectors and named next owner; unresolved stock/fate/stage source is incomplete. The stated G_w-R_w subtraction is allowed only within an identical verified carrier/configuration/state/unit and declared boundary. Do not net different receiver-return states or compositions. A negative compatible net is an inward waste quantity on an exact input card, never a negative output: report max(G_w-R_w,0)/Q outward and max(R_w-G_w,0)/Q inward, with original gross event records retained. Incompatible states require separate actual outward/inward instances. These direction rules do not change E_w, original lineage, once-only chain resources or independently recorded external species exchanges. | S_open; W; I_w; R_w; T_in; E_in; G_w; T_out; E_out; E_w; B_chain; A_chain; X_excluded; Q; cp_waste; carrier_state_compatibility; net_direction; exact_inward_outward_IDs | physical waste ledger; native E_w/Q; treatment resources |  |
| c_native | all inventory rows | N is original garment net consumption; K_e is attributed native metered electricity; P_i is c_pack P for the exact packaging material after attribution; A_i is attributed component occupied activity (space/storage m2*h; rack/hanger/terminal h); H_staff is attributed person-hours; A_road=A_target in a_transport is target gross cargo tonne-km; C_event is matching typed remote request count. Each native card is its named numerator/Q; treatment is E_w/Q kg and physical retained garments are H_ret/Q items. Apply source intensity only in resource calculations; no resource vector is entered as a kg/h/tkm card quantity. All symbols use the same Q from c_reference. | N; K_e; P_i; A_i; H_staff; A_road; C_event; E_w; H_ret; Q | native card quantities per reference flow |  |
| c_units | all inventory rows | Count denotes the defined whole garment, service entitlement or typed payment request only. 1000 kg=1 t; 60 min=1 h; 1 kWh=3.6 MJ. Keep native numerator units; multiply actual gross transport mass by distance once. Do not infer garment mass from nominal size or turn Item(s) into kg without matched weighing. | native quantity; recorded unit; actual mass; time; distance | converted native quantity |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all exchanges | Each exact instance needs verified physical identity, flow type/direction/property/unit and applicability; absent UUIDs remain unverified. Before binding obtain official direct response, its raw bytes/hash and receipt, current status, EN/ZH names, property/unit group and applicable medium/compartment. Approximate hits do not bind. | Direct record and receipt hash, instance applicability review |
| q_collection | all protocols | Merchant is accountable collection owner; carrier/asset/payment/waste providers own source records. Retain calibration, raw timestamps, originals/hashes, frequency, period/site coverage, all-beneficiary denominators and reconciliation; quantify measurement, sampling and lifetime uncertainty. Unresolved missing counts, source boundary, allocation or disposition blocks complete reporting. | Signed collection ledger; calibration; reconciliation and sensitivity |
| q_absence | conditional rows | Prove nonoccurrence of service/material use by full-period asset, contract, stock and event inspection. Lack of invoices or incident reports alone cannot prove absent environmental exchange. For a relevant release use existing configuration-and-condition-specific validated directional bounds covering actual handling/storage duration, or existing specific measurement coverage with identified substance/carrier, medium, instrument/method, detection/uncertainty bound and period. A bound is not automatic zero: disclose upper/lower coverage and sensitivity. Missing coverage remains unknown/incomplete; do not invent routine experiments or laboratory work. Occurring releases require exact atomic cards and an applicable collection method before completion. Neither garment mass loss nor no observed damage proves species/directional absence. | Observation coverage; incident record; added exact-source method where needed |
| q_compare | dataset | Report each g and actual quantity mix separately with no untested wear-life equivalence. No environmental result is supported until all occurring instances have complete source vectors and the cohort is reconciled. Candidate rules are not measured operator data or scientific approval. | Configuration ledger; completeness statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | dataset | Require Q>0; all required qualifiers, complete original-ID stock and physical-return reconciliation, exact source gates, native units and source admission decisions. No missing/unknown treated as zero; no unexplained residual or negative residual allocation. |  |
| v_dedupe | dataset | Audit component-stage-location-interval ownership across goods, packaging, assets, utilities, transport, staff, payment and waste. Each physical slice has one owner. Check garment/contained constituents, asset/included parts, whole treatment/child stages and parent/separated waste children; all actual burden slices remain counted exactly once. |  |
| v_ready | dataset | Identity/source/collection gaps must be explicit and resolved before claiming complete implementation. Bilingual cards/rules and supported projections must agree. Changes in route, state, configuration, source ownership, return policy or allocation reopen applicability review. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | goods-inclusive retail foreground service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Configured stall service inventory with exact source/physical scope disclosed |
| excluded_use | Wear-life comparison; other channels; burden-free service or addition of manufacture already included |
| required_metadata | Actual garment configuration g: fibre composition, knit construction, size, net garment mass, trims/print and finished-state acceptance; supplier/lot and upstream gate; stall/location, custody and claim period; observed packaging and payment route; physical unit IDs, final retained entitlement, source ownership and uncertainty. Different configurations are separately reported; one service count is not equal wear life or performance across sizes/materials. |
| required_quality_disclosure | Unbound identities, unmeasured instances, source admission, completeness and uncertainty |
| update_trigger | Changed g/route/provider boundary/return entitlement/allocation/lifetime assumptions |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route admitted; no numerical inventory |
| unsd-62433 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62433 | Apparel retail leaf; narrower scope, not all leaf goods |
| greenwich-tees | web_evidence | https://greenwichmarket.london/guide/detail/department-of-works/ | First-party finished printed T-shirt example only; cotton specification not generalised |
| greenwich-stalls | web_evidence | https://greenwichmarket.london/guide/?zones=market-stalls | Exact trader entry is marked market-stalls; surrounding shop entries are not route evidence |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/direct attribution, causal physical basis first, intrinsic nonphysical common-gate economic allocation and all-output consistency. Specific drivers, twelve-month window and complete-vector application here are candidate PCR policy, not empirical validation or a legal mandate. |

