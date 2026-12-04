---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-cleaning-materials
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive online retail fulfilment of factory-closed aqueous mineral-abrasive scouring cream bottles

## 1. Scope and Applicability

Goods-inclusive Internet/mail-order retail fulfilment of new, complete, factory-closed non-aerosol bottles of aqueous mineral-abrasive scouring cream for household hard surfaces. The class admits different manufacturers, mineral grades/particle distributions, surfactant systems, fragrances, concentrations and bottle volumes only as separately identified configurations with matching original-source profiles; it never makes them equivalent cleaning doses. The bottle, actual cap/closure, seal if present, label and cream suspension are one original finished article, not bulk surfactant or personal toilet soap. Actual factory closure and leakage containment must be verified, not inferred from an illustration. The scope is an eligibility method, not proof of a qualified retailer or actual transaction. CPC35334 scouring preparations are within3533; detergents/washing preparations35322 are explicitly outside this mapping. Mineral solids must be genuinely dispersed in the aqueous cream, with actual mineralogy/particle-size, abrasive/surfactant fractions, moisture and settled-state stability separately documented; no universal abrasive ratio or viscosity is prescribed.

Exclude personal skin/hair washing products and toilet soaps, disinfectant claims, powders, tablets, all detergent/washing preparations of CPC35322, including hand/machine dishwashing detergents, aerosols, onsite mixing/dilution/refilling and used/opened resale. Routine consumer hard-surface cleaning, normal post-release opening and disposal of successful consumer packaging are downstream. Admit responsible damaged/opened returns and contained spills as failures/residual histories, never as conforming resale. Foreground spill recovery is dry, closed containment; drain discharge, uncontrolled release, wet spill washing and an unrepresented material/process require a reviewed atomic extension before a complete dataset, with known resources retained meanwhile. Store-counter-only trade, rental and wholesale are different routes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-cleaning-materials |
| classification_refs | CPC3.0:62376; narrower |
| covered_products | Goods-inclusive Internet/mail-order retail fulfilment of new, complete, factory-closed non-aerosol bottles of aqueous mineral-abrasive scouring cream for household hard surfaces. The class admits different manufacturers, mineral grades/particle distributions, surfactant systems, fragrances, concentrations and bottle volumes only as separately identified configurations with matching original-source profiles; it never makes them equivalent cleaning doses. The bottle, actual cap/closure, seal if present, label and cream suspension are one original finished article, not bulk surfactant or personal toilet soap. Actual factory closure and leakage containment must be verified, not inferred from an illustration. The scope is an eligibility method, not proof of a qualified retailer or actual transaction. CPC35334 scouring preparations are within3533; detergents/washing preparations35322 are explicitly outside this mapping. Mineral solids must be genuinely dispersed in the aqueous cream, with actual mineralogy/particle-size, abrasive/surfactant fractions, moisture and settled-state stability separately documented; no universal abrasive ratio or viscosity is prescribed. |
| excluded_products | Exclude personal skin/hair washing products and toilet soaps, disinfectant claims, powders, tablets, all detergent/washing preparations of CPC35322, including hand/machine dishwashing detergents, aerosols, onsite mixing/dilution/refilling and used/opened resale. Routine consumer hard-surface cleaning, normal post-release opening and disposal of successful consumer packaging are downstream. Admit responsible damaged/opened returns and contained spills as failures/residual histories, never as conforming resale. Foreground spill recovery is dry, closed containment; drain discharge, uncontrolled release, wet spill washing and an unrepresented material/process require a reviewed atomic extension before a complete dataset, with known resources retained meanwhile. Store-counter-only trade, rental and wholesale are different routes. |
| representative_product | Dri-Pak750ml and Ecover500ml scouring creams are independent cases; do not join formulations/packaging, brand is not eligibility. |
| production_route | Original manufacture/supplier gate -> independent inbound -> online order/payment -> warehousing/packing -> actual multimodal delivery -> final entitlement recognition and late corrections |
| market_state | New complete factory-closed aqueous mineral-suspension cream bottle; lot/formulation/concentration/container original state must be verified. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive online retail fulfilment for one finally retained conforming factory-closed bottle of aqueous mineral-abrasive scouring cream |
| How much | One final-valid entitlement; Q under c_q. |
| How well | Qualified physical handover of correct complete unopened undamaged non-leaking configuration, finally retained under actual policy; no cleaning-performance equivalence. |
| How long or cycle | Original manufacture and actual receiving/entitlement cohort through c_clock closure and linked later corrections; no assumed useful life. |
| reference_flow_link | retail_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive online retail fulfilment for one finally retained conforming factory-closed bottle of aqueous mineral-abrasive scouring cream |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | final entitlement/configuration and amendments; actual original manufacturer lot formulation UFI when supplied abrasive mineralogy particle-size concentration and suspension/settled wet state; measured fill gross tare bottle cap seal label and original packaging; actual order channel jurisdiction contract and responsibility; receiving qualified release and policy-clock closure dates timezone and version; full original-source g to entitlement h and custody/member histories; actual provider native A component X source D and all beneficiaries; transport mode legs gross payload and hazard acceptance; label liner attached-separated states and spill containment; conditional absence evidence and identity/background/quantity uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_output | Number of items | Item(s) | Count one conforming c_q entitlement, not dispatch/ml or cleaning dose. |
| m_native | all inventory rows |  |  | Every row keeps its own physical property/unit; raw totals and internal A/D/X remain independent, with c_measure and one final c_normalize. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual original manufacture and supplier finished-goods gate, retail foreground receipt; each g and inbound separate. |
| starting_condition_role | goods_inclusive_retail |
| product_classification_scope | Only declared narrower aqueous mineral-abrasive scouring-cream online route within CPC3.0:62376. |
| recursive_input_rule | No same-retail-service recursion hiding manufacture; actual complete originals g retain native profiles, stage duplicates removed only by evidence. |
| upstream_dataset_requirement | Match full native manufacture/provider/packing/freight/treatment resource profiles and stage ownership to each actual object/configuration. |
| disclosure | GOODS primary result; incremental diagnostic separately labelled. Candidate identities/unknown data/open liabilities/case claims are not completion or approval. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_class | all inventory rows | Goods-inclusive Internet/mail-order retail fulfilment of new, complete, factory-closed non-aerosol bottles of aqueous mineral-abrasive scouring cream for household hard surfaces. The class admits different manufacturers, mineral grades/particle distributions, surfactant systems, fragrances, concentrations and bottle volumes only as separately identified configurations with matching original-source profiles; it never makes them equivalent cleaning doses. The bottle, actual cap/closure, seal if present, label and cream suspension are one original finished article, not bulk surfactant or personal toilet soap. Actual factory closure and leakage containment must be verified, not inferred from an illustration. The scope is an eligibility method, not proof of a qualified retailer or actual transaction. CPC35334 scouring preparations are within3533; detergents/washing preparations35322 are explicitly outside this mapping. Mineral solids must be genuinely dispersed in the aqueous cream, with actual mineralogy/particle-size, abrasive/surfactant fractions, moisture and settled-state stability separately documented; no universal abrasive ratio or viscosity is prescribed. Exclude personal skin/hair washing products and toilet soaps, disinfectant claims, powders, tablets, all detergent/washing preparations of CPC35322, including hand/machine dishwashing detergents, aerosols, onsite mixing/dilution/refilling and used/opened resale. Routine consumer hard-surface cleaning, normal post-release opening and disposal of successful consumer packaging are downstream. Admit responsible damaged/opened returns and contained spills as failures/residual histories, never as conforming resale. Foreground spill recovery is dry, closed containment; drain discharge, uncontrolled release, wet spill washing and an unrepresented material/process require a reviewed atomic extension before a complete dataset, with known resources retained meanwhile. Store-counter-only trade, rental and wholesale are different routes. | un-cpc-62376; un-cpc-35334; un-cpc-35322; dripak-product; ecover-cream-product |
| b_gates | all inventory rows | Goods origin starts at actual manufacture of every attributable original formulation/container and all its upstream sources. Retail foreground starts at actual receipt of identified finished originals; inbound supplier-to-receipt transport is separately conserved. Include ordering, payment, reserved/idle digital and warehouse activity, inspections, packing, all dispatch attempts, refusal, loss, replacements, responsible return preparation/printing and actual residual management. Qualified doorstep or collection handover ends physical retail custody after evidence of correct unopened complete undamaged non-leaking configuration. Final recognition uses c_q; it does not extend consumer physical inventory to the claim cutoff. Consumer ordering and actual responsible collection/return travel are included, with no invented commercial contract for household work. | bgs-service; bgs-terms |
| b_closed | all inventory rows | Before packing and again at responsible return receipt inspect each lot/original ID, closure type, seal where specified, fill/leak damage, label and complete contents. At delivery use carrier/consumer evidence plus damage claims; silence or an order/payment receipt is not proof of intact physical delivery. Opened or leaking returns are segregated, assessed and contained; neither a voucher nor a refund determines physical fate. Record actual lot SDS/label edition, dangerous-goods classification and current mode/jurisdiction/carrier acceptance for original and returned/waste states before each dispatch. Obtain competent classification/acceptance evidence; no pH, SDS composition percentage, transport exemption, threshold or nonhazardous default is prescribed. Unknown classification or containment coverage blocks completeness. No discharge is inferred from a stock deficit; a leak record keeps measured contained cream suspension, its carrier and any unknown escape separately. | dripak-product; bgs-retailer-product |
| b_case | all inventory rows | Dri-Pak manufacturer750ml Bicarb Cream and Big Green Smile DPLIQUIDBICARB750ml are real class cases, not sole eligibility. The merchant lists water, sodium hydrogen carbonate, calcium magnesium carbonate, decyl glucoside and xanthan gum; no quantitative formulation or full LCI is supplied. Independently Ecover Cream Cleaner500ml lists water/calcium carbonate and other ingredients and a recycled/plant-plastic bottle. These are different original products: do not join their ingredients, packaging, masses, UFI or profiles. Big Green Smile terms and service establish online payment/dispatch/returns and packaging cases only; their depot/return-location wording differs and actual effective route/responsibility needs transaction evidence. No case clocks/materials/frequencies, safe-use assertions or carbon-neutral claims are class defaults or LCA credits. UN35322 is detergents and is excluded, while35334 scouring preparations supports only the narrower declared class. | un-cpc-62376; un-cpc-35334; un-cpc-35322; dripak-product; bgs-retailer-product; bgs-terms; bgs-service; ecover-cream-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail_scouring | Online fulfilment of bottled mineral-abrasive scouring cream | required | All actual sources; conditional absence requires full-period evidence | Goods-inclusive foreground | per reference flow |

