---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-furniture
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Market-stall retail of new complete wooden-frame garden benches

## 1. Scope and Applicability

New complete non-powered freestanding domestic garden benches primarily with wooden frames, supplied to final consumers through staffed market-stall sales. A complete item is one assembled bench or one identified complete bench kit with all specified components and fittings; kits and assembled articles are distinct configuration strata. All wood species, brands, sizes, colours, finishes and fastening designs are admissible when the actual configuration g is recorded. The primarily wooden frame distinguishes goods38112 from excluded metal-frame seats38111; the bench function and complete-item state distinguish this class from tables, loose parts and construction works. This is a reusable class, not a particular model or an equal-seating-performance claim.

Exclude primarily metal-frame seats, office furniture, powered/reclining mechanisms, upholstered seating, integrated swings, built-in/public-infrastructure benches, loose components, used/refurbished furniture and rentals. Exclude permanent-shop, Internet/mail-order and other sales routes. Retail assembly, sawing, sanding, coating, repair and installation are outside this finished-goods retail method: actual occurrence requires a reviewed expanded method and complete resources before admission, not burden deletion. Customer travel, customer assembly, normal use/maintenance and eventual household disposal after final retained handover are outside; retailer-arranged delivery and accountable claims/replacements/waste remain inside.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-furniture |
| classification_refs | CPC 3.0 62441; narrower |
| covered_products | New complete non-powered freestanding domestic garden benches primarily with wooden frames, supplied to final consumers through staffed market-stall sales. A complete item is one assembled bench or one identified complete bench kit with all specified components and fittings; kits and assembled articles are distinct configuration strata. All wood species, brands, sizes, colours, finishes and fastening designs are admissible when the actual configuration g is recorded. The primarily wooden frame distinguishes goods38112 from excluded metal-frame seats38111; the bench function and complete-item state distinguish this class from tables, loose parts and construction works. This is a reusable class, not a particular model or an equal-seating-performance claim. |
| excluded_products | Exclude primarily metal-frame seats, office furniture, powered/reclining mechanisms, upholstered seating, integrated swings, built-in/public-infrastructure benches, loose components, used/refurbished furniture and rentals. Exclude permanent-shop, Internet/mail-order and other sales routes. Retail assembly, sawing, sanding, coating, repair and installation are outside this finished-goods retail method: actual occurrence requires a reviewed expanded method and complete resources before admission, not burden deletion. Customer travel, customer assembly, normal use/maintenance and eventual household disposal after final retained handover are outside; retailer-arranged delivery and accountable claims/replacements/waste remain inside. |
| representative_product | Complete wooden-frame garden bench of actual g, not a specific model |
| production_route | Raw material and finished manufacture -> supplier dispatch -> storage/freight -> stall sale/delivery -> entitlement and waste closure |
| market_state | New complete assembled bench or complete identified kit, stratified by g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail of new complete wooden-frame garden benches |
| How much | One finally fulfilled original one-bench entitlement |
| How well | Actual g, wooden frame, complete conforming and finally retained; H counted separately |
| How long or cycle | Original cohort through contractual claims and responsible waste completion; no default use life |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail of new complete wooden-frame garden benches |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual g: intended domestic bench function, primarily wooden frame classification, species/material BOM and finish, dimensions and declared seating capacity, assembled/complete-kit state and part checklist; original unit/entitlement/lot IDs; trader and actual stall transaction; supplier-dispatch gate; sites and period/claim closure; measured masses, package BOM and exposure history; all source component ownership, native activities and allocation; delivery route; actual waste fate; identity and uncertainty. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items | Item(s) | Q counts original fulfilled one-bench entitlements, not payments, seats or parts. |
| m_native | all cards |  |  | Per reference flow, independent native A_i/Q once; attributable resources V_i/Q receive no further B/D. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier dispatch carrying complete original goods vector |
| starting_condition_role | Goods-inclusive retail interface |
| product_classification_scope | CPC 3.0 62441; narrower |
| recursive_input_rule | Original transfers retain vectors; same-cohort customer returns repeat neither retail nor manufacture |
| upstream_dataset_requirement | b_source; a_upstream; a_goods |
| disclosure | Actual g: intended domestic bench function, primarily wooden frame classification, species/material BOM and finish, dimensions and declared seating capacity, assembled/complete-kit state and part checklist; original unit/entitlement/lot IDs; trader and actual stall transaction; supplier-dispatch gate; sites and period/claim closure; measured masses, package BOM and exposure history; all source component ownership, native activities and allocation; delivery route; actual waste fate; identity and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | retail | New complete non-powered freestanding domestic garden benches primarily with wooden frames, supplied to final consumers through staffed market-stall sales. A complete item is one assembled bench or one identified complete bench kit with all specified components and fittings; kits and assembled articles are distinct configuration strata. All wood species, brands, sizes, colours, finishes and fastening designs are admissible when the actual configuration g is recorded. The primarily wooden frame distinguishes goods38112 from excluded metal-frame seats38111; the bench function and complete-item state distinguish this class from tables, loose parts and construction works. This is a reusable class, not a particular model or an equal-seating-performance claim. Exclude primarily metal-frame seats, office furniture, powered/reclining mechanisms, upholstered seating, integrated swings, built-in/public-infrastructure benches, loose components, used/refurbished furniture and rentals. Exclude permanent-shop, Internet/mail-order and other sales routes. Retail assembly, sawing, sanding, coating, repair and installation are outside this finished-goods retail method: actual occurrence requires a reviewed expanded method and complete resources before admission, not burden deletion. Customer travel, customer assembly, normal use/maintenance and eventual household disposal after final retained handover are outside; retailer-arranged delivery and accountable claims/replacements/waste remain inside. UNSD establishes the classification. Romford documents a garden-bench stall and delivery; IKEA independently illustrates the wooden outdoor-bench class. Neither proves a particular supplier relationship, current material quantity or universal specification. | unsd-624; unsd-62441; romford-furniture; ikea-benches |
| b_cohort | retail_service; retained_bench | Define the original-entitlement cohort before collection, its first receipt, final included order, actual contractual claim deadline and resolution date. Q is the number of distinct original one-bench entitlements finally fulfilled by at least one retained complete conforming bench/kit of g. A set is decomposed to individual bench entitlements; no arbitrary order count. A replacement or free compensating bench does not create Q; retain its distinct physical ID and all burdens. Each retained physical ID is assigned to exactly one final entitlement, never reused to close two entitlements. H is the actual count of retained complete conforming physical benches, so H can exceed Q. Unqualified retained units have separate state-specific outlets before completeness. A refund alone does not cancel an otherwise continuing qualified entitlement. Require Q>0; unresolved claims give an incomplete result. No seating-time or size equivalence is implied. |  |
| b_gates | all exchanges | Include actual forestry/material production, processing/drying, bench/component manufacture, finishing and factory assembly if applicable, fasteners and original packaging, capital/maintenance, utilities, emissions and waste through supplier dispatch. Include subsequent transport, off-stall storage, setup/display/sale, handling, payment, retailer-arranged last delivery, returns and responsibility-bound waste completion. Separate original M, incoming prior custody P, gross current C and outgoing T under the complete a_goods balance. The goods factor owns M plus net incoming prior P only; current service/material rows own their current resources net of exactly once outgoing custody, including actual closing stock. Do not add material/finish already in M or current storage/work already in C to goods. Original internal customer G/R are custody movements, not new manufacture. Transfers carry the exact original and accumulated custody ledger with source-row ownership. |  |
| b_source | all bounded sources | For each exact provider/owned operation, bind actual configuration, gates, component-stage-period ownership, native output D, full resource vector B and raw source hash before admission. B includes personnel/support, space, asset manufacture/maintenance/end-of-life, energy, water, actual materials and releases, idle/setup/failed activity and waste. A matching factor B/D requires D>0; a verified attributable resource vector V is used directly as V/Q, including zero-activity failures. No price-to-resource conversion. Unexpected material/energy/cleaning/intervention needs its own atomic card, collection and source ownership before complete use. A verified complete service contract need not be mechanically split; each included component is excluded from other sources. |  |
| b_ownership | freight; storage; pitch; handling; payment; electricity; corrugated; film | Freight owns actual vehicles, drivers and transport/road resources; storage owns its distinct space/handling/utility components; pitch owns stall/shelter/display fixtures and declared cleaning/support; handling owns person-time and tools excluded from pitch/storage. Payment owns disjoint terminal and remote network/computing components. Separate electricity requires meter and contract proof it is excluded from every service B. Original supplier packs belong to goods; corrugated sheet and LDPE film cards cover only additional merchant-consumed materials. Coincident use of independent assets is not duplication. |  |
| b_condition | water_uptake; water_release; all physical goods/waste | For actual wooden bench/pack configuration and exposure history, require independently validated directional water profiles under c_condition, including both uptake and release and any validated bounds; unchanged net mass cannot establish two zeros. Article-to-pack movement is internal to the chosen carrier. For other releases such as finish volatiles, abrasion or spills, complete an exact species/carrier/medium card and a previously reviewed applicable measurement/model contract before claiming a complete inventory. Unknown occurrence/quantity is incomplete, not zero. No new laboratory experiment or routine test occurrence is asserted. |  |
| b_waste | waste_bench; waste_corrugated; waste_film; treat_bench; treat_corrugated; treat_film | A discarded whole bench/kit is an actual composition-specific composite carrier, including its permanently attached finish/hardware; its source is not pure wood. Keep a verified intact receiver contract intact. If separated, retire the parent physical carrier once and create measured child carriers/atomic cards with conserved ownership. Waste outputs are net external physical transfers; treatment inputs own chain resources and downstream residues/emissions once. Require actual final fate, all stage resources and resolved closing waste before complete reporting; a prospective scenario is explicitly incomplete. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Market-stall retail of new complete wooden-frame garden benches | required | b_scope | foreground | retail_service |

