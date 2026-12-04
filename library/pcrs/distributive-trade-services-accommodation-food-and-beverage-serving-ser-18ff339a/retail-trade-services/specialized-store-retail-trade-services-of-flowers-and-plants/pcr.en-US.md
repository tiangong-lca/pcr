---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-flowers-and-plants
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Assisted specialist-store retail of live Spathiphyllum in its original nursery pot

## 1. Scope and Applicability

This methodology is for a homogeneous original-potted living cultivar sold through an evidenced assisted specialist-store counter route. It treats the incremental RETAIL service, failed original responsibility, real care and measured external species fate. It is narrower than CPC62212; it does not describe all flower/plant retail or manufacture plants. All site quantities, primary supplier inventories and scientific method qualification remain production requirements, never invented defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-flowers-and-plants |
| classification_refs | CPC 3.0 62212; narrower |
| covered_products | One live Spathiphyllum in original nursery pot with actual original substrate/root ball and label |
| excluded_products | Other plant genera; cut flowers; seeds; added decorative pots; propagation and treatment routes; remote/delivered/wholesale sales |
| representative_product | SPW-1 retailer example; supplier lot botanical identity and full actual BOM mandatory |
| production_route | Receive original pot; inspect; actual watered indirect-light holding; staff-assisted counter sale; bare original-pot handover with digital receipt |
| market_state | Living rooted plant; wet substrate; original pot/label; no assumed constant mass or zero respiration |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assisted specialist-store retail service for one live Spathiphyllum in its original nursery pot |
| How much | One finally valid accepted original-pot retail service |
| How well | Verified cultivar/configuration; viable foliage and intact original pot/root ball; actual accepted physical handover under b_gates |
| How long or cycle | Actual receipt through final accepted handover, with original-cohort late-return correction; no fixed holding-time default |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Assisted specialist-store retail service for one live Spathiphyllum in its original nursery pot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual supplier cultivar/species label and SKU; original pot of the declared size complete model/polymer/BOM; actual original substrate/root ball and label; supplier dispatch W and independent inbound I; actual branch specialist assortment and assistance route; start/end acceptance and custody gates; pool period original IDs and final Q; one-hot S/F/T/O and late-return versions; temperature RH PAR and actual watering history; verified no-feed/repot/plant-equipment applicability gates; whole-pot scientific and exterior species qualification; provider stage scopes asset histories and uncertainty; configuration_ID; botanical species/cultivar within Spathiphyllum, nursery-pot dimensions/material, substrate/root ball, care regime and label; configuration_source_ID; configuration_BOM_revision |

Every required qualifier must be recorded in dataset metadata or equivalent fields; an unresolved qualifier prevents a complete data package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | retail_service; failed_original; accepted_handover; unaccepted_external; supplier_return; internal_transfer | Number of items | Item(s) | Service count, original-gate source count and gross physical movement count are separate typed ledgers; c_events/c_original. |
| m_energy | electricity | Net calorific value | MJ | Meter kWh remains raw; multiply by 3.6 MJ/kWh once after attribution under c_energy. |
| m_water | irrigation_water; cleaning_water; pot_drainage; cleaning_effluent | Mass | kg | Use mutually exclusive direct net mass or actual same-carrier volume-density mode; do not infer outside flux from wet-mass loss. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatched whole original pot at physical retail receiving gate |
| starting_condition_role | Incremental service starting condition; failed original W and separate I remain explicit |
| product_classification_scope | CPC3.0 62212 narrower; subset of goods class0196 |
| recursive_input_rule | Never recursively manufacture the same retail service; only named physical custody satellites are non-characterized. failed_original is a real characterized Product input linked to supplier W. |
| upstream_dataset_requirement | c_modules restores actual raw supplier/provider vectors with original denominators and fixed ownership; missing source is incomplete |
| disclosure | Report RETAIL scope separately from optional SUCCESS_GOODS_ONLY; disclose every unverified identity/source/science/field gap |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | The category admits separately evidenced configurations of botanical species/cultivar within Spathiphyllum, nursery-pot dimensions/material, substrate/root ball, care regime and label. Brand, catalogue model, cultivar name, numerical size and pack count are traceability parameters, not exclusive eligibility gates. Keep the stated product class, retail channel, care/handling, facility and containment route constraints. Freeze configuration_ID=g and its actual complete BOM, original source/denominator and acceptance specification before collection; a changed configuration requires its own identity, source and quantity records. One reference service remains one final-valid complete original handover; internal parts, pills, sheets or pillowcases do not multiply service Q. Bind every concrete product/waste row to one actual g, physical state, flow identity and property/unit; do not bind a multi-configuration mixture to one exemplar UUID or reuse exemplar mass, composition, source vector, performance or emission factor. Additional real materials, carriers or resource routes require their own atomic cards and fixed methods before completeness; unknown is not zero. Reconcile stock, failures, returns and S/F/T/O separately per original and g. Within each homogeneous g use its attributed raw numerator and its own reconciled Q_g; any disclosed mixed-class summary combines only compatible raw exchange identities/properties/units after source ownership, then divides once by the total final-valid services, preserving each g and the mix. It does not establish equal product performance. Q_g=0 has no unit result; its actual attributable failed/idle burden must remain in the original responsibility pool and any applicable mixed total, not be dropped. The classification relation remains narrower; this candidate scope change does not establish accepted mapping, independent scientific approval or resolved flow identity. | rhs-peace-lily-class |
| b_scope | all inventory rows | Admit only one supplier-identified cultivar/SKU/configuration per pool: live Spathiphyllum, original nursery pot of the declared size, original actual substrate/root ball, attached original label. The Palm Centre SPW-1 listing is an existence/specification example, not evidence of local stock, final taxonomy, BOM, quantities or LCI. A cultivar comparison on that page cannot identify another actual lot. Verify lot label, actual cultivar/species evidence, pot polymer/complete BOM and substrate constituents at receipt; unknown prevents applicability. No decorative cover pot, cut flower, seed, repotting, propagation, pruning, sale as medicine/perfume, online order, delivery-sale or wholesale. | un-62212; un-622; palm-product; rhs-chico |
| b_gates | all inventory rows | Start at physical retail receipt after supplier dispatch; include unloading, inspection, light/dark holding, watering, assistance, checkout, returns, failure and waste final treatment. End at original-pot physical customer handover with valid identity, intact pot/root ball, viable foliage, recorded acceptance and no unresolved wrong-SKU/damage rejection. Use c_events for final-valid Q. Staff assistance and a narrow related horticultural assortment are route facts to verify from branch records; UN says assistance is often provided, not universally required. Nursery contact and in-store specimen descriptions do not prove this exact SKU was sold through that route. | un-622; palm-contact; palm-instore |
| b_care | holding; biology | Maintain actual bright indirect light and daily substrate/foliage observations with timestamped temperature, RH and PAR histories; use actual measured watering, free drainage and collected guttation. Retail holding is admitted only with caretaker evidence that no onsite fertiliser, pesticide, growth regulator, substrate addition, repotting, trimming, humidifier or grow lamp occurred or became necessary. Do not withhold needed care to fit the scope: transfer to a separately modelled cared-for route or add concrete atomic exchanges/protocols in both languages before completeness. Record prior nursery feeding and holding age; unknown care history is incomplete. RHS feeding/care advice is qualitative evidence, not a zero-use rule or an invented time limit. | rhs-chico; rhs-care |
| b_plant | support | Admit direct/landlord/shared/leased/temporary/standby served areas only when a full-period equipment and service survey proves absence of combustion, purchased/hydronic heat, refrigeration and refrigerants, including closed/idle/maintenance intervals. Actual electrical resistance heating remains in electricity and resistance_heater. Lighting, checkout, security and network support remain included. Verify paperless receipt and water-only cleaning across the full pool; actual paper, print, chemical, added packaging or other plant/device is a named atomic extension before completeness, not an absent default. Unknown plant coverage prevents completeness; occurrence requires fixed actual fuel/refrigerant/heat identities, measurements and final media methods before extension, not an electricity-only HVAC claim. | jrc-retail |
| b_original | failed_original; accepted_handover; unaccepted_external; supplier_return; internal_transfer | Original W is the whole same supplier dispatch plant/pot/substrate/label manufacturing vector, excluding retail, all inbound I and separately recorded transport sleeves/cartons. Current original ownership is one-hot S/F/T/O under c_original. Success S is included only in a separately named SUCCESS_GOODS_ONLY system, never required to complete incremental RETAIL. Physical satellite outputs are non-characterized custody only; failed_original remains a characterized Product input. Returns/transfers preserve original sources; stock growth and added water never rescale W by current wet mass. | palm-product |
| b_complete | all inventory rows | Before a RETAIL dataset is complete, obtain and expand actual supplier vectors for failed originals, original F inbound, materials, complete asset life cycles, digital services, every transport mode and full waste treatment through c_modules. The named asset cards are whole identified physical-object life-cycle provision services, not principal-material proxies. Provider stages must be signed/model-bound; unknown scope cannot be labelled complete. No mass residual, generic upstream factor or same-category retail recursion can replace an absent source. | jrc-retail |
| b_qc | all inventory rows | Classify each analysis/measurement job by a signed preplanned purpose record. Actual routine acceptance, inventory and pool-data QA belongs to RETAIL: include its real transport, electricity, materials/consumables, provider services and any sacrificial whole original F, with actual residue/sample fate and no second goods removal. Before completeness add every actual required resource as a concrete matching atomic card/protocol and expand its source once; the absence of a prewritten test-material card never authorizes exclusion. Separate method-development/qualification research is disclosed in its own named scope/records and is not silently charged to ordinary service. For a genuinely shared routine/research source use direct measured subdivision first, then only the shared remainder by actual job-processing seconds for all routine/research/failed jobs; retain a positive known full denominator and all original source/event/pool/version IDs. A routine QA task cannot be relabelled research after observing its burden. | jrc-retail |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| trade | Receipt, assisted counter sale and custody | required | Admitted b_scope/b_care/b_plant route; source occurrence and absence must be evidenced | Foreground data production | per reference flow |
| holding | Whole-pot holding, watering and residuals | required | Admitted b_scope/b_care/b_plant route; source occurrence and absence must be evidenced | Foreground data production | per reference flow |
| biology | Whole-pot physiology and final exterior exchange | required | Admitted b_scope/b_care/b_plant route; source occurrence and absence must be evidenced | Foreground data production | per reference flow |
| support | Retail utilities, physical assets and service support | required | Admitted b_scope/b_care/b_plant route; source occurrence and absence must be evidenced | Foreground data production | per reference flow |

### Process: Receipt, assisted counter sale and custody (`trade`)

#### Inputs

##### Product flows

###### Live Spathiphyllum with its original nursery pot and substrate (`failed_original`)

This original-gate-equivalent product input carries only the failed F whole-original manufacturing responsibility under c_original. It is not another physical receipt or a second waste quantity.

- Selected flow: Live Spathiphyllum with its original nursery pot and substrate
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trade`
- Sources: `palm-product`

#### Outputs

##### Product flows

###### Assisted specialist-store retail service for one live Spathiphyllum in its original nursery pot (`retail_service`)

The output is the final-valid service, Q/Q=1 Item(s), not a new plant production event. Final-valid original IDs determine Q under c_events.

- Selected flow: Assisted specialist-store retail service for one live Spathiphyllum in its original nursery pot
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trade`
- Sources: `un-62212`