### Process: Online fulfilment of bottled mineral-abrasive scouring cream (`retail_scouring`)

#### Inputs

##### Product flows

###### Complete factory-closed bottle of aqueous mineral-abrasive scouring cream at supplier finished-goods gate (`original_goods`)

c_source/c_rights retain each actual complete original formulation/container g; all attributable successes and failures once, no original cap/label duplicate.

- Selected flow: Complete factory-closed bottle of aqueous mineral-abrasive scouring cream at supplier finished-goods gate
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_original/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: dripak-product; bgs-retailer-product

###### Reserved online retail endpoint availability service (`online_endpoint`)

Actual endpoint/configuration service-hour with complete operating and reserved compute/storage/network profile; c_native/c_drivers includes all checkout failures and idle capacity.

- Selected flow: Reserved online retail endpoint availability service
- Flow property / unit: Time / h
- Amount rule: A_endpoint/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: bgs-service; bgs-terms

###### Retail payment-processing account availability service (`payment_account`)

Actual account-hour availability owns actual authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute operations and standing resources, not one assumed transaction per sale.

- Selected flow: Retail payment-processing account availability service
- Flow property / unit: Time / h
- Amount rule: A_payment/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: bgs-service; bgs-terms

###### Reserved warehouse fulfilment capacity-cell service (`warehouse_cell`)

