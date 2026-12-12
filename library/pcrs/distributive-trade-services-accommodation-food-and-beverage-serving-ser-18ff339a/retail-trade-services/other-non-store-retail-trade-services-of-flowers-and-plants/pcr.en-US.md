---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-flowers-and-plants
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of fresh single-headed cut roses

## 1. Scope and Applicability

Apply scope_identity and all system-boundary rules together; evidence cases are not actual-site facts or defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-flowers-and-plants |
| classification_refs | CPC 3.0 62412; narrower |
| covered_products | Fresh unrooted single-headed commercial cut roses (Rosa cultivar hybrids), sold face-to-face at a temporary market stall to final users; actual cultivar, grade, stem length, maturity, lot, cultivation route and origin remain separate configurations g. Plain-water holding and manual recutting/leaf removal are admitted; each delivered stem is one physical unit, irrespective of bunch size. Brand is traceability, never admission. |
| excluded_products | Rooted/potted plants, spray roses, mixed bouquets, dried/dyed/preserved flowers, floristry assembly, wholesale resale, permanent-shop/Internet/mail-order sales, consumer vase use and disposal. Foreground flower-preservative dosing, fumigation, dyeing or pesticide application needs a separately authored exact route before applicability; supplier treatments before dispatch remain in the actual goods source, not assumed absent. |
| representative_product | A cross-cultivar/supplier single-headed cut-rose class, stratified by actual configuration without brand eligibility. |
| production_route | Complete cultivation/postharvest source through supplier dispatch -> actual road transport/custody -> stall preparation/face-to-face retail -> qualified handover and claims closure. |
| market_state | Fresh unrooted single-headed stems with living tissue; actual moisture, maturity, trimming and wrapping state. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail service for one accepted fresh single-headed cut rose stem |
| How much | One finally retained conforming stem entitlement, 1 Item(s) |
| How well | Accepted against actual cultivar/grade/stem length/maturity/integrity and contract, without default vase life. |
| How long or cycle | One production-to-initial-retail cycle through closure of applicable actual claim observation. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail service for one accepted fresh single-headed cut rose stem |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | cultivar/lot/origin/cultivation g; quality/maturity/stem length; original/entitlement/bunch transaction IDs; native B/D/A/source gates; actual dry/wet holding/climate/light/time; responsibility and observation period; water/tissue/wrapping state; allocation/nonoverlap; unknown identities/data |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items | Item(s) | Reference amount is 1 Item(s); Q is independently determined by c_reference and other native quantities are never fixed to Q. |
| m_native | all inventory rows |  |  | 1000 kg=1 t; 3600 s=1 h. Retain native dimensions; kg/count conversion requires measured matched lots, never default density or moisture. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete cultivated cut-stem source through actual supplier dispatch, not zero-burden receipt. |
| starting_condition_role | Goods-inclusive upstream interface and actual retail foreground gate |
| product_classification_scope | Narrower fresh single-headed cut-rose market-stall retail within CPC3.0 62412. |
| recursive_input_rule | Internal returns/transfers carry original vectors; do not recursively add the final retail service. |
| upstream_dataset_requirement | Complete resource source for each actual configuration/state/gate, independent B/D and hash; source_contract controls nonoverlap. |
| disclosure | Disclose goods inclusion, actual channel/gates/custody/contracts, source boundaries and gaps; no claim of verified site compliance. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_identity | retail | Fresh unrooted single-headed commercial cut roses (Rosa cultivar hybrids), sold face-to-face at a temporary market stall to final users; actual cultivar, grade, stem length, maturity, lot, cultivation route and origin remain separate configurations g. Plain-water holding and manual recutting/leaf removal are admitted; each delivered stem is one physical unit, irrespective of bunch size. Brand is traceability, never admission. Exclusions: Rooted/potted plants, spray roses, mixed bouquets, dried/dyed/preserved flowers, floristry assembly, wholesale resale, permanent-shop/Internet/mail-order sales, consumer vase use and disposal. Foreground flower-preservative dosing, fumigation, dyeing or pesticide application needs a separately authored exact route before applicability; supplier treatments before dispatch remain in the actual goods source, not assumed absent. Record actual supplier dispatch, retailer custody, market, sale/return gates, stakeholder and full reporting period. This is a narrower class of CPC3.0 62412, not whole-leaf equivalence. A reference is 1 Item(s) of Goods-inclusive market-stall retail service for one accepted fresh single-headed cut rose stem, linked to retail_service. Single-headed fresh unrooted stems define one-bloom stem fulfilment and a live-tissue holding/respiration route; spray inflorescences and rooted plants need different counted functions and care flows. No fixed stem length, grade, colour, pack size or cultivar is an admission limit: these are actual configuration and contract parameters. Different g are never treated as identical; disclose any actual mix. | un-cpc; un-channel |
| gates | retail | Goods-inclusive boundary includes cultivation, propagation materials, infrastructure, irrigation/fertilisation/crop protection, harvest, grading, supplier treatments, chilling and original packing through actual supplier dispatch in goods; then all attributable inbound/reverse/redelivery road freight, custody/cooling, stall operation, preparation, cleaning, payment and waste until qualified handover plus resolution of actual retailer claims. Upstream chains are complete from resource extraction, not zero-burden receipt. Separately disclose exclusions of ordinary household travel, post-handover vase use/disposal and employee ordinary commuting. No flowers are assumed to last a default number of days. Actual quality/acceptance specification and any promised duration are fixed from the dated contract before collection. |  |
| source_contract | retail | For each whole-goods or bounded-service instance retain actual object/state/provider, component and time gates, original native resource vector B, independent source denominator D, model/version/hash, all component coverage and attribution. For a complete unallocated per-activity source use f=B/D once with assigned activity A/Q; shared services instead derive the equivalent allocated f=X_target/A_target under c_native, never apply both allocation paths. A service is one actual measurable delivered function, not a fee or unspecified collection. Owned processes require equivalent inspectable sources. Exclude energy/capital/maintenance/transport/cleaning/waste already contained in another source before addition. Missing complete source is incomplete data, never zero. For every listed material/source include actual composition, production and disposal ownership; source boundaries cannot be decided later. |  |
| laboratory_gate | retail | Each required moisture/composition/gas-flux or other laboratory analysis has one actual provider, method, instrument, specimen group and uniquely identified bounded measurement run from preparation through measurement and cleanup. One Item(s) is this specified run, never an undefined hour or mixed basket of unrelated analyses. Different methods, specimen loads, durations and resources remain separate source instances. Its complete source includes laboratory staff, instruments and capital/maintenance, calibration/blank/failed-run resources, electricity/water/gases/reagents/consumables, specimen transport and exact laboratory residue handling/treatment. Owned testing follows the same documented source and attribution. Incoming commodity specimens inherit their goods vector once; do not repurchase it in the laboratory source. Unique specimen IDs link sampling/removal/return and native physical balances; destructive specimens never enter qualified Q. Actual cut, dried or chemically altered residues remain in the laboratory source with exact identities, quantities and receiver stages, not in whole-product waste cards. If residues physically return to merchant custody, author their exact state-specific exchange and move the corresponding treatment responsibility out of the laboratory source before completion. Merchant work/electricity, transport and waste sources must exclude these same laboratory components; upstream supplier testing already in goods is not counted again. Unknown method/source/resource/fate remains incomplete. Destructive or reagent-based preparation is confined to uniquely removed specimens and never authorizes treatment of retained sale stock. Keep actual specimen physiological exchanges already assigned to the dedicated biological cards out of the laboratory source; record the trial exposure once in the responsible cohort. Reagent, instrument-combustion and chemically transformed specimen emissions remain in the laboratory process source, distinct from intact-product physiological flux. |  |
| operations | retail | Document plain-water holding, actual temperature/light/humidity/time, supplier treatments and residue status, recutting and leaf/petal removal by lot. These are process descriptors, not a universal optimum or regulatory advice. Cooling, dispatch and holding may be dry or wet only with actual gate-specific evidence; dry source transport is not proof of zero retailer holding water. Supplier chemical residues follow goods into tissue, holding water or downstream treatment according to measured fate; never remove them merely because no retail dose occurs. Unknown chemicals, contaminated streams or newly observed gaseous species require exact cards/protocols before completion. | ucd-rose; umass-flowers; usda-dry |
| ownership | retail | The cold-storage source owns refrigeration electricity, refrigerant charge/leaks, refrigerating equipment, maintenance and cold-room cleaning/waste for its declared cell; never add those to stall electricity. Freight owns actual traction, refrigeration, vehicles, infrastructure share, maintenance and empty running for the declared route. Stall occupation owns actual tent/table/site structures and their maintenance/end-of-life, excluding purchased electricity, flower-bucket assets, cleaning and manual-work equipment. Bucket asset service owns polypropylene bucket manufacture/repair/end-of-life only; cleaning service owns measured bucket/tool cleaning, actual detergents/disinfectants, water/heat, cleaning energy and effluent treatment. Holding water/flower effluent are outside cleaning. Manual work owns dedicated work-tool/electronic-device manufacture/use except components already assigned above; salaries and human metabolic emissions are not substitutes. One component/asset/interval ownership matrix must reconcile every owner and all included/excluded components. Temporal or spatial co-location alone does not remove independent resource components: cold-room refrigeration and independently owned stall/site structure may both be included; remove only the exact structural/equipment component already present in the cold-storage source. |  |
| packing | retail | Admitted added wrapping is uncoated kraft paper and natural-rubber binding bands, separately weighed net kg, including actual additives in their source. Original supplied wrapping remains in goods. Actual discarded uncoated kraft paper, LDPE sleeves, corrugated board and natural-rubber bands have separate carriers/treatment. Other material/composite wrapping requires exact additional cards, not substitution. Still-attached members stay in the complete parent carrier gross mass; only separation creates a child mass. Reused wrapping causes no second manufacture, but actual cleaning/transport remain. Unused closing stocks carry their original vectors. |  |
| bio_flux | retail | Living cut tissue still exchanges gases/water. Measure light and dark periods separately with representative same-lot paired chamber/blank trials matched to actual temperature, humidity, light and custody duration. For each measured interval define signed release J=integral(F_out*C_out-F_in*C_in)dt+DeltaS, where F is matched-condition gas volume flow, C is species mass concentration and S is species mass stored in measured chamber headspace; correct inlet/outlet reference T/P and dry/wet basis first. Subtract the signed matched blank using this same convention and check circuit leakage. Positive J contributes release; negative J contributes uptake=-J. Keep positive and negative intervals separate, never net opposite periods; this is observed net tissue/environment exchange within each interval, not invented simultaneous gross cellular fluxes. Applicable directions are: atmospheric oxygen and carbon dioxide uptake, oxygen and biogenic carbon dioxide release, water-vapour uptake/release, and biogenic ethylene release. Determine concentration mass/molar and wet/dry basis, measured T/P and instrument calibration before conversion; no assumed respiration or transpiration rate or fixed photosynthetic ratio. Match trials to actual lot stem-hours and propagate uncertainty; tests and samples consume resources attributed to this pool once. Tissue/water mass or carbon balance is a cross-check, not a substitute gas measurement. Other actual VOCs/particles or media require specific cards. Below-detection is a documented censored result, not proven zero. | ucd-rose; umass-flowers |
| waste_gate | retail | Rose tissue residues include actual discarded flower/stem/leaf tissue, with their actual adhering liquid and chemical residue state; whole stem rejection counts are separate from kg residues. Flower-holding wastewater is the measured liquid drained from plain-water holding, with actual suspended tissue and dissolved constituents, collected for treatment; it is not an elementary water emission. Separate removed solids once and do not double count their constituent mass. Waste outputs are custody/reconciliation exchanges without another treatment burden: treatment inputs own each actual stage accepted kg. Rejects/re-dispatch and partial treatment retain inherited vectors and stage history. Actual sewer/receiving treatment contract and chemistry are required; direct environmental release needs exact receiving-medium species cards first. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Market-stall cut-rose retail | required | scope_identity satisfied | foreground | retail_service |

