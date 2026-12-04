---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-food-products-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Non-specialized-store retail service for sealed nominal-500-g polypropylene packs of dry durum-semolina spaghetti, manual ambient route

## 1. Scope and Applicability

This PCR covers a reusable physical product-and-retail-route class, with one homogeneous actual manufacturer/SKU/configuration per dataset: dry uncooked spaghetti made from durum-wheat semolina and water, no egg, fortification, filling or sauce, in one original heat-sealed printed polypropylene film consumer bag labelled 500 g. Actual net fill, film mass, ink/additives and secondary packaging BOM must be measured or supplier-verified; 500 g is a format label, never a measured fill or allocation factor. It covers walk-in final-use retail through a non-specialized store, supplier-unloaded cartons at the store receiving gate, manual unpacking and hand-trolley movement, dry protected ambient shelf/backroom holding, cash checkout with handwritten plain-paper receipts, and on-site handover/acceptance. No retailer opening, repacking, cooking, drying, milling or pasta production occurs. A damaged pack may be segregated and opened only for recorded waste separation, never offered as the qualifying product. The route has natural ventilation, fixed electric lighting, no powered handling, refrigeration, mechanical HVAC, dehumidification, fumigation, electronic checkout or retailer-operated transport. Eligibility requires inspection and complete operation/asset/work-order/utility evidence confirming these facts; a mere absent invoice is insufficient. A different manufacturer, brand, model or SKU within this same admitted physical class and route may use this PCR with its own dataset, measurements, source-pack backgrounds and identity evidence; no brand or commercial item number is an eligibility gate. Do not pool unlike actual configurations or copy an example SKU background. Different ingredients, fill format, laminate/box package, loose pasta, fresh/chilled/frozen pasta, specialty store, delivery, donation/salvage production or powered route is outside this PCR until a bilingual named-inventory and protocol extension is authored. CPC 62129 also includes many unrelated goods; group 237 supports only this narrower subset.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-food-products-n-e-c |
| classification_refs | CPC 3.0 62129; narrower; only group237 dry spaghetti subset |
| covered_products | This PCR covers a reusable physical product-and-retail-route class, with one homogeneous actual manufacturer/SKU/configuration per dataset: dry uncooked spaghetti made from durum-wheat semolina and water, no egg, fortification, filling or sauce, in one original heat-sealed printed polypropylene film consumer bag labelled 500 g. Actual net fill, film mass, ink/additives and secondary packaging BOM must be measured or supplier-verified; 500 g is a format label, never a measured fill or allocation factor. It covers walk-in final-use retail through a non-specialized store, supplier-unloaded cartons at the store receiving gate, manual unpacking and hand-trolley movement, dry protected ambient shelf/backroom holding, cash checkout with handwritten plain-paper receipts, and on-site handover/acceptance. No retailer opening, repacking, cooking, drying, milling or pasta production occurs. A damaged pack may be segregated and opened only for recorded waste separation, never offered as the qualifying product. The route has natural ventilation, fixed electric lighting, no powered handling, refrigeration, mechanical HVAC, dehumidification, fumigation, electronic checkout or retailer-operated transport. Eligibility requires inspection and complete operation/asset/work-order/utility evidence confirming these facts; a mere absent invoice is insufficient. A different manufacturer, brand, model or SKU within this same admitted physical class and route may use this PCR with its own dataset, measurements, source-pack backgrounds and identity evidence; no brand or commercial item number is an eligibility gate. Do not pool unlike actual configurations or copy an example SKU background. Different ingredients, fill format, laminate/box package, loose pasta, fresh/chilled/frozen pasta, specialty store, delivery, donation/salvage production or powered route is outside this PCR until a bilingual named-inventory and protocol extension is authored. CPC 62129 also includes many unrelated goods; group 237 supports only this narrower subset. |
| excluded_products | All other CPC62129 foods; loose/fresh/chilled/frozen/cooked/egg/fortified/filled pasta; non-PP or other fill formats; e-commerce/delivery/specialized-store channels; powered/temperature-controlled routes; consumer cooking/travel; human metabolism/commuting. Unknown actual activity blocks eligibility/completeness. |
| representative_product | An example dataset object, not a PCR-wide exclusive SKU: one actual SKU of nominal500g sealed PP-bag dry durum-semolina spaghetti, actual net fill and complete original packaging verified |
| production_route | Supplier-unloaded cartons -> manual unpacking/hand-trolley movement -> protected dry ambient holding -> cash/handwritten receipt -> on-site final-use acceptance; actual failure/residual routes remain |
| market_state | Dry uncooked intact sealed retail pack, not a food-production output; no opening/repacking for accepted sale |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared manual ambient retail service for the specified original spaghetti pack |
| How much | One distinct finally qualified accepted original pack service; quantity denominator N counts successful source packs, never nominal kg |
| How well | Correct SKU/lot, original seal, actual agreed dry product state and documented contractual release/acceptance; no numeric quality limit is supplied by this PCR |
| How long or cycle | One complete receiving-to-final-acceptance cycle, with pool follow-up through returns/revocations, residuals and original-cohort corrections |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Retail service for one finally accepted sealed nominal-500-g polypropylene pack of dry durum-semolina spaghetti |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual SKU and ingredient/species declaration; nominal 500-g PP-bag format with actual receiving fill/BOM and lot; non-specialized walk-in final-use channel; supplier-unloaded receiving gate and acceptance gate; manual ambient route and absence evidence; prospective configuration pool and follow-up cutoff; final acceptance with revocation and physical fate histories; source-pack backgrounds and S/F/T/O ownership; complete asset-package scopes and lifetime ledger; direct/common meter boundaries and idle allocation; waste-carrier recipients and included transport/treatment; unresolved flow identities and uncertainty |


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_basis | failed_background; service_out; supplier_return; stock_transfer; failed_retained; building_life; shelf_life; trolley_life; cashbox_life; broom_life; mop_life; pen_life | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Service count is one final accepted source pack; physical transfer is actual gate count; original failed goods is actual receiving-pack identity; complete asset is one declared object lifetime. These different numerator objects are never assumed equal. All final rows use per reference flow; actual receiving fill/BOM remains mandatory. |
| energy_basis | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Use actual kWh*3.6 after one attribution, then divide by N once; no grid factor in MJ quantity. |
| mass_basis | cleaning_water; cleaner; receipt_paper; intact_pasta_waste; loose_pasta_waste; pp_waste; carton_waste; receipt_waste; cleaning_effluent | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Each row is its whole actual physical product/carrier kg at stated state, never its contained constituent or nominal goods fill. Apply calibrated tare/density/grammage methods and one attribution then one N; no wet/dry or count/kg equality without measured conversion. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-unloaded cartons containing original intact same-SKU dry pasta PP packs accepted into retailer-controlled receiving stock; actual original fill/BOM and inbound responsibilities recorded |
| starting_condition_role | foreground_collection_gate |
| product_classification_scope | Narrower than CPC3.0 62129; specified group237 spaghetti retail route only |
| recursive_input_rule | Do not recursively add the same retail service to its merchandise/asset/waste input. Keep original receiving merchandise background, distinct complete asset provision and actual waste route identities; F is included here, S/T responsibility is separately carried once. |
| upstream_dataset_requirement | One actual compatible source-pack receiving background including measured fill/BOM/inbound gate; evidenced complete seven-object lifetime models; actual supply mixes and whole-carrier waste collection/treatment routes. Unresolved boundaries/identities block final verified completeness. |
| disclosure | Disclose exact scope/gates, excluded human/consumer activities, F versus S/T background split, count basis and real original masses/BOM, all package inclusion evidence, allocation/idle/lifetime versions, unknown identities and unnormalizable zero-output pools. This is retail service, not whole pasta life cycle. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| class_eligibility | all inventory rows | Apply this reusable class to any manufacturer/SKU of dry uncooked spaghetti made only from durum-wheat semolina and water, without egg, fortification, filling or sauce, in an original heat-sealed printed polypropylene consumer bag nominally 500 g, with measured actual fill/film/ink/additives and supplier-verified secondary carton/tape BOM. Use only non-specialized walk-in final-use retail: supplier-unloaded receiving stock, manual unpacking/hand-trolley movement, protected dry ambient shelf/backroom holding, cash with handwritten plain-paper receipts and on-site final acceptance. No retailer opening/repacking/food manufacture for sale, powered handling, refrigeration, mechanical HVAC/dehumidification/fumigation, electronic checkout or retailer-operated transport is admitted; damaged packs may be opened only for recorded waste separation. Other foods, ingredients, fill formats, laminate/box consumer packs, loose/fresh/chilled/frozen pasta, specialized/e-commerce/delivery channels and donation/salvage production are excluded pending a source-authored bilingual method extension. Natural ventilation and fixed electric lighting require actual inspection/register/utility evidence; unknown occurrence blocks eligibility. Brand/model/SKU differences alone do not exclude an otherwise qualifying class member. Each dataset fixes its own homogeneous actual SKU/site/configuration and source strata before observing outcomes; no unlike pooling, copied supplier/BOM/UUID evidence or nominal-fill substitution. All studies use the same S/F/T/O responsibility, allocation, lifetime, physical-balance and one-N normalization rules, with actual instance records. A different admitted SKU starts its own pool and dataset; it does not require a PCR extension merely because its commercial identifier differs. | src_un; src_pasta; src_retail; src_method |
| route | all inventory rows | Apply the declared route and scope exactly. Supplier unloading, pallet return and incoming transport finish before the receiving gate and remain in the original receiving background. After-gate retailer work, energy, material use, failed attempts, stock holding, waste separation and contracted downstream waste management are included. Customers collect on site. Human labor/metabolism, employee commuting and consumer travel/use/cooking/final consumer-package disposal are excluded and disclosed; these are not zero-impact claims. | src_un; src_pasta; src_retail; src_method |
| qualifying_service | service_out | Count a pack once only after intact seal, correct SKU/lot, agreed product state, declared contractual release/quality conditions and documented final-use acceptance hold. Re-sale after revoked acceptance is not an additional service for that same source pack. A purely financial refund/discount with acceptance remaining valid leaves N unchanged; actual acceptance revocation changes N even without physical return. Broken, wet, pest-affected, refused, sampled or externally retained without qualifying acceptance is not successful output. | src_pasta; src_method |
| pool | all inventory rows | Use a prospective receipt pool of 12 consecutive calendar months for this unchanged site/SKU/configuration, with start/end dates fixed before sales are observed. Follow every source pack until all physical and S/F/T/O responsibilities resolve; the final cutoff is no earlier than the last applicable contractual return/revocation deadline and closure of every pending claim/fate. A configuration change ends that configuration pool at the actual change event and retains every preceding failure/idle interval; never merge unlike configurations. Define configuration/site/receipt cohorts and a follow-up policy before observing sales. Retain every failed, idle, closed and zero-sale interval in the same-configuration pool. N is the corrected distinct final-accepted pack count, not gross checkout events or receipts. Close only when every original pack has a resolved S/F/T/O responsibility; O must be zero for a final closed dataset. For N=0 retain absolute inventories as unnormalizable and extend the prospectively declared pool or report incompleteness, never drop it. Later events version and replace original numerator, denominator, backgrounds and fates with signed differences; do not charge a new cohort twice. | src_method |
| goods_background | failed_background; service_out; supplier_return; stock_transfer; failed_retained | Separate physical movement from original-pack responsibility. S is one receiving pack whose final qualifying service is here; F is one irreversibly failed original pack whose background remains with this service, including destroyed tests and failed external retention unless a signed continuing-responsibility handoff exists; T is one original pack with documented supplier/other-stock handoff and continuing background; O is unresolved/open stock. An actual supplier return requires supplier identity, gate receipt, state and ownership; internal transfer is not supplier return. Financial credits do not prove either. Failed external retention needs recipient, state, ownership, next fate and responsibility. No failure background is written off because the carrier is outside the store. A source pack split into waste descendants still carries one whole original background; never one background per fragment. | src_method |
| upstream_once | failed_background; service_out | The service includes only F receiving-background coupling, evaluated from actual receiving fill, packaging BOM, manufacturer supply and inbound delivery/unloading for each original pack. A downstream full sold-product model must add the S backgrounds once using the same original gates and source-pack records, plus this service; it must not add all received goods again. T backgrounds continue in the signed receiving stock system; O blocks closure. Do not substitute nominal 0.5 kg, final pack weight, equal wet/dry mass or equal per-pack impact for original receiving inventories. Actual whole-pack responsibility avoids an invented dry-matter allocation. | src_method |
| assets | building_life; shelf_life; trolley_life; cashbox_life; broom_life; mop_life; pen_life | Each asset card is one homogeneous complete lifecycle-provision product for one uniquely specified object, measured as Item(s) of that complete lifetime. Before binding, require an evidenced complete scope/BOM and one compatible supplier/model identity; an owned asset requires no invented purchase-of-lifecycle-service contract. A signed applicable supply scope or an independently audited complete object background model must cover manufacture, initial finishes/components, installation, actual lifetime maintenance/replacements, their utilities/travel/wastes, decommissioning and final treatment/transport. This is not an arbitrary collection of repair jobs. Building includes structure/envelope/floors, fixed plumbing/wiring and complete fixed lighting; excludes shelving, trolley and cashbox. Each of the other six objects excludes the building and every other asset class. Occupied-store operation utilities/materials are excluded from all seven packages and appear in operation cards. Packaged maintenance and terminal carriers must not be added again in foreground. If a full package cannot be evidenced, it is unresolved, not zero: author disjoint named component/material/service/waste cards and protocols before dataset completion. | src_method; src_retail |
| waste_boundary | intact_pasta_waste; loose_pasta_waste; pp_waste; carton_waste; receipt_waste; cleaning_effluent | Use actual whole physical carriers at their collection/handoff gates. Intact discarded PP-bag pasta is one measured composite carrier, not that carrier plus its contained pasta/PP. Only actual separated loose pasta and emptied PP go to their separate cards. Cartons retain adhered tape; do not also count contained tape. Distinct waste carrier IDs, measured compositions, storage, handoff and recipient route distinguish recycling, treatment and retained stock; no avoided-production or recycling credit is assumed. Each matched downstream waste process must cover observed collection, haulage including actual empty legs/idle and treatment once, or add named separately measured transport/treatment cards before completeness. Zero payload does not erase vehicle movement. Waste sewer is a technosphere carrier, not an elementary water emission; provider treatment emissions belong downstream. | src_retail; src_method |
| native_source | all inventory rows | Retain each actual upstream source and support module in its native original configuration g, version, stage, reference object, amount A and denominator D, unit, and full scope; never relabel its existing per-source quantity as one final pack. For each disjoint component X retain the original vector A_X/D and native target exposure U_X,h attributable to this final homogeneous dataset h under the fixed S/F/T/O, all-beneficiary, lifetime and carrier rules. Convert compatible native quantities once: attributed numerator vector V_h = sum_X[(A_X/D) * U_X,h], then V_h/N_h with N_h=N. U_X,h and D must represent the same physical reference and units; preserve measured conversion factors and original fill/BOM. If a verified source already supplies q_X,h per this exact final accepted service, its alternative contribution is q_X,h directly: do not apply allocation, lifetime fraction, upstream factor or division by N again. Record these mutually exclusive raw-native and already-final modes per source/portion/stage and exclude overlaps with operation, original goods, components and provider transport/treatment. A complete object package stays one object; inspect its components for scope without charging them again. Positive native A with zero/unknown D or N, or unknown exposure/conversion, is unnormalizable, never zero. A verified zero target exposure requires actual no-benefit evidence while the source/all-beneficiary total and its burden remain accounted for. Different g or final configurations require their own compatible sources/strata and actual evidence; do not use nominal 500 g or another SKU as a conversion. | src_method |
| waste_reentry | all inventory rows | Keep gross waste-designation K and actual held-stock re-entry J_reentry as separate source/portion events. For each carrier/state, held_waste_open + K + physical_return_from_recipient = held_waste_close + actual_dispatch + J_reentry, with measured mass exchange and genuine transformations recorded separately; original-goods stock excludes held waste, subtracts K and adds J_reentry on the identical source basis, so these internal movements cancel across the combined boundary. Re-entry is allowed only for a still original intact sealed pack after documented release/reacceptance, unchanged ingredient/package state and ownership/quality checks; an opened, wet, pest-affected, separated or actually treated pack cannot become eligible through a ledger reversal. Re-entry restores the same source ID to open O until its final S/F/T fate, never a new receipt, duplicate original background or extra service. For other carrier classes J_reentry=0 unless a named actual-state extension defines its compatible return. Waste quantities use actual handoff/recipient events and retained stock disclosure, not K alone. An actual returned carrier requires a named actual-state incoming card and its own protocol before completeness; do not hide the original dispatch by netting away its transport/treatment. If a dispatched carrier physically returns, record both original and return journeys, recipient events and retained burdens; never erase actual haulage/treatment. J_reentry is distinct from effluent mass J in calc_water. The combined calc_stock closing inventory includes both goods and held source-goods-derived waste stocks, so internal K/J_reentry are not external output. Keep previous source/pool numerators, N and signed replacement corrections through every later event. | src_method |
| changes | all inventory rows | Daily route inspection, incident/maintenance records and utility/equipment register determine presence or absence. Unknown chemicals, pest treatment, moisture damage, mechanical ventilation, extra packaging or transport are not zero. Collect names, composition/state, amounts, supplier/recipient and causes immediately, quarantine applicability and add bilingual atomic cards/protocols with fixed method, property/unit and one denominator before claiming complete guidance/data. A prior marker, schema check or source citation does not establish scientific approval. | src_retail; src_method |
| supplies | cleaner; receipt_paper; pen_life; broom_life; mop_life | Cleaner is a single aqueous sodium-dodecyl-sulfate formulation, with actual concentration and no other active ingredient confirmed from supplier composition/SDS; its background includes the evidenced actual delivery and supply-container lifecycle, not an assumed zero package. Unknown formulation or disposable supply-container wastes require named extra cards. Plain uncoated paper and complete oil-based ballpoint pens are separate products; no ink fraction is multiplied into the whole-pen input. A spent complete pen is one carrier, not pen plus cartridge/ink. Broom is one complete polypropylene-bristle manual broom including its actual handle; mop is one complete cotton-head manual mop including its actual handle. Their complete lifecycle packages must satisfy assets; routine in-store washing water/cleaner/effluent are excluded from the packages and included in operations/residue. Use measured cleaned-area*event exposure including failure cleanup and reserved idle for each tool in calc_lifetime; update its all-beneficiary lifetime ledger and final residual by the same equation. | src_retail; src_method |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Manual receiving, shelf holding and cash handover | required | Declared qualifying route and full pool | foreground_service | per reference flow |
| assets | Disjoint complete object-lifetime provisions | required | Only evidenced complete packages/models; otherwise incomplete until named missing cards authored | allocated_asset_support | per reference flow |
| residue | Actual residual carriers and sewer handoff | conditional | Each actual carrier occurs; log and evidence true absence independently; unknown is not absent | residual_management | per reference flow |

