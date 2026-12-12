---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fish-and-other-seafood
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Ambient specialized-store retail of original sealed olive-oil sardine tins

## 1. Scope and Applicability

This PCR defines incremental physical specialist-store retail methodology for unspiced intact preserved sardine tins. b_scope, b_gate and b_route fix applicability and actual gates; these design choices do not assert full standard conformity or that a particular shop already qualifies.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fish-and-other-seafood |
| classification_refs | CPC 3.0 62224; narrower; preserved group212 |
| covered_products | Specialist counter retail of original sealed metal tins of unspiced thermally preserved Sardina pilchardus with olive oil and salt; actual brand, fill and recipe/BOM define g |
| excluded_products | Live/fresh/chilled/frozen fish; other species, spiced/other-medium recipes or preservation routes; nonmetal/giftbox/mixed-SKU packages; opened sale and processing |
| representative_product | NURI Sardines in Olive Oil125g and Lata barcode5601268100072 are commercial locator cases only, not species, formulation, mass, wrapping or branch-stock defaults |
| production_route | Physical specialist store ambient receiving/display/counter acceptance; b_route conditions evidenced for all served areas |
| market_state | Preserved cooked sardines in olive oil in an original intact tin; nominal net contents include oil and differ from drained fish, dry matter, can-shell and whole-package gross mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Physical specialist-store retail service of an intact tin, distinct from tin manufacture |
| How much | One final-valid acceptance service of one distinct original tin;Q final services form the common pool denominator |
| How well | Verified same species/SKU/lot/original closure/state; no opened sale; actual acceptance gate, not a food-compliance assurance |
| How long or cycle | Full receiving-to-final-valid-handover/fate cycle, including failures, returns and later revisions |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Physical specialist-store retail service for one intact original olive-oil sardine tin |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | branch and physical specialist channel; actual SKU and lot label; species and full formulation; original closure/coating/label/wrap BOM; nominal versus actual gross/net/drained masses; pool start/end and version; acceptance and reversal history; original source and S/F/T/O owner; all support beneficiaries and absences; actual provider stages and reference units; asset history and lifetime exposure; waste state and actual final treatment |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | service_out; failed_tin; supplier_handover; external_unaccepted | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count complete original tins and services separately; no125g mass conversion or fish-count substitution. |
| m_ac | ac | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; convert once under c_ops. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual complete tin received at shop; original manufacture separated at supplier-dispatch gate |
| starting_condition_role | foreground_receiving_gate |
| product_classification_scope | CPC3.0:62224; narrower preserved212 subset |
| recursive_input_rule | Do not recursively replace goods with another retail service;failed_tin is the independent goods production source coupled once under a_goods |
| upstream_dataset_requirement | Exact goods W, independent inbound I and support vectors/reference D/stages/owners;b_completion |
| disclosure | Disclose incremental RETAIL, S exclusion,F input,T/O continuity and every unknown;GOODS separately declared |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all inventory rows | Admit only physical specialist-store counter retail of original unopened metal tins of unspiced thermally preserved Sardina pilchardus in olive oil and salt. Verify species, full recipe, olive-oil grade/refining state, thermal preservation, released ambient storage and actual pack/lot from supplier release, original label and measured BOM; brand and nominal fill are not gates. For the NURI case only, Lata and manufacturer descriptions differ in completeness: resolve actual lot identity instead of importing adjacent spicy recipes or Shopify shipping weight. Record the actual original closure/coating/label and any paper wrap, never assume every brand has it. Exclude other species/media, spiced recipes, nonmetal containers, giftboxes/mixed-SKU packages, decanting, opening for sale, fish preparation, ice/chilled/frozen/live routes. Group212 preserved goods remains the narrower subset;042/043/044/045/049 are outside. Branch assortment/channel, actual label, receiving and counter handover must be evidenced; cafe, tours, wholesale and distance sales are separate beneficiaries. | `un-cpc62224`; `nuri-manufacturer`; `lata-nuri`; `pinhais-shop` |
| class_scope | all inventory rows | Reusable class: original sealed metal tins of unspiced heat-preserved Sardina pilchardus, olive oil and salt, ambient physical specialist-counter retail. Olive-oil state/grade, fish count, fill, pack and wrap are actual configuration data, never NURI defaults. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer or pack size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean bag/can or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc62224; nuri-manufacturer; lata-nuri |
| b_gate | all inventory rows | The incremental RETAIL system begins at actual store receiving and includes receipt inspection, ambient stocking, shelf/counter handling, checkout, returns, quarantine and all attributable failed operations until final fate, plus attributable support supply chains and capital. The original goods source W_i covers manufacture and original complete packing at supplier dispatch, not inbound transport I_i. Successful S goods W/I are outside RETAIL; failed F originals enter failed_tin once. T responsibility continues to a named downstream owner; O remains open with its original source. These are background responsibilities, not physical exchanges. Add S only in a separately named GOODS system. A provider bundling inbound must supply evidenced disjoint stage vectors; unknown separation blocks completeness. Actual transport, operations and losses caused by returns remain in RETAIL regardless of financial settlement. | `ghg-product-2011` |
| b_route | all inventory rows | This ambient route admits no merchandise refrigeration, ice/water display, heat treatment, stationary combustion, heating/cooling plant or refrigerant equipment serving the target, whether direct, shared, landlord, leased, temporary or standby. Prove absence for every served space and open/closed/idle/maintenance interval, including purchased nonrefrigerant heat; absence of sales is not evidence. Actual lighting, ventilation fans, POS, network and local security remain included. No external cloud-video service or on-site cleaning formulation other than supplied water is admitted without reviewed atomic extension. This is an applicability gate, not a claim that the named factory shop satisfies it. Unknown plant or chemical use is incomplete, not zero. No biological respiration method applies to the preserved cooked merchandise; sealed packaging alone is not the justification. Evidence of a different product state or leaking/fermenting reaction requires quarantine and reviewed state/path-specific extension; no inferred outdoor emission from mass loss. | `nuri-manufacturer`; `retail-jrc-2013` |
| b_completion | all inventory rows | Every actual additional source requires its own named atomic card, one-flow identity, actual provider reference quantity D_j and vector z_j, original records and bilingual synchronization before dataset completeness. Mandatory actual support is covered here by AC, water, cleaning effluent, thermal paper, carton, internet, payment, external administration, optional routine laboratory examination and the distinct capital rows. Provider-paid staff wages are not a substitute for the physical resources of a contracted service. Fix stage membership by source/event/time/asset constituents, not provider name alone. Restore each normalized external vector to raw C_j=z_j*D_j; already raw C_j stays raw. For identical exchange/property/unit/stage keys only, completed numerator N_k=N_core_k+sum(C_j_k*a_j_h), with source-ID/event deduplication, then N_k/Q once. Never combine kg/MJ/count, re-add AC or failed originals, or re-normalize an already final inventory card. All necessary modules are completed before any complete-RETAIL claim; current candidate does not assert a measured complete inventory. | `ghg-product-2011` |
| b_presence | all inventory rows | For each conditional asset, network/payment/admin/lab service, carrier and movement, cp_asset/cp_support/cp_waste/cp_transport retain actual presence, exact scope and measured quantity, or complete-period absence evidence. Unknown is never a zero quantity. Each asset model and complete bounded repair contract is homogeneous per card; replace with model-specific parallel atomic cards if multiple models/contracts exist before dataset completeness. No shopping bag, separate sale label, reusable pallet/crate, or other support can silently disappear: actual new objects need fixed source/quantity/owner methods and named cards before completeness. The stated carton includes only its complete verified manufacture; original tin wrapping is in W_i. In every formula a proven zero shared source omits its ratio entirely; each positive shared source requires known finite positive full same-unit denominators. No-source absence needs evidence, not a default. | `ghg-product-2011` |
| b_source_stages | failed_tin; carton; roll_core; roll_wrapper; thermal_paper; ac; internet; payment; admin; lab; all inventory rows | W_i means only original complete retail-can manufacture/contents/closure/coating/label/paper wrap at supplier dispatch; separately listed secondary shipping cartons are excluded from W_i. Verify original supplier stage/BOM scope. If a full supplier vector includes the same cartons, obtain independently evidenced component/process-subdivision vectors and conserve C_supplier_total=sum_i(W_i)+sum_carton(V_carton)+sum_other_named(V_other) per identical exchange/property/unit/stage key after C_supplier_total=z_supplier*D_supplier in normalized mode or actual raw-source mode. Count each actual carton_ID vector once through carton under its original first-opening owner map; never deduct a scalar carton mass fraction from an environmental vector. Unknown source separation blocks completeness. The complete original thermal roll similarly conserves its independently evidenced paper/core/wrapper component vectors under c_roll. For every external provider, only the exact same foreground local source_ID/event/time/asset/stage vector already in this shop may be removed as overlap, with measured boundary evidence and identical exchange/property/unit keys. A remote provider own energy, building, equipment, consumables and treatment remain in the actual complete service background. Never exclude provider energy/capital merely because this shop also has an AC/asset row or the flow UUID matches. Keep original complete provider vector, original D, exact removed local-overlap vector and conservation reconciliation; unknown overlap is incomplete, not an assumed deduction. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Specialist retail of intact preserved sardine tins | required | b_scope; b_gate; b_route | foreground retail service | service_out;1 Item(s) |

### Process: Intact-tin retail (`retail`)

#### Inputs

##### Product flows

###### Complete original olive-oil sardine tin (`failed_tin`)

Original complete tin production source assigned to F under a_goods; include contents, closure, coating and original wrap exactly once, excluding separate inbound.

- Selected flow: Complete original olive-oil sardine tin
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `ghg-product-2011`

###### Alternating current (`ac`)

Actual shop lighting, fan, checkout, network and local security operation from the raw cumulative-register or logged-mean-power mode in c_ops. Deduplicate only exact already included local events; external providers own remote energy is retained under c_provider_overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_h_MJ/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ops`
- Sources: `ghg-product-2011`

###### Supplied tap water (`water`)

Imported water at the shop meter for actual water-only shelf/floor wiping; c_clean.

- Selected flow: Tap Water `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: W_h_kg/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `ghg-product-2011`

###### Thermal receipt paper including coating (`thermal_paper`)

Actual net paper source withdrawn for receipts including failed prints; a_materials and c_material.

- Selected flow: Thermal receipt paper including coating
- Flow property / unit: Mass / kg
- Amount rule: G_paper_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Complete corrugated shipping carton with its closures and printing (`carton`)

One actual complete carton model/BOM; first-opening or pre-first-use loss ownership in a_materials, not net sardine kg. The same carton source is expressly excluded from original W_i, or conserved through verified component separation under b_source_stages; no double carton acquisition.

- Selected flow: Complete corrugated shipping carton with its closures and printing
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_carton_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Fixed-line internet access connection (`internet`)

One actual access contract connection-hour; excludes POS payment, external administration, shop electricity and capital; c_support.

- Selected flow: Fixed-line internet access connection
- Flow property / unit: Time / h
- Amount rule: H_net_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Card-payment authorization service (`payment`)

Actual unique authorization attempts, including failed/reversed; allocate multi-line baskets once by measured processing seconds under c_support.

- Selected flow: Card-payment authorization service
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_auth_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### External retail bookkeeping service (`admin`)

Actual contracted bookkeeping work hours, with all-beneficiary job processing seconds; c_support.

- Selected flow: External retail bookkeeping service
- Flow property / unit: Time / h
- Amount rule: H_admin_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Laboratory examination of one submitted complete sardine tin (`lab`)

Conditional routine quality investigation under the actual assay contract; no assumed method or amount. Manufacturing of sacrificed original is F once. Contract fixes sample carriage, analysis resources and residues; c_support.

- Selected flow: Laboratory examination of one submitted complete sardine tin
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_lab_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Complete structural shell of the serving retail room (`shell`)

One actual complete structural room-shell instance only, with independently measured original manufacturer/site scope and no automatic interior-finish, counter, shelf or printer inclusion. c_asset restores its complete instance vector; c_area fixes interior serving-floor m2*h for e,L and final all-history E.

- Selected flow: Complete structural shell of the serving retail room
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_shell_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete freestanding retail display shelf (`shelf`)

One actual complete freestanding display shelf model/BOM. c_area fixes the sum of measured usable horizontal tier surfaces, excluding front elevation/floor footprint as alternatives. A proved same shelf-counter asset is recorded once under canonical counter with one union-surface history, never a second shelf acquisition.

- Selected flow: Complete freestanding retail display shelf
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_shelf_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete retail electric luminaire (`luminaire`)

One actual complete homogeneous model/BOM manufacturing-and-installation source. Apply a_capital and c_asset with its own exposure unit; this input is lifetime-attributed acquisition, not operation or repeated retirement acquisition.

- Selected flow: Complete retail electric luminaire
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_luminaire_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete electric ventilation fan (`fan`)

One actual complete homogeneous model/BOM manufacturing-and-installation source. Apply a_capital and c_asset with its own exposure unit; this input is lifetime-attributed acquisition, not operation or repeated retirement acquisition.

- Selected flow: Complete electric ventilation fan
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_fan_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete local checkout computer (`pos`)

One actual complete checkout computer model/BOM with reserved-device-time h lifetime attribution. No printer is assumed inside it; the named printer input covers the actual thermal receipt printing device. Integrated objects require verified original scope/component-vector evidence under a_asset_objects, never two whole sources.

- Selected flow: Complete local checkout computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_pos_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete card-payment terminal (`terminal`)

