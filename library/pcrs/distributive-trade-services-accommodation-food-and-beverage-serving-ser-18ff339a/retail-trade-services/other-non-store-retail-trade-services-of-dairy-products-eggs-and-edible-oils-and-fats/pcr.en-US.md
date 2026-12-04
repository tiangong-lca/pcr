---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of sealed refined sunflower cooking oil


## 1. Scope and Applicability

Face-to-face temporary market-stall supply to final users of refined edible oil derived from Helianthus annuus seeds, in original sealed retail packages. Actual seed fatty-acid profile, additives, extraction/refining route, lot, supplier, package construction and size define separate configurations g; no brand, bottle shape, capacity, supplier or compositional example is an admission default. Different sunflower profiles remain distinct g, not an assumed equivalent oil. Retail admits dry inspection, closed-package handling and road transport/storage at recorded conditions.

Exclude crude/virgin/cold-pressed oils, oil blends with other botanical sources, hydrogenated/interesterified products, used cooking oil, margarine, dairy and eggs; business resale, fixed-shop/Internet/mail-order/vending/door-to-door routes. No retailer opening/decanting/blending/cooking/refining. Laboratory nonsale specimens may be opened under test_gate. Consumer travel, cooking and ordinary disposal after retained handover are outside. Actual excluded interventions require an explicit boundary revision before applicability, never omission of incurred resources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats |
| classification_refs | CPC 3.0 62422; narrower |
| covered_products | Face-to-face temporary market-stall supply to final users of refined edible oil derived from Helianthus annuus seeds, in original sealed retail packages. Actual seed fatty-acid profile, additives, extraction/refining route, lot, supplier, package construction and size define separate configurations g; no brand, bottle shape, capacity, supplier or compositional example is an admission default. Different sunflower profiles remain distinct g, not an assumed equivalent oil. Retail admits dry inspection, closed-package handling and road transport/storage at recorded conditions. |
| excluded_products | Exclude crude/virgin/cold-pressed oils, oil blends with other botanical sources, hydrogenated/interesterified products, used cooking oil, margarine, dairy and eggs; business resale, fixed-shop/Internet/mail-order/vending/door-to-door routes. No retailer opening/decanting/blending/cooking/refining. Laboratory nonsale specimens may be opened under test_gate. Consumer travel, cooking and ordinary disposal after retained handover are outside. Actual excluded interventions require an explicit boundary revision before applicability, never omission of incurred resources. |
| representative_product | Sealed refined sunflower cooking-oil class across brands and package constructions |
| production_route | Seed production/extraction/refining/filling to supplier dispatch -> road transport/holding -> stall inspection/handover -> claims and accountable final fates |
| market_state | Refined edible oil in original sealed packages at actual lot/condition |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of sealed refined sunflower cooking oil |
| How much | 1kg finally retained conforming net oil |
| How well | Actual declared lot, intact package and contractual acceptance; unknown qualification excluded |
| How long or cycle | One finite original cohort closed under c_cohort |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail supply of sealed refined sunflower cooking oil |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Actual g/profile/formulation/route/lot; package BOM; net-oil/tare/headspace basis; source B/D/gates; sites/owners/period; acceptance/return clocks/Q; calibration/uncertainty and unverified identity. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Mass | kg | Reference is1kg actual netoil, not whole-pack kg or nominal litres; Q follows c_cohort/c_mass. |
| m_native | all other rows |  |  | Retain each native unit and divide by Q once.1000kg=1t;3600s=1h; volume-to-mass uses actual matched density/temperature; count is not mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete seed-to-packaged-dispatch goods source plus responsible retail and claims closure |
| starting_condition_role | Goods-inclusive upstream interface and native retail collection |
| product_classification_scope | CPC3.0 62422; narrower |
| recursive_input_rule | Same original returns/transfers inherit the original vector; no recursive retail service input |
| upstream_dataset_requirement | Exact g/BOM, complete B/D and goods_gate/a_upstream ownership |
| disclosure | All reference_gate qualifiers and completion gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Face-to-face temporary market-stall supply to final users of refined edible oil derived from Helianthus annuus seeds, in original sealed retail packages. Actual seed fatty-acid profile, additives, extraction/refining route, lot, supplier, package construction and size define separate configurations g; no brand, bottle shape, capacity, supplier or compositional example is an admission default. Different sunflower profiles remain distinct g, not an assumed equivalent oil. Retail admits dry inspection, closed-package handling and road transport/storage at recorded conditions. | un62422; un624; fao-oils |
| reference_gate | retail | Reference is 1 kg finally retained conforming NET OIL at actual last accepted handover under c_cohort/c_mass; packaging, headspace gas and free external contamination are not oil. Record actual g, formulation and package BOM, lot/acceptance, source B/D/gates, sites/owners/period, density and temperature if used, calibration, return clocks, uncertain quantities and unverified identities. Exclude crude/virgin/cold-pressed oils, oil blends with other botanical sources, hydrogenated/interesterified products, used cooking oil, margarine, dairy and eggs; business resale, fixed-shop/Internet/mail-order/vending/door-to-door routes. No retailer opening/decanting/blending/cooking/refining. Laboratory nonsale specimens may be opened under test_gate. Consumer travel, cooking and ordinary disposal after retained handover are outside. Actual excluded interventions require an explicit boundary revision before applicability, never omission of incurred resources. | fao-oils |
| goods_gate | goods | Goods source includes seed production and land, extraction, actual refining, additives, utilities, direct emissions, wastes, capital/maintenance, all original primary/secondary packaging and transport through supplier dispatch. No zero-burden purchased oil. Physical and chemical refining or different antioxidant recipes retain exact separate source instances; a manufacturer example is not a universal recipe. Supplier filling gas/headspace is inside the goods source with actual material and quantity, not an assumed zero or a second retail input. | spack; fao-oils |
| source_gate | retail | Every actual material/service instance requires exact object/state/composition, provider or owned-operation contract, complete resource vector B, matching native output D>0, time/geography/source hash and explicit exclusions. Sources include energy, water/materials, equipment manufacture/maintenance/end-of-life, emissions and waste treatment. Define component-stage-location-interval ownership before use; do not add full service plus included components. Concurrent distinct components are not duplicates. Retail includes all accountable custody, failed sales, claims, replacements, samples, cleaning and causal waste through closure. |  |
| condition_gate | retail | At receipt, each custody change and release record seal integrity, leaks, light/temperature exposure, shelf-life/recall status and actual contractual acceptance, using lot-specific supplier stability information. No universal temperature, shelf-life, density or peroxide limit is adopted. Whole-period condition records and matched package net/gross checks are event and mass-balance evidence ONLY; unchanged net mass or intact seals cannot establish zero species exchange because opposite directions/species may cancel. Every reported nondetection or zero-within-uncertainty boundary requires validated species- AND direction-specific capture bounds for the actual package/condition and full-period coverage under c_condition. Missing such bounds is incomplete, not zero. Unexpected mass change, swelling, odour or deterioration triggers investigation. Internal oxygen reaction/headspace change is not automatically an external elementary exchange. | spack |
| test_gate | laboratory | Tests are required when retained supplier/packing records cannot establish actual net contents, identity or acceptance for the matching lot and condition; do not repeat tests already included in goods. One identified method/configuration/specimen-load/result run is one Item(s), including actual failed, blank and repeated runs separately. The complete source starts at specimen handover and includes transport, preparation, staff/instruments/space, energy/water/reagents, calibration and actual specimen emissions, residues and treatment. Manufacture of the original refined-oil specimen and its package remains in goods once; merchant sampling time remains work once. Exported specimens are excluded from retail stock/exposure after handover and destructive specimens from Q. Instrumental observations may characterize other matched stock, but actual specimen exchanges are owned only by the test source. Returned residues require exact state/receiver records, not an intact sealed-oil card. |  |
| waste_gate | retail | An unopened rejected retail pack is one measured assembled waste carrier with its exact original BOM, retained oil and headspace, accepted whole by the named receiver. Keep each configuration/receiver route a separate instance; this bounded complete object is not a mixed-waste selector. If physically opened or broken, replace that parent with actual separated oil and each material carrier; no parent plus child double count. Adhering oil/labels/caps remaining on a measured carrier are its composition, not additional waste mass. Unlisted separated aluminium, laminates or other materials require exact added cards and protocol extension before completion. Surface-cleaning service starts after separately collected free oil is removed and owns its actual absorbents, detergents, water, residual liquid and treatment; those residues are not also free-oil waste. Waste-output cards record carrier transfer only; treatment sources include waste haul once. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of sealed refined sunflower cooking oil | required | Actual scope_gate satisfied | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of sealed refined sunflower cooking oil (`retail`)