### Process: Manual ambient retail (`retail`)

#### Inputs

##### Product flows

###### Dry durum-semolina spaghetti in a sealed nominal-500-g polypropylene pack, at store receiving gate (`failed_background`)

Only the irreversibly failed source packs assigned to this service couple their complete original receiving backgrounds here; this is not the physical total-receipts ledger. The intact original includes measured fill and supplier-verified printed film/carton/tape responsibilities. Keep same actual SKU/lot background; differing fills/BOM/supply require named strata.

- Selected flow: Dry durum-semolina spaghetti in a sealed nominal-500-g polypropylene pack, at store receiving gate
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: F_count / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `src_pasta`; `src_method`

###### Alternating current (`electricity`)

Point-of-use foreground AC for actual fixed lighting and allowed operation. Retain official provider/voltage-unspecified qualification; collect actual supplier mix separately. Dedicated/shared readings include idle/closed periods. The asset-provision backgrounds exclude this occupied-store operation electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_MJ / N MJ.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `src_retail`; `src_method`

###### Public-supply treated water for manual retail cleaning (`cleaning_water`)

Imported technosphere water at the actual cleaning supply meter. It is not an elementary withdrawal from nature. Actual density matches temperature; no reuse deduction from import readings.

- Selected flow: Water, tap `c6fb2442-d527-4e3d-bf01-4c94ea2b71ec`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed cleaning_water_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `src_retail`; `src_method`