### Process: Market-stall retail of new complete wooden-frame garden benches (`retail`)

#### Inputs

##### Product flows

###### Original new complete wooden-frame garden bench (`goods`)

Original acquired-unit equivalent under a_goods. Its exact V_goods=V_M+V_P contains original components/finish/packaging and net incoming historical custody only; all current C_k belong exclusively to current service/material rows. N is original incoming units minus disjoint actual closing/noncustomer outgoing units, not customer returns. When N>0 use exact cohort V_goods/N; when N=0 retain absolute V_goods/Q and ledger identity. No constituent or outgoing credit is added again.

- Selected flow: Original new complete wooden-frame garden bench
- Flow property / unit: Number of items / Item(s)
- Amount rule: N/Q Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight service for bench consignments (`freight`)

Closed-tour gross payload activity under c_freight, including retailer-arranged customer delivery. Source factor owns all allocated loaded/empty/failed-tour components.

- Selected flow: Road freight service for bench consignments
- Flow property / unit: Transport work / tkm
- Amount rule: A_f/Q tkm
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Dry ambient bench storage provision service (`storage`)

Actual reserved storage volume-hours under c_native/a_capital, including unused volume reserved for the cohort; source owns exact warehouse/handling/utility components excluded elsewhere. Actual heating/cooling is included only when evidenced, not assumed absent.

- Selected flow: Dry ambient bench storage provision service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_storage/Q m3*h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_space`
- Sources: 

###### Market-stall pitch and shelter provision service (`pitch`)

Actual reserved pitch area-hours, including setup/display/clearing and responsibility-bound idle; complete source includes defined shelter/display/cleaning/support components, with one owner each.

- Selected flow: Market-stall pitch and shelter provision service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_pitch/Q m2*h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_space`
- Sources: 

###### Bench retail handling labour service (`handling`)

Measured person-hours for receiving, checking kit completeness, handling, display, sale, claims and waste handoff. Includes only work-support/tools not owned by other sources, with capital/maintenance under a_capital. Does not authorize excluded assembly or finishing.

