---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-hides-skins-and-leather
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of dry-salted raw bovine hides

## 1. Scope and Applicability

Apply scope_gate and every supported boundary/collection/calculation rule. Evidence describes methods and raw material states, not an observed merchant transaction.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-hides-skins-and-leather |
| classification_refs | CPC 3.0 62415; narrower |
| covered_products | Face-to-face temporary market-stall supply of dry-salted, untanned whole raw bovine hides from documented meat-production/slaughter routes without dairy or draught service co-production, to final non-resale craft users. Dry salting means salt preservation followed by drying, not wet-salting, brining or tanning. Actual bovine taxon, origin, animal-production route, hide lot, retained salt/hair/tissue, moisture, defects and preservation history define separate configurations g. No brand, supplier, hide dimensions, grade or fixed salt/moisture number is an eligibility gate. Retail involves inspection, weighing, dry handling and wrapping; no re-salting, washing, fleshing, hair removal, cutting, tanning or chemical preservation at retail. |
| excluded_products | Dairy/draught/mixed-purpose or fallen-animal recovery source routes requiring another animal allocation basis; other animal skins, fresh/wet-salted/brined raw hides, tanned leather and finished leather goods; business resale, fixed-shop/Internet/mail-order/vending routes, customer travel and post-handover craft use/disposal. These are this PCR boundaries, not a claim that CPC62415 excludes every other raw-hide form. Actual out-of-route interventions must retain their burdens and require an exact boundary/card/protocol amendment before a complete dataset. |
| representative_product | Dry-salted raw bovine hides, across suppliers and actual configurations |
| production_route | Allocated animal production and slaughter -> raw-hide dry-salt preservation and packing to supplier dispatch -> responsible road transport/storage -> market-stall handover -> original claims and final fate closure. |
| market_state | Untanned preserved whole raw hide with actual retained salt/hair/moisture, not finished leather |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail supply of dry-salted raw bovine hide |
| How much | 1kg final retained conforming net preserved hide |
| How well | Actual declared g/acceptance, physical net basis under reference_gate |
| How long or cycle | One fully closed original-receipt cohort under c_cohort |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail supply of dry-salted raw bovine hide |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Actual g/taxon/origin/production and preservation history; retained salt/hair/moisture and defects; physical net/tare/extraneous mass; supplier/source B/D/gates; sites/period/owners; actual acceptance and return policy; Q, allocation, sampling/calibration, identity gaps and uncertainty. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Mass | kg | Reference=1kg; Q is c_cohort actual retained net kg, independently measured from all inputs/stocks. |
| m_native | all other rows |  |  | Each numerator uses its own native card unit; normalize once by Q. 1000kg=1t and3600s=1h. Any volume/mass conversion needs actual composition and matched T/P density; no hide count/area/kg equivalence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Allocated animal production and slaughter -> raw-hide dry-salt preservation and packing to supplier dispatch -> responsible road transport/storage -> market-stall handover -> original claims and final fate closure. |
| starting_condition_role | Goods-inclusive upstream interface and retail custody |
| product_classification_scope | CPC3.0 62415; narrower |
| recursive_input_rule | Own returns retain original vectors; no recursive final-retail input |
| upstream_dataset_requirement | Exact source B/D, all components and fixed allocation under source_gate/a_goods |
| disclosure | Actual g/taxon/origin/production and preservation history; retained salt/hair/moisture and defects; physical net/tare/extraneous mass; supplier/source B/D/gates; sites/period/owners; actual acceptance and return policy; Q, allocation, sampling/calibration, identity gaps and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Face-to-face temporary market-stall supply of dry-salted, untanned whole raw bovine hides from documented meat-production/slaughter routes without dairy or draught service co-production, to final non-resale craft users. Dry salting means salt preservation followed by drying, not wet-salting, brining or tanning. Actual bovine taxon, origin, animal-production route, hide lot, retained salt/hair/tissue, moisture, defects and preservation history define separate configurations g. No brand, supplier, hide dimensions, grade or fixed salt/moisture number is an eligibility gate. Retail involves inspection, weighing, dry handling and wrapping; no re-salting, washing, fleshing, hair removal, cutting, tanning or chemical preservation at retail. Dairy/draught/mixed-purpose or fallen-animal recovery source routes requiring another animal allocation basis; other animal skins, fresh/wet-salted/brined raw hides, tanned leather and finished leather goods; business resale, fixed-shop/Internet/mail-order/vending routes, customer travel and post-handover craft use/disposal. These are this PCR boundaries, not a claim that CPC62415 excludes every other raw-hide form. Actual out-of-route interventions must retain their burdens and require an exact boundary/card/protocol amendment before a complete dataset. | un62415; un624; un02951; fao-hides |
| reference_gate | retail | Reference is 1kg of finally retained conforming dry-salted hide at its actual final accepted handover state, including integral tissue/hair and retained preservative salt but excluding packaging and separately removed surplus salt/extraneous matter under c_mass. It is not 1kg unsalted dry collagen, a hide count, area or commercial adjusted invoice weight. Report actual salt and moisture separately; configurations are not quality-equivalent merely because both weigh 1kg. Mandatory qualifiers are Actual g/taxon/origin/production and preservation history; retained salt/hair/moisture and defects; physical net/tare/extraneous mass; supplier/source B/D/gates; sites/period/owners; actual acceptance and return policy; Q, allocation, sampling/calibration, identity gaps and uncertainty. | ict-contract; fao-hides |
| gates | retail | Include complete allocated animal/slaughter burdens, hide preservation salt/drying, losses and original packing to supplier dispatch in goods. Include all responsible transport, storage, stall setup/operation, test samples, payment, cleaning, claims, losses and waste routes through closure. Supplier packing already included in goods is not added as new retail material. New retail kraft paper and LDPE film are separate measured inputs when used. Other actual packing/chemicals/fuels or receiving media require exact additions before completion, never omission. | fao-hides |
| source_gate | retail | Each source instance needs an independently inspectable actual resource vector B, native output D>0, exact object/state/composition, sites/time, gates, owner, model/hash and exclusions. Goods D is dispatched net preserved-hide kg under the same c_mass definition, not livestock mass or unsalted tissue. Include direct upstream materials, energy, emissions, waste, equipment manufacture/maintenance and transport to dispatch. Every bounded service uses its actual contract or equivalent owned operation, native activity and full resource profile; price is not an activity. One component/stage/interval ownership map prevents duplicated goods packing, equipment components, energy, transport and treatment. Unknown source components remain missing. |  |
| condition_gate | retail | At every receipt, stock change and dispatch record actual preservation state, odour/visible decay, infestation, wetting, leakage and seal/packing condition with photos and responsible acceptance. FAO preservation examples and ICT contract tolerances/clocks are not PCR defaults, safety thresholds or automatically binding consumer terms. The merchant declares actual applicable signed acceptance/return terms before collection. A real legal/health restriction is checked for the actual location; classification is not permission. Whole-period site/operation logs establish occurrence/absence of interventions and emissions; absence of a listed card never proves absence of activity. | fao-hides; ict-contract |
| custody_gate | retail | Record hide moisture/gas changes by the owner and interval where they occur, including freight and off-stall storage; these service profiles exclude the separately metered hide exchanges. Salt physically shed remains a characterized solid carrier until an actual transfer/emission, not a second purchased salt input. No credit for historical animal carbon uptake. Unexpected drainage, airborne particles, pesticides, mould biomass or other species need exact state/medium cards and collection before completion; never infer all weight loss as water or CO2. Laboratory-owned specimen intervals and their actual exchanges are governed exclusively by lab_gate, outside the retail direct-flux cards. | fao-hides |
| service_gate | retail | Stall covers its actual space/common structure/sanitation/security resources; warehouse covers its actual storage-space resources. Independent space/assets may coexist in time; only identical component/interval ownership is deduplicated. Work is active merchant person-hours with scales/handling tools/administration capital and maintenance, excluding separately metered electricity, provider payment processing and cleaning. Cleaning is one actual surface-cleaning/disinfection service per cleaned m2, including declared chemicals, water, implements, effluent and treatment; keep it outside hide storage material/gas balances. Owned and outsourced work have the same completeness obligations. Worker household food/commuting is outside this service boundary. |  |
| lab_gate | retail | One uniquely identified actual sample/method/provider/run is the laboratory service output; differing assays and gas-enclosure runs retain separate native source instances. The complete contract or equivalent owned laboratory operation includes sample transport after merchant handover, preparation, instruments and lifetime maintenance/capital, reagents, water, energy, blanks/replicates, analysis and exact residue treatment. Original hide specimen production remains in goods once; merchant sampling work is in work once and excluded from the lab source. The sales-route no-cutting rule does not prohibit destructive laboratory preparation of separately identified nonsale specimens. Laboratory-processed solids, extraction liquids and test apparatus wastes are exact distinct internal exchanges of that service, never the whole-hide waste card. Adopt the complete source only after tracing every actual residual state and fate. If residue returns to merchant custody outside that source, add its exact material/state carrier and handling/treatment cards before completion; never call chopped/extracted sample residue an intact raw hide. From the recorded specimen handover to the laboratory until its declared source end gate, ALL actual specimen gas emissions and atmospheric uptake belong exclusively to the laboratory source, including capture tests and post-test storage. These specimens are excluded from retail c_flux exposure after that timestamp. Measured specimen rates may characterize matched OTHER retail hides without adding specimen flux twice. Handback outside the complete lab source reopens exact custody and state identification before any new retail exposure. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of dry-salted raw bovine hides | required | Actual scope_gate route occurs | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of dry-salted raw bovine hides (`retail`)