#### Inputs

##### Product flows

###### Refined sunflower cooking oil in original sealed retail packaging (`goods`)

One exact g complete source, native kg net oil at supplier dispatch; its packaging resources are included but packaging mass is not the oil activity. Original-equivalent transfers use c_goods.

- Selected flow: Refined sunflower cooking oil in original sealed retail packaging
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: fao-oils; spack

###### Road freight transport for packaged sunflower oil (`freight`)

One actual vehicle/provider/tour source under a_transport; actual package gross load, not net oil only. Merchant supplies and accountable reverse movements retain separate source instances.

- Selected flow: Road freight transport for packaged sunflower oil
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Sheltered packaged-oil storage service (`storage`)

Actual occupied/reserved storage volume-time with complete facility/capital/maintenance resources and actual conditioning. Product/package changes are reconciled under c_condition, not assumed absent.

- Selected flow: Sheltered packaged-oil storage service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_storage/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Temporary market-stall space service (`stall`)

Actual reserved site area-time; complete common facilities/security/site service. Exclude separately recorded merchant devices, work and spill cleaning.

- Selected flow: Temporary market-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Manual sealed-oil retail handling service (`work`)

Actual active merchant person-hours for inspection, handling, weighing, sampling, setup, cash and claims; source includes attributable scales/tables/tools capital and maintenance, excludes separately metered electricity and laboratory/provider resources.

- Selected flow: Manual sealed-oil retail handling service
- Flow property / unit: Time / h
- Amount rule: A_work/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Grid electricity delivered to merchant equipment (`electricity`)

Actual imported meter kWh at matched voltage/geography/period; remove identical power already inside another complete service.

- Selected flow: Grid electricity delivered to merchant equipment
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Electronic retail payment-processing event service (`payment`)

One unique provider/stage/type/result event under c_payment, not a sale or monetary fee. Distinct actual failed/reversed events count in their own cells. Its complete target resource factor is formed only after c_target_resources component attribution; all-provider average factors are diagnostics, not admissible substitutes. Preserve the native activity and the zero-activity absolute-resource path.

- Selected flow: Electronic retail payment-processing event service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Oil-contaminated handling-surface cleaning service (`cleaning`)

One actual method/formulation-specific complete surface operation after free oil collection; includes its exact water/chemicals/absorbents, equipment, effluent and residue treatment. Never duplicates collected free-oil carrier.

- Selected flow: Oil-contaminated handling-surface cleaning service
- Flow property / unit: Cleaned surface area / m2
- Amount rule: A_cleaning/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_services`
- Sources: 

###### Packaged sunflower-oil analytical run service (`laboratory`)

One actual method/configuration/specimen-load/result run under test_gate and c_lab; complete attributable resources and post-handover specimen exchanges/residues. No second oil/package manufacture. Its complete target resource factor is formed only after c_target_resources component attribution; all-provider average factors are diagnostics, not admissible substitutes. Preserve the native activity and the zero-activity absolute-resource path.

- Selected flow: Packaged sunflower-oil analytical run service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_laboratory/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab`
- Sources: 

###### Uncoated kraft-paper retail carrying bag (`kraft`)

Actual first-use net material kg plus causal unused discard for one declared construction/recipe. Supplier-original packing already in goods is excluded; reuse is not another manufacture.

- Selected flow: Uncoated kraft-paper retail carrying bag
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: 

###### Corrugated fibreboard protective carton (`board`)

Actual first-use net material kg plus causal unused discard for one declared construction/recipe. Supplier-original packing already in goods is excluded; reuse is not another manufacture.

- Selected flow: Corrugated fibreboard protective carton
- Flow property / unit: Mass / kg
- Amount rule: A_board/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: 

###### Low-density polyethylene protective film (`ldpe`)

Actual first-use net material kg plus causal unused discard for one declared construction/recipe. Supplier-original packing already in goods is excluded; reuse is not another manufacture.

