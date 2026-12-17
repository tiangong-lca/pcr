---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-seaweeds-and-other-algae-fresh-frozen-or-dried-whether-or-not-ground-unfit-for-h-4d354344
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Farmed seaweeds and other algae, fresh, frozen or dried, whether or not ground, unfit for human consumption

## 1. Scope and Applicability

This category covers farmed macroalgal and microalgal whole biomass released fresh, frozen or dried, whole or ground, documented as unfit for human consumption at the gate. It applies across brands, scales and equipment models. A feed, technical or energy destination alone does not establish unfitness: declare actual lot specifications, quality decisions and market restrictions. This is a biomass supply method, not a food/feed safety certification.

Exclude wild or beach-cast harvest, human-food-suitable algae, extraction of agar/alginate/carrageenan or isolated oils/pigments/protein, compound feed, formulated fertilizer, cosmetics, fuel conversion and intentional ocean sinking. Drying and grinding retain whole-biomass identity; extraction and chemical conversion do not. Propagation, marine or land-based culture, concentration and conditioning follow the actual route, not a common recipe. Heterotrophic/mixotrophic routes require actual substrates, aeration and reactors. Sources: `fao-seaweed-2003`; `fao-other-uses-2003`; `doe-algal-production`; `doe-algal-logistics`; `osu-algal-biomass-2015`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-seaweeds-and-other-algae-fresh-frozen-or-dried-whether-or-not-ground-unfit-for-h-4d354344 |
| classification_refs | CPC 3.0 04934 |
| covered_products | Documented farmed non-food whole algae; fresh/frozen/dried and optionally ground |
| excluded_products | Wild harvest; food-suitable algae; extracts; formulated or converted products |
| representative_product | One declared species/strain lot at producer gate; actual state and non-food status required |
| production_route | Actual nursery and marine rope/raft/bottom culture, land tank/pond/attached growth/photobioreactor or verified heterotrophic route |
| market_state | Fresh drained tissue, frozen tissue or dried whole/ground biomass with measured moisture and dry solids |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply specified farmed non-food biomass; no common feed, fertilizer or energy service equivalence asserted |
| How much | 1 kg |
| How well | Declared species/strain, farmed origin, non-food lot status, state, moisture, dry solids, ash/salt and ground particle size |
| How long or cycle | One complete campaign and first release; disclose included storage duration |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Farmed non-food algal biomass |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | species/strain; farmed origin/site; macroalga/microalga; trophic/farm/reactor route; campaign; actual unfit-for-human-consumption decision and destination; fresh/frozen/dried; whole/ground; drainage/thaw/ice basis; wet-basis moisture; dry solids; ash/salt; gate; storage time; supplier boundary; allocation |

For every state use the first accepted net supplied kg under the specified drainage or thaw protocol. Exclude packaging, added ice, free liquid, separated drip and excess dilution. Keep intrinsic tissue water and native salts. For microalgal paste include separately measured non-free carrier water retained to the buyer specification exactly once. A tissue-only denominator is invalid. Missing acceptance or applicable carrier evidence blocks normalization. Report dry solids and tissue separately as supplementary quantities. The product UUID remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Inventory and protocol aggregation use per 1 kg reference flow in the same declared released state; measure net campaign release under cp_release. For every state use the first accepted net supplied kg under the specified drainage or thaw protocol. Exclude packaging, added ice, free liquid, separated drip and excess dilution. Keep intrinsic tissue water and native salts. For microalgal paste include separately measured non-free carrier water retained to the buyer specification exactly once. A tissue-only denominator is invalid. Missing acceptance or applicable carrier evidence blocks normalization. |
| dry_solids | reference and stage mass | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure representative paired wet mass and dry-solids fraction; dry solids = net mass times dry-solids fraction. No generic wet/dry conversion factor. Use the accepted paste sample with its retained water. Match the supplier moisture, ash and salt basis or require paired measured conversion. |
| energy_units | native AC electricity and purchased heat | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh; MJ | Preserve metered units. The native AC and purchased-heat flows express energy via their NCV property and verified energy unit chain; only energy identity is adopted, not a fuel factor. Exact conversion 1 kWh = 3.6 MJ does not convert fuel mass; fuel energy requires actual composition and calorific basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual seed/culture establishment and supplier inputs retaining upstream burdens, plus actual installed assets |
| starting_condition_role | foreground_starting_condition |
| product_classification_scope | CPC 04934 context conditional on actual farmed origin and unfit-for-human-consumption status |
| recursive_input_rule | Purchased seed or same-category biomass retains supplier burdens; match internal seed/recirculation transfers and cancel only at consolidation; no burden-free crop or infinite recursion |
| upstream_dataset_requirement | Match identity, chemistry, concentration, state, technology, date, geography, carbon origin, electricity and treatment boundary |
| disclosure | Lot; route; water/carbon sources; assets; output mass/solids; failures; stocks; allocations; residual treatment and exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_complete | actual route | Include actual propagation, farm construction share, cultivation, harvest/concentration, conditioning, packaging and first release with full supplier inputs; missing upstream chains are incomplete, never zero. | fao-seaweed-2003; doe-algal-production; doe-algal-logistics |
| b_atomic | all exchanges | Activate conditional rows from actual route evidence. Listed salts are not a recipe or full formulation. Add each actual silicate, ammonium salt, vitamin, trace metal, cleaning/disinfection agent, filter, fuel, refrigerant, transport mode and asset as one specific row. Count purchased whole preparations once with composition subledger, never again as their constituent inputs. | osu-algal-biomass-2015 |
| b_assets | capital and maintenance | Include actual buildings, nursery, ropes/moorings, tanks/ponds/reactors, pumps, harvesting, drying and freezing assets, installation, replacement, maintenance and end treatment by documented lifetime throughput or justified service share. Add actual unlisted articles individually; no unsupported capital cutoff or whole-article/component double count. |  |
| b_stocks | campaign and gate | Count first new release once; opening/closing seed, WIP and finished stock keep inherited burdens. Failed and zero-output batches remain in campaign totals; never divide an isolated zero-output batch. Storage, dispatch and reinspection do not produce new biomass. Trace returns, re-drying, milling and repacking across periods to the first release. Reconcile the original net accepted quantity for losses or grade changes. Reverse displaced credits before transferring inherited burdens to a new grade. Record extra energy, water, film, boxes, liners, rejects and treatment once against the benefiting lot. Never count a re-release twice. Carry corrections back to the original campaign without dividing by zero. |  |
| b_carbon | carbon and credits | Supplied CO2 is technosphere input; product carbon is a measured balance attribute. Growth, dissolved inorganic-carbon uptake, nutrient removal, waste diversion and gate carbon retention do not prove atmospheric removal. Any elementary uptake needs supported origin, actual air/water compartment and a complete balance; no default sequestration, avoided-product or nutrient credit. Disclose later release/permanence separately. | ghg-product-2011 |
| b_residual | waste and emissions | Record residuals at generating stage and actual transport/treatment to a stated terminal boundary; collecting them under release does not relocate their origin. Separate external treatment waste from final direct elementary discharges. On-site fuel/biological emissions are species/compartment-specific; do not repeat upstream emissions already in a purchased background service. Internal recycling gives no avoided-burden credit. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| propagation | Seedstock and nursery | conditional | Actual seed/inoculum production or purchase | foreground_production | per 1 kg reference flow |
| cultivation | Cultivation and maintenance | required | Actual marine macroalga or land-based route | foreground_production | per 1 kg reference flow |
| harvesting | Harvesting and concentration | required | Actual harvest and concentration | foreground_production | per 1 kg reference flow |
| conditioning | State conditioning | conditional | Actual washing, freezing, drying or grinding | foreground_production | per 1 kg reference flow |
| release | Release and residual accountability | required | All lots; waste and emission rows only if applicable | foreground_production | per 1 kg reference flow |

Maintain two separate ledgers. First reconcile unallocated physical inputs, outputs, stock changes, losses, wet mass, dry solids and water for each lot and stage using the stage-specific transfer and water protocols. Preserve paired internal transfers at identical mass, state and sampling basis; burden-allocation fractions must never change their physical masses. Then create a separate burden-attribution view for shared external inputs and services. Normalize the reconciled physical view and attributed burden view once to the same net first released product kg; do not normalize stage transfers again at every downstream step. Cancel only matching internal transfer pairs when consolidating connected foreground stages. A fresh bypass consumes its measured harvest-output share directly at release; shares sent to conditioning and bypass sum to the measured harvest output after stocks/losses, not two complete copies. Where no on-site propagation occurs, propagation represents the documented purchased-seed receiving/provisioning step, retaining the supplier nursery burden. Missing starting propagules and all other actual inputs still require separate specific rows. Separate final-release accounts for different states: a reference dataset uses only its selected declared state as the final denominator. Other fresh/frozen/dried branches remain separately recorded physical co-products with justified burden attribution, never a pooled wet/dry reference output. Conditional absence requires evidence. No category quantity range is established.

### Stage transfer connections

| transfer_id | source_row_id | receiver_row_id | Activation and reconciliation |
| --- | --- | --- | --- |
| t_seed_macro | macro_seed_out | macro_seed_in | Same recorded lot/state/solids; actual destination shares only |
| t_seed_micro | micro_seed_out | micro_seed_in | Same recorded lot/state/solids; actual destination shares only |
| t_crop_macro | macro_crop_out | macro_crop_in | Same recorded lot/state/solids; actual destination shares only |
| t_crop_micro | micro_crop_out | micro_crop_in | Same recorded lot/state/solids; actual destination shares only |
| t_harvest_macro | macro_harvest_out | macro_condition_in; macro_bypass_in | Same recorded lot/state/solids; actual destination shares only |
| t_harvest_micro | micro_harvest_out | micro_condition_in; micro_bypass_in | Same recorded lot/state/solids; actual destination shares only |
| t_condition_macro | macro_condition_out | macro_release_in | Same recorded lot/state/solids; actual destination shares only |
| t_condition_micro | micro_condition_out | micro_release_in | Same recorded lot/state/solids; actual destination shares only |

### Process: Seedstock and nursery (`propagation`)

#### Inputs

##### Product flows

###### Farmed seaweed vegetative seedstock (`macro_seed`)

Only actual purchased vegetative macroalgal seed; declare species, supplied moisture and nursery burden. Internal retained seed is a paired transfer, not another purchase.

- Selected flow: Farmed seaweed vegetative seedstock
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_propagation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_propagation`
- Sources: `fao-seaweed-2003`

###### Microalgal inoculum (`micro_seed`)

Only actual purchased inoculum; declare strain, solids and carrier. On-site inoculum has its own water, energy and chemical exchanges.

- Selected flow: Microalgal inoculum
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_propagation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_propagation`
- Sources: `osu-algal-biomass-2015`

###### Electricity, alternating current (`nursery_power`)

Only actual nursery pumping, temperature control, aeration, sterilization and artificial illumination; reconcile end-use meters to the main meter.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_propagation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_propagation`
- Sources: `fao-seaweed-2003`; `osu-algal-biomass-2015`

###### Freshwater (`nursery_water`)

The selected identity is natural freshwater supplied as a product; treated/deionized or differently specified supply requires its own matched row/provider. Only purchased nursery freshwater; direct abstraction is a distinct elementary input. Nursery seawater uses the seawater intake row with a nursery subledger. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

- Selected flow: Freshwater `3842fefe-c0b0-4181-a247-bb3aa8daab4f`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use cp_exchange_propagation to reconcile stock and losses. Divide attributed plant output (kg) by accepted net campaign release kg once. If a delivered provider covers that output, substitute its documented delivery basis. Use actual site water in the physical balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_propagation`
- Sources:

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Provisioned farmed macroalgal seedstock (`macro_seed_out`)

Actual macroalgal seedstock delivered to cultivation, from on-site nursery or purchased receipt; retain its original upstream burden and actual stock change. Pair t_seed_macro with macro_seed_in using the same transfer record; physical amounts are unallocated.

- Selected flow: Provisioned farmed macroalgal seedstock
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_propagation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_propagation`
- Sources:

###### Provisioned microalgal inoculum suspension (`micro_seed_out`)

Actual microalgal inoculum delivered to cultivation; record suspension mass, cell solids and carrier water independently from macroalgal seed tissue. Pair t_seed_micro with micro_seed_in using the same transfer record; physical amounts are unallocated.

- Selected flow: Provisioned microalgal inoculum suspension
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_propagation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_propagation`
- Sources:

