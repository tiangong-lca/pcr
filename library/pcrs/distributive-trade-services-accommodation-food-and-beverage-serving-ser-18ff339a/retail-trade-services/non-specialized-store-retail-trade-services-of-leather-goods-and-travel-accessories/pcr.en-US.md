---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Counter retail service for textile-lined cowhide handbags

## 1. Scope and Applicability

This candidate specifies a partial incremental, cashless, walk-in counter retail service in a non-specialized store for new factory-made handbags with cut and sewn tanned cowhide body panels, a textile lining, carrying handles, an original detachable adjustable shoulder strap and zipper or snap/flap fastening. The handbag functions as a manually carried personal-effects container, without powered, heated, refrigerated or electronic functions. The complete original manufacturer sale pack includes its supplied strap, closures, internal fittings, labels and original presentation/transport packaging. Cowhide grain/split, tanning and finish/coating, colour, size, pocket/closure construction, lining fibre mixture, thread, adhesive, hardware alloy/plating, strap and packaging are measured configuration/source strata, never interchangeable material defaults. One manufacturer/model/lot-defined complete BOM and prospectively signed packaging configuration g is required per dataset pool; final accepted h=g. Other manufacturers use the same custody, source-responsibility, allocation and final-Q methods with their own actual source identities and measurements, not an example manufacturer vector. Leather-trimmed textile bags, other animal species, bonded/composition-leather bodies, unlined bags, luggage, saddlery, loose accessories, used/refurbished goods and mixed product sets are excluded. Source manufacture must cover actual tanning/finishing, panel cutting, sewing/assembly and packaging through the declared receiving gate, including actual upstream chemical/material/energy/waste burdens; retail does not itself manufacture the handbag. Longchamp L1500987001 and Lancaster Saffiano Signature527-10 are qualitative independent construction examples only: the former specifies cowhide and polyamide/polyester lining, the latter split cowhide and fabric lining. Neither supplies a complete BOM/LCI, measured study mass or store eligibility. Dimensions never establish mass, metal colour never establishes alloy, and an unspecified fabric lining never establishes fibre composition. Actual store assortment and transaction records must prove the non-specialized channel; brand websites do not prove it.

The service starts with documented custody at the store receiving gate and ends at a final-valid customer acceptance, with later acceptance history corrected. No store delivery, gift wrapping, printed receipt, repair, conditioning cream, waterproofing, re-packing, detached component sale or permanent demonstrator is included. Sampling uses photographs; no actual display asset is silently taken from stock. The allowed facility has documented absence of all stationary fuel combustion and refrigerants, including landlord systems, and uses electric resistance heating/natural ventilation. Unknown absence blocks completeness. Goods of CPC2831 and291, other292 goods and leather wholesale are excluded; this is a narrower candidate under62156, not whole-leaf coverage.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories |
| classification_refs | CPC3.0:62156; narrower; Non-specialized store retail trade services, of leather goods and travel accessories |
| covered_products | Counter retail service for new factory-made cut/sewn tanned-cowhide-body textile-lined handbags with handles, original detachable adjustable strap and zipper or snap/flap fastening; no powered/heated/refrigerated/electronic function; complete original pack |
| excluded_products | Leather-trimmed textile bags; other animal species; bonded/composition-leather or unlined bodies; luggage; saddlery; loose accessories; used/refurbished goods; mixed sets; powered/heated/refrigerated/electronic functions. Exclude store delivery, gift wrapping, printed receipt, repair, conditioning/waterproofing, repacking, detached sale and permanent demonstration; fuel/refrigerant or non-water-cleaning routes; wholesale and other CPC2831/291/292 goods. Unknown absence blocks eligibility. |
| representative_product | Longchamp L1500987001 and Lancaster Saffiano Signature527-10; qualitative examples only; actual supplier configuration g required |
| production_route | upstream actual tanning/finishing, panel cutting, sewing/assembly and original packaging via source vector; foreground ambient counter receipt, cashless sale, documented returns; partial incremental service |
| market_state | complete new functional pack; complete damaged returns separate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Counter retail service for textile-lined cowhide handbags |
| How much | 1 Item(s); Q distinct final-valid original IDs |
| How well | class eligibility; actual manufacturer/model/lot/BOM/configuration g; h=g; complete original pack; customer acceptance and event traceability |
| How long or cycle | one fixed12-month pool plus replacement late-return history; a_reference |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Counter retail service for textile-lined cowhide handbags |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | class material/construction/function; manufacturer/model/lot and complete BOM; native source A_gkr/D_gk and required n_ugk; included/excluded X; original configuration g and accepted h=g; packaging configuration; pool and correction version; acceptance and custody events; SFOT original-source responsibility; partial boundary; whole-store and landlord absence gates; support module denominators and deduplication |

