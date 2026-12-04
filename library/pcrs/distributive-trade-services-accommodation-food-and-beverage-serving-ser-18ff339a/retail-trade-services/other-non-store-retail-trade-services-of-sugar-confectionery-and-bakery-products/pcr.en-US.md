---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-sugar-confectionery-and-bakery-products
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of sealed ambient biscuits, measured fill-mass equivalent

## 1. Scope and Applicability

Apply scope_gate and all rules. This is candidate product-class methodology, not collected foreground data or publication approval.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-sugar-confectionery-and-bakery-products |
| classification_refs | CPC 3.0 62425; narrower |
| covered_products | Manufacturer-sealed, finished ready-to-eat dry sweet biscuits/cookies and savoury crackers, including integrated fillings/coatings where the actual complete product is released for ambient storage. Retail sells intact original packs face-to-face at temporary market stalls to final consumers. Different cereal/flour, fat, sweetener, filling/coating, allergens, recipe, baking/drying process, package composition/gas and pack size define actual configurations g, not brand or fixed-SKU eligibility. |
| excluded_products | Chilled/frozen or hot-held bakery products, bread/cakes, dough, cereals sold as breakfast cereal, loose/repacked biscuits, separate cracker-and-cheese meal kits, confectionery without a biscuit matrix, wholesale, shops and online/mail-order/vending routes. No baking, reheating, food opening/repacking or sampling for consumption at retail. Dry ready-to-eat biscuit structure and sealed ambient custody determine the inventory/pack-integrity method; this is a reusable class across sizes/brands, not an entire 62425 average. |
| representative_product | Cross-brand/size sealed ambient dry biscuit class, measured net-fill mass equivalent. |
| production_route | Ingredient cultivation/processing and actual recipe -> mixing/shaping/baking/drying/cooling and measured net filling/sealing -> supplier dispatch -> ambient transport/storage -> market-stall handover -> claims and accountable fates closure. |
| market_state | Intact manufacturer original packs of RTE biscuits released for ambient custody under actual specification. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall supply of sealed ambient biscuits, measured fill-mass equivalent |
| How much | 1kg measured biscuit net-fill mass equivalent corresponding to finally retained conforming original packs. |
| How well | Actual g/release/integrity/traceability/entitlement fulfilled; current wet mass separately accounted. |
| How long or cycle | Full original-order cohort cycle through claim and accountable-fate closure. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall supply of sealed ambient biscuits, measured fill-mass equivalent |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | g/recipe/fillings/coatings/allergens; exact supplier/lot/pack construction/atmosphere/size; actual package-level net-fill record m0 and its weighing gate; ambient release/expiry/integrity conditions; original order/entitlement/claim clock; owner/site/period; Q fill-mass equivalent and separately actual current masses; source gates/B/D/hashes, allocations, uncertainty and identity gaps. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Mass | kg | Reference quantity 1kg measured net-fill mass equivalent; Q under c_fill/c_cohort, current physical mass collected independently and never conflated with Q. |
| m_normalization | all inventory rows |  |  | Keep each native card quantity/unit; divide by Q once under c_normalize. 1000g=1kg, 1000kg=1t, 3600s=1h; density/gas conversion requires actual composition/T/P/wet-dry basis and validated relation, no default. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Goods from actual ingredients/manufacture through supplier dispatch; retail collection begins at that dispatch. |
| starting_condition_role | Goods-inclusive source interface and retail custody boundary. |
| product_classification_scope | CPC3.0 62425; narrower |
| recursive_input_rule | Same-pack returns/transfers retain m0 and original absolute vectors, not a new recursive final retail service. |
| upstream_dataset_requirement | Complete configuration/gates/B/D/hashes and source allocation under source_gate. |
| disclosure | g/recipe/fillings/coatings/allergens; exact supplier/lot/pack construction/atmosphere/size; actual package-level net-fill record m0 and its weighing gate; ambient release/expiry/integrity conditions; original order/entitlement/claim clock; owner/site/period; Q fill-mass equivalent and separately actual current masses; source gates/B/D/hashes, allocations, uncertainty and identity gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Manufacturer-sealed, finished ready-to-eat dry sweet biscuits/cookies and savoury crackers, including integrated fillings/coatings where the actual complete product is released for ambient storage. Retail sells intact original packs face-to-face at temporary market stalls to final consumers. Different cereal/flour, fat, sweetener, filling/coating, allergens, recipe, baking/drying process, package composition/gas and pack size define actual configurations g, not brand or fixed-SKU eligibility. Chilled/frozen or hot-held bakery products, bread/cakes, dough, cereals sold as breakfast cereal, loose/repacked biscuits, separate cracker-and-cheese meal kits, confectionery without a biscuit matrix, wholesale, shops and online/mail-order/vending routes. No baking, reheating, food opening/repacking or sampling for consumption at retail. Dry ready-to-eat biscuit structure and sealed ambient custody determine the inventory/pack-integrity method; this is a reusable class across sizes/brands, not an entire 62425 average. | un-leaf; un-route; fda-class |
| reference_gate | retail_service | Reference is retail supply corresponding to 1kg of actual net biscuit mass at manufacturer filling, traced to finally retained conforming original packs. It is NOT 1kg current handover wet mass, nutritional equivalence, label nominal weight or packaging mass. Goods input and Q use the same m0 coordinate. Actual physical mass at each custody gate is separately recorded and reconciled; never replace historical m0 or original burden with changed wet mass. g/recipe/fillings/coatings/allergens; exact supplier/lot/pack construction/atmosphere/size; actual package-level net-fill record m0 and its weighing gate; ambient release/expiry/integrity conditions; original order/entitlement/claim clock; owner/site/period; Q fill-mass equivalent and separately actual current masses; source gates/B/D/hashes, allocations, uncertainty and identity gaps. |  |
| gates | retail | Goods source covers actual ingredient agriculture/processing, recipe losses, baking/drying/cooling, cleaning, energy/water/air exchanges, original pack/atmosphere manufacture and all allocated transport/capital/waste through supplier dispatch. Retail includes dispatch-to-handover freight, custody, stall, handling, extra bags, payment, cleaning, damaged stock, unsuccessful sales, returns and all accountable waste. Consumer travel/use and ordinary disposal after finally retained handover are excluded. No original primary packaging, supplier pre-dispatch freight or waste haul is bought again as a retail input. |  |
| source_gate | all source instances | For each actual owned or purchased operation identify provider, contract/object/state, gates, site/period, exact native output D>0 and matching complete resource vector B with dataset/version/hash. Include labour activity, equipment/infrastructure manufacture/lifetime/maintenance/end-of-life, energy, water, materials, releases and waste haul/treatment. A price or generic service catalogue is not B/D. Maintain component-stage-location-interval ownership: identical included components are removed once; distinct concurrent assets remain. Unknown source components are unresolved, never zero. |  |
| ambient_gate | retail; goods | Actual supplier release, storage/handling instructions, pack integrity, date/lot/allergen identity and actual temperature/humidity history govern acceptance. This PCR sets no universal moisture, temperature, shelf-life or microbial limit. Dry and sealed does not prove safety or zero exchange. Damaged/opened, expired under the actual release rule, untraceable or out-of-condition packs are segregated; no unsupported requalification. Actual refrigeration, food processing or separate food kits require an amended scope and complete inventories before applicability. | fda-dry |
| service_ownership | stall; warehouse; work; cleaning; freight | Stall covers reserved selling area/common structure/security/site services; warehouse covers reserved ambient storage volume and its building/handling plant. Work covers merchant active receipt/stocking/weighing/claims time, scales and hand tools, excluding freight plant, shared stall/storage infrastructure, payment-provider and cleaning resources. Direct electricity includes only metered merchant loads outside these complete services. Cleaning is the actual specified surface-cleaning operation per cleaned m2, with chemistry, water, energy, tools, staff and effluent treatment inside its source. Staff food/wages/commuting are excluded. |  |
| payment_gate | payment; refund | Card-payment service is one actual request from authorisation through the actual settlement or failure outcome, using provider/configuration/outcome cells; refund is one separately initiated refund request through its actual outcome. Include failed and retried requests once each, with terminal lifetime/maintenance, communications and provider compute/network/energy resources. Terminal merchant labour belongs to work; provider service excludes that labour. Cash handling stays in work. Fees, monetary value and a bare transaction count without verified resource B/D do not establish activity completeness. |  |
| package_exchange | retail; atmospheric exchange cards | Record package construction/seal, internal gas, actual conditions and custody duration. Internal biscuit-to-headspace moisture/oxidation is not an external elementary exchange. For each relevant species and inward/outward direction obtain measured cumulative exchange or independently validated directional bounds matched to the actual package, gas composition, condition history and complete exposure duration under c_exchange. Unchanged gross mass and no incident do not prove each direction absent. Keep unresolved species, origin, extent or condition coverage explicit; no zero closure. The atomic air-species cards apply only where actual evidence establishes their relevance; any other actual species requires its own exact card/protocol before completion. These rules do not require an invented laboratory occurrence: supplier validation can support bounds, but a newly commissioned test needs a separately bounded exact service and altered sample/waste ownership. |  |
| waste_gate | waste | w_pack is the actual discarded biscuit primary pack WITH residual biscuit contents; record sealed/open/torn state, remaining contents, actual moisture/contamination and receiver acceptance contract. Do not call a torn pack sealed or use a source accepting only intact packs for it. One weighed composite carrier includes its remaining biscuit, primary packaging and gas actually present; never also output its contained components at the same handover. If emptied before the chain, w_empty_pack is the actual whole empty primary pack with verified material/construction/contamination, while separately collected crumbs are w_crumb; do not count the former whole carrier again. Exact state/material mismatches require a matching exact flow/source before completion. Provider unpacking and daughter carriers remain inside its c_waste chain. Spilt crumbs collected and treated by the cleaning service belong to that complete cleaning source, so no separate w_crumb treatment/output duplicates them; original lost biscuit burden remains in goods. All loose residues, remaining packaging and cleaning effluent/residues must have one recorded owner/destination. Separate outer cases and retailer-added bags are individually accounted when physically separate. c_waste fixes first-entry counts, repeated-transfer stock, partial treatment and complete-chain versus single-stage ownership. Rejected, donated, destroyed or sampled goods have no qualified sale output. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of sealed ambient biscuits, measured fill-mass equivalent | required | Actual scope_gate fulfilled | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of sealed ambient biscuits, measured fill-mass equivalent (`retail`)