###### Live Spathiphyllum plant in original pot at physical customer handover (`accepted_handover`)

Physical custody satellite only; count each actual (original_ID,event_ID) once. Preserve final recipient and state; c_events and c_original keep physical movements separate from service and background ownership.

- Selected flow: Live Spathiphyllum plant in original pot at physical customer handover
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_valid / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trade`
- Sources: `palm-product`

###### Live Spathiphyllum plant in original pot at unaccepted physical customer handover (`unaccepted_external`)

Physical custody satellite only; count each actual (original_ID,event_ID) once. Preserve final recipient and state; c_events and c_original keep physical movements separate from service and background ownership.

- Selected flow: Live Spathiphyllum plant in original pot at unaccepted physical customer handover
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_unaccepted / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trade`
- Sources: `palm-product`

###### Live Spathiphyllum plant in original pot physically returned to supplier (`supplier_return`)

Physical custody satellite only; count each actual (original_ID,event_ID) once. Preserve final recipient and state; c_events and c_original keep physical movements separate from service and background ownership.

- Selected flow: Live Spathiphyllum plant in original pot physically returned to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_supplier / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trade`
- Sources: `palm-product`

###### Live Spathiphyllum plant in original pot physically transferred to another site (`internal_transfer`)

Physical custody satellite only; count each actual (original_ID,event_ID) once. Preserve final recipient and state; c_events and c_original keep physical movements separate from service and background ownership.

- Selected flow: Live Spathiphyllum plant in original pot physically transferred to another site
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_internal / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trade`
- Sources: `palm-product`

### Process: Whole-pot holding, watering and residuals (`holding`)

#### Inputs

##### Product flows

###### Municipal drinking water at the plant-watering inlet (`irrigation_water`)

Measure actual fresh inlet water for these pots; record water-quality suitability, every watering, spills and retained water. Root uptake and recirculation are internal, not another imported input.

- Selected flow: Tap Water `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Water_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `rhs-care`

#### Outputs

##### Waste flows

###### Collected whole liquid drainage from Spathiphyllum pots (`pot_drainage`)

This actual aqueous carrier includes its dissolved and suspended substrate constituents and any collected guttation. Direct net consignment weighing is the waste quantity, with matching actual receiver treatment. No contained water or nutrient is emitted again.

- Selected flow: Collected whole liquid drainage from Spathiphyllum pots
- Flow property / unit: Mass / kg
- Amount rule: Drain_U_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `rhs-care`

###### Whole condemned Spathiphyllum plant with original nursery pot and substrate (`condemned_pot`)

Use this complete mixed carrier only with signed acceptance of the actual pot polymer, substrate and plant state by the receiver and a full matching treatment boundary. Condemnation and later dispatch are distinct events.

- Selected flow: Whole condemned Spathiphyllum plant with original nursery pot and substrate
- Flow property / unit: Mass / kg
- Amount rule: Pot_U_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `rhs-chico`

###### Fallen Spathiphyllum leaves collected as plant waste (`fallen_leaves`)

Weigh separately collected fallen leaves in their actual wet state. They retain the original whole-plant responsibility without acquiring another full original W. This card does not cover deliberate pruning.

- Selected flow: Fallen Spathiphyllum leaves collected as plant waste
- Flow property / unit: Mass / kg
- Amount rule: Leaf_U_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `rhs-care`

### Process: Whole-pot physiology and final exterior exchange (`biology`)

#### Inputs

##### Elementary flows

###### Carbon dioxide from outdoor air (`co2_uptake`)

Only source-resolved final outdoor transfer under c_biology and c_exterior is elementary. The whole original plant, roots, actual substrate microbes and pot surfaces remain inside the product system; light/dark directions are integrated separately. Ext_CO2_in retains raw kg from individually resolved actual path/time directions under c_exterior, including source-labelled original-pool memory/tails; it never comes from a cross-path or cross-time net.

- Selected flow: Carbon dioxide from outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Ext_CO2_in / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biology`
- Sources: `licor-custom`

###### Oxygen from outdoor air (`o2_uptake`)

Only source-resolved final outdoor transfer under c_biology and c_exterior is elementary. The whole original plant, roots, actual substrate microbes and pot surfaces remain inside the product system; light/dark directions are integrated separately. Ext_O2_in retains raw kg from individually resolved actual path/time directions under c_exterior, including source-labelled original-pool memory/tails; it never comes from a cross-path or cross-time net.

- Selected flow: oxygen `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Ext_O2_in / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biology`
- Sources: `licor-custom`

###### Water vapor from outdoor air (`h2o_uptake`)

Only source-resolved final outdoor transfer under c_biology and c_exterior is elementary. The whole original plant, roots, actual substrate microbes and pot surfaces remain inside the product system; light/dark directions are integrated separately. Ext_H2O_in retains raw kg from individually resolved actual path/time directions under c_exterior, including source-labelled original-pool memory/tails; it never comes from a cross-path or cross-time net.

- Selected flow: Water vapor from outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Ext_H2O_in / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biology`
- Sources: `licor-custom`

#### Outputs

##### Elementary flows

###### Carbon dioxide to outdoor air (`co2_release`)

Only source-resolved final outdoor transfer under c_biology and c_exterior is elementary. The whole original plant, roots, actual substrate microbes and pot surfaces remain inside the product system; light/dark directions are integrated separately. Ext_CO2_out retains raw kg from individually resolved actual path/time directions under c_exterior, including source-labelled original-pool memory/tails; it never comes from a cross-path or cross-time net.

- Selected flow: Carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Ext_CO2_out / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biology`
- Sources: `licor-custom`

###### Oxygen to outdoor air (`o2_release`)

Only source-resolved final outdoor transfer under c_biology and c_exterior is elementary. The whole original plant, roots, actual substrate microbes and pot surfaces remain inside the product system; light/dark directions are integrated separately. Ext_O2_out retains raw kg from individually resolved actual path/time directions under c_exterior, including source-labelled original-pool memory/tails; it never comes from a cross-path or cross-time net.

- Selected flow: oxygen `08a91e70-3ddc-11dd-9745-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Ext_O2_out / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biology`
- Sources: `licor-custom`

###### Water vapor to outdoor air (`h2o_release`)

Only source-resolved final outdoor transfer under c_biology and c_exterior is elementary. The whole original plant, roots, actual substrate microbes and pot surfaces remain inside the product system; light/dark directions are integrated separately. Ext_H2O_out retains raw kg from individually resolved actual path/time directions under c_exterior, including source-labelled original-pool memory/tails; it never comes from a cross-path or cross-time net.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Ext_H2O_out / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biology`
- Sources: `licor-custom`

### Process: Retail utilities, physical assets and service support (`support`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Meter disjoint holding, electric-resistance heating, lighting, checkout, camera and network circuits. c_energy allocates full actual source pools; provider-side electricity already inside digital services is excluded here.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * E_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `jrc-retail`

###### Low-density polyethylene plant sleeve (`sleeve`)

A separately sourced transport/retail packaging component, excluded from original W. c_material assigns original manufacturing and independent inbound once at first use or pre-use loss; actual BOM and origin remain required.

- Selected flow: Low-density polyethylene plant sleeve
- Flow property / unit: Mass / kg
- Amount rule: sleeve_G / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `jrc-retail`

###### Corrugated board transport carton (`carton`)

A separately sourced transport/retail packaging component, excluded from original W. c_material assigns original manufacturing and independent inbound once at first use or pre-use loss; actual BOM and origin remain required.

- Selected flow: Corrugated board transport carton
- Flow property / unit: Mass / kg
- Amount rule: carton_G / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `jrc-retail`

###### Municipal drinking water at the cleaning inlet (`cleaning_water`)

This route permits water-only cleaning of benches, tray and floor. Each real pass is metered; separate it from plant-watering water and provider-contained water.

- Selected flow: Tap Water `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: CleanWater_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `jrc-retail`

###### Life-cycle provision of one polypropylene watering can (`watering_can`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using watering seconds.