Declare every qualifier in data-package metadata; a missing qualifier means incomplete definition.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | retail_service; failed_original; returned_intact; returned_damaged; handover_intact; handover_damaged; supplier_intact; supplier_damaged | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count complete original packs/service; never infer kg from count; cp_goods; c_service; c_goods. |
| m_energy | counter_ac | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain raw kWh and convert numerator by3.6MJ/kWh only; cp_power; c_power. |
| m_waste | discarded_pack | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Calibrated whole complete consignment net mass, separate count and commodity/component masses; cp_goods. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | documented original complete pack at store receiving gate |
| starting_condition_role | retail-service foreground gate with separated original background responsibility |
| product_classification_scope | CPC62156 narrower; complete original textile-lined cowhide handbag class under b_class; no whole-leaf claim |
| recursive_input_rule | No same-service recursion; failed_original uses goods vector, not retail service again |
| upstream_dataset_requirement | B_u_r from native A_gkr/D_gk and n_ugk, included X once; full actual manufacture/package/inbound; disjoint source modules and all-beneficiary allocation |
| disclosure | partial incremental boundary; unbound identities and missing support explicitly block full result |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_gate | all inventory rows | Record original pack ID, receipt lot, full configuration, supplier vector ID/version and declared gate. Vector B_u covers original goods manufacturing plus every original package and actual supplier-to-store transport segment once. Customer use and end-of-life of successful merchandise are outside this incremental service. No assumed zero burden for unsold goods. | longchamp-l1500987001; ghg-product-2011 |
| b_custody | returned_intact; returned_damaged; handover_intact; handover_damaged; supplier_intact; supplier_damaged; discarded_pack | Only these seven named physical custody/waste rows are satellite physical accounting without another goods-production vector. They retain real recipient/state and count or actual whole-carrier mass. This exception does not cover failed_original, counter_ac, retail_service or any support/treatment input. Incoming original packs are raw receipt QA, not another characterized input. Repeated custody does not create another original B_u. | ghg-product-2011 |
| b_partial | all inventory rows | This projection covers counter-meter operation, failed-original responsibility and custody/dispatch only. Mandatory completion modules are site electrical services and network/payment, complete building/fixtures/counter-device capital, water-only microfiber cleaning and whole waste-carrier transport/treatment. Rules a_support, a_assets, a_clean and a_transport fix their quantities and assembly; they remain absent from this partial projection until explicit atomic cards and bilingual sync are supplied. No full retail-service result may be claimed from this projection alone. | jrc-retail-2013 |
| b_change | all inventory rows | Every actual additional exchange or detached bag/lining/strap/hardware/packaging descendant requires a specific state/material card and actual records before completeness; retain the same original ID and B_u ownership. A damaged complete pack is not an unspecified loose-component or mixed-store-waste flow. Unknown destination/loss, source/BOM, absence or provider coverage remains unresolved, never zero. | longchamp-l1500987001; jrc-retail-2013 |
| b_class | all inventory rows | The admitted physical class is new factory-made cut/sewn tanned-cowhide-body, textile-lined handbags with handles, an original detachable adjustable strap and zipper or snap/flap closure, manually carrying personal effects without powered, heated, refrigerated or electronic functions. One actual manufacturer/model/lot/BOM/finish/lining/hardware/package configuration g per dataset; final accepted h=g. Other manufacturers/models/colours/sizes meeting this class use the same fixed methods with their own source and measurement evidence, never a copied case BOM. Exclude leather-trimmed textile, other-species/composition-leather/unlined bodies, luggage/saddlery/loose accessories/used goods/mixed sets. Ambient original-pack walk-in cashless counter service starts at documented store custody and ends at final-valid customer acceptance, with later replacement corrections. No delivery, printed receipt, gift wrap, repair, conditioning/waterproofing, repacking, detached sale or permanent demonstrator; no covert stock-to-display transfer. Store/landlord fuel combustion and refrigerants must be evidenced absent; electric resistance heating/natural ventilation only. Actual retail assortment proves non-specialized channel. This is narrower than62156; original goods manufacture/use is not the reference service. | un-cpc3-62156; un-cpc3-292; longchamp-l1500987001; lancaster-52710 |
| b_native | all inventory rows | For each original-source configuration g, source module k and exchange r, retain native numerator A_gkr, native reference-output denominator D_gk, its unit/gate/period and actual required native output n_ugk per original u. Restore B_u_r=sum_k(A_gkr*n_ugk/D_gk) plus only evidenced disjoint inbound stages. A normalized x_gkr requires its original D_gk to restore A_gkr=x_gkr*D_gk first. Native kg, item, energy or area is not silently replaced by Q; item-to-mass needs measured same-configuration net mass and original packaging separate. Complete original packages include their recorded components X exactly once; add X only if a signed source boundary excludes it. Never add complete equipment/asset packages and included components in parallel. Keep distinct manufacturer/BOM/tanning/lining/hardware/pack/provider versions separate; never replace them by a single generic leather vector. Positive native source activity with zero or unknown compatible D_gk blocks normalization rather than becoming zero. | ghg-product-2011 |
| b_executed | all inventory rows | All actually executed receiving, counter, rejection, return, supplier dispatch, idle, re-entry and support activities retain their measured source numerators regardless of final acceptance, refund, recovery or SFOT ownership. A reopened intact original retains original_id and g; it does not regenerate manufacture or another service Q. Repair, conditioning, repacking or detached-component sale remains excluded, not made eligible merely by adding a flow card. Already incurred rejected/outside-route activities are retained in a separately disclosed nonconforming stratum and allocated to their actual beneficiaries; unknown responsibility blocks completion. Returned stock, compensation or recovered material never cancels executed energy, transport, cleaning, maintenance or treatment, and no avoided-production/disposal credit is assumed. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Counter retail | required | all pool activity for the specified configuration | reference_process | 1 Item(s) retail_service |