### Process: Market-stall cut-rose retail (`retail`)

#### Inputs

##### Product flows

###### Fresh single-headed cut rose stem at supplier dispatch (`goods`)

One actual g original stem with complete upstream production and supplied wrapping; c_goods assigns count and inherited source vector.

- Selected flow: Fresh single-headed cut rose stem at supplier dispatch
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

###### Refrigerated road freight service for cut roses (`freight`)

One actual road carrier/vehicle/route/cooling configuration; includes all vehicle and cooling resources under ownership and c_transport, not fees. Actual non-refrigerated segments use ambient_freight instead, with disjoint segment/vehicle-resource ownership.

- Selected flow: Refrigerated road freight service for cut roses
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_transport`

###### Non-refrigerated road freight service for cut roses (`ambient_freight`)

One actual road carrier/vehicle/route without active temperature control, evidenced by equipment and journey logs. Complete vehicle/running/empty/maintenance/infrastructure source excludes refrigerated segments owned by freight.

- Selected flow: Non-refrigerated road freight service for cut roses
- Flow property / unit: Transport activity / tkm
- Amount rule: A_ambient_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_transport`

###### Refrigerated cut-rose storage service (`cold_storage`)

Actual occupied/reserved temperature-controlled cell volume*time including full cooling source; do not duplicate the same asset/component already included in stall occupation. Cooling and independently owned stall-floor/structure resources can coexist during the same interval.