#### Inputs

##### Product flows

###### Dry-salted raw bovine hide (`goods`)

One actual g/lot preserved hide, including retained salt/hair at supplier-dispatch state; original packing burdens inside its source, but packing mass outside net hide amount.

- Selected flow: Dry-salted raw bovine hide
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: fao-hides

###### Road freight transport for retail hides and materials (`freight`)

One actual carrier/vehicle/tour native tkm source under a_transport; includes product returns, excludes waste haul already in treatment sources.

- Selected flow: Road freight transport for retail hides and materials
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Ambient dry-salted-hide storage service (`warehouse`)

One actual occupied storage-space/time contract or equivalent owned operation; complete nonoverlapping facility/operation/capital profile, excluding separately measured hide flux.

- Selected flow: Ambient dry-salted-hide storage service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_warehouse/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Temporary market-stall space service (`stall`)

One actual site/reserved space interval and complete service_gate resource profile.

- Selected flow: Temporary market-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Manual raw-hide retail handling and administration service (`work`)

Active merchant work including inspection, weighing, setup, failed sales and claims; exact tools/capital profile under service_gate.

- Selected flow: Manual raw-hide retail handling and administration service
- Flow property / unit: Time / h
- Amount rule: A_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electronic retail payment-processing event service (`payment`)

One identified provider/stage/type/result event, including failed/reversed events; count actual unique IDs, with event-specific component attribution under c_native/c_target_resources; the all-provider event average is diagnostic only.

- Selected flow: Electronic retail payment-processing event service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Grid electricity delivered to merchant equipment (`electricity`)

Metered imported electricity at actual supply voltage/region/period; remove identical bundled service power before adding it.

- Selected flow: Grid electricity delivered to merchant equipment
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Raw-hide handling-surface cleaning and disinfection service (`cleaning`)

One actual complete surface operation with exact formulation and material/resource/effluent source under service_gate; no generic chemical or fee proxy.

- Selected flow: Raw-hide handling-surface cleaning and disinfection service
- Flow property / unit: Cleaned surface area / m2
- Amount rule: A_cleaning/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Uncoated kraft-paper wrapping sheet (`kraft`)

Actual first-use dry paper formulation and measured kg; coated/composite paper requires a different exact card.

- Selected flow: Uncoated kraft-paper wrapping sheet
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Low-density polyethylene hide wrapping film (`ldpe`)

Actual LDPE formulation and first-use kg, including causal unused discard; no default film thickness or bag mass.

- Selected flow: Low-density polyethylene hide wrapping film
- Flow property / unit: Mass / kg
- Amount rule: A_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Discarded dry-salted bovine hide treatment service (`treat_hide`)

Exact receiver/route/stage accepted kg with complete waste collection/haul/treatment source under c_waste; no duplicate source on the waste-output card.

- Selected flow: Discarded dry-salted bovine hide treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_hide/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Collected salt-rich raw-hide handling residue treatment service (`treat_salt`)

Exact receiver/route/stage accepted kg with complete waste collection/haul/treatment source under c_waste; no duplicate source on the waste-output card.

- Selected flow: Collected salt-rich raw-hide handling residue treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_salt/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded uncoated kraft-paper hide wrap treatment service (`treat_kraft`)