- Selected flow: Bench retail handling labour service
- Flow property / unit: Time / h
- Amount rule: A_handling/Q h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_work`
- Sources: 

###### Electronic payment processing service (`payment`)

Actual terminal occupied hours for the exact cohort/event profile; c_payment converts the disjoint terminal-plus-remote resource vector to its matching per-hour factor, preserving zero-hour absolute resources separately. Conditional on actual electronic events; cash absence needs a reconciled ledger, not an assumption.

- Selected flow: Electronic payment processing service
- Flow property / unit: Time / h
- Amount rule: A_pay/Q h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: 

###### Electricity, low voltage (`electricity`)

Nonoverlapping calibrated meter difference attributed under a_pool only for loads excluded from every source B; include startup/standby and declared grid losses/source mix. Missing meter/source is incomplete, not rated-power substitution.

- Selected flow: Electricity, low voltage
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q kWh
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: 

###### Corrugated paperboard protective sheet (`corrugated`)

Additional merchant-consumed corrugated protection under c_native, actual grade/adhesive/coating declared. Original factory packaging manufacture stays in goods. Consumer-retained protection is not retail waste.

- Selected flow: Corrugated paperboard protective sheet
- Flow property / unit: Mass / kg
- Amount rule: P_corrugated/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pack`
- Sources: 

###### Low-density polyethylene protective wrapping film (`film`)

Additional consumed LDPE film only when its actual polymer identity is evidenced; other polymers require their own atomic cards. Apply c_native without original-pack or reuse-manufacture duplication.

- Selected flow: Low-density polyethylene protective wrapping film
- Flow property / unit: Mass / kg
- Amount rule: P_film/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pack`
- Sources: 

###### Complete-chain treatment of discarded wooden-frame bench (`treat_bench`)

Exact composition/state receiver-chain contract for a complete bench or complete kit carrier. Native kg is unique first entry, not every dispatch; c_waste governs full-chain/failed-stage ownership. No original manufacture in the treatment factor.

- Selected flow: Complete-chain treatment of discarded wooden-frame bench
- Flow property / unit: Mass / kg
- Amount rule: E_bench/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Complete-chain treatment of waste corrugated paperboard (`treat_corrugated`)

Unique first-entry kg of actual separated corrugated waste; exact receiver/state/chain under c_waste, excluding bench carrier and contained-paper duplication.

- Selected flow: Complete-chain treatment of waste corrugated paperboard
- Flow property / unit: Mass / kg
- Amount rule: E_corrugated/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Complete-chain treatment of waste LDPE wrapping film (`treat_film`)

Unique first-entry kg of actual identified LDPE waste with complete receiver-chain resource source under c_waste.

- Selected flow: Complete-chain treatment of waste LDPE wrapping film
- Flow property / unit: Mass / kg
- Amount rule: E_film/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

##### Waste flows

##### Elementary flows

###### Water vapour, from air (`water_uptake`)

Cumulative directional external water from actual ambient air entering the exact bench/pack carrier under c_condition; separate from release and provider-owned intervals.

- Selected flow: Water vapour, from air
- Flow property / unit: Mass / kg
- Amount rule: U/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_condition`
- Sources: 

#### Outputs

##### Product flows

###### Market-stall retail of new complete wooden-frame garden benches (`retail_service`)

One fulfilled original one-bench entitlement under b_cohort/c_reference. Includes goods and responsible retail resources, not an equal-use-life service.

- Selected flow: Market-stall retail of new complete wooden-frame garden benches
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Retained complete wooden-frame garden bench (`retained_bench`)

Actual qualified physical companion benches/complete kits retained under the entitlements; H includes retained conforming free compensation. It is not independently allocated or charged again on use of the goods-inclusive service.

- Selected flow: Retained complete wooden-frame garden bench
- Flow property / unit: Number of items / Item(s)
- Amount rule: H/Q Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

##### Waste flows

###### Discarded complete wooden-frame garden bench (`waste_bench`)

Net external actual-state carrier mass dispatch minus receiver return under c_waste, not generation J. Actual finish/hardware included; damaged complete bench/kit can stay one verified carrier. Separated children retire it and require own cards.

- Selected flow: Discarded complete wooden-frame garden bench
- Flow property / unit: Mass / kg
- Amount rule: W_bench/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Waste corrugated paperboard (`waste_corrugated`)

Net external separated corrugated waste mass under c_waste; includes original and added packaging when actually discarded, not consumer-retained material.

- Selected flow: Waste corrugated paperboard
- Flow property / unit: Mass / kg
- Amount rule: W_corrugated/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Waste LDPE wrapping film (`waste_film`)

Net external independently identified LDPE waste under c_waste; do not assume every transparent film is LDPE.

- Selected flow: Waste LDPE wrapping film
- Flow property / unit: Mass / kg
- Amount rule: W_film/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

###### Water vapour, to air (`water_release`)