Actual defined cell-hour, with stored m3/area/capacity mapping and complete utilities/heating/cooling/cleaning/handling/equipment/building profile; includes remote and idle resources. Explicit profile membership prevents duplicated human/admin scope.

- Selected flow: Reserved warehouse fulfilment capacity-cell service
- Flow property / unit: Time / h
- Amount rule: A_warehouse/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: bgs-service; bgs-terms

###### Merchant order-and-claim administration work service (`merchant_admin`)

Actual person-hours of ordering/support/claims outside warehouse-provider scope; complete workplace/device/network profile, no wage or fee proxy.

- Selected flow: Merchant order-and-claim administration work service
- Flow property / unit: Person time / person*h
- Amount rule: A_admin/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: bgs-service; bgs-terms

###### Household online ordering and responsible return-preparation work service (`customer_order`)

Actual responsible household person-hours/device sessions and home network/workspace resources, including new packing/printing once if not in cp_pack sources; ordinary consumer hard-surface cleaning excluded.

- Selected flow: Household online ordering and responsible return-preparation work service
- Flow property / unit: Person time / person*h
- Amount rule: A_customer/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: bgs-service; bgs-terms

###### Road parcel freight transport (`road_freight`)

Actual road legs only, including attributable inbound/reverse/retries and actual payload; c_freight fixes native A separately from resource X.

- Selected flow: Road parcel freight transport
- Flow property / unit: Transport work / t*km
- Amount rule: A_road/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: bgs-service; bgs-terms

###### Rail parcel freight transport (`rail_freight`)

Actual rail legs only, including attributable inbound/reverse/retries and actual payload; c_freight fixes native A separately from resource X.

- Selected flow: Rail parcel freight transport
- Flow property / unit: Transport work / t*km
- Amount rule: A_rail/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: bgs-service; bgs-terms

###### Sea parcel freight transport (`sea_freight`)

Actual sea legs only, including attributable inbound/reverse/retries and actual payload; c_freight fixes native A separately from resource X.

- Selected flow: Sea parcel freight transport
- Flow property / unit: Transport work / t*km
- Amount rule: A_sea/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: bgs-service; bgs-terms

###### Air parcel freight transport (`air_freight`)

Actual air legs only, including attributable inbound/reverse/retries and actual payload; c_freight fixes native A separately from resource X.

- Selected flow: Air parcel freight transport
- Flow property / unit: Transport work / t*km
- Amount rule: A_air/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: bgs-service; bgs-terms

###### Passenger-car collection or responsible return transport (`customer_vehicle`)

Actual responsible trip and all purposes under c_freight; household owner needs real measured evidence, not an invented courier contract.

- Selected flow: Passenger-car collection or responsible return transport
- Flow property / unit: Vehicle distance / km
- Amount rule: A_car/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: bgs-service; bgs-terms

###### Corrugated fibreboard shipping carton (`carton`)

Actual complete carton including inseparable coatings; material grade/BOM and supply-state mass required. c_pack/c_measure.

- Selected flow: Corrugated fibreboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: M_carton/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: 

###### Crumpled recycled-paper void fill (`paper_fill`)

Actual paper grade/state; kept separate from board, without assuming every retailer uses the case material. c_pack/c_measure.

- Selected flow: Crumpled recycled-paper void fill
- Flow property / unit: Mass / kg
- Amount rule: M_fill/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: 

###### Pressure-sensitive polypropylene-film carton-sealing tape (`pp_tape`)

Actual complete film/adhesive assembly; no invented separate inseparable adhesive exchange. c_pack/c_measure.

- Selected flow: Pressure-sensitive polypropylene-film carton-sealing tape
- Flow property / unit: Mass / kg
- Amount rule: M_tape/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: 

###### Finished pressure-sensitive paper shipping-label assembly with release liner (`label`)

One actual finished printing-accepted label construction including liner; c_pack owns full printing and manufacturing once. c_pack/c_measure.

- Selected flow: Finished pressure-sensitive paper shipping-label assembly with release liner
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_label/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: 

###### Heat-sealable polyethylene secondary-containment bag (`containment_bag`)

Actual dry supply bag, sealing resource inside verified same-source warehouse/return profile or separately opened exact component. c_pack/c_measure.

- Selected flow: Heat-sealable polyethylene secondary-containment bag
- Flow property / unit: Mass / kg
- Amount rule: M_bag/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: 

###### Cotton woven spill-wiping cloth (`absorbent_pad`)

Actual clean dry supplied cotton woven wiping cloth for contained incident only; retained cream suspension is waste-member mass, not second cloth manufacture. c_pack/c_measure.

- Selected flow: Cotton woven spill-wiping cloth
- Flow property / unit: Mass / kg
- Amount rule: M_pad/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pack`
- Sources: 

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Goods-inclusive online retail fulfilment for one finally retained conforming factory-closed bottle of aqueous mineral-abrasive scouring cream (`retail_output`)

Only final conforming retained entitlement under c_q/c_clock; successful replacement counts once.

- Selected flow: Goods-inclusive online retail fulfilment for one finally retained conforming factory-closed bottle of aqueous mineral-abrasive scouring cream
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_entitlement`
- Sources: bgs-service; bgs-terms

##### Waste flows