##### Waste flows

##### Elementary flows

###### water vapour (`propagation_water_vapour`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only actual evaporation from this stage, including drying when operated; quantify by measured water balance or justified monitoring. State stage, freshwater/seawater/carrier origin and air compartment. Do not treat water contained in a transferred product as evaporation.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_propagation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_propagation`
- Sources:

###### Liquid water returned to sea (`propagation_water_to_sea`)

Only actual final direct return from this stage to sea/coastal marine water; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to sea
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_propagation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_propagation`
- Sources:

###### Liquid water returned to river (`propagation_water_to_river`)

Only actual final direct return from this stage to river; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to river
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_propagation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_propagation`
- Sources:

### Process: Cultivation and maintenance (`cultivation`)

#### Inputs

##### Product flows

###### Provisioned farmed macroalgal seedstock (`macro_seed_in`)

Actual macroalgal seedstock delivered to cultivation, from on-site nursery or purchased receipt; retain its original upstream burden and actual stock change. Pair t_seed_macro with macro_seed_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Provisioned farmed macroalgal seedstock
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_cultivation`
- Sources:

###### Provisioned microalgal inoculum suspension (`micro_seed_in`)

Actual microalgal inoculum delivered to cultivation; record suspension mass, cell solids and carrier water independently from macroalgal seed tissue. Pair t_seed_micro with micro_seed_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Provisioned microalgal inoculum suspension
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_cultivation`
- Sources:

###### Electricity, alternating current (`culture_power`)

Only actual tank, pond, attached-growth or reactor pumps, mixing, aeration, temperature control and light; distinguish each end use. Do not presume artificial light or pumps on marine longlines.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `doe-algal-production`; `osu-algal-biomass-2015`

###### Diesel fuel (`farm_diesel`)

Only actual installation, visits, maintenance and retrieval fuel; purchased vessel services replace their included fuel, never add a second copy.

- Selected flow: Diesel fuel `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources:

###### Freshwater (`culture_water`)

The selected identity is natural freshwater supplied as a product, not a supply-distribution service; verify actual treatment and provider separately. Only actual purchased make-up freshwater; record supplier and treatment. Internal recirculation is not new freshwater. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

- Selected flow: Freshwater `3842fefe-c0b0-4181-a247-bb3aa8daab4f`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use cp_exchange_cultivation to reconcile stock and losses. Divide attributed plant output (kg) by accepted net campaign release kg once. If a delivered provider covers that output, substitute its documented delivery basis. Use actual site water in the physical balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `doe-algal-production`

###### Sodium nitrate, industrial product (`sodium_nitrate`)

This UUID is the solid industrial product. If a different as-supplied solution/preparation is purchased, add its own specific row rather than assigning the solid identity to the whole solution. Only if this actual supplied salt is used; record purity and concentration.

- Selected flow: Sodium nitrate, industrial product `0ed3a538-83f8-546f-8677-dd21a7cca03a`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Potassium dihydrogen phosphate (`phosphate_salt`)

Only if this exact salt is used; product mass is distinct from phosphorus mass.

- Selected flow: Potassium dihydrogen phosphate
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Magnesium Sulfate Heptahydrate (`magnesium_salt`)

This identity is the crystallized industrial heptahydrate; actual grade, purity and provider remain required and another hydrate/preparation requires its own row. Only this actual hydrate; different hydrates require separate rows.

- Selected flow: Magnesium Sulfate Heptahydrate `099ef12e-1a6c-4cfc-a320-fe42bd363a91`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Iron(II) sulfate heptahydrate (`iron_salt`)

Only this actual micronutrient salt; chelated iron is a different exchange.

- Selected flow: Iron(II) sulfate heptahydrate
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Sodium chloride (`culture_salt`)

Only purchased sodium chloride used to adjust salinity; native seawater salts remain constituents, not duplicated purchases.

- Selected flow: Sodium chloride
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Sodium bicarbonate (`bicarbonate`)

Only actual sodium bicarbonate from the native primary-production supply route, used for inorganic carbon or buffering. Record assay, supplied form, provider and carbon origin independently. A recovered/recycled or other actual route needs its own compatible atomic supply row; it must not use this primary-route UUID merely because the substance name matches.

- Selected flow: Sodium bicarbonate `4aef6625-223e-4097-8b0d-97eb9a3e1cb1`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Glucose (`glucose`)

Only actual glucose in a verified heterotrophic/mixotrophic route; other substrates require individually named rows and supplier burdens.

- Selected flow: Glucose `7c6f0597-0a8b-4677-abca-a5f59b1c012c`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Carbon dioxide, supplied gas (`supplied_co2`)

Only actual supplied CO2; declare fossil/biogenic/captured origin, purity, capture, compression and transport. A technosphere CO2 purchase is not atmospheric removal.

- Selected flow: Carbon dioxide, supplied gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `doe-algal-production`; `osu-algal-biomass-2015`

###### Compressed air (`compressed_air`)

Only purchased compressed air measured at documented delivery absolute pressure, temperature and humidity. Normal volume requires a separate basis and evidenced conversion. For onsite compression count actual compressor inputs instead.

- Selected flow: Compressed air
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` / m3
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources: `osu-algal-biomass-2015`

###### Polypropylene cultivation rope (`pp_rope`)

Only actual polypropylene rope; record replacement, storm loss and service life. Other rope polymers and seeded twine need specific rows.

- Selected flow: Polypropylene cultivation rope
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_assets_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets_cultivation`
- Sources: `fao-seaweed-2003`; `doe-algal-production`

###### High-density polyethylene cultivation float (`hdpe_float`)

Only actual HDPE float; lifetime service allocation applies to the whole article.

- Selected flow: High-density polyethylene cultivation float
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_assets_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets_cultivation`
- Sources: `fao-seaweed-2003`; `doe-algal-production`

###### Concrete mooring anchor (`concrete_anchor`)

Only actual concrete anchor; steel anchors and fittings are distinct rows. Include installation and end treatment.

- Selected flow: Concrete mooring anchor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_assets_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets_cultivation`
- Sources: `fao-seaweed-2003`; `doe-algal-production`

###### High-density polyethylene pond liner (`pond_liner`)

Only actual lined pond; record installed mass, lifetime and end treatment.

- Selected flow: High-density polyethylene pond liner
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_assets_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets_cultivation`
- Sources: `fao-seaweed-2003`; `doe-algal-production`

###### Glass photobioreactor tube (`reactor_tube`)

Only actual glass tube reactor; acrylic tubes, frames, pumps and tanks each require their own row where used.

- Selected flow: Glass photobioreactor tube
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_assets_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets_cultivation`
- Sources: `fao-seaweed-2003`; `doe-algal-production`

##### Waste flows

##### Elementary flows

###### sea water (`seawater_intake`)

Only physical seawater abstraction into controlled nursery/farm; record salinity, location and pumping. Ambient water surrounding sea ropes is not a fictitious pumped input.

- Selected flow: sea water `172a3db9-6556-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources:

###### Freshwater, natural resource (`freshwater_intake`)

Only direct natural abstraction, with river, lake or groundwater identity separately specified before use. Never duplicate purchased water abstraction.

- Selected flow: Freshwater, natural resource
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_cultivation; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_cultivation`
- Sources:

#### Outputs

##### Product flows

###### Farmed macroalgal crop tissue before harvest (`macro_crop_out`)

Only the actual macroalgal crop delivered to harvest; declare in-water/drained measurement and exclude ambient seawater that is not carried across the boundary. Pair t_crop_macro with macro_crop_in using the same transfer record; physical amounts are unallocated.

- Selected flow: Farmed macroalgal crop tissue before harvest
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_cultivation`
- Sources:

###### Cultivated microalgal broth (`micro_crop_out`)

Only actual culture broth delivered to harvesting; use measured broth mass and representative biomass solids, dissolved salts and carrier-water samples. Pair t_crop_micro with micro_crop_in using the same transfer record; physical amounts are unallocated.

- Selected flow: Cultivated microalgal broth
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_cultivation`
- Sources:

##### Waste flows

###### Discarded polypropylene cultivation rope (`spent_rope`)

Only actual discarded rope; distinguish collected disposal from uncollected loss to sea and quantify each fate without a recycling credit.

- Selected flow: Discarded polypropylene cultivation rope
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record the entire dated physical discard under cp_residual_cultivation. Record the lifetime service share of offsite treatment per 1 kg reference flow separately from physical mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual_cultivation`
- Sources:

##### Elementary flows

###### water vapour (`cultivation_water_vapour`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only actual evaporation from this stage, including drying when operated; quantify by measured water balance or justified monitoring. State stage, freshwater/seawater/carrier origin and air compartment. Do not treat water contained in a transferred product as evaporation.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_cultivation`
- Sources:

###### Liquid water returned to sea (`cultivation_water_to_sea`)

Only actual final direct return from this stage to sea/coastal marine water; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to sea
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_cultivation`
- Sources:

###### Liquid water returned to river (`cultivation_water_to_river`)

Only actual final direct return from this stage to river; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to river
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_cultivation; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_cultivation`
- Sources:

### Process: Harvesting and concentration (`harvesting`)

#### Inputs

##### Product flows

###### Farmed macroalgal crop tissue before harvest (`macro_crop_in`)

Only the actual macroalgal crop delivered to harvest; declare in-water/drained measurement and exclude ambient seawater that is not carried across the boundary. Pair t_crop_macro with macro_crop_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Farmed macroalgal crop tissue before harvest
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_harvesting; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_harvesting`
- Sources:

###### Cultivated microalgal broth (`micro_crop_in`)

Only actual culture broth delivered to harvesting; use measured broth mass and representative biomass solids, dissolved salts and carrier-water samples. Pair t_crop_micro with micro_crop_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Cultivated microalgal broth
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_harvesting; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_harvesting`
- Sources:

###### Electricity, alternating current (`harvest_power`)

Only actual harvest pumping, screening, filtration, centrifugation or pressing; distinguish primary harvest from secondary concentration.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_harvesting; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_harvesting`
- Sources: `doe-algal-logistics`

###### Diesel fuel (`harvest_diesel`)

Only actual harvesting vessel/engine fuel; reconcile farm logs and allocated empty return travel.

- Selected flow: Diesel fuel `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_harvesting; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_harvesting`
- Sources:

###### Iron(III) chloride solution (`coagulant`)

Only if this exact supplied coagulant is used; record solution assay and product acceptability/residual fate. Another coagulant is a separate specific row; no universal formulation.

- Selected flow: Iron(III) chloride solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_harvesting; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_harvesting`
- Sources:

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Harvested drained farmed macroalgal tissue (`macro_harvest_out`)

Record the entire measured harvest output of macroalgal tissue before its destination split. Match actual lot/state and wet/dry sampling basis; the conditioning and direct fresh-release shares, reconciled with stocks/losses, must sum to this output rather than each consume the whole quantity. Use the same transfer_id for actual receiving rows; physical mass is unallocated.

- Selected flow: Harvested drained farmed macroalgal tissue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_harvesting; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_harvesting`
- Sources:

###### Harvested concentrated microalgal biomass paste (`micro_harvest_out`)

Record the entire measured harvest output of microalgal biomass paste before its destination split. Match actual lot/state and wet/dry sampling basis; the conditioning and direct fresh-release shares, reconciled with stocks/losses, must sum to this output rather than each consume the whole quantity. Use the same transfer_id for actual receiving rows; physical mass is unallocated.

- Selected flow: Harvested concentrated microalgal biomass paste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_harvesting; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_harvesting`
- Sources:

##### Waste flows

###### Algal harvesting aqueous effluent (`harvest_effluent`)

Only actual liquor sent to treatment; collect solids, C/N/P, salinity and destination. Recycled liquor is an internal paired transfer, not new water or waste.

- Selected flow: Algal harvesting aqueous effluent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_residual_harvesting; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual_harvesting`
- Sources: `doe-algal-logistics`

##### Elementary flows

###### Liquid water returned to sea (`harvesting_water_to_sea`)

Only actual final direct return from this stage to sea/coastal marine water; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to sea
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_harvesting; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_harvesting`
- Sources:

###### Liquid water returned to river (`harvesting_water_to_river`)