###### Aqueous sodium dodecyl sulfate cleaner, actual declared formulation (`cleaner`)

One actual supplier formulation, only SDS and water with actual concentration verified; whole formulated liquid mass, not active SDS mass. Delivery and actual supply-container lifecycle must be evidenced in the matched background; route changes/other constituents require another named card.

- Selected flow: Aqueous sodium dodecyl sulfate cleaner, actual declared formulation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed cleaner_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `src_retail`; `src_method`

###### Plain uncoated paper for handwritten cash receipts and retail records (`receipt_paper`)

Actual uncoated paper consumed by receipts and associated in-scope records, including failed transactions. Weigh issued/stock paper, or measured area times actual grammage; paper sold to customer with the receipt is not store paper waste.

- Selected flow: Plain uncoated paper for handwritten cash receipts and retail records
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed consumed paper kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operations`
- Sources: `src_retail`; `src_method`

#### Outputs

##### Product flows

###### Retail service for one finally accepted sealed nominal-500-g polypropylene pack of dry durum-semolina spaghetti (`service_out`)

The counted reference is successful retail service, not manufacture of the pasta or a kilogram of food. One distinct intact original pack finally accepted once after all revocations provides one unit.

- Selected flow: Retail service for one finally accepted sealed nominal-500-g polypropylene pack of dry durum-semolina spaghetti
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `src_method`; `src_pasta`

###### Sealed dry durum-semolina spaghetti PP pack returned at supplier gate (`supplier_return`)

Actual sealed supplier-return stock with recorded ownership/acceptance; not waste or successful retail service. Count actual supplier gate receipts, not a financial credit.

- Selected flow: Sealed dry durum-semolina spaghetti PP pack returned at supplier gate
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: actual_supplier_gate_count / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `src_method`

###### Sealed dry durum-semolina spaghetti PP pack transferred to another stock owner (`stock_transfer`)

Actual intact non-final-use stock handoff with continuing original background; no supplier identity inferred from an internal transfer. No extra service or background reset.

- Selected flow: Sealed dry durum-semolina spaghetti PP pack transferred to another stock owner
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: actual_stock_handoff_count / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `src_method`

###### Unaccepted sealed dry durum-semolina spaghetti PP pack retained externally (`failed_retained`)

Actual final externally retained intact pack without qualifying acceptance, with recipient/state/ownership/fate known. Physical output is not successful service; F background remains here unless evidenced T continuation. Damaged/open retained goods need their own actual-state card before completeness.

- Selected flow: Unaccepted sealed dry durum-semolina spaghetti PP pack retained externally
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: actual_final_failed_retained_count / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `src_method`

### Process: Complete object-lifetime provision (`assets`)

#### Inputs

##### Product flows

###### Complete store-building lifecycle provision, specified building (`building_life`)

One complete specified building lifetime, including structure/envelope/floors/fixed plumbing/wiring/luminaires, initial works, actual maintenance/replacements and final demolition/treatment/transport. Other six named tools/equipment and occupied-store operation water/electricity/cleaning are excluded. Fixed supply-container facilities are included only with actual BOM proof. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: lit/reserved floor m2*h.

- Selected flow: Complete store-building lifecycle provision, specified building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_building_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

###### Complete steel shelving-unit lifecycle provision, specified rack (`shelf_life`)

One specified complete rack including frame, shelves, fasteners and original finish, actual maintenance/replacements and terminal handling. No building, trolley, cashbox or cleaning/writing tools. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: occupied/reserved shelf m3*h.

- Selected flow: Complete steel shelving-unit lifecycle provision, specified rack
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_shelf_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

###### Complete manual hand-trolley lifecycle provision, specified trolley (`trolley_life`)

One specified complete manual non-hydraulic hand trolley including wheels/bearings/handle/frame and initial finish, actual repairs/lubricants/replacements and end-of-life handling; no powered transport, building or other assets. Actual empty positioning/return and reserved idle remain in the exposure. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: loaded+empty+positioning+reserved min.

- Selected flow: Complete manual hand-trolley lifecycle provision, specified trolley
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_trolley_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

###### Complete steel cashbox lifecycle provision, specified cashbox (`cashbox_life`)

One specified complete steel cashbox with lock/tray/key, initial finish, actual maintenance and terminal treatment; no electronic POS, other equipment or receipt consumables. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: actual checkout+reserved min.

- Selected flow: Complete steel cashbox lifecycle provision, specified cashbox
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_cashbox_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

###### Complete polypropylene-bristle manual-broom lifecycle provision, specified broom (`broom_life`)

One specified complete PP-bristle broom including actual handle/head, initial supply and packaging, actual maintenance/head replacement and final treatment/transport. In-store routine washing resources are excluded and counted in operation cards. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: actual cleaned m2*events plus reserved exposure.

- Selected flow: Complete polypropylene-bristle manual-broom lifecycle provision, specified broom
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_broom_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

###### Complete cotton-head manual-mop lifecycle provision, specified mop (`mop_life`)

One specified complete cotton-head mop including actual handle/head, initial supply and packaging, actual maintenance/head replacement and final treatment/transport. Routine in-store washing water/cleaner and retained-liquid stock are in operation/residue, not this package. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: actual cleaned m2*events plus reserved exposure.

- Selected flow: Complete cotton-head manual-mop lifecycle provision, specified mop
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_mop_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

###### Complete oil-based ballpoint-pen lifecycle provision, specified pen (`pen_life`)

One actual complete oil-based ballpoint pen including body/cartridge/ink/cap, supply packaging and actual terminal treatment/transport, not a generic writing-service event. The terminal pen is its actually remaining body/cartridge/ink, excluding ink already transferred to paper; that paper/ink carrier is handled once in actual paper waste or the consumer stage. Actual writing use across all beneficiaries and remaining usable stock is preserved; do not add a spent-pen carrier already inside the complete model. Unit: one complete specified-object lifetime; require an applicable signed complete supply scope or independently audited complete model under assets and cp_assets, never assume included maintenance. Driver: actual written lines across all beneficiaries.

- Selected flow: Complete oil-based ballpoint-pen lifecycle provision, specified pen
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: f_pen_life / N Item(s).
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `src_method`; `src_retail`

### Process: Residual carrier handling (`residue`)

#### Outputs

##### Waste flows

###### Discarded intact sealed polypropylene-bag dry durum-semolina spaghetti (`intact_pasta_waste`)

Whole actual intact waste pack including pasta and printed PP film, at retailer waste handoff, actual recipient and route. No loose-pasta or PP component exchange for this same portion.

- Selected flow: Discarded intact sealed polypropylene-bag dry durum-semolina spaghetti
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed intact_pasta_waste_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `src_retail`; `src_method`

###### Discarded dry uncooked durum-semolina spaghetti, actually separated loose (`loose_pasta_waste`)

Only actual dry loose pasta separated from a failed source bag; include measured actual contamination in this real carrier and record composition. Wet slurry or a different inseparable carrier requires its own actual-state card; no commodity production background per fragment.

- Selected flow: Discarded dry uncooked durum-semolina spaghetti, actually separated loose
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed loose_pasta_waste_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `src_retail`; `src_method`

###### Emptied printed polypropylene pasta bag waste (`pp_waste`)

Actually emptied bag with measured adhering residue and ink; weigh the complete real carrier, do not multiply it by polymer fraction or separately add contained residue. Source-origin component amounts serve reconciliation only.

- Selected flow: Emptied printed polypropylene pasta bag waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed pp_waste_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `src_retail`; `src_method`

###### Corrugated paperboard pasta outer carton waste with adhered tape (`carton_waste`)

Actual carton carrier from in-scope unpacking including adhered tape/labels; its original manufacture is included only in the source receiving backgrounds, not a second fresh paper input. Actual supplier take-back is continuing product stock and requires a named product handoff instead of fictitious waste.

- Selected flow: Corrugated paperboard pasta outer carton waste with adhered tape
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed carton_waste_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `src_retail`; `src_method`

###### Discarded handwritten uncoated receipt paper (`receipt_waste`)

Only actual store-discarded paper with its real contained ink, excluding receipts handed to customers. Weigh actual carrier, do not create separate contained-ink emissions or waste.

- Selected flow: Discarded handwritten uncoated receipt paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed receipt_waste_kg / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `src_retail`; `src_method`

###### Manual-retail-cleaning liquid effluent to sewer, actual whole mixture (`cleaning_effluent`)

Actual whole liquid containing water, cleaner and measured dissolved/suspended matter, at sewer connection. It is waste output to technosphere, not an environmental elementary emission; record treatment provider and include observed drain routes/stock. Whole carrier once, constituent source accounting is not another exchange.

- Selected flow: Manual-retail-cleaning liquid effluent to sewer, actual whole mixture
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed J / N kg.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `src_retail`; `src_method`


## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_hierarchy | all inventory rows | Use dedicated measured quantities first. For unavoidable shared raw pool X, subtract a submeter only when verified physically inside the parent boundary; select disjoint meter cuts. Attribute the remaining complete pool to all actual beneficiaries using declared physical drivers: lit/reserved floor-area-hours for lighting/building; occupied plus reserved shelf-volume-hours for shelving; measured active loaded plus empty/positioning minutes plus causally reserved idle for trolley; actual checkout-task minutes plus declared reserved idle for cashbox; actual cleaned floor-area times cleaning frequency/dose for common cleaning. Beneficiary ledgers include unsuccessful goods and closed/idle intervals. Allocate residual idle/closed demand using the same prospective reserved-capacity shares; never successful sales shares or unexplained zero. For paper, trace dedicated task receipts directly; shared handwritten sheets use measured source-linked written area, with measured common headers/footers/blanks apportioned by the same written-area shares across all actual task beneficiaries, including failures. Record the area-per-line sampling and uncertainty rather than assuming equal line lengths. All driver totals and shares must reconcile to the original measured pool. If no causal driver can be measured, completeness is blocked. | src_method; src_retail |
| lifetime | building_life; shelf_life; trolley_life; cashbox_life; broom_life; mop_life; pen_life | Apply calc_lifetime to each complete asset lifetime, all actual past/present/future beneficiaries and periods. Current raw exposure and declared reserved-idle exposure cannot omit failed goods or empty movements. Maintain cumulative previous allocations, version expected lifetime exposure and replace historical fractions with signed corrections on revision; never restart the whole asset burden. At actual retirement, reconcile every beneficiary and allocate the final residual exactly once. The seven complete provision packages already contain their own maintenance and end-of-life responsibilities: no additional asset manufacturing or terminal carrier multiplier is allowed. | src_method |
| no_credit | all inventory rows | No retail co-product or substitution credit is defined for this intact-pack route. Monetary refunds are not negative product flows. Internal stock, supplier returns, externally failed retention, waste and actual recycled carriers retain their separate recorded states. Count each service original once; count each raw material/energy/waste pool once; normalize allocated totals by N once with calc_normalize. | src_method |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | Source-pack service, goods background and physical transfer | receiving_acceptance_fate_ledger | site_id; pool_version; manufacturer; brand; model; class_eligibility_evidence; configuration_id; source_stratum_id; SKU; lot; ingredient_species; pack_id; source_pack_id; receipt_id/date; original_gate; actual_net_fill_m_i; gross_kg; tare_kg; actual_PP_ink_BOM; carton_tape_BOM; upstream_dataset_scope; inbound_route; source_background; supplier; receipt/checkout/return/revocation/price-adjustment event_id/time; final_accepted; quality_release; seal_state; temperature; humidity; control_pack_mass_time; physical_handover_count/mass; recipient; owner; fate; continuing_handoff; S/F/T/O; cutoff ; source_id; source_version; native_g; final_h; native_A; native_D; component_X; native_stage; native_unit; U_X_h; conversion_factor; mode; source_portion_id; scope_matrix ; gross_waste_designation_K; held_stock_reentry_J; recipient_physical_return; held_waste_open_close; reacceptance_evidence; original_pool_correction | Verify class_eligibility independently of commercial identifier; fix the actual manufacturer/SKU/site/configuration and source strata, with separate datasets/pools for other qualifying SKUs. Assign traceable original pack IDs at receipt, maintain every event and final status through cutoff. Weigh stratified same-SKU/lot receipt packs and matched emptied-bag tare with calibrated scale; destructive samples are actual failed goods with recorded descendants. Record selection frame, sample count, all observations, uncertainty and changed-lot remeasurement; never replace fill by label. Reconcile supplier BOM and inbound background scope against original records. Observe seal/product release and signed contractual acceptance; collect actual physical handovers separately. Record same-lot unopened controls at receipt and each stock census under logged temperature/humidity; use actual net exchange uncertainty in calc_stock. Aggregation and calculations: Apply calc_service, calc_background and calc_stock to original raw records; transfer counts use actual gate events, final responsibility count uses unique sources. Final allocated numerator / N per reference flow under calc_normalize.  Preserve native source/component records and mutually exclusive modes under calc_native_source; inspect complete supported scope, do not count its components again. | Item(s); kg; date/time; degC; relative_humidity | Every receipt and event; stock census daily and pool endpoints; controls at each census; sample every lot/change | Full prospective pool including all prior opening-stock provenance, idle/failures and late corrections through cutoff | Receiving, shelf/backroom and cash-handover gates of the declared store only | per reference flow | Scale calibration/check weights; sample sheets; package photos/BOM; supplier background boundary; signed gate receipts/acceptance; original immutable event IDs; complete S/F/T/O and stock reconciliation |
| cp_operations | retail | Retail operation inputs | meter_stock_and_task_ledger | site_id; pool_version; meter_id/parent diagram; start/end/time/readings; kWh; V_import; measured temperature; rho_water; SKU/source task; all beneficiaries; lit/reserved_m2_h; cleaned_area; cleaning_events; opened/closed/idle intervals; actual dose; supplier/SDS/concentration_c; cleaner opening/purchases/closing/exports; cleaner delivery/container scope; paper opening/purchases/closing/waste; paper area/grammage; source_written_area; common_header_footer_blank_area; area_per_line_sample; complete_pen opening/purchases/closing/exports; pen issue/retirement; actual written_lines; raw task driver; calibrated method; uncertainty ; source_id; source_version; native_g; final_h; native_A; native_D; component_X; native_stage; native_unit; U_X_h; conversion_factor; mode; source_portion_id; scope_matrix | Read calibrated dedicated meters first; verify parent/submeter diagrams and full interval coverage. Weigh cleaner/paper inventories and actual receipts/exports; verify paper mass directly or measured area*grammage, not sheet count without conversion. Supplier composition fixes formulated cleaner identity. Trace complete-pen purchases/stock/issue/retirement as source evidence and lifetime-capacity checks only. The pen_life exchange is exclusively current attributable written-line exposure divided by the complete all-beneficiary lifetime capacity under calc_lifetime, then N once; do not additionally enter consumed/purchased pen count/N. Preserve remaining usable capacity and signed lifetime corrections, including failed records. Inspect actual receipts and cleaning routes and record no-occurrence with log evidence. Aggregation and calculations: Raw totals to one physical attribution using calc_share; conversions in calc_energy/calc_water; paper consumed totals attributed once; complete-pen stock/counts check the source/lifetime only and pen_life quantity exclusively uses calc_lifetime; allocated total / N per reference flow using calc_normalize.  Preserve native source/component records and mutually exclusive modes under calc_native_source; inspect complete supported scope, do not count its components again. | kWh; m3; kg; Item(s); written_lines; m2*h | Meters each operating/closed interval and pool endpoints; cleaning/task/issue every event; stock daily and endpoints | Complete pool and all interval overlaps; match original-cohort late corrections | Actual store lighting, cleaning and handwritten checkout; supplier/container backgrounds explicitly outside operation meters | per reference flow | Calibration, utility invoices, scope diagrams, complete metered reconciliation, supplier SDS/BOM/container scope, weighed stocks, written-line samples and full task ledger with idle assignments |
| cp_assets | assets | Seven distinct complete lifecycle-provision objects | asset_lifetime_scope_ledger | asset_id; class; serial/configuration; package_unit; signed scope/BOM; provider/model_id; package_version; manufacture/installation/initial_parts; all lifetime maintenance/replacements/utilities/travel/waste; terminal treatment/transport; operation exclusions; all beneficiaries; expected_lifetime_L; current_exposure_x; past_x/f; idle/reserved share; loaded/empty/positioning trolley minutes; building_m2_h; shelf_m3_h; checkout_minutes; broom/mop cleaned_m2_events; retirement; actual_lifetime_exposure; corrections; unknown_scope; pen written_lines; actual_remaining_writing_capacity ; source_id; source_version; native_g; final_h; native_A; native_D; component_X; native_stage; native_unit; U_X_h; conversion_factor; mode; source_portion_id; scope_matrix | Audit one actual object/package identity at a time using signed applicable complete supply scope or a verified complete object background model with BOM and actual event records. Test every maintenance work order and replacement/terminal handoff against inclusion fields; unknown scope is incomplete. A future maintenance allowance without a substantiated model cannot become verified inclusion. Record missing object-specific event/material identities and author distinct input/output cards, raw protocols and one-normalization rules before completion if outside package. Measure exposure using timed task/area-volume occupancy records; include actual empty trolley runs and reserved idle; do not infer activity from payload. Aggregation and calculations: Apply calc_lifetime to complete one-object lifetime quantities, including tool exposures fixed in supplies; keep complete model upstream, no duplicate foreground maintenance/EOL; lifetime-attributable Item(s) / N per reference flow once.  Preserve native source/component records and mutually exclusive modes under calc_native_source; inspect complete supported scope, do not count its components again. | Item(s); m2*h; m3*h; min; m2*events; written_lines | On acquisition, every use/reservation/maintenance/replacement and terminal event; lifetime review at least every pool close/change | Whole actual/expected lifetime and all beneficiaries/periods, versioned signed corrections | Store building, complete steel shelf, manual hand trolley, steel cashbox, PP-bristle broom, cotton-head mop; disjoint scopes; complete oil-based ballpoint pen | per reference flow | Applicable signed complete contract or independently audited complete model; BOM/work orders; original/replacement scope matrix; exposure evidence and cumulative <=1 ledger; retirement residual agreement; all gaps explicitly block |
| cp_residue | residue | Six distinct actual residual carriers | carrier_handoff_and_liquid_ledger | carrier_id; source_pack_id; portion_id; parent_carrier; state; process; recipient; route; owner; date; gross_kg; tare_kg; actual_composition; source_component_matrix; stock_open/close; V_actual_discharge; rho_full_liquid; liquid_temperature; reconstruction_mode; imported_water; measured_cleaner_mass; measured_goods_or_other_material_entering_liquid; opening_liquid_inventory; closing_liquid_inventory; measured_whole_liquid_exports; actual_evaporated_species_mass; other_measured_nonsewer_fates; provider collection/haulage/treatment scope; empty_distance; idle_duration; calibrated_method; uncertainty ; source_id; source_version; native_g; final_h; native_A; native_D; component_X; native_stage; native_unit; U_X_h; conversion_factor; mode; source_portion_id; scope_matrix ; gross_waste_designation_K; held_stock_reentry_J; recipient_physical_return; held_waste_open_close; reacceptance_evidence; original_pool_correction | Weigh individual carrier net masses before each handoff using calibrated scales and trace all source descendants; distinguish intact-bag, dry-loose-pasta and emptied-PP routes by actual separation. Record carton adhered tape as a contained component of that carton only. Pen stock/retirement and final-recipient records are retained solely to verify the included pen_life upstream package, not another foreground carrier or part of carton/other waste. If an actual pen terminal route is outside that evidenced package, exclude it from the package and author its separate actual-state named card/protocol before completeness, never duplicate it. Collect full effluent volume with composition/temperature-matched density or all kg terms of exclusive calc_water reconstruction, including mop retained-liquid stock. Sample all actual cleaning/accident regimes and document sampling coverage/uncertainty; never adopt a literature density or water-only balance. Confirm downstream provider boundary and actual empty/idle activity; named missing activities must be added before completeness. Aggregation and calculations: Apply calc_carriers and calc_water; whole-carrier attributed net kg / N per reference flow using calc_normalize. Reuse source IDs solely for goods physical reconciliation, never duplicate a carrier/contained species or normalize twice.  Preserve native source/component records and mutually exclusive modes under calc_native_source; inspect complete supported scope, do not count its components again. | kg; m3; degC; km; h | Each separation/spill/waste handoff; every discharge/cleaning event; stock at daily and pool endpoints | Full pool including delayed handoffs, stored carriers and original-cohort corrections | Actual retailer residual accumulation gates and sewer connection; supplier handling/treatment boundaries evidenced | per reference flow | Calibrated weigh tickets, actual composition samples, unique source/portion matrix, recipient receipts, provider-scope/route logs and mass/liquid balance with measured stock/uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | service_out | N = count_distinct(source_pack_id with final_accepted = true); remove revoked acceptances even if physically retained outside; preserve valid acceptance after pure price adjustment. One final qualifying original gives one service; N/N = 1 Item(s). Gross checkout attempts, return events and copies of receipts are not N. | source_pack_id; final_accepted; acceptance_revocation_id; price_adjustment_id; cp_goods | N; service_out | src_method |
| calc_background | failed_background; service_out; supplier_return; stock_transfer; failed_retained | Partition every original receiving pack i into exactly one final S, F, T or O state; G = S_count + F_count + T_count + O_count for unique original receipts, including opening stock with its original gate. B_F = sum_i[1(F_i) * original_pack_background_i]; B_S analogously for S. failed_background uses F_count/N Item(s) only for a homogeneous actual original-pack identity, with original fill m_i and complete packaging BOM retained in its background. If lot fills/BOM/backgrounds differ, stratify into named row identities and use their F_count/N; never average unlike items into a false identical background. Downstream complete sold-product assembly adds B_S/N once, not 0.5 kg or all G backgrounds. T carries original backgrounds onward with a signed handoff; O blocks final closure. Whole source-pack failure assigns one original background regardless of multiple waste descendants. | source_pack_id; original_receiving_gate; original_pack_background_i; m_i; packaging_bom; responsibility_state; continuing_handoff; cp_goods | B_F; B_S; F_count; S_count; T_count; O_count | src_method |
| calc_stock | supplier_return; stock_transfer; failed_retained; intact_pasta_waste; loose_pasta_waste; pp_waste | Keep a separate gross physical ledger: opening gross goods stock + received gross goods + physical customer returns + measured net environmental mass uptake = closing gross goods stock + all gross customer handovers + actual supplier handovers + actual other-stock transfers + intact discarded goods + source-goods portions of separated carriers. A gross handover includes failed external retention and later-revoked sales; N never replaces it. Weigh receiving/current gross packs and matched emptied-bag tare on calibrated scales; collect same-lot control-pack mass/time/temperature/humidity to quantify actual exchange or its uncertainty, not a nominal zero. Include negative net exchange as a signed term. Separate carton/tape, added cleaner/water and unrelated receipts from goods-derived mass. Unknown residue, theft, moisture or recipient mismatch remains a visible unresolved residual and blocks closure; never force it into waste or sales. | gross_stock_open; gross_receipts; customer_return_mass; net_environment_exchange; gross_stock_close; gross_customer_handover; supplier_handover; other_stock_handover; source_carrier_mass; cp_goods; cp_residue | gross_physical_balance; unresolved_residual | src_method |
| calc_share | electricity; cleaning_water; cleaner; receipt_paper; building_life; shelf_life; trolley_life; cashbox_life; intact_pasta_waste; loose_pasta_waste; pp_waste; carton_waste; receipt_waste; cleaning_effluent | For each disjoint measured pool X and driver ledger, X_service = X_dedicated + X_shared * d_service / sum_all_beneficiaries(d). Meter boundary diagrams must prove any included-submeter subtraction; never subtract an independent meter. The declared drivers in allocation_hierarchy include reserved idle/closed shares and failed goods. Retain zero-sale periods and full remainder; missing driver/coverage is unknown, not zero. Do not multiply the same beneficiary share again during calc_normalize. | X_dedicated; X_shared; d_service; d_all; meter_boundary; source_written_area; common_header_footer_blank_area; area_per_line_sample; cp_operations; cp_assets | X_service | src_method |
| calc_energy | electricity | E_MJ = 3.6 * allocated_kWh; use calc_share on raw metered energy first, then E_MJ/N once. No emission factor is multiplied into the physical electricity exchange. The point-of-use AC identity does not identify grid mix/provider/voltage; collect the actual supplier boundary and match a separate background. | meter_kWh; allocated_kWh; supplier; voltage; cp_operations | E_MJ | src_method |
| calc_water | cleaning_water; cleaner; cleaning_effluent | Imported cleaning-water kg = sum(V_import * rho_water at measured temperature); water meters already exclude internal reuse, so never deduct reuse again. Cleaner consumption kg = opening sealed/usable cleaner + purchases - closing usable cleaner - actual returns/export, with spills separately traced; supplier concentration c is identity/quality data, not a multiplier on formulated-cleaner kg. Effluent direct mode J = sum(V_actual_discharge * rho_full_liquid at sampled temperature/composition) with no evaporation/reuse/stock subtraction. Exclusive reconstruction mode, if direct collection impossible: J = imported_water + measured_cleaner_mass + measured_goods_or_other_material_entering_liquid + opening_liquid_inventory - closing_liquid_inventory - measured_whole_liquid_exports - actual_evaporated_species_mass - other_measured_nonsewer_fates, all kg at the same boundary and period. Include cleaner carrier water/solutes and measured dissolved pasta in whole J; do not turn a water-only volume remainder into whole effluent using density. Cleaning-tool retained liquid has measured opening/closing stock. Source-goods portions are used only in calc_stock, not a second waste exchange. If any unknown route, source or stock remains, block reconstructed J; no assumed evaporation, capture or zero residue. Reconstruction terms are strictly at the defined mixed-liquid pool: imported_water is measured water actually entering that pool, not all inlet-meter water if some bypasses it; measured_cleaner_mass is actual whole formulation entering it, excluding unused returned/closing stock and spills that never entered. Collect bypass/entry routing by source/event IDs, never guessed shares. Every export/other-fate kg is only the portion derived from the declared liquid-pool inputs and opening inventory, including their solutes/suspended material. Exclude the dry mop/cloth/container, outside carried material that never entered the pool and an entire wet carrier weighed without component evidence. Dry tool fibers or other matter actually released into the pool enter measured_goods_or_other_material_entering_liquid first. Source-component matrices and exclusive stock/export/vapor/other-fate IDs prevent subtracting any pool portion twice; separated dry pool-origin residue is an other fate, not a second whole wet-carrier subtraction. Net closing/opening retained liquid inside a mop is inventory, not also an export. Pool evaporation is internal source removal, not automatically elementary exterior emission; actual capture/storage and exterior transfer require their own traced balances/named cards before completeness when present. Unknown source-pool portions block reconstruction. | V_import; rho_water; cleaner_open; cleaner_purchases; cleaner_close; cleaner_exports; concentration_c; V_actual_discharge; rho_full_liquid; imported_water; measured_cleaner_mass; measured_goods_or_other_material_entering_liquid; opening_liquid_inventory; closing_liquid_inventory; measured_whole_liquid_exports; actual_evaporated_species_mass; other_measured_nonsewer_fates; cp_operations; cp_residue | cleaning_water_kg; cleaner_kg; J | src_method |
| calc_lifetime | building_life; shelf_life; trolley_life; cashbox_life; broom_life; mop_life; pen_life | For asset a, f_a,c,p = x_a,c,p / L_a, where x is the current cohort/beneficiary exposure including assigned idle and L_a is versioned expected total lifetime exposure across all beneficiaries/periods in the same physical driver units. Use building lit/reserved m2*h, shelf occupied/reserved m3*h, trolley loaded+empty+positioning+reserved minutes, cashbox checkout+reserved minutes. One lifetime package contributes f_a,c,p Item(s); divide by N once. Maintain historical cumulative f and x. Any L revision recomputes affected old f, replaces them through signed adjustments and reconciles cumulative responsibilities <=1; never add a fresh complete burden. At retirement replace expected total with actual complete lifetime exposure and correct all past assignments; assign the final residual once with recipient agreement so complete lifetime sum f = 1. Include observed maintenance/EOL in the same complete upstream package version; no second f on its already allocated terminal burden. Missing lifetime, package completeness or beneficiary exposure blocks completion. For broom/mop use cleaned-area*events plus declared reserved exposure; for pen use actual written lines including failed receipts/records. L uses the same units, all beneficiaries and actual remaining usable tool/pen capacity, updated by the same signed lifetime correction; one line is a documented consistent line-definition across all pen users, not assumed ink kg. f_<row_id> denotes f_a,c,p for that card object.  | asset_id; package_scope; package_version; x_a_c_p; L_a; historical_f; historical_x; actual_retirement_exposure; beneficiary_ledger; cp_assets | f_a_c_p; lifetime_correction | src_method |
| calc_carriers | intact_pasta_waste; loose_pasta_waste; pp_waste; carton_waste; receipt_waste; cleaning_effluent | For each physical carrier, net kg = gross scale kg - actual container tare; keep measured wet/as-received state and composition. Allocate directly traced target-source masses first, then any real common remainder by measured source contribution/cleaned-area driver under calc_share. Sum actual unique handoff masses by recipient and route; stock not yet handed off remains stock. Intact and separated routes are mutually exclusive for each portion/source ID; source/component matrices reconcile whole carrier kg without duplicating constituents. Waste provider includes measured loading, haulage with nonzero empty/idle activity and treatment, or named additional activities are required; quantities and route shares apply once. | carrier_id; source_pack_id; portion_id; gross_kg; tare_kg; composition; source_matrix; carrier_stock; recipient; route; provider_boundary; empty_distance; idle_duration; cp_residue | carrier_kg; handoff_reconciliation | src_method; src_retail |
| calc_native_source | all inventory rows | Retain each actual upstream source and support module in its native original configuration g, version, stage, reference object, amount A and denominator D, unit, and full scope; never relabel its existing per-source quantity as one final pack. For each disjoint component X retain the original vector A_X/D and native target exposure U_X,h attributable to this final homogeneous dataset h under the fixed S/F/T/O, all-beneficiary, lifetime and carrier rules. Convert compatible native quantities once: attributed numerator vector V_h = sum_X[(A_X/D) * U_X,h], then V_h/N_h with N_h=N. U_X,h and D must represent the same physical reference and units; preserve measured conversion factors and original fill/BOM. If a verified source already supplies q_X,h per this exact final accepted service, its alternative contribution is q_X,h directly: do not apply allocation, lifetime fraction, upstream factor or division by N again. Record these mutually exclusive raw-native and already-final modes per source/portion/stage and exclude overlaps with operation, original goods, components and provider transport/treatment. A complete object package stays one object; inspect its components for scope without charging them again. Positive native A with zero/unknown D or N, or unknown exposure/conversion, is unnormalizable, never zero. A verified zero target exposure requires actual no-benefit evidence while the source/all-beneficiary total and its burden remain accounted for. Different g or final configurations require their own compatible sources/strata and actual evidence; do not use nominal 500 g or another SKU as a conversion. | source_id; source_version; native_g; final_h; native_A; native_D; component_X; native_stage; native_unit; U_X_h; conversion_factor; mode; source_portion_id; scope_matrix; N_h; cp_goods; cp_operations; cp_assets; cp_residue | V_h; q_X_h | src_method |
| calc_normalize | all inventory rows | q_j = A_j / N for each raw-to-attributed total A_j, in that row physical numerator unit per reference flow; service_out = 1 Item(s). A_j already contains exactly one applicable source/beneficiary/lifetime share. N is from calc_service and must be >0. Do not divide raw meters by gross handovers first, multiply composition/destination shares twice or normalize an already per-service upstream dataset again. Already-final source background contributions use only the exclusive direct q_X,h mode in calc_native_source; this never changes raw foreground card normalization. Keep absolute X, attributable A_j, N, q_j, pool/version and corrections available for audit. | X; A_j; N; q_j; pool_version; correction_id | q_j | src_method |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | all inventory rows | Every unbound row needs one exact actual object/state, property/unit and suitable direct-read identity evidence before usable final data. Official AC is only a historical observed product identity with energy basis, not provider performance. Recheck UUID, state, official bilingual name and property-unit chain/role against original response plus integrity receipt. Candidate unbound identity is disclosed, never declared verified. | Original responses/receipts; row-by-row identity matrix; matching actual specification and no unresolved completion gaps |
| completeness | all inventory rows | Require every protocol field, actual event/stock/meter coverage and complete asset-model inclusion evidence. Negative evidence must tie to route inspections, maintenance/events and equipment/meter registers. Unknown identities/quantities/provider boundaries, open O, unresolved residuals or missing actual occurrence prevent a complete result. Retain uncertain measurements with methods, calibration, error bounds and sensitivity; never substitute zero or invented numerical limits/defaults. | Signed completeness matrix, missing-data register, original calibrations, coverage and quantified uncertainty; configuration/pool versions |
| reconciliation | all inventory rows | Perform source-pack S/F/T/O, gross physical goods, common-meter, formulation stock, full-liquid, carrier and cumulative asset-lifetime reconciliations independently. Trace every normalized row to raw X, one attributed A_j and same N; verify formulas/units and all exact-case IDs/protocol references. Check no original/part, intact/separated, package/operation, meter/submeter or treatment/transport duplication. Method fixes are PCR responsibilities; a later modeller may supply actual amounts/parties, not choose denominator or allocation rules anew. | Source/portion/pool/lifetime matrices, balance residuals, executable arithmetic, versioned corrections and bilingual semantic review |


## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| eligibility | all inventory rows | Reject application if the actual product/pack/channel/manual-ambient route or gates fail class_eligibility, or actual occurrence/absence is unknown. A different manufacturer/brand/model/SKU alone does not fail eligibility; require its own homogeneous dataset and full actual-source evidence. A broader CPC label is not permission to expand this PCR. Verify actual original fill/BOM and contractual release/acceptance; the 2022 manufacturer sheet is a format example, not present supplier conformity or quantity evidence. | src_un; src_pasta |
| quantity | all inventory rows | Require N>0, all original packs resolved with O=0, actual gross movement and independent original-background partition, calibrated raw totals and finite conversions. Raw totals must precede physical allocation and exactly one division by N. Explicitly check revoked-but-retained packs, pure-price adjustments, samples, failed periods and late original-numerator revisions. Unbalanced unknown residuals prevent closure. | src_method |
| coverage | all inventory rows | Require actual complete object-package evidence or the source-authored disjoint missing-component inventory and protocols, plus full beneficiary lifetime correction/residual ledgers. Audit no hidden unknown maintenance, skipped empty/idle activity, source-pack/constituent double counting or duplicated provider utilities/transport/treatment. Any unresolved UUID, actual supplier/composition, missing factor or collection field remains an explicit completion blocker for final verified data. | src_method; src_retail |
| projection | all inventory rows | Compare substantive English/Chinese object, role, conditions, obligation, formula, denominator, unit, UUID and source scope. All mandatory boundary/allocation/collection/calculation/quality/validation duties must remain in supported source fields and regenerated structured guidance, with exact-case row/protocol/rule references and actual one-process protocols. Check generated semantic fields, not only fingerprints. Candidate, localized/atomic markers and passing checks are not methodology approval/publication. | src_method |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Declared manual ambient retail-service module, per one final-accepted original pack. Add actual S receiving backgrounds once for a full sold-product system under upstream_once; this is not a whole-food footprint. |
| allowed_use | Any admitted manufacturer/SKU under class_eligibility, with one homogeneous actual configuration per dataset and its own complete collection, identity and package proofs; compare only equivalent service boundary and responsibility state |
| excluded_use | Other foods/routes or assumed 0.5kg equivalents; total pasta footprint without S upstream and actual consumer stages; final verified/published data while any identity/package/quantity gap remains |
| required_metadata | actual SKU and ingredient/species declaration; nominal 500-g PP-bag format with actual receiving fill/BOM and lot; non-specialized walk-in final-use channel; supplier-unloaded receiving gate and acceptance gate; manual ambient route and absence evidence; prospective configuration pool and follow-up cutoff; final acceptance with revocation and physical fate histories; source-pack backgrounds and S/F/T/O ownership; complete asset-package scopes and lifetime ledger; direct/common meter boundaries and idle allocation; waste-carrier recipients and included transport/treatment; unresolved flow identities and uncertainty |
| required_quality_disclosure | Raw totals, source-pack histories/actual fills/BOM, responsibility partition and all physical gates; all unknown IDs, original evidence, provider scopes, attribution/lifetime/idle ledgers, balances, coverage/uncertainty, corrections and source applicability limits |
| update_trigger | A different admitted manufacturer/SKU requires its own homogeneous dataset and source evidence under class_eligibility, not a PCR extension by identifier alone. Any dataset SKU, ingredients, film/BOM/fill, gates, acceptance/revocation, route/equipment, package/provider scope, meter/driver, lifetime/maintenance/retirement, recipient/transport, evidence or late event changes require source-level bilingual review, correction and normal structured regeneration. |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| src_un | official_guidance | UN Statistics Division, CPC Version 3.0, subclass 62129 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62129; goods group237/class2371 hierarchy: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/237 | Groups231,232,237 and class2399 establish classification coverage. Group237 contains this pasta subset; no environmental factor or product-quality limit. |
| src_pasta | literature | Paone Distribuzione Srl, Spaghetti item210220 data sheet, Rev00, 20 January2022, hosted by Italian Trade Agency; https://www.ice.it/en/my-home/repository/vetrine/546920/1674645309.69.pdf | Two-page historical manufacturer example supports dry durum-semolina spaghetti and nominal500g PP-film pack with taped cardboard outer case; actual foreground SKU/fill/BOM/quality remain to be collected. No nutrition, moisture, legal-limit, shelf-life, cooking or logistics figures are inventory defaults or current compliance evidence. |
| src_retail | literature | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector, EUR25998EN,2013; https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Executive-summary input/output scope and sections2.1.6.7,2.4.6.1–2.4.6.2 support inspection of lighting, water/chemicals and actual waste handling. Historical sector context only; no benchmarks, energy shares, losses or factors adopted. Specific route, packages and equations are this PCR design and require foreground evidence. |
| src_method | method_factor | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, chapters6,7,9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Unit-of-analysis, boundary and subdivision-before-allocation principles inform the disclosed service. This PCR fixes its own source-pack responsibility, drivers, lifetime equations and collection protocols; the standard does not prescribe these retail formulas. No full-standard-conformity claim or quantitative default. |
