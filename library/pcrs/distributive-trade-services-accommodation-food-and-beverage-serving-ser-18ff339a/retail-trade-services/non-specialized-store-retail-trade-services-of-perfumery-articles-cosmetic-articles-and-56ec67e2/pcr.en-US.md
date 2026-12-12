---
status: candidate
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-56ec67e2
language: en-US
sync_with: pcr.zh-CN.md
---

# Incremental in-store retail service for paper-wrapped unscented milled vegetable soap bars

## 1. Scope and Applicability

This candidate defines a cross-manufacturer physical class: an individually paper-wrapped unscented vegetable-oil sodium toilet-soap bar made by hot saponification, drying, milling and compression, sold intact through a non-specialized physical store. Each dataset remains one homogeneous actual configuration; brands and case nominal masses do not determine PCR admission. It defines a reviewable partial incremental retail method; no site activity, LCI, scientific or safety approval is presumed. Support completion is mandatory and core rows cannot represent complete store operation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-56ec67e2 |
| classification_refs | CPC 3.0 62175; non-specialized store retail trade services of perfumery articles, cosmetic articles and toilet soaps; UN explanatory note refers to goods class3532; proposed narrower applicability, subject to separate mapping acceptance. |
| covered_products | Incremental receiving, shelf custody and attended electronic checkout for individually original-paper-wrapped solid unscented vegetable-oil sodium toilet-soap bars, made by hot saponification followed by drying, milling and compression. One bar is one original sale unit; each dataset fixes one actual manufacturer/formulation/route/bar-size/wrapper configuration and lot stratum in a physical non-specialized mixed-assortment store. |
| excluded_products | Cold-process cured or melt-and-pour bars, animal-fat bars, potassium/liquid soaps, synthetic-detergent or mixed soap/syndet bars, added-perfume/essential-oil bars, medicated/biocidal products, abrasive/exfoliating inclusions, bare/refill bars, cartons/film/multipacks, perfumes, aerosols, testers, decanting, opened/damaged goods, customer use, online fulfilment, home delivery and specialist-only channels. No coverage of all goods3532; changed states require explicit extension and retain their incurred burdens. |
| representative_product | Dr. Bronner Baby Unscented Pure-Castile bar OBBA05 and its nominal5oz label are an evidence case only. The official product and manufacturing explanations support a real plant-oil soap/paper-wrapper and hot-saponified milled/pressed route; they do not establish class-wide ingredient shares, three milling passes for other makers, package tare, conformity, site measures or LCI. Another manufacturer is admitted by the same physical/route/gate tests with its own supplier evidence, never by copying this case identity or inventory. |
| production_route | Store receiving gate -> ambient original-wrapped shelf stock -> attended electronic checkout -> physical customer handover -> confirmed final acceptance, with original-event return and rejection tracking. |
| market_state | Solid sodium fatty-acid soap formulation with actual retained glycerin/water and permitted non-fragrance formulation aids, in one complete original printed paper wrapper. Paper grades/coatings/adhesives are measured configuration variables; exclude a distinct polymer-film barrier or outer sale carton. Original-wrapped does not imply hermetic sealing or zero moisture/volatile loss. No store opening, sampling, repacking or washing. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Incremental receiving, shelf custody and attended electronic checkout service for one original-paper-wrapped unscented milled vegetable soap bar of the admitted class and actual homogeneous configuration. |
| How much | One final-valid accepted original bar service, counted by distinct source-bar ID, not bar mass or transaction count. |
| How well | Correct lot/configuration, intact original wrapper and soap, physically delivered and accepted without an unresolved identity/state dispute; no scientific or safety approval is implied. |
| How long or cycle | Prospectively frozen same-store same-configuration cohort pool; include all opening, closed, idle and failure intervals until outcome closure; late changes replace the original pool version. |
| reference_flow_link | accepted_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Original-paper-wrapped unscented milled vegetable soap bar incremental in-store retail service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | store_id; physical_non_specialized_channel; manufacturer_id; product_code; manufacturer_lot; formulation_version; sodium_vegetable_soap_composition; no_added_fragrance_verification; hot_saponification_route; drying_milling_compression_route; actual_bar_net_kg; original_paper_wrapper_BOM_version; actual_whole_pack_kg; receiving_gate; pool_id; pool_version; observation_period; acceptance_closure; support_completion_status |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_service | Number of items | Item(s) | Reference amount is1 Item(s), not nominal soap mass or kg; service_denominator defines the only Q. |
| electricity_conversion | checkout_ac | Energy | MJ | Measured kWh*3.6 gives MJ; convert once without changing the common denominator. |
| carrier_mass | condemned_pack | Mass | kg | Measure same-state consignment net kg; do not replace by a case nominal mass or count, or deduct inventory again. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Whole original bar accepted into store custody at measured receiving gate, with identified supplier manufacturing and inbound-transport source vectors; quantity and background ownership are separate ledgers. |
| starting_condition_role | Incremental retailer service; successful merchandise manufacturing/inbound burden is outside this service and accompanies goods to the downstream goods system. |
| product_classification_scope | Only the defined paper-wrapped unscented hot-saponified dried/milled/compressed vegetable sodium toilet-soap class in physical non-specialized retail. Class3532 contains soap35321 alongside detergents35322 and perfume/toilet preparations35323; only the admitted soap subset is covered. Non-specialized means actual mixed assortment, not brand licensing. |
| recursive_input_rule | Do not recursively add successful goods production or custody satellite outputs. This exclusion does NOT exclude failed_original_bar: its F source background is a characterized Product input exactly once. |
| upstream_dataset_requirement | Each original whole bar source V includes actual full finished formulation and original wrapper manufacturing, with disjoint inbound transport at the same receiving gate. Ingredient lists and nominal net mass do not quantify V. |
| disclosure | Core rows are a partial incremental foreground, never complete store operation. Mandatory support completion below precedes any completed-retail-service claim; unbound identities and missing supplier/site evidence remain explicit. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | Admit only solid unscented vegetable-oil sodium toilet soap made by hot saponification, drying, milling and compression, one intact bar in its original printed paper wrapper, received at the store gate, ambient shelf custody, attended electronic checkout, physical customer handover and final acceptance in an actual mixed-assortment non-specialized store. Exclude cold-process/melt-and-pour/animal-fat/potassium/syndet/fragranced/medicated/exfoliating bars, bare/refill/carton/film/multipack goods, perfumes, aerosols, decanting, testing/testers/repacking, store washing, customer use, online fulfilment/home delivery and specialist-only channels. Verify actual supplier finished formulation, glycerin/water/aids, sodium-plant-oil identity, no added perfume/essential oils, process route, actual net/whole-pack mass, wrapper coatings/printing/adhesive and lot/BOM versions. Feedstock lists do not establish finished fractions or residual alkali; never model a finished bar as pure oil/NaOH. No default formulation, paper content, package tare, milling-pass count, moisture or shelf life follows from the case. Changes/unknown incidents invoke state_gate; do not delete incurred burdens. | bronner-product; bronner-manufacture; un-cpc62175; un-goods3532 |
| class_strata | all inventory rows | Another manufacturer/model meeting scope_gate uses the same count-based service, direct metering, goods/waste ledgers and fixed source-conserving allocation. Before collection freeze separate strata by actual manufacturer, finished formula, hot-process/drying/milling route, net mass/dimensions, original paper/BOM and lot/version; no pooling unlike configurations into one source or transferring case UUID/LCI. Oils/blend proportions, retained water/glycerin, non-fragrance aids, paper grade/printing/adhesive, bar size and process settings may vary only with their own measured evidence and separate source V. One homogeneous SKU per dataset is required; no literal SKU is a PCR-wide eligibility gate. The case is not an independent second OEM or proof of all admitted variants. | bronner-product; bronner-manufacture |
| state_gate | failed_original_bar; customer_pack; supplier_return; condemned_pack | cp_stock records actual intactness, moisture change, contamination, missing units and incident history at each gate. Original paper wrap is not a zero-emission assumption. Any opening, wrapper damage, breakage, spill, measurable loss, suspected leakage/volatilization, testing or water contact suspends this route completeness. Before inclusion add real state-specific atomic carrier and species cards, single-process protocols, mass/state reconciliation, final recipient and complete treatment/background responsibility in BOTH languages; unresolved species, external pathway or state blocks a complete result. Use actual as-received wet soap mass and separately measured complete wrapper mass at the same gate, time and conditioning state. cp_stock records water mass fraction w_wet as kg water/kg as-received soap and the full finished composition basis; dry soap mass is m_dry=m_wet*(1-w_wet), and a non-water component fraction declared per dry mass converts by c_wet=c_dry*(1-w_wet). Apply this conversion only to a source explicitly defined on that dry basis, once; water/glycerin and wrapper are not added again to a supplier vector already covering the complete wet bar and wrapper. A dry-basis supplier vector does not establish the omitted water acquisition/conditioning inventory; reconcile that separately or retain the gap. Never treat total drying mass loss as water without matrix-validated water-specific measurement, since other volatiles may be present. Require lot-matched supplier assay/SOP, sample time/conditioning, uncertainty and same-state mass closure; unknown moisture/basis blocks any dependent conversion, not a zero-water assumption. Direct consignment waste kg remains actual wet whole-carrier mass, not reconstructed dry mass. Internal store-air transfer is not automatically an elementary outdoor emission. Do not force an opened bar into an intact carrier or infer zero from no incident log. | bronner-product |
| goods_responsibility | failed_original_bar; customer_pack; supplier_return; condemned_pack | cp_stock preserves original source IDs from receiving through all resale/return events. Partition each original whole-source vector into final S (accepted goods), F (service failure/loss), T (named internal asset or supplier/other recipient responsibility) and O (open responsibility), fractions summing1 with no overlap. For this intact homogeneous route each individual original bar has one final owner; no mass split of its environmental vector. Charge failed_original_bar only actual N_F source-equivalent whole bars with supplier V and inbound source once. S is added once only in a separately declared downstream GOODS system. T keeps named receiving owner/source/version; transfer does not create a new manufacture. O remains unresolved and blocks complete characterization. A real supplier return physical movement and T responsibility are independent. If components acquire different owners, require verified supplier component inventory vectors, separate real component input cards and conserved original boundary/source IDs; exclude those portions from whole-pack F. |  |
| carrier_boundary | customer_pack; supplier_return; condemned_pack | Only customer_pack and supplier_return are non-characterized physical custody satellites, retaining actual intact states/recipient. condemned_pack is a real Waste output: direct consignment net kg of intact soap with original printed wrapper, only when receiver signs acceptance of exact soap/wrapper constituents/state and the verified treatment dataset covers this complete carrier. A license/photo alone is insufficient. Do not split the accepted complete carrier into soap and paper again or add treatment utilities/transport already included by provider. Missing treatment or rejection needs real disposition and blocks completion; a financial refund or externally retained unaccepted bar is never automatically retailer waste. |  |
| support_gate | all inventory rows | Before complete service reporting cp_support must inventory every actual facility, shelf, checkout, ICT, network, payment, security, administration, cleaning, capital and independent transport source. Core checkout electricity covers only its metered circuit. For each actual object and constituent lifecycle stage record present/absent/unknown, provider boundary and source IDs. Absence needs signed site inspection and equipment/contract evidence for the entire pool. Unknown blocks completion. Actual building, lighting, fan/HVAC, shelf, scanner/terminal, router, camera/storage, payment/admin backend and cleaning cannot disappear because they lack core cards. Apply fixed methods support_operating, support_assets, support_transport, support_cleaning and completion_join; add named real atomic cards and single-process protocols before a dataset is complete. Complete provider bundles may remain one genuine measurable service only with exact actual signed scope, original denominator and constituent/stage overlap checks; internet access does not include payment/admin/security backend by implication. This PCR does not leave boundary/driver/denominator choices to the modeller. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| checkout | Acceptance and dedicated checkout | required | all pool | foreground | Q |
| stock | Whole-bar stock and disposition | required | all pool | foreground | Q |
| support | Support source completion registry | conditional | Inventory mandatory before completeness; actual exchanges need added atomic cards. | support_completion | Q |