- Selected flow: Refrigerated cut-rose storage service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_cold_storage/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Temporary market-stall occupation service (`stall`)

Actual occupied/reserved floor area*time with exact tent/table/site asset source; exclusions fixed in ownership.

- Selected flow: Temporary market-stall occupation service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Reusable polypropylene flower-bucket asset service (`bucket`)

Capacity-share bucket hours with exact asset source; excludes cleaning and holding water; no new bucket manufacture per cycle.

- Selected flow: Reusable polypropylene flower-bucket asset service
- Flow property / unit: Time / h
- Amount rule: A_bucket/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Flower-handling equipment surface cleaning and disinfection service (`cleaning`)

One actual complete cleaning/disinfection cycle scope for specified bucket or tool surfaces, separately instantiated; source includes identified chemicals, water, energy and effluent treatment, no holding-water overlap.

- Selected flow: Flower-handling equipment surface cleaning and disinfection service
- Flow property / unit: Area / m2
- Amount rule: A_cleaning/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Cut-rose retail handling work service (`manual_work`)

Actual active person-hours for inspection, trimming, packing, sale/support/returns with owned dedicated tools and device resources; excludes every previously owned component.

- Selected flow: Cut-rose retail handling work service
- Flow property / unit: Time / h
- Amount rule: A_manual_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electronic retail payment processing service (`payment`)

One evidenced processing event of a fixed type (authorisation/capture/refund etc), each type separate source instance; count actual events including failures, not stems. Complete compute/network/storage/provider source required.

- Selected flow: Electronic retail payment processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electricity supplied to market-stall appliances (`electricity`)

Metered actual stall lighting/device supply outside all included service profiles; source matches voltage/grid/period.

- Selected flow: Electricity supplied to market-stall appliances
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Potable water for cut-rose holding (`water`)

Actual makeup supplied to holding vessel, upstream water supply included; c_water governs density, stock, uptake and disposal.

- Selected flow: Potable water for cut-rose holding
- Flow property / unit: Mass / kg
- Amount rule: A_water/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_water`

###### Uncoated kraft wrapping paper (`kraft`)

Actual first consumed or causal discarded new material kg; complete composition/source and original-versus-new history required.

- Selected flow: Uncoated kraft wrapping paper
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`

###### Natural-rubber binding band (`rubber`)

Actual first consumed or causal discarded new material kg; complete composition/source and original-versus-new history required.

- Selected flow: Natural-rubber binding band
- Flow property / unit: Mass / kg
- Amount rule: A_rubber/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_packing`

###### Treatment service for Cut-rose plant tissue residue (`treat_rose_tissue`)

Exact carrier and actual receiver/stage accepted wet kg; include complete treatment source once, exclude separately owned freight. No assumed destination share.

- Selected flow: Treatment service for Cut-rose plant tissue residue
- Flow property / unit: Mass / kg
- Amount rule: A_treat_rose_tissue/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for Used cut-rose holding water (`treat_holding_wastewater`)

Exact carrier and actual receiver/stage accepted wet kg; include complete treatment source once, exclude separately owned freight. No assumed destination share.

- Selected flow: Treatment service for Used cut-rose holding water
- Flow property / unit: Mass / kg
- Amount rule: A_treat_holding_wastewater/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for Discarded uncoated kraft wrapping paper (`treat_kraft_waste`)

Exact carrier and actual receiver/stage accepted wet kg; include complete treatment source once, exclude separately owned freight. No assumed destination share.

- Selected flow: Treatment service for Discarded uncoated kraft wrapping paper
- Flow property / unit: Mass / kg
- Amount rule: A_treat_kraft_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for Discarded LDPE flower sleeve (`treat_ldpe_waste`)

Exact carrier and actual receiver/stage accepted wet kg; include complete treatment source once, exclude separately owned freight. No assumed destination share.

- Selected flow: Treatment service for Discarded LDPE flower sleeve
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for Discarded corrugated cardboard flower carton (`treat_board_waste`)

Exact carrier and actual receiver/stage accepted wet kg; include complete treatment source once, exclude separately owned freight. No assumed destination share.

- Selected flow: Treatment service for Discarded corrugated cardboard flower carton
- Flow property / unit: Mass / kg
- Amount rule: A_treat_board_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for Discarded natural-rubber binding band (`treat_rubber_waste`)

Exact carrier and actual receiver/stage accepted wet kg; include complete treatment source once, exclude separately owned freight. No assumed destination share.

- Selected flow: Treatment service for Discarded natural-rubber binding band
- Flow property / unit: Mass / kg
- Amount rule: A_treat_rubber_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Cut-rose specimen laboratory measurement-run service (`laboratory`)

One actual method/instrument/specimen-load/run-result instance under laboratory_gate and c_laboratory, including its complete laboratory resource and residue source; no commodity specimen burden counted twice.

- Selected flow: Cut-rose specimen laboratory measurement-run service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_laboratory/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_laboratory`