#### Inputs

##### Product flows

###### Sealed ambient biscuit retail pack, net fill-mass equivalent (`goods`)

Actual g/lot intact original pack; amount is traceable biscuit-only m0, source includes its original packaging/atmosphere and production. Track rejected/lost goods and inherited stock vectors under c_stock. x_goods is the explicit unique-original-ID O/P/I minus disjoint C/E m0 set sum in c_stock, by source g, retaining losses and one-to-one original vectors.

- Selected flow: Sealed ambient biscuit retail pack, net fill-mass equivalent
- Flow property / unit: Mass / kg
- Amount rule: x_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

###### Ambient road freight transport service (`freight`)

Actual closed tour and packed payload; all-leg resources and every beneficiary under c_freight; no consumer journey.

- Selected flow: Ambient road freight transport service
- Flow property / unit: Mass distance / tkm
- Amount rule: x_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_freight`

###### Ambient warehouse occupancy service (`warehouse`)

Actual reserved ambient volume-time before/after trading, complete building/plant resources; no hypothetical storage when not performed.

- Selected flow: Ambient warehouse occupancy service
- Flow property / unit: Volume time / m3*h
- Amount rule: x_warehouse/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Temporary market-stall occupancy service (`stall`)

Actual reserved selling area-time including failed-sales/unsold-stock exposure; full specified common-site resources.

- Selected flow: Temporary market-stall occupancy service
- Flow property / unit: Area time / m2*h
- Amount rule: x_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Merchant sealed-biscuit handling service (`work`)

Actual active receipt, stocking, weighing, cash/payment operation and claims time; tools/scale capital included, separately owned services excluded per service_ownership.

- Selected flow: Merchant sealed-biscuit handling service
- Flow property / unit: Time / h
- Amount rule: x_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electricity, low voltage (`electricity`)

Actual separately metered merchant load not already inside stall/warehouse/work/payment/cleaning/freight source; distinguish charge and consumption gates.

- Selected flow: Electricity, low voltage
- Flow property / unit: Energy / kWh
- Amount rule: x_electricity/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Stall surface cleaning service (`cleaning`)

Actual chemistry/procedure-specific cleaned surface per occurrence, source includes staff/water/chemicals/implements/energy and all altered residues.

- Selected flow: Stall surface cleaning service
- Flow property / unit: Area / m2
- Amount rule: x_cleaning/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Kraft paper carry bag (`kraft_bag`)

Only actual retailer-added kraft bag; exact coating/ink/adhesive composition and upstream source required. Original factory pack excluded.

- Selected flow: Kraft paper carry bag
- Flow property / unit: Mass / kg
- Amount rule: x_kraft_bag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Low-density polyethylene carry bag (`ldpe_bag`)

Only actual retailer-added LDPE bag with recorded formulation; not every plastic bag and not already included primary film.

- Selected flow: Low-density polyethylene carry bag
- Flow property / unit: Mass / kg
- Amount rule: x_ldpe_bag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Card-payment request processing service (`payment`)

One identified authorisation-to-settlement/failure request; preserve unique actual retries and provider/configuration/outcome IDs. Independently observed target x_payment uses only its actual component-attributed X_payment under c_capital: F_payment=X_payment/x_payment for positive x_payment. No all-provider request-count average replaces X_payment.

- Selected flow: Card-payment request processing service
- Flow property / unit: Number of events / Item(s)
- Amount rule: x_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_payment`