### Process: Acceptance and dedicated checkout (`checkout`)

#### Inputs

##### Product flows

###### Metered alternating-current checkout electricity (`checkout_ac`)

Direct meter MJ crosses the checkout circuit boundary; retain raw interval/source and use support_operating attribution before E_core/Q. Historical point-of-use AC identity supplies no provider/grid/voltage performance.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_core/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources:

#### Outputs

##### Product flows

###### Final accepted incremental retail service (`accepted_service`)

One final-valid accepted original-bar ID service; service_denominator defines Q and revokes original validity only once.

- Selected flow: Original-paper-wrapped unscented milled vegetable soap bar incremental in-store retail service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources:

### Process: Whole-bar stock and disposition (`stock`)

#### Inputs

##### Product flows

###### Failed original whole-bar source responsibility (`failed_original_bar`)

The receiving-gate complete formulation and original-wrapper source vector finally assigned F enters the service once as N_F/Q; it is not a custody satellite.

- Selected flow: Unscented milled vegetable sodium soap bar with original printed paper wrapper at receiving gate
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: bronner-product; bronner-manufacture

#### Outputs

##### Product flows

###### Gross original-wrapped customer handover custody satellite (`customer_pack`)

Gross physical intact original-wrapped handovers to the customer, including subsequently refused or reversed events, are counted as a non-characterized custody satellite; they do not define Q.