##### Waste flows

##### Elementary flows

###### Oxygen taken from ambient air (`oxygen_uptake`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Oxygen taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen_uptake/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Carbon dioxide taken from ambient air (`carbon_dioxide_uptake`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Carbon dioxide taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_carbon_dioxide_uptake/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Water vapour taken from ambient air (`vapour_uptake`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Water vapour taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_uptake/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail service for one accepted fresh single-headed cut rose stem (`retail_service`)

One qualified final retained stem entitlement under c_reference; actual stock and losses are independently measured, not fixed to one.

- Selected flow: Goods-inclusive market-stall retail service for one accepted fresh single-headed cut rose stem
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Cut-rose plant tissue residue (`rose_tissue`)

Actual newly generated complete carrier kg in its declared state, for custody reconciliation only; treat_rose_tissue owns processing. No overlapping contained-mass input/output.

- Selected flow: Cut-rose plant tissue residue
- Flow property / unit: Mass / kg
- Amount rule: A_rose_tissue/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Used cut-rose holding water (`holding_wastewater`)

Actual newly generated complete carrier kg in its declared state, for custody reconciliation only; treat_holding_wastewater owns processing. No overlapping contained-mass input/output.

- Selected flow: Used cut-rose holding water
- Flow property / unit: Mass / kg
- Amount rule: A_holding_wastewater/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded uncoated kraft wrapping paper (`kraft_waste`)

Actual newly generated complete carrier kg in its declared state, for custody reconciliation only; treat_kraft_waste owns processing. No overlapping contained-mass input/output.

- Selected flow: Discarded uncoated kraft wrapping paper
- Flow property / unit: Mass / kg
- Amount rule: A_kraft_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded LDPE flower sleeve (`ldpe_waste`)

Actual newly generated complete carrier kg in its declared state, for custody reconciliation only; treat_ldpe_waste owns processing. No overlapping contained-mass input/output.

- Selected flow: Discarded LDPE flower sleeve
- Flow property / unit: Mass / kg
- Amount rule: A_ldpe_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded corrugated cardboard flower carton (`board_waste`)

Actual newly generated complete carrier kg in its declared state, for custody reconciliation only; treat_board_waste owns processing. No overlapping contained-mass input/output.

- Selected flow: Discarded corrugated cardboard flower carton
- Flow property / unit: Mass / kg
- Amount rule: A_board_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded natural-rubber binding band (`rubber_waste`)

Actual newly generated complete carrier kg in its declared state, for custody reconciliation only; treat_rubber_waste owns processing. No overlapping contained-mass input/output.

- Selected flow: Discarded natural-rubber binding band
- Flow property / unit: Mass / kg
- Amount rule: A_rubber_waste/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

##### Elementary flows

###### Oxygen released to ambient air (`oxygen_release`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Oxygen released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen_release/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Biogenic carbon dioxide released to ambient air (`biogenic_co2`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Biogenic carbon dioxide released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_biogenic_co2/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Water vapour released to ambient air (`vapour_release`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Water vapour released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_release/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

###### Biogenic ethylene released to ambient air (`ethylene`)

Actual direction-specific foreground flux under bio_flux/c_bio; atmospheric resource input and ambient-air emission remain distinct, with no default zero.