Only actual final direct return from this stage to river; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to river
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_harvesting; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_harvesting`
- Sources:

### Process: State conditioning (`conditioning`)

#### Inputs

##### Product flows

###### Harvested drained farmed macroalgal tissue (`macro_condition_in`)

Only actual harvested macroalgal tissue sent to conditioning; report drainage and free-water separation. Split this output between conditioning and any fresh bypass by measured destination quantities. Pair t_harvest_macro with macro_harvest_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Harvested drained farmed macroalgal tissue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_conditioning`
- Sources:

###### Harvested concentrated microalgal biomass paste (`micro_condition_in`)

Only actual concentrated microalgal biomass sent to conditioning; record residual water and solids. Split this output by measured destination quantities, never count the full output once for each route. Pair t_harvest_micro with micro_harvest_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Harvested concentrated microalgal biomass paste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_conditioning`
- Sources:

###### Electricity, alternating current (`condition_power`)

Only actual washing, dewatering, freezing, cold storage, electric drying and grinding; separate end uses and duration.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_conditioning; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_conditioning`
- Sources:

###### Freshwater (`wash_water`)

Use this identity only for matching natural freshwater supply; actual other treatment/supply states require a separate matched flow. Only actual washing; record removed salt, solids loss and destination. Washing is not prescribed for every route. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

- Selected flow: Freshwater `3842fefe-c0b0-4181-a247-bb3aa8daab4f`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use cp_exchange_conditioning to reconcile stock and losses. Divide attributed plant output (kg) by accepted net campaign release kg once. If a delivered provider covers that output, substitute its documented delivery basis. Use actual site water in the physical balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_conditioning`
- Sources:

###### heat (`dry_heat`)

Only actual externally supplied thermal energy from conventional industrial heat generation at plant, using the native MJ/energy reference. Fuel, temperature level, conversion efficiency and region are not specified by this identity and require actual provider evidence. Declare carrier, supply/return temperature, enthalpy and water ownership; actual steam/carrier mass requires its own physical row with a non-duplicating supplier boundary. Internally generated drying heat is not another purchased heat input. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

- Selected flow: heat `4f19a302-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use cp_exchange_conditioning to reconcile stock and losses. Divide attributed plant output (MJ) by accepted net campaign release kg once. If a delivered provider covers that output, substitute its documented delivery basis. Keep measured useful heat at the dryer and plant output separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_conditioning`
- Sources:

###### Natural gas (`dry_gas`)

Only actual on-site gas-fired drying; record composition, quantity and heating basis; on-site heat is not also purchased heat.

- Selected flow: Natural gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_conditioning; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_conditioning`
- Sources:

###### refrigerant, R134a (tetrafluoroethane) (`r134a_input`)

Only actual conventionally chemically synthesized R134a supply, retaining the native chemical-synthesis route. Keep unembedded initial charge and recurrent synthesized makeup in separate event and burden subledgers under cp_refrigerant. External regenerated makeup and regenerated initial charge use the separate r134a_reclaimed_supply and r134a_reclaimed_initial rows; internal recovered-store recharge is not external supply. Asset-included initial manufacture is not purchased a second time. Initial-supply manufacture attribution follows calc_initial_charge_burden with the same equipment service basis; physical charge and leakage remain measured kg. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Keep full measured physical supplied/charged kg in the original ledger. Record the separately attributed initial-manufacture and recurrent-makeup supply contribution per 1 kg reference flow under cp_refrigerant; do not divide the full installation charge into the installation campaign as if it were recurrent consumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources:

###### Refrigerant R134a (`r134a_reclaimed_supply`)

Only externally purchased recovered/regenerated R134a actually used as leakage makeup in freezers or cold rooms, the native identity-defined application. The record does not restrict virgin versus recovered origin; this row selects only documented external recovered origin. It does not verify reclamation process, quality, recovery yield or provider inventory: collect those separately, including actual reclamation/maintenance burdens once. Never use for initial fill or other equipment; neither spent waste for treatment nor onsite recovered-store recharge is a new supply. This route is mutually exclusive with conventionally synthesized makeup for the same purchased kg. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: Refrigerant R134a `a4facd51-1e5c-422e-8461-e9562c045164`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Retain measured external physical supply kg and separate supply/reclamation burden; normalize the attributed supply contribution once per 1 kg reference flow under cp_refrigerant. Initial-charge burden is distinguished from recurrent makeup and from measured leakage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources:

###### Externally regenerated R134a for initial system charge (`r134a_reclaimed_initial`)

Only actual external recovered/regenerated R134a used for initial equipment charge. No verified compatible product UUID is established: the freezer-makeup identity is not an initial-charge identity and collected spent HFC-134a is a waste, not accepted regenerated supply. Record provenance, quality, actual reclamation/supply burden and complete physical first charge; attribute unembedded initial-supply burden under the same equipment lifetime service basis. Actual other regenerated uses require their own compatible atomic row. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: Externally regenerated R134a for initial system charge
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Retain measured external physical supply kg and separate supply/reclamation burden; normalize the attributed supply contribution once per 1 kg reference flow under cp_refrigerant. Initial-charge burden is distinguished from recurrent makeup and from measured leakage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources:

###### Synthetic R134a supply lost before charging (`r134a_synthetic_handling`)

Only confirmed loss of externally supplied, conventionally synthesized R134a after receipt and before first use of that lot. Verify the at-plant route, grade and provider coverage. Exclude refrigerant actually charged, returned or carried forward. Apply the route-specific stock balance in calc_handling_supply.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the attributable unembedded supply lost on this route from cp_r134a_handling, divided by accepted net campaign release kg once. Keep physical loss and direct release separate from this input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_handling`
- Sources:

###### Reclaimed R134a supply lost before charging (`r134a_reclaimed_handling`)

Only externally reclaimed, charging-grade R134a lost after receipt and before the lot is first used. Verify reclamation and upstream coverage. Exclude spent refrigerant, internal recovery and charged quantities. The synthesis and freezer make-up identities do not establish this product UUID. Apply the route-specific stock balance in calc_handling_supply.

- Selected flow: Externally reclaimed R134a, charging grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the attributable unembedded supply lost on this route from cp_r134a_handling, divided by accepted net campaign release kg once. Keep physical loss and direct release separate from this input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_handling`
- Sources:

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Conditioned farmed macroalgal biomass (`macro_condition_out`)

Only actual conditioned macroalgal output at the declared fresh/frozen/dried and whole/ground state; pair the same lot and sampling state at release. Pair t_condition_macro with macro_release_in using the same transfer record; physical amounts are unallocated.

- Selected flow: Conditioned farmed macroalgal biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_conditioning`
- Sources:

###### Conditioned farmed microalgal biomass (`micro_condition_out`)

Only actual conditioned microalgal output at the declared fresh/frozen/dried and whole/ground state; preserve actual retained solids and water through conditioning. Pair t_condition_micro with micro_release_in using the same transfer record; physical amounts are unallocated.

- Selected flow: Conditioned farmed microalgal biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_conditioning`
- Sources:

###### Recovered 1,1,1,2-tetrafluoroethane (`r134a_recovered`)

Only actual recovered R134a transferred for accepted reuse; record measured outgoing mass, receiver and quality. Internal recovered/recharged gas is paired within the system, not a new external purchase or avoided burden.

- Selected flow: Recovered 1,1,1,2-tetrafluoroethane
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_refrigerant; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources:

##### Waste flows

###### Discarded 1,1,1,2-tetrafluoroethane (`r134a_discarded`)

Only recovered R134a actually sent for destruction/treatment rather than accepted reuse; retain transport and final treatment evidence. Do not also count this quantity as leakage to air.

- Selected flow: Discarded 1,1,1,2-tetrafluoroethane
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_refrigerant; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources:

###### Algal washing wastewater (`wash_effluent`)

Only actual wastewater to treatment; quantify dissolved salts, carbon, nutrients and solids; final direct discharge is separate and not duplicated treatment.

- Selected flow: Algal washing wastewater
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_residual_conditioning; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual_conditioning`
- Sources:

##### Elementary flows

###### water vapour (`conditioning_water_vapour`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only actual evaporation from this stage, including drying when operated; quantify by measured water balance or justified monitoring. State stage, freshwater/seawater/carrier origin and air compartment. Do not treat water contained in a transferred product as evaporation.

- Selected flow: water vapour `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_conditioning`
- Sources:

###### Liquid water returned to sea (`conditioning_water_to_sea`)

Only actual final direct return from this stage to sea/coastal marine water; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to sea
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_conditioning`
- Sources:

###### Liquid water returned to river (`conditioning_water_to_river`)

Only actual final direct return from this stage to river; identify outlet, water source, temperature, salinity and receiving location. Treatment-bound wastewater and internal recirculation are excluded from this card. Record dissolved nitrate/phosphate and other actual pollutants separately; their masses are constituents of this water, not added bulk water. Other receiving compartments need distinct specific rows.

- Selected flow: Liquid water returned to river
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_water_conditioning; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_conditioning`
- Sources:

###### HFC-134a (`r134a_air`)

HFC-134a CAS 811-97-2, ordinary-time elementary emissions to air, unspecified. Quantify only actual measured leakage or supported compartment-balance loss; supply manufacture attribution is never an emission factor. The native record supplies no Chinese baseName. Preserve the native HFC-134a name in both languages; actual air subcompartment remains required and a more specific compatible identity is used when needed.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_refrigerant; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources:

### Process: Release and residual accountability (`release`)

#### Inputs

##### Product flows

###### Conditioned farmed macroalgal biomass (`macro_release_in`)

Only actual conditioned macroalgal output at the declared fresh/frozen/dried and whole/ground state; pair the same lot and sampling state at release. Pair t_condition_macro with macro_condition_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Conditioned farmed macroalgal biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_release; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_release`
- Sources:

###### Conditioned farmed microalgal biomass (`micro_release_in`)

Only actual conditioned microalgal output at the declared fresh/frozen/dried and whole/ground state; preserve actual retained solids and water through conditioning. Pair t_condition_micro with micro_condition_out using the same transfer record; physical amounts are unallocated.

- Selected flow: Conditioned farmed microalgal biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_release; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_release`
- Sources:

###### Harvested drained farmed macroalgal tissue (`macro_bypass_in`)

Only fresh product released without washing/freezing/drying/grinding: pair t_harvest_macro with macro_harvest_out for the measured bypass share; no conditioning input/output or conditioning energy is imputed to this share.

- Selected flow: Harvested drained farmed macroalgal tissue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_release; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_release`
- Sources:

###### Harvested concentrated microalgal biomass paste (`micro_bypass_in`)

Only fresh product released without washing/freezing/drying/grinding: pair t_harvest_micro with micro_harvest_out for the measured bypass share; no conditioning input/output or conditioning energy is imputed to this share.

- Selected flow: Harvested concentrated microalgal biomass paste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record reconciled physical quantity per 1 kg reference flow under cp_stage_release; preserve raw transfer/water/refrigerant totals before burden allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stage_release`
- Sources:

###### Polyethylene packaging film (`pe_film`)

Only actual film; record gauge, net mass, recycled content and reuse. Each other bag, closure, liner or pallet needs a specific row.

- Selected flow: Polyethylene packaging film
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_release`
- Sources:

###### Corrugated fibreboard box (`board_box`)

Only actual box; reconcile count, measured unit mass and purchases.

- Selected flow: Corrugated fibreboard box
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_exchange_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange_release`
- Sources:

###### Road freight transport service (`road_freight`)

Only actual purchased inbound/inter-site freight to the gate; collect load-distance and allocated empty travel. Other modes are distinct rows; avoid self-operated fuel duplication.

- Selected flow: Road freight transport service
- Flow property / unit: Goods transport (mass*distance) `838aaa20-0117-11db-92e3-0800200c9a66` / Units of mass*length `838aaa21-0117-11db-92e3-0800200c9a66` / t*km
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_freight; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources:

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Farmed non-food algal biomass (`reference_product`)

One declared species/strain and fresh, frozen or dried state per dataset; not an incomparable moisture mix. Product flow UUID remains absent.

- Selected flow: Farmed non-food algal biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_release`
- Sources: `ghg-product-2011`

##### Waste flows

###### Rejected farmed algal biomass (`rejected_biomass`)

Only actual discarded biomass; retain rejection reason and treatment route. A sale becomes a co-product only with acceptance evidence and allocation review.