###### Bag-contained damaged scouring-cream bottle with retained cream suspension (`whole_bottle_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Bag-contained damaged scouring-cream bottle with retained cream suspension
- Flow property / unit: Mass / kg
- Amount rule: G_whole_bottle_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Separated aqueous mineral-abrasive scouring-cream waste (`liquid_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Separated aqueous mineral-abrasive scouring-cream waste
- Flow property / unit: Mass / kg
- Amount rule: G_liquid_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Emptied original scouring-cream-bottle assembly with attached cap and label (`empty_bottle_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Emptied original scouring-cream-bottle assembly with attached cap and label
- Flow property / unit: Mass / kg
- Amount rule: G_empty_bottle_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Scouring-cream-contaminated cotton woven wiping cloth (`pad_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Scouring-cream-contaminated cotton woven wiping cloth
- Flow property / unit: Mass / kg
- Amount rule: G_pad_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Discarded corrugated shipping carton with actually attached label and tape (`board_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Discarded corrugated shipping carton with actually attached label and tape
- Flow property / unit: Mass / kg
- Amount rule: G_board_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Discarded recycled-paper void fill (`paper_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Discarded recycled-paper void fill
- Flow property / unit: Mass / kg
- Amount rule: G_paper_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Peeled silicone-coated paper label release liner (`liner_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Peeled silicone-coated paper label release liner
- Flow property / unit: Mass / kg
- Amount rule: G_liner_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

###### Separated scouring-cream-contaminated polyethylene containment bag (`bag_waste`)

Actual specific same-state carrier/member at one-time new discard only, under c_waste/c_treatment; instantiate actual formulation/material/receiver separately. Attached/contained members cannot also appear in a child row.

- Selected flow: Separated scouring-cream-contaminated polyethylene containment bag
- Flow property / unit: Mass / kg
- Amount rule: G_bag_waste/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: 

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_source | all inventory rows | Apply c_source/c_rights for all co-products and g-to-h ownership; source vectors are independent of physical/entitlement counts. |  |
| a_pools | all inventory rows | At every layer c_pools subtracts all beneficiaries direct parts then allocates residual only; c_native/c_drivers/c_freight/c_pack fix physical drivers, with only one final Q under c_normalize. |  |
| a_fate | all inventory rows | Zero-output strata retain numerators; physical sources/waste origins do not restart at return/re-entry/reshipment and treatment includes only actual stages. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_entitlement | retail_scouring | retail_output | event ledger | h; original_g; final_configuration; amendment; order; claim; actual physical handover; effective policies and clocks; I_h; cutoff; version; all linked failures | Per event reconcile seller/carrier/consumer evidence with actual inspection, signed handover, policy clocks and claim closure under c_q/c_clock; immutable event IDs and late corrections. Aggregation method: Count distinct final-valid h once, retain I_h=0, match physical release separately under c_stock. | Item(s); timestamps | Each order/attempt/claim/amendment and closure | Full chosen receiving/obligation cohort plus all linked later events | All actual retail/household/provider custody gates | per reference flow | Original order/policy versions, gate inspection, signed delivery, failure and claim evidence, reconciliation and late-event audit |
| cp_goods | retail_scouring | original_goods | original source and custody ledger | g; manufacturer; lot; UFI when supplied; mineral identity and particle-size distribution; abrasive and surfactant mass fractions; formula concentration and moisture with water/dry/active basis; suspension sampling location/depth and settled or redistributed state; actual homogenization method; sample count/lot coverage/uncertainty; complete original BOM; wet gross/tare; rho/V/temp if used; W_g; D_g; inbound I_g; beta_gh; all co-products yields; source stage hash; signed stock states | At receiving and each changed state independently inspect label/closure, calibrate scales and sample defined lot coverage; obtain exact full manufacturer native profile and co-product records; c_source/c_rights/c_measure/c_stock fix methods. Aggregation method: Keep raw D and vectors independent of Q; exclusive source ownership beta and signed stock, no list-derived composition. | Item(s); kg; kg/m3; m3; degrees C; original native resource units | Each received lot/original and every source/state/rights change | Original manufacture/source lifetime plus complete cohort and corrections | Actual supplier, retailer, original and every upstream stage | per reference flow | Actual source model+hash, full BOM/formula confidentiality-controlled evidence if needed, calibration, uncertainty, custody and all-beneficiary yields |
| cp_services | retail_scouring | online_endpoint; payment_account; warehouse_cell; merchant_admin; customer_order | native activity and resource-component ledger | owner; actual contract if contracted; site/configuration/period; endpoint/account/cell/person/asset IDs; half-open reservation/task/session intervals; events by type; native A; gross/residual/direct classification; G/R/d; all beneficiaries; core*h; byte*h; bytes; Mbit/s*h; m3*h; m2*h; machine*h; lifetimes and capacity mapping; component X; original D; profile/stage hashes | Continuously log unique availability/task/capacity intervals, meter real component resources at source, retain every operating/standing/maintenance/capital/emissions/waste stage and complete remote sources; independently reconcile provider statements and device meters. c_pools/c_native/c_drivers fix all attribution. Aggregation method: Separate native A from X and D; union reservations; exact disjoint component/member scopes; one final Q under c_normalize. | h; person*h; kg; kWh; MJ; native component units | Continuous logs, meter interval and per-event/state change; reconcile each source billing/measurement period without using fees | Full active/idle/closed/failure interval and all assets available lifetimes | Every actual own/provider/landlord/household site and remote component, full beneficiaries | per reference flow | Signed complete source-scope/native meter evidence, actual contract/configuration or household responsibility, calibration/time synchronization, all-beneficiary allocation and stage duplication map |
| cp_pack | retail_scouring | carton; paper_fill; pp_tape; label; containment_bag; absorbent_pad | packing and printing acceptance ledger | material/BOM; supply state; new/reused original source; member ID; actual supply mass/count; accepted printed output; printer/ink/energy/capital/maintenance profiles; pre/post-acceptance rejects; B_b; common packaging; full label/liner/transported masses; return packing owner | At every packing/return preparation/printing acceptance weigh and count exact materials; observe actual construction/liner separation and trace pre/post rejects; Record opening/closing unused stocks, first use, causal unused discard and paired transfers by original member/source/owner; reconcile their native same-state balances and all-source printing meters under c_pack/c_measure. Aggregation method: Apply c_pack noncircular shares, source manufacture once and exact full printing profile; preserve positive-resource zero-accepted-output liability. | kg; Item(s); native printing component units | Each lot/pack/print/return/reuse and periodic source reconciliation | All cohort packing/failed/return preparations including zero-output printing periods | Actual warehouse, outsourced and customer packing/printing gates | per reference flow | BOM supplier/source hash, accepted-print gate records, calibrated tare scales, printer all-beneficiary resources, exclusive member and reuse history |
| cp_freight | retail_scouring | road_freight; rail_freight; sea_freight; air_freight; customer_vehicle | mode leg and trip-resource ledger | movement/paired gate/original/member IDs; carrier/owner; mode; route km; actual payload kg; all cargo/passengers/purposes; reserved capacity; loaded/empty segments; native A; source D; actual fuel/electricity/emissions/terminal/capital/maintenance components; hazard acceptance and return state | Per leg pair carrier/warehouse/customer events, weigh state-correct payload and check route/GPS/transport statements, actual SDS/classification and carrier acceptance; collect complete mode/trip profiles including empty stages. Apply c_freight not monetary carriage bills. Aggregation method: A=kg*km/1000 for freight, native car-km independent of capital; allocate each component under fixed c_freight/c_pools drivers, exclude already-included inbound stage only with proof. | kg; km; t*km; vehicle*km; capacity*time; native component units | Every actual leg/retry/return/empty repositioning and periodic component source | Entire linked receiving/dispatch/reverse chain plus vehicle/terminal source lifetimes | Actual all-mode providers, household trips and all stage beneficiaries | per reference flow | Paired timestamps, real mode/cargo/route/receipts, actual trip purposes, calibration, provider profile hash/capacity mapping and hazard acceptance |
| cp_residual | retail_scouring | all waste outputs | origin-member waste and actual treatment-stage ledger | original origin/member; original entitlement; decision; contained material/formula; gross/tare moisture; G; O/closing; external reentry/transfers; parent/child; actual stage receiver/acceptance/state; stage A; resource X; source D/hash; rejected/partial fate; unknown escape | At first actual discard weigh same-state individual carrier with containment and link exclusive members; at every movement/treatment acceptance reconcile signed state/mass and receiver proof; retain all actual executed source components/receipts under c_waste/c_treatment. Incident records and full-period process/custody audit establish occurrence/absence, never absence of invoices alone. Aggregation method: New G once; stocks/re-entry not generation; actual partial/repeated stage resource X once independently of G; final normalize once under c_normalize. | kg; actual stage native activity and resource units | Every discard/separation/incident/movement/receiver stage; full-period absence reconciliation | Original generation cohort through each actual accepted/final or open stage, including later corrections | All responsible retailer/carrier/customer/receiver gates and original waste origins | per reference flow | Calibrated same-state weights, photographs/state evidence, original/member/source ledger, actual receiver permits/acceptance evidence as applicable, full profile hashes and signed fate reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_q | retail_output | Q=sum_h I_h. h is one actual order entitlement to one final admitted bottle configuration; keep amendments and all predecessor originals g distinct. I_h=1 only for one finally retained conforming delivered bottle after c_clock, including a conforming retained replacement; otherwise0. Dispatches, retries and replacement dispatches are not outputs. Financial refund alone neither invalidates physical fulfilment nor proves recovery. A cancelled/failed entitlement remains in the pool with I_h=0 and its attributable numerator. Never equate unlike bottle capacities/formulations or GOODS with incremental service. | cp_entitlement | Q; I_h |  |
| c_clock | retail_output | For every h retain effective contract/policy versions and applicable jurisdiction evidence, each actual trigger timestamp, duration value/unit, calendar/business-day definition and timezone. Compute each applicable cutoff with that clock, choose the latest, then close only after all known linked delivery/damage/return/dispute claims are resolved and stock/source recognition reconciled. Unknown applicable cutoff/claim stays open. No universal duration applies. After physical release normal use/opening is downstream; only actual responsible returned members re-enter at the recorded outer gate. Later facts reopen and version-correct original Q/numerators, never create a new original. | cp_entitlement | closure/version |  |
| c_source | original_goods | Track original g by manufacturer/formula/UFI/lot, complete original BOM and fixed supplier gate. One actual complete bottle source W_g includes all ingredients/water, actual mineral extraction/grinding, surfactant synthesis and formulation/dispersing/mixing, filling, original cap/seal/label and conversion rejects, yields, utilities, emissions, wastewater, solid waste treatment, maintenance and capital from all upstream stages. Source quantities D_g and full native-unit resource vectors are independent of Q. Actual co-product outputs need complete yield/mass balance; direct subdivision first, residual shared manufacturing resources by measured wet accepted product mass across ALL co-products, preserving rejected/lost resources. Do not infer ingredient fractions or emissions from a public list or SDS bands. A quantitative composition, source match and complete stage coverage are completion requirements, not a future method choice. | cp_goods | W_g; D_g |  |
| c_rights | original_goods | Keep one source recognition ledger g separate from entitlement h, current custody and current waste mass. beta_gh assigns each indivisible original manufacture/inbound vector to its actual responsible final entitlement once, never a fraction inferred from remaining liquid. A sealed return resold to another entitlement transfers its still-unconsumed complete source once; the earlier failed handling remains with its earlier entitlement. Lost/damaged predecessors remain with their responsible entitlement. Opening/closing held stock and external onward transfers retain their unresolved/recipient source liabilities rather than vanish or being divided by current successes. For a multi-member original pack use evidenced additive member profiles; without them retain the full joint vector as an open allocation, not an arbitrary split. Sum_h beta_gh plus recorded held/transfer shares equals1 at each recognized source component. GOODS includes sum_g beta_gh W_g and independently matched inbound I_g. I_g is the exact inbound component ledger of cp_freight, or a provably detached inbound component from an original supplied profile, not an additional copy. Partition cp_freight inbound versus post-receipt legs: inbound enters I_g once, only post-receipt legs enter retail X. Incremental-service diagnostic subtracts only the separately proved successful retained original manufacture/inbound components, preserves all failure resources and uses a distinctly labelled output; it cannot be added again to a GOODS background. | cp_goods; cp_entitlement | source-to-entitlement ledger |  |
| c_measure | all inventory rows | Weigh actual lot samples/each damaged object using calibrated scale: wet fill=closed gross minus same-configuration empty complete original tare; retain sample coverage and uncertainty. Nominal ml is not measured kg. Use m=rho*V only with same-formulation concentration/temperature density and actual volume; document water/active/dry basis and real drying method when needed, never assume water density or remove moisture twice. Source quantity is at original supply state; transport/waste mass is at actual later state with exclusive attached/removed members and actual containment. Convert g to kg/1000 and kg to t/1000 once; no default bottle/equipment mass. Record actual suspension sampling location/depth, settled/redistributed state and manufacturer-qualified homogenization procedure; use matched lot density/composition samples without selectively sampling supernatant or assigning water-density defaults. Any sacrificial original/qualification work and its actual residuals/resources remain attributed once and cannot be a conforming retail output. | cp_goods; cp_pack; cp_residual | native physical quantities |  |
| c_pools | all inventory rows | At EVERY provider/component layer classify source as gross_total G_c, evidenced residual R_c or already-target d_hc. For gross: R_c=G_c-sum_b d_bc across ALL disjoint beneficiaries; X_hc=d_hc+R_c*w_hc/sum_b w_bc using c_drivers. For evidenced residual do not subtract direct parts again. Already-target components are neither reallocated nor deducted from unrelated pools. Require nonnegative reconciled residual, same native units, full beneficiaries including other products/sites/idle reservations, independent meters, stage ownership and source hashes. Fees/revenue are not drivers. Unknown/zero denominator with positive resources retains open liability and blocks a complete coefficient, never zero. | cp_services; cp_freight; cp_goods; cp_pack; cp_residual | X_hc |  |
| c_activity | all service inputs | For each native activity layer, preserve raw complete source F_a and ALL beneficiaries b, separately from resource X. Native A_b=direct_b+(F_a-sum_all direct_b)*v_b/sum_all v_b for gross pools; evidenced residuals are not deducted again and already-target A is not allocated again. Endpoint/payment availability hours use actual service-equivalent reserved capacity*time shares over each half-open interval, including idle; add only unreserved actual operating demand with measured task core*time shares. Warehouse cell-hours use actual mapped reserved storage capacity*time, including idle, and measured unreserved occupied m3*time. Merchant/customer person-hours use mutually exclusive measured task intervals; inseparable joint-task time uses separately measured stand-alone task-duration weights for all purposes. Native all-beneficiary and component resource layers have independently collected totals and driver maps, so no capital/resource share modifies A. Product-configuration reservation strata r with no order/output retain their positive A/X as zero-Q strata, not invented orders. Unknown/zero driver sum with positive activity remains open. | cp_services; cp_freight | independent native A allocation |  |
| c_native | all service inputs | For each actual owner/provider contract if contracted, configuration and period independently derive native service activity A_h from unique raw events/reservation intervals; never apply an asset lifetime fraction to A_h. Independently derive component resources X_hc under c_pools/c_drivers. Preserve original source D_c and matched native coefficient f_hc=X_hc/A_h and n_h=A_h/Q only when A_h>0; f_hc*n_h=X_hc/Q. No coefficient transfers between unlike original configurations. Positive-resource zero-A strata remain explicit retained liabilities until a directly inventoried complete component vector can be represented; no zero-flow service hides them. Positive-resource zero-Q strata stay in the aggregate numerator, not a positive-Q-only mean. A conditional complete service is usable only with verifiable exact same scope/native meter, all operating/standing/maintenance/capital/emissions/waste resources and all beneficiaries; otherwise open the source to individually identified physical component exchanges before claiming completeness. | cp_services; cp_freight | A_h; X_hc; f_hc; n_h |  |
| c_drivers | all service inputs | Use half-open timestamp intervals, unique person/event/asset/spatial-capacity-cell IDs and union overlapping reservations; a reservation already contains occupied and idle subsets. Digital A is actual identified endpoint/account availability hours, keeping checkout/authorisation/capture/settlement/cancellation/reversal/refund/failure/dispute logs. Allocate operating compute by measured core*h, storage by byte*h, network by bytes; standing compute by reserved core*h, standing storage by reserved byte*h, standing network by reserved Mbit/s*h, adding only genuinely unreserved occupancy. Warehouse A is actual defined capacity-cell reservation hours, not person-hours; operations use measured task machine*h, storage resources use m3*h, building use measured served m2*h and measured heat/cooling loads. Person-time services use actual staff/customer timelines and workstation resource measurements; shared equipment uses mapped asset-time, not summed person-time. Building operating and capital components are separate. Each capital component uses (actual mapped capacity*time)/(capacity*available measured lifetime), with all owners/lifetime use, actual service-equivalent mapping and spare capacity; no warranty-as-life, invented equipment mass, automatic vCPU/physical-core equivalence or duplicate complete asset/part. Maintenance/replacement resources retain actual dated scope without repeating included original components. Resources benefiting every failed and idle activity stay in pools. | cp_services | fixed component drivers |  |
| c_freight | freight inputs | For each actual mode/leg record unique paired movement/original/member IDs, distance km and actual carried gross mass kg: A_leg=kg*km/1000 t*km. Retain warehouse/carrier/customer custody as exclusive states; returns/retries are new work, not new goods. Allocate mixed-parcel shared packaging by c_pack before payload; remove peeled liner, retain absorbed cream suspension/added containment mass and actual moisture. Independently allocate mode resource components: loaded propulsion by measured gross t*km across all cargo; empty/repositioning propulsion by measured reserved payload-capacity t*km across all beneficiaries; standing vehicle/terminal by actual reserved capacity*time; infrastructure/vehicle capital by measured lifetime capacity*time or actual lifetime vehicle*km for vehicle-distance components. Preserve all cargo/passengers as applicable, trip/route resources and actual non-transport terminal stages with no duplicate contracted scope. Road/rail/sea/air each need their own source; a courier logo does not prove mode. Customer vehicle-km A uses actual trip distance; mixed purposes allocate by independently evidenced stand-alone required journey distances for ALL purposes, then goods shares by actual carried mass. Positive empty trips/resources stay assigned; no default full-treatment/return rate or emissions-per-fee. | cp_freight | mode-native A and independent X |  |
| c_pack | packing inputs | Measure each new/reused carton, paper filler, tape, full finished label/liner, bag and cloth by actual material/construction and supply state. First acceptance fixes the complete matched source coefficient and native denominator, not consumption by the target service. Charge that inherited manufacture once at actual first use or irreversible discard attributable to the target, including previously unused opening stock. Carry unused closing stock and outward transfers with their unspent source vectors to the actual next owner. Reconcile opening_unused+new_receipts+transfers_in=first_use+causal_unused_discard+transfers_out+closing_unused in each material native unit and matched supply state, separately retaining measured state changes. Actual reuse has no second manufacture but retains collection/reconditioning/transport and previous source ownership. Finished-label source includes substrate/coating/adhesive/liner and actual printing electricity/ink/equipment/capital/maintenance plus pre-acceptance rejects/treatment. Onsite/outsourced/customer printing has one dated owner and acceptance gate; post-acceptance rejects belong to retail residuals. For any shared printing source export ALL beneficiaries direct printing components before allocating only the verified remainder. No second loose ink or liner manufacture if in finished label. For mixed parcel b measure contents plus directly assigned packaging B_b; allocate common packaging m_common*B_b/sum_all B_b, never include allocated common mass in B_b. Unknown B or zero sum with positive packaging is open. Keep full supplied label manufacture mass distinct from transported attached label mass; liner removal transfers actual mass to liner waste. Wet-activated material outside listed tape scope requires activation-water owner and actual wet/dry-state exchange extension, never zero water. | cp_pack | native packing quantities |  |
| c_stock | all physical objects | For each original/member and each same-state scalar unit reconcile opening+new_receipts+external_reentry+internal_in=qualified_physical_release+first_discard+external_intact_transfer+internal_out+closing. Internal paired transfers cancel only when aggregating the same declared system; warehouse, carrier and provisional customer custody cannot overlap. Release is an event count independent of final I_h and may repeat after actual re-entry. Keep new waste generation separately from held stocks and transport. When liquid/label/closure is removed, decrease parent actual mass and create exactly that real child with unique parent/member link; do not keep both full parent mass and removed child. Independently reconcile each original resource-vector component in its own native unit among retained/failed/held/transferred source recognitions; a vector sum is not Item(s). Unknown fate, negative residual or unmatched movement remains open. | cp_goods; cp_residual; cp_entitlement | signed stock and component balances |  |
| c_waste | waste outputs | Waste cards are one-time NEW generated carrier exchanges at retail-operation-to-residual-management gate, not repeated outer shipments. G_r is original new generation per real carrier/member. Separately retain O_r+G_r+external_reentry+transfer_in=accepted_treatment_consumed+external_unprocessed_transfer+transfer_out+closing, with actual stage/state changes and same-basis mass measurements. A bagged damaged bottle includes actual retained cream suspension/label/cap and added containment; a separated cream suspension and emptied bottle become children only after real separation. Contaminated cloth includes absorbed cream suspension; attached label/tape stays on board; peeled liner and actually removed label follow their own actual carrier. A child separated from an already-waste parent is transfer_in with inherited original generation ID, not new G; reduce parent by paired transfer_out. Its actual stage resources stay attached to that original generation profile even when child G=0. No duplicate contained-liquid, adhesive, cloth or parent mass. Refusal/opening does not itself imply discard; record actual decision/receiver. | cp_residual | G_r; waste-state ledger |  |
| c_treatment | waste outputs | Each G_r waste output is a physical carrier locator; do not apply a generic complete-treatment factor to every G, outbound shipment or return. Assign complete actual downstream stage resource vectors T_rc from measured accepted-stage activity A_rc and independent X_rc under c_native/c_pools, including collection/transport, storage/partial treatment/rejected loads/re-entry and final receiving fate. Attach one actual per-original-origin profile T_r/G_r only for G_r>0, matched to that exact generation cohort and stage extents; use sum_c X_rc/Q once in the result. Previously generated waste retains its original origin and responsibilities across periods; treatment does not regenerate G. Rejected/re-entered shipments add only actually repeated stage resources. Open partial/unknown final fate is retained and makes a complete result inconclusive, never replaced by a default incineration/recycling rate. No avoided-burden credit for resale, recycling, voucher or nominal recyclability; actual recovered coproduct and substitution need a separately reviewed boundary. Unknown release substance/medium prevents a complete closed-containment claim. | cp_residual | actual once-only stage vectors |  |
| c_normalize | all inventory rows | For each actual flow instance k preserve native attributed total T_k by exact original object/state/process/property/unit and source stage. Card amount=T_k/Q, with Q>0; internal A/D/X and collected totals are never fixed to1 or pre-normalized to Q. Total resource component per reference=sum(all attributable original-g manufacture/inbound components plus all retail/failed/residual X_hc)/sum_h I_h, carrying zero-output strata. Do not add kg/kWh/h as a scalar or weight only positive-Q averages. Q=0 or unknown leaves explicit raw totals and no per-reference result. Upstream-included transport/utilities/treatment/capital are removed locally only by exact stage/member/component duplicate proof, never by guessing omissions. | cp_goods; cp_entitlement; cp_services; cp_pack; cp_freight; cp_residual | T_k/Q; complete native vectors |  |
| c_variables | all inventory rows | For every actual row instance T_k is the attributed native quantity before Q: N_original=sum_h sum_g beta_gh, where each original g is one bottle and all responsible h, including I_h=0, are retained; each actual original/configuration instance keeps its own matched source profile; each A_endpoint/A_payment/A_warehouse/A_admin/A_customer is its separately derived native activity under c_activity, including matched zero-output reservation strata r; A_road/A_rail/A_sea/A_air/A_car follow c_freight; M_carton/M_fill/M_tape/M_bag/M_pad and N_label follow c_pack actual net source consumption, keeping newly accepted rejected supplies and opening/closing balances; each G_row is actual original new waste generation under c_waste; Q follows c_q. Each source coefficient matches actual supplied state/unit and includes its own complete resource vector. Report numerical native quantities and profiles separately; no A or physical count is inferred from resource X. Include sum_r X_rc in c_normalize even when no h exists for that reserved stratum. | cp_goods; cp_entitlement; cp_services; cp_pack; cp_freight; cp_residual | native variable-to-row register |  |
| identity_completion | all inventory rows | Every unbound row is a template for one specific exchange. Before concrete dataset completion instantiate separately for each differing original formula/BOM/state/receiver/process/direction/property/unit, obtain official direct-response plus receipt/hash, confirm status/type and EN/ZH names, property-unit link and elementary compartment where applicable; bind only the exact matching object. Independently verify full native background profile scope/state/stages and actual quantities/protocols. Historical Count support establishes countability only, not any product/service identity. Unknown UUID is allowed in this candidate, never verified or a licence to substitute a generic flow. Unrepresented real material, service or emission requires an atomic extension with the same completion duties. | cp_goods; cp_entitlement; cp_services; cp_pack; cp_freight; cp_residual | per-instance completion |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | Meet identity_completion per actual instance; no candidate UUID or exact source identity claimed verified without original evidence. | Official direct-response+receipt+hash; matched full native profile and per-row completion ledger. |
| q_coverage | all inventory rows | Inventory every actual serving own/provider/household source, including operating/idle/closed/failure/remote/maintenance/capital resources. Establish conditional absence from full-period operations, procurement and custody/incident/source reconciliation; unknown is not zero. Missing actual material/chemical medium or excluded route prevents complete use. | Full-period source/component/meter map, absence audit, open-gap uncertainty and versioned correction. |
| q_measure | all inventory rows | Preserve original raw totals, native units/time/state and all-beneficiary scope; trace sample coverage, calibration, detection limits, signed balances and measured conversions. Unknown closure/composition/density/lifetime/mass is not a numeric estimate. | Calibration/custody originals, complete source scope, non-overlap and uncertainty/sensitivity records. |
| q_output | retail_output | Disclose homogeneous final configuration and all original predecessors, goods-inclusive boundary, actual policy-clock method and zero-output burdens; portfolio sums cannot claim cleaning equivalence across concentrations/sizes. No full result while native source, containment, fate or allocation remains unresolved. | Actual entitlement/source ledger, Q checks, per-instance completion conditions and separate incremental diagnostic label. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualifiers | retail_output | Record EVERY required qualifier in actual dataset metadata, process notes or equivalent fields and check c_q/c_clock; any missing item makes reference definition incomplete. |  |
| v_complete | all inventory rows | Complete only after all supported rules/protocols and identity_completion are actually met with finite closed native relationships; candidate unbound flows, open sources, zero/unknown denominators or fate cannot be labelled passing or scientific/legal/safety/transport approval. |  |
| v_once | all inventory rows | Reconcile each g/h/carrier member and stage ledger: original burden, entitlement, stock, native A, resource X, actual treatment and Q retain separate balances; prohibit omitted failures/zero-output burdens, double normalization and duplicate attached/upstream resources. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground methodology dataset for goods-inclusive online retail fulfilment |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Explicit homogeneous results actually meeting class boundary/configuration/source/completion duties; cross-configuration portfolio retains all strata/burdens. |
| excluded_use | Cleaning-functional equivalence, whole-CPC-leaf coverage, toilet soap, disinfection claims, incomplete native profiles or unverified compliance/approval. |
| required_metadata | final entitlement/configuration and amendments; actual original manufacturer lot formulation UFI when supplied abrasive mineralogy particle-size concentration and suspension/settled wet state; measured fill gross tare bottle cap seal label and original packaging; actual order channel jurisdiction contract and responsibility; receiving qualified release and policy-clock closure dates timezone and version; full original-source g to entitlement h and custody/member histories; actual provider native A component X source D and all beneficiaries; transport mode legs gross payload and hazard acceptance; label liner attached-separated states and spill containment; conditional absence evidence and identity/background/quantity uncertainty |
| required_quality_disclosure | All source versions/scopes, zero-output strata, actual measurement uncertainty, missing identities/background/fate, policy clocks and late corrections. |
| update_trigger | Recheck affected actual instances/original ledgers and version on formula/UFI/container/configuration/contract/channel/mode/responsibility/process/source or late-fact changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62376 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62376 | Official hierarchy/explanatory goods3531/3533; narrower online cleaning-preparation class only. |
| dripak-product | standard | https://onlabel.dri-pak.co.uk/index.php/product/bicarb-cream-cleaner-750ml | Manufacturer750ml abrasive cream-cleaner case; not complete quantitative formulation, measured lot mass or full LCI. |
| bgs-retailer-product | standard | https://www.biggreensmile.com/products/dri-pak-bicarb-cream-cleaner/dpliquidbicarb.aspx?productid=dpliquidbicarb | Retail offer DPLIQUIDBICARB750ml with ingredient list; not proof of exact manufacturer-lot identity or completed transaction. |
| bgs-terms | standard | https://www.biggreensmile.com/terms_and_conditions.aspx | Merchant contract case for payment/order acceptance/returns; dated wording is not universal or current-law advice. |
| bgs-service | handbook | https://www.biggreensmile.com/our-service.aspx | Merchant operational case: warehouse/carrier, delivery attempts, returns and packaging; no default frequency, carbon credit or all-class material. |
| un-cpc-35334 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/35334 | Official35334 scouring-preparation subclass inside3533; positive goods-boundary support, not an accepted retail mapping. |
| un-cpc-35322 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/35322 | Official detergents/washing preparations35322 inside3532; counterevidence excluding dishwashing detergents from62376 scope. |
| ecover-cream-product | standard | https://global.ecover.com/global/products/ecover/cream-cleaner/ | Independent500ml cream-cleaner manufacturer specification and bottle case; not the Dri-Pak formula or actual mass/concentration. |