One actual complete homogeneous model/BOM manufacturing-and-installation source. Apply a_capital and c_asset with its own exposure unit; this input is lifetime-attributed acquisition, not operation or repeated retirement acquisition.

- Selected flow: Complete card-payment terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_terminal_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete internet router (`router`)

One actual complete homogeneous model/BOM manufacturing-and-installation source. Apply a_capital and c_asset with its own exposure unit; this input is lifetime-attributed acquisition, not operation or repeated retirement acquisition.

- Selected flow: Complete internet router
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_router_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete local video surveillance kit with recorder and drive (`security`)

One actual complete homogeneous model/BOM manufacturing-and-installation source. Apply a_capital and c_asset with its own exposure unit; this input is lifetime-attributed acquisition, not operation or repeated retirement acquisition.

- Selected flow: Complete local video surveillance kit with recorder and drive
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_security_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete reusable cotton cleaning cloth (`wipe`)

One actual complete homogeneous model/BOM manufacturing-and-installation source. Apply a_capital and c_asset with its own exposure unit; this input is lifetime-attributed acquisition, not operation or repeated retirement acquisition.

- Selected flow: Complete reusable cotton cleaning cloth
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_wipe_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Mass-bound loaded road freight carriage (`loaded_carriage`)

Actual matching vehicle/source/segment activity under a_transport and c_transport, including failed/return legs; provider vectors and denominator are independently retained.

- Selected flow: Mass-bound loaded road freight carriage
- Flow property / unit: Mass*distance / t*km
- Amount rule: A_loaded_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Empty road freight vehicle travel (`empty_carriage`)

Actual matching vehicle/source/segment activity under a_transport and c_transport, including failed/return legs; provider vectors and denominator are independently retained.

- Selected flow: Empty road freight vehicle travel
- Flow property / unit: Vehicle distance / vehiclekm
- Amount rule: A_empty_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Powered stationary operation of a freight vehicle (`idle_carriage`)

Actual matching vehicle/source/segment activity under a_transport and c_transport, including failed/return legs; provider vectors and denominator are independently retained.