- Selected flow: Low-density polyethylene protective film
- Flow property / unit: Mass / kg
- Amount rule: A_ldpe/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_materials`
- Sources: 

###### Treatment service for discarded unopened retail pack of refined sunflower oil (`treat_pack`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for discarded unopened retail pack of refined sunflower oil
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pack/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for collected waste refined sunflower oil (`treat_oil`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for collected waste refined sunflower oil
- Flow property / unit: Mass / kg
- Amount rule: A_treat_oil/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for separated soda-lime glass oil-container waste (`treat_glass`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for separated soda-lime glass oil-container waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_glass/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for separated polyethylene terephthalate oil-container waste (`treat_pet`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for separated polyethylene terephthalate oil-container waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pet/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for separated steel oil-container waste (`treat_steel`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for separated steel oil-container waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_steel/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for separated high-density polyethylene oil-package closure waste (`treat_hdpe`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for separated high-density polyethylene oil-package closure waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_hdpe/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for separated polypropylene oil-package closure waste (`treat_pp`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for separated polypropylene oil-package closure waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pp/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for discarded uncoated kraft-paper carrying bag (`treat_kraft`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for discarded uncoated kraft-paper carrying bag
- Flow property / unit: Mass / kg
- Amount rule: A_treat_kraft/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for discarded corrugated fibreboard carton (`treat_board`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for discarded corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: A_treat_board/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment service for discarded low-density polyethylene film (`treat_ldpe`)

Actual accepted carrier kg at one exact receiver/route/stage; complete source includes collection, haul, rejected/reverse movements and treatment. No duplicate treatment attached to the waste output.

- Selected flow: Treatment service for discarded low-density polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Market-stall retail supply of sealed refined sunflower cooking oil (`retail_service`)

One kg finally retained conforming net oil in original sealed retail packs, not whole-package kg or nominal litres.

- Selected flow: Market-stall retail supply of sealed refined sunflower cooking oil
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_goods`
- Sources: 

##### Waste flows

###### Discarded unopened retail pack of refined sunflower oil (`waste_pack`)

Actual complete original package carrier with retained oil and exact BOM, measured whole kg; only intact whole-receiver acceptance under waste_gate.

- Selected flow: Discarded unopened retail pack of refined sunflower oil
- Flow property / unit: Mass / kg
- Amount rule: A_waste_pack/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Collected waste refined sunflower oil (`waste_oil`)

Actual free liquid oil carrier with measured contamination, separate from cleaning effluent and oil still attached to another carrier.

- Selected flow: Collected waste refined sunflower oil
- Flow property / unit: Mass / kg
- Amount rule: A_waste_oil/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Separated soda-lime glass oil-container waste (`waste_glass`)

Actual separated glass carrier with retained contamination; no parent packaged-oil mass again.

- Selected flow: Separated soda-lime glass oil-container waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_glass/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Separated polyethylene terephthalate oil-container waste (`waste_pet`)

Actual PET bottle carrier with its remaining label/oil; excluded detached components are separately weighed.

- Selected flow: Separated polyethylene terephthalate oil-container waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_pet/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Separated steel oil-container waste (`waste_steel`)

Actual steel can carrier with documented coating/oil residue; not an aluminium can.

- Selected flow: Separated steel oil-container waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_steel/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Separated high-density polyethylene oil-package closure waste (`waste_hdpe`)

Actual detached HDPE closure and documented liner/contamination; not a closure still counted on its parent.

- Selected flow: Separated high-density polyethylene oil-package closure waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_hdpe/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Separated polypropylene oil-package closure waste (`waste_pp`)

Actual detached PP closure with documented liner/contamination; other polymers are distinct identities.

- Selected flow: Separated polypropylene oil-package closure waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_pp/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded uncoated kraft-paper carrying bag (`waste_kraft`)

Actual bag carrier and remaining contamination; exact construction source, no duplicate attached oil.

- Selected flow: Discarded uncoated kraft-paper carrying bag
- Flow property / unit: Mass / kg
- Amount rule: A_waste_kraft/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded corrugated fibreboard carton (`waste_board`)

Actual board carrier and contamination, including supplier packing becoming retail waste without new manufacture.

- Selected flow: Discarded corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: A_waste_board/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded low-density polyethylene film (`waste_ldpe`)

Actual separated LDPE film carrier and contamination; distinct from PET/HDPE/PP.