###### Card-payment refund request processing service (`refund`)

One identified refund request through its actual outcome, separate from the original payment service. Preserve disjoint component ownership and its independently observed target x_refund; c_capital fixes F_refund=X_refund/x_refund for positive x_refund, without another provider-count share.

- Selected flow: Card-payment refund request processing service
- Flow property / unit: Number of events / Item(s)
- Amount rule: x_refund/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_payment`

##### Waste flows

##### Elementary flows

###### Water vapour (`water_vapour_in`)

Conditional actual air-to-pack gaseous water vapour crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Water vapour
- Flow property / unit: Mass / kg
- Amount rule: X_water_vapour_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Oxygen (`oxygen_in`)

Conditional actual air-to-pack gaseous oxygen crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Oxygen
- Flow property / unit: Mass / kg
- Amount rule: X_oxygen_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Nitrogen (`nitrogen_in`)

Conditional actual air-to-pack gaseous nitrogen crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Nitrogen
- Flow property / unit: Mass / kg
- Amount rule: X_nitrogen_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Carbon dioxide (`carbon_dioxide_in`)

Conditional actual air-to-pack gaseous carbon dioxide crossing the retail boundary, independently quantified or bounded by c_exchange. State the actual carbon origin; exclude internal reactions and treatment-provider releases.

- Selected flow: Carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: X_carbon_dioxide_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Argon (`argon_in`)

Conditional actual air-to-pack gaseous argon crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Argon
- Flow property / unit: Mass / kg
- Amount rule: X_argon_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

#### Outputs

##### Product flows

###### Market-stall supply of sealed ambient biscuits, measured fill-mass equivalent (`retail_service`)

Qualified retained original-pack retail service measured by original biscuit net-fill mass equivalent Q; not current physical food mass.

- Selected flow: Market-stall supply of sealed ambient biscuits, measured fill-mass equivalent
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded biscuit primary pack with residual contents (`w_pack`)

Actual remaining composite carrier at first waste-chain entry; record sealed/open/torn state, remaining biscuit/pack/gas composition and matching acceptance contract. Repeat rejected/returned handovers remain within c_waste, not another complete-chain amount.

- Selected flow: Discarded biscuit primary pack with residual contents
- Flow property / unit: Mass / kg
- Amount rule: x_w_pack/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Spilt biscuit crumbs (`w_crumb`)

Only actual separately collected unpacked crumbs after a damaged pack; retain goods burden and actual treatment. Only a separate merchant-owned carrier enters this card; residues already collected/treated inside cleaning or another waste chain are not counted here.

- Selected flow: Spilt biscuit crumbs
- Flow property / unit: Mass / kg
- Amount rule: x_w_crumb/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded corrugated fibreboard outer case (`w_box`)

Only separated outer shipping case, measured composition/moisture and actual destination, excluding material still in w_pack.

- Selected flow: Discarded corrugated fibreboard outer case
- Flow property / unit: Mass / kg
- Amount rule: x_w_box/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded kraft paper carry bag (`w_kraft`)

Only retailer-responsible discarded extra kraft bag, not consumer ordinary disposal after retained sale.

- Selected flow: Discarded kraft paper carry bag
- Flow property / unit: Mass / kg
- Amount rule: x_w_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded low-density polyethylene carry bag (`w_ldpe`)

Only retailer-responsible discarded extra LDPE bag with actual composition and treatment.

- Selected flow: Discarded low-density polyethylene carry bag
- Flow property / unit: Mass / kg
- Amount rule: x_w_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded empty primary biscuit pack (`w_empty_pack`)

Actual emptied whole primary pack separated by the merchant before first chain entry, with exact material construction, contamination/state and matching acceptance contract. Exclude packaging still contained in w_pack or inside a treatment/cleaning provider source; no mechanical component split is required.

- Selected flow: Discarded empty primary biscuit pack
- Flow property / unit: Mass / kg
- Amount rule: x_w_empty_pack/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

##### Elementary flows

###### Water vapour (`water_vapour_out`)

Conditional actual pack-to-air gaseous water vapour crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Water vapour
- Flow property / unit: Mass / kg
- Amount rule: X_water_vapour_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Oxygen (`oxygen_out`)

Conditional actual pack-to-air gaseous oxygen crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Oxygen
- Flow property / unit: Mass / kg
- Amount rule: X_oxygen_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Nitrogen (`nitrogen_out`)

Conditional actual pack-to-air gaseous nitrogen crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Nitrogen
- Flow property / unit: Mass / kg
- Amount rule: X_nitrogen_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Carbon dioxide (`carbon_dioxide_out`)

Conditional actual pack-to-air gaseous carbon dioxide crossing the retail boundary, independently quantified or bounded by c_exchange. State the actual carbon origin; exclude internal reactions and treatment-provider releases.

- Selected flow: Carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: X_carbon_dioxide_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

###### Argon (`argon_out`)

Conditional actual pack-to-air gaseous argon crossing the retail boundary, independently quantified or bounded by c_exchange. Exclude internal reactions and treatment-provider releases.

- Selected flow: Argon
- Flow property / unit: Mass / kg
- Amount rule: X_argon_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_exchange`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_goods | goods | For every upstream stage first subdivide/separate attributable processes, then directly assign causal measured resources to the corresponding product before any shared residual allocation. For shared bakery production at the same cooling/packing gate, this PCR admits actual cooled net biscuit output mass at measured as-is moisture only for same-function comparable products with independently demonstrated matching resource-throughput relations (including actual baking/drying duty and capacity use). Apply it across ALL usable same-gate products; retained losses and disposed waste are not positive denominator products. Mere common bakery classification or equal cooled mass does not establish equal thermal/resource demand. Record each output moisture and dry-matter mass separately; do not mix wet and dry masses or downstream yields in this gate. If products are physically dissimilar, use the demonstrated source-specific physical model under the fixed admission rule below; intrinsically unusable physical relations fix the entire common residual pool to the economic branch, with mass sensitivity reported separately. Missing obtainable operating data does not admit that branch. Agricultural, milling, oil/fat, sugar, dairy and other ingredient stages must each carry an independently reviewed source-allocation contract accepted before the source is admitted: exact stage/common separation gate, complete output and waste list, measured output quantities and moisture/dry basis, direct resource attribution, the single prescribed residual driver/formula, all-beneficiary denominator, source date/site and durable reviewer/decision reference. The contract must justify the causal driver for those actual co-products and bind any sensitivity separately. A supplier merely reporting an unexplained fraction or a modeller choosing later between mass/economic/energy allocation is inadmissible. No contract, missing usable outputs/moisture/denominator or nonpositive denominator leaves that source incomplete; never substitute equal shares, a generic provider allocation, or a disposal payment as negative output value. Do not claim mass allocation as nutrition equivalence. For each actual upstream g/common gate/source period, first retain stage-native input/intermediate/output quantities, compatible moisture/state, failed/rework resources and original-ID opening, finished-closing and work-in-progress stock vectors. After the specified stage/co-product allocation, reconcile B_available_g=B_open_g+B_current_g into mutually exclusive actually dispatched goods, closing finished stock, WIP and other outgoing transfer vectors: B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g. Every vector uses the same actual ownership/component boundary and original version; no missing stock vector is estimated from final retail Q or current wet biscuit mass. D_dispatch_g is independently measured actual dispatch biscuit net-fill-equivalent kg (sum of the same original m0 records) for those same original lots. The source used here is f_g=B_dispatch_g/D_dispatch_g only for positive D_dispatch_g, never the entire production-period vector divided by a smaller dispatched quantity. Retain all causally assigned failed/rejected/setup resources in the committed production campaign and its actual qualified outputs/stocks; an all-zero qualified campaign remains absolute, not shifted to a later selected successful batch. Preserve dispatch/stock/source-version corrections to every original beneficiary. These are fixed candidate-PCR allocation policies, informed by GHG Product chapter 9; the cited standard does not validate the actual source model. At each common separation gate first subdivide and directly assign causal operations. A physical model is admissible only with an independently reviewed source-specific resource/output relation, complete same-gate quantities/state, all beneficiaries, formula, validity dates and source version, fixed consistently for every output and purchaser. Dry mass alone is not evidence of causality. If such a physical basis is intrinsically unable to be established or used for the inseparable different-function co-product pool, apply economic allocation to that entire remaining common pool, not selected outputs: alpha_j=q_j*p5_j/sum_all(q*p5), X_j=direct_j+R*alpha_j. q_j is independently measured qualified output at that common gate; p5_j is its documented common five-year average net ex-gate unit value, with period/currency/price basis and downstream costs removed if only later-market prices exist. All useful co-products must be included, grouping only equivalent essential functions; no disposal fee, waste or hypothetical avoided product is positive denominator value. Missing actual quantities, obtainable physical records, prices or nonpositive denominator remains an instance-data gap and cannot trigger economic substitution. Record physical-inapplicability evidence and independent reviewer/decision before source admission; sources cannot choose a favourable method later. The same contract/version applies to all output vectors, original stocks and later corrections; dry-mass/economic sensitivity is separately reported and never changes the fixed baseline. All actual useful-output q_j are nonnegative and verified same-gate values nonnegative; keep genuinely zero-priced useful outputs and their stock explicitly in the register with actual zero share. Negative-price disposal retains its waste/treatment classification and responsibility, never a useful-output credit/negative denominator; unresolved negative values require classification/valuation evidence. R=0 retains direct vectors without any fraction; for positive R the existing nonpositive/missing-denominator gate retains absolute common-pool responsibility and incomplete allocation. No invented price/equal share or dropped zero-price identity. | ghg-product-allocation |
| a_resources | source pools | Each component takes exactly one path: target direct measured resources; a residual shared pool allocated once by c_allocate; or an already allocated target resource vector accepted unchanged. For warehouse/stall use occupied plus explicitly reserved unfilled space-time for all beneficiaries, work and cleaning use actual task time/area. Use activity/resource drivers per component, not sales revenue or Q for every shared service. Idle capacity is included in the complete provider pool over its matched period and allocated to all actual service beneficiaries; zero total driver blocks completion. Capital and service-component drivers are fixed by c_capital; do not substitute selling-area, cleaned-area or labour-time for an independent device lifetime denominator. Event-specific components go directly to their actual beneficiary; only the complete residual uses the prescribed all-user driver. c_freight and c_waste are the specific native-activity contracts, and supersede a generic whole-pool multiplication where direct/residual resources differ. |  |
| a_stock | goods; returns; internal transfers | Close a lot/cohort across accountable periods. Opening goods and internal transfers retain original m0, source identity and accumulated absolute resource vectors; no new goods purchase or second normalisation. Closing stock/export to another accountable cohort carries its actual accumulated vector once; import takes that same vector. Loss, rejection, failed selling and returns without resale retain their burdens in the originating selling cohort, without positive Q or credit. Refund/replacement entitlement is not an additional delivered benefit. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service; stock | Original measurement/source/ownership records | pack_id; g; recipe; lot; supplier; order; entitlement; m0_raw; scale_unit; prefill_tare; filled_product_weight; net_fill_gate; calibration; uncertainty_covariance; pack_material_gas; release_spec; temperatures; humidity; dates; gross_dispatch; actual_returns; replacement_id; acceptance; claim_close; stock_ids; current_component_masses; original_B_D_hash; inherited_vectors; monetary_remedy; physical_retention; final_entitlement_discharge; cancellation_ground; compensation_pack_ids; O_P_I_first_introduction_sets; disjoint_C_E_stock_sets; source_vector_by_original_id; accumulated_retail_vector_by_id; accepting_owner_receipt; upstream_stage_allocation_contract; reviewer_decision_reference; all_coproduct_outputs; measured_moisture_dry_mass; fixed_driver_denominator; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; physical_causal_relation; physical_inapplicability_evidence; p5_net_exgate_prices; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; all_output_function_and_use; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Supplier signs original pack-linked net-fill readings before sealing; merchant scans each receipt/handover/return/fate, inspects condition and records separate current component quantities with method/uncertainty. Reconcile original orders, physical IDs, native stock and vectors with supplier/claim evidence; retain unknowns and stop Q completion for missing m0 or fate. Keep monetary refund distinct from physical retention and final entitlement discharge. Audit c_stock introduction/closing/export sets and each original vector receipt. Before admitting each ingredient source, obtain the independently reviewed exact stage-allocation contract required by a_goods; no later arbitrary allocation choice. | kg; g; count; degC; relative humidity; timestamp | Every pack event and each condition-history interval | Complete closed cohort and all related responsible periods | Manufacturer filling and all merchant custody/handover sites | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |
| cp_freight | retail | freight | Original measurement/source/ownership records | tour_id; vehicle_id; base; departure_return; all_leg_km; loaded_payload_by_beneficiary; cargo_pack_mass; empty_legs; vehicle_fuel_electricity_emissions; capital_maintenance; carrier_B_D_hash; ownership; component_gross_G; all_direct_d; residual_R; mutually_exclusive_path; already_allocated_X; T_target; all_cargo_T; target_factor_X_over_T; tour_hours; all_lifetime_tour_hours; lifetime_capital_shared_maintenance; direct_maintenance; standby_idle_resources; life_model_uncertainty; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure; T_remaining_target; T_remaining_all | Carrier logs the closed tour, weighbridge/load records and odometer/GPS; identify every beneficiary and resource period including empty legs. Merchant reconciles own consignments and eliminates pre-dispatch/waste-source overlap. Verify c_freight gross/direct/residual/already-allocated paths per component, target factor X/T and c_capital all-lifetime-tour-hour denominator; retain failed empty-trip absolute vectors if native tkm is zero. | kg; km; tkm; h | Each tour and leg | Complete closed cohort and all related responsible periods | Every dispatched, returned and transfer consignment route | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |
| cp_services | retail | warehouse; stall; work; electricity; cleaning | Original measurement/source/ownership records | provider; operation; site; timestamp_intervals; reserved_m3_m2; used_and_unused_space; task_h; cleaned_m2; chemistry; kWh_meter_start_end; all_beneficiary_drivers; full_B_D; equipment_lifetime; component_ownership; evidence_hash; calibration; asset_component; manufacture_install_endoflife_C; direct_vs_shared_maintenance; device_operating_seconds; lifetime_alluser_device_seconds; lifetime_alluser_reserved_m3h_m2h; period_alluser_drivers; idle_resources; life_history_and_remaining_model; source_allocation_path; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | Merchant/provider jointly log reservations, task timers, cleaning work orders and meter readings at start/end of every interval; verify source equipment/material/waste completeness under source_gate. Partition direct/residual/already-allocated components before c_activity; reconcile logs to invoices without using price as activity. Collect c_capital exact component drivers and all-user lifetime/period denominators; distinguish building space from device operation and retain idle resources. Reconcile residues already owned by cleaning against the separate waste carriers. | m3*h; m2*h; h; m2; kWh; s | Each reservation/task/cleaning and meter interval, covering full cohort | Complete closed cohort and all related responsible periods | All actual retail custody/service sites | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |
| cp_materials | retail | kraft_bag; ldpe_bag | Original measurement/source/ownership records | material_identity; formulation; batch; opening_added_closing_stock; actual_bag_mass; issue_count; rejects; supplier_B_D; packaging_overlap; scale_calibration | Merchant weighs exact added bag batches or each bag with traceable calibrated tare, records issue/reject/current stock and supplier composition/source. Keep kraft and LDPE separate; another actual material needs an exact new card. | kg; count | Each batch and issue/rejection event | Complete closed cohort and all related responsible periods | Bag receipt, issue and accountable waste gates | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |
| cp_payment | retail | payment; refund | Original measurement/source/ownership records | provider; event_id; request_type; configuration; authorisation; settlement_failure; retry_parent; refund_link; outcome; terminal_lifetime; network_compute_resources; matching_pool_B; all_matching_event_D; exclusions; source_hash; active_terminal_seconds; alluser_lifetime_terminal_seconds; CPU_seconds; alluser_lifetime_CPU_seconds; network_bytes; alluser_lifetime_network_bytes; period_alluser_component_drivers; lifetime_C; direct_vs_shared_maintenance; idle_energy; typed_alluser_cell_counts; remaining_life_model_uncertainty; target_request_IDs; target_x_request; target_component_vectors; X_request; F_request; zero_request_owner; excluded_rate_component_IDs; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver | Merchant exports typed request logs linked to orders, actual outcomes, failures/retries and separate refund IDs. Provider supplies each exact terminal/compute/network component's source/version, complete all-user lifetime/period driver population, direct resources and matching remaining physical demand; retain calibration and nonoverlap evidence. Under c_capital use active terminal seconds, CPU-seconds and transferred bytes in their separate component pools, retaining idle/failed resources. Enumerate actual target request IDs and independently count x_request by request type/configuration/outcome; sum their physically attributed components once as X_request. For positive x_request record F_request=X_request/x_request. Whole-provider B_request_all and D_request_all are reconciliation diagnostics only and never the denominator of target X_request. Missing source scope, drivers or target attribution is incomplete, not zero. Complete whole-cohort tender/cash/processor records must establish exclusively cash transactions and no electronic attempts to prove absence of electronic-payment activity; missing electronic data cannot prove it. A refund event is not evidence of physical pack return or rejection. | Item(s); s; CPU*s; byte | Every request and full matching provider resource period | Complete closed cohort and all related responsible periods | Merchant terminal and provider service boundary | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |
| cp_waste | retail | w_pack; w_crumb; w_box; w_kraft; w_ldpe; w_empty_pack | Original measurement/source/ownership records | carrier_id; linked_pack_or_material; mass; tare; moisture; composition; primary_pack_gas; destination; handover_time; treatment_route; complete_B_D; haul; ownership; calibration; weigh_ticket; new_carrier_first_entry_id_mass; immutable_parent_child_lineage; sealed_open_torn_state; remaining_contents; empty_primary_pack_state; receiver_acceptance_contract; rejected_returned_resend_attempts; custody_stock; partial_treatment_daughters; chain_vs_disjoint_stage_representation; stage_event_native_denominator; all_matching_new_first_entry_masses; positive_resources_zero_acceptance; residue_owner; final_chain_fate; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | Merchant segregates/weighs actual carriers at handover with calibrated scale; provider certifies collection/haul/treatment and parent-child carrier ownership. Match reject/loss stock, distinguish carried package from separate residues; retain missing fate as incomplete. Apply c_waste first-entry identity/mass and full repeated-transfer custody balance; obtain full-chain or disjoint stage resource evidence, never both for the same component. Verify actual damaged/open/empty package state against receiver contract and the exact source, retain zero-accepted positive resources and partial-treatment lineage. Assign every crumb, remaining wrapper and cleaning residue to exactly one owner/source. | kg | Each actual waste handover | Complete closed cohort and all related responsible periods | All merchant-to-treatment boundary gates | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |
| cp_exchange | retail | water_vapour_in; water_vapour_out; oxygen_in; oxygen_out; nitrogen_in; nitrogen_out; carbon_dioxide_in; carbon_dioxide_out; argon_in; argon_out | Original measurement/source/ownership records | pack_id; construction; seal; internal_atmosphere; species; carbon_origin_for_CO2; direction; exposure_start_end; actual_T_RH_pressure; validation_source_hash; cumulative_kg_or_bounds; source_test_conditions; calibration; coverage; uncertainty; gas_inventory; boundary_owner | Supplier provides original validated directional cumulative-transfer evidence, merchant maps each actual pack condition history and verifies exact dimensional/condition applicability under c_exchange. Review both directions and all relevant species independently; record positive relevance or validated absence bounds. Missing matched evidence prevents complete values, not assumed zero. No incident report is not a measurement. | kg; degC; Pa; relative humidity; h | Every distinct actual package/condition exposure segment and abnormal event | Complete closed cohort and all related responsible periods | Supplier validation interface and all retailer-accountable exposure before waste/customer handover | per reference flow | Named owner signed originals, calibration, sources/contracts, reconciliation, coverage and uncertainty. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_fill | goods; retail_service | Obtain traceable actual biscuit-only net fill m0 for each pack from manufacturer direct product weighing immediately before sealing at the recorded cooled state: m0=filled_product_weight-prefill_tare using the same container and calibrated scale, excluding package, headspace gas and any later secondary bag. Convert g to kg by /1000 once. Preserve pack/lot link and original readings, calibration/common offsets and uncertainty. No nominal label, recipe target, invoice mass or generic average substitutes. If only a validated statistical net-content estimate exists, it needs a separately specified estimator/covariance extension; do not silently admit it as per-pack measurement. | pack_id; lot; m0_raw; scale_unit; prefill_tare; filled_product_weight; calibration; chain_of_custody | m0_by_pack; m0_uncertainty |  |
| c_cohort | retail_service | Before collection define original orders/entitlements and the contractual claim-close horizon; follow returned/replacement packs to their final physical and contractual fates. Q=sum m0_j over finally retained conforming original packs that discharge the final accepted entitlement, each physical pack once. A monetary refund or price concession alone is neither a physical return nor evidence of nonconformity/cancelled fulfilment: a still-retained conforming original pack remains in Q unless documented final entitlement settlement actually withdraws its fulfilment. Remove physically returned, nonconforming/rejected or explicitly cancelled-fulfilment packs from that entitlement; document the factual ground separately from payment status. A conforming replacement fulfils the displaced entitlement once, never together with its predecessor. If both are physically retained, identify which pack discharges the entitlement; extra free compensation is disclosed separately, does not increase Q, and retains its goods/resources in the responsible cohort. Keep gross dispatch, actual returns, final acceptance, monetary remedies and entitlement discharge as separate fields. Q>0 required; unresolved fates are not assumed retained; late claims reopen Q and burdens. Propagate shared calibration and all m0 covariance into Q. | pack_id; original_order; entitlement; handovers; returns; replacements; acceptance; claim_close; m0_by_pack; monetary_remedy; physical_retention; final_entitlement_discharge; cancellation_ground; compensation_pack_ids | Q; retained_pack_set; Q_uncertainty; monetary_physical_entitlement_reconciliation |  |
| c_stock | goods; waste; exchanges | Reconcile physical pack counts: opening+purchased+actual_returns+internal_in=gross_dispatch+closing+discarded+sampled+internal_out, by g and unique pack ID. A reused returned ID is not a new purchase. Separately reconcile current biscuit/primary pack/headspace components and species at each physical boundary, including actual inward/outward air exchanges, loose spills and measured liquid ingress. Gross current mass is not m0; gross mass constancy cannot close separate species. Track B_open+B_purchase+B_added+B_import=B_target+B_close+B_export with actual component ownership; discarded/rejected/failed-sale resources stay in B_target. Do not transfer inventory burdens by changed wet-mass share. Unexplained imbalance or missing component data remains a gap with uncertainty. Define mutually exclusive first-introduction sets O_g (opening original IDs), P_g (new supplier purchases not already introduced) and I_g (accountable imports not already in O_g/P_g), all by original ID and source configuration g. Repeated internal movements or customer returns of these IDs are event records, not another introduction. At closure define disjoint C_g (actual transferable closing stock) and E_g (actual accountable exported stock), both subsets of introduced IDs; a closing ID cannot also be an export. Only a real reusable stock transfer with an accepting owner/next-cohort receipt qualifies, not disposal, loss, donation or a nominal refund. x_goods,g=sum_{j in O_g union P_g union I_g} m0_j - sum_{j in C_g union E_g} m0_j. Damaged/lost/destroyed/free-compensation material remains in the first sum and is never a stock subtraction merely because it is absent from Q. Link each original ID one-to-one to its actual original source vector v_goods,j and separately accumulated retail vector v_retail,j; apply the same set subtraction to the corresponding absolute vectors, never a pooled current-wet-mass fraction. Store actual C/E vector receipts and import exactly those vectors. Keep sources/configurations as separate instances: x_goods,g uses the same g/m0 basis as its source; heterogeneous historical vectors are summed as vectors, never multiplied by an unrelated common intensity. Physical dispatch/return balance uses events, whereas x_goods uses these unique-ID ownership sets; neither overwrites the other. | opening_pack_ids; purchases; actual_returns; gross_dispatch; closing_pack_ids; discarded_pack_ids; sampled_pack_ids; transfers; current_component_masses; directional_air_exchanges; original_vectors; first_introduction_sets_O_P_I; disjoint_closing_export_sets_C_E; original_source_vector_by_id; accumulated_retail_vector_by_id; accepting_owner_transfer_receipts; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; physical_causal_relation; physical_inapplicability_evidence; p5_net_exgate_prices; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; all_output_function_and_use | pack_balance; component_balance; target_absolute_vector; stock_transfer_vectors; x_goods_by_g; original_ID_set_receipt |  |
| c_allocate | resources | For an unallocated component pool, R=B_pool-sum direct_all; B_target=direct_target+R*d_target/sum_all d. Verify each resource component is nonduplicated and residuals consistent; sum_all d>0 and all beneficiaries required. For already allocated target B, use it directly without multiplying a second fraction. The native activity used with a source intensity is x; its B_source/D_source already represents that exact provider configuration and pool. Do not multiply both an activity allocation and an identical source allocation. Retain capital amortisation numerator, actual lifetime activity denominator and maintenance ownership. Apply c_capital component-specific lifetime and all-user period drivers before assembling the exact source B/D. When an already allocated target vector X is expressed as a target-specific factor F=X/x, x*F reproduces X and no extra driver fraction is allowed. x=0 with X>0 retains the absolute vector and blocks this scalar factor until a valid native activity instance is represented. For payment/refund requests this rule admits only the target-specific X_request/x_request path fixed in c_capital; whole-provider B/D is diagnostic and cannot replace the target resource vector. In every component formula d_target and sum_all d are the paired remaining physical work/capacity after all direct-covered scopes are removed with their corresponding resources. Fully direct-covered scope leaves both numerator pool and matching driver population; partially direct scope retains only unmatched demand. Independently shared base/capital used by directly metered work keeps its separate driver. Assemble complete target X before dividing by independently measured same-target native x; provider-average B/D cannot replace it when physical component workloads differ. | pool_B; direct_vectors; target_driver; all_beneficiary_drivers; already_allocated_vectors; component_ownership; prescribed_capital_driver; target_native_activity_x; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | target_source_vectors; allocation_receipt; target_specific_factor |  |
| c_freight | freight | Define each closed tour from departure to return to its base including loaded, repositioning and empty legs. T_b=sum loaded payload_kg_b*leg_km/1000 for each beneficiary, including packaging and legitimate return cargo; D_tour=sum_ALL beneficiaries T_b. For every resource component choose exactly one evidence-bound path. For a gross unallocated tour vector G, directly attribute measured causal vectors d_b first, R=G-sum_ALL d_b, then X_target=d_target+R*T_remaining,target/sum_all T_remaining; R>0 requires a positive complete paired remaining-work denominator, while D_tour still reconciles all actual cargo native tkm. A wholly direct component is X_target=d_target, with no residual share; a source already allocated to this target is accepted as X_target unchanged, never multiplied by T_target/D_tour again. Sum the nonoverlapping component X_target vectors. The target-specific freight factor is F_target=X_target/T_target only when T_target>0, so T_target*F_target=X_target; do not replace it with gross G/D_tour after direct assignment. Empty legs add actual resources, not fictitious tkm. Vehicle capital/lifetime maintenance is fixed by c_capital using tour-hours over ALL lifetime tour-hours before the tour cargo allocation, retaining idle-capacity costs. Zero cargo/target tkm with positive causally assigned resources retains the absolute X_target and requires an explicit matching tour-hour service instance before scalar inventory completion; never divide by zero or discard the empty failed trip. Segregate pre-dispatch and waste-chain transport already owned by their sources. For each residual component, use T_remaining,target/sum_all T_remaining in the residual share above, where T_remaining is only the measured cargo-work scope not already represented by direct resource assignment; retain independent shared vehicle/base capacity drivers where still used. Original T_target remains the independently measured full native target tkm for F_target=X_target/T_target. Direct-covered resources and cargo-work scopes must be paired component by component; do not retain fully covered cargo demand in a smaller residual pool. | tour_id; loaded_legs; packed_payload_mass_kg; leg_km; all_beneficiary_tkm; vehicle_resources; empty_legs; actual_load_gate; gross_G_by_component; direct_d_all_beneficiaries; residual_R; allocation_path_by_component; already_allocated_X; tour_hours; all_lifetime_tour_hours; lifetime_capital_maintenance; idle_resources; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure; T_remaining_target; T_remaining_all | T_freight; X_freight_target; F_freight_target; gross_direct_residual_receipt |  |
| c_capital | freight; warehouse; stall; work; cleaning; payment; refund | For each asset component form complete lifetime capital C from manufacture/installation/end-of-life plus non-direct lifetime maintenance; measured event-specific maintenance is directly assigned once and removed from C. Fix capital drivers as follows: freight vehicle C*tour_hours/sum_ALL_lifetime_tour_hours (every loaded/empty tour); warehouse structure C*reserved_m3h/sum_ALL_user_lifetime_reserved_m3h; stall structure C*reserved_m2h/sum_ALL_user_lifetime_reserved_m2h; merchant scale/tool and cleaning implement C*actual_device_operating_seconds/sum_ALL_user_lifetime_device_operating_seconds. Warehouse handling plant uses its device-operating seconds, separate from building space. Payment terminal capital uses active terminal seconds across ALL lifetime payment/refund/failed/retried requests, not just this merchant/product; provider compute capital uses CPU-seconds across ALL lifetime users, and network-device capital uses transmitted bytes across ALL lifetime users. Record actual components and their denominators separately, not one blended equipment fraction. Full lifetime C retains idle capacity; period standby/idle electricity and shared operation/maintenance not in C stay in the matching period pool, allocated by the same component driver across ALL period beneficiaries after direct assignment. Payment CPU/network operational residuals use CPU-seconds/bytes respectively; terminal residuals use active seconds. Preserve actual target request IDs, their direct and component-physical residual vectors and distinct configurations/outcomes. Sum those assigned components once as X_request for the same independently logged target request count x_request. Here x_request is x_payment or x_refund for that exact respective target card/source instance. For x_request>0 the only request source factor is F_request=X_request/x_request, so (x_request/Q)*F_request=X_request/Q once. Payment and refund requests may use the same physical component ID, including a shared server; their attributed resource slices, identified by physical component, time interval and charge ID, must be disjoint and charged once, while their native request counts remain separate. Whole-provider B_request_all/D_request_all is a diagnostic, never a target source or a second target/all-event fraction; matching labels do not prove identical workloads. With x_request=0 and X_request>0 retain the actual absolute component vector outside all request-rate numerators with its original causal cohort; positive original Q permits X_request/Q once, otherwise retain absolute/incomplete responsibility. Missing target membership/physical coverage remains incomplete; no count average is substituted. Service-life denominators must be supported by complete measured lifetime records or an explicitly validated service-life/remaining-activity model with all-user history, assumptions and propagated uncertainty; no invented life, zero denominator or unrecorded idle exclusion. Missing necessary driver or model is incomplete, not a switch to price or equal shares. | asset_component; lifetime_manufacture_installation_end_of_life_vector; direct_maintenance; shared_lifetime_maintenance; target_activity_driver; all_user_lifetime_driver; period_idle_resources; service_life_evidence; remaining_life_model; resource_ownership; target_request_IDs; x_request; X_request; F_request; zero_request_owner | asset_target_vector; shared_operation_target_vector; lifetime_all_user_denominator_receipt; X_request; F_request; request_resources_per_reference |  |
| c_activity | warehouse; stall; work; cleaning; electricity; bags; payment; refund | Integrate actual reserved storage m3*h and selling m2*h by nonoverlapping intervals including reserved unused capacity; sum merchant active task hours, actual cleaned surface m2 per occurrence, standalone meter differences kWh, measured added bag kg and typed provider request counts. Repeated cleaning adds its actual area again. Waste quantities and source-chain ownership are exclusively defined by c_waste. For warehouse/stall/work/cleaning service cells first assemble target_component_X by c_allocate/c_capital using the prescribed component drivers and independently measure target_native_x; only F_target=target_component_X/target_native_x applies to that same target activity, so x*F_target=X_target once. Whole-provider B/D is a reconciliation diagnostic, not a substitute target source. Electricity and new-material cells use complete matching actual native kWh/kg sources at the same gate and period, never another component share; failures/idle resources are included once. Zero native service activity with positive assigned resources retains its absolute vector with the causal cohort and blocks that scalar service factor. Payment/refund request cells instead use c_capital actual target X_request and independently logged target x_request: F_request=X_request/x_request for positive x_request, and x_request*F_request=X_request before one /Q. No whole-provider event count divides an already-target vector, and no event fraction follows its physical attribution. Capital/shared-device components are attributed before this target factor; zero-request positive-resource cases follow c_capital's exclusive absolute path. | reserved_m3; reserved_m2; duration_h; task_h; cleaned_m2; kWh_readings; bag_kg; typed_event_ids; matching_B_D; ownership; c_capital_component_vectors; all_matching_user_request_counts; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | x_by_card; matched_source_vectors |  |
| c_waste | w_pack; w_empty_pack; w_crumb; w_box; w_kraft; w_ldpe | Use one chain per new physical waste carrier from its first responsible waste-chain entry until final accountable fate, identified by immutable carrier/parent IDs. x_waste is its actual carrier mass at FIRST entry, counted once, not the sum of handover or accepted-treatment masses. Rejection, return, rerouting and resend of the same carrier remain custody/transfer events in that chain and never create another full-chain x. Record each stage entry/return/stock and any mass/composition change; a partially treated daughter has a linked parent and continues inside the original chain, not another initial carrier at the retail interface. Full-chain B includes all actual attempts, rejected loads, return haul, interim custody, partial treatment and final treatment/resources; D is the sum of all matching NEW first-entry carrier masses, not only accepted mass. Apply c_allocate to direct and residual components across the matching carriers and retain X_target. The target chain factor X_target/x_waste is used once. If accepted mass is zero but input/resource activity is positive, retain all actual X_target and its first-entry x; final fate still unresolved means an incomplete chain, not zero burden or division by accepted zero. Exactly one representation is allowed for each component: verified complete-chain resources OR disjoint actual single-stage resources assembled into that chain. Do not add stage sources on top of a full-chain source, or multiply a full-chain factor at every repeat handover. If only stage sources exist, record their own unique stage-event/native-denominator boundaries and assemble their absolute actual vectors, including failed/returned stages, before calculating the single chain factor. Empty primary packs, crumbs and residual packaged contents separated BEFORE first chain entry are distinct actual carriers with disjoint composition; an intact or partially opened composite carrier need not be mechanically split. | new_carrier_id; parent_child_lineage; first_chain_entry_mass; actual_state_composition; acceptance_contract; every_transfer_return_attempt; stage_id; partially_treated_residue; chain_final_fate; gross_direct_residual_resources; all_matching_first_entry_masses; custody_stock; ownership | x_waste_by_carrier; complete_chain_target_vector; chain_factor; transfer_stock_balance; unresolved_fates |  |
| c_exchange | atmospheric exchange cards | Use actual supplier-validated cumulative transferred species mass in kg per pack for each measured condition-history segment, independently for each direction, or its validated lower/upper bounds. Sum only nonoverlapping segments and responsible pack exposures: X_s,d=sum_j,k m_s,d,j,k. A cumulative transfer value is already integrated: do not multiply it again by time, area, thickness or pressure. If a source gives a permeance/rate instead, require a separately documented dimensional model and validation before use; no default conversion. Internal product/headspace reactions remain internal until actual crossing. Disclose species, gas state/air medium, carbon origin where relevant, native method and uncertainty; bounds produce interval results, not an invented midpoint/zero. Conditions outside source validation, unknown opposing-direction flux or additional species block complete scalar results. | pack_id; species; direction; source_cumulative_mass_or_bounds; matched_package_condition_history; exposure_segments; boundary_owner; species_origin | X_species_direction; directional_bounds; exchange_uncertainty |  |
| c_normalize | all inventory rows | All input/output A_i=x_i/Q after cohort closure, once only, using native units per 1kg measured fill-mass equivalent. Reference output is Q/Q=1. Goods x_goods,g is exactly the c_stock O_g/P_g/I_g unique-ID m0 sum minus its disjoint C_g/E_g transferable-stock m0 sum, retaining unrecovered loss, not only Q; apply the same original-ID set to source vectors. Freight uses its already assigned X_target and target factor under c_freight; waste uses first-chain-entry x and once-only chain X under c_waste. Full target burden includes assigned original vectors and all actual resources; I=B_target/Q. For uncertainty retain joint covariance of x/B and Q, including common calibration and correlated pack bounds; interval bounds remain interval results. Do not average separately normalised subperiods or rescale stock by final moisture. | Q; x_by_card; T_freight; x_goods_by_g; original_ID_set_vectors; X_species_direction; target_absolute_vector; stock_transfer_vectors; covariance; X_freight_target; complete_chain_target_vector; first_chain_entry_masses | A_i; impact_per_reference; propagated_uncertainty |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | reference and every card/source | Concrete flow UUIDs are unverified and absent. Before dataset completion verify actual official direct response plus receipt/hash, status, exact EN/ZH names, flow type/state/medium/property/unit and real instance applicability. Historical Mass/kg support does not bind a goods/service/waste/air flow. Split differing configurations/origins when one flow identity cannot represent them; do not force an approximate hit. | Per-instance originals/signed ledgers/complete sources/calibration and full EN/ZH field comparison. |
| q_coverage | all protocols | Each field has named owner, calibration/source evidence, exact location/time, unit, coverage and missing-data/uncertainty status. Full closed cohort includes failed sales, idle reservations, claims and losses. For every conditional card retain positive occurrence records or affirmative absence evidence from actual operation/material/condition records. Unknown is not not_applicable; missing required source, package-species bound, current balance or identity blocks the affected completed result. Payment/refund completion additionally requires exact target request membership, independent x_request, actual component-attributed X_request and the exclusive F_request=X_request/x_request or zero-activity absolute path of c_capital; reject a whole-provider event count used to rescale target X. | Per-instance originals/signed ledgers/complete sources/calibration and full EN/ZH field comparison. |
| q_comparability | retail_service | Disclose fill-mass-equivalent basis prominently in title, result units and metadata, plus actual pack configuration and delivered-state differences. Compare only equivalent recipe/function/service boundaries and consistent source allocation. No universal moisture/piece mass/pack count default; no nutritional or legal compliance inference. Do not aggregate incompatible g without explicit weights and separate results. | Per-instance originals/signed ledgers/complete sources/calibration and full EN/ZH field comparison. |
| q_projection | bilingual record | Preserve exact rule/card/protocol identities and complete substantive EN/ZH conditions, formulas and responsibility. Normal sync must project each supported cell; finite measurement check does not establish scientific, identity or translation approval. | Per-instance originals/signed ledgers/complete sources/calibration and full EN/ZH field comparison. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | Before completed dataset claims verify scope/gates, m0-to-pack/Q traceability, physical stock/species and original-vector balances, unique resource ownership, every conditional occurrence, exact identities and source B/D, full uncertainty and EN/ZH projection. Missing input or unsupported relationship remains incomplete; schema/finite checks alone approve no methodology. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Downstream modelling with matching measured net-fill mass equivalent/g/stall boundary. |
| allowed_use | Same-boundary use once identity/source/collection/fates are complete. |
| excluded_use | Not current delivered wet mass, nutritional equivalence, whole-leaf average or compliance certification. |
| required_metadata | g/recipe/fillings/coatings/allergens; exact supplier/lot/pack construction/atmosphere/size; actual package-level net-fill record m0 and its weighing gate; ambient release/expiry/integrity conditions; original order/entitlement/claim clock; owner/site/period; Q fill-mass equivalent and separately actual current masses; source gates/B/D/hashes, allocations, uncertainty and identity gaps. |
| required_quality_disclosure | Separately disclose measured fill equivalent and current mass, unknowns/proxies/bounds/absence evidence and propagated uncertainty. |
| update_trigger | Changed g/recipe/pack/conditions/source/route/contract/method or late claims. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62425 | Classification leaf includes bakery goods; no quantitative inventory factor. |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market stalls are an admitted 624 route; not proof of a transaction. |
| fda-class | official_guidance | https://www.fda.gov/product-categories-and-products | Cross-brand cookies/sweet-biscuit and cracker classes; separate food kits distinction. No serving-size default adopted. |
| fda-dry | official_guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/draft-guidance-industry-establishing-sanitation-programs-low-moisture-ready-eat-human-foods-and | Draft guidance page: crackers are low-moisture RTE examples and dry food still needs sanitation; not a universal limit or binding global rule. |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/direct attribution, demonstrated causal physical relationships then intrinsically nonphysical economic allocation at common gate, consistent outputs. Bakery-specific driver admission and five-year window are candidate PCR policy, not validation of an actual model. |