- Selected flow: Life-cycle provision of one polypropylene watering can
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_watering_can_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one polypropylene drainage tray (`drainage_tray`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved pot positions * seconds.

- Selected flow: Life-cycle provision of one polypropylene drainage tray
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_drainage_tray_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete steel plant display bench (`plant_bench`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved shelf m2 * hours.

- Selected flow: Life-cycle provision of one complete steel plant display bench
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_plant_bench_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete electric-resistance room heater (`resistance_heater`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved device seconds.

- Selected flow: Life-cycle provision of one complete electric-resistance room heater
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_resistance_heater_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete LED retail luminaire (`luminaire`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved device seconds.

- Selected flow: Life-cycle provision of one complete LED retail luminaire
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_luminaire_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete retail POS terminal (`pos_terminal`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved device seconds.

- Selected flow: Life-cycle provision of one complete retail POS terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_pos_terminal_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete CCTV camera (`camera`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved device seconds.

- Selected flow: Life-cycle provision of one complete CCTV camera
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_camera_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete network router (`router`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using reserved device seconds.

- Selected flow: Life-cycle provision of one complete network router
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_router_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Life-cycle provision of one complete retail building fixed fabric and fixed services (`building_shell`)

One verified homogeneous complete model/object and BOM, never a mix of unrelated repair kg. Its actual complete vector V excludes operational utilities and ICT services; a_asset fixes manufacture/installation, maintenance, freight and terminal treatment across all historical beneficiaries using served m2 * hours.

- Selected flow: Life-cycle provision of one complete retail building fixed fabric and fixed services
- Flow property / unit: Number of items / Item(s)
- Amount rule: f_building_shell_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jrc-retail`

###### Retail payment authorization service (`payment`)

The actual single-purpose provider contract and denominator must be verified. c_digital fixes unique events, source shares and original capture ownership; network access alone does not contain payment, storage or administration.

- Selected flow: Retail payment authorization service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Pay_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `jrc-retail`

###### Network endpoint access service (`network`)

The actual single-purpose provider contract and denominator must be verified. c_digital fixes unique events, source shares and original capture ownership; network access alone does not contain payment, storage or administration.

- Selected flow: Network endpoint access service
- Flow property / unit: Duration / h
- Amount rule: Net_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `jrc-retail`

###### CCTV recording storage service (`video_storage`)

The actual single-purpose provider contract and denominator must be verified. c_digital fixes unique events, source shares and original capture ownership; network access alone does not contain payment, storage or administration.

- Selected flow: CCTV recording storage service
- Flow property / unit: Byte-time / byte*h
- Amount rule: Store_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `jrc-retail`

###### Retail transaction administration processing service (`administration`)

The actual single-purpose provider contract and denominator must be verified. c_digital fixes unique events, source shares and original capture ownership; network access alone does not contain payment, storage or administration.

- Selected flow: Retail transaction administration processing service
- Flow property / unit: Duration / s
- Amount rule: Admin_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `jrc-retail`

###### Road carriage of loaded consignments (`loaded_transport`)

Use a matching actual vehicle/provider boundary and the mode-specific c_transport share. All failed trips, supplier returns, assets, packaging and waste carriers retain source and final-owner IDs.

- Selected flow: Road carriage of loaded consignments
- Flow property / unit: Transport activity / t*km
- Amount rule: Load_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `jrc-retail`

###### Reserved empty road-vehicle travel (`empty_transport`)

Use a matching actual vehicle/provider boundary and the mode-specific c_transport share. All failed trips, supplier returns, assets, packaging and waste carriers retain source and final-owner IDs.

- Selected flow: Reserved empty road-vehicle travel
- Flow property / unit: Transport activity / vehicle*km
- Amount rule: Empty_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `jrc-retail`

###### Reserved powered stationary road-vehicle waiting (`idle_transport`)

Use a matching actual vehicle/provider boundary and the mode-specific c_transport share. All failed trips, supplier returns, assets, packaging and waste carriers retain source and final-owner IDs.

- Selected flow: Reserved powered stationary road-vehicle waiting
- Flow property / unit: Transport activity / vehicle*h
- Amount rule: Idle_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `jrc-retail`

#### Outputs

##### Waste flows

###### Discarded low-density polyethylene plant sleeve (`sleeve_waste`)

Direct same-state net carrier dispatch, with actual final complete treatment and full original physical movements retained for stock QA. Reused, transferred and retained stock is not dispatched waste.

- Selected flow: Discarded low-density polyethylene plant sleeve
- Flow property / unit: Mass / kg
- Amount rule: sleeve_U_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `jrc-retail`

###### Discarded corrugated board transport carton (`carton_waste`)

Direct same-state net carrier dispatch, with actual final complete treatment and full original physical movements retained for stock QA. Reused, transferred and retained stock is not dispatched waste.

- Selected flow: Discarded corrugated board transport carton
- Flow property / unit: Mass / kg
- Amount rule: carton_U_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `jrc-retail`

###### Whole water-only retail cleaning effluent (`cleaning_effluent`)

The actual full wet carrier contains removed dirt and plant residues; no hypothetical cleaner is included. Directly weigh the actual consignment, with complete receiver treatment; do not subtract evaporation or retained liquid again.

- Selected flow: Whole water-only retail cleaning effluent
- Flow property / unit: Mass / kg
- Amount rule: Clean_U_h / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clean`
- Sources: `jrc-retail`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | all inventory rows | Keep disjoint source events and immutable original pool/version IDs. Direct measured subdivision q_direct_h has priority: q_h=q_direct_h+q_shared*a_h; each source uses one dimensionally consistent driver and all actual beneficiaries/empty reservations, including failure and closed/idle periods; sum all q_h equals measured source. Later methods sum q_h without reallocating the whole event. Unknown total or a zero complete driver denominator is incomplete, never zero burden. Prospectively retain zero-sale cohorts in the same configuration pool; all-zero Q cannot be normalized. | jrc-retail |
| a_asset | watering_can; drainage_tray; plant_bench; resistance_heater; luminaire; pos_terminal; camera; router; building_shell | Every asset vector is restricted to its actual identified complete object. building_shell includes actual fixed fabric/foundations/floors/walls/roof/windows and evidenced fixed plumbing/wiring; it excludes all separately named bench, removable devices and their installation, so exact source-component separation is mandatory. Camera reserved device-seconds are partitioned by the frozen original disjoint field-of-view beneficiary footprint fractions (including empty reservations) times actual interval seconds; their sum equals actual reserved camera seconds. Router reserved device-seconds use actual endpoint reservation seconds_h/all_endpoint_seconds times router interval seconds, never multiply already assigned final-owner quantities again. For each actual complete object A/model/BOM maintain lifetime source vector V_A and measured beneficiary exposure e_A_h in the card-specific units. Provision fraction f_A_h=e_A_h/L_A with evidenced expected total lifetime exposure L_A; record all historical beneficiaries and sum f<=1. At retirement replace EVERY historical fraction by actual e_A_h/sum_all_actual_e, and every changed vector by delta_h=f_new_h*V_new-f_old_h*V_old, preserving original pool versions. Life changes replace prior allocations, not restart manufacture. V covers disjoint manufacture/installation, actual maintenance, acquisition/repair/retirement freight and complete EOL; exclude operation electricity, water and digital services. All those stages follow the same lifetime beneficiaries once, never retirement-period residual. Unexplained residual stays investigated/incomplete. No additional foreground asset EOL carrier duplicates one already in V. Actual repair parts outside a proved V require named event-specific extensions and the same asset history. | jrc-retail |
| a_no_credit | all inventory rows | No economic allocation or avoided-production credit for discounts, refunds, reclaimed pots, water reuse, biomass growth or supplier take-back. Preserve actual physical outputs and named recipient/source responsibility. Changed-state components with different owners require verified source-vector disaggregation and new atomic cards; do not divide W environmental vectors by arbitrary constituent wet mass. | jrc-retail |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | trade | all inventory rows | Supplier identity, original configuration and receipt evidence | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | Before admission record the actual label, complete supplier BOM and source scope for each configuration; verify original receipt, component count and packaging state. Record every parameter required by scope_parameters and the reference qualifiers; verify rather than copy a catalogue example. | Actual declared dimensions/counts; independently measured same-state kg where applicable; each source native unit retained | Every original receipt and configuration/source/BOM revision | Full original cohort, including failed/returned/held originals and corrections | Actual admitted specialist-store route and its source suppliers | Stratify by configuration_ID and original source; reconcile each original once and preserve failed/zero-output strata. No nominal-to-actual mass substitution or averaging across incompatible source identities. | Matched lot/label/BOM, independent measurements, source boundaries, original IDs and recorded unresolved gaps |
| cp_trade | trade | failed_original; retail_service; accepted_handover; unaccepted_external; supplier_return; internal_transfer | Event and source ledger | original_ID; event_ID; pool_ID; version; actual_gate_BOM; W_s; I_s; S_s; F_s; T_s; O_s; final_acceptance; N_open; N_receive; N_internal_in; N_customer_return; N_all_customer_handover; N_supplier_out; N_internal_out; N_condemn; N_confirmed_missing; N_observed_close; handover_event_acceptance_status; current_external_custody; recipient_ID; date; source_ID; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID | Barcode/lot and condition check at every custody/state/acceptance event; original supplier-gate source vectors and independent inbound match c_events/c_original. Record ordinary words in actual records, not predivided quantities. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. | count; dates; actual source-vector units; actual external vector property/unit | Every event; daily stock close | All receipt cohorts through final acceptance, late return and continuing ownership | Exact retailer branch and upstream original lots | per reference flow | POS/custody logs, signed condition/acceptance, complete BOM and source reconciliation |
| cp_water | holding | irrigation_water; pot_drainage | Water and drain ledger | original_ID; event_ID; fresh_volume_m3; fresh_net_kg; rho_kg_m3; temperature_C; runoff_net_kg; spills_kg; wet_pot_kg; PAR; RH; source_ID; q_direct_h; q_shared; a_h; carrier_ID; consignment_ID; receiver_ID; treatment_complete; K_open; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; measured_delivered_kg; direct_spill_kg; dedicated_event_scope; nursery_last_feed_date; nursery_feed_formulation; nursery_feed_quantity; nursery_feed_units; holding_age_h; caretaker_daily_condition; b_care_absence_events; actual_prior_care_source; water_source_ID; water_quality_report; actual_fluoride_result; pot_surface_dry_observation; irrigation_start_stop; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; attempt_ID; return_ID; state; K_condemn; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | Use calibrated inlet meter/jug and net container weighing at each watering/discharge; whole-carrier density at actual temperature only for exclusive volume mode. Record daily pot state and caretaker feed/repot absence, nursery prior feed and holding age. Follow c_water and c_carriers. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. For current wet state change implement c_carriers same-retained-portion no-event endpoint weighing, separate event weights and an independent aggregate close; shared ledger views reuse original measurement IDs once. | kg; m3; kg/m3; C; h; PAR; RH; count QA; actual external vector property/unit; endpoint current wet kg; event kg; timestamps; independent check kg | Every watering and carrier movement; daily state; before/after every physical event and retention segment endpoint | Full open/closed holding and failed-held period | Actual inlet, each whole pot and matched receiver | per reference flow | Calibration, tare tickets, state histories, density and receiver complete-treatment evidence |
| cp_waste | holding | condemned_pot; fallen_leaves | Held-waste carrier ledger | carrier_ID; original_ID; consignment_ID; attempt_ID; return_ID; state; receiver_ID; treatment_complete; K_open; K_condemn; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; source_ID; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; q_direct_h; q_shared; a_h; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | Separate actual goods-count condemnation from calibrated current wet kg. Weigh all generated, returned, sampled and dispatched same-state carriers; independently measure wet state changes. Obtain signed actual complete treatment and mixed pot/substrate acceptance under c_carriers. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. For current wet state change implement c_carriers same-retained-portion no-event endpoint weighing, separate event weights and an independent aggregate close; shared ledger views reuse original measurement IDs once. | kg; count QA; actual external vector property/unit; endpoint current wet kg; event kg; timestamps; independent check kg | Every state/movement; daily close; before/after every physical event and retention segment endpoint | Full held period through complete treatment | Retail hold and actual downstream receiver | per reference flow | Calibrated scale, exact state/return IDs and receiver proof |
| cp_biology | biology | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | Whole-pot and exterior species measurements | original_ID; stratum_k; actual_pot_hours; actual_pot_hours_s_k; sample_duration_s; g_s_j_k; G_pool_j; measurement_mode; F_in; F_out; y_in_j; y_out_j; y_H2O_wet; P; T; dt; M_j; Delta_n_air_j; Delta_capture_j; instrument_blank_j; corrected_rate_j; analyzer_original_basis; sample_leaf_area; sample_complete_mass_g; recovery; lag; PAR; RH; source_ID; G_j; H_j; matrix_version; instrument_uncertainty; non_target_sources; holdout_recovery; room_F_in; room_F_out; room_y_in_j; room_y_out_j; room_air_stocks; surface_capture_stocks; carrier_export_j; path_ID; time_bin; Q; headspace_screen_ID; paired_headspace_in_out; FTIR_raw_spectra; TD_GCMS_fullscan; compound_identity; calibration_standards; matrix_blank; method_detection_limits; screening_recovery; screen_uncertainty; g_j; n_j; source_channel_ID; source_time_order; A_j; C_j; challenge_ID; challenge_signed_dose_kg; challenge_dose_method; challenge_purity; challenge_recovery; paired_no_challenge_history; u_cal_l_n; W_cal_l; H_T_j; H_N_j; X_j; rank_A; rank_H; rank_X; frozen_qualification_intervals; Sigma_y; Sigma_inputs; Sigma_holdout; W_y; beta_hat_j; non_target_uncertainty_intervals; holdout_ID; holdout_known_dose_kg; holdout_response_kg; occupancy_ID; personnel_source_kg; cleaning_pass_source_kg; other_pot_source_kg; instrument_calibration_ID; y_j; T_j; epsilon_j; J_T; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; C_j_l_n; A_j_k_n; replicate_variances; certificate_variances; C_holdout_b; A_holdout_b; r_b; n_holdout; actual_exposure_hours_s_k_t; g_j_s_t; source_position_ID; exposure_start_time; exposure_end_time; t0; horizon_end_time; reporting_cutoff; initial_stock_compartment_ID; initial_stock_total_j_kg; initial_stock_source_j_kg; initial_stock_reference_j_kg; source_state_reconstruction_ID; initial_stock_origin_ID; stock_source_history_ID; source_tracer_recovery; original_owner; original_pool_ID; source_version; stock_channel_type; stock_transfer_event_ID; stock_transfer_time; stock_transfer_j_kg; inlet_history_ID; k_T_j; k_N_j; H_KT_j; H_KN_j; memory_challenge_ID; memory_challenge_known_kg; memory_holdout_ID; memory_holdout_response; lag_response_horizon; post_cutoff_tail_event_ID; original_numerator_version; numerator_replacement_delta; unfinished_memory_state_ID; T_j_p_t; Sigma_T_path_time; direction_partition_ID; reversal_time; time_response_validation_ID; S_direction; Sigma_direction; Net_j_QA | Implement c_biology/c_exterior as fixed scientific method: full-pot matched condition strata and room path/source model; use dual CO2/H2O IRGA and O2 paramagnetic detection, actual inlet/outlet flow calibration, instrument-only blanks, recovery, lag and independent holdouts. Retain raw absolute versus corrected mode flags and continuous full-state coverage. Screen actual whole-pot and room inlet/outlet headspace using calibrated multi-gas FTIR for CH4/N2O/NH3 plus thermal-desorption full-scan GC-MS for volatile organics, with paired instrument-only blanks, actual-matrix recovery/interference and retained spectra. Any identified actual additional species requires its own matching atomic card and full exterior path measurement; unresolved peaks or inadequate detection coverage prevent completeness, never establish zero. c_exterior fixes training A/C measured signed kg challenges, independent holdouts and field y/n/g; retain each raw matrix coordinate, covariance, source/time order and source-specific measurement histories. No current y recalibrates H and no second ambient subtraction follows measured absolute out-minus-in. Keep actual path/time directions before aggregation and the complete correlated covariance. Collect source-labelled initial air/sorption/capture states, prior origin/owner/pool/version, actual lag horizon and stock-event/tail histories as known forward inputs; no memory is default0 or fitted as target. Preserve post-cutoff tail corrections to original pools. Raw field names retain first occurrence only. | mol/s; mol/mol wet/dry; Pa; K; s; kg/mol; kg; kg/h per whole pot; pot*h; C; PAR; RH; dimensionless response matrix; challenge/response/source kg; covariance kg^2; W kg^-2; dimensionless H/X; beta kg; source-labelled initial/lag/event chemical kg; kg for each indexed path/time component; full covariance kg^2; dimensionless memory response and direction selection matrices | Continuous raw logging during each actual state; all day/night and watering strata | All actual original residence, failures, closed periods and final external paths | Whole actual pot enclosure plus disjoint room and outdoors | per reference flow | Gas/flow certificates, leak/recovery/lag/sorption/condensation tests, independent science and identifiability |
| cp_support | support | electricity | Interval meter and route survey | source_ID; interval_ID; parent_scope; meter_kWh; activity_kWh; idle_fixed_kWh; facility_kWh; device_reserved_seconds; served_area_m2; duration_h; q_direct_h; q_shared; a_h; full_equipment_survey; actual_open_closed_maintenance_state; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID | Read calibrated circuit/parent interval meters and device reservation logs. Survey all b_plant served areas and intervals; reconcile actual covered circuits and c_energy allocation. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. | kWh; MJ; s; m2; h; fractions; actual external vector property/unit | Continuous intervals; event equipment changes | Full pool including idle and closed | Direct, landlord, shared, leased, temporary and standby scopes | per reference flow | Meter calibration, circuit diagram, full survey and reservation coverage |
| cp_material | support | sleeve; carton; sleeve_waste; carton_waste | Packaging source and physical carrier ledger | source_lot_ID; m0_s; W_s; I_s; source_portion_ID; portion_original_reference_kg; original_reference_partition_ID; event_ID; first_use_or_preuse_loss; measured_withdrawal_kg; reserved_reference_kg_h; all_beneficiary_reserved_reference_kg; q_direct_h; q_shared; cumulative_final_exports_ref_kg_s; exclusive_current_states_ref_kg_s; confirmed_missing_ref_kg_s; baseline_adjustment_ref_kg_s; baseline_correction_evidence_ID; observed_accounted_s; available_ref_s; R_source_s; G_s_h; G_s; remaining_unassigned_ref_s; actual_unassigned_portions; continuing_owner_ID; source_ID; pool_ID; version; Q; carrier_ID; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; consignment_ID; attempt_ID; return_ID; state; receiver_ID; treatment_complete; K_open; K_condemn; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; a_h; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | Weigh original same-state source packaging and every first-use/preloss/stock transition, record complete actual BOM and separate inbound. Retain all carrier returns and complete receiver treatment using c_material/c_carriers. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. For current wet state change implement c_carriers same-retained-portion no-event endpoint weighing, separate event weights and an independent aggregate close; shared ledger views reuse original measurement IDs once. Separate the frozen original-reference physical ledger and cumulative first-use/pre-use ownership G; record R_source=observed-accounted minus available separately without balancing by an invented flow. | original source kg; current wet carrier kg; fractions; dates; actual external vector property/unit; endpoint current wet kg; event kg; timestamps; independent check kg | Every source event and daily stock; before/after every physical event and retention segment endpoint | Persistent full original-source life | Supplier dispatch, retailer and receiver | per reference flow | BOM, calibrated scale, original/current-state reconciliation and treatment |
| cp_clean | support | cleaning_water; cleaning_effluent | Water-only pass and carrier ledger | pass_ID; source_ID; carrier_ID; state; inlet_kg; whole_effluent_kg; q_direct_h; q_shared; cleaned_m2_h; all_cleaned_m2; D_h; R_h; U_h; source_owner_map; consignment_ID; attempt_ID; return_ID; receiver_ID; treatment_complete; K_open; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; K_condemn; U; a_h; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | Meter each actual pass, measure cleaned footprint and full carrier independently; document absence of cleaning chemicals and separate drainage/condensate portions. Follow c_clean/c_carriers, preserving gross moves and unique treatment. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. For current wet state change implement c_carriers same-retained-portion no-event endpoint weighing, separate event weights and an independent aggregate close; shared ledger views reuse original measurement IDs once. | kg; m2; fractions; count QA; actual external vector property/unit; endpoint current wet kg; event kg; timestamps; independent check kg | Every cleaning pass and carrier event; before/after every physical event and retention segment endpoint | Full pool with other beneficiaries/empty cleaned area | Actual bench/tray/floor and receiver | per reference flow | Calibration, pass map, chemical-absence log and receiver treatment |
| cp_assets | support | watering_can; drainage_tray; plant_bench; resistance_heater; luminaire; pos_terminal; camera; router; building_shell | Persistent complete-object lifetime ledger | asset_ID; model; serial_ID; complete_BOM; V_A; source_ID; original_denominator; e_A_h; L_A; all_actual_exposures; f_old_h; f_new_h; V_old; V_new; original_owner; original_pool; version; manufacture_installation_scope; maintenance_events; freight_segments; terminal_treatment; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; frozen_capture_map; capture_footprint_m2; all_capture_footprint_m2; camera_interval_s; endpoint_seconds_h; all_endpoint_seconds; router_interval_s; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; capture_zone_time_ID; capture_area_c_z_h_m2; capture_interval_c_z_s; all_area_time_c_m2s; b_c_h; unresolved_zone_time_cells | Inventory/weigh/identify each complete actual object and full source vector. Measure actual exposure in each card-specific unit; update expected lifetime and all beneficiary histories, then retirement actual replacement under a_asset. Signed/model-bound V proves disjoint capital stages and excluded operation. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. | whole identified object count; watering s; reserved pot positions*s; shelf m2*h; device s; building m2*h; source vector units; actual external vector property/unit | Every exposure interval, maintenance, life revision and retirement | All historical beneficiaries through terminal close | Exact model/site objects and actual upstream/downstream providers | per reference flow | Complete BOM/source scope, measured exposures and all-history replacement deltas |
| cp_digital | support | payment; network; video_storage; administration | Provider event, endpoint and capture ledger | attempt_ID; batch_ID; source_ID; processing_seconds_h; all_processing_seconds; provider_connection_h; endpoint_seconds_h; all_endpoint_seconds; capture_ID; capture_zone_time_ID; capture_area_c_z_h_m2; capture_interval_c_z_s; all_area_time_c_m2s; frozen_capture_map; unresolved_zone_time_cells; b_c_h; capture_provider_source_ID; capture_stage_ID; u_e; D_cap_e; z_cap_e_j; N_cap_e_j; capture_vector_mode; n_capture_e_c; capture_quantity_evidence_ID; N_capture_e_c_j; Capture_raw_h_j; actual_bytes_c; actual_retained_hours_c; byte_time_c; storage_provider_source_ID; storage_stage_ID; storage_vector_mode; z_store_v_j; N_store_v_j; all_provider_byte_time_v; provider_unit; attribution_level; original_owner; pool_ID; version; Q; external_vector_ID; z_e; D_e; source_scope; stage_ID; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID | Use actual provider denominators, line-processing timers, unique connection intervals and original capture/byte retention exports; freeze the field-of-view map at capture. c_digital and c_modules fix shares and stage deduplication. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. Count/measure actual n_capture in the one verified provider unit against original D_cap, and survey full disjoint capture FOV area-time including empty/unresolved zones; capture/storage source modes and denominators remain separate. | attempt count; s; connection h; byte; byte*h; m2*s; source vector units; actual external vector property/unit; actual capture provider unit u_e for n_capture and D_cap; m2*s complete-map denominator | Every source event/connection/capture; continuous retention | All beneficiaries and failed/empty/idle-required activities | Retail endpoints and exact provider service boundaries | per reference flow | Provider constituent contracts, timestamps, full denominator and frozen maps |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | Trip and source-owner ledger | segment_ID; source_ID; mode_m; U_m; D_e; z_e_j; N_source_e_j; provider_vector_mode; N_event_e_m_j; A_r_m; gross_all_payload_r_kg; gross_payload_r_c_kg; loaded_distance_r_km; loaded_mass_proportional_eligibility; actual_empty_distance_r_km; actual_powered_idle_r_h; capacity_unit_B; capacity_eligibility; consignment_ID; reserved_capacity_r_c_B; causal_empty_distance_r_c_km; causal_idle_r_c_h; all_mode_reservation_denominator; a_r_m_c; q_source_r_m_c_s_B; q_all_sources_r_m_c_B; source_portion_ID; source_quantity_measurement_ID; s_r_m_c_s; owner_stage; F_s; original_pool_s; original_event_pool_s; G_s_h; m0_s; reserved_capacity_time_s_h; all_reserved_capacity_time_s; o_r_s_h; attribution_level; prior_attribution_quantity_scope; asset_ID; N_to_asset_A_j; V_A_freight_source_ID; original_owner; pool_ID; version; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; available_ref_s; provider_stage_scope; provider_stage_ID; external_vector_ID; source_scope; stage_ID | Weigh payloads, trace actual routes and powered waiting, freeze actual reservations before departure and prove binding capacity. Read actual provider source scope and attribution level; follow c_transport/c_modules. Original provider ledger views retain actual z_e/D_e/stage/owner identifiers once; they never repeat measurement. Measure full loaded gross kg including each packaging portion once, source-within-consignment same-unit quantities and final-owner source records. Retain actual provider D and A activity; asset carriage stops at complete asset numerator before any lifetime f. | kg; t*km; vehicle*km; vehicle*h; same-segment kg or m3 capacity; kg*km or m3*km empty drivers; kg*h or m3*h idle drivers; source-vector exchange units; dimensionless layer shares | Every loaded/empty/idle segment and failed/return attempt | Full original, material, asset and waste histories | Actual provider routes and original/final owner gates | per reference flow | GPS/dispatch/weighing, actual reservation/capacity evidence and provider overlap check |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_events | retail_service; accepted_handover; unaccepted_external; supplier_return; internal_transfer | Q=count distinct original_ID with final valid acceptance in original pool; revocation replaces that state, including no-movement revocation, never subtract it twice. Pure price changes preserve valid service. H_valid and H_unaccepted partition all gross customer handover events by each event current valid versus unaccepted/revoked status; H_valid+H_unaccepted=N_all_customer_handover. They are gross physical event counts, not final external-custody stock or Q. H_supplier=N_supplier_out; H_internal=N_internal_out. Gross movements count unique(original_ID,event_ID) for receiving, internal-in/out, customer handover, customer return and supplier-return; status edits create no movement. Goods-only count balance N_close=N_open+N_receive+N_internal_in+N_customer_return-N_all_customer_handover-N_supplier_out-N_internal_out-N_condemn-N_confirmed_missing. Internal IDs cancel on rollup. Condemnation moves goods to held-waste; later waste dispatch does not remove goods again. Rework creates activity but no second service for the same final-valid original. Define residual R_N=N_observed_close-N_predicted_close: positive unexplained surplus, negative unexplained shortage; retain separately from confirmed missing. Preserve externally retained unaccepted recipients and final states without inventing retailer waste. Late returns replace original numerator, Q and S/F/T/O with actual dates and deltas. | original_ID; event_ID; pool_ID; version; final_acceptance; N_open; N_receive; N_internal_in; N_customer_return; N_all_customer_handover; N_supplier_out; N_internal_out; N_condemn; N_confirmed_missing; N_observed_close; handover_event_acceptance_status; current_external_custody | Q; H_valid; H_unaccepted; H_supplier; H_internal; R_N | un-62212 |
| c_original | failed_original; loaded_transport; empty_transport; idle_transport | For each original s, S_s+F_s+T_s+O_s=1 as exclusive current whole-source states: S final valid success; F irreversibly failed original including confirmed missing and sacrificial whole-pot tests; T documented responsibility handed to named supplier/site/external recipient or internal asset; O physically open unresolved stock. N_F=sum F_s. W_F=sum F_s*W_s where W_s is per-one complete original at supplier dispatch; failed_original N_F/Q expands W_F/N_F once (N_F=0 means no such exchange). Independently I_F=sum F_s*I_s for actual dispatch-to-receipt inbound, including failure. If W provider bundles inbound, require actual verified stage separation before completeness. S is excluded from RETAIL and added once only by separately declared SUCCESS_GOODS_ONLY; T/O carry original W and I references to their continuing owner. All original sources, including confirmed missing and samples, reconcile S/F/T/O; current plant wet growth or watering never changes the original gate count/BOM. A whole destructive test becomes F and held-waste once; its later sample removal belongs only to held-waste. | original_ID; W_s; I_s; S_s; F_s; T_s; O_s; N_F; Q; actual_gate_BOM; recipient_ID; source_ID; pool_ID; version | W_F; I_F; N_F; continuing W and I owners | palm-product |
| c_water | irrigation_water; pot_drainage | For this manual per-pot route every watering has an exclusive source event at its delivery inlet with measured delivered water plus actual associated spills; no mixed-SKU source event is admitted without direct subdivision. Water_h=sum those already direct-owned fresh_volume_m3*rho_kg_m3 at measured temperature, or direct fresh_net_kg, exclusively per event; do not subtract internal reuse twice. Watering per original_ID uses calibrated jug/flowmeter each event, actual runoff collection, spills, pot state, wet kg and simultaneous temperature/RH/PAR. Whole drain mass is directly weighed net consignment kg in c_carriers; volume*rho is permitted only with same whole-carrier density and exclusive direct-volume mode. Plant/pot wet-mass changes are QA, not water-only evaporation, nutrient loss, dry matter or environmental flux. Do not infer uptake by subtracting runoff from water. No dry/wet conversion is used for count service or original W; an actual dry-matter claim requires a new matrix-validated water-specific analytical protocol and independent destructive samples before use. | original_ID; event_ID; fresh_volume_m3; fresh_net_kg; rho_kg_m3; temperature_C; runoff_net_kg; spills_kg; wet_pot_kg; PAR; RH; source_ID; q_direct_h; q_shared; a_h; Q | Water_h; actual drainage carrier and water QA | rhs-care |
| c_biology | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | Measure whole live plant+roots+actual original substrate+microbes+pot surfaces, including light/dark, watering pulses, all receipt/return/failed-held residence. Use a custom well-mixed flow-through enclosure sized for the entire same pot, not a leaf-only default rate. At each condition stratum k independently measure raw actual inlet/outlet mol/s F_in/F_out, CO2 and H2O by calibrated dual IRGA and O2 by calibrated paramagnetic analyzer; convert each reported dry fraction y_dry to wet y_wet=y_dry*(1-y_H2O_wet), and actual volume to mol using measured P,T and the instrument documented compressibility; never use nominal standard flow without its exact definition. Absolute mode G_j=M_j*(integral(F_out*y_out_j-F_in*y_in_j)dt+Delta_n_air_j)+Delta_capture_j-instrument_blank_j, with masses in kg and molecular mass M_j in kg/mol. instrument_blank_j is the corresponding matched empty, instrument-only whole calculation in kg, including its own measured air/capture changes; subtract this one whole blank once, not both a component blank and another whole-blank subtraction. Actual substrate/pot is NOT a blank. Differential or already blank-corrected instrument output is an exclusive mode using its documented mol/s basis, not subtracting inlet/blank again. Validate flow closure, leaks, response lag, light/temperature/RH equivalence, condensation/sorption, certified gas recovery and noise/uncertainty over actual rates. Delta_capture_j is the independently measured sampling-enclosure wall sorption/condensate artifact outside the actual whole-pot object, not a correction for plant/root/substrate/pot uptake or growth. Recover this artifact under matched instrument-only tests once. G_j is signed net whole-object gas exchange to the room, including actual plant and original substrate/pot surfaces; it is neither internal biochemical gross generation nor exterior emission. Follow b_qc for actual retail-pool QA resources versus separately disclosed methodology research/qualification; actual routine pool sampling, analytical services, consumables, transport and sacrificial originals are not automatically excluded. Prove the enclosure reproduces actual unchambered light, temperature, humidity and gas gradients, or the sampling stratum is incomplete. For analyzer-reported area/mass-normalized output, first restore actual measured sample mol/s using its original measured leaf area or complete sampled object mass (grams input must be converted to the documented kg basis once); leaf-only data cannot represent this whole-pot system. Measure every original_ID in every occupied actual condition stratum; no other pot/cultivar replaces it. For each same-original stratum, g_s_j_k=G_j/(sample_duration_s/3600) is kg/h per one whole pot; G_pool_j=sum g_s_j_k*actual_pot_hours_s_k. Build the exterior source-history component g_j_s_t=sum_k g_s_j_k*actual_exposure_hours_s_k_t for the actual original s/source position and time bin t; order these entries into g_j by source_time_order. Their sum is the signed G_pool_j; never feed the scalar pool total once to every source/time bin. Apply only measured same-original/condition rates with independently validated within-stratum temporal representativeness; uncovered periods are incomplete. No kg-plant, leaf-area or arbitrary zero extrapolation. Missing strata, ineffective source recovery or no signal resolution is incomplete with bounded uncertainty. | original_ID; stratum_k; actual_pot_hours; actual_pot_hours_s_k; sample_duration_s; g_s_j_k; G_pool_j; measurement_mode; F_in; F_out; y_in_j; y_out_j; y_H2O_wet; P; T; dt; M_j; Delta_n_air_j; Delta_capture_j; instrument_blank_j; corrected_rate_j; analyzer_original_basis; sample_leaf_area; sample_complete_mass_g; recovery; lag; PAR; RH; source_ID; QA_job_ID; QA_purpose; QA_source_ID; actual_exposure_hours_s_k_t; g_j_s_t; source_position_ID; source_time_order; exposure_start_time; exposure_end_time | G_j; g_s_j_k; G_pool_j; internal whole-pot transfer ledger | licor-custom; sable-oxygen; rhs-care |
| c_exterior | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | Keep whole-pot and room-only volumes disjoint; internal G_pool_j transfers cancel on union. For each chemical species j define field observation y_j as the column vector of actual exterior path-by-time-bin net outward kg: each entry=M_j*integral(room_F_out*room_y_out_j-room_F_in*room_y_in_j)dt, with independently measured actual absolute mol/s, wet mol fractions, pressure/temperature, path direction and synchronized clocks. Instrument offsets are corrected once by the documented instrument calibration; incoming ambient air is already in this out-minus-in measurement, so no second ambient_blank subtraction is permitted. Exterior stocks/capture are measured independently for QA and never subtracted again from y_j. Fix source channels and time-bin dimensions before calculation: T contains every actual target plant+roots+original substrate/microbes+pot-surface source at its actual position/time; N contains every other actual source. g_j is the independently measured signed target whole-pot kg history from c_biology; n_j is independently measured signed non-target source kg history. Fix an actual response horizon starting at t0 before the current pool and extending through every relevant actual post-cutoff tail or explicitly carried unfinished state. Measure initial room-air, surface-sorbed and captured chemical stocks, with source-labelled origin, original owner/pool/version, measured chemical kg and independently validated source-history/tracer recovery. Preserve measured total/reference and reconstruction for any signed source-attributable deviation; never invent a negative physical stock. Define known k_T_j and k_N_j as target-owner and other-owner initial-stock/retention-lag states plus actual subsequent stock-transfer event kg, with channel type, compartment, event time and source identity explicit. A pre-t0 event is represented only by its measured remaining initial/lag state; source histories g_j/n_j contain only post-t0 generation events, so the same stored amount is not also replayed as an earlier source dose. Room memory compartments are outside the whole-pot and other measured source control volumes: a pot/root/substrate/pot-surface state already represented by measured G is not also an initial room-stock channel. Normal internal air/surface/capture transfers and their release are already represented by the calibrated g/n or initial-state forward response; retain their stock ledger but do not add them again as independent k inputs. Only actual exogenous stock additions/removals, including carrier exports, update a known state-intervention channel once, excluding anything already in g/n; they are neither new gaseous emissions nor another subtraction from measured y_j. Non-target known boundary-lag channels retain the independently measured inlet time history; contemporary inlet ambient is already in out-minus-in y_j and is not an additional fitted internal source or a second ambient correction. Expand independent training A/C/H with separately prepared, quantified source-labelled initial-stock and retention/lag/state-transfer challenges over that complete actual horizon; qualify their release, capture, path and timing responses by independent holdouts. No initial or delayed state is default zero: missing stock origin, prior history, lag coverage, mass attribution or validated response makes attribution incomplete. All k inputs are independently known chemical kg, never beta-fitted memory. Preserve full source-labelled states and response tails across cutoffs under original owner/pool/version. A post-cutoff actual path/time transfer replaces that original pool's numerator/version and uses its final Q; it is not charged to the new pool. Retain unfinished carry-forward and its later replacement deltas until actual fate/response coverage closes; no nominal truncation or zero-tail assumption.  Measure personnel using separate same-person/activity flow-through respirometry linked to actual occupancy timestamps, cleaning by source-isolated same-pass gas measurements linked to actual pass histories, and every other live pot by the same full-pot method. Contemporaneous incoming ambient is not an additional internal N source; the separately known boundary-lag state above is retained. Unmeasured occupants, other pots, surfaces or sources make N incomplete, never a residual assigned to T. Calibrate H_j only from a separate training campaign: A_j is an m-source-channel by n-challenge matrix of traceably measured signed introduced/withdrawn chemical kg at those source positions/time bins, independent of current field y_j/g_j. Obtain actual doses by calibrated cylinder mass loss or weighed water-vapor delivery for positive challenges and independently quantified selective extraction/collection for negative challenges; retain purity/composition, delivery/extraction recovery and all actual capture. C_j is the d-observation by n-challenge exterior incremental kg response measured by the same absolute in/out path instruments against independently recorded paired no-challenge histories with the actual whole plants/substrate/pots retained. That paired difference isolates the added challenge only; it never makes actual live substrate/pots a zero source in field g_j. For each response row l, h_l=(A_j*W_cal_l*A_j^T)^(-1)*A_j*W_cal_l*c_l; c_l is row l of C_j transposed, W_cal_l=diag(1/u_cal_l_n^2) in kg^-2, with fixed precision weight u_cal_l_n^2=Var(C_j_l_n)+sum_k Var(A_j_k_n) from independently recorded replicate/certificate variances; retain the full joint dose/response covariance separately for final propagation, and row l of dimensionless H_j is h_l^T. Require rank(A_j)=m for training coefficient identifiability, with independently validated positive/negative linearity and lag/sorption/condensation recovery over declared actual conditions. H is a forward transfer of independently measured sources; it is not inverted to infer unknown target doses from field y. Freeze A/C/H, source/time ordering, covariance, version and qualification acceptance intervals before field attribution; current unknown field y_j cannot estimate H_j. Split H_j=[H_T_j H_N_j H_KT_j H_KN_j], including the separately known memory channels. X_j=H_N_j is dimensionless; beta_j is only an unknown additive correction in kg to independently measured non-target n_j, never a free target amplitude. With W_y=Sigma_y^(-1) in kg^-2, solve beta_hat_j=(X_j^T*W_y*X_j)^(-1)*X_j^T*W_y*(y_j-H_T_j*g_j-H_KT_j*k_T_j-H_N_j*n_j-H_KN_j*k_N_j). Require rank(X_j)=number of N channels, positive-definite measured Sigma_y and identifiability of every fitted non-target correction; target g remains independently known, so no full-column-rank inverse of the combined forward H is assumed; with no fitted N channels use y_j-H_T_j*g_j-H_KT_j*k_T_j-H_KN_j*k_N_j as residual and perform no beta solve. Each beta_hat must lie inside its pre-recorded independent non-target measurement uncertainty interval; otherwise incomplete, never clip it or absorb it into target. The target exterior contribution is exactly T_j=H_T_j*g_j+H_KT_j*k_T_j; independently check residual epsilon_j=y_j-T_j-H_N_j*(n_j+beta_hat_j)-H_KN_j*k_N_j against frozen qualification uncertainty/closure intervals. A distinct holdout campaign with known signed doses, not reused in A/C or field fitting, must pass the same recovery/identifiability/response-state gates; failure is incomplete. Propagate the joint covariance of measured training A/C, known target g, known initial/lag/transfer states k_T_j/k_N_j and calibrated timing/flow/fractions through these fixed equations using their Jacobian: Sigma_T=J_T*Sigma_inputs*J_T^T+Sigma_holdout, all kg^2; Sigma_holdout=sum_b(r_b*r_b^T)/n_holdout with independent known-dose residual r_b=C_holdout_b-H_j*A_holdout_b in the same observation bins and qualified dose/state range, n_holdout positive and all actual b retained, retain correlations and independently measured holdout model discrepancy. Also propagate field y/n uncertainty to beta/residual checks. Unknown covariance, rank, state coverage or response linearity is incomplete. Retain each actual path/time component T_j_p_t from T_j and its full correlated Sigma_T_path_time=Sigma_T. Split bins at each actual sign reversal using validated instrument lag/time response; unresolved within-bin reversal or insufficient response resolution is incomplete. Determine direction for each p,t from its propagated uncertainty before any path or time summation. Ext_j_out=sum over p,t with T_j_p_t>0 of T_j_p_t; Ext_j_in=-sum over p,t with T_j_p_t<0 of T_j_p_t. Do not first net different paths or time bins. Net_j_QA=sum_all_p_t T_j_p_t is QA only and never the directional amount. For an unambiguous direction partition retain the two-row signed selection matrix S_direction (out row coefficient +1 for positive entries else0; in row coefficient -1 for negative entries else0) and Sigma_direction=S_direction*Sigma_T_path_time*S_direction^T, including all path/time and in/out correlations. A sign unresolved by propagated uncertainty is investigated/incomplete, never clamped to zero or credited. Proven negative exterior O2 gives positive oxygen input; actual O2 release, CO2 uptake and water vapor directions use their corresponding cards. Closure of G_pool_j with exterior, independently measured air/surface/capture stock changes and actual carrier exports is QA only. Inspect all actual surfaces/collection points throughout the pool for condensate occurrence/absence. A collected room condensate needs its own matching complete aqueous waste card/protocol/receiver map before completeness; only a proved physically mixed same-state drain may use an existing carrier with disjoint portions. Whole liquid/solid carriers are not emitted again as contained species; any actual other species or liquid outdoor release requires a matching identity/state/medium extension. | G_pool_j; g_j; n_j; source_channel_ID; source_time_order; A_j; C_j; challenge_ID; challenge_signed_dose_kg; challenge_dose_method; challenge_purity; challenge_recovery; paired_no_challenge_history; u_cal_l_n; W_cal_l; H_j; H_T_j; H_N_j; X_j; rank_A; rank_H; rank_X; matrix_version; frozen_qualification_intervals; Sigma_y; Sigma_inputs; Sigma_holdout; W_y; beta_hat_j; non_target_uncertainty_intervals; holdout_ID; holdout_known_dose_kg; holdout_response_kg; room_F_in; room_F_out; room_y_in_j; room_y_out_j; P; T; dt; M_j; room_air_stocks; surface_capture_stocks; carrier_export_j; path_ID; time_bin; occupancy_ID; personnel_source_kg; cleaning_pass_source_kg; other_pot_source_kg; instrument_calibration_ID; y_j; T_j; epsilon_j; J_T; Q; C_j_l_n; A_j_k_n; replicate_variances; certificate_variances; C_holdout_b; A_holdout_b; r_b; n_holdout; t0; horizon_end_time; reporting_cutoff; initial_stock_compartment_ID; initial_stock_total_j_kg; initial_stock_source_j_kg; initial_stock_reference_j_kg; source_state_reconstruction_ID; initial_stock_origin_ID; stock_source_history_ID; source_tracer_recovery; original_owner; original_pool_ID; source_version; stock_channel_type; stock_transfer_event_ID; stock_transfer_time; stock_transfer_j_kg; inlet_history_ID; k_T_j; k_N_j; H_KT_j; H_KN_j; memory_challenge_ID; memory_challenge_known_kg; memory_holdout_ID; memory_holdout_response; lag_response_horizon; post_cutoff_tail_event_ID; original_numerator_version; numerator_replacement_delta; unfinished_memory_state_ID; T_j_p_t; Sigma_T_path_time; direction_partition_ID; reversal_time; time_response_validation_ID; S_direction; Sigma_direction; Net_j_QA | T_j; T_j_p_t; Sigma_T_path_time; S_direction; Sigma_direction; Net_j_QA; k_T_j; k_N_j; beta_hat_j; epsilon_j; Ext_CO2_in; Ext_CO2_out; Ext_O2_in; Ext_O2_out; Ext_H2O_in; Ext_H2O_out; numerator_replacement_delta; unfinished_memory_state_ID | licor-custom; sable-oxygen |
| c_carriers | pot_drainage; condemned_pot; fallen_leaves; sleeve_waste; carton_waste; cleaning_effluent | Maintain held-carrier current wet kg separately from goods counts: K_predicted_close=K_open+K_condemn+K_generated+K_returned+K_statechange-K_gross_dispatch-K_sample_exit-K_confirmed_missing. Determine K_statechange without using pool closure residual: tag each actual retained portion p and divide its history into retention segments v with no physical addition, removal or sampling between independently recorded endpoints. On a calibrated portion balance measure net wet k_start_p_v and k_end_p_v with actual tare, timestamps, state, position and uninterrupted custody evidence; Delta_k_p_v=k_end_p_v-k_start_p_v. K_statechange=sum Delta_k_p_v over the actual portions/segments, once. Any watering, added carrier, spill recovery, sample, return or dispatch ends a segment immediately before the event; independently weigh the event addition/removal on its own container/consignment balance and start the resulting retained portion after the event. Never span that event with a state-change difference as well. Each independently measured event_add_kg belongs to exactly one of K_condemn/K_generated/K_returned; each physical event_remove_kg belongs to exactly one of K_gross_dispatch/K_sample_exit. Confirmed missing is a separate documented actual missing portion with traceable same-state quantity/uncertainty; an unavailable current-state quantity is incomplete, not a fabricated weighed exit. Record event_class and reject overlapping event assignments. Sampling destroys/removes only its measured actual sample kg once; a sacrificed whole original already entered K_condemn/F once and never exits goods again. Use actual split/merge lineage to keep portions disjoint; an unobserved custody gap or unmatched endpoint is incomplete, not measured state change or confirmed missing. At close independently inventory and reweigh the retained population using a separate check balance/measurement IDs and operator; do not construct K_observed_close by copying the endpoint sums that defined Delta_k. R_K=K_observed_close-K_predicted_close: positive unexplained surplus, negative unexplained shortage. Neither R_K nor a reverse calculation from it may define K_statechange or a physical waste movement. Current wet changes are measured physical state QA, not inferred evaporation/emission, dry matter or a change in frozen original W. No dry-matter claim is made. Keep all gross dispatch and actual physical returns for QA. U is unique same-state net carrier kg finally completely treated by the matching actual receiver; receipt-only, rejection and partial treatment do not obtain full-treatment U. Apply c_clean to cleaning carrier target portions only once; dedicated plant carriers remain direct. Preserve failed/return transport, handling and partial processing, with new atomic card/map for changed/segregated state before completeness. Direct net dispatch kg never subtracts retained/reused stock or composition again; contained water/nutrient/substrate/pot polymer is not a second emission. | carrier_ID; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; consignment_ID; attempt_ID; return_ID; state; receiver_ID; treatment_complete; K_open; K_condemn; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; source_ID; q_direct_h; q_shared; a_h; Q; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | K_statechange; R_K; Drain_U_h; Pot_U_h; Leaf_U_h; sleeve_U_h; carton_U_h; Clean_U_h | jrc-retail |
| c_energy | electricity | Partition source meter kWh into disjoint actual activity, idle/fixed device and facility pools using interval submeters/logger data; reconcile sum to the parent only when parent includes those circuits. q_h=q_direct_h+q_shared*a_h per a_direct. Device/checkout/heater/camera/router/lighting shared pools use measured reserved device-seconds across all beneficiaries/empty reservations; building-area fixed supply uses served m2*hours. Never add unlike drivers. Keep open/closed/maintenance/failed intervals. E_h=sum already-attributed source kWh; electricity numerator MJ=3.6*E_h. No second subtraction of an independent meter or multiplication of all-event kWh by the same share. | source_ID; interval_ID; parent_scope; meter_kWh; activity_kWh; idle_fixed_kWh; facility_kWh; device_reserved_seconds; served_area_m2; duration_h; q_direct_h; q_shared; a_h; Q | E_h; electricity MJ | jrc-retail |
| c_material | sleeve; carton; sleeve_waste; carton_waste | For every sleeve/carton source lot s retain measured original reference kg m0_s, complete dispatch manufacturing W_s and independent inbound I_s. Initialize each source_portion_ID with its measured original reference kg before storage; current wet kg is a separate QA quantity. Preserve that frozen reference through use/return/transfer; any later split requires a traceable original-reference portion partition, never an arbitrary current-wet-mass division. Maintain two independent ledgers. Physical reference ledger: observed_accounted_s=cumulative_final_exports_ref_kg_s+exclusive_current_states_ref_kg_s+confirmed_missing_ref_kg_s, where current never-used/used/in-transit/held-waste states are disjoint, and actual state transitions replace the old state. baseline_adjustment_ref_kg_s is only a signed primary-record correction of original m0 (positive reduces the recorded original baseline); physical returns/exports, first use and confirmed missing cannot also be baseline adjustments. available_ref_s=m0_s-baseline_adjustment_ref_kg_s. R_source_s=observed_accounted_s-available_ref_s: positive observed surplus, negative unexplained shortage. Report R_source separately; equivalently observed_accounted_s=available_ref_s+R_source_s. Never add R_source to the observed side to force closure, count it as physical flow or use it for ownership. Manufacturing/inbound ownership ledger: each original portion can have only one first-use event OR mutually exclusive pre-first-use loss/condemnation event; G_s_h=sum measured original-reference portion kg assigned at those events to beneficiary h. Direct measured subdivision has priority; for a genuinely shared event assign only its shared remainder once as q_shared*reserved_reference_kg_h/all_beneficiary_reserved_reference_kg, with every unused/failed reservation retained and a positive known full denominator. G_s=sum all G_s_h; remaining_unassigned_ref_s=available_ref_s-G_s, reconciled to actual unassigned original portions and continuing named owners, not used to hide R_source. Already-first-used portions later lost remain in their original G record; do not add them again as unassigned missing or pre-use loss. Confirmed missing before first use gets one documented pre-use event with actual owner; an unknown owner remains unassigned/incomplete. Never-used physical return/transfer carries its unassigned W/I reference to the named owner. Reused packaging never repeats first use. The current corrected W_s/I_s vector scope must be exactly available_ref_s original-reference kg, with known positive denominator; manufacturing and inbound for h are (G_s_h/available_ref_s)*W_s and (G_s_h/available_ref_s)*I_s exactly once. With no correction available_ref_s=m0_s. A primary correction replaces the original-reference portion quantities, every affected G record, source-vector/denominator version and historical owner record together; never change only the denominator to hide R_source. Physical exports/current states are not added to G a second time. Current wet carton waste kg is not original dispatch reference kg or another manufacturing quantity. | source_lot_ID; m0_s; W_s; I_s; source_portion_ID; portion_original_reference_kg; original_reference_partition_ID; event_ID; first_use_or_preuse_loss; measured_withdrawal_kg; reserved_reference_kg_h; all_beneficiary_reserved_reference_kg; q_direct_h; q_shared; cumulative_final_exports_ref_kg_s; exclusive_current_states_ref_kg_s; confirmed_missing_ref_kg_s; baseline_adjustment_ref_kg_s; baseline_correction_evidence_ID; observed_accounted_s; available_ref_s; R_source_s; G_s_h; G_s; remaining_unassigned_ref_s; actual_unassigned_portions; continuing_owner_ID; source_ID; pool_ID; version; Q | sleeve_G; carton_G; G_s_h; remaining_unassigned_ref_s; R_source_s; original manufacturing and inbound ownership | jrc-retail |
| c_clean | cleaning_water; cleaning_effluent | For actual water-only cleaned pass c measure source inlet kg and whole effluent actual same-state net kg separately. Direct subdivision takes precedence; shared amounts q_h=q_direct_h+q_shared*(cleaned_m2_h/sum_all_cleaned_m2) for that exact pass/source. Include other beneficiaries and empty cleaned areas; zero/unknown full denominator is incomplete. Apply separately to supply and carrier; record original pass/carrier/source-owner map and state. Full physical gross movements remain QA; target-attributed D/R/U portions are not reallocated or stock-corrected. Drainage and cleaning effluent may share a drain only with measured disjoint carrier portions; unknown portions prevent completeness. | pass_ID; source_ID; carrier_ID; state; inlet_kg; whole_effluent_kg; q_direct_h; q_shared; cleaned_m2_h; all_cleaned_m2; D_h; R_h; U_h; source_owner_map; Q | CleanWater_h; Clean_U_h | jrc-retail |
| c_digital | payment; network; video_storage; administration | Payment/admin use unique actual attempts/batches including failed/refunded/idle-required activity: direct subdivision first, then actual within-event line-processing seconds_h/all_processing_seconds shares summing1 across every basket/SKU. Pay_h is authorization-count equivalent; Admin_h is source processing seconds. Net_h uses unique provider connection-hours times endpoint_seconds_h/all_endpoint_seconds, including empty/failed reservations. For each original capture c, freeze a complete disjoint space/time map at capture: b_c_h=sum_z(capture_area_c_z_h_m2*capture_interval_c_z_s)/sum_all_h_z(capture_area_c_z_h_m2*capture_interval_c_z_s). Include every actually observed beneficiary, other source and empty reservation zone/time; overlapping footprints are subdivided into disjoint actual zone-time cells, never counted twice, and unknown cells remain named unresolved/incomplete, not removed from the denominator. Retain actual full FOV map and all_area_time_c_m2s as this complete denominator; zero/unknown denominator is incomplete. Local camera/encoding electricity and camera life-cycle provision remain their own sources. Any additional external capture-production source e must be proven stage-disjoint and have its actual original source unit u_e, original measured denominator D_cap_e in u_e and either normalized exchange vector z_cap_e_j per u_e or original raw vector N_cap_e_j. Normalized mode restores N_cap_e_j=z_cap_e_j*D_cap_e; raw mode keeps the original N_cap_e_j without another D multiplication. Measure n_capture_e_c in that same actual provider unit for each unique capture c (actual frame counts, actual recorded seconds or actual provider-defined whole-capture count must match the one evidenced contract unit, not a modeller choice/conversion). N_capture_e_c_j=N_cap_e_j*(n_capture_e_c/D_cap_e); Capture_raw_h_j=sum_e_c N_capture_e_c_j*b_c_h. Record the actual n/D source allocation, all captures and exact stage IDs; no capture production is calculated from later storage bytes or storage totals. If such an actual external source exists, add its concrete provider-unit-matched atomic capture-production card/protocol before completeness; network/storage alone cannot silently contain it. For storage, byte_time_c=actual_bytes_c*actual_retained_hours_c. Keep production source e distinct from storage source v. Direct normalized storage mode uses z_store_v_j*byte_time_c in the actual compatible provider unit and then b_c_h; aggregate raw storage mode uses N_store_v_j*(byte_time_c/all_provider_byte_time_v) and then b_c_h. These are exclusive modes; restore a normalized aggregate to its original raw numerator once before the raw mode, never multiply an already raw vector by its denominator. Already exact capture attribution skips only the capture share; only proved exact original owner/pool attribution skips b_c_h. Store_h=sum actual byte_time_c*b_c_h is the matching raw attributable storage activity. Future retention never changes original capture production or frozen b. Byte=8bit; GB=10^9byte; GiB=2^30byte, with actual provider unit conversion retained. Undecomposed capture/storage scopes, unknown n_capture unit/quantity, full map denominator or provider stages are incomplete. All raw numerators remain unnormalized until c_modules final Q. | attempt_ID; batch_ID; source_ID; processing_seconds_h; all_processing_seconds; provider_connection_h; endpoint_seconds_h; all_endpoint_seconds; capture_ID; capture_zone_time_ID; capture_area_c_z_h_m2; capture_interval_c_z_s; all_area_time_c_m2s; frozen_capture_map; unresolved_zone_time_cells; b_c_h; capture_provider_source_ID; capture_stage_ID; u_e; D_cap_e; z_cap_e_j; N_cap_e_j; capture_vector_mode; n_capture_e_c; capture_quantity_evidence_ID; N_capture_e_c_j; Capture_raw_h_j; actual_bytes_c; actual_retained_hours_c; byte_time_c; storage_provider_source_ID; storage_stage_ID; storage_vector_mode; z_store_v_j; N_store_v_j; all_provider_byte_time_v; provider_unit; attribution_level; original_owner; pool_ID; version; Q | Pay_h; Net_h; Store_h; Admin_h; Capture_raw_h_j | jrc-retail |
| c_transport | loaded_transport; empty_transport; idle_transport | Keep provider normalization, actual event activity and three attribution layers separate. For source e/mode m record actual provider unit U_m, original actual activity denominator D_e in U_m and normalized vector z_e_j per U_m or raw original N_source_e_j. Normalized mode restores N_source_e_j=z_e_j*D_e; raw mode retains N_source_e_j. For actual event/segment r use N_event_e_m_j=N_source_e_j*(A_r_m/D_e), never multiply raw and normalized vectors together. Loaded A_r_L=(gross_all_payload_r_kg/1000)*loaded_distance_r_km in t*km; each actual gross consignment includes its transport packaging once. This loaded row requires proved mass-proportional provider/actual kg-binding eligibility; an actual m3-binding route without that evidence requires a matching reviewed capacity-activity card before completeness, not this mass allocation by default. Loaded consignment share a_r_L_c=gross_payload_r_c_kg/gross_all_payload_r_kg. Empty A_r_E=actual_empty_distance_r_km in vehicle*km and a_r_E_c=(reserved_capacity_r_c_B*causal_empty_distance_r_c_km)/sum_all_c(reserved_capacity_r_c_B*causal_empty_distance_r_c_km). Powered stationary A_r_I=actual_powered_idle_r_h in vehicle*h and a_r_I_c=(reserved_capacity_r_c_B*causal_idle_r_c_h)/sum_all_c(reserved_capacity_r_c_B*causal_idle_r_c_h). B is the single evidenced binding kg or m3 reservation unit for that empty/idle segment; freeze actual causal reservations before departure, including failed/unused/empty reservations. Never reuse loaded payload shares for empty/idle. All three full denominators must be known/positive; zero tkm does not erase empty/idle activity. The source-within-consignment layer is s_r_m_c_s=q_source_r_m_c_s_B/q_all_sources_r_m_c_B. For loaded B=kg and q is actual same-state measured gross source-carrier kg at loading; for empty/idle B is that segment binding reservation unit and q is the frozen source-specific reserved capacity. Measure/record every actual source component, packaging/asset and unresolved portion once in that same unit; denominator covers the whole consignment reservation/carrier, not only known portions. Original plant W identity and original reference kg are not replaced by this current carrier/space quantity. Final-owner layer o_r_s_h has fixed stage-specific definitions: original goods inbound to the retail receiving gate uses F_s*indicator(h=original_pool_s) for RETAIL, with S inbound retained only for separately declared success goods; original material supply uses G_s_h/available_ref_s from the same current corrected c_material source scope, never its current waste kg; a directly identified subsequent retail custody/return/waste event uses indicator(h=original_event_pool_s), regardless of S/F/T/O manufacture ownership. A genuinely shared subsequent event uses independently measured source-specific reserved_capacity_time_s_h/sum_all_h reserved_capacity_time_s_h in the same B*time unit with all beneficiaries/failed reservations. Unknown stage/owner/source quantities or denominators are incomplete, with no renormalization of known shares. Non-asset raw owner numerator N_r_s_h_j=N_event_e_m_j*a_r_m_c*s_r_m_c_s*o_r_s_h. A documented already-attributed provider consignment amount starts after a only; an exact original-source amount starts after a and s only; only proved exact original owner/pool/version starts after all three. Each skipped layer must name the corresponding quantity/source/recipient scope; IDs alone are not proof. For acquisition/maintenance/retirement carriage of asset A stop at N_to_asset_A_j=sum N_event_e_m_j*a_r_m_c*s_r_m_c_A with NO lifetime f here. Insert that event exactly once into the matching complete V_A freight stage and let a_asset apply its all-history f and replacements once. Such asset-stage records are not also independent final loaded/empty/idle foreground burdens; when a complete provider V_A already includes the event keep only that original source. Load_h/Empty_h/Idle_h sum the corresponding non-asset A_r_m*a*s*o once; asset transport remains inside asset provision. W dispatch manufacture and inbound I are disjoint; I_F remains mandatory. All actual failed/return/partial-treatment transport remains measured, and complete-provider inclusion suppresses only the proved overlapping actual segment/mode/stage. | segment_ID; source_ID; mode_m; U_m; D_e; z_e_j; N_source_e_j; provider_vector_mode; N_event_e_m_j; A_r_m; gross_all_payload_r_kg; gross_payload_r_c_kg; loaded_distance_r_km; loaded_mass_proportional_eligibility; actual_empty_distance_r_km; actual_powered_idle_r_h; capacity_unit_B; capacity_eligibility; consignment_ID; reserved_capacity_r_c_B; causal_empty_distance_r_c_km; causal_idle_r_c_h; all_mode_reservation_denominator; a_r_m_c; q_source_r_m_c_s_B; q_all_sources_r_m_c_B; source_portion_ID; source_quantity_measurement_ID; s_r_m_c_s; owner_stage; F_s; original_pool_s; original_event_pool_s; G_s_h; m0_s; reserved_capacity_time_s_h; all_reserved_capacity_time_s; o_r_s_h; attribution_level; prior_attribution_quantity_scope; asset_ID; N_to_asset_A_j; V_A_freight_source_ID; original_owner; pool_ID; version; Q; available_ref_s; provider_stage_scope; provider_stage_ID; external_vector_ID; source_scope; stage_ID | Load_h; Empty_h; Idle_h; I_F; N_to_asset_A_j | jrc-retail |
| c_modules | all inventory rows | Keep source identities/stages/events/asset/time/property/unit disjoint, not merely different provider IDs. Obtain W at dispatch and separate I for F; sleeve/carton original W/I; complete object vectors for all named assets including full BOM/maintenance/freight/EOL; actual payment/network/admin/storage and any capture service; matching loaded/empty/idle providers; complete same-state waste treatment. For each normalized external vector z_e with original actual denominator D_e restore raw numerator N_e=z_e*D_e; raw numerator sources remain raw. Attribute by fixed c_original/c_material/a_asset/c_digital/c_transport and carrier U rules exactly once with original source/owner/pool/version and explicit attribution_level. Expand only actual matching atomic exchange identities/property/unit/medium into row-key numerators. RETAIL_j=(core_raw_j+sum disjoint attributed external_N_e_j)/Q, combining only identical compatible j; no raw-plus-normalized addition, unit mixing or second F. Core_raw includes every authored actual numerator including failed_original expansion W_F once and electricity; do not add W_F twice through another module. Success W_S/I_S is absent from RETAIL. Define the merchandise-only background SUCCESS_GOODS_ONLY_j=(W_S_j+I_S_j)/Q; it contains no RETAIL service. The final augmented bundle is RETAIL_PLUS_GOODS_j=RETAIL_j+SUCCESS_GOODS_ONLY_j. Use either RETAIL plus that merchandise-only background once OR the already augmented RETAIL_PLUS_GOODS bundle once; never add RETAIL again to the bundle. These names do not create a second goods-production or retail event. Missing exact component split, provider scopes, treatment, capital, imported-vector denominators or extra actual exchanges requires concrete new atomic cards/protocols and bilingual sync before completeness, not modeller discretion. | core_raw_j; z_e; D_e; N_e; source_ID; event_ID; asset_ID; property; unit; medium; attribution_level; original_owner; pool_ID; version; W_F; I_F; W_S; I_S; Q | RETAIL_j; SUCCESS_GOODS_ONLY_j; RETAIL_PLUS_GOODS_j | jrc-retail |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | Each bound UUID must have retained official original response, matching exact SHA-256 receipt, observed state, exact bilingual names, actual type/property/unit/compartment and source-scope match. Unbound identities require row-specific resolution before dataset exchange binding; no search hit or external label becomes a Tiangong UUID. | Official direct-read evidence and independent field match. |
| q_measure | all inventory rows | Raw records carry time/site/pool/source/event/operator/instrument IDs, actual units, calibration and uncertainty. Retain all observed intervals and original replacements. Unknown is not0; no numeric factor/range in this PCR is a field default or compliance limit. Every one of the twelve Required qualifiers must be recorded in dataset metadata, process notes, reference comment, product description or equivalent fields. Any missing/unresolved qualifier prevents a complete data package. | Calibration certificates, raw exports, full-period ledgers and signed reconciliation.; twelve-item qualifier-to-field evidence map |
| q_biology | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | Instrument primary sources support physical gas-exchange principles, not validated cultivar-specific rates or this entire room source model. Independent scientific validation of actual whole-pot chambers and exterior identifiability/recovery is mandatory before using measured exterior elementary flows; no stock residual substitutes for it. | Full plant/substrate/pot inclusion, method/raw/calibration/holdout results with uncertainty and actual direction/media review. |
| q_close | all inventory rows | Require separate signed count and current-wet-carrier reconciliations under c_events/c_carriers; observed-minus-predicted residual signs stay identical. Known missing is explicit, not fictional waste dispatch. Keep destructive samples, state changes and original W ownership separate. | Count/kg ledgers with physical/event IDs, state-change measurements and continuing owner records. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | all inventory rows | Reject wrong cultivar/configuration/channel or unproved care/plant absence gates. Complete all corresponding raw protocols and exact row links before data production. | un-62212; rhs-care |
| v_q | all inventory rows | Require final Q>0 and normalize every attributed raw exchange once by the same Q. Entirely zero-output pools remain disclosed unnormalizable; no excluding failed cohorts. Physical custody and F upstream responsibility cannot overwrite each other. | jrc-retail |
| v_science | all inventory rows | Finite parser/measurement checks and aligned translation do not approve methodology or field science. Unknown exterior fate, unsupported provider stages, unexplained residuals, unbound dataset identities or incomplete asset history prevent complete dataset claims. | licor-custom |
| v_sync | all inventory rows | Synchronize all mandatory supported rules, raw fields, calculation inputs, process-scoped protocols and affected actual row IDs in both languages and regenerate projection normally. Add any actual extra exchange before completeness; never hand-edit structured output. | jrc-retail |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Incremental RETAIL for the exact admitted route; SUCCESS_GOODS_ONLY is merchandise background without RETAIL; RETAIL_PLUS_GOODS is the already augmented bundle and must not receive RETAIL again. |
| allowed_use | Qualified source-bound homogeneous site-period data after complete collection, science and provider expansion |
| excluded_use | All-flower retail averages; plant manufacturing substitute; automatic taxonomy/UUID/scientific approval; complete data claims with gaps |
| required_metadata | Required qualifiers; original source/pool/version; gates; Q; S/F/T/O; actual source scopes and module denominators |
| required_quality_disclosure | Unbound identities; field and supplier gaps; science validation/uncertainty; all residuals; zero-Q cohorts; stage deduplication and full asset history |
| update_trigger | Actual SKU/BOM/state/route/care/provider change, late return, source correction, asset lifetime change or new scientific evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-62212 | official_guidance | UNSD CPC3.0 62212; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62212 | 0193/0196 scope only; retrieved 2026-10-30 |
| un-622 | official_guidance | UNSD CPC3.0 622; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | Specialized narrow assortment and often assisted route; retrieved 2026-10-30 |
| palm-product | official_guidance | The Palm Centre, Spathiphyllum Sweet Chico SPW-1; https://palmcentre.co.uk/products/indoor-plants/aroids/spathiphyllum-sweet-chico/ | Retailer primary specification example 13cm original pot; not field stock/BOM/LCI; conflicting Sweet Rocco paragraph excluded; retrieved 2026-10-30 |
| palm-contact | official_guidance | The Palm Centre, Contact; https://palmcentre.co.uk/contact/ | Physical nursery and separate online-order contacts; no exact-SKU branch transaction claim; retrieved 2026-10-30 |
| palm-instore | official_guidance | The Palm Centre, Items available in store only; https://palmcentre.co.uk/our-nursery/in-store-only/ | Primary physical-store assistance route evidence for specimens; exact target SKU route requires field evidence; retrieved 2026-11-01 |
| rhs-chico | extension_guidance | RHS, Spathiphyllum Sweet Chico; https://www.rhs.org.uk/plants/147540/spathiphyllum-sweet-chico/details | Living cultivar, indirect-light and watering/feeding context; not measured rates or fixed site conditions; retrieved 2026-10-30 |
| rhs-care | extension_guidance | RHS, How to grow peace lilies; https://www.rhs.org.uk/plants/peace-lilies/how-to-grow-peace-lilies | Watering, drainage, humidity and feeding applicability; no zero physiology or default water factor; retrieved 2026-10-30 |
| licor-custom | method_factor | LI-COR, Jason Hupp, Using Custom Chambers with the LI-6800 (2022); https://www.licor.com/support/LI-6800/topics/chamber-custom-note.html | Flow-through CO2/H2O principles, whole enclosure design, sorption/condensation/lag/precision risks; PCR source-to-room methods are explicit author design requiring independent validation, not instrument endorsement; retrieved 2026-10-30 |
| sable-oxygen | method_factor | Sable Systems International, PA-10 Oxygen Analyzer; https://www.sablesys.com/wp-content/uploads/PA-10.pdf | Paramagnetic O2 detection principle only; actual whole-pot validation/accuracy is required, no advertised plant rate; retrieved 2026-11-01 |
| jrc-retail | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector, EUR25998EN (2013); https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Retail energy, water, transport, material and waste process completeness; no benchmark inventory defaults. Allocation/lifetime formulas are explicit PCR design implemented with foreground evidence. |
| rhs-peace-lily-class | extension_guidance | RHS, How to grow peace lilies; https://www.rhs.org.uk/plants/peace-lilies/how-to-grow-peace-lilies; accessed 2026-12-01 | Genus-level horticultural context; actual cultivar, pot, care and whole-pot/exterior measurements remain specific to each source; no gas-exchange rate or removal-factor default. |