- Selected flow: Biogenic ethylene released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_ethylene/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_drivers | retail | After direct metering fix shared drivers before collection. Cold storage uses occupied/reserved compartment m3*h; stall fixed structures use actual occupied/reserved floor m2*h; bucket asset uses actual reserved usable-volume fraction times hours over all users; manual-work resources use actual active person-hours; cleaning uses actually treated wetted equipment surface m2 by documented cycle, separately by equipment/configuration/disinfection route. Electricity uses submetered device kWh, then actual measured device-power*time shares for residual; no rated-power default. Payment processing separates transaction types and actual event counts, including failed/refund/reversal events, from final stem count. Capital resource vector is divided by evidenced whole-life delivered capacity for its actual asset, with maintained service-life estimate and uncertainty when future life is unknown; no invented lifetime or full manufacturing charge every use. Include actual breakdown, idle/reserved capacity, repair and disposal once in its owner. Goods cultivation sources first directly attribute each crop/process. Residual greenhouse/plot infrastructure and standing climate/maintenance resources use measured occupied/reserved growing area*time across all crop beneficiaries. Residual inputs physically responsible for biomass formation and combined-harvest handling use measured output dry-biomass shares only where the actual resource-to-biomass causal relationship is documented. Do not use area*time for those material-forming residuals or dry biomass for standing-space resources. These biomass shares are admissible only for the demonstrated resource-forming component and comparable output functions, never a universal rose/by-product split. Missing but obtainable physical evidence stops that instance; intrinsically nonphysical inseparable different-function co-product pools instead follow the fixed economic rule below, without changing the evidenced standing-space allocation. Only documented useful co-products enter the product-allocation denominator; waste tissue/residues retain their causal crop burden and actual treatment. Unsold/failed stems retain their causally incurred operations; do not allocate their mass as if qualified sales or create avoided-burden waste credits. Before each residual share, record the complete component/period beneficiary set, its direct-covered work/capacity intervals and the paired remaining driver w_remaining. Fully covered beneficiary components leave both residual resources and matching demand; partially direct beneficiaries retain only the still-unrepresented component/work scope. Direct work that still uses shared base/capital retains that separate residual driver. In the equations sum_all w and w_target mean exactly those remaining drivers, not all original events or fully direct-covered demand. Reconcile every complete target vector X to all beneficiaries and responsible unused/failed capacity; never use an all-provider B/D average as the target profile. For payment, construct the target terminal/remote/hardware/energy/staff/facility vector from actual directly attributable component records and measured all-user physical work, reserved capacity-time, equipment lifetime and space/cooling usage, then retain independently counted target typed events A. Only f_target=X_target/A_target applies to that same target activity; event counts do not substitute for physical allocation of unlike workloads. Unresolved physical scope or telemetry remains incomplete. These are fixed candidate-PCR allocation policies, informed by GHG Product chapter 9; the cited standard does not validate the actual source model. At each common separation gate first subdivide and directly assign causal operations. A physical model is admissible only with an independently reviewed source-specific resource/output relation, complete same-gate quantities/state, all beneficiaries, formula, validity dates and source version, fixed consistently for every output and purchaser. Dry mass alone is not evidence of causality. If such a physical basis is intrinsically unable to be established or used for the inseparable different-function co-product pool, apply economic allocation to that entire remaining common pool, not selected outputs: alpha_j=q_j*p5_j/sum_all(q*p5), X_j=direct_j+R*alpha_j. q_j is independently measured qualified output at that common gate; p5_j is its documented common five-year average net ex-gate unit value, with period/currency/price basis and downstream costs removed if only later-market prices exist. All useful co-products must be included, grouping only equivalent essential functions; no disposal fee, waste or hypothetical avoided product is positive denominator value. Missing actual quantities, obtainable physical records, prices or nonpositive denominator remains an instance-data gap and cannot trigger economic substitution. Record physical-inapplicability evidence and independent reviewer/decision before source admission; sources cannot choose a favourable method later. The same contract/version applies to all output vectors, original stocks and later corrections; dry-mass/economic sensitivity is separately reported and never changes the fixed baseline. All actual useful-output q_j are nonnegative and verified same-gate values nonnegative; keep genuinely zero-priced useful outputs and their stock explicitly in the register with actual zero share. Negative-price disposal retains its waste/treatment classification and responsibility, never a useful-output credit/negative denominator; unresolved negative values require classification/valuation evidence. R=0 retains direct vectors without any fraction; for positive R the existing nonpositive/missing-denominator gate retains absolute common-pool responsibility and incomplete allocation. No invented price/equal share or dropped zero-price identity. | fao-leap-feed-2016; ghg-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | Traceable raw records | original_stem_id; entitlement_id; bunch_transaction_id; g; supplier; grower; cultivation_route; source_B_D_model_hash; count; wet_dry_mass; original_packing; dispatch_receipt_sale_return_times; quality; defects; claim_clocks; stock_status; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Count each lot at supplier dispatch, receipt, preparation, sale and every return/disposal; retain original-to-entitlement links and calibrated gross/tare tissue samples. Supplier primary source covers complete cultivation/handling/packing with actual cooutputs; verify original source B/D and source coverage. Inspector records dated cultivar/grade/maturity/length/defect acceptance and actual contract. Reconcile count and vector ledgers daily and at pool closure under c_reference/c_goods/c_stock. Supplier/source owner and independent reviewer verify the fixed stage allocation contract and original q/DE/price/physical-admission records before first source use and at every configuration/version change; reconcile all output shares and source-vector corrections. | Item(s); kg; h | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Release/count sheets, invoices, calibration, original LCI and boundary map, returns/claim ledger |
| cp_transport | retail | freight; ambient_freight | Traceable raw records | segment_id; tour_id; first_departure; final_depot_return; vehicle; carrier; cooling_configuration; cooling_occurrence_evidence; original_ids; loaded_water_kg; packaging_kg; gross_tare_kg; measured_km; empty_km; capacity_m3; all_beneficiaries; resource_B_D; source_hash; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | At every changed load state weigh with a calibrated scale; join actual route/GPS, loads and refrigeration logs for all inbound/reverse/empty journeys. Derive c_transport per physical segment. Reconcile fuel/energy/cooling/capital/maintenance source coverage and all-beneficiary capacity allocation; match source gates, not an invoice cost. | kg; km; tkm; h; m3 | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Scale calibration, GPS/dispatch logs, carrier component LCI, source hash and boundary reconciliation |
| cp_services | retail | cold_storage; stall; bucket; cleaning; manual_work; payment; electricity | Traceable raw records | owner; function; asset; component; actual_contract; configuration; gate; period; raw_B_D; source_hash; all_beneficiaries; direct_meter; floor_area; occupied_volume; reserved_intervals; usable_bucket_volume; cleaned_surface; cleaning_cycle; person_seconds; payment_type_count; kWh; lifetime_capacity; uncertainty; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | Meter per actual site/asset/provider/function each shift or event. Measure floor/equipment dimensions, occupied/reserved intervals and all users; cleaning counts only complete verified cycles and actual surface area. Log worker task start/end and payment type/event IDs. Submeter electricity and reconcile bills without duplicate service-contained kWh. Obtain provider or owned component inventory including capital/maintenance, source gates and exact chemistry where applicable. Apply a_drivers and c_native to native quantities, each actual configuration separately. Record evidenced whole-life capacity or maintained forecast/uncertainty; missing method/source blocks completion. | m3*h; m2*h; h; m2; Item(s); kWh | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Meters/calibration, timed logs, drawings, contracts, chemistry/SDS, source LCI, ownership matrix and lifetime records |
| cp_water | retail | water; holding_wastewater | Traceable raw records | bucket_id; lot_id; makeup_kg; stock_kg; spill_kg; drained_kg; uptake; sample_kg; T; density; composition; quality; timestamps | At each fill/change and shift end weigh actual holding water and liquid inventories on calibrated scales; meter volume only with actual density evidence. Take matched tissue/blank-vessel measurements to resolve c_water and measured chemical residue transfer; retain actual drained-water sample composition and receiving acceptance. Track spills and their fate explicitly; direct release requires added medium-specific inventory. | kg; K; kg/m3; h | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Water scale/meter calibration, sample results, bucket balances, matched blanks and drainage receipt |
| cp_packing | retail | kraft; rubber | Traceable raw records | member_id; material; composition; source_B_D_hash; opening; receipts; first_consumed; causal_discard; reuse; closing; mass_kg; attachment_state | At unpacking and wrapping weigh each net material and identify original/new/reused status, complete construction and actual attachment. Maintain per-material stock balances; only first consumed or causal discarded new members own manufacture. Suppliers document whole-material native source and additives. | kg | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Material ledger, supplier composition/source, calibrated weights and attachment photographs |
| cp_waste | retail | all waste and treatment rows | Traceable raw records | carrier_id; origin; parent_child; composition; wet_kg; dry_basis; source_vector; generation; receipt_stage; accepted_rejected_kg; receiver; route; source_B_D_hash; remaining_stock; transports | At generation, separation, collection and every actual treatment stage weigh exact complete carriers, sample actual contamination and moisture, and pair transfer/acceptance records. Reconcile carrier and constituent masses without overlap; original manufacturing and new stage burdens remain separate. Receiver documents exact treatment process, resource/emission coverage and actual residue fate, not an assumed landfill/recycling share. Treat unknown fate as incomplete. | kg | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Waste transfer/weighbridge/receiver records, chemistry, actual route LCI and stage balance |
| cp_bio | retail | oxygen_uptake; carbon_dioxide_uptake; oxygen_release; biogenic_co2; vapour_uptake; vapour_release; ethylene | Traceable raw records | g; stem_count; stem_hours; light_dark; T; P; RH; chamber_volume; inlet_outlet_concentration; flow; gas_storage; blank; leakage; dry_wet_gas_basis; species; calibration; detection_limit; tissue_carbon_water; open_blank_geometry; free_water_surface_m2; water_level; bucket_hours; blank_start_end_kg; additions_samples_spills_condensation; method; sampling_resources | Before using a lot/condition profile and whenever cultivar, route or climate changes, trained laboratory staff run matched directional trials under bio_flux across all actual custody intervals. Record continuous calibrated flows/concentrations with blanks and storage corrections; separately measure tissue and open-vessel evaporation. Validate representative sampling and stem-hour scaling to all lots; retain raw traces, instrument models and uncertainty, no assumed zero or numerical physiology defaults. | kg; h; K; Pa; instrument-native concentration | Every event/shift and configuration change; matched trials cover all conditions | Complete declared pool period and linked original histories | All actual supplier/transport/custody/stall/treatment owners | per reference flow | Matched chamber/blank records, calibration/limits, full climate logs and uncertainty budget |
| cp_laboratory | retail | laboratory | Bounded laboratory-run resource and specimen ledger | run_id; parent_run_id; provider; method_id; instrument_id; specimen_ids; sample_origin_g; actual_load; preparation_start; measurement_start_end; cleanup_end; failed_blank_repeat; instrument_reserved_h; staff_active_h; lab_area_m2_h; all_beneficiaries; kWh; water_kg; exact_gases_reagents_consumables; source_B_D_hash; capital_lifetime; residue_identity_mass_receiver_stage; component_owner; uncertainty; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | Laboratory owner logs every actual method run, specimen transfer, calibration/blank/repeat and failed result. Meter direct energy/materials and calibrated times, retain complete all-beneficiary instrument/staff/space pools, source inventory and actual residue receiver records under laboratory_gate/c_laboratory. Reconcile specimen histories to goods and physical stocks, excluding duplicate merchant resources. Sign source ownership and record method calibration, uncertainty and unresolved identities. | Item(s); h; m2*h; kg; kWh | Each run and specimen movement; every source/method change | Complete cohort-related testing including failed and supporting runs | Actual laboratory, specimen transport and residue receivers | per reference flow | Run logs, meter/calibration records, actual contract, full resource and fate reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | Q=sum_e v_e for the closed reporting pool, v_e=1 only for one finally retained conforming stem entitlement, 0 only for evidenced final cancellation/refusal. Replacement stems fulfil the same entitlement once. Refund alone does not establish physical loss. Unresolved entitlement has no assigned v_e and prevents final Q. Bunch/transaction identifiers group actual stem entitlements; never invent a contract per stem or count the bunch and stems twice. Define actual contractual observation clocks, triggers/timezones and known claims before closing; late events cause versioned corrections. Q must be positive for a per-reference result. | stem_entitlements; actual_claims; cp_goods | Q |  |
| c_goods | goods | Track each original stem and original production vector W=B/D from complete supplier source with independently counted dispatched stem denominator D for that g. Assign W once to its final retained entitlement or causally responsible failed pool; recoverable returned/reserved originals carry W in inventory. Record discarded/lost predecessor originals even when final replacements differ. A_goods is assigned original count, not Q and not receipt count; use exact g source independently. Recutting does not create a new original. Upstream absorption and biogenic carbon stock remain in the actual source; do not credit them again. For each actual upstream g/common gate/source period, first retain stage-native input/intermediate/output quantities, compatible moisture/state, failed/rework resources and original-ID opening, finished-closing and work-in-progress stock vectors. After the specified stage/co-product allocation, reconcile B_available_g=B_open_g+B_current_g into mutually exclusive actually dispatched goods, closing finished stock, WIP and other outgoing transfer vectors: B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g. Every vector uses the same actual ownership/component boundary and original version; no missing stock vector is estimated from final retail Q or current wet tissue mass. D_dispatch_g is independently measured actual dispatch rose-stem count for those same original lots. The source used here is f_g=B_dispatch_g/D_dispatch_g only for positive D_dispatch_g, never the entire production-period vector divided by a smaller dispatched quantity. Retain all causally assigned failed/rejected/setup resources in the committed production campaign and its actual qualified outputs/stocks; an all-zero qualified campaign remains absolute, not shifted to a later selected successful batch. Preserve dispatch/stock/source-version corrections to every original beneficiary. In the original W=B/D expression, B means B_dispatch_g and D means D_dispatch_g; the stem-count source never converts from catalogue mass. | original_stem_id; B; D; cp_goods; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate | A_goods |  |
| c_stock | all inventory rows | Maintain separate stem-count, each material kg, liquid kg and resource-vector ledgers: opening + receipts + transfers_in + returns = gross_customer_dispatch + irreversible_disposal + transfers_out + closing, with gas/water exchanges and physically measured process losses in the applicable mass ledger. Gross customer dispatch includes earlier deliveries subsequently returned; Q remains a separate finally retained entitlement count. Count dead/disposed originals separately from removed tissue mass. Paired internal transfers cancel only within the same pool; they are not new production. Trace allocation changes with reversals, not a second original charge. Weigh wet mass and matched dry sample: w=(m_wet-m_dry)/m_wet and m_dry=m_wet*(1-w); record drying method/endpoint and sample uncertainty. Never convert stem count to kg using a catalogue average. | opening; receipts; transfers; returns; closing; cp_goods; cp_water; cp_waste | balanced_ledgers |  |
| c_native | all inventory rows | For each resource k and actual source/owner pool retain directly metered T_target. From gross B subtract all disjoint beneficiary direct quantities to obtain R, then X_target=T_target+R*w_target/sum_j w_j under a_drivers. If B is already allocated do not allocate again. Independently measure native activity A_target. For services f_k=X_target,k/A_target and n=A_target/Q; n*f_k=X_target,k/Q. Do not divide by D or Q twice or multiply an already speciated factor by composition again. A=0 with nonzero resource needs a valid causal idle/reservation owner; missing/zero allocation denominator blocks completion. Materials use actual first consumed or causal discard kg, not purchases; all outputs use actual generated quantities. For each exact service retain independently observed A_target and completely assembled X_target under a_drivers, not provider-wide B/D; f_target=X_target/A_target and A_target/Q yield X_target/Q once. Keep component-specific direct/remnant driver receipts and all-provider closure; no positive activity denominator with incomplete target coverage is a complete source. | B; D; A_target; T_target; w_target; Q; cp_services; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | native_amounts_per_reference |  |
| c_transport | freight; ambient_freight | For refrigerated segments A_freight=sum_s actual_carried_gross_kg_s*actual_segment_km_s/1000; for non-refrigerated segments A_ambient_freight uses the same formula on its separate actual segments. One physical segment/resource is assigned to exactly one transport card. Include stems, water and packing actually transported, not removed wrapping or hypothetical nominal mass. Measured loading lists, route/GPS and vehicle logs own loaded, empty/reverse repositioning and refrigeration. Shared trip resources use measured occupied pallet/volume capacity-km after direct attribution; assign every empty segment exactly one tour_id spanning first departure to final return to depot. Allocate its resources once to that closed tour using measured occupied capacity-km of all actually served beneficiaries as the denominator; no discretionary preceding/subsequent trip choice. A tour with zero or unknown served capacity-km retains unallocated resources and blocks a complete result. No automatic zero burden for empty return. Only road foreground route is admitted; other modes require accurate additional cards/methods. | gross_kg; distance_km; cp_transport; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_freight; A_ambient_freight |  |
| c_water | water; holding_wastewater; vapour_uptake; vapour_release | A_water is calibrated holding-water makeup kg, including spill/replacement water actually supplied. Derive mass from measured volume only with actual temperature/composition density evidence. Opening bucket liquid + makeup + tissue-released liquid + independently measured bucket condensation = closing liquid + collected effluent + spill + tissue uptake + evaporation; use open blank buckets matched to actual bucket geometry, free-water surface/water level, exposure, temperature, humidity, airflow and interval to separate bucket evaporation from tissue flux; covered reference vessels may establish instrument/background zero but cannot replace the matched open blank. Use actual paired tissue wet/dry samples alongside the vessel measurements. Account sampled water/flower disposal separately. Washing water inside cleaning service cannot enter holding-water makeup. Retained water leaves in the actual stem or liquid stock, never as a second water product output. | makeup_kg; liquid_stock; tissue_water; cp_water; cp_bio | A_water; A_holding_wastewater |  |
| c_bio | oxygen_uptake; carbon_dioxide_uptake; oxygen_release; biogenic_co2; vapour_uptake; vapour_release; ethylene | For each species and direction A_species=sum_matched_intervals measured_directional_flux_kg_per_stem_h*actual_lot_stem_h, using bio_flux source-matched trial and background/headspace corrections. Background atmospheric flux is not saleable product. Do not apply dry/wet or molar/mass conversion twice. Tissue water-vapour release A_tissue_release uses the matched tissue-only directional stem-hour flux after subtracting the paired vessel blank. Measure open-water bucket evaporation independently: for each matched blank with the same water surface, temperature, humidity, airflow and interval, weigh starting/ending liquid and correct documented additions, samples, spills and condensation; E_blank is measured positive evaporated kg. E_bucket=sum(E_blank*actual_bucket_surface_m2*actual_bucket_hours/(blank_surface_m2*blank_hours)); use only matched intervals, never an assumed evaporation factor. Direct measured matching bucket evaporation may replace this area-time scaling only when the actual vessel is independently isolated from tissue exchange. A_vapour_release=A_tissue_release+E_bucket once. Bucket condensation is similarly a separately measured inward term added once to tissue vapour uptake. Never scale bucket flux by stem-hours or include the same blank in tissue flux again. Exclude cleaning/cooling-source-contained emissions. Net carbon/tissue loss cannot be assigned entirely to CO2 or ethylene. | directional_flux; stem_hours; cp_bio | A_species |  |
| c_laboratory | laboratory | For each exact run instance p, A_laboratory,p counts executed unique runs of the declared method/load/result type. Repeated log exports do not create runs. A blank, calibration or repeat is either a separately traced run or included in its parent run source, never both; record the exclusive parent link. Directly meter each run resource first. Allocate remaining shared instrument/staff/facility resources by actual reserved instrument-hours, active staff-hours and occupied laboratory m2*h respectively, across all beneficiary runs; include setup, failed work and idle/standing resources in the appropriate complete pool. Instrument capital/maintenance uses its complete lifetime reserved instrument-hours across all users. For each resource component record gross/residual/already-allocated mode, remove ALL beneficiaries direct parts only from a gross pool, and apply the specified driver share once; already residual or allocated amounts are not subtracted/reallocated again. The actual resulting run-specific vector X_p yields f_p=X_p/A_laboratory,p; the exchange A_laboratory,p/Q multiplied by f_p yields X_p/Q once. A completed unique run may have A=1 but its actual specimen load/duration/resources are independently measured, never a default resource coefficient. Missing/zero denominator with incurred resources is incomplete. Apply the paired resource-and-demand removal in a_drivers separately to every laboratory component: fully attributed scopes leave the residual, partial direct runs retain only unmatched work/capacity, and already-attributed X_p bypasses further sharing. | cp_laboratory; run_id; native_A; source_B_D; allocation_driver; Q; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_laboratory/Q; X_laboratory/Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | All concrete flow identities remain unbound; reference Count property/unit group only are verified against retained historical official records. For every actual instance obtain official direct response and receipt, check UUID/status/hash, EN/ZH names, type/state/direction/property/unit and environmental medium. Similar names cannot substitute; unverified identity cannot support a complete dataset. | Original response, receipt, hashes and object-match table |
| q_complete | retail | Establish occurrence/absence per component across the complete period and all providers/resources/emissions/wastes; unknown is not zero. Disclose raw values, instrument error, missing intervals, representativeness and model assumptions and propagate uncertainty; unsupported interpolation/missing emissions block completion. | Full-period records, calibration, source-boundary matrix, discrepancy/uncertainty register |
| q_bilingual | retail | EN/ZH identity, formula, denominator, direction, conditions, exceptions and obligations must agree; localized marker only records name localization, not scientific or formal translation approval. | Card/rule comparison and projection readback |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | A complete foreground dataset requires scope_identity through waste_gate, all calculations/allocation/protocol/quality duties, determined positive Q, raw totals/ledgers reconciled within evidenced measurement tolerances, and verified critical sources/identities. Correct every unknown, orphan reference, unit conflict or duplicate component; candidate methodology and mechanical checks do not replace these conditions. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Conditional goods-inclusive retail background input |
| allowed_use | Applications matching class/configuration, stall route, function/state/period/boundary |
| excluded_use | Whole-leaf equivalence, incremental retail added again to whole goods, other channels/flowers, complete-data claims with unknown identities |
| required_metadata | All required qualifiers, original/entitlement history, native sources, quality/gates, ownership and version |
| required_quality_disclosure | Actual coverage, calibration, missing data/identities, representativeness/uncertainty and unreviewed scope |
| update_trigger | Cultivar/route/supplier/climate/wrapping/contract/source/identity changes or late claims |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD CPC3.0 62412; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62412 | Classification leaf only; no actual transaction proof. |
| un-channel | official_guidance | UNSD CPC3.0 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall inclusion in other non-store channels; no product-boundary expansion. |
| ucd-rose | handbook | Michael S. Reid, October 2004, Roses; https://postharvest.ucdavis.edu/produce-facts-sheets/roses-spray-rose-sweetheart-rose | Hybrid cut-rose cultivar/maturity, holding and wrapping differences; no default temperature, life, chemical or quantitative factor adoption. |
| umass-flowers | handbook | UMass Extension, Harvesting and Handling Cut Flowers; https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/harvesting-handling-cut-flowers | Farm-market route and qualitative sanitation/water/transpiration/ethylene collection needs; example concentrations/brands/life are not defaults or compliance values. |
| usda-dry | literature | USDA ARS, Macnish et al.2009, Alternative postharvest handling strategy; https://www.ars.usda.gov/research/publications/publication/?seqNo115=232951 | Case counterevidence that dry-handled roses can rehydrate; wet holding cannot be imposed on all upstream stages; no transferred trial effect or amount. |
| fao-leap-feed-2016 | handbook | FAO 2016, Environmental performance of animal feeds supply chains, sections 9.2 and 11.2.5; https://www.fao.org/4/i6433e/i6433e.pdf | Feed-sector examples and five-year economic window inform this PCR policy; not a rose/apple-specific empirical model or mandate. |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/direct attribution, demonstrated physical relationship before intrinsic nonphysical economic allocation at the common gate, consistency across outputs; concrete drivers and five-year window here are PCR policies, not source-validated actual models. |