- Selected flow: Powered stationary operation of a freight vehicle
- Flow property / unit: Vehicle time / vehicleh
- Amount rule: A_idle_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete structural shell of the serving retail room (`maint_shell`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete structural shell of the serving retail room
- Flow property / unit: Time / h
- Amount rule: H_maint_shell_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete freestanding retail display shelf (`maint_shelf`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete freestanding retail display shelf
- Flow property / unit: Time / h
- Amount rule: H_maint_shelf_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete retail electric luminaire (`maint_luminaire`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete retail electric luminaire
- Flow property / unit: Time / h
- Amount rule: H_maint_luminaire_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete electric ventilation fan (`maint_fan`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete electric ventilation fan
- Flow property / unit: Time / h
- Amount rule: H_maint_fan_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete local checkout computer (`maint_pos`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete local checkout computer
- Flow property / unit: Time / h
- Amount rule: H_maint_pos_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete card-payment terminal (`maint_terminal`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete card-payment terminal
- Flow property / unit: Time / h
- Amount rule: H_maint_terminal_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete internet router (`maint_router`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete internet router
- Flow property / unit: Time / h
- Amount rule: H_maint_router_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete local video surveillance kit with recorder and drive (`maint_security`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete local video surveillance kit with recorder and drive
- Flow property / unit: Time / h
- Amount rule: H_maint_security_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete reusable cotton cleaning cloth (`maint_wipe`)

Actual same-model bounded maintenance work-hour with its original signed job resource vector, including specified real repair parts, excluding separately recorded asset freight and terminal treatment. No assumed annual service or aggregate repair-material mass; c_asset_events. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete reusable cotton cleaning cloth
- Flow property / unit: Time / h
- Amount rule: H_maint_wipe_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of intact sealed sardine tins (`handle_intact`)

Actual contract work-hours for receipt/rejection/return/partial processing attempts of this defined carrier, with original job-specific resources and matching provider unit. Excludes its uniquely completed treatment U, separate freight and repeated contained materials; c_handling.

- Selected flow: Reception and partial-attempt handling of intact sealed sardine tins
- Flow property / unit: Time / h
- Amount rule: H_handle_intact_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of damaged sardine tins with residue (`handle_damaged`)

Actual contract work-hours for receipt/rejection/return/partial processing attempts of this defined carrier, with original job-specific resources and matching provider unit. Excludes its uniquely completed treatment U, separate freight and repeated contained materials; c_handling.

- Selected flow: Reception and partial-attempt handling of damaged sardine tins with residue
- Flow property / unit: Time / h
- Amount rule: H_handle_damaged_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of captured sardine and olive-oil spill (`handle_spill`)

Actual contract work-hours for receipt/rejection/return/partial processing attempts of this defined carrier, with original job-specific resources and matching provider unit. Excludes its uniquely completed treatment U, separate freight and repeated contained materials; c_handling.

- Selected flow: Reception and partial-attempt handling of captured sardine and olive-oil spill
- Flow property / unit: Time / h
- Amount rule: H_handle_spill_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of whole water-based cleaning effluent (`handle_effluent`)

Actual contract work-hours for receipt/rejection/return/partial processing attempts of this defined carrier, with original job-specific resources and matching provider unit. Excludes its uniquely completed treatment U, separate freight and repeated contained materials; c_handling.

- Selected flow: Reception and partial-attempt handling of whole water-based cleaning effluent
- Flow property / unit: Time / h
- Amount rule: H_handle_effluent_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of complete discarded corrugated cartons (`handle_carton`)

Actual contract work-hours for receipt/rejection/return/partial processing attempts of this defined carrier, with original job-specific resources and matching provider unit. Excludes its uniquely completed treatment U, separate freight and repeated contained materials; c_handling.

- Selected flow: Reception and partial-attempt handling of complete discarded corrugated cartons
- Flow property / unit: Time / h
- Amount rule: H_handle_carton_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of discarded thermal receipt paper (`handle_paper`)

Actual contract work-hours for receipt/rejection/return/partial processing attempts of this defined carrier, with original job-specific resources and matching provider unit. Excludes its uniquely completed treatment U, separate freight and repeated contained materials; c_handling.

- Selected flow: Reception and partial-attempt handling of discarded thermal receipt paper
- Flow property / unit: Time / h
- Amount rule: H_handle_paper_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Complete disposable paperboard core of the original thermal-paper roll (`roll_core`)

One actual homogeneous original paperboard tube model/BOM independently counted and supplier-verified. Its manufacture is separate from net paper and protective-wrapper vectors only after c_roll proves exact full-roll component-vector conservation; no assumed zero core.

- Selected flow: Complete disposable paperboard core of the original thermal-paper roll
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_core_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Complete original protective wrapper of the thermal-paper roll (`roll_wrapper`)

One real bounded original wrapper model/BOM including its actual film/paper/closure/label components as delivered; verify composition and number of contained original rolls, never assume pure polyethylene. Manufacturing/first-opening responsibility under c_roll is separate from paper/core and receiving carton.

- Selected flow: Complete original protective wrapper of the thermal-paper roll
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_wrapper_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of original thermal-roll paperboard core (`handle_core`)

Actual source-specific handling work-hours and exact original job vector for rejected/returned/partial attempts; c_handling excludes full U treatment, separate freight and duplicate local source stages.

- Selected flow: Reception and partial-attempt handling of original thermal-roll paperboard core
- Flow property / unit: Time / h
- Amount rule: H_handle_core_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of original thermal-roll protective wrapper (`handle_wrapper`)

Actual source-specific handling work-hours and exact original job vector for rejected/returned/partial attempts; c_handling excludes full U treatment, separate freight and duplicate local source stages.

- Selected flow: Reception and partial-attempt handling of original thermal-roll protective wrapper
- Flow property / unit: Time / h
- Amount rule: H_handle_wrapper_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Complete freestanding retail checkout counter (`counter`)

One actual complete physically identified homogeneous model/BOM installation source under a_capital and c_asset, with required object/area/exposure gates in a_asset_objects and c_area. Manufacturing/installation excludes independently listed fixtures, shop operation and separately recorded event stages; no assumed inclusion in shell or computer.

- Selected flow: Complete freestanding retail checkout counter
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_counter_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete freestanding retail checkout counter (`maint_counter`)

Actual bounded same-object maintenance/repair job work-hours with exact original signed resource vector, actual parts and providerD; c_asset_events and c_provider_overlap. Freight, local shop power and uniquely full terminal treatment are excluded only where the exact same actual source/stage is separately present. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete freestanding retail checkout counter
- Flow property / unit: Time / h
- Amount rule: H_maint_counter_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete fixed interior surface finishes of the serving retail room (`finishes`)

One actual complete physically identified homogeneous model/BOM installation source under a_capital and c_asset, with required object/area/exposure gates in a_asset_objects and c_area. Manufacturing/installation excludes independently listed fixtures, shop operation and separately recorded event stages; no assumed inclusion in shell or computer.

- Selected flow: Complete fixed interior surface finishes of the serving retail room
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_finishes_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete fixed interior surface finishes of the serving retail room (`maint_finishes`)

Actual bounded same-object maintenance/repair job work-hours with exact original signed resource vector, actual parts and providerD; c_asset_events and c_provider_overlap. Freight, local shop power and uniquely full terminal treatment are excluded only where the exact same actual source/stage is separately present. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete fixed interior surface finishes of the serving retail room
- Flow property / unit: Time / h
- Amount rule: H_maint_finishes_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Complete thermal receipt printer (`printer`)

One actual complete physically identified homogeneous model/BOM installation source under a_capital and c_asset, with required object/area/exposure gates in a_asset_objects and c_area. Manufacturing/installation excludes independently listed fixtures, shop operation and separately recorded event stages; no assumed inclusion in shell or computer.

- Selected flow: Complete thermal receipt printer
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_printer_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Contracted maintenance of complete thermal receipt printer (`maint_printer`)

Actual bounded same-object maintenance/repair job work-hours with exact original signed resource vector, actual parts and providerD; c_asset_events and c_provider_overlap. Freight, local shop power and uniquely full terminal treatment are excluded only where the exact same actual source/stage is separately present. Maintenance includes actual scheduled care, preventive upkeep, cleaning/laundering where relevant and fault repair, with original event resources; it is not limited to breakdown repair or a fictional yearly allowance.

- Selected flow: Contracted maintenance of complete thermal receipt printer
- Flow property / unit: Time / h
- Amount rule: H_maint_printer_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of accepted mixed demolition carrier from the serving-room structural shell (`handle_terminal_shell`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of accepted mixed demolition carrier from the serving-room structural shell
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_shell_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete freestanding retail display shelf (`handle_terminal_shelf`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete freestanding retail display shelf
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_shelf_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete retail electric luminaire (`handle_terminal_luminaire`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete retail electric luminaire
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_luminaire_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete electric ventilation fan (`handle_terminal_fan`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete electric ventilation fan
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_fan_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete local checkout computer (`handle_terminal_pos`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete local checkout computer
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_pos_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete card-payment terminal (`handle_terminal_terminal`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete card-payment terminal
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_terminal_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete internet router (`handle_terminal_router`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete internet router
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_router_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete local video surveillance kit with recorder and drive (`handle_terminal_security`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete local video surveillance kit with recorder and drive
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_security_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete reusable cotton cleaning cloth (`handle_terminal_wipe`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete reusable cotton cleaning cloth
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_wipe_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete freestanding retail checkout counter (`handle_terminal_counter`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete freestanding retail checkout counter
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_counter_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of accepted mixed removal carrier from the fixed retail-room interior finishes (`handle_terminal_finishes`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of accepted mixed removal carrier from the fixed retail-room interior finishes
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_finishes_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Reception and partial-attempt handling of end-of-life complete thermal receipt printer (`handle_terminal_printer`)

Actual source-specific reception/rejection/return/partial-treatment work-hours for this identified terminal carrier only, with its independent original contract/vectorD and event-stage IDs. c_terminal_handling assigns actual resources to the original asset and then one all-history lifetime fraction; it excludes that carrier uniquely completed full U treatment and exact already recorded freight/local stages. This is not maintenance of the working asset.

- Selected flow: Reception and partial-attempt handling of end-of-life complete thermal receipt printer
- Flow property / unit: Time / h
- Amount rule: H_terminal_handle_printer_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Physical specialist-store retail service for one intact original olive-oil sardine tin (`service_out`)

The service, not merchandise manufacture: final valid acceptance of one unique intact original tin under a_service.

- Selected flow: Physical specialist-store retail service for one intact original olive-oil sardine tin
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_goods`
- Sources: `ghg-product-2011`

###### Intact original olive-oil sardine tin handed to supplier (`supplier_handover`)

Physical gross supplier-handover satellite only, unique original/event pairs; no negative manufacture or avoided-product credit. Continuing original owner and actual returns are retained. Physical custody quantity and W/I responsibility are independent; a_custody forbids co-product/substitution/negative-background credit.

- Selected flow: Intact original olive-oil sardine tin handed to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_supplier_events_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `ghg-product-2011`

###### Intact original olive-oil sardine tin retained by customer without valid acceptance (`external_unaccepted`)

Actual current external invalid custody satellite; named recipient/state and F/T/O background responsibility, not service or automatic shop waste. Physical custody quantity and W/I responsibility are independent; a_custody forbids co-product/substitution/negative-background credit.

- Selected flow: Intact original olive-oil sardine tin retained by customer without valid acceptance
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_external_invalid_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: `ghg-product-2011`

##### Waste flows

###### Discarded intact original sardine tin with sealed contents and original wrap (`intact_tin_waste`)

Complete unopened tin/contents/original-wrap carrier accepted and fully treated in the exact matching state; use independently measured U_intact_h, while D_intact_h is separate dispatch QA. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Discarded intact original sardine tin with sealed contents and original wrap
- Flow property / unit: Mass / kg
- Amount rule: U_intact_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Damaged sardine tin with its physically retained fish and oil residue (`damaged_tin_waste`)

Actual damaged can/residue carrier mass, excluding separately captured spill; requires signed receiver acceptance of actual constituents/state. Actual amount is unique fully treated same-state receiver pretreatment intake U under c_waste; direct dispatch D is separate raw custody QA, not treatment quantity. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Damaged sardine tin with its physically retained fish and oil residue
- Flow property / unit: Mass / kg
- Amount rule: U_damaged_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Captured sardine and olive-oil spill (`captured_spill`)

Actual separately collected fish/oil mixture; excludes portions already in effluent, wipe or damaged tin; no inferred spill from missing stock. Actual amount is unique fully treated same-state receiver pretreatment intake U under c_waste; direct dispatch D is separate raw custody QA, not treatment quantity. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Captured sardine and olive-oil spill
- Flow property / unit: Mass / kg
- Amount rule: U_spill_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Whole water-based retail cleaning effluent (`cleaning_effluent`)

Whole cleaning liquid carrier at receiver pretreatment gate, unique completed-treatment U_effluent_h under c_waste. Shop outlet direct V*rho is independent D_effluent_h under c_clean; no supply-balance or stock subtraction. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Whole water-based retail cleaning effluent
- Flow property / unit: Mass / kg
- Amount rule: U_effluent_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `ghg-product-2011`

###### Discarded complete corrugated shipping carton (`carton_waste`)

Complete discarded carton carrier at receiver pretreatment gate, unique fully treated U_carton_h; separate actual dispatch D_carton_h and prior acquisition ownership are retained. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Discarded complete corrugated shipping carton
- Flow property / unit: Mass / kg
- Amount rule: U_carton_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Discarded thermal receipt paper (`paper_waste`)

Thermal-paper carrier at receiver pretreatment gate, unique fully treated U_paper_h; actual dispatch D_paper_h and printed/unused original source states remain separate. Cores/wrappers are not this flow. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Discarded thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: U_paper_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Accepted mixed demolition carrier from the serving-room structural shell (`terminal_shell`)

Actual separately identified mixed demolition carrier from this room structural shell, with measured known composition/state and signed receiver acceptance of that whole mixture. U_terminal_shell_h is original independently weighed same-state pretreatment intake uniquely fully treated, attributed by the original shell lifetime fractions. This is not delivery of an intact room/building. Segregated removed components have their own actual carrier measurements and atomic cards; direct already-net mixed-carrier weighing never subtracts them again. No traceable scope/acceptance means incomplete.

- Selected flow: Accepted mixed demolition carrier from the serving-room structural shell
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_shell_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete freestanding retail display shelf (`terminal_shelf`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete freestanding retail display shelf
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_shelf_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete retail electric luminaire (`terminal_luminaire`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete retail electric luminaire
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_luminaire_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete electric ventilation fan (`terminal_fan`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete electric ventilation fan
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_fan_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete local checkout computer (`terminal_pos`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete local checkout computer
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_pos_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete card-payment terminal (`terminal_terminal`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete card-payment terminal
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_terminal_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete internet router (`terminal_router`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete internet router
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_router_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete local video surveillance kit with recorder and drive (`terminal_security`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete local video surveillance kit with recorder and drive
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_security_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete reusable cotton cleaning cloth (`terminal_wipe`)

Actual same-state whole-asset net carrier kg at receiver pretreatment gate that is uniquely fully treated, lifetime-attributed under c_asset_events. Direct net weighing and component reconstruction are exclusive. All prior actual gross dispatch/return attempts remain raw QA and actual handling/freight resources.

- Selected flow: End-of-life complete reusable cotton cleaning cloth
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_wipe_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Discarded original thermal-roll paperboard core (`core_waste`)

Actual separately identified same-state complete component carrier at receiver pretreatment gate with measured composition and signed acceptance; unique completed treatment U under c_waste, independent gross dispatch/returns retained. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Discarded original thermal-roll paperboard core
- Flow property / unit: Mass / kg
- Amount rule: U_core_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Discarded original thermal-roll protective wrapper (`wrapper_waste`)

Actual separately identified same-state complete component carrier at receiver pretreatment gate with measured composition and signed acceptance; unique completed treatment U under c_waste, independent gross dispatch/returns retained. The U demand includes only unique proven completed original PRE-intake portions under c_waste; no total-receiver-R weighting of completed demand.

- Selected flow: Discarded original thermal-roll protective wrapper
- Flow property / unit: Mass / kg
- Amount rule: U_wrapper_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### End-of-life complete freestanding retail checkout counter (`terminal_counter`)

Actual identified same-state complete-object net carrier at receiver pretreatment gate, matching the exact actual model/BOM and signed acceptance; unique fully treated U under c_asset_events and original all-history lifetime fractions. Direct net weighing and component reconstruction are exclusive; detached printer parts/counter contents and all actual gross dispatch/return/partial attempts remain separately measured.

- Selected flow: End-of-life complete freestanding retail checkout counter
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_counter_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Accepted mixed removal carrier from the fixed retail-room interior finishes (`terminal_finishes`)

Actual identified removal mixture from these same known floor/wall/ceiling finish constituents only, with measured state/composition and signed receiver acceptance. This is a real mixed carrier, not an intact installed room. Independently measured original pretreatment U is uniquely fully treated under c_asset_events; separated structural shell/fixtures/parts and all prior dispatch/return/partial events remain distinct. Direct already-net carrier weighing never subtracts removed parts again.

- Selected flow: Accepted mixed removal carrier from the fixed retail-room interior finishes
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_finishes_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### End-of-life complete thermal receipt printer (`terminal_printer`)

Actual identified same-state complete-object net carrier at receiver pretreatment gate, matching the exact actual model/BOM and signed acceptance; unique fully treated U under c_asset_events and original all-history lifetime fractions. Direct net weighing and component reconstruction are exclusive; detached printer parts/counter contents and all actual gross dispatch/return/partial attempts remain separately measured.

- Selected flow: End-of-life complete thermal receipt printer
- Flow property / unit: Mass / kg
- Amount rule: U_terminal_printer_h/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_service | service_out; failed_tin; supplier_handover; external_unaccepted | Freeze pool_ID/configuration/branch/start/end and persistent original_ID before observing outcomes; retain all open, closed, failed and zero-sale cohorts in the same prospectively fixed configuration pool. Q is the number of distinct original_ID with final valid physical consumer acceptance under that pool, counted once; revocation removes validity even without return, while a price-only refund with valid acceptance leaves Q unchanged. No second subtraction of revoked IDs. A returned/resold original never creates a new original or two final services. Late revisions replace original numerator, Q, source owners and fate versions, with actual dates; do not transfer burdens to a newly successful period. Q=0 is unnormalizable; retain raw resources and obligations. | `ghg-product-2011` |
| a_sources | all inventory rows | Direct measured subdivision has priority. For each homogeneous original source record, q_h=q_direct_h+q_shared*a_h. For facilities lighting/fixed-room pools a_h=served_area_time_h/sum_all(served_area_time); for POS/router/fan/security equipment a_h=reserved_device_seconds_h/sum_all(reserved_device_seconds). Split independently measured active/idle/fixed source pools before using different drivers; never add unlike driver units. Include every actual beneficiary, failed reservation, idle/closed interval and shared cafe/tour activity. Measured disjoint electricity circuits are summed; subtract a submeter only from a parent that actually contains it, once. All-beneficiary denominators must be positive and known; reconcile attributed amounts to each full measured source without normalizing known shares to hide unknown portions. cp_ops and c_ops fix the corresponding measurements. If q_shared=0 in a proven direct-only source, do not evaluate a_h or any shared denominator; use actual q_direct_h. A positive shared source requires a finite, known, positive complete same-unit denominator. | `ghg-product-2011` |
| a_goods | failed_tin; supplier_handover; external_unaccepted; intact_tin_waste; damaged_tin_waste; captured_spill | Each original i has independent actual received count, intact-package gross mass and original manufacturing vector W_i, with one current one-hot S/F/T/O responsibility and its original pool/version. N_F=sum_i(F_i); failed_tin=N_F/Q uses the actual homogeneous complete-original source vectors, not edible fish kg or nominal125g. F_i includes confirmed missing, permanently failed externally retained, condemned and routine sacrificed originals once. Physical fragments do not receive another W_i; retained recoverable originals stay O, or T only with named continuing owner and background handoff. S/F/T/O revisions replace old vectors and I_i responsibility together. Preserve complete original retail-can packing as defined in b_source_stages, excluding separately modeled secondary cartons; if components truly acquire different owners, obtain supplier component vectors and add separate cards, never mass-split an environmental vector. Whole goods source quantity is actual assigned source quantity, not a consignment total with its fraction omitted. W_F=sum_i(F_i*W_i); the failed-tin supplier vector per original is W_F/N_F when N_F>0, so (N_F/Q)*(W_F/N_F)=W_F/Q exactly once. When proven N_F=0 omit both the input and ratio, retaining absence evidence. Independent I_F=sum_i(F_i*I_goods_i), where I_goods_i is the original retail-can primary-package transport source after the physical-source decomposition in c_transport, enters the typed transport activities only once; no S inbound enters RETAIL. | `ghg-product-2011` |
| a_capital | shell; shelf; luminaire; fan; pos; terminal; router; security; wipe; maint_shell; terminal_shell; maint_shelf; terminal_shelf; maint_luminaire; terminal_luminaire; maint_fan; terminal_fan; maint_pos; terminal_pos; maint_terminal; terminal_terminal; maint_router; terminal_router; maint_security; terminal_security; maint_wipe; terminal_wipe; counter; finishes; printer; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer; handle_terminal_shell; handle_terminal_shelf; handle_terminal_luminaire; handle_terminal_fan; handle_terminal_pos; handle_terminal_terminal; handle_terminal_router; handle_terminal_security; handle_terminal_wipe; handle_terminal_counter; handle_terminal_finishes; handle_terminal_printer | Each capital row is one complete actual model/BOM/source scope, with model_ID and independently retained unit count n_a. Heterogeneous models need separate cards before completeness. Manufacturing/installation V_a excludes electricity, consumables, separate maintenance and final treatment unless exact signed scope includes them. For shell/finishes use actual indoor serving-floor area*time, for shelf actual usable horizontal shelf-layer area*time, and for counter actual usable horizontal worktop area*time, all in m2*h with exact geometry/interval methods in c_area; luminaire/fan/POS/terminal/router/security/printer use measured reserved-device*time in h; wipe uses actual cleaned area m2 per distinct reusable cloth. Current f_a_h=e_recorded_a_h/L_expected_a in the same unit; no allocation based on sales or mass. Persistent ledger covers all historical beneficiaries. Retirement replaces every historical allocation by f_final_a_h=e_actual_a_h/sum_all_history(e_actual_a_h), with delta=f_new*V_new-f_old*V_old for each original pool/version. Lifetime revision replaces all previous amounts, never restarts manufacture. Cumulative fractions<=1 before final reconciliation; unexplained residual remains incomplete, never a retirement-period charge. Independent asset freight, actual repair/replacement and terminal whole-asset net treatment vectors follow the same all-history fractions once. Exact complete lifecycle package and disjoint stage mode are mutually exclusive. Direct whole-asset net weighing already excludes removed parts; component reconstruction is a separate exclusive mode. Never charge a whole new asset from summed repair-material kg. Index a identifies one actual complete physical unit; n_a is its independently observed unit count1, never a group count multiplied by already summed unit exposures. Enumerate multiple units with their own exposure/lifetime histories. Construction/fixture/IT/security scopes are disjoint; terminal wipe kg includes actual retained dirt/water and is not subtracted again after direct net weighing. | `ghg-product-2011` |
| a_materials | carton; thermal_paper; water; cleaning_effluent; carton_waste; paper_waste; captured_spill | Keep persistent original consumable source_ID/m0 and source-origin portions. Paper m0 is actual net thermal paper kg including coating, excluding core and separate wrap. Its printed line rectangles including failed blank lines, exclusive blank/cut and shared blank/cut form a complete disjoint area partition; outside-line waste only enters blank/cut. Shared line/cut shares use actual line-area reservations for all beneficiaries. First withdrawal assigns original-source kg G_h=sum(q_direct_h+q_shared*a_h) once; independent pre-use loss uses prospectively reserved source-area shares, not current successful sales. Manufacture and inbound follow G_h/m0 once. Printed WIP carries paper and actual print-meter source ownership across periods, replacing original versions, never charged on withdrawal twice. Original carton manufacture/inbound follows its unique full-container first-opening OR pre-first-opening loss/damage event, using frozen actual reserved-container counts among all beneficiaries; positive known denominator required. Carton reuse never repeats acquisition. Full carton includes closures/printing/BOM, not principal board kg. Physical original-source conservation is cumulative final exports plus current exclusive unused/in-use/WIP/held states; replacing states never adds an export. Current wet carrier masses and source-reference quantities are distinct. Supplier-return unused stock retains named unassigned source responsibility. For water/effluent use c_clean; do not assign captured oil a second goods source. | `ghg-product-2011`; `retail-jrc-2013` |
| a_transport | loaded_carriage; empty_carriage; idle_carriage | Keep actual original provider activity A and independent reference vector B/D in the matching unit. Loaded source activity is actual payload_t*loaded_km; empty source is vehiclekm and powered stationary idle is vehicleh. Verify provider exclusions/coverage, vehicle class, measured binding cargo unit and every actual route including failed/return legs. For each source segment r and consignment c use a_loaded_c_r=payload_c_r/sum_all(payload_r) only for an evidenced mass-bound loaded route. For empty use a_empty_c_r=reserved_capacity_c_r*empty_km_r/sum_all(reserved_capacity_r*empty_km_r), frozen before departure in the actual same binding kg unit; for idle use a_idle_c_r=reserved_capacity_c_r*idle_h_r/sum_all(reserved_capacity_r*idle_h_r). Include unused/failed reservations. A different binding volume or multimodal route needs matching reviewed atomic extension. q_h=sum(A_r*a_mode_c_r*o_c_h), where o_c_h is the original-source final-owner share: F for original goods inbound, G/m0 for materials, and asset numerator before one lifetime fraction for capital. Operations/waste belong to their actual original beneficiary. Already consignment-attributed A_c substitutes A_r*a_mode_c_r, never the whole A_r; exact-final-owner A_c_h skips only its already evidenced layers. Empty/idle are omitted only if the exact actual provider already covers them. Unknown coverage or zero/unknown all-beneficiary denominator is incomplete. Powered stationary operation is measured for the actual matched vehicle/powertrain/provider class; it does not imply an internal-combustion engine, generic engine-idle emission factor or zero electricity/fuel. All observed operation energy/resources remain in the verified transport provider scope. | `ghg-product-2011` |
| a_custody | supplier_handover; external_unaccepted | These two Product outputs are physically observed custody satellites only. Their positive gross handover/current custody quantities stay independent of original W/I responsibility S/F/T/O. They are not valuable co-product supply, avoided manufacture, substitution or negative-background credits. Supplier return or T output does not subtract W/I that was already excluded from RETAIL, and does not cancel actual handling/reverse transport. Preserve named recipient,state,original_ID/event_ID and continued source-owner ledger; a goods responsibility transfer without physical movement creates no custody output. Later physical return replaces custody state or adds its unique actual event, never a duplicate original. No production or treatment provider is attached to these custody satellites themselves; original W/I continues separately in a_goods. | `ghg-product-2011` |
| a_asset_objects | shell; shelf; counter; finishes; printer; pos; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer | Shell is the structural room shell only; finishes is the actual bounded complete fixed floor/wall/ceiling surface installation, identified by room_ID and complete actual material/installation BOM and supplier source extent, excluding structural shell, freestanding counter/shelf, luminaires/fans, POS/printer/router/security and their operation. A signed actual complete finish installation may be one bounded physical source, not an excuse to hide separate equipment. Counter is the actual complete freestanding checkout work surface/body/installed storage assembly with model/BOM; it is not automatically shell, shelf or POS. POS is the actual checkout computer; printer is the actual complete thermal printing device with actual printhead/feed/cutter/housing and model-specific components, not assumed included in the computer. Require original manufacturer/site model/BOM and measured installed asset identities for all. A physically integrated computer/printer requires verified supplier component/process-subdivision vectors conserving V_integrated=V_computer+V_printer+V_other_actual at identical exchange/property/unit/stage keys, or an explicitly verified actual complete assembly identity with one original source; absent such evidence completeness is blocked, never two complete acquisition sources or an invented included printer. In this PCR distinct assets are recorded separately when physically distinct. If the actual same shelf physically serves as counter, prove identical asset_ID/model/BOM/source boundaries and choose canonical_asset_row=counter for that one complete physical instance; shelf carries no second acquisition/maintenance/terminal source for that same ID, with an explicit included-source locator rather than claiming physical absence. Apply one union-of-real-horizontal-surfaces exposure under c_area, not a sum of two e/L fractions. Include all storage/checkout beneficiaries and idle/closed reservations. One original source, one maintenance event source and one terminal carrier are retained with original source IDs and all-history replacement corrections; heterogeneous or unverified composite objects cannot be merged by calling them a package. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_tin; service_out; supplier_handover; external_unaccepted | goods and custody ledgers | original_ID; event_ID; final_valid_original_ID; F_i; supplier_handover; external_invalid; W_i; I_i; W_F; N_F; I_F; opening; received; internal_in; customer_returns; supplier_returns; actual_gross_customer_handover; internal_out; condemnation; confirmed_missing_goods; opening_held; condemned_kg; actual_waste_returns; independently_measured_same_portion_state_change; actual_waste_dispatch; sample_exit_kg; confirmed_missing_held; observed_closing; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | Scan each original and real movement at receiving/counter/return/supplier/lab gate. Record actual label/species/formulation/closure/BOM, actual independent count and calibrated gross package kg; no nominal fill, drained fish or shipping-platform weight substitution. Maintain final validity and original S/F/T/O/W/I history, distinct physical events, recipient/state, quarantine and fate. Link sacrificial routine QA; no service output for sample. Same event internal-in/out cancels on rollup. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. | Item(s); kg; dates; source-vector units; actual provider-vector units | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_ops | retail | ac | electricity meter records | interval_ID; interval_start; interval_end; quantity_mode; meter_ID; meter_serial; register_segment_ID; register_open_j; register_close_j; meter_multiplier_j; reset_event_ID; rollover_event_ID; replacement_event_ID; old_register_close; new_register_open; bridge_timestamp; mean_W_j_t; delta_seconds_j_t; logger_calibration; kWh_j; kWh_direct_h; kWh_shared; a_h; served_area_time_h; all_served_area_time; reserved_device_seconds_h; all_reserved_device_seconds; source_ID; parent_meter_ID; submeter_ID; meter_topology; source_subdivision_record; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope | Read cumulative registers at all boundaries and log time-resolved mean real power only in the exclusive logger mode. Preserve source topology, calibration, register resets, interval duration, full beneficiary area-time/device-seconds and source-pool splitting, including idle/closed/failure. Prove plant-route absences under b_route; known IT/security support remains included. Retain raw register-opening/closing and all actual reset/replacement/rollover bridge readings; c_ops. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. | kWh; W; s; m2*h; ratios; actual provider-vector units | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_clean | retail | water; cleaning_effluent | water-only cleaning pass records | V_water_direct_h; V_water_shared; V_effluent_direct_h; V_effluent_shared; rho_water; rho_effluent; cleaned_area_h; all_cleaned_area; cleaning_pass_ID; source_ID; wipe_retention_kg; supply_stock_kg; U_effluent_h; preintake_volume_m3; preintake_density_kg_m3; treatment_complete_proof_ID; D_direct_x_h; D_shared_c_x; dispatch_source_kg_c_x_s; all_dispatch_source_kg_c_x; source_owner_share_s_h; D_effluent_h; R_PRE_c_x; m_PRE_k_c_s_p; preintake_mass_mode; preintake_gross_kg; preintake_tare_kg; preintake_temperature; preintake_calibration_ID; original_intake_event_ID; original_portion_ID; lineage_ID; provider_source_ID; physical_source_ID; consignment_ID; carrier_ID; original_ID; attempt_ID; return_event_ID; actual_waste_returns; receiver_state; treatment_state; full_provider_treatment_scope; proof_original_preintake_portion_ID; completion_timestamp; current_proof_version; unique_completed_origin_registry; owner_s_p_h; original_owner_map_ID; original_pool_ID; version; U_assigned_k_c; U_assigned_k_c_s_p; U_assigned_k_c_s_p_h; attribution_mode; assigned_scope; allocation_receipt_ID; original_cleaning_pass_ID; frozen_carton_owner_map; original_paper_job_owner_map; frozen_container_owner_map; a_clean_h; exact_prior_stage_overlap_evidence_ID; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | At each actual pass read inlet and discharge meters independently; measure density by calibrated known-volume gravimetric aliquots at recorded temperature, using actual same-state water/whole effluent. Retain solids in representative whole-carrier aliquot and account measured removed destructive sample exits once. Measure actual cleaned area all beneficiaries, wet-cloth retained kg and separate capture/storage observations; not residual-derived. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. Record independent actual D/R_PRE attempts and each original measured PRE-intake portion with unique lineage and exact full-treatment completion proof. U-origin weights/denominators include ONLY proven completed original portions under c_waste; all other R portions and real stage resources remain separately recorded. Both views reuse the same original records once. | m3; kg/m3; kg; m2; temperature; ratios; actual provider-vector units | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_material | retail | thermal_paper; carton; roll_core; roll_wrapper | original material and first-use ledgers | first_use_direct_kg_h; first_use_shared_kg; exclusive_preuse_loss_kg; attributed_print_area_h; all_print_area; reserved_source_area_h; all_reserved_source_area; unique_first_open_or_preopen_loss_container; reserved_container_count_h; all_reserved_container_count; m0; source_ID; WIP_version; line_rectangles; exclusive_blank_cut; shared_blank_cut; roll_ID; paper_source_ID; core_ID; wrapper_ID; full_roll_BOM; original_roll_gross_kg; m0_s; original_core_net_kg; original_wrapper_net_kg; source_state; source_temperature; source_humidity; V_roll_total_s; V_paper_s; V_core_s; V_wrapper_s; V_other_named_s; original_component_D; mass_mapping_mode; portion_ID; original_portion_gross_kg; original_portion_tare_kg; original_portion_net_kg; A_total_s; A_portion_s; sample_coupon_ID; sample_source_coordinate; sample_tare_kg; sample_gross_kg; sample_net_kg; sample_area_m2; sample_repeat_ID; sample_state; combined_expanded_uncertainty; prespecified_coverage_plan; scale_calibration; area_calibration; current_unused_s; current_inuse_unprinted_s; current_printedWIP_s; current_held_s; current_transit_s; current_customer_s; current_supplier_s; current_other_internal_s; cumulative_unique_final_treated_s; cumulative_unique_sample_consumed_s; cumulative_confirmed_missing_s; original_event_ID; paper_G_owner_pool_version; print_meter_owner_pool_version; actual_unique_unit_u; actual_reserved_original_net_paper_kg_u_h; sum_all_actual_reserved_original_net_paper_kg_u; container_first_open_ID; container_preopen_loss_ID; frozen_container_owner_map; container_current_state; independently_received_container_count; actual_wrapper_contained_roll_IDs; G_s_h; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | Weigh original roll net paper separately from core/wrapper with calibrated scale. Measure actual disjoint line/blank/cut geometry and event withdrawals/source portions. Count original carton model/BOM/closures and unique opening or preopen loss with frozen all-beneficiary reservations; retain unused/used/WIP/customer/held/export states and independent stock counts/masses. Use the named roll_core/roll_wrapper and their carrier/handling cards; a materially different or separately segregated component requires its matching actual atomic extension. Inspect full original roll BOM and independently measured paper/core/wrapper originals; c_roll controls segment/uniformity modes and persistent source stocks. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. | kg; Item(s); m2; ratios; dates; m2; kg/m2; sample geometry/state; metrological uncertainty; actual provider-vector units | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_asset | retail | shell; shelf; luminaire; fan; pos; terminal; router; security; wipe; maint_shell; terminal_shell; maint_shelf; terminal_shelf; maint_luminaire; terminal_luminaire; maint_fan; terminal_fan; maint_pos; terminal_pos; maint_terminal; terminal_terminal; maint_router; terminal_router; maint_security; terminal_security; maint_wipe; terminal_wipe; counter; finishes; printer; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer; handle_terminal_shell; handle_terminal_shelf; handle_terminal_luminaire; handle_terminal_fan; handle_terminal_pos; handle_terminal_terminal; handle_terminal_router; handle_terminal_security; handle_terminal_wipe; handle_terminal_counter; handle_terminal_finishes; handle_terminal_printer | persistent asset exposure ledger | n_a; e_recorded_a_h; L_expected_a; e_actual_a_h; all_history_exposure; f_old; V_old; V_new; model_ID; asset_ID; source_ID; original_pool_ID; version; maintenance_event_ID; terminal_net_kg; provider_z_a; provider_D_a; V_a_raw; source_quantity_mode; complete_instance_geometry; complete_instance_BOM; canonical_asset_row; unique_asset_source_scope; actual_maintenance_work_h_e; unique_fullytreated_pretreatment_net_kg_c; f_asset_e_h; f_asset_c_h; actual_assigned_final_beneficiary_quantity; provider_D; job_resource_vector; repair_parts_scope; terminal_attempt_ID; original_owner; attribution_level; terminal_gross_dispatch_kg; terminal_return_kg; terminal_observed_closing_kg; terminal_removed_component_kg; work_h_e; z_e; provider_D_e; C_e; C_e_assigned_asset; z_t; provider_D_t; U_asset_t; terminal_source_ID; removed_component_source_ID; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; overlap_evidence_ID; room_ID; manufacturer_BOM; installation_BOM; source_scope; surface_ID; actual_polygon_coordinates; measured_length_m; measured_width_m; permanent_void_area_m2; unserved_room_area_m2; permanent_blocked_area_m2; usable_tier_ID; tier_surface_geometry; approved_usable_top_evidence; geometry_calibration; A_floor_a; A_shelf_a; A_counter_a; A_union_a; A_basis_a; interval_ID; interval_start; interval_end; delta_h_v; measured_reserved_area_a_h_v; reservation_cell_ID; beneficiary_pool_ID; reservation_role; original_reservation_map_version; expected_available_same_basis_area_a_v; expected_available_delta_h_v; expected_service_h_a; measured_reserved_device_seconds_a_h_v; all_actual_history_exposure; actual_geometry_correction_ID; integrated_component_vector_evidence; V_integrated; V_computer; V_printer; V_other_actual; actual_complete_assembly_identity; surface_elevation_m; elevation_ID; H_e; processing_seconds_e_a; sum_all_actual_processing_seconds_e; H_e_a; C_e_a; H_e_a_h; C_e_a_h; f_asset_a_h; carrier_ID; terminal_service_source_ID; original_history_version; actual_handling_scope; completed_treatment_source_ID; maintenance_source_ID; freight_source_ID; exact_local_overlap_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | Inventory actual physical complete models/BOM and signed stage scopes, acquisition n, measured reserved exposures per beneficiary/period, expected lifetime evidence in matching units, all repairs/replacements and actual terminal net weighing. Area geometry and time clocks, device reservation counters and distinct cloth cleaned areas have independent QA. Full room shell excludes shelf/light/fan/POS/network/security if separately listed; every included full-provider component is removed from outside modules by exact source IDs. Maintain all historical allocation versions and final replacement deltas. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. Measure actual interior floor polygons, each usable shelf tier and counter worktop surfaces, unique surface IDs and complete reservation intervals under c_area; inspect distinct shell/finish/counter/computer/printer BOMs under a_asset_objects. Keep terminal-attempt handling sources distinct from working-asset maintenance sources under c_terminal_handling. | Item(s); m2*h shell/shelf; h devices; m2 wipe; kg terminal; source-vector units; actual provider-vector units; m; m2; m2*h; device h; geometry/time calibration | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_support | retail | internet; payment; admin; lab | contract and original activity logs | source_connection_h; endpoint_seconds_h; all_endpoint_seconds; unique_attempt_count; line_processing_seconds_h; all_line_processing_seconds; actual_contract_work_h; job_processing_seconds_h; all_job_processing_seconds; routine_original_examination_ID; original_ID; actual_method_ID; provider_D; provider_vector; original_pool_ID; version; H_net_direct_h; N_auth_direct_h; H_admin_direct_h; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | Read exact connection intervals, provider reference D/vector stage scope, endpoint reservations, authorization attempts and measured line-processing seconds, actual bookkeeping work/job seconds. Keep all failed/unused reservations and all beneficiaries. For routine submitted QA tin record original_ID, actual lab method/resources/sample fates, evidence of complete contract inclusions and any required disjoint transport/treatment atomic extension; retailer visual seal/lot inspection remains in shop power/handling records. No research or standard-compliance assumption. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. | h; s; Item(s); source-vector units; ratios; actual provider-vector units | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_transport | retail | loaded_carriage; empty_carriage; idle_carriage | actual road consignment segment logs | A_loaded_r; A_empty_r; A_idle_r; A_c; A_c_h; a_loaded_c_r; a_empty_c_r; a_idle_c_r; o_c_h; payload_c_r; all_payload_r; reserved_capacity_c_r; all_reserved_capacity_r; loaded_km_r; empty_km_r; idle_h_r; B; D; attribution_level; source_ID; consignment_ID; original_pool_ID; version; measured_original_event_payload_kg_c_e; sum_all_event_payload_kg_c; reserved_capacity_kg_c_e; sum_all_event_reserved_capacity_kg_c; actual_idle_h_c_e; sum_all_event_idle_capacity_time_c; t_mode_c_e; owner_e_h; measured_source_work_seconds_e_h; sum_all_source_work_seconds_e; a_event_e_h; event_ID; owner_map_version; original_allocation_receipt_ID; A_c_e; A_c_e_h; F_i; G_s_h; m0_s; asset_source_numerator_ID; material_source_branch; owner_u_h; owner_carton_u_h; reserved_container_count_u_h; all_reserved_container_count_u; physical_source_ID; source_payload_kg_r; sum_all_source_payload_kg_r; measured_total_payload_kg_r; source_consignment_payload_kg_c; source_event_payload_kg_c_e; source_reserved_capacity_kg_r; source_event_reserved_capacity_kg_c_e; I_goods_i; original_case_inclusive_activity; actual_assigned_container_source_activity; physical_source_allocation_receipt_ID; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | Record exact vehicle/provider/trip/segment and consignment originals, independently weighed payload, GPS/odometer distances, powered idle clock, binding-capacity evidence and predeparture actual reserved capacities. Read original provider activity unit, B/D and attribution_level, final owner/source/pool/version. Match empty/idle coverage before adding or excluding, retain failed/return trips. Asset freight remains with asset numerator. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. | t; kg reserved; km; h; t*km; vehiclekm; vehicleh; source-vector units; ratios; actual provider-vector units | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |
| cp_waste | retail | intact_tin_waste; damaged_tin_waste; captured_spill; carton_waste; paper_waste; handle_intact; handle_damaged; handle_spill; handle_effluent; handle_carton; handle_paper; core_waste; wrapper_waste; handle_core; handle_wrapper | whole carrier dispatch and treatment receipts | opening; received; internal_in; customer_returns; supplier_returns; actual_gross_customer_handover; supplier_handover; internal_out; condemnation; confirmed_missing_goods; opening_held; condemned_kg; actual_waste_returns; independently_measured_same_portion_state_change; actual_waste_dispatch; sample_exit_kg; confirmed_missing_held; observed_closing; original_ID; event_ID; D_direct_x_h; D_shared_c_x; dispatch_source_kg_c_x_s; all_dispatch_source_kg_c_x; source_owner_share_s_h; D_effluent_h; R_PRE_c_x; m_PRE_k_c_s_p; preintake_mass_mode; preintake_gross_kg; preintake_tare_kg; preintake_volume_m3; preintake_density_kg_m3; preintake_temperature; preintake_calibration_ID; original_intake_event_ID; original_portion_ID; lineage_ID; provider_source_ID; physical_source_ID; consignment_ID; carrier_ID; attempt_ID; return_event_ID; receiver_state; treatment_state; full_provider_treatment_scope; treatment_complete_proof_ID; proof_original_preintake_portion_ID; completion_timestamp; current_proof_version; unique_completed_origin_registry; owner_s_p_h; original_owner_map_ID; original_pool_ID; version; U_assigned_k_c; U_assigned_k_c_s_p; U_assigned_k_c_s_p_h; attribution_mode; assigned_scope; allocation_receipt_ID; original_cleaning_pass_ID; frozen_carton_owner_map; original_paper_job_owner_map; frozen_container_owner_map; a_clean_h; exact_prior_stage_overlap_evidence_ID; actual_attempt_work_h_direct_x_h; actual_attempt_work_h_shared_c_x; attempt_source_work_seconds_c_x_h; all_attempt_source_work_seconds_c_x; provider_D; provider_vector; original_owner; source_ID; attribution_level; provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID; ledger_ID; record_ID; pool_ID; timestamp; calibration_ID; uncertainty; presence_absence_evidence; source_stage_scope; quantity_mode | At each dispatch calibrated gross-minus-tare net weighing gives direct actual whole carrier kg, separate receiver pretreatment weighing and proof of actual complete same-state treatment. Record all rejection/return/partial states and movements; receiver receipt is not treatment. Independent opening/closing held weights and actual event-free identical retained-portion endpoint state changes, sample exits and confirmed missing provide QA; never compute state change from closure. Keep distinct intact original/damaged tin/spill/paper/carton and effluent/wipe/lab portions disjoint. Receiver signed actual-state constituent acceptance and full provider boundary required. Retain exact local-overlap source/event/time/asset/stage evidence and actual complete remote-provider scope; c_provider_overlap. Record independent actual D/R_PRE attempts and each original measured PRE-intake portion with unique lineage and exact full-treatment completion proof. U-origin weights/denominators include ONLY proven completed original portions under c_waste; all other R portions and real stage resources remain separately recorded. Both views reuse the same original records once. | kg; Item(s) goods QA; dates; ratios; source-vector units; actual provider-vector units; m3; kg/m3; original PRE-intake kg; proof timestamps | Each event/interval and period-end reconciliation | Full pool and late revisions;open/idle/closed/failure | Actual branch and all shared serving boundaries | per reference flow | Originals/calibration/full denominators/owner versions/independent stocks/residual investigation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | service_out; failed_tin; supplier_handover; external_unaccepted | Q=count_distinct(final_valid_original_ID); N_F=sum(F_i); N_supplier_events_h=count_unique(original_ID,event_ID of actual supplier handover); N_external_invalid_h=count_distinct(current external invalid original_ID). Keep actual status edits separate from movement. Raw original receipt count and original source W_i are independently observed. | original_ID; event_ID; final_valid_original_ID; F_i; supplier_handover; external_invalid; W_i; I_i; W_F; N_F; I_F | Q; N_F; N_supplier_events_h; N_external_invalid_h | `ghg-product-2011` |
| c_stock | all inventory rows | Goods-only predicted closing count=opening+received+internal_in+customer_returns+supplier_returns-actual_gross_customer_handover-supplier_handover-internal_out-condemnation-confirmed_missing_goods. Gross customer handovers include both accepted and unaccepted physical movements once per(original_ID,event_ID); status edits create no movement. Held-waste predicted closing kg=opening_held+condemned_kg+actual_waste_returns+independently_measured_same_portion_state_change-actual_waste_dispatch-sample_exit_kg-confirmed_missing_held. Condemnation removes goods once and adds actual measured held kg once; later dispatch removes only held waste. signed_residual=observed_closing-predicted_closing, positive means excess observed, negative means shortfall; never add residual to force closure. Source baseline corrections replace W/I/owners/history together, not disposal. Whole sacrificial cans become F and transfer once to lab/held fate; their internal samples never remove goods again. | opening; received; internal_in; customer_returns; supplier_returns; actual_gross_customer_handover; supplier_handover; internal_out; condemnation; confirmed_missing_goods; opening_held; condemned_kg; actual_waste_returns; independently_measured_same_portion_state_change; actual_waste_dispatch; sample_exit_kg; confirmed_missing_held; observed_closing; original_ID; event_ID | independent count/kg balances and signed_residual | `ghg-product-2011` |
| c_ops | ac | Use mutually exclusive cumulative-register mode or calibrated mean-real-power logger mode for each uniquely identified meter/circuit interval. Register mode: for every uninterrupted register segment j, kWh_j=(register_close_j-register_open_j)*meter_multiplier_j. If reset, rollover or replacement occurs, split at actual independently retained old closing/new opening readings and event timestamps; sum only measured segments of the SAME physical interval, never add unrelated meters or infer unobserved rollover. Missing bridge readings are incomplete. Logger mode: kWh_j=sum(mean_W_j_t*delta_seconds_j_t)/3600000, no further duration integration. Retain interval_ID/start/end/mode/meter_ID/serial/topology and calibration; do not use both modes for the same energy. Then perform measured source subdivision first, derive actual kWh_direct_h and kWh_shared under a_sources from those raw interval kWh_j, and E_h_MJ=3.6*sum(kWh_direct_h+kWh_shared*a_h). Parent/submeter subtraction requires actual inclusion at the identical interval boundary; each measured component is subtracted once. Direct-only evaluates no shared ratio, positive shared denominators are finite known complete positive. Include all open/idle/closed/failure periods. | interval_ID; interval_start; interval_end; quantity_mode; meter_ID; meter_serial; register_segment_ID; register_open_j; register_close_j; meter_multiplier_j; reset_event_ID; rollover_event_ID; replacement_event_ID; old_register_close; new_register_open; bridge_timestamp; mean_W_j_t; delta_seconds_j_t; logger_calibration; kWh_j; kWh_direct_h; kWh_shared; a_h; served_area_time_h; all_served_area_time; reserved_device_seconds_h; all_reserved_device_seconds; source_ID; parent_meter_ID; submeter_ID; meter_topology; source_subdivision_record | E_h_MJ | `ghg-product-2011` |
| c_clean | water; cleaning_effluent | For each actual cleaning pass first directly subdivide source water and whole effluent or use a_clean_h=cleaned_area_h/sum_all(cleaned_area) in measured m2 including all served beneficiaries. W_h_kg=sum((V_water_direct_h+V_water_shared*a_clean_h)*rho_water); D_effluent_h=sum((V_effluent_direct_h+V_effluent_shared*a_clean_h)*rho_effluent). Actual inlet meters exclude internal reuse: do not subtract it. Effluent direct V*rho includes actual dissolved/suspended material; no evaporation/stock/spill deductions. Independent water supply/capture/storage balance is QA only, never an outdoor emission inference. Keep original spill source ownership separate from carrier share. Wet reusable wipe retention is measured separately and cannot also enter exported effluent/spill kg. Proven direct-only water or effluent uses its actual direct quantity without evaluating a_clean_h. Positive shared pass quantity requires finite known positive all_cleaned_area. Whole effluent dispatch D_effluent_h remains independent of its actual pretreatment intake U_effluent_h and full/partial treatment evidence under c_waste; no direct V*rho quantity is subtracted a second time. | V_water_direct_h; V_water_shared; V_effluent_direct_h; V_effluent_shared; rho_water; rho_effluent; cleaned_area_h; all_cleaned_area; cleaning_pass_ID; source_ID; wipe_retention_kg; supply_stock_kg; U_effluent_h; preintake_volume_m3; preintake_density_kg_m3; treatment_complete_proof_ID | W_h_kg; D_effluent_h | `ghg-product-2011` |
| c_material | thermal_paper; carton | G_paper_h=sum(first_use_direct_kg_h+first_use_shared_kg*a_paper_h+exclusive_preuse_loss_kg*a_reserved_paper_h). a_paper_h=attributed_print_area_h/all_print_area; a_reserved_paper_h=reserved_source_area_h/all_reserved_source_area. Actual paper source kg is measured under the exclusive segment-weighing or experimentally qualified same-roll uniformity mode in c_roll. Area fractions never map m0 by nominal gsm or an untested uniformity assumption; coating stays included. N_carton_h=sum(unique_first_open_or_preopen_loss_container*a_carton_h); a_carton_h=reserved_container_count_h/all_reserved_container_count. Apply a_materials once with persistent sources and WIP versions. | first_use_direct_kg_h; first_use_shared_kg; exclusive_preuse_loss_kg; attributed_print_area_h; all_print_area; reserved_source_area_h; all_reserved_source_area; unique_first_open_or_preopen_loss_container; reserved_container_count_h; all_reserved_container_count; m0; source_ID; WIP_version; line_rectangles; exclusive_blank_cut; shared_blank_cut | G_paper_h; N_carton_h | `ghg-product-2011` |
| c_asset | shell; shelf; luminaire; fan; pos; terminal; router; security; wipe; counter; finishes; printer | For each row x: N_x_h=sum_a(n_a*f_a_h). Fix exposure unit and complete source vector per a_capital; asset-linked transport/repair/EOL are assigned to the asset before the same f once. Final historical delta applies to each asset numerator and source-stage version before final Q. No default expected life. For each physically identified unit a, provider_z_a is its exact original source vector per provider reference unit and provider_D_a is the independently evidenced same-unit extent of THIS one complete instance, including its full shell geometry/BOM for shell. Normalized-source mode restores V_a=provider_z_a*provider_D_a; raw-source mode retains observed V_a_raw directly, mutually exclusive. The inventory count contribution n_a*f_a_h uses the resulting per-one-actual-instance vector V_a, giving f_a_h*V_a once. Do not use provider floor-m2 or incomplete principal-material kg as one complete room/shelf/device without its evidenced original D and full matching scope. No cohort-count or guessed room area conversion. | n_a; e_recorded_a_h; L_expected_a; e_actual_a_h; all_history_exposure; f_old; V_old; V_new; model_ID; asset_ID; source_ID; original_pool_ID; version; maintenance_event_ID; terminal_net_kg; provider_z_a; provider_D_a; V_a_raw; source_quantity_mode; complete_instance_geometry; complete_instance_BOM; canonical_asset_row; unique_asset_source_scope | N_shell_h; N_shelf_h; N_luminaire_h; N_fan_h; N_pos_h; N_terminal_h; N_router_h; N_security_h; N_wipe_h; N_counter_h; N_finishes_h; N_printer_h | `ghg-product-2011` |
| c_support | internet; payment; admin; lab | Use mutually exclusive actual-final-owner direct and shared records. H_net_h=H_net_direct_h+sum(source_connection_h*endpoint_seconds_h/all_endpoint_seconds); N_auth_h=N_auth_direct_h+sum(unique_attempt_count*line_processing_seconds_h/all_line_processing_seconds); H_admin_h=H_admin_direct_h+sum(actual_contract_work_h*job_processing_seconds_h/all_job_processing_seconds). Direct values are actually assigned original quantities, not unallocated whole-source totals. Proven direct-only has no shared terms and evaluates no ratios. Every positive shared term requires finite known positive all-beneficiary same-unit denominator; include empty/failed reservations. Network intervals are unique and nonoverlapping; basket authorization attempts are unique. N_lab_h=count(actual routine submitted original tin examinations assigned once to this original pool); fixed actual laboratory method, original measurement unit, full resource/vector scope and failed assay repeats retained. The shop acquires sacrificed goods W/I as F once, and all sample transport/analysis/residues are either evidenced inside the exact laboratory contract or independent matching atomic modules added under b_completion, never both. Separately disclosed research requires preplanned purpose and actual shared-source allocation; no burden-driven relabelling. | source_connection_h; endpoint_seconds_h; all_endpoint_seconds; unique_attempt_count; line_processing_seconds_h; all_line_processing_seconds; actual_contract_work_h; job_processing_seconds_h; all_job_processing_seconds; routine_original_examination_ID; original_ID; actual_method_ID; provider_D; provider_vector; original_pool_ID; version; H_net_direct_h; N_auth_direct_h; H_admin_direct_h | H_net_h; N_auth_h; H_admin_h; N_lab_h | `ghg-product-2011` |
| c_transport | loaded_carriage; empty_carriage; idle_carriage | A_loaded_h=sum(A_loaded_r*a_loaded_c_r*o_c_h); A_empty_h=sum(A_empty_r*a_empty_c_r*o_c_h); A_idle_h=sum(A_idle_r*a_idle_c_r*o_c_h). Select the mode-specific driver and attribution level in a_transport. Provider vector B/D remains independent of A; A_c or A_c_h substitutes only the already allocated source quantity. Do not apply a capital lifetime share twice or include successful original goods inbound I_S in RETAIL. Fix the consignment-to-original-event layer with actual source events e: d_loaded_c_e=measured_original_event_payload_kg_c_e; t_loaded_c_e=d_loaded_c_e/sum_all_event_payload_kg_c. d_empty_c_e=reserved_capacity_kg_c_e; t_empty_c_e=d_empty_c_e/sum_all_event_reserved_capacity_kg_c. d_idle_c_e=reserved_capacity_kg_c_e*actual_idle_h_c_e; t_idle_c_e=d_idle_c_e/sum_all_event_idle_capacity_time_c. Each denominator is the full sum of its actual same-unit d across all original events in that consignment/source segment. Keep loaded/empty/idle event maps distinct, all actual beneficiaries and unused/failed reservations. Proved exclusive original event uses t=1 without evaluating a ratio. Every positive shared event denominator must be measured, complete, finite, positive and in the same driver unit. Then o_c_h=sum_e(t_mode_c_e*owner_e_h) and the original source-to-consignment allocation in a_transport applies once. owner_e_h is fixed by the original event ledger: original goods inbound uses its actual original_ID mapped to current F_i and original responsibility pool; material acquisition selects its ORIGINAL physical-source branch: paper uses that paper_source_ID first-use/preloss G_s_h/m0_s, original roll core and protective wrapper each use their independently frozen complete-container owner_u_h from c_roll, and original shipping carton uses its unique first-opening/preopening-loss owner_carton_u_h=reserved_container_count_u_h/all_reserved_container_count_u from c_material. Never apply current paper G/m0 to the core/wrapper or carton source; asset freight goes first to that exact asset source numerator and only then its one all-history f_a_h; ordinary shop support, failed/return/waste operations use the event-source original frozen pool map a_event_e_h=measured_source_work_seconds_e_h/sum_all_source_work_seconds_e, including failures/idle reservations, or proved actual exclusive event ownership. A later goods S/F/T/O change filters only original goods manufacture/inbound, never rewrites already incurred support/reverse-event ownership. A shared event has measured full same-unit processing-seconds denominator; no pool chosen after observing success. Freeze event_ID/source_ID/owner_map_version/original_pool_ID and replace only a documented original measurement correction. A_c_e or A_c_e_h substitutes the actually assigned quantity at that exact scope, with linked original allocation receipts; skipping a layer never substitutes whole A_c or A_r. Provider B/D stays independent of these actual activity amounts. At each actual trip segment retain distinct physical_source_IDs for original retail tins including their primary can/wrap, secondary shipping cartons, net paper, roll cores and protective wrappers. Independently measure actual source payload kg such that sum_all_source_payload_kg_r equals measured_total_payload_kg_r at the same gate, with signed payload residual investigated. Within consignment c, complete event/source masses sum to that consignment source payload; loaded trip share, consignment/event share and the selected owner branch each apply once. Empty/idle retain their own complete source/event reserved-capacity kg or capacity*time maps, not loaded payload shares. If an original I_i or consignment-attributed activity includes secondary case/core/wrapper weight, first retain and decompose that actual same-trip transport activity into these evidenced physical source portions before applying current F or the independent container owner maps. I_F=sum(F_i*I_goods_i) uses the actual transport quantity assigned ONLY to original retail-can primary-package source; carton/core/wrapper transportation uses only its separately assigned actual source activity. Do not retain case-inclusive I_F and add the same case freight again. For already attributed original I_goods_i or exact container-source activity retain the actual assigned scope and do not repeat its physical source share. Unknown source separation or an unreconciled full payload/reservation denominator blocks completeness; no inferred zero packaging weight, provider vector split by merchandise label, or omission of shared physical sources. | A_loaded_r; A_empty_r; A_idle_r; A_c; A_c_h; a_loaded_c_r; a_empty_c_r; a_idle_c_r; o_c_h; payload_c_r; all_payload_r; reserved_capacity_c_r; all_reserved_capacity_r; loaded_km_r; empty_km_r; idle_h_r; B; D; attribution_level; source_ID; consignment_ID; original_pool_ID; version; measured_original_event_payload_kg_c_e; sum_all_event_payload_kg_c; reserved_capacity_kg_c_e; sum_all_event_reserved_capacity_kg_c; actual_idle_h_c_e; sum_all_event_idle_capacity_time_c; t_mode_c_e; owner_e_h; measured_source_work_seconds_e_h; sum_all_source_work_seconds_e; a_event_e_h; event_ID; owner_map_version; original_allocation_receipt_ID; A_c_e; A_c_e_h; F_i; G_s_h; m0_s; asset_source_numerator_ID; material_source_branch; owner_u_h; owner_carton_u_h; reserved_container_count_u_h; all_reserved_container_count_u; physical_source_ID; source_payload_kg_r; sum_all_source_payload_kg_r; measured_total_payload_kg_r; source_consignment_payload_kg_c; source_event_payload_kg_c_e; source_reserved_capacity_kg_r; source_event_reserved_capacity_kg_c_e; I_goods_i; original_case_inclusive_activity; actual_assigned_container_source_activity; physical_source_allocation_receipt_ID | A_loaded_h; A_empty_h; A_idle_h | `ghg-product-2011` |
| c_waste | intact_tin_waste; damaged_tin_waste; captured_spill; carton_waste; paper_waste; cleaning_effluent; core_waste; wrapper_waste | Keep three independent gates for each named same-state carrier x: actual gross dispatch D, independently measured receiver original pretreatment intake R_PRE, and unique original-PRE-intake-origin kg U that has actual proof of the exact complete treatment provider scope. Never infer R from D, U from D/R, or U from post-treatment residue, a percentage-complete status or a stock residual. For each original physical source s and portion p retain original_intake_event_ID, original_portion_ID, lineage_ID, provider_source_ID k, consignment_ID c, actual state and independently measured original PRE-intake mass m_PRE_k_c_s_p. For solids use actual calibrated gross-minus-tare net kg; for a liquid use independently measured actual same-state intake volume*density in an exclusive mode, with raw volume/density/temperature retained. Define P_U as ONLY unique original portions whose proof identifies that same original PRE-intake portion/state and demonstrates actual completion of the ENTIRE matching provider treatment scope. For p in P_U, U_origin_kg_k_c_s_p=m_PRE_k_c_s_p; noncompleted/rejected/receipt-only/unknown portions are absent from every U-origin numerator AND denominator, remain in R_PRE/custody/status and their actual handling resources, and receive no full-treatment factor. There is no inferred fractional completed p: physically separable completed subportions require their OWN original measured PRE-intake portion IDs/masses and complete proof before inclusion. A later status/proof revision replaces the original version, not a new movement or another U. Rejected/returned and resubmitted attempts remain actual independent R/return events; only the unique actual completed eligible intake-origin version enters U once. Changed physical states require matching atomic carrier/provider scope; do not substitute an earlier rejected or changed-state R mass. For each provider-source k and consignment c aggregate ONLY that same P_U: U_complete_origin_k=sum_c_s_p(U_origin_kg_k_c_s_p); U_complete_origin_k_c=sum_s_p(U_origin_kg_k_c_s_p). Original frozen owner_s_p_h is the source original_ID/pool map for tins/spill, first-opening map for cartons, original paper-job/source map for paper, original cleaned-m2 pass map a_clean_h for effluent, and original complete-container first-opening/preopening-loss map of c_roll for core/wrapper. Apply it ONCE: U_owner_kg_k_c_s_p_h=U_origin_kg_k_c_s_p*owner_s_p_h; sum_all_h(U_owner_kg_k_c_s_p_h)=U_origin_kg_k_c_s_p with complete known owner coverage. Unknown owner portions are not renormalized. The preferred target numerator is U_x_h=sum_k_c_s_p(U_owner_kg_k_c_s_p_h); final inventory demand is U_x_h/Q once. This is equivalent, in mutually exclusive unassigned-source mode, to sum_k[U_complete_origin_k*sum_c[(U_complete_origin_k_c/U_complete_origin_k)*sum_s_p[(U_origin_kg_k_c_s_p/U_complete_origin_k_c)*owner_s_p_h]]]. Every physical source-to-consignment and consignment-to-origin-portion ratio in this representation is measured/aggregated ONLY from unique proven complete-treatment ORIGINAL PRE-intake U-origin kg in the SAME provider/carrier/state/source scope. No all-receiver R kg or dispatch D kg appears in a U ratio. Each positive evaluated denominator must be complete, known, finite and positive; a proven no-U source evaluates no ratio. Attribution modes are exclusive per original scope: unassigned source uses its actual U_complete_origin_k and the complete-only hierarchy; already consignment-assigned mode uses actual U_assigned_k_c and skips ONLY its proved source-to-consignment layer, retaining the same completed-origin portion/owner layers; already origin-portion-assigned mode uses actual U_assigned_k_c_s_p and applies only its still-missing original-owner map; exact-final-owner mode sums actual U_assigned_k_c_s_p_h directly with no further target fraction. Each assigned quantity must trace to those exact unique P_U origin IDs, original measured kg, full-provider completion proof, assigned scope and allocation receipt. It is NEVER a whole unassigned source total with a factor merely omitted. Do not combine source and child-assigned representations for the same original portion. Dispatch attribution remains independent: D_x_h=D_direct_x_h+sum_c_s(D_shared_c_x*dispatch_source_kg_c_x_s/all_dispatch_source_kg_c_x*source_owner_share_s_h), with actual same-gate separately weighed source masses, complete positive finite known dispatch denominator and original owner map once. Proven direct-only D uses actual assigned D_direct_x_h and no ratio. D_effluent_h already attributed by c_clean is used directly, not reattributed. R_PRE_c_x is separately measured ALL receiver intake at that actual gate/attempt, with actual rejected/uncompleted/returned states; it is QA/custody, never a U allocation denominator. Preserve original gross movements and held stocks under c_stock, no second stock subtraction of direct dispatched kg. Actual receipt/rejection/return/partial-stage resources stay allocated by the fixed measured stage processing-seconds and original-owner method in c_handling, with real provider source/D and exact recorded stage/event scope; do not multiply those resource totals or assigned target quantities by U/R, a completion fraction or a second target share. A later full provider vector may exclude a separately counted prior resource ONLY with exact same event/stage inclusion proof under c_provider_overlap, never by broad deletion of failed attempts. Spilled/damaged/laboratory/effluent/wipe portions remain disjoint carriers; no duplicate original-goods manufacture. The physical same-state U kg for core/wrapper remains independent of original item-count manufacture and paper G/m0. Unknown completion, origin identity or owner coverage does not establish zero impact or a complete dataset; preserve the explicit incomplete/inconclusive fate and actual resource records until resolved. | D_direct_x_h; D_shared_c_x; dispatch_source_kg_c_x_s; all_dispatch_source_kg_c_x; source_owner_share_s_h; D_effluent_h; R_PRE_c_x; m_PRE_k_c_s_p; preintake_mass_mode; preintake_gross_kg; preintake_tare_kg; preintake_volume_m3; preintake_density_kg_m3; preintake_temperature; preintake_calibration_ID; original_intake_event_ID; original_portion_ID; lineage_ID; provider_source_ID; physical_source_ID; consignment_ID; carrier_ID; original_ID; attempt_ID; return_event_ID; actual_waste_returns; receiver_state; treatment_state; full_provider_treatment_scope; treatment_complete_proof_ID; proof_original_preintake_portion_ID; completion_timestamp; current_proof_version; unique_completed_origin_registry; owner_s_p_h; original_owner_map_ID; original_pool_ID; version; U_assigned_k_c; U_assigned_k_c_s_p; U_assigned_k_c_s_p_h; attribution_mode; assigned_scope; allocation_receipt_ID; original_cleaning_pass_ID; frozen_carton_owner_map; original_paper_job_owner_map; frozen_container_owner_map; a_clean_h; exact_prior_stage_overlap_evidence_ID | D_intact_h; D_damaged_h; D_spill_h; D_carton_h; D_paper_h; D_core_h; D_wrapper_h; R_PRE_c_x; U_origin_kg_k_c_s_p; U_complete_origin_k; U_complete_origin_k_c; U_owner_kg_k_c_s_p_h; U_intact_h; U_damaged_h; U_spill_h; U_effluent_h; U_carton_h; U_paper_h; U_core_h; U_wrapper_h | `ghg-product-2011` |
| c_asset_events | maint_shell; terminal_shell; maint_shelf; terminal_shelf; maint_luminaire; terminal_luminaire; maint_fan; terminal_fan; maint_pos; terminal_pos; maint_terminal; terminal_terminal; maint_router; terminal_router; maint_security; terminal_security; maint_wipe; terminal_wipe; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer | H_maint_x_h=sum_e(actual_maintenance_work_h_e*f_asset_e_h). U_terminal_x_h=sum_c(unique_fullytreated_pretreatment_net_kg_c*f_asset_c_h). Each actual maintenance job has a signed exact model/BOM/operation scope and original resource vector per actual provider work-hour, including real stated repair parts, excluding separate freight/full-terminal treatment/shop power. Its D and resources are observed, not an assumed yearly package or summed repair mass. Provider already attributed to asset still follows historical beneficiary f; exact-final-beneficiary source uses its actual assigned quantity and skips only the proved f. Terminal receiver intake is independent of dispatch, returned/partial attempts and component removals. Gross movements/stock remain QA; actual failed terminal handling work uses its distinct H_terminal_handle_x_h in the named handle_terminal_x card under c_terminal_handling, excluding maintenance/repair and full U treatment. H_maint_x_h contains only actual working-asset care/upkeep/laundering/repair, never reception or partial treatment of a retired carrier. Preserve same all-history replacement deltas and event/version deduplication from a_capital. For a working-asset maintenance/care/laundering/repair event e, independently record actual original contracted work_h_e and per-reference-hour z_e with provider_D_e in h. Recover C_e=z_e*provider_D_e only in normalized mode; raw C_e mode retains original resource totals. Verify provider_D_e equals the actual original job extent; per-actual-workh vector C_e/work_h_e exists only for positive finite work_h_e, then (work_h_e*f_asset_e_h)*(C_e/work_h_e)=C_e*f_asset_e_h once. Already asset-assigned numerator is actual C_e_assigned_asset, not whole-source C_e with a share omitted. For terminal provider normalized kg vector z_t restore C_t=z_t*provider_D_t with independently weighed original fully-treated pretreatment kg D_t, then exact asset carrier allocation uses U_asset_t/D_t once and historical f once. Proven no event/carrier has no ratio. Positive allocated source needs full known finite positive original denominators. Actual shell demolition is the accepted measured mixed carrier in terminal_shell, not an intact building. Distinct shell repair/demolition operations and all removed-component/carrier source IDs remain disjoint. | actual_maintenance_work_h_e; unique_fullytreated_pretreatment_net_kg_c; f_asset_e_h; f_asset_c_h; actual_assigned_final_beneficiary_quantity; provider_D; job_resource_vector; repair_parts_scope; terminal_attempt_ID; asset_ID; model_ID; original_owner; original_pool_ID; version; attribution_level; terminal_gross_dispatch_kg; terminal_return_kg; terminal_observed_closing_kg; terminal_removed_component_kg; work_h_e; z_e; provider_D_e; C_e; C_e_assigned_asset; z_t; provider_D_t; U_asset_t; terminal_source_ID; removed_component_source_ID; canonical_asset_row; unique_asset_source_scope | H_maint_shell_h; U_terminal_shell_h; H_maint_shelf_h; U_terminal_shelf_h; H_maint_luminaire_h; U_terminal_luminaire_h; H_maint_fan_h; U_terminal_fan_h; H_maint_pos_h; U_terminal_pos_h; H_maint_terminal_h; U_terminal_terminal_h; H_maint_router_h; U_terminal_router_h; H_maint_security_h; U_terminal_security_h; H_maint_wipe_h; U_terminal_wipe_h; H_maint_counter_h; U_terminal_counter_h; H_maint_finishes_h; U_terminal_finishes_h; H_maint_printer_h; U_terminal_printer_h | `ghg-product-2011` |
| c_handling | handle_intact; handle_damaged; handle_spill; handle_effluent; handle_carton; handle_paper; handle_core; handle_wrapper | H_handle_x_h=sum(actual_attempt_work_h_direct_x_h)+sum(actual_attempt_work_h_shared_c_x*attempt_source_work_seconds_c_x_h/all_attempt_source_work_seconds_c_x). The h provider source is the actual original job extent with independent same-unit D/vector, carrier/consignment/attempt/state and original owner frozen. Use measured source-specific processing seconds within shared job; all actual beneficiaries and failed reservations are retained, sum shares1, no heterogeneous source units combined. Direct-only uses actual assigned workh with no ratio. Positive shared work requires finite known positive complete denominator. Already-consignment-assigned work retains its actual assigned workh; source/owner stages still apply once unless exact final owner/pool/version is already proved. Exclude exactly matched full-treatment U, included transport/materials/shop power by event/stage IDs, retaining all otherwise actual failed/partial resources. | actual_attempt_work_h_direct_x_h; actual_attempt_work_h_shared_c_x; attempt_source_work_seconds_c_x_h; all_attempt_source_work_seconds_c_x; provider_D; provider_vector; original_owner; original_pool_ID; version; source_ID; consignment_ID; attempt_ID; receiver_state; treatment_state; attribution_level | H_handle_intact_h; H_handle_damaged_h; H_handle_spill_h; H_handle_effluent_h; H_handle_carton_h; H_handle_paper_h; H_handle_core_h; H_handle_wrapper_h | `ghg-product-2011` |
| c_roll | thermal_paper; roll_core; roll_wrapper; core_waste; wrapper_waste | At original receipt identify roll_ID/paper_source_ID/core_ID/wrapper_ID and actual full original BOM. Weigh calibrated original gross, net paper m0_s including coating, core and whole wrapper independently at recorded state/temperature/humidity; label net/gsm is not measurement. Independently obtain supplier/process-subdivision source vectors V_paper_s,V_core_s,V_wrapper_s and actual other named components such that V_roll_total_s=V_paper_s+V_core_s+V_wrapper_s+V_other_named_s for each identical exchange/property/unit/stage key after restoring original normalized vectors by their exact original D. Components are not environmental-vector mass fractions; unknown separation or other unnamed component blocks completeness. Choose ONE paper mass mapping mode per original portion: segment mode directly weighs each uniquely identified original issued/cut portion before printing/use on calibrated tared scales, with matched source and all sample/cut/failed portions; uniform mode measures original total paper area A_total_s and actual net m0_s, then m_portion_s=m0_s*A_portion_s/A_total_s ONLY after same-original-roll uniform areal mass qualification. Uniform qualification measures raw tare/gross/net mass and measured area of independent destructive full-width/longitudinal sample coupons at predefined original-roll start/end and every actual job-section boundary, under the same recorded state; include these real sacrificial portions in first-use/preloss source and actual fate. Pairwise measured areal-mass differences must not exceed independently derived combined expanded metrological uncertainty from scale/area/state measurements under the prespecified coverage plan; failed/unknown qualification requires direct segment mode and never nominal gsm. Preserve sample matrix, raw repetitions and original source coordinates. Actual job-line/blank/cut areas are the disjoint complete map of a_materials, including failed lines; uniform mode is never inferred from stock closure. No dry-matter claim or water-loss factor. For each original source portion retain one current state OR one irreversible final fate. accounted_source_kg_s=current_unused_s+current_inuse_unprinted_s+current_printedWIP_s+current_held_s+current_transit_s+current_customer_s+current_supplier_s+current_other_internal_s+cumulative_unique_final_treated_s+cumulative_unique_sample_consumed_s+cumulative_confirmed_missing_s. source_residual_s=accounted_source_kg_s-m0_s,positive excess,negative shortfall; investigate,never force closure. These are frozen original-reference source kg, not changed wet carrier kg. Source portions moving/returning replace the old state with linked original/event IDs; gross physical events remain independently recorded. Printed WIP retains original paper-G and actual printing-meter owner/pool/version; no new manufacture/print charge on withdrawal. G_s_h first-use/preloss ownership stays distinct from this physical state balance. For complete core/wrapper u, N_u_h=sum(actual_unique_unit_u*owner_u_h); owner_u_h=actual_reserved_original_net_paper_kg_u_h/sum_all_actual_reserved_original_net_paper_kg_u, frozen before first opening/unwinding or mutually exclusive complete preopening loss. Include all actual beneficiaries and unused/failed reservations, full finite known positive denominator; a proved sole actual beneficiary uses1 with no ratio. Count each original container once, independent of paper G/m0 and subsequent damage. Keep original counted units in exclusive unused/used/held/transit/customer/supplier/otherinternal/finaltreated/confirmedmissing states and reconcile to independently received count; same-state carrier kg is independent. Manufacturing/inbound and core/wrapper terminal carrier/attempt operations follow the same original frozen map once. Actual absence requires complete original BOM/receiving evidence; reusable or materially different components need matching reviewed cards before completeness. Direct segment mode fixes independently measured original-reference portion kg at its original baseline before any printing/use. Each portion has original coordinates/state and calibration evidence matching the parent m0_s; sum measured portions and measured remaining original stock independently. Later changed wet weights are QA and never redefine frozen source kg. If original-reference portion kg cannot be established in a matching state, the mass relation is incomplete; do not infer water change or force the residual to zero. Compute G_s_h by applying the actual first-use/preloss equation of c_material separately to records with this paper_source_ID; G_paper_h=sum_s(G_s_h). The event portions q_direct/q_shared already attributed to h are summed as recorded, never reallocated from the full source a second time. This grouped G_s_h is the material-source numerator used in transport owner_e_h, distinct from current physical destination stocks. | roll_ID; paper_source_ID; core_ID; wrapper_ID; full_roll_BOM; original_roll_gross_kg; m0_s; original_core_net_kg; original_wrapper_net_kg; source_state; source_temperature; source_humidity; V_roll_total_s; V_paper_s; V_core_s; V_wrapper_s; V_other_named_s; original_component_D; mass_mapping_mode; portion_ID; original_portion_gross_kg; original_portion_tare_kg; original_portion_net_kg; A_total_s; A_portion_s; sample_coupon_ID; sample_source_coordinate; sample_tare_kg; sample_gross_kg; sample_net_kg; sample_area_m2; sample_repeat_ID; sample_state; combined_expanded_uncertainty; prespecified_coverage_plan; scale_calibration; area_calibration; current_unused_s; current_inuse_unprinted_s; current_printedWIP_s; current_held_s; current_transit_s; current_customer_s; current_supplier_s; current_other_internal_s; cumulative_unique_final_treated_s; cumulative_unique_sample_consumed_s; cumulative_confirmed_missing_s; original_event_ID; paper_G_owner_pool_version; print_meter_owner_pool_version; actual_unique_unit_u; actual_reserved_original_net_paper_kg_u_h; sum_all_actual_reserved_original_net_paper_kg_u; container_first_open_ID; container_preopen_loss_ID; frozen_container_owner_map; container_current_state; independently_received_container_count; actual_wrapper_contained_roll_IDs; G_s_h; first_use_direct_kg_h; first_use_shared_kg; exclusive_preuse_loss_kg; attributed_print_area_h; all_print_area; reserved_source_area_h; all_reserved_source_area | G_paper_h; N_core_h; N_wrapper_h; accounted_source_kg_s; source_residual_s; complete_roll_vector_reconciliation | `ghg-product-2011` |
| c_provider_overlap | all inventory rows | For each exact provider source, C_provider_complete=provider_z_complete*provider_D_original only in normalized-source mode; raw-source mode retains independently observed C_provider_complete_raw. C_provider_net=C_provider_complete-C_verified_local_overlap, only for identical exchange/property/unit/source/event/time/asset/stage keys with positive exact evidence that the local quantity is already present in this foreground and contained by that provider boundary. This is one matched subtraction, not deletion of all provider electricity/capital. Retain provider_remote_scope and every necessary remote source; restore/add matching disjoint omitted source vectors before final commonQ. For supplier goods/cartons use b_source_stages component-vector conservation; never subtract by nominal125g, carton kg or financial credit. | provider_z_complete; provider_D_original; C_provider_complete_raw; C_verified_local_overlap; local_source_ID; local_event_ID; local_interval_ID; local_asset_ID; local_stage_ID; provider_remote_scope; supplier_z; supplier_D; C_supplier_total; W_i; V_carton; V_other_named; carton_ID; supplier_complete_BOM; supplier_stage_scope; source_quantity_mode; overlap_evidence_ID | C_provider_complete; C_provider_net; supplier_component_vector_conservation | `ghg-product-2011` |
| c_area | shell; shelf; counter; finishes; printer; pos; maint_counter; terminal_counter; maint_finishes; terminal_finishes; maint_printer; terminal_printer | Fix area basis before allocation. A_floor_a is measured indoor serving-floor plan polygon inside the actual interior wall faces for the complete room instance, subtracting measured permanent structural voids and separately unserved rooms; retain floor under movable shelves/counters, do not subtract their footprint twice. Shell and finishes both use this same serving-floor basis for exposure, but have disjoint manufacturing/install vectors; finish-provider original D may be its actual wall/ceiling/floor extent and is independently restored under c_asset, not assumed equal to floor exposure area. A_shelf_a is the sum of independently measured usable horizontal bearing surfaces of every actual installed shelf tier, excluding actual permanent holes/blocked nonusable portions; a top surface enters only with actual approved usable service evidence. Never substitute front elevation, floor footprint, nominal catalogue dimensions or unmeasured layer-count multiplication. A_counter_a is the sum of independently measured actual usable horizontal counter worktop AND actual installed storage-bearing surfaces, excluding measured permanent apertures/blocked portions on each; it is not cabinet front elevation or floor footprint. Counter storage and checkout beneficiaries both reserve cells of this fixed complete horizontal-service-surface capacity. Identify each surface_ID and measured polygon/length/width/geometry calibration. For a proven same shelf-counter instance use A_union_a=area(union of its actual identified usable horizontal surfaces), merging duplicate SAME physical surface IDs once; canonical counter source uses that same union basis for its entire e/L/history. For each measured time interval v in hours, retain a complete disjoint reservation map of actual surface/floor cells to all beneficiary pools including storage/checkout, unused/failed and idle/closed reservations. e_recorded_a_h=sum_v(measured_reserved_area_a_h_v*delta_h_v). Distinct role labels never duplicate the same physical cell/time; overlapping or incomplete original reservations are investigated/incomplete rather than equal shares chosen after sale. Expected L_a=sum_v(expected_available_same_basis_area_a_v*expected_available_delta_h_v), from independently evidenced actual capacity/lifetime schedule; constant-capacity special case L_a=A_basis_a*expected_service_h_a. Final E_a=sum_all_history_h(e_actual_a_h) uses the SAME original geometry/unit and all actual reservations; historical geometry/reservation corrections replace old records and f/V deltas, never restart manufacture. Printer/POS use reserved-device-time h, measured seconds/3600, with no paper kg/printed-output driver; expected lifetime capacity and final E use that same device-time unit. Structural/shelf/worktop/finish/printer additions or refurbishment remain actual event-specific source changes, not arbitrary area conversion or a new full asset. No default geometry or lifetime. The surface union retains actual elevation and distinct tier surfaces: equal floor projections at different heights are distinct physical surfaces; merge only the same actual surface/elevation_ID. L_expected_a=L_a from this fixed same-basis capacity schedule. Each original expected and final all-history exposure uses the same geometry definition; no switch from shelf planes to floor/front area. Maintenance in a_capital/c_asset_events includes actual preventive upkeep, care and relevant cloth laundering as well as repairs. | room_ID; asset_ID; model_ID; canonical_asset_row; manufacturer_BOM; installation_BOM; source_scope; surface_ID; actual_polygon_coordinates; measured_length_m; measured_width_m; permanent_void_area_m2; unserved_room_area_m2; permanent_blocked_area_m2; usable_tier_ID; tier_surface_geometry; approved_usable_top_evidence; geometry_calibration; A_floor_a; A_shelf_a; A_counter_a; A_union_a; A_basis_a; interval_ID; interval_start; interval_end; delta_h_v; measured_reserved_area_a_h_v; reservation_cell_ID; beneficiary_pool_ID; reservation_role; original_reservation_map_version; expected_available_same_basis_area_a_v; expected_available_delta_h_v; expected_service_h_a; measured_reserved_device_seconds_a_h_v; all_actual_history_exposure; actual_geometry_correction_ID; integrated_component_vector_evidence; V_integrated; V_computer; V_printer; V_other_actual; actual_complete_assembly_identity; surface_elevation_m; elevation_ID; L_expected_a | e_recorded_a_h; L_a; E_a; unique_asset_source_scope | `ghg-product-2011` |
| c_terminal_handling | handle_terminal_shell; handle_terminal_shelf; handle_terminal_luminaire; handle_terminal_fan; handle_terminal_pos; handle_terminal_terminal; handle_terminal_router; handle_terminal_security; handle_terminal_wipe; handle_terminal_counter; handle_terminal_finishes; handle_terminal_printer | For each original asset a and terminal attempt e use a distinct actual terminal-handling service source. Retain actual source work-hours H_e and original normalized per-provider-hour z_e with provider_D_e in h, or an exclusive actual raw C_e resource vector. C_e=z_e*provider_D_e only in normalized mode. Verify actual H_e and provider_D_e cover the same observed job extent; C_e/H_e is the per-actual-job-hour vector only for finite positive H_e. Assign shared attempt resources first to each actual original asset by its measured source-specific processing_seconds_e_a/sum_all_actual_processing_seconds_e, with full known finite positive denominator including all failed/unused beneficiaries; proven exclusive asset uses actual H_e_a directly and no ratio. H_terminal_handle_x_h=sum_e(H_e_a*f_asset_a_h), keeping original asset_ID/pool/history/version. Actual already asset-assigned H_e_a/C_e_a replaces the actually allocated source quantity; exact-final-beneficiary mode uses actual H_e_a_h/C_e_a_h and skips only its evidenced lifetime layer. Apply one all-history f and the same historical replacement deltas of a_capital. Provider own remote energy/building/equipment remain included; subtract only exact already counted local source/event/stage overlap under c_provider_overlap. Unique full treatment U, freight and working-asset maintenance have their separate exact source stages; do not attach their vectors to this handling exchange. Zero proven attempt has no ratio; unknown original source quantity/scope/denominator is incomplete. | H_e; z_e; provider_D_e; C_e; source_quantity_mode; processing_seconds_e_a; sum_all_actual_processing_seconds_e; H_e_a; C_e_a; H_e_a_h; C_e_a_h; f_asset_a_h; asset_ID; terminal_attempt_ID; carrier_ID; terminal_service_source_ID; original_pool_ID; original_history_version; actual_handling_scope; completed_treatment_source_ID; maintenance_source_ID; freight_source_ID; exact_local_overlap_ID | H_terminal_handle_shell_h; H_terminal_handle_shelf_h; H_terminal_handle_luminaire_h; H_terminal_handle_fan_h; H_terminal_handle_pos_h; H_terminal_handle_terminal_h; H_terminal_handle_router_h; H_terminal_handle_security_h; H_terminal_handle_wipe_h; H_terminal_handle_counter_h; H_terminal_handle_finishes_h; H_terminal_handle_printer_h | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_applicability | all inventory rows | Verify b_scope/b_route per lot; distinguish manufacturer and retailer ingredient claims; online SoldOut/shipping weight proves neither stock nor net mass. | Original lot label,supplier full formulation/BOM,branch channel/facility full-period records |
| q_quantities | all inventory rows | Keep raw total,already attributed amount and final normalized amount distinct;verify every formula input,same-unit denominator and uncertainty.Unknown is not zero. | Calibration/full source and beneficiary ledgers |
| q_fates | all inventory rows | Keep samples,missing,quarantine,condemnation,physical returns,financial-only change and service revocation separate;no repeated background/carrier. | c_stock/c_waste independent balances and signed treatment proof |
| q_review | all inventory rows | Close official identity/quantity/background/stage conditions per row before complete claim;scientific review pending,Chinese only aligned. | Per-row official original and receipt,measurements and independent method/translation review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_identity | all inventory rows | All unbound rows remain candidates. Before use bind the exact state/object/direction/type/property/unit and matching background with an original official response and integrity receipt, verify provider scope and actual quantity evidence; a search result or scientific review marker is insufficient. AC identity alone establishes no supply mix, voltage, provider or impact vector. Require Q>0, actual full-period applicability evidence, complete owner/fate and source ledgers, all conditional absences and disjoint stages. Any unknown prevents complete dataset status; do not assign zero, nominal factors, arbitrary recovery or credits. Independent methodological and scientific review/approval remain pending; this authored methodology retains candidate status. | `ghg-product-2011` |
| v_stock | all inventory rows | Independently reconcile goods-only counts, held-waste physical kg and final service Q using c_stock. Condemnation is goods-to-held-waste internally, not two exits. Actual waste dispatch and receiver pretreatment intake are independent measured gates. Only unique same-state net carrier kg actually fully treated receives the full matching treatment vector; receipt-only, rejection and partial treatment keep actual handling/transport/resources and remaining stock. Changed states require new atomic cards before completeness. Failed goods physically retained externally need named recipient/state and continuing W/I responsibility; no automatic retailer waste. Supplied-water/effluent, materials, assets and all allocated sources reconcile separately. Signed unexplained residuals and confirmed missing are distinct and never fictional emissions or treatment. | `retail-jrc-2013` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Incremental RETAIL only for proven same SKU/intact state/physical channel/ambient route after all completion conditions |
| excluded_use | Goods-production substitute,complete goods system,live/cold-chain route,food-safety or standard-conformity assurance |
| required_metadata | pool_ID; version; Q; original_ID; actual label/BOM; provider_D; source stage/owner; full beneficiaries; c_stock; asset history |
| required_quality_disclosure | Disclose candidate identities,scientific review,applicability,open S/F/T/O,residuals and every incomplete module |
| update_trigger | SKU/formulation/pack/route/facility/provider-stage change;late return/revocation/lifetime or source-baseline revision replaces original version |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62224 | official_guidance | UNSD CPC Version3.0,62224,Explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62224 | Preserved group212 subset and exclusions of other live/fresh groups;not methodology or stock evidence |
| nuri-manufacturer | handbook | Conservas Pinhais,NURI,Products:SARDINES125gr,Sardines in Olive Oil. https://www.conservaspinhais.com/en/nuri | Manufacturer unspiced125g product and3–5 sardines/refined olive oil description;not complete formulation,species,measured LCI or branch stock |
| lata-nuri | handbook | Lata,Nuri Sardines in Olive Oil,product description. https://lata.shop/products/nuri-sardines-in-olive-oil | Retailer-declared Sardina pilchardus/olive oil/salt and125g;currently sold out,SKU/ingredient evidence only,actual lot label independently required |
| pinhais-shop | handbook | Conservas Pinhais,Museu Vivo,Frequently asked questions/opening hours. https://www.conservaspinhais.com/visitar-pinhais | Official physical-shop existence/opening statement;not target-SKU local stock,no-plant or operating-method proof |
| ghg-product-2011 | standard | WRI/WBCSD,Product Life Cycle Accounting and Reporting Standard(2011),chapters6–7,9,PDF29–38,64–71. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service reference,boundary transparency and subdivision/physical allocation principles;PCR equations are declared design choices,not claimed mandated equations or full conformity |
| retail-jrc-2013 | official_guidance | European Commission JRC,Best Environmental Management Practice in the Retail Trade Sector(2013),EUR25998EN,PDF17–19,149–150,351,361–362. https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Retail energy/lighting/waste-process completeness and applicability;no retail-average factor,benchmark or food-loss rate adopted |