### Process: Counter retail (`retail`)

#### Inputs

##### Product flows

###### Complete original retail pack of a textile-lined cowhide handbag at store receiving gate (`failed_original`)

One actual configuration/source stratum of complete original handbag-and-pack at the receiving gate; link only F-owned B_u_r restored under b_native/c_native once, with measured n_ugk and signed included X. Physical receipts remain raw QA; no generic example-manufacturer flow binds another configuration.

- Selected flow: Complete original retail pack of a textile-lined cowhide handbag at store receiving gate
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_F / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

###### Alternating current (`counter_ac`)

Counter circuit measured over the entire raw period; if shared, E_counter is its target-attributed kWh after disjoint active/fixed allocation across all beneficiaries under a_all_beneficiaries/c_power. Supplier background and actual voltage/geography remain required.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * E_counter / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `jrc-retail-2013`

###### Complete functional textile-lined cowhide handbag original retail pack returned by customer (`returned_intact`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete functional textile-lined cowhide handbag original retail pack returned by customer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: R_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

###### Complete damaged textile-lined cowhide handbag original retail pack returned by customer (`returned_damaged`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete damaged textile-lined cowhide handbag original retail pack returned by customer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: R_d / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

#### Outputs

##### Product flows

###### Counter retail service for textile-lined cowhide handbags (`retail_service`)

One final-valid accepted service for one complete original admitted handbag pack in configuration h=g; Q counts distinct original IDs, not gross handovers, handles or included components. Reference and selected-flow name must match.

- Selected flow: Counter retail service for textile-lined cowhide handbags
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

###### Complete functional textile-lined cowhide handbag original retail pack handed to customer (`handover_intact`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete functional textile-lined cowhide handbag original retail pack handed to customer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: H_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

###### Complete damaged textile-lined cowhide handbag original retail pack held by external customer (`handover_damaged`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete damaged textile-lined cowhide handbag original retail pack held by external customer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: H_d / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

###### Complete functional textile-lined cowhide handbag original retail pack returned to supplier (`supplier_intact`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete functional textile-lined cowhide handbag original retail pack returned to supplier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: T_i / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

###### Complete damaged textile-lined cowhide handbag original retail pack returned to supplier (`supplier_damaged`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete damaged textile-lined cowhide handbag original retail pack returned to supplier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: T_d / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

##### Waste flows

###### Complete condemned textile-lined cowhide handbag original retail pack consigned as waste (`discarded_pack`)

Measured physical satellite under b_custody; recipient/state mandatory; no duplicate original vector.