- Selected flow: Discarded low-density polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: A_waste_ldpe/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_upstream | goods | Separate traceable cultivation, crushing/refining, filling and energy operations first; attribute post-separation operations directly to their actual output. At each remaining joint-output gate retain one complete disjoint component pool, all useful outputs and actual destinations. Physical allocation requires an evidenced representative relationship that can actually be used to attribute that component to every beneficiary, not dry mass of unlike seed/straw, oil/meal/hulls or refining co-products merely because all are materials. Use measured component-native requirements d_ik and all-beneficiary component closure under c_target_resources where such requirements are uniquely established; deduct only the same component demand already directly covered. A physically plausible mechanism alone is insufficient to prescribe a unique share. Where no representative usable physical relationship can be established or used (including intrinsically inseparable attribution among different functions), the PCR fixes the WHOLE corresponding residual component pool to c_upstream_value; do not choose the lowest result or apply economic shares to an already admitted physical component. Missing obtainable meters, normal parameters or validation for an established usable physical method is a field-data gap, not permission to switch. All useful outputs remain included, including low-value marketed co-products; this PCR does not adopt the source optional low-value residue cut-off. Disposed waste and internal recirculation are not denominator products; responsible loss/waste treatment remains once in the useful-output pool. Retain stage-specific inherited vectors without applying the share again. Independently separated process-heat/electricity cogeneration retains the existing actual net-delivered energy method in consistent MJ (electricity kWh*3.6; heat mass times delivered-minus-return enthalpy); all actual useful energy outputs and conversion losses enter the same plant boundary, with no default heat credit or substitution. Do not substitute material dry mass or a combined material/energy sum for distinct units. Unknown fate, allocation relationship, price or delivered-energy evidence is incomplete. | fao-feeds-2016; ghg-product-2011; ghg-chp-2006 |
| a_resources | retail | For retail service components use c_target_resources complete/partial direct attribution and matched remaining same-component demand; do not subtract direct vectors then retain an unchanged original demand denominator. Gross, evidenced already-residual and complete target-attributed sources follow their distinct paths, with reconstructed original full-component coverage. Fix drivers: metered electricity; remaining unmetered device power by calibrated load*time; active person-time for work; reserved stall area-time; occupied/reserved storage volume-time; surface cleaned area by method for cleaning. Capital and maintenance use the same asset lifetime physical driver over all beneficiaries, retaining idle/setup burden in the numerator. Shared ownership is component-specific; coincident time alone does not remove independent assets. Normal native activity remains independently observed; target factor is actual X/A, not a provider all-user average. Zero native activity with owned resources keeps original-cohort absolute ownership under c_target_resources. |  |
| a_transport | freight | Define each closed vehicle tour from depot departure to return, with unique loaded/empty/reverse/dwell segments. Apply c_target_resources separately to each owned transport component: remove a complete beneficiary only when its full component vector and complete matching load-distance demand are both covered; partial direct attribution removes only measured covered demand of that same component, retaining the beneficiary remaining demand. Residual whole-tour resources follow remaining actual gross-load-distance demands over ALL remaining beneficiaries; do not infer covered demand from D/B burden shares or remove a beneficiary for another component direct work. Empty/reposition/dwell and lifetime vehicle/infrastructure share enter the vector once; standing lifetime resources use tour vehicle-hours/all lifetime tour vehicle-hours, with off-tour idle burden retained. Independently observed native A_t is FULL actual target loaded kg*km/1000 tkm, not the remaining allocation driver; f_t=X_t/A_t so A_t/Q*f_t=X_t/Q once. Do not repeat tour factors per segment. Nonzero resources with zero native activity keep absolute original-cohort responsibility under c_target_resources; missing ownership/demand is incomplete. Exclude waste haul and supplier/laboratory-contained transport. |  |
| a_losses | retail | Failed sales, breakage, causal cleaning, discarded oil and failed replacements retain original goods and causal services in the cohort once; no avoided-product or waste credit. A recoverable original transfer carries its documented original goods vector to the receiving cohort under c_goods; retailer-caused resources remain with their cause. A sold secondary product requires explicit additional product allocation before completion, not negative waste. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | Raw measurement and traceability record | g; original_id; entitlement; lot; formulation; seed_profile; refinery_route; package_BOM; filling_checkweigher; G; T; H; E; oil_M; V_T; rho_T; calibration; sampling_probabilities; stability_and_release; claim_clock; physical_returns; U_dispatch_equivalent; T_transfer_vector; B; D; all_upstream_coproducts; stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; five_year_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; sensitivity_dry_mass; sensitivity_energy; stratum_id; N_h; n_h; sampling_frame; random_selection; pi_h; sampled_original_id; I_final_retained; z_tare_gas; s_y; estimator_weights; G_E_uncertainty; T_H_covariance; common_calibration_error; noninvasive_measurement_validation; matched_state_validity | Supplier/source owner signs exact lot/formulation, all source stages and complete component pools/outputs, usable physical-model decision and actual component-demand records or mandatory c_upstream_value five-year gate valuation, sensitivity and source-stock/dispatch reconciliation; packaging BOM and filling records remain independent. Merchant records each original receipt, seal/condition, gross movement, actual acceptance and claim clocks; verifies matched tare/net checks and density when used under c_mass. Reconcile original vectors and current physical masses separately through c_cohort/c_goods/c_balance. Retain lot-specific uncertainty and laboratory links; no nominal label quantity substitution. If T/H are sampled, implement the fixed c_mass stratified simple-random design before outcomes and retain every selected original including later unretained ones; record y=I*z and weighted retained-domain totals. Confirm measurement did not change fate and that headspace state matches. Calculate finite-population sampling variance plus weighted measurement covariance and propagate to Q/A/Q; convenience means or nominal weights are prohibited. | kg; m3; kg/m3; degC; timestamp | Every receipt/movement/handover and lot/package/condition change | Complete responsible original cohort and all associated intervals | Supplier, packer and every responsible retail custody site | per reference flow | Signed original records, source hashes, calibration, reconciliation and uncertainty |
| cp_services | retail | freight; storage; stall; work; electricity; payment; cleaning | Raw measurement and traceability record | owner; component_stage_interval; exact_contract; B; D; gross_residual_allocated; all_direct_parts; all_beneficiaries; lifetime_driver; tour_segments; gross_kg; km; vehicle_h; m3; m2; h; person_s; kWh; cleaned_m2; cleaning_formulation_effluent; payment_event_type_result; core_s; terminal_s; source_hash; calibration; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | Carriers retain complete closed-tour routes/GPS/scale loads and all-beneficiary vector. Site/storage owners measure dimensions, reserved intervals, complete facility resources and asset lifetime; merchant meters electricity and person-time. Cleaner records actual formulation, surfaces, water/absorbents and waste source after separate free-oil collection. Provider supplies unique typed payment events and actual resource drivers. Apply a_resources/a_transport/c_native/c_payment; reconcile all-user totals and component exclusions with signed source records. For freight, storage, stall, work, cleaning and payment: the responsible provider supplies component raw meters/task logs, all I/F/J beneficiary IDs, complete and partial direct resource receipts, matched removed physical demand, remaining component drivers and all-user coverage at each event/run and source-period closure. Merchant/source owner reconciles sum_all X to the full owned component B, actual target membership, native A and original-cohort/stock carry. Retain calibration and signed source-version evidence. Bind only target X/A under c_target_resources; any earlier B/D collection is diagnostic, never an all-provider average target factor. A=0 uses separately identified absolute responsibility and disjoint source-component IDs; missing actual ownership/driver evidence is incomplete. | tkm; m3*h; m2*h; h; kWh; Item(s); m2; core*s; byte; byte*h; person*s; m2*s | Every tour/event/meter interval and contract/source/asset change | Complete responsible original cohort and all associated intervals | All actual transport, storage, stall, merchant, cleaning and provider sites | per reference flow | Signed original records, source hashes, calibration, reconciliation and uncertainty; component-level direct/remaining-demand reconciliation; target-factor proof and zero-activity ownership |
| cp_materials | retail | kraft; board; ldpe | Raw measurement and traceability record | material_id; recipe_BOM; original_owner; opening; receipts; first_use_kg; unused_discard; reuse; closing; source_B_D; calibration | Merchant identifies every additional packaging member and weighs first use and causal unused discard by material/construction. Reconcile stock, receipts and reuse; supplier-original pack manufacture is in goods only. Unlisted new packaging requires exact cards and the same measurement/source method before completion. | kg | Every packing/material receipt/discard and stock closure | Complete responsible original cohort and all associated intervals | Merchant and supplier packing interface | per reference flow | Signed original records, source hashes, calibration, reconciliation and uncertainty |
| cp_lab | retail | laboratory | Raw measurement and traceability record | run_id; lot; specimen; method; configuration; specimen_load; result; blank_repeat; sample_handover; direct_resources; all_run_ids; B_cell; D_cell; target_X; staff_person_s; instrument_s; room_m2_s; lifetime_s; reagents; water; energy; actual_sample_exchange; residue_state_receiver; shipment_owner; uncertainty; calibration; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | Competent laboratory records actual lot-stratified sampling and net-content/identity/acceptance method validation, raw readings, calibration, blanks and uncertainty. Count performed method/configuration/load/result runs, including failures. Obtain complete all-user resources and native denominators under c_lab, sample shipment, exact altered residue states and receiver receipts. Record actual post-handover sample exchanges only inside the test source; reconcile specimens with retail inventory and Q exclusions. For laboratory: the responsible provider supplies component raw meters/task logs, all I/F/J beneficiary IDs, complete and partial direct resource receipts, matched removed physical demand, remaining component drivers and all-user coverage at each event/run and source-period closure. Merchant/source owner reconciles sum_all X to the full owned component B, actual target membership, native A and original-cohort/stock carry. Retain calibration and signed source-version evidence. Bind only target X/A under c_target_resources; any earlier B/D collection is diagnostic, never an all-provider average target factor. A=0 uses separately identified absolute responsibility and disjoint source-component IDs; missing actual ownership/driver evidence is incomplete. | Item(s); kg; s; person*s; m2*s; kWh | Each actual run; every changed lot/method/configuration and residue stage | Complete responsible original cohort and all associated intervals | Sampling site, actual laboratory, courier and residue receivers | per reference flow | Signed original records, source hashes, calibration, reconciliation and uncertainty; component-level direct/remaining-demand reconciliation; target-factor proof and zero-activity ownership |
| cp_condition | retail | goods; storage; laboratory | Raw measurement and traceability record | lot_package_g; seal_leak; T_light_time; stability_source; gross_net_series; control_package; uncertainty; capture_method; area_m2; E_sample_m2_h; E_actual_m2_h; gradient; gas_species; direction; time_resolution; full_period_strata; detection_quantification_bounds; blank; actual_inlet_outlet_flow_concentration; temperature_pressure_composition_compressibility; volume_conversion; enclosure_stock; leakage_recovery; lab_handover; excluded_specimen_exposure | Custody owners record complete transport/storage/stall conditions and package events and reconcile gross/net observations with calibration uncertainty; these alone do not establish zero species exchange. Competent test owner implements only the c_condition calibrated species-resolved capture method for every relevant actual package/condition stratum, validates directional time resolution, detection/recovery bounds and full-period coverage. Retain actual/standard gas-basis conversions, sample and non-test area-time, matched geometry/barrier/gradient and no duplicated correction. Report each direction uncertainty interval, never infer zero from no net change. Laboratory owns actual post-handover specimen exchanges; unexpected leakage is physically collected separately. | kg; m2; h; Pa; degC; m3/s; kg/m3; s | Whole custody period; each handover/event and changed condition | Complete responsible original cohort and all associated intervals | Actual custody sites and matched test setting | per reference flow | Signed original records, source hashes, calibration, reconciliation and uncertainty |
| cp_waste | retail | treat_pack; treat_oil; treat_glass; treat_pet; treat_steel; treat_hdpe; treat_pp; treat_kraft; treat_board; treat_ldpe; waste_pack; waste_oil; waste_glass; waste_pet; waste_steel; waste_hdpe; waste_pp; waste_kraft; waste_board; waste_ldpe | Raw measurement and traceability record | carrier_id; parent_child; original_BOM; retained_oil; composition; generated_whole_kg; stage; receiver; accepted_rejected_kg; stock; movement_id; partial_treatment; haul_owner; B_D_hash | Merchant weighs every actual whole packed reject or separated carrier, records exact BOM/material/attached oil and parent-child replacement. Receiver supplies stage-specific accepted/rejected mass, treatment/haul source and returned or partially treated state. Reconcile all stocks and movement IDs with c_waste; sealed package assembly is accepted only when the actual receiver contract treats that exact whole carrier. An undefined mixed bin is insufficient. | kg | Every generation/transfer/receiver stage and stock closure | Complete responsible original cohort and all associated intervals | Actual merchant, storage and waste receivers | per reference flow | Signed original records, source hashes, calibration, reconciliation and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | goods; freight; storage; stall; work; payment; cleaning; laboratory | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. For an already-residual source reconstruct original B_k as R_k plus all original complete Full_ik and partial D_ik vectors, with their complete component coverage and matched demand receipts; R_k alone cannot certify full closure. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. Apply the record's applicable original-ID resource carry once to obtain net X_target before forming a target factor. If no carry applies, X_target=X_gross. An already-attributed source must declare whether that same carry is already applied and identify the carried component IDs; apply only outstanding carry, never subtract it twice. The independently observed A is the card's actual native activity for that same target scope under its existing activity-carry rule; raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the applicable stock/resource carry is performed once on the assembled vector before the final reference normalization, not on each part and again on the whole. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | Before receipt fix a finite original-lot retail cohort and responsible merchant. Track unit/entitlement IDs, split/merge, every gross handover, physical return, refund, replacement, sample, recovery and final fate. Q=sum actual net oil kg finally retained conforming at each last accepted handover; if T/H are sampled, use exactly the c_mass weighted retained-domain Q_mass and uncertainty instead of a sum of nominal per-unit estimates. Reverse returned entitlement portions before adding replacements once. Refund alone is not a physical return. Record actual acceptance criteria and return/claim trigger, duration, timezone and settlement; no default days. Unclosed stocks/fates/claims or Q<=0 prevent a completed unit result; late events reopen a linked corrected version. | original_id; entitlement; I_final_retained; matched_net_oil_M_or_weighted_Q_mass; acceptance; gross_handover_return; replacement; claim_clock; final_fate | Q; closed_entitlement_ledger |  |
| c_mass | goods; retail_service | For every original unit j record calibrated gross mass G_j and separately removed external contamination E_j at the relevant dispatch or last accepted handover. Structural tare T excludes enclosed gas and includes container/closure/label; measure it on clean dry empty components with residual-oil and buoyancy corrections. Internal gas H uses actual headspace volume times measured matching gas-mixture density at recorded temperature/pressure, or validated direct gas-mass measurement. Direct net oil is M_j=G_j-E_j-T_j-H_j. Actual oil-volume conversion is M=V(T)*rho(T) using measured same-lot density at that same temperature, not label volume or water density. Where T/H are sampled, fix equal-probability simple random sampling WITHOUT replacement before outcomes within each declared homogeneous package-BOM/lot/headspace-condition stratum h: N_h originals, n_h sampled originals, inclusion pi_h=n_h/N_h. Retain the complete frame, random-selection record and linked original IDs. The T/H measurement must not alter the sampled units or their sale/return fate (for example linked pre-fill structural measurements and validated matched-state nondestructive headspace determination); destructive specimens are excluded from this estimator and Q and accounted under test_gate. For each sampled original at its matched final state let z_j=T_j+H_j and I_j=1 only if finally retained conforming, otherwise0. Estimate the retained tare-plus-gas total as Zhat_R,h=(N_h/n_h)*sum_sample(I_j*z_j), not retained-count times an unweighted convenience mean. Then Q_mass=sum_ALL_finally_retained(G_j-E_j)-sum_h Zhat_R,h; c_cohort uses these same final-entitlement indicators and this mass estimate. Report each estimated unit Mhat separately as an estimate, never measured M_j; use the weighted domain total for Q. Sampling variance per stratum is V_samp,h=N_h^2*(1-n_h/N_h)*s_y,h^2/n_h where y_j=I_j*z_j and s_y is the sample standard deviation; independent stratum variances sum. Add calibrated G/E and T/H/gas-density measurement variances and actual shared calibration/within-stratum covariances using the same estimator weights, retaining common systematic errors rather than treating them independent; propagate the combined uncertainty into Q and every A/Q ratio. For the linear uncertainty regime use Var(A/Q)=Var(A)/Q^2+A^2*Var(Q)/Q^4-2*A*Cov(A,Q)/Q^3; retain shared numerator/denominator covariance. If linearisation is invalid, propagate the documented joint bounds through the ratio; a Q bound containing zero prevents a finite completed unit result. Require n_h>=2 when n_h<N_h; a census has zero sampling variance but still measurement uncertainty. Missing original linkage, changed unmatched headspace state, nonrandom/missing samples, sampling-induced fate changes, unrepresented strata or unresolved covariance/model bounds prevents this estimate; obtain complete matched direct records or a valid new stratum sample before completion. No fixed sample size, tare, headspace, density or standard fill is assumed. | G_j; E_j; T_j; H_j; headspace_volume; gas_density_T_P; V_T; rho_T; stratum_N_h_n_h_pi_h; sample_I_j_z_j; measurement_covariance | M_j_or_Mhat_j; Zhat_R_h; Q_mass; mass_uncertainty |  |
| c_upstream_value | goods | For each a_upstream economic component k, declare its separation gate/period, gross B_k or evidenced already-residual R_k and disjoint complete/partial direct vectors. Reconstruct gross closure as original B_k=R_k+sum original complete Full_ik+sum original partial D_ik; R alone does not evidence full coverage. Retain F only for complete same-component attribution with evidence that no part of that beneficiary remains in R; X_i=Full_ik for F. All other actual useful residual beneficiaries form J, including partially direct outputs; direct D_j within J is added once, not another whole output exclusion. The common residual is fixed to every j in J at that gate: v_j=q_j*p_j, s_j=v_j/sum_J v, X_j=D_j+R_k*s_j. Sum_F Full+sum_J X must reconstruct original B. Monetary shares do not purport to measure physical demand already covered by D and cannot authorize physical-driver subtraction. q_j is independently measured qualifying production in that output native unit, including closing stock and useful output retained internally for an actual function; p_j is its matching undistorted average same-gate price per native unit over the preceding five complete years, common currency and price basis. Compute p_j as the total evidenced comparable same-gate value over the window divided by its corresponding sold native quantity, after common-currency/reference-price-basis conversion; use evidenced representative same-function gate transactions for an internally retained or unsold output. Retain actual annual quantities/values, currency conversion and evidence for the whole window; verify representative production conditions and remove documented brand, related-party or supply-constraint price distortions with evidenced same-function market values, never a modeller preferred quote. If representative comparable five-year gate values cannot be established, keep the affected pool incomplete; do not invent prices or silently use retail exit prices for intermediate outputs. No price of disposed waste, disposal fee, negative burden, omitted zero/negative-valued useful output or zero value denominator is permitted; classify actual destination and establish a defensible positive value for every useful output before completion, otherwise block that pool. Products with the same essential function are grouped before valuation; a homogeneous group splits its vector by measured same-state output mass, not consumer brand premium. Include all groups in one denominator, and add only disjoint direct post-separation operations. Quantify dry-mass and measured energy-content sensitivity for the same complete material-output set and boundaries; these sensitivity results do not replace the fixed baseline. Supplier/source owner signs component scope, physical-usability decision, output destinations, values and all-member closure. Reconcile opening inherited vectors plus current production/direct operation vectors with disjoint dispatch, closing-stock and other-transfer vectors by original lot. A homogeneous lot split carries its original production share, not a new share based on moisture-changed mass. Production losses and their treatment remain in useful outputs once; later stock loss retains original-cohort responsibility. Only actual dispatch V_dispatch divided by its matching measured dispatched net-oil D is an admitted goods factor; never full-period X divided by dispatch while also carrying unsent stock. | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; five_year_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; sensitivity_dry_mass; sensitivity_energy | X_output; goods_dispatch_factor | fao-feeds-2016; ghg-product-2011 |
| c_goods | goods | For each source g use A_goods,g=U_g-T_g in original dispatch-equivalent NET OIL kg. U contains each introduced original or inherited incoming original vector once; T is documented recoverable outgoing original vector expressed on the SAME original dispatch basis. Link sending/receiving IDs and vector fractions; never use changed current wet/gross mass or an assumed current oil fraction. Internal returns/resale do not recreate U. Losses/destructive samples remain in U-T. Source f_g=V_dispatch,g/D_g follows goods_gate/a_upstream/c_upstream_value with actual original-lot dispatch vector only and independently measured matching dispatched net oil D. Reconcile inherited opening, production, dispatch, closing-stock and other-transfer vectors; full-period production burden is not a dispatch vector. Sum_g(A_goods,g*f_g)/Q; never set A_goods=Q. Received transfer inherits the exact outgoing vector, all combined transfers cancel, causal retail service burdens stay with their cause. | U_g; T_g_dispatch_equivalent; original_vector_links; B_g; D_g; Q | A_goods_g; goods_burden_per_Q |  |
| c_native | all input rows | Independently collect native A: gross load*km/1000 tkm; measured occupied/reserved m3*hours; reserved m2*hours; active person-seconds/3600 h; meter kWh; method-specific actually cleaned m2; first-use material kg plus causal unused discard, excluding original packing already in goods. For freight, storage, stall, work and cleaning, use exact target f=X/A under a_resources/a_transport/c_target_resources, with full independently observed native A separate from the remaining allocation driver; provider B/D is diagnostic only. Other already matched electricity/material source factors keep their own native unit and complete disjoint coverage. Contribution A/Q*f normalises once. Owned operations have the same complete resource contract, not zero service. Record all-beneficiary and lifetime denominators; no invoice-price activity. | gross_load_kg; km; storage_m3_h; stall_m2_h; person_s; meter_kWh; cleaned_m2; first_use_discard_kg; attributed_B_D; Q | A_freight; A_storage; A_stall; A_work; A_electricity; A_cleaning; A_kraft; A_board; A_ldpe; native_burden_per_Q |  |
| c_payment | payment | For each actual provider/configuration/stage/type/result cell, A_payment_cell is the independently logged unique target event count, including actual failed, retry, authorization, capture, settlement, refund, reversal and dispute work as applicable. Duplicate exports do not create events; different real stages have disjoint components. D_cell counts all actual matching provider events and B_cell their complete source-owned resources for reconciliation only. Assign directly measured event CPU/network/storage/retention/work components first under c_target_resources. Residual processing uses actual active CPU core-seconds, network uses measured transferred bytes, retention/storage uses occupied byte-hours, terminal standing resources use actual reserved terminal-seconds across all sessions, provider staff uses active person-seconds and room resources use occupied/reserved area-time. Each physical component has its own all-beneficiary period and matching driver; causal applicability/calibration for the actual component/configuration must be evidenced, otherwise that source is incomplete. Capital and maintenance are separate source-owned components under the existing lifetime/all-user rules, with setup/idle/failed resources retained and no full-device plus included-part duplication. No unlike-unit addition or event-count allocation is permitted by this rule. Form X_target,cell from actual target components under c_target_resources, not A_payment_cell*(B_cell/D_cell). For positive A_payment_cell use f_target,cell=X_target,cell/A_payment_cell and sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q once; Q means this record's final qualified reference denominator, including Q_g where configuration-specific. Zero activity, direct/residual/full attribution and once-only original resource carry follow c_target_resources. Fees, sales counts or monetary refunds do not measure physical work. Keep merchant work, separately metered electricity and source-covered terminal/provider components disjoint. Only complete cash and processor records proving a cash-only cohort may establish that electronic payment did not occur; missing electronic data alone is insufficient. | unique_provider_stage_type_result_event_ids; B_cell; D_cell; core_s; terminal_s; staff_person_s; attributed_X; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_lab | laboratory | One native Item(s) is one actually initiated run with immutable run ID, method/version, provider/configuration, specimen-load stratum, blank/sample role and terminal result; actual failed, aborted, repeated and blank runs remain, duplicate logs/bookings do not create work. Keep each service kind/cell and native target A independently observed. Collect the complete all-provider B_cell and D_cell for reconciliation only. Fix separate residual drivers: actual active staff person-seconds, occupied/reserved laboratory area-time in m2*s and active instrument-seconds across all actual beneficiaries. Instrument capital/maintenance uses complete all-user lifetime active instrument-seconds, retaining setup/idle burden in its numerator, separately from operating energy. Staff, space and instrument quantities cannot be added together. The complete source owns actual specimen courier stages, laboratory custody and altered-specimen gas uptake/releases and residues; original specimen goods/package manufacture is inherited once through goods and excluded from the test source. For each component apply c_target_resources to the actual run/beneficiary portions and sum to X_target,c; positive A_c (A_target,p or A_laboratory for the corresponding card) gives f_target,c=X_target,c/A_c and (A_c/Q)*f_target,c=X_target,c/Q once. Do not use the all-run B_cell/D_cell or X_cell/D_cell as the target factor, even with identical method/result labels. A complete already-attributed target vector is preserved unchanged. Zero-activity resources, incomplete positive-residual allocation, stock carry and missing source/specimen/residue evidence follow c_target_resources; unknown is never zero. | performed_run_ids; method_configuration_load_result; direct_resources; all_user_person_instrument_area_time; lifetime_instrument_time; B_cell; D_cell; X_target; specimen_ownership; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_target; X_target; f_target; laboratory_resources_per_reference |  |
| c_condition | goods; storage; laboratory | This PCR fixes the calibrated species-resolved external capture method; generic permeability/permeance or literature coefficients are not an alternative estimator. Use actual package configurations and custody-condition strata with full-period coverage, matched blank, validated leakage/capture recovery and external-enclosure storage correction. For species s and each disjoint direction-resolving interval, J_s=integral(F_out*C_s,out-F_in*C_s,in)dt+DeltaS_s-J_blank,s, with F in actual m3/s, C in kg species/m3 at the SAME measured temperature/pressure, dt seconds and S external-enclosure species kg. Convert any standard-state gas-volume or concentration report to that same actual basis using measured gas composition, temperature, pressure and applicable compressibility; retain the conversion equation and uncertainty, never mix standard and actual volumes. If raw observation has a recovery correction, apply independently measured recovery once; do not divide an already corrected result again. Accumulate positive outward and negative inward magnitudes separately, including opposite intervals; a near-zero net J or package mass residual cannot bound either gross direction. Establish detection/quantification and recovery uncertainty bounds for EACH species/direction, with sampling frequency validated to resolve reversals and coverage of every actual package/condition interval. Nondetection is a recorded bounded interval, not exact zero. Derive r_s,dir=direction-specific external kg / measured sample package area-time E_sample in m2*h; use only actual matched non-test E_actual=integral(area_m2*dt_h), where dt_h=dt_s/3600. A_s,dir=sum_strata(r_s,dir*E_actual); propagate direction-specific bounds identically. Package geometry, barrier thickness/composition, temperature, humidity and gradients must match; no extra thickness, gradient or temperature multiplier on the already condition-matched measured rate. Test specimens after handover are excluded from retail E_actual and their actual exchanges belong solely to the test source. Internal headspace consumption is not separately added as external uptake. Before reporting any such exchange add exact species/direction/medium cards and their collection fields; incomplete species coverage, unresolved directional bounds or unsupported extrapolation keeps the affected result incomplete. | species_direction; F_in_out; C_in_out; dt_s; DeltaS_s; J_blank_s; recovery; actual_T_P_composition; detection_direction_bounds; E_sample_m2_h; E_actual_m2_h; matched_conditions | J_s_dir; r_s_dir; A_s_dir; directional_uncertainty_bounds |  |
| c_balance | retail | Keep separate net oil, whole-pack gross, each packaging material, test export and waste ledgers. For each consistent physical basis: opening+original receipts+gross physical customer returns+transfers_in+verified external uptake = gross customer dispatch+transfers_out+new waste+sample export+verified external release+closing. Gross dispatch includes later returned handovers; Q is final retained oil, not gross dispatch. Internal carrier splitting cancels in the combined balance; parent packaged waste or separated children, never both at the same transfer. Lab export is an internal service transfer carrying original vector, not recovery credit or sale; lab source separately balances actual specimen gases/liquids/solids/residues. Supplier-return recoverable vector and actual changed physical mass are distinct ledgers. Oil still attached to packaging stays in that carrier composition and is not counted again in free-oil waste. Unknown differences are unresolved, not fabricated emissions or missing-zero. | opening; original_receipts; gross_returns_dispatch; transfers; sample_export; new_waste; verified_external_uptake_release; closing; parent_child_links | oil_balance_residual; package_material_balance_residual; waste_and_sample_ledger_reconciliation |  |
| c_waste | all waste and treatment rows | A_waste,i is newly generated physical carrier kg at its defined custody transfer; A_treat,i,s is actual accepted kg at each exact nonoverlapping treatment stage. Link parent/children, receiver, accepted/rejected kg, return/re-dispatch and stocks. Do not repeat a completed stage after rejection or multiply fate shares twice. Each exact treatment source includes all waste haul and causal reverse movement, so freight excludes it. Actual partial treatment is attributed even if a later receiver rejects; zero accepted kg with incurred service needs its actual attributable vector, not a zero multiplier. Unidentified route/carrier or unresolved stocks block completion. | carrier_parent_child_id; stage_receiver; generated_kg; accepted_rejected_kg; stock; partial_treatment; source_B_D_or_attributed_X; Q | A_waste_i; A_treat_i_s; treatment_burden_per_Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | goods; freight; storage; stall; work; payment; cleaning; laboratory | Completion requires c_target_resources I/F/J membership, direct-resource/physical-demand pairing, all-user component closure, actual target X and independently observed native A. Reject a provider B/D average used as target source; missing values or owner are unresolved, not zero. Source and field inventories must have disjoint component IDs for native, carried and zero-activity absolute paths. | Raw component meters/task logs; source versions; signed attribution and reconciliation; target/native/absolute path register |
| q_identity | retail | Every concrete reference/product/waste/elementary flow remains unbound until its official direct response and receipt are retained and exact bytes/hash, UUID/status, official bilingual names, type/state/material, property/unit and compartment match its actual instance. The Mass property/unit-group reference is historical support only, not a concrete flow. Similar names/search results cannot bind identity. Missing identities remain unverified and prevent a completed dataset. | Original identity/source evidence, calibrated native data and paired semantic readback |
| q_complete | retail | Require complete whole-period source, calibrated native measurements, actual occurrence/absence evidence, all stocks/returns/losses and source ownership reconciliation. Unknown is not zero and below detection is a bounded interval. No label volume, density, oil composition, shelf life, standard limit or manufacturer recipe is a default. Additional actual materials/species/receivers require exact source/card/protocol completion; method and denominator rules above must be retained. | Original identity/source evidence, calibrated native data and paired semantic readback |
| q_alignment | retail | Check all bilingual cards/rules/qualifiers, formulas, units, conditions and obligation strength. Compare full supported source fields with structured and public guidance, not only fingerprints/schema. Disclose source versions, field gaps, sampling/measurement uncertainty and allocation choices. Candidate/authored_methodology and atomic/localized markers are not scientific, legal or publication approval. | Original identity/source evidence, calibrated native data and paired semantic readback |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | Enforce scope_gate/reference_gate and c_cohort; do not claim equivalence across oil species/refining states/profiles or retail channels because a CPC leaf is shared. |  |
| v_accounting | retail | Verify each native A/Q, exact B/D and one allocation path, original source-vector transfers, net-oil versus whole-pack ledgers, parent-child wastes and lab/source ownership. q_identity/q_complete/q_alignment are required before complete dataset use. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Matched g and market-stall route after completion conditions |
| allowed_use | Lifecycle modelling preserving declared goods-inclusive scope and allocation |
| excluded_use | No whole-leaf average, brand compliance or interchangeability of unlike oil states |
| required_metadata | All reference_gate qualifiers and source/component ownership |
| required_quality_disclosure | Unverified identities, field/source gaps and propagated uncertainty |
| update_trigger | Actual g/recipe/pack/route/source change or late claims |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62422 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62422 | Includes vegetable oils group216; classification only, not proof of actual trade or permission. |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Explicit market-stall inclusion; other channels remain outside this narrower PCR. |
| fao-oils | standard | FAO historical rendering of CODEX-STAN210-1999, sections2.1.18–19 and2.2; https://www.fao.org/4/y2774e/y2774e04.htm | Botanical identity, sunflower-profile distinction and virgin/cold-pressed state definitions only. Historical text, not current regulatory adoption; no composition/density/limit values imported. |
| spack | handbook | Spack Refined Sunflower Oil, retained 2026-10-27 manufacturer description; https://www.spack.nl/en/our-products/sunflower-oil/refined-sunflower-oil/ | Case evidence for actual refining and multiple retail formats/storage advice; brand, named package, nutrition/smoke-point figures and recipe are not eligibility or numerical defaults. |
| fao-feeds-2016 | official_guidance | FAO LEAP Environmental performance of animal feeds supply chains: Guidelines for assessment, Version 1 (2016), §§9.2.2,11.2.5,11.3.5, printed40–41,70–73,80–84; https://www.fao.org/4/i6433e/i6433e.pdf | Primary oilseed/crop co-product evidence: usable physical relationship first, otherwise economic same-gate allocation, five-year values, post-separation separation and dry-mass/energy sensitivity. This candidate PCR applies that attribution logic to the sunflower oil/feed joint stages and complete LCI vectors; the source is not Codex identity law or approval of this PCR. Its optional low-value residue cut-off and substitution are not adopted. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical relationships that can be established and used, then other relationship such as economic value when unavailable; actual price representativeness. Knowing a physical mechanism is not evidence of a usable allocation relationship. Full-LCI application and fixed branch choice are authored PCR policy. |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | Supports actual useful delivered-energy content allocation as an alternative for process heat; return enthalpy and all useful outputs required, no default efficiencies imported. This PCR fixes that existing separated energy-pool alternative and applies its share to the complete corresponding LCI vector as authored policy. |