Exact receiver/route/stage accepted kg with complete waste collection/haul/treatment source under c_waste; no duplicate source on the waste-output card.

- Selected flow: Discarded uncoated kraft-paper hide wrap treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded LDPE hide wrapping film treatment service (`treat_ldpe`)

Exact receiver/route/stage accepted kg with complete waste collection/haul/treatment source under c_waste; no duplicate source on the waste-output card.

- Selected flow: Discarded LDPE hide wrapping film treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Laboratory analytical run service for preserved raw-hide specimens (`laboratory`)

One actual method/sample/run-specific complete service under lab_gate and c_lab, counted from traceable laboratory run records; Item(s) is a defined run, not an undefined hour or bundled fee. Actual post-handover specimen emissions/uptake are included in this source once and excluded from retail flux cards. Its complete target resource factor is formed only after c_target_resources component attribution; all-provider average factors are diagnostics, not admissible substitutes. Preserve the native activity and the zero-activity absolute-resource path.

- Selected flow: Laboratory analytical run service for preserved raw-hide specimens
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_laboratory/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_lab`

##### Elementary flows

###### Oxygen taken from ambient air (`oxygen`)

Measured retail-custody external uptake under c_flux, excluding laboratory-owned specimen intervals; not assumed from hide mass or prior animal respiration.

- Selected flow: Oxygen taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Water vapour taken from ambient air (`vapour_in`)

Measured retail-custody positive uptake intervals, including sorption/condensation, separate from purchased water and later release; laboratory-owned specimen intervals are excluded.

- Selected flow: Water vapour taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

#### Outputs

##### Product flows

###### Market-stall retail supply of dry-salted raw bovine hide (`retail_service`)

One kg finally retained qualified preserved hide at actual final accepted state under reference_gate and c_cohort.

- Selected flow: Market-stall retail supply of dry-salted raw bovine hide
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded dry-salted bovine hide (`waste_hide`)

One actual hide/tissue carrier with its remaining attached salt/hair/moisture, separately weighed after removing separately accounted waste.

- Selected flow: Discarded dry-salted bovine hide
- Flow property / unit: Mass / kg
- Amount rule: W_hide/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Collected salt-rich raw-hide handling residue (`waste_salt`)

One physically collected shed-salt carrier with actual tissue/dirt/moisture contamination; not virgin sodium chloride or all original retained salt.

- Selected flow: Collected salt-rich raw-hide handling residue
- Flow property / unit: Mass / kg
- Amount rule: W_salt/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded uncoated kraft-paper hide wrap (`waste_kraft`)

Actual separated paper carrier and attached contamination; no duplicated hide/salt parent mass.

- Selected flow: Discarded uncoated kraft-paper hide wrap
- Flow property / unit: Mass / kg
- Amount rule: W_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded LDPE hide wrapping film (`waste_ldpe`)

Actual separated LDPE film carrier with documented contamination, not mixed unidentified plastics.

- Selected flow: Discarded LDPE hide wrapping film
- Flow property / unit: Mass / kg
- Amount rule: W_ldpe/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

##### Elementary flows

###### Water vapour emitted to ambient air (`vapour_out`)

Actual species-specific outward flux under c_flux, excluding internal stock, product/waste-contained constituents and laboratory-owned specimen intervals. Confirm the analytical species and its actual mass basis; never substitute total element concentration.

- Selected flow: Water vapour emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Biogenic carbon dioxide emitted to ambient air (`co2`)

Actual species-specific outward flux under c_flux, excluding internal stock, product/waste-contained constituents and laboratory-owned specimen intervals. Confirm the analytical species and its actual mass basis; never substitute total element concentration. Verify actual carbon origin before biogenic assignment; other carbon origins require a separate exact identity.

- Selected flow: Biogenic carbon dioxide emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_co2/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Ammonia emitted to ambient air (`ammonia`)

Actual species-specific outward flux under c_flux, excluding internal stock, product/waste-contained constituents and laboratory-owned specimen intervals. Confirm the analytical species and its actual mass basis; never substitute total element concentration.

- Selected flow: Ammonia emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_ammonia/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

###### Hydrogen sulfide emitted to ambient air (`sulfide`)

Actual species-specific outward flux under c_flux, excluding internal stock, product/waste-contained constituents and laboratory-owned specimen intervals. Confirm the analytical species and its actual mass basis; never substitute total element concentration.

- Selected flow: Hydrogen sulfide emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_sulfide/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_flux`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resources | retail | For each source component declare gross, residual or already allocated. For each actual service component apply c_target_resources: gross B removes complete/partial direct vectors once together with only their matching covered same-component physical demand; allocate R over all remaining beneficiaries using w_remaining, then add target direct parts once. No direct work in another component removes this component demand. Already residual R: use the same X without subtracting direct quantities again. Already allocated X: use unchanged, no additional direct term/share; an explicit native unit factor f yields X=A*f once. Divide X by Q once. Shared drivers are fixed: measured device kWh; residual unmetered electricity by calibrated device-load*time; work active person-seconds; stall reserved m2*h; warehouse occupied/reserved m3*h; cleaning cleaned m2; capital complete lifetime capacity-time over all beneficiaries, causal repairs direct first. Nonzero resources with unknown/zero drivers remain incomplete. |  |
| a_goods | goods | Use separate farm, slaughter and preservation gates under c_bovine_source, not a common dry-matter allocation across them. Directly trace separable activities first. In the complete admitted meat-only herd including breeding/stocker/finishing, all released liveweight for slaughter is one aggregate useful production, including cull and young stock; inherited purchased animals and retained replacement/closing-stock vectors are traced once. Shared cross-species resources follow actual consumed-feed dry matter after direct subdivision, not product dry matter or default livestock units. Farm manure is classified by actual destination/value: verified as-created no-revenue productive material is a residual; manure management to the field-application point remains animal responsibility and receiving crop application/use and field emissions belong to the crop; disposal/excess application remains animal waste responsibility. Valuable joint manure follows all-function consumed-feed-equivalent attribution in c_bovine_source, with the documented unknown-diet-energy economic fallback for the whole farm residual pool, no mixed shares or substitution credit. Slaughter groups all human-edible products and separates hide and other actual useful groups by function/market; allocate inseparable common responsibility by their actual same-gate economic values, with waste treatment retained and no value assigned to residual/waste. Hide preservation salt, drying, packing and direct losses are assigned only after the raw-hide split. Shared preservation resources use component-specific measured consumption/operating demand under a_resources across all beneficiaries, not a second animal/slaughter share. The allocated production vector is not automatically a dispatch vector: retain inherited opening-stock vectors, this period production/preservation vectors, and disjoint actual dispatch, closing-stock and other-transfer vectors by original lot. A homogeneous lot split carries its measured original-production share; moisture-changed wet kg cannot reassign the inherited vector. Responsible production/preservation losses and their treatment remain in useful-output vectors once; later stock loss retains original-cohort responsibility, never a recovery credit or duplicate loss term. Only actual V_dispatch divided by its matching accepted dispatched preserved-hide kg D is an admitted source factor; do not divide a full-period vector by dispatch while also carrying closing-stock vectors. Reconcile the complete source and all preserved lot vectors before binding goods. The existing meat-source exclusion of dairy/draught/other non-mass service co-production remains; no inherited animal or useful coproduct is silently zero. No default yield, liveweight/carcass/hide conversion, feed demand, price or stock value. | fao-large-ruminants-2016 |
| a_transport | freight | Use one unique closed tour from depot departure to return with unique loaded/empty/reposition/dwell segment IDs. Direct resource parts go to every beneficiary first; for each remaining same-component tour vector use gross transported kg*km with exactly its directly covered demand removed under c_target_resources, over ALL remaining loaded beneficiaries, as its sole residual weight. Retain independently observed native A from full actual loads/legs; never remove all cargo demand merely because another resource was direct, or infer covered tkm from a D/B burden ratio. Allocate empty/fixed/dwell residual once with the same weights, not again per segment or by an optional time basis. Lifetime vehicle/infrastructure capital enters tour source through actual tour vehicle-hours over all lifetime tour hours; retain idle burden in that lifetime pool. Native A=sum(gross transported kg/1000*actual segment km); f=X/A, then A/Q*f=X/Q once. Zero A with incurred X is incomplete. Waste haul is instead inside exact treatment sources; live product/material freight excludes it. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | Raw measurement and traceability record | original_id; entitlement_id; g; bovine_taxon; origin; livestock_slaughter_route; preservation_history; actual_contract; G; T; E; net_M; water_method; salt_composition; sample_id_fate; wet_dry_cooutputs; upstream_allocation; source_B_D_hash; receipt_dispatch_return_claim_times; final_fate; introduced_original_dispatch_kg_U; inherited_incoming_original_vector; outgoing_dispatch_equivalent_T; sender_receiver_original_id; transfer_vector_fraction; source_hash_pair; upstream_opening_vector; upstream_production_vector; upstream_dispatch_vector; upstream_closing_vector; upstream_other_transfer_vector; upstream_loss_owner; actual_dispatch_D; animal_source_cohort; species_feed_DM; animal_output_stock_vectors; manure_state_value_destination; receiving_crop_nutrient_need; feeding_HI_MJ; diet_energy_MJ_per_kg_DM; F_each_function; unknown_energy_enquiry_evidence; slaughter_all_output_groups; slaughter_gate_native_quantities_prices; common_currency_price_period; preservation_component_demands | Supplier provides complete meat-herd breeding/feed/released-liveweight/internal-replacement/opening/closing vectors, actual mixed-species feed DM and all manure destinations/value/recipient crop need under a_goods/c_bovine_source. Actual valuable manure requires measured dietary energy/feeding heat/all-function model and feed balance or documented unknown-energy enquiries. Slaughter operator records all edible/non-edible group measured quantities, common-gate twelve-month raw quantities/prices/currency, direct/common components and residual/waste responsibility; preservation operator supplies actual salt/energy/packing/loss and shared-component demand. Supplier gives traced animal/slaughter/preservation records and actual allocation measurements; merchant weighs each original and state under c_mass, photographs defects and removed extraneous matter and links actual policy, acceptance and claims. Laboratory signs lot-matched water/salt analysis, calibration, uncertainty and specimen consumption/fate. Reconcile supplier dispatch, receipts, physical events, inherited source vectors and final entitlement Q. Reconcile each recoverable outgoing original source vector and dispatch-equivalent T to the receiving cohort; actual current wet mass stays a separate physical ledger. Supplier provides original-lot opening/production/preservation/dispatch/closing/other-transfer vectors and loss ownership under a_goods; reconcile every vector and actual matching dispatch D before using V_dispatch/D, retaining unsent stock without a second charge. | kg; kg liveweight; kg consumed feed DM; MJ; currency/native output; h; timestamp | Every original/event; each lot and changed condition for matched tests | Complete original cohort and all responsible intervals to claims/fate closure | Supplier and every responsible custody/handover/test site | per reference flow | Raw signed records, calibration, source hashes, reconciliation and uncertainty |
| cp_services | retail | freight; warehouse; stall; work; payment; electricity; cleaning | Raw measurement and traceability record | owner; component_stage_interval; exact_contract; source_B_D_hash; gross_residual_allocated; direct_parts_all; all_beneficiary_drivers; tour_id; segment_id; gross_kg; km; loaded_empty; lifetime_vehicle_hours; storage_m3_h; stall_m2_h; person_seconds; kWh_readings; cleaned_m2; cleaning_formula_effluent; payment_event_provider_type_result; CPU_core_seconds; terminal_reserved_seconds; calibration; payment_network_bytes; payment_storage_byte_hours; payment_staff_seconds; payment_room_area_time; all_user_payment_lifetime_drivers; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | Carrier records each actual tour/segment/load with scale and odometer/GPS evidence. Storage/site owner records dimensions, half-open occupancy and full resource inventory; merchant logs work and electric meters and cleaner records actual cleaned surface/formulation/effluent destinations. Payment owner provides unique actual target and all-beneficiary event logs, source versions, all I/F/J component membership, complete/partial direct resource receipts and matched covered demand, CPU/network/storage/staff/room/terminal drivers and all-user period/lifetime records. Reconstruct exact X_payment under c_native/c_target_resources, independently observe A_payment, and reconcile native versus absolute zero-activity ownership and carried component exclusions; bind only target X_payment/A_payment when positive. Fees and all-event B/D are diagnostic only. Every source owner signs component exclusions, all-beneficiary drivers, asset lifetime/maintenance and calibration. For freight retain each component matched complete/partial covered load-distance separately from full observed native tkm. For storage/stall/work/cleaning retain component matched covered physical demand and exact target membership too. Execute a_resources/a_transport/c_native/c_target_resources and reconcile total site/provider resources to all allocated users; missing source remains incomplete. | tkm; m3*h; m2*h; h; Item(s); kWh; m2 | Every event/segment/meter interval and source or contract change | Complete original cohort and all responsible intervals to claims/fate closure | All actual carrier, storage, market, merchant, cleaning and payment operations | per reference flow | Raw signed records, calibration, source hashes, reconciliation and uncertainty |
| cp_materials | retail | kraft; ldpe | Raw measurement and traceability record | material_id; formulation; packaging_member; owner; opening_kg; receipts_kg; first_use_kg; unused_discard_kg; reuse; closing_kg; source_B_D_hash; calibration | Merchant identifies each actual packing member and weighs first use, causal discards and stocks separately by formulation. Match source/owner to supplier-original packing and remove duplicate procurement; reuse is a custody move with actual maintenance, not a new material purchase. Retain receipts, scale calibration and stock reconciliation. | kg | Every packing/return event and full-cohort stock closure | Complete original cohort and all responsible intervals to claims/fate closure | Supplier packing interface and merchant sites | per reference flow | Raw signed records, calibration, source hashes, reconciliation and uncertainty |
| cp_flux | retail | oxygen; vapour_in; vapour_out; co2; ammonia; sulfide | Raw measurement and traceability record | g; sample_id; retained_salt_water; exposed_area_mass_ratio; thickness; fold_stack_packing_geometry; T_RH_airflow; original_kg_time; F_in_out_m3_s; C_species_kg_m3; analytical_storage_kg; signed_blank; leakage_capture_recovery; species_carbon_origin; NH3_N_S_basis; detection_limit; positive_negative_intervals; calibration; coverage_uncertainty; sample_net_mass_time_series; actual_net_mass_time_series; interpolation_method; E_sample_kg_s; E_actual_kg_s; r_direction; lab_handover_timestamp; exclusive_flux_owner; excluded_specimen_intervals | Competent test owner measures custody-matched original-hide samples and blanks under c_flux, retaining actual originals and sample resource/waste ownership. Merchant/carrier/storage owner logs continuous condition and exposure changes; laboratory checks capture recovery/leaks, timestamps, concentration basis and calibration before/after each run. Keep each species and sign independently; matched sampling strata and uncertainty must cover every real interval, with missing regimes reported rather than assumed absent. Retain complete dry-tissue/salt/wet-mass and elemental reconciliation without fitting emissions to residual. Record net-mass trajectories and timestamps before/during/after each observed change, integrate in kg*s under c_flux and quantify interpolation uncertainty. Separate laboratory specimen actual exchange ownership from retail population extrapolation; reconcile handover timestamps before constructing E_actual. | kg; kg*s; kg_species/(kg_hide*s); m3/s; kg/m3; s; K; Pa | Each g/condition stratum, each change and continuous exposure records | Complete original cohort and all responsible intervals to claims/fate closure | Every actual hide custody site and matched laboratory | per reference flow | Raw signed records, calibration, source hashes, reconciliation and uncertainty |
| cp_waste | retail | all waste and treatment rows | Raw measurement and traceability record | carrier_id; parent_child; material_composition; moisture; retained_salt; generated_W; opening_closing_stock; movement_id; receiver_stage; accepted_rejected_kg; route; haul_owner; source_B_D_hash; calibration; evidence | Merchant and receiver weigh each newly generated/separated hide, salt-rich residue and exact packaging carrier, record actual contamination and correlate parent/child movements. Receivers provide dated stage-specific accepted/rejected masses, actual treatment and complete source including haul; retain return/partial-treatment and stock records under c_waste. Source/fate unknown remains open, never infer disposal from a bin label. | kg | Every generation/transfer/receiver stage and stock closure | Complete original cohort and all responsible intervals to claims/fate closure | All actual generators, stores and waste receivers | per reference flow | Raw signed records, calibration, source hashes, reconciliation and uncertainty |
| cp_lab | retail | laboratory | Laboratory run and complete resources | run_id; sample_original_id; method; provider; instrument_configuration; start_end; repeat_blank_link; completed_failed_status; count; instrument_active_seconds; all_run_denominator; lifetime_instrument_seconds; reagent_water_energy; sample_courier_owner; residual_state_mass_receiver; B; D; source_hash; exclusions; calibration; source_path_reconstructed_target_or_verified_target_absolute; method_result_cell; all_matching_provider_run_ids; D_same_cell; A_target; X_target; staff_active_person_seconds; all_staff_beneficiary_seconds; reserved_area_m2_seconds; all_space_users; instrument_active_run_seconds; total_lifetime_active_instrument_seconds; specimen_handover_timestamp; actual_specimen_species_exchange; flux_owner; specimen_storage_interval; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | Laboratory records every actual analytical or capture-enclosure run, including failed/repeated/blank runs, with method, specimens and configuration. Log direct consumables/energy and shared instrument occupancy, actual lifetime denominator, courier chain and every residue carrier/fate; match exact source profile to run type before counting. Merchant checks sample original goods and sampling-work nonoverlap. Reconcile run logs, all-source resources and recipient records; an invoice alone is insufficient. Record actual specimen gas uptake/releases and all laboratory custody intervals, reconcile their exclusive source ownership under lab_gate. Collect staff task times, reserved laboratory area and timestamps, all users and instrument lifetime active seconds. Provider-cell B/D is diagnostic only; bind the target X/A under c_lab and c_target_resources. For laboratory: the responsible provider supplies component raw meters/task logs, all I/F/J beneficiary IDs, complete and partial direct resource receipts, matched removed physical demand, remaining component drivers and all-user coverage at each event/run and source-period closure. Merchant/source owner reconciles sum_all X to the full owned component B, actual target membership, native A and original-cohort/stock carry. Retain calibration and signed source-version evidence. Bind only target X/A under c_target_resources; any earlier B/D collection is diagnostic, never an all-provider average target factor. A=0 uses separately identified absolute responsibility and disjoint source-component IDs; missing actual ownership/driver evidence is incomplete. | Item(s); s; person*s; m2*s; kg; kWh | Every run and source/configuration change | Complete cohort and associated tests through residue closure | Actual laboratory, courier and residue receivers | per reference flow | Signed run logs, calibrated instruments, complete resource and residue receipts; component-level direct/remaining-demand reconciliation; target-factor proof and zero-activity ownership |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | freight; warehouse; stall; work; payment; cleaning; laboratory | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. Apply the record's applicable original-ID resource carry once to obtain net X_target before forming a target factor. If no carry applies, X_target=X_gross. An already-attributed source must declare whether that same carry is already applied and identify the carried component IDs; apply only outstanding carry, never subtract it twice. The independently observed A is the card's actual native activity for that same target scope under its existing activity-carry rule; raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the applicable stock/resource carry is performed once on the assembled vector before the final reference normalization, not on each part and again on the whole. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | Before receipt define a finite original-hide cohort by g/lot/responsible merchant. Link all dispatches, accepted and failed handovers, replacements, returns, recoverable transfers, tests and waste to original_id and entitlement_id. Q=sum actual net kg at the final accepted retained handover of each entitlement, reversing returned mass before counting a retained replacement. A refund alone does not prove physical return. Close only when every original physical fate and applicable dated claim clock is resolved; no default contract deadline. Pending stock/outcomes stay provisional, zero Q has no unit result. Late events reopen linked versions; internal transfer never creates Q. | cp_goods; original_id; entitlement_id; net_M; policy | Q |  |
| c_mass | goods; retail_service | At supplier dispatch, each receipt/handover and changed state weigh gross G on a calibrated scale. Individually weigh packaging tare T and separately collected surplus salt/extraneous E without washing or chemically desalinizing the hide; use a documented repeatable gentle handling procedure and collect dislodged material for its own ledger. Net M=G-T-E contains retained preservative salt, hair and tissue at actual moisture. Retain matched photographs and what was removed; commercial franchises/shrinkage allowances never modify physical M. A competent laboratory measures water by a validated water-specific method and chloride/NaCl composition on separately identified representative sacrificial lot samples, recording conversion assumptions, contaminants and uncertainty; loss on drying alone is not proven water. Dry solids=M-water, salt-free dry tissue=dry solids-measured salt-other measured non-tissue solids, never nominal proportions. Samples cannot return to sale stock; inherit goods/test resources and waste once. Preserve actual temperature/RH/time; no standard moisture or area-to-kg default. | cp_goods; G; T; E; measured_water_fraction; measured_salt_fraction; measured_non_tissue_solids | M; dry_solids; salt_free_dry_tissue | ict-contract; fao-hides |
| c_bovine_source | goods | Farm: after species-specific direct separation, for each shared component use actual species consumed feed DM_i/sum_all DM, retaining all species and actual feed quantities. In a complete meat-only herd without valuable manure co-production, retain the full animal-production vector and normalize the dispatched animal vector only by sum actual released slaughter-liveweight, with individual slaughter inputs inheriting their original traced vector. Do not treat internal replacement animals as new external output or dispose of closing-stock responsibility. Valuable manure: use the validated actual-diet/animal model consumed-feed-equivalent F_j for all animal product functions and feeding/digestion, with F_manure=HI_feeding/e_diet in kg feed DM (HI in MJ, e_diet in MJ/kg feed DM); digestion heat is distinct from maintenance, and sum_all F equals actual consumed feed on the same basis. Residual R_f=B_f-sum_all direct D_f; X_fj=D_fj+R_f*F_j/sum_all F. If actual dietary energy is documented unknown after feed/supplier/laboratory enquiries, use actual same-gate values for ALL useful farm products instead of that entire R_f feed share; known energy with merely missing model/input evidence stays incomplete. Slaughter: groups g have v_g=sum_members(actual produced native quantity q_j*same-gate pre-further-processing unit value p_j), with matched twelve-month quantity-weighted values in one currency; X_sg=D_sg+(B_s-sum_all D_sg)*v_g/sum_all v. All useful group production including finished stock participates; edible cuts/offal form one human-food group and hide is a separate group. Waste/disposal fees are not positive product values; residual/waste gets no share, its responsible treatment stays in B_s. Missing/negative useful values, negative residual or positive residual with nonpositive denominator is incomplete, never clamped; zero residual needs no division. Already residual R uses original direct/gross evidence without a second subtraction; already attributed X is unchanged. Raw-hide X_hide carries to actual preservation operations once; separately track original hide vector, salt/drying/packing resources and all preserved stock/dispatch vectors. Report economic price-period and physical-mass sensitivity separately, never use an example percentage as base. All donor/receiver amounts, values, original source versions, native units and stock vectors reconcile, including production losses. Only actual V_dispatch/D_dispatch forms a dispatched preserved-hide source; normalization by retail Q occurs once later in c_goods. | cp_goods; animal_source_cohort; species_feed_DM; animal_output_stock_vectors; manure_state_value_destination; feeding_HI_MJ; diet_energy_MJ_per_kg_DM; F_each_function; slaughter_all_output_groups; q_j; p_j; direct_gross_residual_vectors; preservation_component_demands; V_dispatch; D_dispatch | allocated_bovine_hide_source_vector; dispatch_source_factor | fao-large-ruminants-2016 |
| c_goods | goods | A_goods,g=U_g-T_g on ORIGINAL SUPPLIER-DISPATCH-EQUIVALENT net preserved-hide kg. U_g sums newly introduced original dispatch quantities and inherited dispatch-equivalent quantities from incoming cohorts, each original vector once; recoverable incoming transfers do not manufacture a new hide. T_g is the outgoing recoverable original vector expressed in the same original dispatch basis and removed from the sending cohort, with linked sender/receiver original IDs, quantities and source hashes. Never substitute current moisture-changed wet kg for T_g. For a split source vector, transfer its documented original-vector fraction, not a current mass fraction guessed from a different state. Causally consumed specimens, failed/lost originals and unrecoverable losses remain in U_g-T_g; they are not recoverable transfer credits. Same-hide customer returns inside this cohort do not create new U or T. Keep actual source-instance strata; sum (U_g-T_g)*(B_g/D_g)/Q. The receiving cohort records exactly the outgoing inherited vector, and all vector transfers reconcile to zero across combined cohorts. Failed handling resources stay with the cohort that caused them. Supplier packing is inside B_g; retail new materials remain independently measured. Never set A_goods=Q. | cp_goods; U_g; T_g; original_vector_fractions; sender_receiver_ids; B_g; D_g; Q | A_goods; goods_burden_per_Q |  |
| c_native | all input service and material rows | Independently collect actual native A: electricity metered kWh; warehouse occupied/reserved m3*h; stall reserved m2*h; work active person-seconds/3600; cleaning actual wetted surface m2 per completed operation; packing first-use kg plus causal unused discard after stock reconciliation. Freight follows a_transport. Payment is count of unique provider/type/stage/result processing events, including failure/refund/reversal, with distinct actual resource profiles; duplicate log exports are not extra events. Provider all-event B/D is retained for reconciliation only, never a target factor even when provider/type/stage/result labels match. For each owned payment component use c_target_resources: computing operation/maintenance follows measured active CPU-core-seconds, network devices their actually transferred bytes, storage occupied/reserved byte-hours, staff active person-seconds, room area-time, and terminal idle/capital reserved terminal-seconds. Each capital component uses its own complete lifetime corresponding capacity driver over all users, with setup/idle resources retained once. Remove only the same component directly covered physical demand before sharing the residual; never remove an entire event because one component is direct. Sum actual target-event component vectors as X_payment and independently count actual target A_payment. For A_payment>0 use only f_payment=X_payment/A_payment, so A_payment/Q*f_payment=X_payment/Q once; already attributed vectors receive no new share. For A_payment=0 with owned resources keep their exact disjoint absolute vectors and original positive-Q owner under c_target_resources; do not invent events or erase failure resources. Cash work stays in work. All service rows use c_target_resources component attribution and their independently observed native A; exact target X/A is the admitted factor, not a provider all-activity mean. Each source factor and inventory A use matching units before dividing by Q once. | cp_services; cp_materials; native_activity; source_B; source_D; all_beneficiary_direct_parts; allocation_mode; physical_drivers; lifetime_denominators; Q | A_i; f_i; X_i/Q |  |
| c_flux | oxygen; vapour_in; vapour_out; co2; ammonia; sulfide | A qualified laboratory uses representative same-g hide samples and calibrated air-capture enclosures reproducing actual salt/moisture/T/RH/airflow and custody exposure. For each species and disjoint interval J=integral(Fout*Cout-Fin*Cin)dt+DeltaS-Jblank, with F in m3/s, C in kg/m3, dt seconds, external analytical-enclosure species stock S in kg and a matched signed blank using the same equation. Positive J is actual outward release, negative uptake; accumulate directions separately. Match exposed area-to-mass ratio, thickness, folding/stacking and packing/contact-air geometry as well as chemical and climate state; measure each changed geometry stratum separately. For each representative specimen run, E_sample=integral(m_sample,net(t)*dt) in kg*s, using the measured time-varying net preserved-hide mass under c_mass and timestamps in seconds; do not assume unchanged initial mass during drying or other observed mass changes. For each species/direction derive r_direction=J_direction/E_sample in kg_species/(kg_hide*s), using the separately accumulated positive or absolute negative interval flux. E_actual=integral(m_actual,net(t)*dt) in the same kg*s over independently measured retail hide trajectories in the SAME chemical, climate and geometry stratum; A_direction,stratum=r_direction*E_actual. Integrate measured mass observations with a recorded interpolation and uncertainty method; unknown mass trajectories or unsupported extrapolation remain incomplete. Exclude all specimens AFTER their recorded laboratory handover from retail E_actual: their actual gas uptake/releases belong uniquely to the laboratory source under lab_gate, even when measured rates inform other retail hides. Sum compatible stratum contributions once; never add the actual specimen J again through retail flow cards. Water-vapour uptake/release and oxygen uptake have their own cards; verified biogenic CO2, NH3 and H2S releases are distinct. Other carbon origins, reverse directions or particulate/liquid paths require exact additions, not negative rows. Product-contained gases/salt/water remain internal inventories until actual external transfer. Confirm NH3-N or sulfide-as-S analytical basis before molar conversion; no conversion of total nitrogen/sulfur to a single gas. Below detection retains a bounded interval, not zero. Actual changes not explained by measured species remain unresolved. | cp_flux; F_in; F_out; C_in; C_out; dt_s; analytical_species_storage; signed_blank; sample_net_mass_time_series; actual_net_mass_time_series; E_sample_kg_s; E_actual_kg_s; matched_stratum; lab_handover_timestamp | A_oxygen; A_vapour_in; A_vapour_out; A_co2; A_ammonia; A_sulfide | fao-hides |
| c_balance | goods; all waste and elementary rows | Keep independent original counts, total wet preserved-hide mass, salt, dry tissue, packing and C/N/S elemental ledgers. For the product-custody pool, whose closing stock excludes already converted waste: opening+original receipts+gross customer returns+transfers_in+measured atmospheric uptake = gross outward customer dispatch+transfers_out+new separated waste+measured atmospheric release+closing. Track a separate waste pool: opening waste+new W+returned waste+transfer_in+measured waste-custody atmospheric uptake = actual outward waste handovers+transfer_out+measured waste-custody emissions+closing waste. A rejected receiver return pairs with its prior gross outward waste handover, not new W. Assign gas measurements to their actual product or waste-custody interval exactly once. When combining pools, cancel the internal new-waste transfer and retain only external transfers and all closing stocks. Gross dispatch includes later returned/refused handovers and must not be replaced by final Q. Internal parent/child separation is linked and cancels at whole-boundary level; do not count whole discarded hide plus its separately removed salt twice. Total mass closure includes all measured gases and shed solids; wet and dry ledgers never sum directly. Separate water-content inventory is descriptive unless actual reaction-water generation/consumption is independently measured; do not impose nonreactive water conservation on decaying tissue or fit unknown emissions to a residual. Samples and spills carry their actual destination and parent vector; discrepancies remain incomplete with uncertainty. At laboratory handover, remove specimen physical mass from the retail product pool as a documented internal service transfer and carry its original goods vector once, not a second sale or recovery credit. Laboratory separately balances specimen input, actual gases, processing liquids/solids, residues and closing stock inside its complete source; cancel the specimen handover when combining the retail and laboratory systems. Do not include those laboratory gases again as retail pool emissions or uptake. | cp_goods; cp_flux; cp_waste; cp_lab; opening; original_receipts; gross_returns; gross_dispatch; transfers; new_waste; atmospheric_uptake; atmospheric_release; specimen_handover; closing; salt_dry_tissue_elemental_measurements | reconciled_product_waste_lab_ledgers; unresolved_mass_residuals |  |
| c_waste | all waste and treatment rows | W_i is newly separated/generated carrier mass in actual state, not the sum of repeated transfers; A_treat_i is actual accepted native kg at each disjoint treatment stage. Record whole hide, shed salt-rich residue, kraft and LDPE separately; actual attached contamination belongs to its carrier composition, not a second emission. A waste-output card records custody only and does not add a second automatic treatment dataset. Exact treatment sources own their waste collection/haul, rejects/returns, operations and emissions once; exclude that haul from freight. Preserve stored waste, rejected receivers and partial-stage residues with unique carrier/stage/movement IDs. Never multiply already route-specific quantities/factors by fate shares again. Unknown destination or zero accepted kg with incurred resources remains incomplete. | cp_waste; carrier_id; parent_child; generated_carrier_kg; stage_id; accepted_kg; rejected_kg; source_B; source_D; haul_owner; route; stocks; Q | W_i; A_treat_i; treatment_burden_per_Q |  |
| c_lab | laboratory | One native Item(s) is one actually initiated run with immutable run ID, method/version, provider/configuration, specimen-load stratum, blank/sample role and terminal result; actual failed, aborted, repeated and blank runs remain, duplicate logs/bookings do not create work. Keep each service kind/cell and native target A independently observed. Collect the complete all-provider B_cell and D_cell for reconciliation only. Fix separate residual drivers: actual active staff person-seconds, occupied/reserved laboratory area-time in m2*s and active instrument-seconds across all actual beneficiaries. Instrument capital/maintenance uses complete all-user lifetime active instrument-seconds, retaining setup/idle burden in its numerator, separately from operating energy. Staff, space and instrument quantities cannot be added together. The complete source owns actual specimen courier stages, laboratory custody and altered-specimen gas uptake/releases and residues; original specimen goods/package manufacture is inherited once through goods and excluded from the test source. For each component apply c_target_resources to the actual run/beneficiary portions and sum to X_target,c; positive A_c (A_target,p or A_laboratory for the corresponding card) gives f_target,c=X_target,c/A_c and (A_c/Q)*f_target,c=X_target,c/Q once. Do not use the all-run B_cell/D_cell or X_cell/D_cell as the target factor, even with identical method/result labels. A complete already-attributed target vector is preserved unchanged. Zero-activity resources, incomplete positive-residual allocation, stock carry and missing source/specimen/residue evidence follow c_target_resources; unknown is never zero. | cp_lab; run_id; method_configuration_result_cell; A_target; B_cell; D_cell; X_target; source_path; all_beneficiary_direct_parts; staff_person_seconds; room_area_seconds; instrument_seconds; lifetime_instrument_seconds; actual_specimen_exchanges; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_target; X_target; f_target; laboratory_resources_per_reference |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | freight; warehouse; stall; work; payment; cleaning; laboratory | Completion requires c_target_resources I/F/J membership, direct-resource/physical-demand pairing, all-user component closure, actual target X and independently observed native A. Reject a provider B/D average used as target source; missing values or owner are unresolved, not zero. Source and field inventories must have disjoint component IDs for native, carried and zero-activity absolute paths. | Raw component meters/task logs; source versions; signed attribution and reconciliation; target/native/absolute path register |
| q_identity | retail | All concrete flow identities are unbound. Before a complete dataset, obtain each actual instance official direct response and receipt; check hashes, UUID/state, exact EN/ZH official name, role/state/type/property/unit and elementary compartment. Historical Mass/unitgroup support identifies measurement only, not a hide or service. Search similarity is not a binding. | Actual original response/receipt and object applicability |
| q_complete | retail | A complete dataset requires closed physical/entitlement ledgers, all source profiles/allocation inputs, actual condition occurrence or absence evidence, and exact inventory coverage. Unknown quantity, material, gas, fate or provider is not zero. Unexpected actual pathways need supported source-rule/card/protocol amendments before completion. No case-derived moisture/salt limit, shrinkage factor, duration, default weight or emission coefficient is supplied. | Signed complete records, uncertainty and missing-data register |
| q_language | retail | Preserve all paired card/rule/protocol IDs, native units, formulas, qualifiers and conditional obligations in both languages and actual machine guidance. Schema/fingerprint success alone is insufficient. Sampling representativeness, calibration, below-detection intervals and source time/geography are reported; uncertainty is propagated through allocation and Q, not hidden in rounded output. | Full semantic and projection readback plus raw uncertainty evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | Check every exact card identity, state/medium, direction/type, unit, numerator/Q, source/protocol and owner. source_gate and all quality conditions must pass before complete dataset use. |  |
| v_candidate | retail | This is an authored candidate with unbound concrete flows. Mapping/atomic/localized markers and schema/measurement checks are not scientific, legal or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Matched g and market-stall route only |
| allowed_use | Same declared goods-inclusive boundary after every completion condition |
| excluded_use | No whole-leaf average, finished leather, brand compliance or zero-burden hide |
| required_metadata | Actual g/taxon/origin/production and preservation history; retained salt/hair/moisture and defects; physical net/tare/extraneous mass; supplier/source B/D/gates; sites/period/owners; actual acceptance and return policy; Q, allocation, sampling/calibration, identity gaps and uncertainty. |
| required_quality_disclosure | Identity/source/measurement gaps, coverage and propagated uncertainty |
| update_trigger | State/route/source/contract changes or late physical/claim events |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62415 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62415 | Title includes leather but explanatory note refers to raw class0295; no finished-leather scope inferred. |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall channel inclusion only, not proof of actual trade or permission. |
| un02951 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/02951 | Fresh or preserved bovine raw hide, not further prepared; state distinction. |
| fao-hides | handbook | FAO, Higher value addition through hides and skins (2009), Table1 and pp13-16,22; https://www.fao.org/4/i0523e/i0523e.pdf | Preservation routes, defects and non-equivalence; no moisture/salt/time numbers adopted as defaults or present compliance. |
| ict-contract | handbook | ICT/ICHSLTA International Contract6 (October2025), AnnexA1.7 and weighing clauses; https://leather-council.org/wp-content/uploads/2025/10/International-Contract_No6long-docs_2025vfinal.pdf | Dry-salted tare and actual contract particulars; optional trade form, not automatic retail consumer terms or physical shrinkage factors. |
| fao-large-ruminants-2016 | official_guidance | FAO LEAP (2016), Environmental performance of large ruminant supply chains, Version1, sections9.3.1–9.3.2, printed48–56; https://www.fao.org/4/i6494e/i6494e.pdf | Stage-specific basis for meat-herd/mixed-species feed attribution, exported manure, and economic allocation among slaughter food/hide/other functional groups. Source addresses GHG/fossil energy; complete-inventory implementation and fixed12-month valuation are candidate-PCR policy, not FAO endorsement; no example factor adopted. |