- Selected flow: Complete condemned textile-lined cowhide handbag original retail pack consigned as waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: W_dispatch / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: `longchamp-l1500987001`; `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_reference | all inventory rows | Before activity, define one same-configuration12-month receiving/service pool and closing date plus return observation window; retain every failed and zero-sale period. Q is the count of distinct original IDs with exactly one final-valid qualified customer acceptance in that pool. A later revocation, including without physical return, reclassifies that ID and revises the original numerator, denominator and fates using dated replacement versions. Do not subtract revocations again from the final-valid set. A refund/discount with acceptance still valid leaves Q unchanged. Re-sale of a returned original creates no second ID or service. Q=0 makes the pool unnormalizable; carry its raw burdens into its predeclared same-configuration continuation, never delete it or switch products. | ghg-product-2011 |
| a_original | failed_original | For each received original u, mutually exclusive S/F/O/T ownership coefficients sum to1. S is final-valid sold background, F is retailer-responsible failure/loss/external retention without qualified acceptance, O is still-open stock/background and T is documented transfer to supplier or named internal asset. For whole original packs use one0/1 owner, never split the environmental vector by component mass. Sum B_u_S goes to a separately disclosed successful-merchandise module; N_F source-equivalent packs feed failed_original and each links its actual matching B_u_F exactly once. Retain separate original-source strata and actual N_F_source counts on this card; attach each distinct supplier vector only to its matching stratum, then sum compatible characterized numerators. A common SKU does not make different supplier vectors identical. O carries original versions; T retains signed continuing recipient responsibility, never vanishes. Physical supplier handover and background T are separate ledgers. An internal-asset transfer retains continuing source responsibility but remains outside the admitted retail route; it never creates qualified service Q or waives b_executed. Lost originals have F responsibility even with no waste carrier; unknown physical fate blocks completed use. Revise every historic ownership version; no raw receipt, custody output or waste descendant gets B_u again. | ghg-product-2011 |
| a_support | all inventory rows | Complete support assembly starts from disjoint original source numerators: site HVAC/lighting/security/socket electricity, network/payment provider services, cleaning, assets and waste treatment. Direct meter/subdivision precedes allocation. Parent meter subtraction is allowed only for physically included counter circuits; an independent disjoint meter is never subtracted. Split active and fixed/idle source pools with measured same-unit reconciliation. Allocate each source pool by one same-unit causal driver across all store beneficiaries: counter service active seconds, site area_m2*actual_h(m2*h), network active transaction seconds and fixed reserved_port_count*actual_h(port*h). For each disjoint source pool m use f_m=d_target_m/sum_all_b(d_b_m), with known positive same-unit denominator and all residual/unused shares assigned to the operator; all shares sum to1. If an active pool has no driver, keep it unresolved rather than invent a share. Include closed/idle/failed and unused capacity assigned to operator; never sum unlike drivers. For each external module retain source ID/version, original denominator d_m, unrounded normalized exchange x_mj and beneficiary share f_m. Restore raw compatible numerator n_mj=x_mj*d_m*f_m; if already beneficiary-attributed set f_m=1 and use driver records only as QA. Assemble each compatible exchange/property/unit numerator as X_core_j+sum disjoint external_n_mj, using source-ID/event/component exact deduplication; X_core_AC=3.6*E_counter, and the failed_original original-source strata already carry each F-owned B_u once, so no separate F vector is added. Physical custody satellites are not environmental vectors and never enter that sum. Restore any normalized core row by its original Q first, never add normalized rows to raw sources. Include the separately owned successful-merchandise module only when total product-through-retail is requested; divide by common final Q only once. Incompatible quantities stay separate. No arbitrary model choice is deferred to data producers. | jrc-retail-2013; ghg-product-2011 |
| a_assets | all inventory rows | For each actual complete building/fixtures package, shelf/cabinet, lighting/fan/heater and counter/scanner/payment/network device, fix a signed full-BOM manufacturing/installation vector with explicit package exclusions. Cover necessary objects in exactly one evidenced package or separate module. Persistent ledger holds every historical beneficiary exposure e_b and expected lifetime exposure L in the same unit: building/fixtures reserved m2*h, individual devices reserved h. Manufacturing/installation, operation, event maintenance and end-of-life are disjoint source scopes; a package containing end-of-life cannot also receive another terminal treatment vector. Current allocation is e_b/L; a new lifetime version replaces all prior allocations, never restarts manufacture. Fractions across all historical beneficiaries cannot exceed1. At actual retirement replace expected L by total actual exposure, recompute each historic beneficiary fraction e_b/L_actual, and post only new-minus-previous allocation deltas so lifetime manufacture totals exactly one source vector; terminal complete-object carrier kg follows that final responsibility fraction once, without a second manufacture fraction. Direct net terminal weighing and BOM reconstruction are exclusive; removed parts are not subtracted twice. Operation electricity is separate; actual replacement/repair components are event-specific unless signed included in the complete package. | ghg-product-2011 |
| a_clean | all inventory rows | Allowed cleaning is measured water-only reusable microfiber wiping of actual store surfaces, no detergent/solvent/cream/polish. Signed site/landlord procurement and cleaning logs must establish absence of such formulations across the pool; any presence is outside the admitted cleaning route. Retain its executed activities in a disclosed nonconforming stratum under b_executed with specific formulation/constituent and carrier records; adding cards does not establish an eligible complete result. Meter imported water W_in in kg; do not subtract internal reuse from an import meter. Use complete-cloth manufacturing and e_b/L cleaned-area m2 attribution with all historic versions as a_assets. Record actual dispensed water, whole wet spent cloth, retained wet cloth, and directly weighed whole collected cleaning liquid as disjoint final carriers. Intermediate used cloth later rinsed is a replacement state, not an additional terminal output. For each water source, imported-origin kg in retained cloth, dispatched cloth, collected liquid, evaporation and retained stock are mutually exclusive and sum to source kg; do not treat whole cloth/liquid kg as source-water kg. A separately added dry cloth is not water export. Measure whole final collected cleaning liquid by exactly one direct mode: W_liquid=gross_liquid_kg-tare_container_kg, or W_liquid=V_discharge*rho_measured using density sampled for that actual whole carrier at recorded temperature; the modes are mutually exclusive, with no water-balance reconstruction and no later evaporation/storage subtraction from the measured dispatch. Keep retained liquid/bucket residue and dispatched liquid/container residue separate; whole-container, wet-cloth and liquid terminal carriers have disjoint actual consignment IDs and no shared residue. Establish source-water-origin kg independently from water-content assays on each final carrier and source-linked opening/closing stocks, not from its whole-carrier kg; unknown other-water contribution blocks attribution. Unknown sinks or non-water cleaning block completeness. | jrc-retail-2013 |
| a_transport | all inventory rows | No retailer delivery is included. Original supplier-to-store transport is in B_u; waste collection and actual supplier-return transport are separate support sources with measured segments. For each actual segment s and beneficiary b allocate raw vehicle activity A_s by f_bs=(reserved_payload_kg_bs*actual_reserved_h_bs)/sum_b(reserved_payload_kg_bs*actual_reserved_h_bs). Record all beneficiaries, unused capacity assigned operator and empty/idle actual reserved hours; use observed distance for driving, observed stationary hours for time-based idle, never distance0 as zero activity. Empty trips require separately measured vehicle-km unless already evidenced in provider service. Provider-already-attributed consignment activity retains its allocation and uses this segment ledger only as QA. Verify each transport service source covers its actual vehicle manufacture/installation/lifetime, fuels or electricity, driving/empty/idle operation, event maintenance and end-of-life through a signed complete provider package or disjoint evidenced component sources under b_native/a_assets/a_all_beneficiaries. Keep the verified complete package intact; supplement only excluded components. Reject missing coverage and double inclusion in B_u. | jrc-retail-2013 |
| a_all_beneficiaries | all inventory rows | Shared source g and accepted configuration h remain distinct. Restore each operational source A_gr in its native denominator before attribution; for each disjoint active/standing/idle source pool use one predeclared same-unit causal exposure e_gh and f_gh=e_gh/sum_all_h(e_gh). Include all product/service beneficiaries, failed/refused/returned/re-entry activity, closed periods and operator-owned unused capacity; shares sum to1. Counter active seconds, facility reserved m2*h, network active transaction seconds and fixed port*h remain separate driver pools. Dedicated counter meter activity is restored once as X_core_AC=3.6*E_counter; a shared counter circuit uses measured active-seconds and fixed reserved-device-hours strata before this dataset E_counter is formed. Maintenance event A_mr is allocated by actual reserved device-hours e_mh across all benefited configurations, including operator unused exposure; event-specific parts X excluded from signed complete-asset sources are independent atomic components with their own source/native unit. Physical custody and event ledgers are QA, not another environmental input. No target-only denominator or second asset-life factor applies to operations/maintenance. | ghg-product-2011; jrc-retail-2013 |
| a_waste_ledger | all inventory rows | Maintain separate state-specific goods count and held-waste mass ledgers by actual carrier/consignment, plus a treatment-service ledger. For each state/material carrier K: K_close=K_open+K_gen+K_return-K_dispatch-K_to_reuse-K_loss in measured kg; J_treat is actual kg accepted by the named treatment provider with its native full service boundary. Internal condemnation changes goods to held waste without physical exit. W_dispatch=gross_kg-tare_kg is actual dispatch and is not reconstructed from K_gen nor reduced again by closing stock. Treatment follows J_treat once, not K_gen+K_dispatch; K remaining and J pending are unresolved future responsibility, not zero or presumed treatment. Lawful K_to_reuse needs actual recipient acceptance/state and continuing source ownership; no automatic environmental credit or new manufacture. Returned treatment consignments and reprocessing retain each actual activity/event once. Complete waste pack, detached constituents, wet/contaminated carriers and external transport containers must not overlap. The complete-pack card admits only its measured actual dry complete original handbag/pack carrier; changed-state carriers require exact atomic cards and completion evidence. | ghg-product-2011; jrc-retail-2013 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; returned_intact; returned_damaged; retail_service; handover_intact; handover_damaged; supplier_intact; supplier_damaged; discarded_pack | custody_event_ledger | pool_id; original_id; SKU; manufacturer; model; class_material; construction; function; g; h; tanning_finish; lining_fibres; hardware_alloy; supplier_lot; species; complete_BOM; package_configuration; original_vector_id; vector_version; receiving_gate; B_u; event_id; event_date; physical_state; recipient; acceptance_status; revocation_date; original_pool; C_open; I; R_i; R_d; H_i; H_d; T_i; T_d; D; L; C_close; Q; N_F; N_F_source; S; F; O; T; W_dispatch; K_open; K_gen; K_return; K_dispatch; K_to_reuse; K_loss; K_close; J_treat; provider_native_denominator; held_waste_state; consignment_id; recipient_acceptance; gross_kg; tare_kg; uncertainty; correction_version | Scan every movement and acceptance by immutable original/event ID at receiving/counter/returns/waste gate, including refusals, re-sales and no-return revocations. Calibrated count reconciliation and scale net consignment weighing; supplier full component/BOM and delivered-original vector audit. Investigate discrepancy rather than replace with balance-derived dispatch. | Item(s); kg | every event and closing correction | entire fixed12-month pool and all later correction versions | store and actual external recipients | per reference flow | signed supplier records; acceptance log; calibrated scale; actual carrier receipt; source ownership audit |
| cp_power | retail | counter_ac | dedicated_meter | meter_id; circuit_boundary; start_kWh; end_kWh; E_counter_raw; E_counter; E_counter_active_kWh; E_counter_fixed_kWh; e_gh; reserved_device_h; target_is_dedicated; read_dates; downtime; calibration; supply_location; voltage; provider; included_circuits; source_id; version; Q | Measure the counter/scanner/payment circuit through active, closed, failed and idle periods. Retain calibrated start/end kWh, disjoint metered active and fixed/idle pools, all-beneficiary activity seconds/reserved device-hours, dedication evidence and outage gaps; apply c_power before forming target E_counter. No nameplate energy substitution. Exclude separately metered facility circuit; include only documented counter devices. | kWh | continuous; monthly reconciliation | same full pool including idle | declared counter circuit | per reference flow | meter calibration; circuit map; supplier bill |
| cp_support | retail | failed_original; counter_ac; discarded_pack | source_module_ledger | source_id; version; source_gate; source_period; source_unit; g; h; A_gkr; D_gk; n_ugk; x_gkr; X; A_gr; e_gh; f_gh; A_mr; e_mh; component; d_m; x_mj; n_mj; external_n_mj; X_core_j; X_core_AC; E_counter; B_u; N_F_source; f_m; d_target_m; d_b_m; area_m2; actual_h; reserved_port_count; already_attributed; property; unit; beneficiary; active_pool; idle_pool; driver_unit; driver_value; all_beneficiaries; absence_evidence; asset_id; full_package_BOM; e_b; L; lifetime_version; all_historic_allocations; retirement_mass; direct_or_BOM_mode; W_in; final_water_origin_destinations; wet_cloth_mass; dry_cloth_mass; W_liquid; gross_liquid_kg; tare_container_kg; V_discharge; rho_measured; density_temperature; direct_mode; water_content_assay; source_water_origin_kg; opening_liquid; closing_liquid; retained_bucket_residue; dispatched_container_residue; carrier_consignment_id; segment_id; A_s; reserved_payload_kg_bs; actual_reserved_h_bs; empty_km; stationary_h; provider_boundary; Q | Collect actual original source numerators A_gkr and denominators D_gk, measured required n_ugk, native unit/gate/period, included/excluded component X and supplier configuration g/h evidence under b_native/c_native. Collect actual meter/provider/cleaning/weighing/asset/segment and maintenance exposure evidence under a_support/a_assets/a_clean/a_transport/a_all_beneficiaries. Establish whole-store and landlord absence of fuel/refrigerants and non-water cleaners. No source may enter two modules; unknown absence, incomplete history, provider scope or carrier identity blocks completion. | source-specific kg; MJ; h; m2; vehicle-km | each event; continuous meters; monthly pool reconciliation | entire pool and all asset history | all actual beneficiaries and operator unused capacity | per reference flow | original provider denominator; full bill/meter balance; source native numerator/denominator and included-X register; signed package boundaries; lifetime versions; no-overlap register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_service | retail_service | Q=count(distinct final-valid original_id); retain final validity at correction version, not gross sales minus twice-counted revocations; output1 per reference flow. | original_id; acceptance_status; correction_version; Q; cp_goods | 1 Item(s) | ghg-product-2011 |
| c_goods | failed_original; returned_intact; returned_damaged; handover_intact; handover_damaged; supplier_intact; supplier_damaged; discarded_pack | Use each explicit card numerator/Q once; N_F is the number of whole original packs with F ownership and matching B_u, not all received packs. W_dispatch=gross_kg-tare_kg is directly measured complete waste consignment net kg; do not add generation or apply stock corrections again. SFOT and custody checks use a_original and v_conserve without inventing physical exchanges. | N_F; N_F_source; B_u; R_i; R_d; H_i; H_d; T_i; T_d; W_dispatch; gross_kg; tare_kg; Q; cp_goods | normalized card quantities | ghg-product-2011 |
| c_power | counter_ac | E_counter_raw=end_kWh-start_kWh=E_counter_active_kWh+E_counter_fixed_kWh. For a circuit proven exclusive to this target E_counter=E_counter_raw; otherwise allocate active kWh by all-beneficiary measured active seconds and fixed/idle kWh by reserved device-hours under a_all_beneficiaries, summing the two disjoint target shares to E_counter. electricity_MJ=3.6*E_counter/Q. Convert numerator units only, apply no second f_gh to E_counter, and retain all original raw source activity across later Q/history corrections. | E_counter_raw; E_counter; E_counter_active_kWh; E_counter_fixed_kWh; e_gh; reserved_device_h; target_is_dedicated; start_kWh; end_kWh; Q; cp_power | electricity_MJ |  |
| c_completion | all inventory rows | Apply fixed a_support/a_assets/a_clean/a_transport methods: n_mj=x_mj*d_m*f_m; external_n_mj=n_mj for the disjoint external modules; final_exchange_j=(X_core_j+sum compatible disjoint external_n_mj)/Q. X_core_AC=3.6*E_counter; failed_original already links every actual F-owned B_u once, no additional F vector; exclude physical custody satellites from environmental-vector aggregation. Already attributed f_m=1; restore source denominators and replace historical versions before summing. Only explicitly declared identical exchange/property/unit records combine. | X_core_j; X_core_AC; E_counter; B_u; N_F_source; x_mj; d_m; f_m; d_target_m; d_b_m; n_mj; external_n_mj; Q; cp_support | final_exchange_j | ghg-product-2011; jrc-retail-2013 |
| c_native | failed_original | B_u_r=sum_k(A_gkr*n_ugk/D_gk); restore native sources then disjoint inbound; native conversions require measured same-configuration evidence; included X and complete packages are exclusive. Attribute matching F-owned original vectors once under a_original then divide by final Q. Positive source with zero/unknown D_gk blocks. | A_gkr; D_gk; n_ugk; x_gkr; B_u_r; X; Q; cp_support | B_u_r | ghg-product-2011 |
| c_shared | all inventory rows | f_gh=e_gh/sum_all_h(e_gh); attribute native A_gr to every actual h through disjoint active/fixed/idle pools and all beneficiaries. Maintenance uses e_mh/sum_all_h(e_mh); asset life follows historical a_assets; never multiply these shares twice. Divide by Q only once after final assembly. | A_gr; e_gh; f_gh; A_mr; e_mh; Q; cp_support | attributed_raw_numerator | ghg-product-2011; jrc-retail-2013 |
| c_waste | discarded_pack | K_close=K_open+K_gen+K_return-K_dispatch-K_to_reuse-K_loss; W_dispatch=gross_kg-tare_kg; treatment uses actual J_treat and native complete service source once. K and J are separate reconciled ledgers, not additive generation/dispatch/treatment; do not subtract stock again from measured dispatch. | K_open; K_gen; K_return; K_dispatch; K_to_reuse; K_loss; K_close; J_treat; W_dispatch; gross_kg; tare_kg; Q; cp_goods | W_dispatch | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_product | failed_original | Verify admitted physical class and actual exact manufacturer/model/lot/full BOM/pack configuration; do not use marketing composition or a different stratum. Verify cowhide species/grain or split/tanning/finish/coating, lining fibre mixture, thread/adhesive, hardware alloy/plating, strap, labels and the complete original display/transport package BOM, with actual tanning/finishing/cutting/sewing/assembly/packaging source vectors and their upstream chemicals/materials/energy/waste. Each source must match the declared receiving gate. Dimensions are not mass; metallic colour is not alloy; unknown masses are not pure cowhide; unknown fabric is not a default fibre mixture. Manufacturer examples support qualitative configuration screening only, never full BOM/LCI, store eligibility, actual study mass or legal conformity. Record every missing value and exact supplier source/version per original. | signed supplier BOM and original vector boundary |
| q_history | all inventory rows | Keep immutable events and replacement calculations with measured uncertainty, calibration, zero-output pools, late returns, all beneficiaries and supplier-background continuity; never delete adverse periods. | dated ledgers and balance exceptions |
| q_partial | all inventory rows | Mandatory unbound-row quantities/identities and support completion cannot be inferred from a finite candidate measurement check. Publish every limitation, absence gate and unfinished module. | flow receipts; module denominator/dedup register; signed absence evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_identity | all inventory rows | Each unbound row must resolve independently to an official record matching actual type, complete object/state and property/unit with original bytes and integrity-bound receipt before completed use. Historical verified property/unit support is not evidence that the specific service, goods, waste or provider flow exists. AC is point-of-use energy only; collect actual supply geography/voltage/provider and background before use. | ghg-product-2011 |
| v_conserve | all inventory rows | Reconcile total-custody count: C_close=C_open+I+R_i+R_d-H_i-H_d-T_i-T_d-D-L. H_i and H_d partition all gross customer exits, including never-accepted exits; they never overlap a separate refused-exit deduction. D is counted original packs actually dispatched as waste; condemnation is only goods-to-held-waste state change, not another exit. L is investigated physical loss with unknown recipient/state; no invented waste dispatch. Monetary adjustments and no-return acceptance revocations create no physical exit. Keep goods and held-waste substocks plus measured package/bag mass checks independently. | ghg-product-2011 |
| v_complete | all inventory rows | Pass only when Q>0; complete dated custody/SFOT and original vectors reconcile; every actual card has quantity/binding/provider evidence; zero-output periods persist; required support modules and absence gates are verified; compatible numerators and denominators deduplicate. Partial/inconclusive stays explicitly partial and cannot support complete-business, standard-conformity or comparative marketing claims. Do not infer species/BOM, zero emissions or methodology approval from this candidate check. | jrc-retail-2013; ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | partial incremental foreground service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | qualified partial service with explicit mandatory support assembly |
| excluded_use | whole62156; wholesale leather; merchandise-production substitution; unsupported complete-business/comparative claims |
| required_metadata | all reference qualifiers, original source IDs, supplier gate, Q and raw event/pool versions |
| required_quality_disclosure | identity gaps; partial support; absence and source/BOM gaps; calibration and uncertainty |
| update_trigger | late acceptance change; original/pack/BOM/provider change; asset lifetime/retirement; revised measured records |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-62156 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62156 | CPC3.0 explanatory note:2831,291,292 boundary; classification only |
| longchamp-l1500987001 | handbook | https://www.longchamp.com/en/en/products/handbag-xs-L1500987001.html | Manufacturer product details for L1500987001; configuration screen only, not full BOM/LCI or generic handbag identity |
| jrc-retail-2013 | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector,2013, EUR25998EN; https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Retail electricity, logistics, water/cleaning and waste screening, executive overview; no imported benchmark values |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard,2011, chapter9 p63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision/physical allocation and consistent boundaries only; this PCR fixes its own prospective equations, not a conformity claim |
| un-cpc3-292 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/292 | CPC3.0 goods group luggage/handbags and similar articles; classification only; admitted class remains narrower |
| lancaster-52710 | handbook | https://www.lancaster.com/en/products/sac-a-main-saffiano-signature-527-10 | Independent manufacturer Saffiano Signature527-10 split-cowhide/fabric-lining/detachable adjustable strap/snap-flap case; not a BOM/LCI/mass/chemistry or eligibility default |