Cumulative directional external release to actual ambient air under c_condition, not net loss, not duplicated with the exact provider/treatment source.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: E/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_condition`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all resource pools | For each disjoint resource pool, first trace all beneficiaries direct slices V_direct,j. R=B-sum_all V_direct,j; V_target=V_direct,target+R*d_target/sum_all d_j. Require R>=0, positive complete denominator and shares summing to one. A wholly shared B may use B*d/sum_all d. Already attributed V is not allocated again. Residual personnel uses measured task person-seconds; space utilities use reserved area-hours; independent storage uses reserved volume-hours; tooling operations use asset-use hours. Include failures, setup and idle in full B, redistributed over all actual beneficiaries. Physical native activity A and resource vector V are different quantities. For each component remove direct resource slices together with only their independently measured same-component covered physical demand, d_remaining=d_total-d_covered. Fully covered scopes are excluded from residual demand, partial direct scopes retain unmatched work/capacity, and directly metered work still using separate shared base/capital keeps its separate driver. The residual d_target/sum_all d_j always uses these remaining drivers over all beneficiaries, including responsible failed/idle capacity. Burden amount or cost share cannot establish covered native demand. Positive residual with unknown/zero remaining denominator remains absolute and incomplete. |  |
| a_capital | pitch; storage; handling; payment; freight | Allocate each physically distinct complete capital vector K (manufacture and final treatment) over actual all-beneficiary lifetime driver L: stall/shelter by reserved m2*h, warehouse by reserved m3*h, display/fitting/handling tools by actual asset-use h, vehicle by vehicle-km including empty legs. V_K,target=K*d_target/L. Full K retains unreserved vacancy and idle; do not multiply by utilization or use available capacity against occupied target activity. All shares must exhaust K. Unfinished life uses measured-to-date plus documented remaining-use forecast with uncertainty and true-up. Maintenance uses all-beneficiary native driver over its own coverage interval, not a lifetime denominator unless truly lifetime. Remote components follow c_payment. |  |
| a_goods | goods; all current input resource rows; stock transfers | Use four disjoint ledgers per original unit u and current resource row k. I is opening stock, purchases and external incoming transfers, each original once; O is the disjoint union of actual closing stock and noncustomer outgoing transfers. Same-cohort customer G/R do not enter I or O. M_u is original manufacture/finish/initial-packaging vector; P_u,k is custody already accumulated before this study-period entry, excluding M_u; C_k is gross current-period resource vector attributed to all units in this managed ledger under a_pool and specific rules, including those later in O and accountable failures/losses. Carry immutable M_u and traceable P_u,k; measure current C_u,k using actual unit/consignment reservation, work or other native driver, with all beneficiaries including O. Allocate residual current resources by the same applicable a_pool/specific driver; unrecoverable losses and failed activity remain with their accountable cohort, never disappear. N=count(I)-count(O). V_M=sum_I M_u-sum_O M_u; V_P=sum_I,sum_k P_u,k-sum_O,sum_k P_u,k; V_goods=V_M+V_P. Only the goods row owns V_goods: it includes incoming historical custody net of outgoing historical custody and excludes every C_k. Each current row k owns V_k=C_k-sum_O C_u,k, including storage, pitch, handling, freight, payment, electricity, additional packaging and treatment as actually applicable. Outgoing transfer/closing record carries T_u=M_u+sum_k(P_u,k+C_u,k); receiver brings this into its next M/P ledger once, with manifest and source-row hashes. Complete reconciliation is V_total=V_goods+sum_k V_k=sum_I(M_u+sum_k P_u,k)+sum_k C_k-sum_O T_u. Physical stock, native service activity and directional water quantities remain separately measured; a resource-vector transfer is not a fictitious physical reversal or negative emission. Losses/rejects/waste retained in responsibility stay charged. N/Q uses exact V_goods/N only when N>0; N=0 with nonzero V_goods retains the absolute vector V_goods/Q with its ledger identity, never invented units. Likewise zero A_k with nonzero V_k retains absolute V_k/Q. Every resource component appears in one owned row and only one normalization path; no additional transfer-credit row is added. Negative or inconsistent N or unexplained vector credit requires reconciliation before completion. |  |
| a_upstream | goods; all material sources | Source admission requires actual route subdivision and direct attribution first. Every remaining upstream joint-output stage must have an existing independently reviewed stage method contract fixing its common gate, all products/co-products/wastes, resource pools, property/unit basis, measured driver and denominator, formula and durable decision reference. Do not inherit an unspecified supplier allocation or choose it later in modelling. A dry-mass driver requires existing exact-component original water/dry-mass records under an independently reviewed measurement protocol, conditioning/calibration and sample uncertainty, with w defined on wet basis and m_dry=m_wet*(1-w); otherwise that source is incomplete. No default wood moisture/density/carbon fraction or credit for future carbon storage/recycling is introduced. This candidate PCR operationalizes GHG Product chapter 9: after subdivision/direct attribution, a physical basis must have independently reviewed source-specific resource/output causality, complete actual all-output quantity/state/function and formula applicable to the source conditions, fixed consistently for every output/purchaser/version. A dry-mass measurement alone does not establish that basis; chemically/functionally dissimilar wood/co-product pools cannot automatically share dry mass. Where the remaining inseparable pool intrinsically cannot establish or use a representative physical basis, the fixed method is economic allocation of the entire common residual, X_j=Direct_j+R*q_j*p_j/sum_all(q*p). q_j is independently measured useful common-gate output; p_j is the matched twelve-month production-year quantity-weighted net common-gate value, with currency/base date and evidenced downstream-cost deductions if later-market values are used. All useful outputs and original finished stock participate; direct operations remain separate but do not remove common-pool beneficiaries. Waste/disposal fees and hypothetical avoided products have no denominator value or credit. Missing obtainable physical data, quantities or reliable values remains instance evidence missing, not fallback permission. Source engineer/custodian and independent reviewer bind primary causal/inapplicability evidence, the one method, validity dates and complete all-output closure before source admission, with no supplier-selected menu or new PCR required for these fixed branches. For every branch reconcile V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage with disjoint original finished/WIP/other-transfer sets at matched actual gate/state/source version; only positive independently measured actual same-output D_dispatch_stage divides this vector. At final bench dispatch D is the count of those same complete dispatched original units, not total production or Q. Precommitted campaign failures/rework/setup, all-zero useful-output absolute responsibility and all original stock/source corrections are retained; no full production vector/smaller dispatch denominator or current-wet-mass stock estimate. At every economic gate all actual useful-output q_j are nonnegative and their verified same-gate values are nonnegative; keep genuinely zero-priced useful outputs explicitly in the output/value register, with their actual zero share rather than omitting their identity or stock. Negative-price disposal is classified with its actual waste/treatment responsibility, never a useful-output credit or negative denominator; an unresolved negative value remains a classification/valuation gap. R=0 retains direct vectors without forming an economic fraction. If R>0 and the complete matched total gate value is nonpositive or unknown, retain absolute common-pool responsibility and incomplete allocation; do not invent prices, equal shares, drop outputs or switch method. | ghg-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | goods; retail_service; retained_bench | Primary record | original_unit/parent/child/entitlement/replacement IDs; g; BOM/complete-kit list; dates; I with mutually exclusive incoming subcategories; O with mutually exclusive closing/noncustomer outgoing subcategories; the same original ID may occur in both I and O; distinct physical G/R events; acceptance/retention; refunds; claim closure; M_u original vector; P_u,k prior-custody vector; C_k gross current and C_u,k per-original native-driver allocation; T_u outgoing/closing manifest; source-row hashes; all-beneficiary drivers including outgoing units; measured net/gross kg | Merchant scans/counts each original and verifies complete-kit checklist at every physical event; uses calibrated scales, measured tare and signed acceptance/receipts. Capture entitlement/refund separately. At each entry, obtain source-owner-separated M and P, not an inseparable factor that may include current C. Current service owners tag each actual unit/consignment and all beneficiary drivers; merchant reconciles their gross C and individual C_u,k to the full managed ledger including closing/outgoing units. At every closing/noncustomer outgoing handoff, issue signed T_u with original/source-row IDs, hashes, M/P/C subdivisions and receiver acknowledgement; reconcile outgoing debit against receiving inventory once. Check the a_goods full vector equation and cp_stock physical counts independently; rejected-held status never removes stock. Missing prior/current allocation or receiver transfer evidence is incomplete, not zero or an assumed credit. | Item(s); kg | Every receipt, dispatch, return, transfer and closure | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_sources | retail | all input sources | Primary record | provider; actual gate/configuration/component/stage/interval; source hash; native D/unit; full B; direct slices; all beneficiary drivers; capital/lifetime/maintenance forecast; upstream reviewed stage contract; completeness gaps; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; stage_common_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Merchant verifier obtains full original supplier/owned-operation inventories and resource/asset contracts before source admission; source owner reconciles B/D against calibrated records and all users. Apply b_source/a_pool/a_capital/a_upstream/c_payment, checking actual component inclusion and source uncertainty. Missing methods or resource coverage cannot be replaced with fees or unstated defaults. | declared native units | Each source/configuration/interval or lifetime-evidence change | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_freight | retail | freight | Primary record | tour/leg/consignment/unit IDs; loaded/empty/failed route; signed gross kg; GPS/odometer km; all clients including stock transferees; vehicle lifetime/maintenance km; road segment capital K_s, actual all-user lifetime vehicle-km L_s, tour vehicle-km v_tour,s, lifetime/forecast uncertainty; disjoint non-wear maintenance interval all-user vehicle-km; exact reviewed wear-maintenance contract with axle loads/classes/counts, function/reference/units, segment/layer/intervention, validity interval and all-user equivalent-axle-km; B/direct/all_A; C_f; outgoing C_u,freight; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | Carrier weighs actual gross consignment payload and logs every leg including last delivery, returns and empty movement; reconcile odometer/GPS, manifests and all clients. Source owner supplies full vehicle/driver vectors, separate road capital and maintenance source components and their own all-user denominators before building B. Verify capital actual lifetime vehicle-km without axle weights; verify maintenance class/load/function/reference/units and all-user interval coverage against the independently reviewed wear contract only when applicable. No invented load exponent. Preserve forecast/calibration/source uncertainty and all empty legs. Merchant then reconciles C_f and outgoing per-unit freight custody under a_goods. Missing distance, complete capital driver or maintenance basis is incomplete, not an unreviewed proxy. Before the source period and at every actual loading/configuration change, carrier/source engineer and merchant verifier certify usable capacity, geometry/reservations, full-load controlling ratios and paired remaining component demand; preserve all coherent scenarios if co-limited and reconcile every beneficiary vector and outgoing custody. | kg; km; tkm; m3; dimensionless capacity ratio | Every closed tour and physical leg | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_space | retail | storage; pitch | Primary record | site/space owner; reserved length/width/height; start/end timestamps; all-beneficiary reservations; unused reserved space; component asset register; lifetime/maintenance drivers; source ownership; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to | Measure actual reserved pitch footprint m2 and storage envelope m3 with calibrated dimensions; integrate each nonoverlapping reservation interval in h. Owner records setup/idle, changes, all users and full asset life/forecasts under a_capital; verify separate gates and utilities. Never infer storage from sales revenue or nominal bench size. | m2*h; m3*h | Every reservation/change, session and asset revision | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_work | retail | handling | Primary record | person/task/component ID; start/end; setup/idle/failed claims; all users; tool use/lifetime/maintenance; source exclusions; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to | Merchant records actual person-task minutes by timestamp logs and reconciles shift roster; divide by60 for person-hours. Tool owner records actual use and lifetime drivers, direct slices and exclusions. Include failed work; distinguish own tools from pitch/storage components. | min; h | Every task and shift including claims | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_payment | retail | payment | Primary record | terminal_ID; occupied start/end h; event_ID/type/configuration/result; all matching event counts; remote B; CPU/RAM/network/other hardware BOM and lifetime/interval drivers; meters; idle; source hash; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; target_request_IDs; target_component_counters; C_remote_target | Payment provider exports typed timestamped authorization/capture/refund/failure logs and actual physical component records; merchant reconciles payment and claims ledgers without fee conversion. Apply c_payment with complete event/native-hour numerator reconciliation and only disjoint component sources. Cash-only absence requires all-period ledger and equipment inspection. | h; Item(s) | Every event and component source interval | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_energy | retail | electricity | Primary record | meter/component ID; calibrated start/end kWh; interval; all users/direct slices; grid source and exclusions; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to | Operations owner reads dedicated calibrated meter at each actual interval boundary and reconciles the bill and component inclusion map. Difference is native kWh; allocate only residual shared pool under a_pool. Missing meter or validated source stays incomplete. | kWh | Each session and standby interval | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_pack | retail | corrugated; film | Primary record | material/grade/lot/polymer evidence; original vs added pack ID; opening/receipts/closing/unused transfers; net mass/tare; reuse and customer retained quantities | Merchant weighs each actual material lot or individually tracked item using calibrated balance, records measured tare and reconciles material stock under c_native. Repeat use of original packaging creates no new manufacture. No default thickness/density conversion; identify adhesives/coatings and other actual materials before admission. | kg | Every lot, issue, return, transfer and disposal | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_waste | retail | all waste and treatment cards | Primary record | carrier/parent/child IDs; actual composition/state; W0/J/inward/R/transform_in/U/G/W1/parent_retirement/E; unique chain entry; stage acceptance/failure/final fate; receiver and source B/D; carrier_state_compatibility; W_out; W_in; exact_inward_outward_IDs | Waste owner weighs each actual carrier at generation and every handoff on calibrated scales, distinguishes packaging tare, and obtains signed receiver/stage records through final fate. Reconcile c_waste by material/parent-child lineage and actual condition. Existing validated directional sources supply relevant external transfers; missing transfer/fate evidence remains incomplete. Intact verified composite contract need not be split. | kg | Every generation, handoff, transformation and completion | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |
| cp_condition | retail | water_uptake; water_release | Primary record | carrier/episode ID; wood/finish/pack BOM; initial/final state; actual RH/temperature/time history; method/profile/version/hash; cumulative U_e/E_e kg; n_e; bounds/covariance; coverage and provider ownership | Merchant records actual carrier exposure changes; source custodian supplies already reviewed/validated independent-direction original records and exact cumulative native output. Verifier matches complete histories, method scope and uncertainty under c_condition, without resetting state or multiplying time again. For other actual releases a separately reviewed species/medium method and atomic card is required before completion; do not invent an operating experiment. | kg | Every exposure/condition change through responsible custody | Complete cohort and associated source intervals/capital life | Named actual sites, merchant and providers | per reference flow | Named owner, calibration, original hashes, all-user coverage, reconciliation and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service; retained_bench | Q counts resolved distinct original one-bench entitlements under b_cohort; H counts all retained complete conforming physical benches linked to them. Service=Q/Q=1 Item(s); physical companion=H/Q Item(s), not automatically one. Refund, original/replacement ID, acceptance and physical retention remain separate fields. | entitlement_ID; original_and_replacement_ID; accepted_state; retained_state; claim_closure | Q; H; 1 Item(s); H/Q Item(s) |  |
| c_stock | goods; retained_bench | Merchant physical unit ledger: opening+new_receipts+external_transfer_in+customer_R=gross_customer_G+closing+other_transfer_out+physical_waste+physical_test+physical_loss. The RHS bins are mutually exclusive; rejected-but-held goods remain closing. Whole kits use original parent IDs and verified complete-part lists; separation retires parent and starts child ledgers without counting children as complete benches. Reconcile parallel actual-state material/pack masses with independent external uptake/release and transformations under c_condition/c_waste; original count tokens and burden vectors do not change with moisture. Internal G/R cancel at complete cohort level. | opening; new_receipts; transfer_in; G; R; closing; transfer_out; waste; test; loss; parent_child; actual_mass; U; E | physical_count_and_material_balance; I; O; N; original_vector_ownership |  |
| c_native | all input cards | Collect target native A_i independently; never fix it to Q. Construct gross current resource vector C_i component by component under a_pool or the specific rule; their target is the full managed unit ledger including outgoing/closing stocks. Before normalization apply a_goods once: V_i=C_i-sum_O C_u,i. Specific rules that call their intermediate vector V_i must treat it as gross C_i until this transfer step; the original goods row instead uses V_M+V_P. Keep measured native A_i unchanged, use the resulting exact net V_i/A_i factor, and never apply a second transfer credit. For A_i>0 the exact cohort source factor is F_i=V_i/A_i; card A_i/Q times F_i equals V_i/Q. A pre-existing B_i/D_i factor is admissible only for an evidenced homogeneous matching service pool with full B_i over all matching native output D_i; then construct gross C_i=(B_i/D_i)*A_i with no further target fraction, followed by the mandatory single a_goods netting step V_i=C_i-sum_O C_u,i before normalization. A target-attributed B_i must never be divided by an all-user D_i and multiplied by target A_i again. An already-attributed vector is used directly as V_i/Q only after evidence shows that its a_goods outgoing-custody netting is complete; otherwise it is gross C_i and must first undergo that step. Zero-activity incurred V_i is retained absolutely. Each resource result is normalized once; never apply both the activity-factor and absolute-vector routes. Specific c_freight/c_payment/c_waste override only their native component construction/conversion, never the mandatory exactly-once a_goods ownership and outgoing-custody netting. If a specific rule has already completed that netting, preserve its evidence and do not repeat it. Convert g/1000 to kg, minutes/60 to h, gross kg*km/1000 to tkm; no nominal mass/density or fee conversion. Added packing P=opening+external receipts-closing-disjoint unused outgoing; consumer-retained packing is consumed P, not waste. Homogeneous provider-factor admission additionally requires independent evidence that the same native activity represents equal relevant component work/capacity across every source beneficiary within the declared configuration, state and period. A matching label/event type is insufficient; otherwise construct target gross C_i from actual component attribution and apply the existing exactly-once outgoing C_u,i netting before V_i/A_i. This does not alter M/P/C ownership or measured native quantities. | A_i; B_i; D_i; C_i; O; C_u_i; outgoing_netting_evidence; V_M; V_P; V_i; Q; native_unit; packaging_stock; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; stage_common_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs | C_i=(B_i/D_i)*A_i where matching factor applies; V_i=C_i-sum_O C_u_i for current resources; V_goods=V_M+V_P; A_i/Q; V_i/Q; P |  |
| c_freight | freight | Fix a closed tour including supplier/stall/storage/customer deliveries, return, failed, empty and positioning legs. A_f=sum_target(gross_payload_kg*loaded_km)/1000; collect all consignments including other clients. Build the entire actual tour resource vector B before consignment allocation. Vehicle capital uses full all-user lifetime vehicle-km and vehicle maintenance its own interval vehicle-km. For each road segment s, separate complete construction/capital K_s from maintenance components. Capital attribution is K_s*v_tour,s/L_s where v_tour,s is actual tour vehicle-km on s including empty legs and L_s is total all-user vehicle-km over the same segment capital lifetime, all vehicle classes counted as actual vehicles without axle weighting. Full capital, idle capacity, measured-to-date plus documented remaining-use forecast/uncertainty/true-up follow a_capital; no capacity denominator or utilization discount. Non-wear maintenance uses all-user vehicle-km of its own coverage interval. A wear-dependent pavement maintenance component may instead use an independently reviewed exact applicable axle-equivalence contract: actual axle loads/classes/counts, equivalence function and reference/units, segment/layer/intervention, validity interval and all-user equivalent-axle-km denominator must match its complete component vector; tour numerator uses the same function and units for loaded and empty legs. No assumed exponent or extension of a wear model to capital. Missing capital lifetime driver or validated maintenance contract is incomplete. Keep capital and each maintenance component disjoint. Only after full B is built set R=B-sum_all direct; C_f=direct_target+R*d_capacity_target/sum_all d_capacity_j, using the fixed capacity-normalized remaining-demand method below. Full measured A_f remains native tkm and is not replaced by d_capacity. Apply a_goods outgoing-current custody once to C_f to obtain V_f; for no outgoing allocation V_f=C_f. Use exact V_f/A_f with A_f/Q, or V_f/Q directly, never both. A_f=0 responsible trips retain absolute V_f/Q. Waste-chain haul owned by treatment is excluded here. GHG Product Box 9.1 supports mass or volume according to the actual limiting carriage factor; the following cross-leg algorithm is this candidate PCR policy, not an empirically validated GHG formula. Before the source period fix vehicle/load configuration, evidenced usable payload mass capacity M_cap (kg), effective reservable loading volume V_cap (m3), packing/stacking restrictions and measurement uncertainty; verify applicability at every loading/configuration change. Retain every beneficiary actual gross carried m_jl and nonoverlapping effective occupied/reserved v_jl on each loaded leg l, including justified physically unavailable packing space, with owner and original reservation records; no generic density or nominal bench envelope substitutes. Compute full-load utilization r_m,l=sum_j m_jl/M_cap,l and r_v,l=sum_j v_jl/V_cap,l before any direct-resource removal. If their uncertainty intervals distinguish the larger ratio, that ratio fixes the leg limiting dimension, including underfilled legs; it is never selected by the lower result. For a mass-controlled leg define d_jl=(m_remaining,jl/M_cap,l)*km_l; for a volume-controlled leg define d_jl=(v_remaining,jl/V_cap,l)*km_l. Covered mass/volume must be independently evidenced for that same component/direct-covered cargo-work scope; partial direct attribution subtracts only its matched covered work, full coverage leaves no residual work, and separately shared vehicle/base capacity retains its own still-used driver. Do not infer covered work from burden/cost shares or change the original full-load constraint after removing direct slices. Sum d_capacity_j=sum_l d_jl: both branches are capacity-normalized km, so never add kg*km and m3*km. Empty legs contribute actual resources to the fixed closed tour but no fictitious payload driver. Both constraints simultaneously binding or not distinguishable within uncertainty require both complete mass- and volume-controlled allocations for each affected leg: if every beneficiary fraction agrees, use that common share; otherwise preserve the finite set of consistent all-beneficiary leg scenarios and its result bounds as the fixed constraint-uncertainty output. Each scenario uses one identical leg constraint for all beneficiaries and satisfies component sum C=B; no purchaser chooses an endpoint, no arbitrary 50/50 mix and no unique scalar is claimed from unresolved constraint effects. Known underfilled capacity alone is not missing data; missing capacities, reservations, coverage or a load configuration not represented by mass/volume records is an explicit instance-evidence gap. Incompatible/overlapping capacity or load records require reconciliation, not invented utilization. A zero-loaded responsible tour retains its existing absolute vector/ownership rule. Apply a_goods outgoing-custody netting exactly once to each complete scenario before the unchanged V_f/A_f conversion; propagate joint bounds and retain source version/period across all purchasers. Every scenario is one complete tour-wide assignment, with common source/measurement covariance and correlations across legs, outputs and beneficiaries retained. Do not assemble per-product or per-leg favourable endpoints from different scenarios as though they formed one feasible allocation. Two complete constraint scenarios require complete measurements for both; ordinary missing observations are not scenario uncertainty. | tour; consignment; gross_kg; loaded_empty_km; vehicle_lifetime_km; K_s; L_s; v_tour_s; road_capital_lifetime; maintenance_interval; reviewed_wear_contract; B; direct; all_A_j; C_f; outgoing_C_u_f; Q; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | A_f/Q tkm; V_f/Q | ghg-product-allocation |
| c_payment | payment | Keep terminal and remote vectors disjoint. Terminal lifetime capital uses actual all-beneficiary occupied h with full idle redistributed; operation uses metered interval energy and actual occupied h under a_pool. For remote network capital use all-user lifetime transmitted bytes; period network energy uses all-user interval bytes. Partition server hardware once by evidenced BOM: CPU capital/all-user lifetime core-seconds, RAM capital/all-user lifetime reserved GB-seconds, other hardware capital/all-user lifetime reserved server-hours. No unlike-unit addition or whole-server repetition. Submeter operating components; indivisible residual power/cooling uses actual all-user interval server-hours. Preserve full idle, forecasts and true-up. For each actual target authorization/capture/refund/failure request ID, directly trace or physically allocate its component counters/resources with the prescribed CPU/RAM/server/network drivers, then sum only those target components as C_remote_target. Target remote=C_remote_target; n_e and B_e for the whole provider are reconciliation diagnostics, not a provider-average event factor or a second target-count share. Same event-type labels alone do not prove equal CPU/memory/network/server workloads. V_pay=terminal_target+remote_target. For actual target terminal h A_pay>0, exact source factor=V_pay/A_pay and card=A_pay/Q; otherwise retain attributable V_pay/Q separately, no invented hours. Missing source/component/denominator is incomplete. | terminal_h; terminal_energy; BOM; lifetime_drivers; all_user_interval_drivers; event_type; n_e; n_target_e; B_e; Q; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; target_component_C; target_native_A; source_version_valid_from_to; target_request_IDs; target_component_counters; C_remote_target | A_pay/Q h; V_pay/Q |  |
| c_waste | waste_bench; waste_corrugated; waste_film; treat_bench; treat_corrugated; treat_film | For each exact carrier/material ledger: W0+J+external_in+receiver_R+transform_in+uptake=dispatch_G+W1+transform_out_parent_retirement+release. Keep transformation parent/child lineage and independently measured external species; neither changing moisture nor child formation creates another original whole-carrier burden. W=dispatch_G-receiver_R is net external carrier output, distinct from generation J. E_chain is unique first-entry kg into the exact verified whole chain, not each redispatch. Charge E_chain*(B_chain/D_chain)/Q once, plus actual failed/partial vectors only when excluded from that factor. Otherwise use disjoint actual stage vectors/Q. Require observed final fate and reconciled closing stock; unresolved fate remains incomplete. Preserve source-owned gas/liquid/residue outputs within the chain, not again at retail. Net dispatch_G-receiver_R is valid only for identical verified carrier/configuration/state/unit and boundary. Incompatible returned composition/state uses separate actual outward/inward instances. A compatible negative net requires an exact inward waste card, not a negative output: W_out=max(dispatch_G-receiver_R,0), W_in=max(receiver_R-dispatch_G,0), each divided by Q. Preserve gross events, transformations and all original first-entry E_chain/resource ownership; no treatment is inferred from net direction. | W0; J; external_in; receiver_R; transform_in; U; dispatch_G; W1; parent_retirement; E; E_chain; B_chain; D_chain; stage_vectors; final_fate; Q; carrier_state_compatibility; W_out; W_in; exact_inward_outward_IDs | W/Q kg; E_chain/Q kg; actual_treatment_vectors/Q; waste_balance |  |
| c_condition | water_uptake; water_release | Admit only an existing independently reviewed and validated source giving separate cumulative U_e and E_e in kg per one exact bench/pack carrier for its complete exposure episode e, with initial/final state, wood/finish/pack configuration, temperature/RH/time sequence, method/version/raw evidence, calibration, directional validation, bounds and covariance. Net wet-mass change, stable mass or unqualified permeance is insufficient. Assign every responsible carrier to nonoverlapping episodes matching complete state/history coverage; no duration scaling or reset of moisture history. U=sum_e n_e*U_e; E=sum_e n_e*E_e for evidenced equivalent carriers, otherwise n_e=1. Values are already cumulative: no extra time/area/thickness multiplier. Propagate validated bounds and shared-source covariance; bounds are estimates, not measured points. Cover held goods/returns/waste but exclude intervals owned by provider/test/treatment sources. Whole carrier and separate components cannot overlap. Missing valid profile/bound is incomplete, not zero. Any actual commissioning first requires a separately reviewed exact method and full run-specific resource/atomic ownership contract; do not invent tests or extrapolate test-owned exchanges to the same specimens. | carrier_ID; episode_ID; configuration; initial_final_state; exposure_history; reviewed_profile_hash; n_e; U_e; E_e; bounds; covariance; ownership; Q | U/Q kg; E/Q kg; directional_uncertainty |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all concrete exchanges | Concrete flow UUIDs are unbound. Before asserting identity obtain the official direct response, raw bytes and hash-bound receipt; verify exact object/state/configuration, direction/type, reference property/unit and compartment, status and official EN/ZH names. Historical Count/Item(s) support does not bind the bench/service or establish current remote availability. | Original records, reconciliation and completeness ledger |
| q_measure | all protocols | Named merchant and source owners retain raw units, calibrated instrument range/resolution, timestamps, uncertainty, complete coverage and signed reconciliation. Propagate measurement/sampling/source/lifetime uncertainty and shared-source covariance. Missing source, quantity, method, final fate or identity is explicit and blocks complete implementation; no invented tolerances/ranges or defaults. | Original records, reconciliation and completeness ledger |
| q_absence | conditional exchanges | Confirm actual occurrence/nonoccurrence using full-period stock/asset/contract/meter inspection plus source coverage. For environmental transfer, use independently validated configuration/condition-specific bounds or complete applicable measurement evidence; absence of invoice/incident alone is insufficient. Additional actual objects require exact cards and methods before complete use. | Original records, reconciliation and completeness ledger |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | Require Q>0, closed original entitlements, all required qualifiers, H/physical stock and original vector reconciliation, complete native source methods and actual final waste fate. Unbound concrete flows, unsupported directional profiles and missing source allocation prevent a claim of complete dataset use. |  |
| v_dedupe | all exchanges | Check component-stage-interval ownership across goods, original/added packaging, space/tools, transport, payment and waste. Neither whole asset plus included parts, parent plus children, complete chain plus covered stages, nor original customer return manufacture may be counted twice. Native amount, resource factor and Q denominator must be compatible and normalized once. |  |
| v_projection | all rules and cards | Check actual EN/ZH objects, states, formulas, units, constraints and source/row/protocol links against the generated projection. Candidate, aligned, atomic/localized markers and finite checks do not establish scientific, regulatory or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive garden-bench stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Service modelling for declared g/gates with completed collection, identity and source conditions |
| excluded_use | Entire CPC leaf, brand gate, equal seating-life comparison, duplicate goods manufacture or uncollected default data |
| required_metadata | Actual g: intended domestic bench function, primarily wooden frame classification, species/material BOM and finish, dimensions and declared seating capacity, assembled/complete-kit state and part checklist; original unit/entitlement/lot IDs; trader and actual stall transaction; supplier-dispatch gate; sites and period/claim closure; measured masses, package BOM and exposure history; all source component ownership, native activities and allocation; delivery route; actual waste fate; identity and uncertainty. |
| required_quality_disclosure | Candidate methodology, unbound concrete identities, uncollected quantities and incomplete sources; not science/publication approval |
| update_trigger | Changes in configuration/route/contracts/source ownership, entitlement, allocation or measured evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall inclusion; no quantity defaults |
| unsd-62441 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62441 | Furniture leaf with38111/3812 exclusions; wooden-frame bench is a narrower class |
| romford-furniture | handbook | https://www.romford-market.co.uk/bluelagoonfurniture.html | Actual garden-bench stall/delivery case, not wood species or exact supplier chain |
| ikea-benches | handbook | https://www.ikea.com/gb/en/cat/outdoor-benches-47386/f/solid-wood-outdoor-benches-f-materials--50788/ | Multiple wooden outdoor-bench examples; no brand/size/price eligibility or defaults |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/direct attribution, demonstrated causal physical relationships before intrinsic nonphysical common-gate economic allocation and all-output consistency. Fixed component drivers, price window and complete-resource application are candidate PCR policy, not an empirical source model or legal approval. |