- Selected flow: Rejected farmed algal biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_residual_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual_release`
- Sources:

###### Spent algal culture purge liquor (`culture_purge`)

Only actual purge not already in harvest effluent; retain C/N/P, solids, salts and destination.

- Selected flow: Spent algal culture purge liquor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_residual_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residual_release`
- Sources:

##### Elementary flows

###### carbon dioxide (fossil) (`fossil_co2`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only actual foreground combustion or fossil CO2 venting; exclude emissions already in supplier background datasets.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_emissions_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

###### carbon dioxide (biogenic) (`bio_co2`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only the evidenced biogenic-origin share of actual respiration, degradation or on-site treatment CO2; fossil-derived carbon stays in the fossil CO2 row and unknown-origin carbon remains unresolved. Biological processing alone establishes no origin or negative sign.

- Selected flow: carbon dioxide (biogenic) `08a91e70-3ddc-11dd-9c15-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_emissions_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

###### nitrous oxide (`n2o`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only relevant actual biological culture/treatment emission measured or modelled by a justified site-applicable method; no monitoring does not prove zero.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_emissions_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

###### methane (fossil) (`methane_fossil`)

The selected elementary identity is ordinary-time emissions to air, unspecified; indoor, urban-ground and long-term identities are not substituted. Only actual methane assigned to evidenced fossil carbon origin, including biological conversion of fossil CO2 or other fossil feed carbon. Quantify species mass and source fraction under cp_carbon_release/cp_emissions_release; unavailable provenance is not a biogenic assumption.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record evidenced fossil-source methane per 1 kg reference flow under cp_emissions_release, with source-fraction evidence under cp_carbon_release.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

###### Methane, biogenic, to air (`methane`)

Only the evidenced biogenic-carbon share of actual methane; carbon derived from fossil CO2, fossil substrates or fossil DIC is not biogenic merely because microbes form methane. Unknown source fractions remain unresolved; capture, combustion and venting are distinct.

- Selected flow: Methane, biogenic, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_emissions_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

###### Nitrate to water (`nitrate`)

Only final direct discharge to identified receiving water; nitrate ion is distinct from total N and wastewater sent to external treatment.

- Selected flow: Nitrate to water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_emissions_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

###### phosphate (`phosphate`)

The selected elementary flow is phosphate CAS 14265-44-2 in water, unspecified, ordinary time; it does not prove a specific river/sea compartment. Preserve actual receiver metadata and use a compatible more specific identity when required. Only final direct discharge to identified receiving water; phosphate ion mass is not phosphorus mass.

- Selected flow: phosphate `08a91e70-3ddc-11dd-9789-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable quantity per 1 kg reference flow under cp_emissions_release; document non-applicability when absent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions_release`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_hierarchy | shared processes | Subdivide separately metered operations first. If unavoidable, allocate by demonstrated physical causal relationship; use economic/other justified relationships only when physical allocation is inapplicable. Disclose quantities, moisture bases, prices, period and sensitivity; wet mass does not automatically allocate dried meal versus fresh biomass. | ghg-product-2011 |
| a_nonfood | downgrade and integrated farming | Downgraded food lots retain production history; low price/non-food destination does not make burdens zero. Integrated multi-trophic farms keep independent animal/algal/treatment functions and causal allocation; no duplicate feed-substitution or nutrient-removal credits. | ghg-product-2011 |
| a_waste | residuals and carbon | Establish accepted co-product status from actual receiver/specification records; otherwise retain residual treatment. Product carbon, recycled water and waste are not negative purchases. Apply consistent carbon allocation and distinguish separately justified consequential scenarios from this biomass inventory. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use each protocol only for its named process and applicable events. Match both sides of a transfer by lot and event ID. Record shared stocks and assets once, then reconcile stage shares to that single ledger. Where a downstream row consolidates several stages, retain the originating stage IDs and do not add the underlying events again.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_release | release | reference_product | weighing_and_lot | lot; species; provenance; non-food decision; state; gross/tare/net mass; drainage/thaw; moisture; dry solids; ash/salt; first release; stocks; sampled carbon content of product/seed/WIP/finished stocks; content wet/dry/ash-free basis; paired moisture/ash conversion; TC/organic/inorganic carbon method and sample date; carbon-origin fractions and evidence; detection limit and uncertainty; first event and parent lot IDs; accepted gross and excluded masses; buyer specification; measured retained carrier kg and method; tissue mass; returns, rework and prior credits | Calibrated weighing, paired representative moisture/solids tests, lot and stock reconciliation. Link cp_carbon_release for carbon kg and source fractions on every opening/closing stock and stage transfer. Preserve solids versus carried-water carbon subledgers without double counting total-carbon assays. For every state use the first accepted net supplied kg under the specified drainage or thaw protocol. Exclude packaging, added ice, free liquid, separated drip and excess dilution. Keep intrinsic tissue water and native salts. For microalgal paste include separately measured non-free carrier water retained to the buyer specification exactly once. A tissue-only denominator is invalid. Missing acceptance or applicable carrier evidence blocks normalization. | kg; mass fraction | Each batch and meter period | One complete representative campaign including failures and downtime | Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_exchange_propagation | propagation | each atomic input | meter_and_purchase | row_id; supplier; chemistry; purity; concentration; route; meter changes; purchases; stocks; returns; hours; allocation share; carbon-bearing row_id (supplied_co2, glucose, bicarbonate, fuels and each other actual carbon input); supplied kg; composition/purity/hydration; carbon-content basis and method; fossil/biogenic/unknown source fractions, including other separately evidenced origins, with supplier/sample evidence; actual gas volume, absolute pressure, temperature, humidity and supplier conversion data; solution water fractions Utility source and meter IDs, plant output, storage by lot, all deliveries, returns, network losses, allocation driver, provider scope, water m3 and density at recorded conditions | Meters, weighed consumption and invoices; actual recipes; each material/end use separately; reconcile totals and services. Apply cp_carbon_propagation to the actual as-supplied composition; no generic algal CO2 demand or assumed glucose purity. Carbon source follows provenance, not the biological process label. Match source and delivery records over the same interval under calc_utility_supply. | kg; kWh; MJ; m3; t*km | Each batch and meter period | One complete representative campaign including failures and downtime | propagation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_exchange_cultivation | cultivation | each atomic input | meter_and_purchase | row_id; supplier; chemistry; purity; concentration; route; meter changes; purchases; stocks; returns; hours; allocation share; carbon-bearing row_id (supplied_co2, glucose, bicarbonate, fuels and each other actual carbon input); supplied kg; composition/purity/hydration; carbon-content basis and method; fossil/biogenic/unknown source fractions, including other separately evidenced origins, with supplier/sample evidence; actual gas volume, absolute pressure, temperature, humidity and supplier conversion data; solution water fractions Utility source and meter IDs, plant output, storage by lot, all deliveries, returns, network losses, allocation driver, provider scope, water m3 and density at recorded conditions | Meters, weighed consumption and invoices; actual recipes; each material/end use separately; reconcile totals and services. Apply cp_carbon_cultivation to the actual as-supplied composition; no generic algal CO2 demand or assumed glucose purity. Carbon source follows provenance, not the biological process label. Match source and delivery records over the same interval under calc_utility_supply. | kg; kWh; MJ; m3; t*km | Each batch and meter period | One complete representative campaign including failures and downtime | cultivation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_exchange_harvesting | harvesting | each atomic input | meter_and_purchase | row_id; supplier; chemistry; purity; concentration; route; meter changes; purchases; stocks; returns; hours; allocation share; carbon-bearing row_id (supplied_co2, glucose, bicarbonate, fuels and each other actual carbon input); supplied kg; composition/purity/hydration; carbon-content basis and method; fossil/biogenic/unknown source fractions, including other separately evidenced origins, with supplier/sample evidence; actual gas volume, absolute pressure, temperature, humidity and supplier conversion data; solution water fractions | Meters, weighed consumption and invoices; actual recipes; each material/end use separately; reconcile totals and services. Apply cp_carbon_harvesting to the actual as-supplied composition; no generic algal CO2 demand or assumed glucose purity. Carbon source follows provenance, not the biological process label. | kg; kWh; MJ; m3; t*km | Each batch and meter period | One complete representative campaign including failures and downtime | harvesting only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_exchange_conditioning | conditioning | each atomic input | meter_and_purchase | row_id; supplier; chemistry; purity; concentration; route; meter changes; purchases; stocks; returns; hours; allocation share; carbon-bearing row_id (supplied_co2, glucose, bicarbonate, fuels and each other actual carbon input); supplied kg; composition/purity/hydration; carbon-content basis and method; fossil/biogenic/unknown source fractions, including other separately evidenced origins, with supplier/sample evidence; actual gas volume, absolute pressure, temperature, humidity and supplier conversion data; solution water fractions Utility source and meter IDs, plant output, storage by lot, all deliveries, returns, network losses, allocation driver, provider scope, water m3 and density at recorded conditions, heat supply and return states, carrier mass and enthalpy | Meters, weighed consumption and invoices; actual recipes; each material/end use separately; reconcile totals and services. Apply cp_carbon_conditioning to the actual as-supplied composition; no generic algal CO2 demand or assumed glucose purity. Carbon source follows provenance, not the biological process label. Match source and delivery records over the same interval under calc_utility_supply. | kg; kWh; MJ; m3; t*km | Each batch and meter period | One complete representative campaign including failures and downtime | conditioning only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_exchange_release | release | each atomic input | meter_and_purchase | row_id; supplier; chemistry; purity; concentration; route; meter changes; purchases; stocks; returns; hours; allocation share; carbon-bearing row_id (supplied_co2, glucose, bicarbonate, fuels and each other actual carbon input); supplied kg; composition/purity/hydration; carbon-content basis and method; fossil/biogenic/unknown source fractions, including other separately evidenced origins, with supplier/sample evidence; actual gas volume, absolute pressure, temperature, humidity and supplier conversion data; solution water fractions | Meters, weighed consumption and invoices; actual recipes; each material/end use separately; reconcile totals and services. Apply cp_carbon_release to the actual as-supplied composition; no generic algal CO2 demand or assumed glucose purity. Carbon source follows provenance, not the biological process label. | kg; kWh; MJ; m3; t*km | Each batch and meter period | One complete representative campaign including failures and downtime | release only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_assets_propagation | propagation | each actual article | asset_register | asset_id; whole-article boundary; material/installed mass kg; initial charge included kg; replacement and maintenance article mass kg; installation/retirement; measured campaign service h or output kg; documented expected/actual lifetime service h or output kg; product service share; evidence and uncertainty; equipment/initial-charge cohort linkage; initial manufacture included/excluded in supplier dataset; initial charged kg and supplier burden evidence; same campaign/lifetime service numerator/denominator and product share; cumulative initial-burden attributed and remaining carryover; early retirement/change of life evidence; dated physical exits by fate; treatment receipts; provider overlap; prior accruals and lifetime service by campaign; stage ID and location per service event; shared asset ID; owner, supplier scope and embedded portions; stage and user shares; idle and failed service; allocation driver | Measure original asset/component mass and service registers. Apply calc_asset_service with a documented compatible lifetime denominator; use one causal service basis, never both hours and throughput. Include actual replacements/maintenance once; exclude components already in complete-article datasets and initial refrigerant already included in asset supply. Unknown lifetime or supplier scope remains unresolved with sensitivity, never a guessed life. Link unembedded initial-charge manufacture/reclamation to the same equipment service denominator under calc_initial_charge_burden; preserve physical refrigerant kg in cp_refrigerant, never scale the circuit charge or leakage by the asset service ratio. Inventory each actual asset across propagation, cultivation, harvesting, conditioning and release. Use one register per asset and match stage logs to it. Identify outsourced assets already in provider inventories. Record an evidenced absence or gap for each stage without a separate asset contribution. | kg; h | Each batch and meter period | One complete representative campaign including failures and downtime | propagation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_assets_cultivation | cultivation | each actual article | asset_register | asset_id; whole-article boundary; material/installed mass kg; initial charge included kg; replacement and maintenance article mass kg; installation/retirement; measured campaign service h or output kg; documented expected/actual lifetime service h or output kg; product service share; evidence and uncertainty; equipment/initial-charge cohort linkage; initial manufacture included/excluded in supplier dataset; initial charged kg and supplier burden evidence; same campaign/lifetime service numerator/denominator and product share; cumulative initial-burden attributed and remaining carryover; early retirement/change of life evidence; dated physical exits by fate; treatment receipts; provider overlap; prior accruals and lifetime service by campaign; stage ID and location per service event; shared asset ID; owner, supplier scope and embedded portions; stage and user shares; idle and failed service; allocation driver | Measure original asset/component mass and service registers. Apply calc_asset_service with a documented compatible lifetime denominator; use one causal service basis, never both hours and throughput. Include actual replacements/maintenance once; exclude components already in complete-article datasets and initial refrigerant already included in asset supply. Unknown lifetime or supplier scope remains unresolved with sensitivity, never a guessed life. Link unembedded initial-charge manufacture/reclamation to the same equipment service denominator under calc_initial_charge_burden; preserve physical refrigerant kg in cp_refrigerant, never scale the circuit charge or leakage by the asset service ratio. Inventory each actual asset across propagation, cultivation, harvesting, conditioning and release. Use one register per asset and match stage logs to it. Identify outsourced assets already in provider inventories. Record an evidenced absence or gap for each stage without a separate asset contribution. | kg; h | Each batch and meter period | One complete representative campaign including failures and downtime | cultivation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_assets_harvesting | harvesting | each actual article | asset_register | asset_id; whole-article boundary; material/installed mass kg; initial charge included kg; replacement and maintenance article mass kg; installation/retirement; measured campaign service h or output kg; documented expected/actual lifetime service h or output kg; product service share; evidence and uncertainty; equipment/initial-charge cohort linkage; initial manufacture included/excluded in supplier dataset; initial charged kg and supplier burden evidence; same campaign/lifetime service numerator/denominator and product share; cumulative initial-burden attributed and remaining carryover; early retirement/change of life evidence; dated physical exits by fate; treatment receipts; provider overlap; prior accruals and lifetime service by campaign; stage ID and location per service event; shared asset ID; owner, supplier scope and embedded portions; stage and user shares; idle and failed service; allocation driver | Measure original asset/component mass and service registers. Apply calc_asset_service with a documented compatible lifetime denominator; use one causal service basis, never both hours and throughput. Include actual replacements/maintenance once; exclude components already in complete-article datasets and initial refrigerant already included in asset supply. Unknown lifetime or supplier scope remains unresolved with sensitivity, never a guessed life. Link unembedded initial-charge manufacture/reclamation to the same equipment service denominator under calc_initial_charge_burden; preserve physical refrigerant kg in cp_refrigerant, never scale the circuit charge or leakage by the asset service ratio. Inventory each actual asset across propagation, cultivation, harvesting, conditioning and release. Use one register per asset and match stage logs to it. Identify outsourced assets already in provider inventories. Record an evidenced absence or gap for each stage without a separate asset contribution. | kg; h | Each batch and meter period | One complete representative campaign including failures and downtime | harvesting only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_assets_conditioning | conditioning | each actual article | asset_register | asset_id; whole-article boundary; material/installed mass kg; initial charge included kg; replacement and maintenance article mass kg; installation/retirement; measured campaign service h or output kg; documented expected/actual lifetime service h or output kg; product service share; evidence and uncertainty; equipment/initial-charge cohort linkage; initial manufacture included/excluded in supplier dataset; initial charged kg and supplier burden evidence; same campaign/lifetime service numerator/denominator and product share; cumulative initial-burden attributed and remaining carryover; early retirement/change of life evidence; dated physical exits by fate; treatment receipts; provider overlap; prior accruals and lifetime service by campaign; stage ID and location per service event; shared asset ID; owner, supplier scope and embedded portions; stage and user shares; idle and failed service; allocation driver | Measure original asset/component mass and service registers. Apply calc_asset_service with a documented compatible lifetime denominator; use one causal service basis, never both hours and throughput. Include actual replacements/maintenance once; exclude components already in complete-article datasets and initial refrigerant already included in asset supply. Unknown lifetime or supplier scope remains unresolved with sensitivity, never a guessed life. Link unembedded initial-charge manufacture/reclamation to the same equipment service denominator under calc_initial_charge_burden; preserve physical refrigerant kg in cp_refrigerant, never scale the circuit charge or leakage by the asset service ratio. Inventory each actual asset across propagation, cultivation, harvesting, conditioning and release. Use one register per asset and match stage logs to it. Identify outsourced assets already in provider inventories. Record an evidenced absence or gap for each stage without a separate asset contribution. | kg; h | Each batch and meter period | One complete representative campaign including failures and downtime | conditioning only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_assets_release | release | each actual article | asset_register | asset_id; whole-article boundary; material/installed mass kg; initial charge included kg; replacement and maintenance article mass kg; installation/retirement; measured campaign service h or output kg; documented expected/actual lifetime service h or output kg; product service share; evidence and uncertainty; equipment/initial-charge cohort linkage; initial manufacture included/excluded in supplier dataset; initial charged kg and supplier burden evidence; same campaign/lifetime service numerator/denominator and product share; cumulative initial-burden attributed and remaining carryover; early retirement/change of life evidence; dated physical exits by fate; treatment receipts; provider overlap; prior accruals and lifetime service by campaign; stage ID and location per service event; shared asset ID; owner, supplier scope and embedded portions; stage and user shares; idle and failed service; allocation driver | Measure original asset/component mass and service registers. Apply calc_asset_service with a documented compatible lifetime denominator; use one causal service basis, never both hours and throughput. Include actual replacements/maintenance once; exclude components already in complete-article datasets and initial refrigerant already included in asset supply. Unknown lifetime or supplier scope remains unresolved with sensitivity, never a guessed life. Link unembedded initial-charge manufacture/reclamation to the same equipment service denominator under calc_initial_charge_burden; preserve physical refrigerant kg in cp_refrigerant, never scale the circuit charge or leakage by the asset service ratio. Inventory each actual asset across propagation, cultivation, harvesting, conditioning and release. Use one register per asset and match stage logs to it. Identify outsourced assets already in provider inventories. Record an evidenced absence or gap for each stage without a separate asset contribution. | kg; h | Each batch and meter period | One complete representative campaign including failures and downtime | release only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_residual_propagation | propagation | each residual | weighing_and_analysis | origin; mass; moisture; solids; salt; C/N/P; recycled/internal amount; transport; treatment; receiver | Weigh each stream, representative analysis, paired transfer ledger and trace treatment to terminal handling For spent_rope, link the dated discard and actual treatment to the asset register under calc_asset_service. | kg | Each batch and meter period | One complete representative campaign including failures and downtime | propagation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_residual_cultivation | cultivation | each residual | weighing_and_analysis | origin; mass; moisture; solids; salt; C/N/P; recycled/internal amount; transport; treatment; receiver | Weigh each stream, representative analysis, paired transfer ledger and trace treatment to terminal handling For spent_rope, link the dated discard and actual treatment to the asset register under calc_asset_service. | kg | Each batch and meter period | One complete representative campaign including failures and downtime | cultivation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_residual_harvesting | harvesting | each residual | weighing_and_analysis | origin; mass; moisture; solids; salt; C/N/P; recycled/internal amount; transport; treatment; receiver | Weigh each stream, representative analysis, paired transfer ledger and trace treatment to terminal handling For spent_rope, link the dated discard and actual treatment to the asset register under calc_asset_service. | kg | Each batch and meter period | One complete representative campaign including failures and downtime | harvesting only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_residual_conditioning | conditioning | each residual | weighing_and_analysis | origin; mass; moisture; solids; salt; C/N/P; recycled/internal amount; transport; treatment; receiver | Weigh each stream, representative analysis, paired transfer ledger and trace treatment to terminal handling For spent_rope, link the dated discard and actual treatment to the asset register under calc_asset_service. | kg | Each batch and meter period | One complete representative campaign including failures and downtime | conditioning only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_residual_release | release | each residual | weighing_and_analysis | origin; mass; moisture; solids; salt; C/N/P; recycled/internal amount; transport; treatment; receiver | Weigh each stream, representative analysis, paired transfer ledger and trace treatment to terminal handling For spent_rope, link the dated discard and actual treatment to the asset register under calc_asset_service. | kg | Each batch and meter period | One complete representative campaign including failures and downtime | release only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_emissions_propagation | propagation | each species | monitoring_or_balance | species; compartment; carbon origin; gas flow; concentration; method; fuel assay; refrigerant charge/recovery; factors; uncertainty | Applicable direct monitoring or justified site-specific balance/model; distinguish technosphere input, emissions and treatment; no guessed zero | kg | Each batch and meter period | One complete representative campaign including failures and downtime | propagation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_emissions_cultivation | cultivation | each species | monitoring_or_balance | species; compartment; carbon origin; gas flow; concentration; method; fuel assay; refrigerant charge/recovery; factors; uncertainty | Applicable direct monitoring or justified site-specific balance/model; distinguish technosphere input, emissions and treatment; no guessed zero | kg | Each batch and meter period | One complete representative campaign including failures and downtime | cultivation only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_emissions_harvesting | harvesting | each species | monitoring_or_balance | species; compartment; carbon origin; gas flow; concentration; method; fuel assay; refrigerant charge/recovery; factors; uncertainty | Applicable direct monitoring or justified site-specific balance/model; distinguish technosphere input, emissions and treatment; no guessed zero | kg | Each batch and meter period | One complete representative campaign including failures and downtime | harvesting only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_emissions_conditioning | conditioning | each species | monitoring_or_balance | species; compartment; carbon origin; gas flow; concentration; method; fuel assay; refrigerant charge/recovery; factors; uncertainty | Applicable direct monitoring or justified site-specific balance/model; distinguish technosphere input, emissions and treatment; no guessed zero | kg | Each batch and meter period | One complete representative campaign including failures and downtime | conditioning only, where applicable. Every contributing site and outsourced stage | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_emissions_release | release | each species | monitoring_or_balance | species; compartment; carbon origin; gas flow; concentration; method; fuel assay; refrigerant charge/recovery; factors; uncertainty Originating process ID, event ID, source protocol ID and emission measurement boundary | Applicable direct monitoring or justified site-specific balance/model; distinguish technosphere input, emissions and treatment; no guessed zero Consolidate stage records under calc_stage_trace, retaining their actual release location. | kg | Each batch and meter period | One complete representative campaign including failures and downtime | Release ledger for all contributing stages, including separately identified local events | per 1 kg reference flow | Calibration; custody; supplier/receiver records; reconciliation; uncertainty |
| cp_stage_propagation | propagation | each paired biomass transfer | stage_weighing_and_sampling | transfer_id; source/receiver row_id; lot/batch; species/strain; route; sending/receiving stage/time; fresh/frozen/dried state; gross/tare/net mass kg; free/carrier water kg; dry-solids and ash/salt fractions; sample IDs, sampling locations and test methods; opening/closing WIP/seed stocks; drain/thaw loss; destination shares; sampled carbon content of product/seed/WIP/finished stocks; content wet/dry/ash-free basis; paired moisture/ash conversion; TC/organic/inorganic carbon method and sample date; carbon-origin fractions and evidence; detection limit and uncertainty | Calibrated scale or verified flow-volume times measured density; representative paired sending/receiving samples with water/solids methods and preservation conditions. Reconcile unallocated original wet mass, dry solids and carrier/free water; resolve mismatch before attributing burdens. Reuse the same transfer receipt on both rows; retain fresh bypass and conditioned fractions separately. Link cp_carbon_propagation for carbon kg and source fractions on every opening/closing stock and stage transfer. Preserve solids versus carried-water carbon subledgers without double counting total-carbon assays. | kg; mass fraction | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | propagation only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_stage_cultivation | cultivation | each paired biomass transfer | stage_weighing_and_sampling | transfer_id; source/receiver row_id; lot/batch; species/strain; route; sending/receiving stage/time; fresh/frozen/dried state; gross/tare/net mass kg; free/carrier water kg; dry-solids and ash/salt fractions; sample IDs, sampling locations and test methods; opening/closing WIP/seed stocks; drain/thaw loss; destination shares; sampled carbon content of product/seed/WIP/finished stocks; content wet/dry/ash-free basis; paired moisture/ash conversion; TC/organic/inorganic carbon method and sample date; carbon-origin fractions and evidence; detection limit and uncertainty | Calibrated scale or verified flow-volume times measured density; representative paired sending/receiving samples with water/solids methods and preservation conditions. Reconcile unallocated original wet mass, dry solids and carrier/free water; resolve mismatch before attributing burdens. Reuse the same transfer receipt on both rows; retain fresh bypass and conditioned fractions separately. Link cp_carbon_cultivation for carbon kg and source fractions on every opening/closing stock and stage transfer. Preserve solids versus carried-water carbon subledgers without double counting total-carbon assays. | kg; mass fraction | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | cultivation only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_stage_harvesting | harvesting | each paired biomass transfer | stage_weighing_and_sampling | transfer_id; source/receiver row_id; lot/batch; species/strain; route; sending/receiving stage/time; fresh/frozen/dried state; gross/tare/net mass kg; free/carrier water kg; dry-solids and ash/salt fractions; sample IDs, sampling locations and test methods; opening/closing WIP/seed stocks; drain/thaw loss; destination shares; sampled carbon content of product/seed/WIP/finished stocks; content wet/dry/ash-free basis; paired moisture/ash conversion; TC/organic/inorganic carbon method and sample date; carbon-origin fractions and evidence; detection limit and uncertainty | Calibrated scale or verified flow-volume times measured density; representative paired sending/receiving samples with water/solids methods and preservation conditions. Reconcile unallocated original wet mass, dry solids and carrier/free water; resolve mismatch before attributing burdens. Reuse the same transfer receipt on both rows; retain fresh bypass and conditioned fractions separately. Link cp_carbon_harvesting for carbon kg and source fractions on every opening/closing stock and stage transfer. Preserve solids versus carried-water carbon subledgers without double counting total-carbon assays. | kg; mass fraction | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | harvesting only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_stage_conditioning | conditioning | each paired biomass transfer | stage_weighing_and_sampling | transfer_id; source/receiver row_id; lot/batch; species/strain; route; sending/receiving stage/time; fresh/frozen/dried state; gross/tare/net mass kg; free/carrier water kg; dry-solids and ash/salt fractions; sample IDs, sampling locations and test methods; opening/closing WIP/seed stocks; drain/thaw loss; destination shares; sampled carbon content of product/seed/WIP/finished stocks; content wet/dry/ash-free basis; paired moisture/ash conversion; TC/organic/inorganic carbon method and sample date; carbon-origin fractions and evidence; detection limit and uncertainty | Calibrated scale or verified flow-volume times measured density; representative paired sending/receiving samples with water/solids methods and preservation conditions. Reconcile unallocated original wet mass, dry solids and carrier/free water; resolve mismatch before attributing burdens. Reuse the same transfer receipt on both rows; retain fresh bypass and conditioned fractions separately. Link cp_carbon_conditioning for carbon kg and source fractions on every opening/closing stock and stage transfer. Preserve solids versus carried-water carbon subledgers without double counting total-carbon assays. | kg; mass fraction | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | conditioning only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_stage_release | release | each paired biomass transfer | stage_weighing_and_sampling | transfer_id; source/receiver row_id; lot/batch; species/strain; route; sending/receiving stage/time; fresh/frozen/dried state; gross/tare/net mass kg; free/carrier water kg; dry-solids and ash/salt fractions; sample IDs, sampling locations and test methods; opening/closing WIP/seed stocks; drain/thaw loss; destination shares; sampled carbon content of product/seed/WIP/finished stocks; content wet/dry/ash-free basis; paired moisture/ash conversion; TC/organic/inorganic carbon method and sample date; carbon-origin fractions and evidence; detection limit and uncertainty | Calibrated scale or verified flow-volume times measured density; representative paired sending/receiving samples with water/solids methods and preservation conditions. Reconcile unallocated original wet mass, dry solids and carrier/free water; resolve mismatch before attributing burdens. Reuse the same transfer receipt on both rows; retain fresh bypass and conditioned fractions separately. Link cp_carbon_release for carbon kg and source fractions on every opening/closing stock and stage transfer. Preserve solids versus carried-water carbon subledgers without double counting total-carbon assays. | kg; mass fraction | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | release only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_water_propagation | propagation | each physical water destination | water_balance | stage; lot; source origin and withdrawal meter kg; purchased water kg; water in incoming/outgoing biomass kg; recirculation transfer IDs; opening/closing water stocks kg; drainage/thaw kg; evaporation kg; external-treatment wastewater water kg; final outlet water kg; receiving compartment/location; dissolved salt/N/P and sample IDs; uncertainty; solution and ice inputs; water fractions in wet residues and formulations; measured or supported reaction-water terms and uncertainty | Meter and sample each actual route; determine water mass separately from wastewater total mass and dissolved/suspended solids. Reconcile original water inputs plus opening stock to product/transfer water, evaporation, treatment-bound water, final direct return and closing stock. Internal return pairs cancel only on consolidation; no default loss or credit. Apply calc_water to all carriers, including liquid coagulants and wet cakes. | kg | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | propagation only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_water_cultivation | cultivation | each physical water destination | water_balance | stage; lot; source origin and withdrawal meter kg; purchased water kg; water in incoming/outgoing biomass kg; recirculation transfer IDs; opening/closing water stocks kg; drainage/thaw kg; evaporation kg; external-treatment wastewater water kg; final outlet water kg; receiving compartment/location; dissolved salt/N/P and sample IDs; uncertainty; solution and ice inputs; water fractions in wet residues and formulations; measured or supported reaction-water terms and uncertainty | Meter and sample each actual route; determine water mass separately from wastewater total mass and dissolved/suspended solids. Reconcile original water inputs plus opening stock to product/transfer water, evaporation, treatment-bound water, final direct return and closing stock. Internal return pairs cancel only on consolidation; no default loss or credit. Apply calc_water to all carriers, including liquid coagulants and wet cakes. | kg | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | cultivation only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_water_harvesting | harvesting | each physical water destination | water_balance | stage; lot; source origin and withdrawal meter kg; purchased water kg; water in incoming/outgoing biomass kg; recirculation transfer IDs; opening/closing water stocks kg; drainage/thaw kg; evaporation kg; external-treatment wastewater water kg; final outlet water kg; receiving compartment/location; dissolved salt/N/P and sample IDs; uncertainty; solution and ice inputs; water fractions in wet residues and formulations; measured or supported reaction-water terms and uncertainty | Meter and sample each actual route; determine water mass separately from wastewater total mass and dissolved/suspended solids. Reconcile original water inputs plus opening stock to product/transfer water, evaporation, treatment-bound water, final direct return and closing stock. Internal return pairs cancel only on consolidation; no default loss or credit. Apply calc_water to all carriers, including liquid coagulants and wet cakes. | kg | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | harvesting only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_water_conditioning | conditioning | each physical water destination | water_balance | stage; lot; source origin and withdrawal meter kg; purchased water kg; water in incoming/outgoing biomass kg; recirculation transfer IDs; opening/closing water stocks kg; drainage/thaw kg; evaporation kg; external-treatment wastewater water kg; final outlet water kg; receiving compartment/location; dissolved salt/N/P and sample IDs; uncertainty; solution and ice inputs; water fractions in wet residues and formulations; measured or supported reaction-water terms and uncertainty | Meter and sample each actual route; determine water mass separately from wastewater total mass and dissolved/suspended solids. Reconcile original water inputs plus opening stock to product/transfer water, evaporation, treatment-bound water, final direct return and closing stock. Internal return pairs cancel only on consolidation; no default loss or credit. Apply calc_water to all carriers, including liquid coagulants and wet cakes. | kg | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | conditioning only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_water_release | release | each physical water destination | water_balance | stage; lot; source origin and withdrawal meter kg; purchased water kg; water in incoming/outgoing biomass kg; recirculation transfer IDs; opening/closing water stocks kg; drainage/thaw kg; evaporation kg; external-treatment wastewater water kg; final outlet water kg; receiving compartment/location; dissolved salt/N/P and sample IDs; uncertainty; solution and ice inputs; water fractions in wet residues and formulations; measured or supported reaction-water terms and uncertainty | Meter and sample each actual route; determine water mass separately from wastewater total mass and dissolved/suspended solids. Reconcile original water inputs plus opening stock to product/transfer water, evaporation, treatment-bound water, final direct return and closing stock. Internal return pairs cancel only on consolidation; no default loss or credit. Apply calc_water to all carriers, including liquid coagulants and wet cakes. | kg | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | release only, where applicable. All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_freight | release | each actual freight leg | payload_and_distance | leg_id; origin/destination; supplier; date; cargo/packaging carried mass kg; route distance km; consignment share; purchased service unit and billed quantity; provider load/utilization and empty-return boundary; already included supplier delivery legs | Weigh payload including carried packaging and verify actual route distance. Sum (carried kg / 1000) times loaded-leg km under calc_freight; document provider conversion when billed in another unit. Empty-return fuel/emissions must be present in the provider service model or separately evidenced own operation, not invented cargo tonne-km. Exclude legs already embedded in supplier datasets or self-operated fuel rows. | kg; km; t*km | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_refrigerant | conditioning | each R134a supply/recovery/leakage account | purchase_charge_and_recovery | circuit E, recovered-storage R and unused-cylinder U compartment IDs; each opening/closing refrigerant stock S0/S1 kg; paired transfer IDs T_E_R, T_R_E, T_U_E and every other internal transfer kg; external inflow X_in by compartment kg (standalone purchase, actual initial/makeup, asset precharge or imported recovered gas); external outflow X_out by compartment kg (accepted reuse export, destruction and every documented other transfer); direct monitored leakage; event/date/receiver; supplier burden boundary; uncertainty; initial versus recurrent event IDs; synthetic/reclaimed external source and native route; same equipment asset_id/cohort; initial supply manufacture/reclamation included in asset provider yes/no with boundary evidence; unembedded initial physical I0 kg; same asset campaign service, lifetime service and product share; initial upstream burden vector and opening/closing/cumulative burden carryover; external maintenance/reclamation service scope and already-included supplies | Weigh and reconcile equipment circuit, recovered tank and unused cylinders separately. Pair both sides of every internal recovery/recharge transfer in the same period; an internal inventory increase/decrease never disappears. Every other transfer requires an ID, kg, time and named source/destination, never an unexplained plug. Asset precharge is a physical external arrival in its receiving compartment but remains a constituent subledger of the complete asset supplier dataset when already included; no duplicate standalone refrigerant burden. Purchases unused in cylinders do not equal charge or leakage. Use calc_refrigerant and disclose unclosed/uncertain balances. Keep initial manufacture/reclamation, recurrent makeup and physical stocks/emissions in distinct ledgers. Apply calc_initial_charge_burden for unembedded initial supply; recurrent external makeup and actual external maintenance/reclamation are attributed to the campaign served, with stock changes, allocation and provider overlap resolved. Do not add a separate reclaimed-supply/reclamation burden already contained in an acquired complete service. Internal recovery/recharge creates neither a purchase nor a new manufacture allocation. | kg | Each batch/transfer/event | Complete campaign including stocks/failures and asset installation/retirement where relevant | All actual contributing stages and suppliers | per 1 kg reference flow | Calibration; paired receipts; original ledgers; uncertainty; unresolved gaps |
| cp_r134a_handling | conditioning | r134a_synthetic_handling; r134a_reclaimed_handling | foreground_record | Supplier, route, lot, container, event date and ID, first-use status, opening/closing unused kg, receipts, transfers, first charges, returns, other exits, measured loss and fate, uncertainty, asset and service shares, provider overlap | Weigh by lot with recorded tare. Pair transfer records and link to cp_refrigerant by event. Check route, stock origin, prior burdens and loss evidence before allocation. | kg | Each handling event and period close | Full cohort including unused stocks carried across periods | All contributing stores and equipment | per 1 kg reference flow | Calibrated weights, custody records, loss reports and supplier inventories |
| cp_carbon_propagation | propagation | each carbon-bearing flow, inventory and release | carbon_assay_and_provenance | row_id/transfer/stock/compartment IDs; product/seed/WIP/finished-stock opening/closing kg; wet/dry/ash-free carbon basis kg C/kg; TC/TOC/TIC method and sample; paired dry solids/ash; actual CO2/glucose/bicarbonate/fuel and other input composition/purity/hydration; fossil/biogenic/other-evidenced/unknown source fractions and evidence; incoming/return/treatment/recycled water volume L or kg plus density kg/L; DIC and DOC mg C/L; suspended/particulate carbon separately; water/gas opening/closing carbon stocks; gas species kg or measured flow/concentration at declared conditions; sample frequency/representativeness, detection/quantification limits and uncertainty | Obtain actual representative biomass/stock and water carbon assays or explicitly justified supplier/composition/method evidence; document actual sampling, preservation, method, basis conversion and uncertainty. Link every stock/transfer and carbon input to cp_release/cp_stage_propagation/cp_exchange_propagation. DIC/DOC are analytical carbon totals, not invented aggregate elementary flows: identify actual carbon species and receiving compartments separately when an exchange is required. Allocate source fractions from traceable supply/mixing evidence; nonnegative fractions for fossil, biogenic, other separately evidenced origins and unknown sum to one on the same carbon basis. Preserve other origins separately when known rather than forcing them into fossil/biogenic classes. Keep unknown fractions explicit rather than calling all biological output biogenic. No fabricated measurements, generic factors or absent-as-zero entries; unavailable evidence leaves the carbon balance incomplete. | kg C; kg C/kg; mg C/L; L; kg/L | Each lot/stage/stock period and representative water/gas sampling interval | Same complete campaign and stock boundary | propagation only, where applicable. Every actual carbon-bearing stage and external exchange | per 1 kg reference flow | Assay/provenance/basis records, paired inventory reconciliation and explicit unknowns |
| cp_carbon_cultivation | cultivation | each carbon-bearing flow, inventory and release | carbon_assay_and_provenance | row_id/transfer/stock/compartment IDs; product/seed/WIP/finished-stock opening/closing kg; wet/dry/ash-free carbon basis kg C/kg; TC/TOC/TIC method and sample; paired dry solids/ash; actual CO2/glucose/bicarbonate/fuel and other input composition/purity/hydration; fossil/biogenic/other-evidenced/unknown source fractions and evidence; incoming/return/treatment/recycled water volume L or kg plus density kg/L; DIC and DOC mg C/L; suspended/particulate carbon separately; water/gas opening/closing carbon stocks; gas species kg or measured flow/concentration at declared conditions; sample frequency/representativeness, detection/quantification limits and uncertainty | Obtain actual representative biomass/stock and water carbon assays or explicitly justified supplier/composition/method evidence; document actual sampling, preservation, method, basis conversion and uncertainty. Link every stock/transfer and carbon input to cp_release/cp_stage_cultivation/cp_exchange_cultivation. DIC/DOC are analytical carbon totals, not invented aggregate elementary flows: identify actual carbon species and receiving compartments separately when an exchange is required. Allocate source fractions from traceable supply/mixing evidence; nonnegative fractions for fossil, biogenic, other separately evidenced origins and unknown sum to one on the same carbon basis. Preserve other origins separately when known rather than forcing them into fossil/biogenic classes. Keep unknown fractions explicit rather than calling all biological output biogenic. No fabricated measurements, generic factors or absent-as-zero entries; unavailable evidence leaves the carbon balance incomplete. | kg C; kg C/kg; mg C/L; L; kg/L | Each lot/stage/stock period and representative water/gas sampling interval | Same complete campaign and stock boundary | cultivation only, where applicable. Every actual carbon-bearing stage and external exchange | per 1 kg reference flow | Assay/provenance/basis records, paired inventory reconciliation and explicit unknowns |
| cp_carbon_harvesting | harvesting | each carbon-bearing flow, inventory and release | carbon_assay_and_provenance | row_id/transfer/stock/compartment IDs; product/seed/WIP/finished-stock opening/closing kg; wet/dry/ash-free carbon basis kg C/kg; TC/TOC/TIC method and sample; paired dry solids/ash; actual CO2/glucose/bicarbonate/fuel and other input composition/purity/hydration; fossil/biogenic/other-evidenced/unknown source fractions and evidence; incoming/return/treatment/recycled water volume L or kg plus density kg/L; DIC and DOC mg C/L; suspended/particulate carbon separately; water/gas opening/closing carbon stocks; gas species kg or measured flow/concentration at declared conditions; sample frequency/representativeness, detection/quantification limits and uncertainty | Obtain actual representative biomass/stock and water carbon assays or explicitly justified supplier/composition/method evidence; document actual sampling, preservation, method, basis conversion and uncertainty. Link every stock/transfer and carbon input to cp_release/cp_stage_harvesting/cp_exchange_harvesting. DIC/DOC are analytical carbon totals, not invented aggregate elementary flows: identify actual carbon species and receiving compartments separately when an exchange is required. Allocate source fractions from traceable supply/mixing evidence; nonnegative fractions for fossil, biogenic, other separately evidenced origins and unknown sum to one on the same carbon basis. Preserve other origins separately when known rather than forcing them into fossil/biogenic classes. Keep unknown fractions explicit rather than calling all biological output biogenic. No fabricated measurements, generic factors or absent-as-zero entries; unavailable evidence leaves the carbon balance incomplete. | kg C; kg C/kg; mg C/L; L; kg/L | Each lot/stage/stock period and representative water/gas sampling interval | Same complete campaign and stock boundary | harvesting only, where applicable. Every actual carbon-bearing stage and external exchange | per 1 kg reference flow | Assay/provenance/basis records, paired inventory reconciliation and explicit unknowns |
| cp_carbon_conditioning | conditioning | each carbon-bearing flow, inventory and release | carbon_assay_and_provenance | row_id/transfer/stock/compartment IDs; product/seed/WIP/finished-stock opening/closing kg; wet/dry/ash-free carbon basis kg C/kg; TC/TOC/TIC method and sample; paired dry solids/ash; actual CO2/glucose/bicarbonate/fuel and other input composition/purity/hydration; fossil/biogenic/other-evidenced/unknown source fractions and evidence; incoming/return/treatment/recycled water volume L or kg plus density kg/L; DIC and DOC mg C/L; suspended/particulate carbon separately; water/gas opening/closing carbon stocks; gas species kg or measured flow/concentration at declared conditions; sample frequency/representativeness, detection/quantification limits and uncertainty | Obtain actual representative biomass/stock and water carbon assays or explicitly justified supplier/composition/method evidence; document actual sampling, preservation, method, basis conversion and uncertainty. Link every stock/transfer and carbon input to cp_release/cp_stage_conditioning/cp_exchange_conditioning. DIC/DOC are analytical carbon totals, not invented aggregate elementary flows: identify actual carbon species and receiving compartments separately when an exchange is required. Allocate source fractions from traceable supply/mixing evidence; nonnegative fractions for fossil, biogenic, other separately evidenced origins and unknown sum to one on the same carbon basis. Preserve other origins separately when known rather than forcing them into fossil/biogenic classes. Keep unknown fractions explicit rather than calling all biological output biogenic. No fabricated measurements, generic factors or absent-as-zero entries; unavailable evidence leaves the carbon balance incomplete. | kg C; kg C/kg; mg C/L; L; kg/L | Each lot/stage/stock period and representative water/gas sampling interval | Same complete campaign and stock boundary | conditioning only, where applicable. Every actual carbon-bearing stage and external exchange | per 1 kg reference flow | Assay/provenance/basis records, paired inventory reconciliation and explicit unknowns |
| cp_carbon_release | release | each carbon-bearing flow, inventory and release | carbon_assay_and_provenance | row_id/transfer/stock/compartment IDs; product/seed/WIP/finished-stock opening/closing kg; wet/dry/ash-free carbon basis kg C/kg; TC/TOC/TIC method and sample; paired dry solids/ash; actual CO2/glucose/bicarbonate/fuel and other input composition/purity/hydration; fossil/biogenic/other-evidenced/unknown source fractions and evidence; incoming/return/treatment/recycled water volume L or kg plus density kg/L; DIC and DOC mg C/L; suspended/particulate carbon separately; water/gas opening/closing carbon stocks; gas species kg or measured flow/concentration at declared conditions; sample frequency/representativeness, detection/quantification limits and uncertainty | Obtain actual representative biomass/stock and water carbon assays or explicitly justified supplier/composition/method evidence; document actual sampling, preservation, method, basis conversion and uncertainty. Link every stock/transfer and carbon input to cp_release/cp_stage_release/cp_exchange_release. DIC/DOC are analytical carbon totals, not invented aggregate elementary flows: identify actual carbon species and receiving compartments separately when an exchange is required. Allocate source fractions from traceable supply/mixing evidence; nonnegative fractions for fossil, biogenic, other separately evidenced origins and unknown sum to one on the same carbon basis. Preserve other origins separately when known rather than forcing them into fossil/biogenic classes. Keep unknown fractions explicit rather than calling all biological output biogenic. No fabricated measurements, generic factors or absent-as-zero entries; unavailable evidence leaves the carbon balance incomplete. For consolidated emissions retain carbon origin and the source-stage assays by event under calc_stage_trace. | kg C; kg C/kg; mg C/L; L; kg/L | Each lot/stage/stock period and representative water/gas sampling interval | Same complete campaign and stock boundary | Release ledger linked to all contributing carbon records | per 1 kg reference flow | Assay/provenance/basis records, paired inventory reconciliation and explicit unknowns |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | all inventory rows | First reconcile original unallocated physical ledgers and paired transfers under the stage-specific transfer and water protocols. Build burden allocation for shared external inputs separately. Divide each reconciled physical exchange or attributed burden once by the same net first released kg; transfer mass is never multiplied by a burden-allocation fraction. reference_product is exactly 1 kg. Initial refrigerant manufacture/reclamation uses the separately recorded equipment lifetime-service share before this single normalization; do not substitute full installation I0 divided by campaign output for that burden contribution. Physical charge/leakage and carbon/water mass ledgers are not multiplied by manufacturing service shares. | cp_release; cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release; cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_freight; cp_refrigerant; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release | exchange per 1 kg reference flow | ghg-product-2011 |
| calc_stage_trace | all inventory rows | Use each protocol only for its named process and applicable events. Match both sides of a transfer by lot and event ID. Record shared stocks and assets once, then reconcile stage shares to that single ledger. Where a downstream row consolidates several stages, retain the originating stage IDs and do not add the underlying events again. Match source and receiver masses on the same physical basis. Reconcile splits to all destinations, losses and stock changes before allocation. Cancel paired internal transfers only within the consolidated boundary. Keep supplier entry burdens. For a consolidated release row, link each source record by originating process, event, species and compartment. The release ledger aggregates these records and any distinct local events once. | cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_carbon_propagation; cp_carbon_cultivation; cp_carbon_harvesting; cp_carbon_conditioning; cp_carbon_release | Reconciled stage records before normalization |  |
| calc_utility_supply | nursery_water; culture_water; wash_water; dry_heat | For each water source use kg from measured mass or volume times density at matching conditions. Balance heat separately in MJ on a common enthalpy basis. Verify the net heat meter or calculate supply less return enthalpy flows integrated over time. Do not subtract a return twice. Account for carrier water separately. For each source and interval close opening stock + plant output + imports = closing stock + all net deliveries + exports + evidenced losses. Trace stored quantities with their original burdens. Reconcile internal transfers once. Match site receipts to actual use and site stock changes. Attribute plant output to users by traced deliveries and their share of network losses using measured route drivers across all users. For a shared loss pool L allocate L times each nonnegative driver divided by the positive sum of drivers. Reconcile the shares to L, retaining idle losses and losses on stored supply. Use direct losses only once. Preserve site quantities separately from this upstream attribution. Never assume equal plant and site amounts. Add uncovered distribution energy, treatment and infrastructure once. If a delivered provider already covers production and losses, use the matching delivered exchange instead of adding plant supply or those losses. Missing source, loss or coverage evidence leaves the bridge unresolved. | cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_conditioning | Separate attributed plant and physical site quantities before normalization |  |
| calc_solids | stage and reference mass | Dry solids = net mass times measured dry-solids fraction; water fraction = water mass / corresponding wet mass. Declare ash/salt inclusion; reconcile stage solids, losses and stock changes. Before normalization/attribution, compare sending/receiving wet mass and dry-solids kg by transfer_id; inventory carryover, measured drainage and actual solids loss explain every stage difference. For paste use the accepted wet denominator including retained carrier water. Report tissue and dry solids separately. Water in the carrier is already part of measured total moisture. Do not deduct it again or infer tissue from dry solids. | cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release | solids/water ledger |  |
| calc_carbon | carbon balance | For each flow/stock, carbon kg = material kg times carbon mass fraction converted to that same as-supplied basis from the measured wet/dry/ash-free content and paired moisture/ash records. For water, DIC carbon kg = water volume L times DIC mg C/L / 1000000; DOC uses the same unit conversion. If volume is calculated from kg, use measured applicable density kg/L. Distinguish particulate carbon already in solids and dissolved carbon already included in total-carbon assays; never add them twice. For actual CO2/CH4 releases multiply measured species kg by the carbon mass fraction from the confirmed formula/composition, then apply evidenced fossil/biogenic/unknown source fractions. For each source s: closure_s = opening carbon stock_s + external carbon inflow_s - external carbon outflow_s - closing carbon stock_s; retain every product, seed/WIP, broth/water, supplied-carbon and residual inventory plus gas releases and actual physical environmental exchanges. Cancel only matched internal carbon transfers across the same boundary/period; stock changes remain. Nonzero or unknown closure is unresolved, never assumed atmospheric uptake, neutralization or sequestration. Biological conversion does not turn fossil-source carbon into biogenic CO2 or CH4. No universal biomass-carbon or CO2-demand factor. | cp_carbon_propagation; cp_carbon_cultivation; cp_carbon_harvesting; cp_carbon_conditioning; cp_carbon_release; cp_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release | kg C by source and explicit unresolved closure | ghg-product-2011 |
| calc_water | stage water ledger | Opening water + external water and ice + water in biomass, coagulants, nutrient solutions, cleaning agents and other materials + reaction water formed + internal receipts = closing water + water in products, wet cakes, rejects and other residues + evaporation + water in external treatment streams + final direct water + reaction water consumed + internal issues. Count each component once. Multiply wet kg by measured water fraction excluding all solutes and suspended solids. Use actual density for volume conversion. Include material reaction terms only with measured or supported stoichiometric evidence. Match transfers by ID before cancellation. Missing material terms or unexplained residuals leave closure unresolved. | cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release | unallocated water balance |  |
| calc_asset_service | each asset service share | Attributable asset mass kg = actual whole-article or non-overlapping component mass kg times campaign service / documented compatible lifetime service times justified product-service share. Service is either output kg or operating h on the same basis in numerator and denominator. Apply a product-service share only if the campaign-service numerator includes multiple functions; a numerator already restricted to the target product must not be shared again. Add actual replacement/maintenance quantities by their own service periods; retain raw installed masses and uncertain lifetimes separately. Normalize the resulting burden contribution once under calc_normalize; do not reduce physical installed/retired masses in the ledger. Use exactly the same equipment service basis, numerator/denominator and non-duplicated product share for unembedded initial refrigerant supply under calc_initial_charge_burden. At retirement retain full dated physical masses by collected treatment, reuse, storage and loss to sea. Allocate only non-embedded end-treatment burdens across all benefiting campaigns using each target service divided by actual lifetime service, with the product share applied once. Reconcile prior accruals to actual totals, including early retirement. Correct earlier cohorts without charging the entire balance to the last one. Record environmental losses separately. For a shared asset allocate a common service interval across stages and users once, including concurrent uses. Reconcile all assigned shares and separately documented unused capacity to the total interval. Sum disjoint target shares before lifetime attribution. Never repeat the entire interval at every stage or reapply a product share already reflected in the numerator. Remove provider overlaps by asset, life-cycle component and period. | cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_release | asset burden service quantity, separate from physical stock |  |
| calc_freight | road_freight | Loaded-leg service t*km = carried mass kg / 1000 times actual leg distance km; sum only attributable non-overlapping legs. Use actual consignment share once. Verify provider dataset load/empty-return conventions and billed-unit conversion; an empty leg carries no fictitious product mass and its fuel/emissions remain in the disclosed transport model. | cp_freight; cp_release | purchased service t*km |  |
| calc_refrigerant | R134a charge and loss | For each k in {E operating circuit, R internal recovered storage, U unused supply cylinders}, signed balance residual B_k = S0_k + X_in_k - X_out_k + sum(T_j_k) - sum(T_k_j) - S1_k, all in kg over identical time/boundary. E-to-R recovery is a negative circuit transfer and positive storage transfer; R-to-E recharge reverses them, not a new purchase. X_in includes actual external initial/makeup or recovered supply and precharge once at the receiving compartment; X_out includes measured external reuse, destruction and each separately identified other outflow. Internal transfers cancel only when summing matching same-period pairs across all included compartments: B_total = sum(S0) + sum(X_in) - sum(X_out) - sum(S1). Keep measured leakage L_k separate; unresolved closure = B_k - L_k, never automatically verified leakage or a negative emission. Stock increases remain S1. Preserve physical balances before separate supplier/asset burden attribution; standalone supply excludes asset-included precharge already counted in the complete asset. | cp_refrigerant; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release | supplier quantity, charge balance and leakage as separate results |  |
| calc_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | For each supplier lot and route, close unused opening kg + external receipts + traced transfers in = closing unused kg + first charges + returns and other documented exits + transfers out + confirmed pre-use loss. Use disjoint events and cancel matched internal transfers. Trace externally reclaimed lots even in shared recovered stores. Do not treat unexplained residuals as loss. Carry stored supply burdens across periods. Account for the upstream production or reclamation of confirmed losses once, including losses when no charge occurs. Exclude quantities already covered in supplier or asset burdens. Keep these losses outside charged initial and make-up kg. Attribute commissioning losses on the same lifetime service basis as the associated initial supply. Assign routine losses by documented causal shares across all users including idle and failed operations. For each route, the attributable supply in kg is the sum of unembedded loss kg per event times its beneficiary share. Require nonnegative shares summing to one over all beneficiaries and periods. Normalize once. Retain full physical kg. Count only evidenced atmospheric releases in the existing air ledger once, with no second release for the same loss. Internal recovered gas carries no new supply burden. Missing origin or attribution stays unresolved. | cp_r134a_handling; cp_refrigerant | Attributed pre-use supply losses in kg by route per reference flow |  |
| calc_initial_charge_burden | unembedded initial R134a supply manufacture/reclamation | Let I0 be the actual initial physical supply kg not already manufactured/reclaimed within the complete asset provider boundary. Let s_asset = campaign equipment service / documented lifetime equipment service times the same justified product share used for that equipment; do not apply the share again if the service numerator is already product-specific. Initial supply-equivalent burden per reference kg = I0 times s_asset / net released campaign product kg. Apply this quantity to the matching actual synthetic-supply or reclaimed-supply upstream inventory; it is a manufacturing/reclamation burden view, not a new physical mass or leakage. If the asset provider already includes that initial manufacture/reclamation, the duplicate standalone initial burden is zero while the full physical I0 remains recorded once. Keep initial upstream burden vectors and cumulative attribution/carryover across campaigns; do not repeat first-charge manufacture each period or lose remaining burden on retirement. Unknown service life, denominator, provider inclusion or burden carryover is unresolved; no invented default life or disappearance. Recurrent externally sourced makeup/maintenance uses actual campaign service consumption and stock records separately. Physical circuit/stored kg and measured emissions remain unchanged and use calc_refrigerant only for mass closure. | cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_refrigerant; cp_release | initial supply burden quantity and explicit remaining burden carryover |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | lot and references | Prove farmed origin and actual unfit-for-human-consumption status independently from destination. Before binding any UUID verify actual chemistry, state, route, compartment and official bilingual names; property identity does not verify flow identity. | cp_release |
| dq_campaign | representativeness | Cover seasons, failures, idle consumption and complete cycles; laboratory/historic case values are not category benchmarks or ranges. | cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_release |
| dq_complete | all exchanges | Compare actual recipes, BOM, meters and disposal ledgers with every conditional row; add missing exchanges individually. Disclose measured, estimated and unavailable quantities and uncertainty. | cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release |
| dq_comparison | comparison | Require compatible species, trophic route, function/quality, state, moisture/solids, boundary, allocation, date and geography; show dry solids as additional information without changing the reference silently. | cp_release |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | reference | Require all qualifiers, first-release mass, state, moisture protocol, dry solids and reference_product link; reject wet/dry denominator substitution. Unverified product UUID cannot support automatic matching. Reject optional carrier exclusion, missing buyer specifications, mismatched supplier bases and duplicate release events. |  |
| v_coverage | inventory | Check complete actual route, atomic formulation, assets, transport, loss, stocks and terminal waste handling. Missing required measurements or a route omission are incomplete, never passing. Require water-component closure and reconcile lifetime treatment attribution including prior periods. Require a stage-by-stage register reconciliation under cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release, including shared refrigeration and externally provided operations. Missing scope evidence or duplicate service prevents a complete result. |  |
| v_utility_supply | nursery_water; culture_water; wash_water; dry_heat | Check source and user balances, non-overlapping coverage and a single normalization. Reject unsupported unit yields or duplicate delivery burdens. |  |
| v_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | Reconcile loss lots with charged, unused, returned and exported stock. Reject omitted upstream loss burdens, duplicate supply or release, and inferred emissions from unexplained stock differences. |  |
| v_stage_trace | all inventory rows | Reject missing transfer partners, duplicate source events in consolidated totals, and stage shares exceeding the common stock or asset burden. Require allocation to reconcile across all users. |  |
| v_carbon | carbon | Check origin/compartment balance and absence of unsupported negative purchases, sequestration, nutrient, waste or substitution credits. Cultivation uptake alone cannot establish net removal. | ghg-product-2011 |
| v_reporting | evidence | Report performed/skipped checks, source limits, uncertainty and unresolved identities/ranges. Technical consistency is separate from scientific, translation, methodology and regulatory approval. |  |
| v_initial_refrigerant_burden | initial supply, equipment service and leakage | Verify same equipment/cohort, asset provider inclusion, initial physical kg, matching campaign/lifetime service basis and product share, upstream supply/reclamation inventory, cumulative burden carryover and no duplicate embedded initial supply. Reject full initial manufacture charged to an installation campaign without the required service attribution. Verify recurrent external supply/maintenance separately, external regenerated makeup versus initial-fill identity restrictions, and no onsite recharge as new purchase. Physical initial/stored charge and measured leakage must not be scaled by manufacturing allocation; unknown life/provider boundaries make burden attribution incomplete. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Compatible non-food biomass supply for material/feed/fertilizer/energy studies |
| allowed_use | Only declared compatible species, route, state, solids, quality and boundary |
| excluded_use | Food/feed certification; universal algae mix; extracts/finished fuels; removal certification; incomparable fresh/dried ranking |
| required_metadata | All qualifiers; sites/time; input identities; upstream boundaries; stocks; allocations; solids; residual fate |
| required_quality_disclosure | Measured/estimated/unavailable coverage; blank UUIDs; no category ranges; uncertain emissions/carbon origin and missing chains |
| update_trigger | Species, trophic route, recipe, assets, state/moisture, non-food status, supplier, carbon source, emission, allocation or treatment changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| fao-seaweed-2003 | official_guidance | McHugh, A guide to the seaweed industry, FAO Fisheries Technical Paper 441 (2003), ch.1, especially 1.5; https://www.fao.org/4/y4765e/y4765e04.htm | Conditional cultivation/nursery decomposition; historic context only, no current economic/yield defaults |
| fao-other-uses-2003 | official_guidance | McHugh (2003), ch.9, especially 9.2–9.3; https://www.fao.org/4/y4765e/y4765e0c.htm | Non-food uses and cultivated feed precedent; whole dried/milled biomass versus extracts; no proof of actual lot unfitness |
| doe-algal-production | official_guidance | US DOE, Algal Production, updated 2026-05-25; https://www.energy.gov/cmei/fuels/algal-production | Open pond, attached growth and photobioreactor resource/operation coverage, no universal recipe |
| doe-algal-logistics | official_guidance | US DOE, Algal Logistics, updated 2026-06-02; https://www.energy.gov/cmei/fuels/algal-logistics | Harvest/dewatering/concentration and internal water recycling; conversion outside biomass gate |
| osu-algal-biomass-2015 | extension_guidance | Dunford, Algal Biomass Production, OSU FAPC-191 (2015); https://extension.okstate.edu/fact-sheets/algal-biomass-production | Conditional trophic, strain, nutrient, mixing/aeration/light and sanitation operations; no numerical culture prescriptions or carbon factor adopted |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), ch.6–9 and 11; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Reference consistency, allocation and separate carbon/avoided-emission disclosure; GHG standard only, not a complete multi-impact method |

Web sources retrieved 2026-12-09. No numerical literature inventory, culture recipe, range, fuel factor or removal factor is adopted.