- Selected flow: Intact original-paper-wrapped unscented milled vegetable soap bar handed to customer
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_customer/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: bronner-product

###### Actual intact supplier handover custody satellite (`supplier_return`)

Actual physical intact original-wrapped handovers to the named supplier are a non-characterized custody satellite; quantity does not assign T responsibility automatically.

- Selected flow: Intact original-paper-wrapped unscented milled vegetable soap bar returned to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_supplier/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: bronner-product

##### Waste flows

###### Dispatched intact soap and original-wrapper waste carrier (`condemned_pack`)

Direct net kg of the dispatched intact whole soap with original printed paper wrapper, excluding dispatch overpack; carrier_boundary requires signed receiver acceptance and matching complete treatment, without repeated stock deductions.

- Selected flow: Condemned intact unscented milled vegetable soap bar with original printed paper wrapper for accepted complete treatment
- Flow property / unit: Mass / kg
- Amount rule: W_dispatch/Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| support_operating | all inventory rows | Use cp_support source-numerator pools per exchange/property/unit. Submeter direct active work first; subtract a submeter only from a parent that actually contains it. Split active, idle and fixed components into mutually exclusive measured same-unit numerator pools that sum to the parent. Active device pools use measured task-reserved equipment seconds; idle/fixed checkout, ICT and network device pools use actual reserved equipment seconds across ALL beneficiaries including empty/closed reservations. Facility lighting/HVAC/fixed operation pools use measured served floor-area*m2*time*h as m2*h, with disjoint zone/time footprints and explicit empty reservations. Each pool uses e_h/sum_all(e_h) with e in that pool same driver unit, strictly positive/known total, retaining failures and zero-output cohorts. Never add seconds to m2*h or kWh to any driver. For network connection-hour service, each unique actual connection interval k has measured provider network_source_hours_k in h and beneficiary h has measured endpoint_reserved_connection_seconds_k_h in s. Allocate network_attributed_source_hours_k_h=network_source_hours_k*endpoint_reserved_connection_seconds_k_h/all_beneficiary_reserved_connection_seconds_k, where the denominator is the known positive sum of actual reserved endpoint connection seconds across ALL beneficiaries in interval k, including empty and failed reservations; shares sum1. First attribute these actual source-hours to the original SKU/pool/version; skip this attribution only when provider evidence already binds the exact final owner/pool/version, never merely an endpoint or consignment. Count the unique source connection service once; exclude equipment electricity or other operations already contained in that same provider scope, and do not treat connection-service h as overlapping active/idle/fixed equipment electricity hours. Payment authorization attempts and administrative batches are unique shared events: allocate actual line-level processing seconds within each event, shares sum1 including failed lines; a basket event cannot be whole-counted for every SKU. Security capture uses actual timestamped camera field-of-view beneficiary footprint m2*coverage h in disjoint zone/time plus empty reservations; freeze original source/pool/version map and allocate storage byte*h by that original map through all retention periods. Measured GB=10^9 bytes and GiB=2^30 bytes are distinct. Reject missing causal evidence rather than fall back to revenue or sales count. | ghg-allocation |
| support_assets | all inventory rows | cp_support identifies each homogeneous actual model/BOM/scope asset vector V separately: complete building excludes separately modelled shelves, lights/fans/HVAC and electronic devices unless verified included; each separate shelf/fixture/terminal/router/camera module excludes operations and independently modelled maintenance/EOL/transport. Declare complete-package versus disjoint stage mode from signed supplier scope; never both. For each asset and historical beneficiary-period h, e_h is actual reserved available equipment h for electronic devices, including task, idle, fixed, closed and empty reservations across every beneficiary, actual occupied served m2*h for buildings/fixtures/shelves, and actual cleaned m2 for a reusable cleaning implement. Its expected L has exactly the same unit and spans all beneficiaries/lifetime. Provisional f_h=e_h/L; store all historical allocations, cumulative fractions<=1 and revise L before exceeding1, without dropping service intervals. At actual retirement replace EVERY historical allocation by f_final_h=e_actual_h/sum_all_h(e_actual_h). For each original pool/version post delta_h=f_new_h*V_new-f_old_h*V_old, including earlier periods; use the same replacement for packaging, independent asset/repair/retirement transport and terminal whole-device waste. Residual1-sum_old_f is QA only, never a current-period shortcut. Do not restart complete manufacture after replacement/lifetime revision, sum heterogeneous models as one Item(s), or charge manufacture plus the same complete lifecycle package. Measured whole terminal carrier excludes removed parts already; BOM reconstruction is a separately evidenced exclusive mode. For an independently modelled maintenance/repair source, retain its own actual event/stage/source vector V_m, host asset and completion time; a replacement part is its own source, never a new manufacture of the retained host. Allocate this source only over the host service it actually enables from that event onward, across ALL beneficiaries including idle/standing/failed reservations, with the same asset-specific driver unit above. Use e_m_h/L_m prospectively and replace every affected historical fraction at retirement by actual e_m_h/sum_all(e_m_h); retain actual incurred maintenance in K and named residual capacity in J. The matching independent repair transport follows these maintenance fractions; original asset delivery and final host retirement follow host lifetime fractions. Record separately any removed part waste at actual removal with complete receiver/treatment scope and prevent its inclusion again in terminal host carrier. Operations already directly metered or inside a complete package are excluded from this maintenance vector. Missing positive lifetime/maintenance driver totals or event histories blocks completion. Whole included treatment carriers and provider-contained components have no second foreground waste. | ghg-allocation |
| support_transport | all inventory rows | cp_support transport attribution has three levels: measured trip/segment source -> actual consignment/asset/material source -> final S/F/T/O or first-use/asset beneficiary-period owner. Preserve attribution_level, exact source, owner, pool and version. Trip source uses actual vehicle-km including measured empty distance and idle reserved vehicle h with nonzero fuel; never turn zero-load t*km into zero trip. For loaded capacity allocation fix driver to measured occupied m3 on that segment only when signed actual cube/volume capacity is binding and measured mass limit is satisfied; if actual mass constraint binds use separately reviewed mass-capacity route, not this volume route, before completeness. All beneficiary occupied/reserved m3 shares sum1, with empty capacity reserved to evidenced beneficiaries. Provider consignment allocation removes only repeat trip share. Only exact final owner/pool/version attribution skips owner fraction; original goods transport follows F fraction, unused support material follows its first-use owner, and asset transport follows all historical asset fractions. Include actual distance and background transport unit conversion supported by provider scope; measured litre fuel or vehicle-km is not automatically t*km. Compare constituents/time/event/stage, not different provider IDs, to remove overlaps. Unknown capacity or empty/idle coverage blocks completion. |  |
| support_cleaning | all inventory rows | Actual cleaning modules must add one specific real formulated input per product, imported supply water separately, and each actual complete terminal wet wipe/container/liquid waste carrier with receiver/treatment evidence. cp_support measures formulation-origin kg among unused retained, used retained, dispatched wipe, dispatched container residue, rinsate and confirmed loss as disjoint final destinations; intermediate used->rinsed is replacement, not another destination. Added rinse water/dirt is excluded from formulation kg; direct wet carrier kg is measured independently and not multiplied by formulation share again. Unused input stock carries original manufacture/inbound sources until first use; reused implements never repeat them. Import water meters already exclude internal reuse. Direct effluent mode is actual V_discharge*rho only, with measured same-state density, not supply minus reuse/storage. This route admits only direct measurement, no water-only reconstructed full-liquid carrier. Unknown discharge, spray/species or carrier composition requires actual atomic extension before completeness. |  |
| native_source_conservation | all inventory rows | Retain original physical configuration g, source r, native amount X_r_g, inventory numerator A_j_r and its original denominator D_r with unit, state and full stage scope before assigning beneficiary h. An intensity/package source contributes U_j_r_g=A_j_r*X_r_g/D_r; a true raw full-source observation has its actual X_r_g=D_r and U=A. Do not multiply an already per-unit inventory by its denominator twice. Split/convert only on exact matching native units and evidenced scope; count, h, kg, MJ and transport activity are not interchangeable. Attribute U to all actual beneficiaries using the fixed applicable physical driver, alpha_g_h=e_g_h/sum_all_h(e_g_h); sum alpha=1 with failures/empty/standing periods retained. A supplied final h attribution skips alpha only with exact final owner/pool/version evidence; source/endpoint/consignment attribution alone does not. For each source maintain K_j_r=J_j_r+O_j_r: K is the complete original source-stage vector with actual-incurred versus prospective stages explicitly distinguished, J all named allocated owner/pool vectors including retained stock, O unresolved remainder. Unused goods/materials and remaining asset capacity stay with a named carry-forward stock/asset owner in J, not the current service; a known retained owner is not O merely because future use is pending. Unknown ownership remains O. K is not a monetary credit: returns/refunds/rework/rejection/scrap never erase incurred manufacture, transport or actual service; late changes replace original J entries and retain history without new K. Whole-source and verified disjoint component vectors are exclusive. O or an unknown/zero native D/driver total blocks completion; positive sources with Q=0 stay unnormalizable. completion_join sums only final h raw numerators before one /Q. | |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | checkout | accepted_service | acceptance ledger | original_bar_id; acceptance_event_id; final_valid_acceptance; revocation_event_id; physical_return_event_id; event_time; pool_id; pool_version; financial_adjustment; failure_reason | Scan lot/source IDs at each checkout/return; staff and customer acceptance record; audit all attempts and final status. | Item(s) | every event and each pool closure | entire original cohort and late outcomes | checkout and acceptance ledger | per reference flow | responsible cashier and independent stock controller sign versions; source-ID duplicate audit |
| cp_stock | stock | failed_original_bar; customer_pack; supplier_return; condemned_pack | source/state and custody ledger | original_source_id; manufacturer_id; product_code; lot; formulation_version; vegetable_oil_sodium_identity; finished_composition; composition_basis; sample_id; sample_time; conditioning_state; water_assay_SOP; assay_matrix_validation; water_mass_fraction_w_wet; soap_wet_kg; soap_dry_kg; wrapper_same_state_kg; mass_closure; supplier_vector_basis; omitted_water_stage_scope; no_added_fragrance_evidence; hot_saponification_route; drying_milling_compression_route; actual_dimensions; wrapper_coatings_printing_adhesive; configuration_stratum; supplier_route_BOM_version; wrapper_BOM_version; actual_soap_net_kg; actual_whole_pack_kg; original_bar_id; event_id; event_time; intactness; moisture_change_kg; incident_status; final_recipient; S; F; T; O; V; ownership_version; G_open; G_close; received_count; physical_customer_return_count; physical_supplier_return_in_count; gross_customer_handover_count; supplier_handover_out_count; internal_transfer_out_count; condemnation_count; confirmed_missing_count; signed_unresolved_goods_residual; W_open; W_close; measured_condemnation_kg; other_measured_waste_receipts_kg; dispatched_net_kg; confirmed_missing_waste_kg; signed_unresolved_waste_residual_kg; consignment_id; receiver_signature; treatment_scope | Scan/barcode custody events; inspect actual wrapper/soap, supplier finished formula/BOM, hot-saponification/drying/milling/compression records, no-added-fragrance and wrapper composition evidence and receiving weights; create a separate configuration stratum for each actual variation; weigh actual complete waste net carrier on calibrated scale excluding dispatch overpack; retain scale calibration/check-weight records and receiver acceptance. Obtain the lot-matched water-specific supplier assay and its matrix validation/SOP; retain sample time, conditioning, wet/dry basis and uncertainty, weigh soap and wrapper in the same state, and apply state_gate conversions and full vector scope reconciliation. Stock controller investigates count/kg differences. | Item(s); kg | every movement and incident; opening/closing and dispatch | all receipts, failed/returned/retained bars and late corrections | receiving, shelf, customer and supplier gates; held-waste location | per reference flow | responsible stock controller; calibrated scales; supplier signed scope/BOM; receiver receipt; no inferred zero |
| cp_electricity | checkout | checkout_ac | direct meter ledger | meter_id; circuit_boundary; parent_meter_id; included_submeter_ids; opening_MJ; closing_MJ; kWh; E_core; task_reserved_equipment_seconds; idle_reserved_equipment_seconds; fixed_reserved_equipment_seconds; all_beneficiary_ids; interval; calibration_id; uncertainty; pool_id; source_version | Read dedicated checkout meter before/after each interval; convert measured kWh to MJ by3.6; technician verifies circuit coverage and meter calibration, cashier timestamps actual task reservations. Apply support_operating and reconcile all shares to actual source MJ. | MJ; kWh; s | each metered interval including closed/idle periods | full pool period and failure intervals | actual metered checkout circuit only | per reference flow | responsible technician; calibration/serial; parent-child reconciliation and uncertainty |
| cp_support | support | all inventory rows | support completion registry | object_id; model; BOM; lifecycle_stage; original_configuration_g; native_source_r; X_r_g; A_j_r; D_r; native_unit; native_source_scope; alpha_g_h; K_j_r; J_j_r; O_j_r; source_stage_actual_or_prospective; carry_forward_owner; retained_asset_capacity; reserved_available_equipment_h; maintenance_event_id; maintenance_completion_time; maintenance_source_V_m; host_asset_id; e_m_h; L_m; actual_e_m_h; removed_part_carrier_id; presence_status; absence_evidence; source_id; provider_scope; original_denominator; raw_or_normalized; raw_core_j_h; verified_raw_external_j_h; z_normalized_j_k; D_original_k; owner_fraction_k_h; Q_h; original_source_id; original_pool_id; original_version; attribution_level; overlap_key; exchange_identity; property; unit; active_source_numerator; idle_source_numerator; fixed_source_numerator; task_reserved_equipment_seconds; idle_reserved_equipment_seconds; fixed_reserved_equipment_seconds; facility_served_m2; duration_h; all_beneficiary_ids; empty_reservations; unique_connection_intervals; network_interval_id; network_interval_start; network_interval_end; endpoint_id; network_source_hours_k; endpoint_reserved_connection_seconds_k_h; all_beneficiary_reserved_connection_seconds_k; network_attributed_source_hours_k_h; payment_event_id; administrative_batch_id; line_processing_seconds; within_event_shares; camera_capture_source; capture_timestamp; field_of_view_m2; beneficiary_footprint_m2; coverage_h; frozen_capture_map_version; retained_bytes; retention_h; GB_or_GiB; V_old; V_new; e_h; L; e_actual_h; all_h; f_old_h; f_new_h; delta_h; retirement_event; terminal_whole_carrier_kg; trip_id; segment_id; vehicle_km; empty_km; idle_reserved_vehicle_h; measured_fuel; actual_binding_capacity; capacity_eligibility_evidence; occupied_m3; reserved_m3; mass_limit; actual_mass; actual_distance; final_owner; formulation_origin_kg; unused_retained_kg; used_retained_kg; dispatched_wipe_origin_kg; dispatched_container_residue_origin_kg; rinsate_origin_kg; confirmed_loss_origin_kg; wet_carrier_kg; V_discharge; rho; first_use_source_id; calibration_id; uncertainty; responsible_person | cp_support belongs only to the support process: it is a registry of support sources and cross-ledger reconciliation, not a replacement collection protocol for checkout/stock exchanges. Each added support exchange uses a protocol with that same actual process_id and a single physical measurement object; retain cp_service, cp_stock and cp_electricity for the existing core cards. Site engineer inventories every source/object and compares own measured records or genuine signed provider contracts and original datasets; verify A/D/X native units and g-to-all-h allocation, reconcile K/J/O histories without canceling incurred burdens; obtain direct submeter readings, actual reservations/area-time, actual network interval/source-hours (h) and all-beneficiary reserved endpoint connection seconds (s), event processing logs, field-of-view map, raw storage retention and asset lifetime and maintenance-event histories, including all reserved availability hours and post-maintenance beneficiary drivers. Survey actual occupied m3 and load mass by trip, weigh real cleaning inputs/carriers and directly meter effluent with same-state density. Record instrument units/serials, traceable calibration and check readings before deployment and at each period end; historian retains every replacement. No unsupported default factors or absence. | source-native unit; s; h; m2*h; byte*h; m3; kg; vehicle-km | each event, metered interval, unique network connection interval, capture interval, retention interval, asset revision and retirement | whole pool plus every affected historical beneficiary period | all actual facility/provider beneficiaries and stages | support_operating; support_assets; support_transport; support_cleaning; completion_join; retain raw or restore original D before one final/Q | responsible site engineer and independent reviewer; full-source reconciliation, signed boundaries and named atomic bilingual additions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_denominator | accepted_service | Q=count(distinct original_bar_id with final_valid_acceptance=true in original pool/version). Revocation removes final validity once even without physical return; financial refund with acceptance retained does not. Keep refusals, reversals, retry attempts, physical returns, rework, missing goods and internal transfers as distinct events linked to the same original bar. Resale restores at most one final service. Pool is prospectively fixed by store/configuration, includes all failures/zero-sale periods and cannot be shifted to successful months; Q=0 is unnormalizable and retained. Late return/revocation revises original numerator, Q, S/F/T/O and source versions together, never duplicate-charged to a new pool. | original_bar_id; pool_id; pool_version; final_valid_acceptance; acceptance_event_id; revocation_event_id; physical_return_event_id; financial_adjustment; event_time; failure_reason | Q; original version replacement |  |
| stock_balance | customer_pack; supplier_return; condemned_pack; failed_original_bar | Goods-only count balance: G_close=G_open+received_count+physical_customer_return_count+physical_supplier_return_in_count-gross_customer_handover_count-supplier_handover_out_count-internal_transfer_out_count-condemnation_count-confirmed_missing_count+signed_unresolved_goods_residual. Gross customer handovers already include never-accepted handovers; do not subtract those again. Revocation with no movement is no new exit. Condemnation is an internal goods->held-waste change, not physical dispatch. Independent held-waste kg balance: W_close=W_open+measured_condemnation_kg+other_measured_waste_receipts_kg-dispatched_net_kg-confirmed_missing_waste_kg+signed_unresolved_waste_residual_kg. Link condemnation_count and measured_condemnation_kg by event IDs and actual scale, never equate them. Direct dispatched_net_kg is unchanged by opening/closing stock corrections. Count and mass residuals remain signed and investigated; any unresolved residual or unknown background owner blocks complete results. | G_open; G_close; received_count; physical_customer_return_count; physical_supplier_return_in_count; gross_customer_handover_count; supplier_handover_out_count; internal_transfer_out_count; condemnation_count; confirmed_missing_count; signed_unresolved_goods_residual; W_open; W_close; measured_condemnation_kg; other_measured_waste_receipts_kg; dispatched_net_kg; confirmed_missing_waste_kg; signed_unresolved_waste_residual_kg; event_id | independent goodsCount and held-wastekg reconciliation |  |
| core_amounts | checkout_ac; failed_original_bar; customer_pack; supplier_return; condemned_pack | Raw core numerators remain raw: E_core=sum direct metered checkout MJ attributed under support_operating; N_F=sum original whole bars finally assigned F once by source; H_customer=gross intact customer physical handovers; H_supplier=intact supplier physical handovers; W_dispatch=direct same-state consignment net kg. Final displayed amounts are respectively E_core/Q, N_F/Q, H_customer/Q, H_supplier/Q, W_dispatch/Q. accepted_service=Q/Q=1 Item(s) for Q>0. Satellite handovers never define Q. F Product input N_F/Q links each supplier whole-source vector once, and is not replaced by waste kg. Inbound transport already inside V is excluded from external transport. | E_core; N_F; H_customer; H_supplier; W_dispatch; Q; original_source_id; V; ownership_version | core per-reference quantities |  |
| completion_join | all inventory rows | For each compatible exact exchange identity/property/unit j in final original pool h: R_j_h=raw_core_j_h+sum verified_raw_external_j_h+sum(z_normalized_j_k*D_original_k*owner_fraction_k_h); final_j_h=R_j_h/Q_h. Every external raw or normalized source first follows native_source_conservation from original configuration g to final beneficiary h. Only an exact final h raw numerator enters verified_raw_external_j_h directly; source totals never do. Normalized modules first restore their evidenced original D, unit, source/pool/version. owner_fraction applies only where final owner/pool/version is not already allocated, under support_operating/support_assets/support_transport; otherwise it is1 with exact evidence. Keep raw_core_j_h even when core card display already shows /Q; never insert its normalized display as raw. Deduplicate actual overlapping source constituents/event/time/asset/stage before sum; distinct provider IDs alone do not prove disjointness. Add only identical compatible units row-by-row, never kg+MJ. Carry numerator replacements into historical pool h before one common Q division. New real rows/protocols, verified binding and supplier boundaries are required; a generic external-modules card is forbidden. A separate GOODS system adds verified S vectors exactly once after service responsibility conservation. | raw_core_j_h; verified_raw_external_j_h; z_normalized_j_k; D_original_k; owner_fraction_k_h; Q_h; network_interval_id; network_source_hours_k; endpoint_reserved_connection_seconds_k_h; all_beneficiary_reserved_connection_seconds_k; network_attributed_source_hours_k_h; original_source_id; original_pool_id; original_version; attribution_level; overlap_key | complete compatible exchange quantities per reference flow |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| source_quality | all inventory rows | No quantified LCI, packaging tare or on-site quantity is established by the manufacturer webpage/label. Require signed actual lot formulation and packaging vector/BOM, stage coverage, geography/time, uncertainty and custody photos/weights; disclose primary-source version conflicts. | supplier original data and actual lot records |
| calibration_quality | all inventory rows | For every measured quantity retain instrument ID/unit, method, calibration validity, check-weight/reading, sampling coverage, uncertainty, raw event dates and responsible operator; close all gaps before a complete result. No silent zero or estimated default. | cp_stock; cp_electricity; cp_support; signed reconciliation |
| translation_quality | all inventory rows | Compare every row, direction/type, selected identity, unit, expression, basis kind, condition, negation, protocol raw field and formula inputs across both languages and actual generated projection. | bilingual parser comparison plus substantive reading |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| admissibility | all inventory rows | Require scope_gate/state_gate, source/BOM evidence and actual no-opening route observations; missing incidents or supplier evidence is unknown, never zero. Fuel/combustion and refrigerants are outside the admitted ambient core; full service support requires signed actual equipment/building provider records proving no uncovered combustion/refrigerant stage or verified covered complete provider package. An uncovered fuel/refrigerant needs real species/carrier methods and atomic bilingual extension before completeness, not a default emission factor. |  |
| identity_gate | all inventory rows | Every unbound row remains individually unverified. Before characterization bind one actual public Tiangong original response/receipt with recomputed hash and matching observed UUID, official bilingual name, flow type, direction, qualifiers, compartment/property/unit chain and background stage; identity binding alone proves no quantity, applicability or safety. The service output must remain candidate-unbound until its actual output row identity is verified. No UUID-shaped external label is a Tiangong identity. |  |
| closure | all inventory rows | Complete dataset requires Q>0, independent count/kg balances, closed S/F/T/O source ownership, direct meter and waste receipts, complete support inventory and source deduplication. Maintain all failures and zero-output pools; signed residuals are not automatic missing-goods quantities, credits or zeros. Reject missing treatment, state-specific carrier, owner, capacity, measurement, calibration or lifetime history. Report partial scope and unresolved evidence without a complete-business claim. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | partial_incremental_retail_foreground |
| downstream_use | secondary_dataset; background_dataset only after all completion and identity gates |
| allowed_use | Admitted original-paper-wrapped unscented hot-saponified dried/milled/compressed vegetable sodium soap-bar configurations in actual non-specialized physical stores, each dataset homogeneous and pool/version-specific, with mandatory support/identity completion and explicit incremental boundary. |
| excluded_use | No complete-business, full3532, perfume/refill/tester, safety/compliance, supplier LCI or customer-use claim from this candidate. |
| required_metadata | All required qualifiers, Q, original supplier/source versions, S/F/T/O, actual site/channel, complete support scope, calibration and ownership corrections. |
| required_quality_disclosure | Candidate unverified row identities; missing foreground/BOM/provider/treatment evidence; partial scope, uncertainty, zero-output pools and historical replacements. |
| update_trigger | Lot/formula/wrapper, route/state, store/provider, source ownership, acceptance outcome, asset lifetime/retirement or new actual exchange changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62175 | official_guidance | UNSD CPC3.0 explanatory note62175 https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62175 | Official broad statistical boundary refers to goods3532, not a mandate for whole-leaf methodology. |
| un-goods3532 | official_guidance | UNSD CPC3.0 class3532 breakdown https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/3532 | Official soap35321, detergent35322 and perfume/toilet-preparation35323 goods list; establishes the narrower soap location, not class-wide retail methodology or actual site admission. |
| bronner-product | handbook | Dr. Bronner Unscented Pure-Castile Bar Soap manufacturer specification https://www.drbronner.com/products/baby-unscented-pure-castile-bar-soap | Evidence case of plant-oil unscented solid soap, reacted alkali and original paper packaging only. Actual formulation/lot/BOM/quantities, class-wide conformity, independent OEM status, safety or LCI are not established. |
| bronner-manufacture | handbook | Dr. Bronner official explanation How is Pure-Castile Magic Bar Soap made? https://drbronner.gorgias.help/en-US/how-is-pure-castile-magic-bar-soap-made-489861 | Actual hot/pressure saponification, drying, milling and pressing process case and distinction from cold-process curing; not a class factor, universal pass count or evidence for another factory. |
| ghg-allocation | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard2011 chapter9 printed p63 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision and underlying physical relationship hierarchy; exact drivers and ledger methods are PCR design duties, not quoted source mandates or full-standard conformity. |
