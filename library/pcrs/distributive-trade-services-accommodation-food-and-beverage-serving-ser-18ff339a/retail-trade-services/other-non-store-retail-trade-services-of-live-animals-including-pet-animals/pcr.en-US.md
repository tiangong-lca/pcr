---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-live-animals-including-pet-animals
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of live ornamental goldfish

## 1. Scope and Applicability

Captive-bred live freshwater ornamental Carassius auratus sold face to face to final household keepers at a temporary market stall, with road transport and controlled freshwater holding. Retain actual variety, life stage, size/biomass class, health state, breeding source, water chemistry, tank configuration and market period as separate homogeneous g. Brand, breeder and specimen dimensions are traceability, never universal eligibility defaults. Exclude wild-caught or food fish, other taxa or unidentified hybrids, breeding/egg production at the stall, fixed-store or Internet/mail-order sales, wholesale for resale and customer pet keeping after final handover. Air freight, open-water discharge/release and retailer medication are outside this declared route and require explicit boundary/card/protocol amendment if actually incurred; their liabilities cannot be silently removed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-live-animals-including-pet-animals |
| classification_refs | CPC 3.0 62414; narrower |
| covered_products | Captive-bred live freshwater ornamental Carassius auratus sold face to face to final household keepers at a temporary market stall, with road transport and controlled freshwater holding. Retain actual variety, life stage, size/biomass class, health state, breeding source, water chemistry, tank configuration and market period as separate homogeneous g. Brand, breeder and specimen dimensions are traceability, never universal eligibility defaults. |
| excluded_products | Wild-caught or food fish, other taxa or unidentified hybrids, breeding/egg production at the stall, fixed-store or Internet/mail-order sales, wholesale for resale and customer pet keeping after final handover. Air freight, open-water discharge/release and retailer medication are outside this declared route and require explicit boundary/card/protocol amendment if actually incurred; their liabilities cannot be silently removed. |
| representative_product | Live captive-bred ornamental goldfish (Carassius auratus) |
| production_route | Breeding and preparation through supplier dispatch -> road transfer and acclimation -> controlled tank holding and face-to-face stall transaction -> matched fish/water/bag handover -> original-order return and claim closure. |
| market_state | Live captive-bred non-food ornamental fish, with actual variety/life stage/size/health separately recorded. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail fulfilment of one live ornamental goldfish |
| How much | One finally qualified retained live-fish entitlement, 1 Item(s); not one bag or transaction. |
| How well | Matches actual agreed species/health and handover water/packing conditions under reference_gate. |
| How long or cycle | Supplier dispatch through closed-cohort original-order responsibility; late events revise original records. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail fulfilment of one live ornamental goldfish |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual species/variety/life stage/size and health; g/source cohort; market channel/local permission; water chemistry/holding configuration; actual B/D/Q and native units; gates/resource owners/return-claim clocks; measured quantities/uncertainty/unverified identities. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | retail_service | Number of items | Item(s) | Final Q follows c_reference only; all internal fish/water/gas/feed/service native quantities are independently collected, never fixed to1. |
| m_conversion | all inventory rows |  |  | Preserve count, wet mass, water mass, dry matter and gas bases. 1t=1000kg, 1h=3600s; volume-to-mass needs actual temperature/density; gas conversion needs actual composition/T/P and instrument calibration method. Unknown conversion leaves result incomplete. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete breeding source through supplier dispatch, then actual transport/holding/stall sale and original-order responsibility; no zero-burden live-fish start. |
| starting_condition_role | Goods-inclusive upstream interface and foreground retail collection boundary |
| product_classification_scope | CPC3.0 62414; narrower |
| recursive_input_rule | Internal transfers and returns do not recursively input the final retail service; each original fish/vector is counted once. |
| upstream_dataset_requirement | Each goods/material/service source must specify actual object, composition/state, owner, gates, raw resource vector B and native denominator D, geography/time, model and hash. Breeding source covers parent-stock allocation, breeding/growing, feed, water, energy, treatment, mortality, infrastructure and preparation through supplier dispatch for the actual g. No generic fish mass source or farm-gate zero. Upstream losses must already be reflected in accepted supplier output D and are not re-applied as a second mortality factor. For fish use the original-ID dispatch-specific B_dispatch/D_dispatch and stage-stock closure fixed in a_breeding/c_fish; other native factors W_k=B_k/D retain their exact source scope. Multiply the actual matching native quantity once and divide by Q once. Inspect full source resources before adopting any complete service. |
| disclosure | Declare actual g, complete gates, owner/source hashes, methods, collection gaps and unverified identities; candidate methodology is not complete field data or permission evidence. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Captive-bred live freshwater ornamental Carassius auratus sold face to face to final household keepers at a temporary market stall, with road transport and controlled freshwater holding. Retain actual variety, life stage, size/biomass class, health state, breeding source, water chemistry, tank configuration and market period as separate homogeneous g. Brand, breeder and specimen dimensions are traceability, never universal eligibility defaults. Exclude wild-caught or food fish, other taxa or unidentified hybrids, breeding/egg production at the stall, fixed-store or Internet/mail-order sales, wholesale for resale and customer pet keeping after final handover. Air freight, open-water discharge/release and retailer medication are outside this declared route and require explicit boundary/card/protocol amendment if actually incurred; their liabilities cannot be silently removed. Verify actual market venue, transaction channel, final-use purpose, taxonomic supplier record and actual applicable local permission/health documentation before admitting g. Classification inclusion is not a licence or proof that any jurisdiction permits pet markets. | un-cpc; un-route; usgs |
| reference_gate | retail | The reference is one finally retained, correctly identified, living and conforming fish, not one bag, sale or kilogram. Supplier release and merchant/customer acceptance record actual health, quantity, water and transport configuration; use the actual agreed specification, no imported example health score, temperature, density or withholding period. An accepted replacement fulfils the original entitlement once. Record separate fish IDs or conserved lot/count subgroups; the same fish on return/resale is never a new breeding input. | uf-transport; uf-shipping |
| cohort_gate | retail | Define the full g cohort at first supplier dispatch and follow every original through handover, return/replacement, mortality, rejection, transfer and closing position. A completed unit dataset requires all cohort inventory and original-order claims resolved and Q>0; unresolved live closing stock or missing fate is incomplete, not zero or an assumed sale. Keep measured preliminary totals if closure is pending. Source burden transferred with a recoverable supplier return stays with that fish; retain the retailer-caused transport/care resources. Irrecoverable losses and failed predecessors attributable to this retail cohort burden its successful Q once, without assigning the same breeding vector again to dead-fish disposal. |  |
| source_gate | retail | Each goods/material/service source must specify actual object, composition/state, owner, gates, raw resource vector B and native denominator D, geography/time, model and hash. Breeding source covers parent-stock allocation, breeding/growing, feed, water, energy, treatment, mortality, infrastructure and preparation through supplier dispatch for the actual g. No generic fish mass source or farm-gate zero. Upstream losses must already be reflected in accepted supplier output D and are not re-applied as a second mortality factor. For fish use the original-ID dispatch-specific B_dispatch/D_dispatch and stage-stock closure fixed in a_breeding/c_fish; other native factors W_k=B_k/D retain their exact source scope. Multiply the actual matching native quantity once and divide by Q once. Inspect full source resources before adopting any complete service. |  |
| laboratory_gate | retail | Each required moisture/composition/gas-flux or other laboratory analysis has one actual provider, method, instrument, specimen group and uniquely identified bounded measurement run from preparation through measurement and cleanup. One Item(s) is this specified run, never an undefined hour or mixed basket of unrelated analyses. Different methods, specimen loads, durations and resources remain separate source instances. Its complete source includes laboratory staff, instruments and capital/maintenance, calibration/blank/failed-run resources, electricity/water/gases/reagents/consumables, specimen transport and exact laboratory residue handling/treatment. Owned testing follows the same documented source and attribution. Incoming commodity specimens inherit their goods vector once; do not repurchase it in the laboratory source. Unique specimen IDs link sampling/removal/return and native physical balances; destructive specimens never enter qualified Q. Actual cut, dried or chemically altered residues remain in the laboratory source with exact identities, quantities and receiver stages, not in whole-product waste cards. If residues physically return to merchant custody, author their exact state-specific exchange and move the corresponding treatment responsibility out of the laboratory source before completion. Merchant work/electricity, transport and waste sources must exclude these same laboratory components; upstream supplier testing already in goods is not counted again. Unknown method/source/resource/fate remains incomplete. Destructive or reagent-based preparation is confined to uniquely removed specimens and never authorizes treatment of retained sale stock. Keep actual specimen physiological exchanges already assigned to the dedicated biological cards out of the laboratory source; record the trial exposure once in the responsible cohort. Reagent, instrument-combustion and chemically transformed specimen emissions remain in the laboratory process source, distinct from intact-product physiological flux. |  |
| holding_gate | retail | Keep fish in identified freshwater tanks with measured water changes and aeration. Measure actual feed offered and recovered residues; fasting is an evidenced husbandry event, never a default exclusion of feed. Observe temperature, pH, dissolved oxygen, TAN, nitrite, alkalinity, hardness and signs of distress at receipt, each transfer, before handover and during custody under cp_care. Species/size/state-specific husbandry limits and frequency are documented by the responsible competent keeper before operation, with continuous temperature/DO logging and every-event chemistry measurements; this PCR does not declare welfare compliance or prescribe doses. Actual emergencies, quarantine, medications, new heating/cooling or different chemistry require exact added cards/protocols before completion, retaining all incurred burdens. | uf-transport; uf-shipping |
| water_gate | retail | Purchased prepared freshwater is one physical product with actual chemistry, including pre-delivery treatment and dissolved constituents in its matched source. Retail top-up, replacement and handover water are measured separately; transported water belongs to freight gross mass. Purchased cylinder oxygen is a product, atmospheric oxygen transferred through aeration is an elementary resource, and oxygen already dissolved in purchased water is not charged as another air input. Fish uptake from the tank is internal metabolism, not itself an air-resource exchange. Keep dissolved gas stocks and actual transfers under c_gas. No direct surface-water abstraction or open-water discharge is assumed. | uf-transport |
| waste_gate | retail | Collect actual spent holding/transport water and all suspended/dissolved faecal, feed and nitrogenous matter as one composition-characterized wastewater carrier to an identified receiver. Its TAN/nitrite/nitrate/COD/solids are composition and treatment parameters, not additional elementary releases or extra carrier mass. Remove and weigh actual dead whole fish separately; subtract the drained water counted with wastewater. Each actual treatment stage has accepted kg and rejection/redispatch records. Waste outputs are custody evidence without a second treatment burden; the matching treatment input owns resource and emission profiles. Never assume discharged to freshwater or sewer without records. Separate actual gas transfer to air from dissolved stock exported in wastewater. | uf-transport |
| service_gate | retail | Tank-capital service is the installed tank/air-pump/tubing/net/weighing-and-monitoring kit capital and repair profile per usable tank m3*h; exclude operating electricity, water, feed, oxygen, hygiene and waste treatment listed separately. Hygiene is one actual complete tank cleaning/disinfection operation measured by wetted surface m2 cleaned, with actual agent formulation, dose, water, energy, spent liquids and their treatment in its inspectable source; it occurs outside the holding-water gate and is not also charged through water/wastewater cards. Stall space is occupied m2*h with structure/lighting/common-site resources, excluding already separately metered items. Retail work is active person*h of a defined sales/care administration resource profile excluding tank/stall/freight/hygiene resources already counted. Owned and contracted operations use the same resource inventory and owner map, not fee proxies. No complete package and included component may both be added. |  |
| pack_gate | retail | Consumer handover uses actual LDPE fish bag and natural-rubber closure band; each exact formulation and new kg is measured, not bag count times default weight. Original inbound transport containers and their reusable life/cleaning/return freight are owned once by the actual supplier/freight source; no repeated manufacture at each reuse. Record every actual packing member and ownership. Any other real plastic/composite/closure/label or discarded original pack needs its own exact material and treatment card before dataset completion. Do not discard actual scope just because a listed material does not match. Customer normal post-handover packaging disposal is outside; retailer-caused rejected/returned packaging remains included. | uf-shipping |
| payment_gate | retail | Cash and electronic transactions are both eligible. For electronic payment, separately identify each actual provider, terminal/platform, configuration, event type (authorization, capture, settlement, cancellation, reversal, refund or dispute) and result, including failed attempts; an event ID and its provider-stage identity are unique. Use a complete event-specific source that records actual terminal/server/network/storage/retention and provider manual resources, capital and maintenance. Merchant person-hours contain only the merchant-owned work and exclude any provider work or device resources already in this event source. Terminal and communications resources appearing in work/stall sources must be removed from one owner before adoption. Fees, payment value and transaction count times a generic unrelated factor are not environmental activity. Cash-only or absent event types require complete cash/processor transaction reconciliation, not an assumed zero. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of live ornamental goldfish | required | Actual closed cohort satisfying scope_gate | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of live ornamental goldfish (`retail`)

#### Inputs

##### Product flows

###### Live captive-bred ornamental goldfish (Carassius auratus) (`fish`)

One actual g-specific living original. Count breeding inputs once under c_fish; water and transport separately.

- Selected flow: Live captive-bred ornamental goldfish (Carassius auratus)
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_fish/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_fish`

###### Prepared freshwater for goldfish holding (`water`)

New prepared freshwater consumed after supplier dispatch, including its actual dissolved constituents and matched preparation source. Water already carried with incoming fish is a separate physical opening/receipt ledger entry whose supplier-included source is not charged here again.

- Selected flow: Prepared freshwater for goldfish holding
- Flow property / unit: Mass / kg
- Amount rule: A_water/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_care`

###### Dry complete extruded goldfish pellet feed (`feed`)

Exact actual composition and moisture; feed delivery source includes its supplier-owned returnable container scope once; no fictional starvation.

- Selected flow: Dry complete extruded goldfish pellet feed
- Flow property / unit: Mass / kg
- Amount rule: A_feed/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_care`

###### Compressed oxygen gas (`oxygen`)

Actual oxygen delivered from cylinder into bag or tank; cylinder manufacture/return/refill belongs once to gas source, gas mass from calibrated use not purchased cylinder count.

- Selected flow: Compressed oxygen gas
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

###### Low-voltage electricity at holding equipment meter (`electricity`)

Meter all actual pumps, aeration and admitted equipment; no second electricity inside tank-capital source.

- Selected flow: Low-voltage electricity at holding equipment meter
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Low-density polyethylene fish transport bag (`bag`)

New first-consumed exact bag formulation, including causal discarded unused bags; no new input for genuine reuse.

- Selected flow: Low-density polyethylene fish transport bag
- Flow property / unit: Mass / kg
- Amount rule: A_bag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Natural-rubber fish-bag closure band (`band`)

Exact natural-rubber formulation; incompatible synthetic closure is a new identity, not this card.

- Selected flow: Natural-rubber fish-bag closure band
- Flow property / unit: Mass / kg
- Amount rule: A_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_materials`

###### Road freight transport of contained live goldfish (`freight`)

One actual carrier/vehicle/closed-tour/g activity instance, with unique segment IDs and its own attributed resource vector under a_drivers and c_transport; no whole-tour empty or fixed burden repeated for every segment.

- Selected flow: Road freight transport of contained live goldfish
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_transport`

###### Installed glass goldfish holding-tank kit capital service (`tank_capital`)

Complete declared kit and repair resource profile under service_gate, actual capacity-time with lifetime denominator; not an undefined equipment item.

- Selected flow: Installed glass goldfish holding-tank kit capital service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_tank_capital/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Goldfish holding-tank cleaning and disinfection service (`hygiene`)

One actual completed cleaning operation and chemistry-specific complete source; owner and separate gate under service_gate.

- Selected flow: Goldfish holding-tank cleaning and disinfection service
- Flow property / unit: Cleaned surface area / m2
- Amount rule: A_hygiene/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Temporary market-stall space service (`stall`)

Actual occupied/reserved footprint and half-open hours, complete structure/common-resource source net of separately listed resources.

- Selected flow: Temporary market-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Market-stall goldfish sales and care administration work service (`work`)

Actual active person-hours including failed transactions, husbandry records and returns; fixed bounded owner/resource profile under service_gate.

- Selected flow: Market-stall goldfish sales and care administration work service
- Flow property / unit: Work time / h
- Amount rule: A_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Goldfish holding wastewater treatment service (`treat_water`)

Actual receiver/route/stage-accepted carrier kg with a complete treatment source including this exact waste carrier collection/haul/rejected or reverse movements, treatment resources and emissions. Assign every waste movement to one treatment-stage source once; live-goldfish freight does not carry this waste and must not be used for it. Zero accepted kg with incurred collection/haul resources remains unallocated/incomplete, not a zero burden.

- Selected flow: Goldfish holding wastewater treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_water/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Whole dead ornamental goldfish carcass treatment service (`treat_fish`)

Actual receiver/route/stage-accepted carrier kg with a complete treatment source including this exact waste carrier collection/haul/rejected or reverse movements, treatment resources and emissions. Assign every waste movement to one treatment-stage source once; live-goldfish freight does not carry this waste and must not be used for it. Zero accepted kg with incurred collection/haul resources remains unallocated/incomplete, not a zero burden.

- Selected flow: Whole dead ornamental goldfish carcass treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_fish/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded low-density polyethylene fish bag treatment service (`treat_bag`)

Actual receiver/route/stage-accepted carrier kg with a complete treatment source including this exact waste carrier collection/haul/rejected or reverse movements, treatment resources and emissions. Assign every waste movement to one treatment-stage source once; live-goldfish freight does not carry this waste and must not be used for it. Zero accepted kg with incurred collection/haul resources remains unallocated/incomplete, not a zero burden.

- Selected flow: Discarded low-density polyethylene fish bag treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_bag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded natural-rubber fish-bag band treatment service (`treat_band`)

Actual receiver/route/stage-accepted carrier kg with a complete treatment source including this exact waste carrier collection/haul/rejected or reverse movements, treatment resources and emissions. Assign every waste movement to one treatment-stage source once; live-goldfish freight does not carry this waste and must not be used for it. Zero accepted kg with incurred collection/haul resources remains unallocated/incomplete, not a zero burden.

- Selected flow: Discarded natural-rubber fish-bag band treatment service
- Flow property / unit: Mass / kg
- Amount rule: A_treat_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Electronic retail payment-processing event service (`payment`)

One traceable processor event of a specified provider/configuration/type/result, counted under payment_gate and c_payment; not a fee, a successful sale, or undefined computing time. Conditional absence needs full transaction reconciliation. Its complete target resource factor is formed only after c_target_resources component attribution; all-provider average factors are diagnostics, not admissible substitutes. Preserve the native activity and the zero-activity absolute-resource path.

- Selected flow: Electronic retail payment-processing event service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_payment`

###### Goldfish custody specimen laboratory measurement-run service (`laboratory`)

One actual method/instrument/specimen-load/run-result instance under laboratory_gate and c_laboratory, including its complete laboratory resource and residue source; no commodity specimen burden counted twice.

- Selected flow: Goldfish custody specimen laboratory measurement-run service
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

###### Oxygen transferred from ambient air into holding water (`air_oxygen`)

The environmental exchange amount is the resolution-limited directed NET interface amount under c_gas, not hidden simultaneous gross counterflow. Actual positive air-water oxygen transfer only; excludes purchased oxygen and dissolved oxygen received in water, not fish metabolic oxygen inferred from feeding.

- Selected flow: Oxygen transferred from ambient air into holding water
- Flow property / unit: Mass / kg
- Amount rule: A_air_oxygen/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

###### Water vapour transferred from ambient air into holding water or retained condensate (`vapour_uptake`)

The environmental exchange amount is the resolution-limited directed NET interface amount under c_gas, not hidden simultaneous gross counterflow. Actual atmospheric water-vapour uptake, including condensation within the measured custody boundary; record uptake separately from evaporation and retained liquid stock, without a second fresh-water manufacture factor.

- Selected flow: Water vapour transferred from ambient air into holding water or retained condensate
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_uptake/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail fulfilment of one live ornamental goldfish (`retail_service`)

One final-qualified entitlement under reference_gate and c_reference; physical fish/water/packing are contained in the goods-inclusive service, not additional credited co-products.

- Selected flow: Goods-inclusive market-stall retail fulfilment of one live ornamental goldfish
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_fish`

##### Waste flows

###### Goldfish holding wastewater (`waste_water`)

Actual physically separate carrier in its documented state; custody-only output, paired with treatment service once and no extra contained-substance release.

- Selected flow: Goldfish holding wastewater
- Flow property / unit: Mass / kg
- Amount rule: A_waste_water/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Whole dead ornamental goldfish carcass (`waste_fish`)

Actual physically separate carrier in its documented state; custody-only output, paired with treatment service once and no extra contained-substance release.

- Selected flow: Whole dead ornamental goldfish carcass
- Flow property / unit: Mass / kg
- Amount rule: A_waste_fish/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded low-density polyethylene fish bag (`waste_bag`)

Actual physically separate carrier in its documented state; custody-only output, paired with treatment service once and no extra contained-substance release.

- Selected flow: Discarded low-density polyethylene fish bag
- Flow property / unit: Mass / kg
- Amount rule: A_waste_bag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded natural-rubber fish-bag band (`waste_band`)

Actual physically separate carrier in its documented state; custody-only output, paired with treatment service once and no extra contained-substance release.

- Selected flow: Discarded natural-rubber fish-bag band
- Flow property / unit: Mass / kg
- Amount rule: A_waste_band/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

##### Elementary flows

###### Oxygen released from holding water or bags to ambient air (`oxygen_air`)

The environmental exchange amount is the resolution-limited directed NET interface amount under c_gas, not hidden simultaneous gross counterflow. Actual opposite-direction oxygen transfer, measured separately from air uptake.

- Selected flow: Oxygen released from holding water or bags to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen_air/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

###### Biogenic carbon dioxide released to ambient air (`co2_air`)

The environmental exchange amount is the resolution-limited directed NET interface amount under c_gas, not hidden simultaneous gross counterflow. Only the verified biogenic fraction of actual foreground CO2 transfer, based on feed and dissolved-carbon provenance; do not count dissolved wastewater export as simultaneous air emission. Unknown carbon origin or nonbiogenic carbon needs separate exact identity and completion, never automatic biogenic classification.

- Selected flow: Biogenic carbon dioxide released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_co2_air/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

###### Ammonia released to ambient air (`nh3_air`)

The environmental exchange amount is the resolution-limited directed NET interface amount under c_gas, not hidden simultaneous gross counterflow. Actual NH3 gas mass to air, not TAN-N concentration or all fish nitrogen excretion.

- Selected flow: Ammonia released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_nh3_air/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

###### Water vapour released to ambient air (`vapour`)

The environmental exchange amount is the resolution-limited directed NET interface amount under c_gas, not hidden simultaneous gross counterflow. Actual evaporative water loss corrected for incoming air humidity and condensation; maintain water ledger.

- Selected flow: Water vapour released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_gas`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_breeding | retail | Within each breeding source first assign physically traced parent/spawning/hatchery operations directly to their actual reproductive event. For parent-stock care shared by several events, allocate residual resources by measured live parent biomass kg multiplied by the nonoverlapping hours assigned to each event in documented reproductive/holding windows, across ALL events and destinations. Each parent-hour enters the driver once; shared nonproductive upkeep remains in the residual pool and uses the same all-event weights. No positive event denominator leaves the source incomplete, not zero. Within an event divide its attributed parent/spawning resources among ALL actual viable offspring released to nursery across every g and destination: share_g=N_viable_released_g/sum_all_g_and_destinations(N_viable_released). Count release numbers independently; no g may claim100% of the event pool by excluding other destinations; failed eggs and nonviable fry remain event losses, not credited co-products. Growing water/feed/energy uses measured live-offspring biomass-time within the same taxon/life-stage/water-management regime. Retain variant/size/source cohorts and all loss inheritance. At every parent/event/nursery/growing-stage handoff retain the original lot IDs and actual attributed resource vector. Reconcile V_open+V_added+V_transfer_in=V_dispatch+V_other_transfer_out+V_close for each compatible source component, with stage mortality resources retained in its surviving/loss-responsible cohort under the fixed drivers above. V_open/close includes living work-in-progress and its inherited actual vector, not only finished fish counts. Other dispatches and recoverable transfers retain their own original vectors; never divide all-period production resources by only this shipment count. At the supplier dispatch gate B_dispatch is solely the actual cumulative vector carried by the accepted fish of that g and dispatch, including its attributed losses once, and D_dispatch is their independently counted accepted fish count. Use W_k=B_dispatch,k/D_dispatch only for those matching original fish; do not subtract stock or transferred vectors again after adopting an already dispatch-specific source. Internal eggs, released fry and parent-occupancy counts are independently collected and never set to final retail Q. Facility/equipment capital uses complete documented lifetime capacity-time over all beneficiaries, not price allocation or an equal split across unlike fish. Missing lineage, stage, driver or denominator data blocks a complete source. |  |
| a_direct | retail | For each source component declare exactly one evidence-backed path before calculation. GROSS: B is the original gross pool including disjoint direct parts T_j for ALL beneficiaries; R=B-sum_j T_j, then X_g=T_g+R*w_g/sum_j w_j. RESIDUAL: R is documented already net of all direct parts; use X_g=T_g+R*w_g/sum_j w_j without subtracting those parts again. ALREADY ALLOCATED: the source supplies the documented target-attributed absolute vector X_g; use it unchanged, with no new T addition or share multiplication. If that allocated source is supplied as an explicit native-unit factor f_g, multiply actual matching native activity A_g once to obtain X_g=A_g*f_g; never divide by the original source D again. In every path normalize the resulting absolute X_g by final Q once, or equivalently multiply A_g/Q by f_g once. Record source mode, gates, units, direct-part inclusion, all-beneficiary denominator and source hash; ambiguous modes or missing/zero denominators are incomplete. Distinct g/owners/stages retain separate vectors and actual native units. |  |
| a_drivers | retail | For shared holding feed/water/aeration use actual fish biomass kg multiplied by occupied hours within the same species/size/water-management regime after direct attribution; no cross-species metabolic equivalence. Tank capital uses usable capacity m3*h over documented total service life and all beneficiaries; causal repairs are direct first. Stall/common resources use reserved m2*h, labour active person-seconds and hygiene actual cleaned m2. For road transport assign every vehicle segment exactly once to a closed tour_id with start/end, forward/reverse/empty/dwell segments and ALL payload beneficiaries. Directly attributable resource parts are removed for all beneficiaries first. For the remaining complete tour resource vector R_t, fix the single weight w_t,g=sum_loaded_segments(gross_kg_g,s*distance_km_s); allocate X_t,g=T_t,g+R_t*w_t,g/sum_all_g(w_t,g). The same mass-distance weights allocate common loaded, empty, reposition and dwell resources; do not allocate those again by a time alternative or repeat them per segment. Vehicle lifetime capital/standing resources enter the tour vector by actual complete tour vehicle-hours divided by all lifetime tour vehicle-hours, with off-tour idle resources retained in the lifetime pool. A missing or zero all-beneficiary denominator leaves an explicit unallocated amount and incomplete dataset; never zero it. Keep native source B/D independent of final Q. |  |
| a_no_credit | retail | No burden credit for dead fish, lost fish, returned water or waste recovery. Returnable assets retain their owner/life profile; reuse is not zero maintenance. Feed/growth/respiration remain measured mass/element balances, not animal nutrition allocation to the retailer service by price. Customer keeping and its feed/energy after final handover are outside, while retailer-responsible original-order claims remain in the cohort. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fish | retail | fish; retail_service | Fish cohort and entitlement ledger | g; species_evidence; variety; life_stage; source_lot; fish_or_subgroup_id; count; sampled_live_mass_kg; source_B; source_D; source_hash; dispatch; receipt; transfer; death; returned; retained; claim_clock; permission; gross_customer_handover_count; gross_customer_return_count; supplier_transfer_out; opening_count; closing_count; breeder_id; breeding_event_id; parent_biomass_kg; reproductive_window_start_end; viable_offspring_release_count; internal_hatchery_losses; original_stage_lot_ids; opening_WIP_vector; added_stage_vector; transfer_in_vector; other_dispatch_vectors; recoverable_transfer_out_vector; closing_WIP_vector; B_dispatch; D_dispatch | Merchant reconciles supplier release to counted live receipts and each individual/subgroup movement, customer acceptance and death record. Identify species and exclude uncertain hybrids by supplier taxonomy and competent inspection. Measure representative live biomass with tared water container/net protocol minimizing handling, recording sample count/total water correction, uncertainty and changes during custody; never invent fish kg. Retain actual local requirements and permission evidence, applicable return-clock trigger/unit/timezone and known claims through closure. For the breeding source, obtain parent IDs, measured parent biomass and nonoverlapping reproductive/holding event windows, directly metered event resources, all-event residual pools, actual viable nursery-release counts and subsequent growing/dispatch ledgers. Reconcile failed eggs/fry and nonproductive parent care without dropping their resources; verify internal source counts independently of retail Q under a_breeding. Collect original-ID opening/closing living work-in-progress and its cumulative resource vectors, stage additions and all actual dispatch/transfer vectors; the source owner reconciles component conservation before supplying B_dispatch/D_dispatch for the actual accepted fish. Missing stock lineage is not permission to use a period-average production numerator. | Item(s); kg; h | Every movement/claim and daily full stock reconciliation | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Signed release/count/health/handover records, calibrated balance and documented sampling, policy and permission records |
| cp_care | retail | water; feed | Tank husbandry and water/feeding ledger | tank_id; fish_g; biomass_kg; occupied_start_end; water_in_out_stock_kg; feed_offered_recovered_kg; feed_composition; moisture; T; pH; DO; TAN_N_mg_L; nitrite_basis; nitrate_basis; COD; suspended_solids; chlorine; method; detection_limit; supplier_carried_water_kg; gross_handover_water_kg; gross_returned_water_kg; independent_sample_in_out_kg; spill_recovery_destination_kg; condensate_stock_kg; tank_bag_pipe_sample_wastewater_open_close_kg; fish_body_water_change_kg; reaction_water_method; dry_material_H_O_analysis; dissolved_species_H_O; microbial_stock_change; reaction_water_uncertainty; nonwater_H_atom_mol_in_out_open_close; nonwater_O_atom_mol_in_out_open_close; actual_H2O_kg_per_mol; analytical_recovery; elemental_covariance | Keeper weighs every water addition/removal and feed offering/recovery at tank boundary; volumetric readings require measured density and temperature. Log temperature/DO continuously and chemistry at receipt, each water-change/transfer and before handover, with daily cross-check at minimum and documented increased frequency for changing conditions. Calibrate probes/standards before each operating day, record blank/duplicate laboratory samples and units. Record feed-free periods positively with reason, not missing data. TAN expressed as N is not NH3 mass; preserve ion versus elemental basis. Do not use source example limits as compliance acceptance. A qualified laboratory measures matched dry feed, fish/microbial biomass, retained solids and dissolved-species H/O composition separately from moisture for c_balance; retain sample identities, analytical methods, blanks, stock changes and gas records. For reaction water use the fixed non-water elemental balances in c_balance, measuring every non-H2O hydrogen and oxygen stream and stock independently of the liquid-water ledger, with explicit chemical-species/moisture separation, analytical recovery/blanks and propagated covariance. A source reaction identity may corroborate but cannot replace missing elemental quantities; never fit W_reaction_net to the liquid-water residual. | kg; h; degC; mg/L; pH | Each event and continuous T/DO; daily chemistry cross-check minimum | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Calibrated scales/probes/lab sheets, lot formulation, full water/feed balance and keeper record |
| cp_gas | retail | oxygen; air_oxygen; oxygen_air; co2_air; nh3_air; vapour; vapour_uptake | Actual gas/water interfacial flux | tank_or_bag_id; gas_in_out_flow; O2_CO2_NH3_H2O_concentration; dry_wet_basis; molar_mass_basis; T_K; P_Pa; humidity; cylinder_use_kg; dissolved_stock; water_in_out; timestamp; blank; instrument_uncertainty; hood_headspace_start_end_species_mass; wall_line_species_open_close; external_reaction_species_mass; unmetered_sampling_removed_species_mass; predefined_interval_keys; response_calibration; signed_interval_uncertainty_bounds; independently_identified_directional_records; signed_interval_flux; same_sign_blank; water_vapour_uptake; condensate_location; independent_product_gas_ledger | Measure actual cylinder delivery by calibrated mass difference or mass-flow meter excluding returned residual. Separately measure ambient-air inlet/outlet concentrations and flow through a validated capture hood around the actual tank/bag-to-air interface, with synchronized headspace species stocks and no-source blank under c_gas. Verify capture recovery/leaks and that it does not alter T/DO/behaviour. Preserve every positive and negative interval and actual condensation location. Sample each g/temperature/chemistry/custody regime with quantified biomass-time coverage and repeat when changed. Product water/cylinder/bag-gas records are independent mass-balance evidence, not subtractions from observed air emissions. Record all unobserved intervals as gaps, never zero; sealed bag-gas handed to customer remains product-contained stock. | kg; s; K; Pa; measured concentration | Every gas delivery; each g/regime and changed operating condition, covering full custody | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Raw synchronized flow/concentration records, calibration/leak/background checks and coverage reconciliation |
| cp_materials | retail | bag; band | Exact packaging material ledger | member_id; material_formulation; opening_kg; receipt_kg; first_use_kg; causal_discard_kg; reuse; closing_kg; source_B_D_hash | Weigh actual material by formulation at first use and causal discard, maintain new/reused/returned stock separately and match supplier complete source. Inventory every original packing member and its responsible source; amend for unlike materials before claiming completeness. | kg | Each packing/return event and full-cohort stock closure | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Scale calibration, receipts, composition declarations and packing reconciliation |
| cp_transport | retail | freight | Contained shipment and vehicle segments | shipment_id; fish_group; water_kg; container_kg; gross_kg; distance_km; loaded_empty; vehicle; all_payloads; capacity_time; source_B_D_hash; closed_tour_id; segment_id_unique; tour_start_end; all_beneficiary_gross_kg_km; directly_attributed_resources_all; residual_tour_vector; lifetime_all_tour_vehicle_hours; unallocated_residual | At dispatch/changed load weigh actual contained shipment including fish, water and carried gas/packing; use route logs or verified odometer/GPS km. Record all forward/reverse/empty segments and provider boundaries; derive tkm without substituting fish net mass for shipment gross mass. Match vehicle fuel/electricity/refrigeration/capital and container-life resources in complete freight source; no separate duplication. | kg; km; tkm; h | Every segment and load change | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Weighing and trip records, whole-provider operating and asset source |
| cp_services | retail | electricity; tank_capital; hygiene; stall; work | Separately metered activity and resource ownership | owner; component; meter_kWh; tank_capacity_m3; occupancy_h; surface_cleaned_m2; stall_m2; active_person_seconds; lifetime_capacity; all_beneficiaries; hygiene_chemistry; source_B_D_hash; exclusions | Read equipment electricity submeter each event/day, measure tank usable dimensions/capacity, actual occupied intervals and cleaned wetted surfaces, stall reserved footprint and work start/stop. Document complete source for each exact activity, capital service-life/repair records, all beneficiary denominators and exclusions under service_gate. Hygiene source records actual formulation/water/energy/spent-stream fate and matching treatment; no presumed generic disinfectant. Owner signs cross-card resource matrix and checks invoices against physical activity, not fees as activity. | kWh; m3*h; m2; m2*h; h | Every event with daily meter closure and asset changes | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Meters/calibration, dimensions/time logs, actual full source inventories and owner matrix |
| cp_waste | retail | waste_water; waste_fish; waste_bag; waste_band; treat_water; treat_fish; treat_bag; treat_band | Exact carrier and treatment custody | origin_id; state; carrier_kg; attached_water_kg; receiver; treatment_stage; accepted_rejected_kg; reentry; destination; TAN_basis; COD; source_B_D_hash; transport_owner | Weigh separate dead fish, wastewater and packing at generation/transfer; measure wastewater composition with flow-proportional or event-composite samples and preserved analytical basis. Record receiver acceptance/rejection and actual route for every stage, returning partly treated residue to its own documented state; no repeated original generation. Check physical output and treatment activity separately, with actual included freight. No waste-path inference from a collection bin label. All waste-carrier collection/haul/rejection/return movements belong to the corresponding exact treatment-stage source once; they are outside the live-goldfish freight card. Trace unique movement IDs across receiving stages and remove overlapping haul only between actual treatment sources, never by assuming live-fish freight covers it. | kg; mg/L | Every generation/transfer/treatment stage and closing stock | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Weigh tickets, analytical reports, receiver records and exact source boundary |
| cp_payment | retail | payment | Electronic processor event and resource ledger | event_id; original_order_id; provider; stage; event_type; result; configuration; timestamp; duplicate_log_link; actual_event_count; CPU_core_seconds; bytes; storage_retention_hours; terminal_reserved_seconds; direct_and_shared_B; D_all_beneficiaries; source_hash; resource_owner; cash_reconciliation; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | Merchant obtains dated processor/terminal logs for every original-order stage including failure/refund/dispute, deduplicates by actual provider-stage-event ID and reconciles to the entire cash and electronic sales ledger. Processor/source owner supplies actual event traces and matched complete resource B/D, terminal lifetimes and all-session denominators. Verify nonoverlap with merchant work/stall resources before using event coefficients. Unknown provider event resources remain missing even if financial settlement reconciles; no fee conversion. For payment: the responsible provider supplies component raw meters/task logs, all I/F/J beneficiary IDs, complete and partial direct resource receipts, matched removed physical demand, remaining component drivers and all-user coverage at each event/run and source-period closure. Merchant/source owner reconciles sum_all X to the full owned component B, actual target membership, native A and original-cohort/stock carry. Retain calibration and signed source-version evidence. Bind only target X/A under c_target_resources; any earlier B/D collection is diagnostic, never an all-provider average target factor. A=0 uses separately identified absolute responsibility and disjoint source-component IDs; missing actual ownership/driver evidence is incomplete. | Item(s); core*s; byte; h; s; core*s; byte; byte*h; person*s; m2*s | Every event and daily whole-ledger reconciliation | Complete cohort from first dispatch through final closure | All actual suppliers/carriers/custody/stall/receivers | per reference flow | Processor logs/source resource inventory, terminal calibration/time evidence, all-beneficiary denominator and owner matrix; component-level direct/remaining-demand reconciliation; target-factor proof and zero-activity ownership |
| cp_laboratory | retail | laboratory | Bounded laboratory-run resource and specimen ledger | run_id; parent_run_id; provider; method_id; instrument_id; specimen_ids; sample_origin_g; actual_load; preparation_start; measurement_start_end; cleanup_end; failed_blank_repeat; instrument_reserved_h; staff_active_h; lab_area_m2_h; all_beneficiaries; kWh; water_kg; exact_gases_reagents_consumables; source_B_D_hash; capital_lifetime; residue_identity_mass_receiver_stage; component_owner; uncertainty; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | Laboratory owner logs every actual method run, specimen transfer, calibration/blank/repeat and failed result. Meter direct energy/materials and calibrated times, retain complete all-beneficiary instrument/staff/space pools, source inventory and actual residue receiver records under laboratory_gate/c_laboratory. Reconcile specimen histories to goods and physical stocks, excluding duplicate merchant resources. Sign source ownership and record method calibration, uncertainty and unresolved identities. For c_target_resources obtain every component I/F/J, complete/partial direct vectors and matching removed physical demand, all-user remaining instrument/staff/area drivers, target X, independently observed native run A, source version and zero-activity original-cohort ownership. Reconcile all X to the same owned pool before forming X/A; absence of these measurements is incomplete, not an admitted provider run-count average. | Item(s); h; m2*h; kg; kWh | Each run and specimen movement; every source/method change | Complete cohort-related testing including failed and supporting runs | Actual laboratory, specimen transport and residue receivers | per reference flow | Run logs, meter/calibration records, actual contract, full resource and fate reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment; laboratory | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. Apply the record's applicable original-ID resource carry once to obtain net X_target before forming a target factor. If no carry applies, X_target=X_gross. An already-attributed source must declare whether that same carry is already applied and identify the carried component IDs; apply only outstanding carry, never subtract it twice. The independently observed A is the card's actual native activity for that same target scope under its existing activity-carry rule; raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the applicable stock/resource carry is performed once on the assembled vector before the final reference normalization, not on each part and again on the whole. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_reference | retail_service | Q=sum_e v_e; v_e=1 only for a finally retained conforming live-fish entitlement, v_e=0 only for evidenced final cancellation/refusal. Unknown outcome has no v_e and prevents closed Q. A multi-fish sale contributes its verified finally retained fish count; replacement is not another entitlement. Financial refund alone does not prove fish return or death. | cp_fish; entitlement_id; retained_count | Q |  |
| c_fish | fish | A_fish is counted once for new original breeding-source units finally assigned to retained fish and attributable irrecoverable losses in the closed g cohort, including causal failed replacements. Supplier recoverable transfers carry their original vector out, not a second breeding loss. For each actual source k use W_k=B_dispatch,k/D_dispatch under a_breeding, with the complete actual dispatch-carried vector and matching accepted supplier fish count for that g; opening/closing work-in-progress, other dispatches and recoverable transfers remain with their original IDs and vectors, rather than entering this denominator. n=A_fish/Q and source burden n*W_k; no repeated division by D or Q. | cp_fish; source_B; source_D; original_stage_lot_ids; opening_WIP_vector; added_stage_vector; transfer_in_vector; other_dispatch_vectors; recoverable_transfer_out_vector; closing_WIP_vector; B_dispatch; D_dispatch; Q | A_fish/Q |  |
| c_native | all inventory rows | For each separately measured native material/service/elementary total A_i attributable to the closed cohort, amount=A_i/Q. Q is a count; numerator stays each card native unit. Other actual species or reverse gas fluxes require exact additional cards; their absence needs measured evidence. Source factors are per that same native unit; original gross source B and its denominator D are not amounts already normalized to Q. Material first consumption plus causal waste is reconciled with opening/receipts/transfers/closing before normalization; unused closing stock is not spent. | cp_fish; cp_care; cp_gas; cp_materials; cp_transport; cp_services; cp_waste; Q; cp_payment | A_i/Q |  |
| c_transport | freight | For each closed tour t and target g, A_t,g=sum_loaded_segments(gross_kg_g,s/1000*km_s), with each shipment/segment pair counted once. Actual gross includes carried fish, water, gas and packing; no assumed fish mass. Compute the complete attributed tour resource vector X_t,g,k under the single mass-distance residual allocation in a_drivers, including empty/reposition/dwell and lifetime-capital shares once. The matching native service factor is f_t,g,k=X_t,g,k/A_t,g and the reference exchange is A_t,g/Q, yielding X_t,g,k/Q once. Never apply the same whole-tour factor separately to every segment or add tour resources a second time. A_t,g=0 with positive X keeps an explicit unallocated resource and incomplete result, not a zero factor. Sum only compatible source-instance results after their own attribution and normalization. | cp_transport; gross_kg; km | A_freight |  |
| c_gas | oxygen; air_oxygen; oxygen_air; co2_air; nh3_air; vapour; vapour_uptake | Define a validated capture hood as the measurement control volume in ambient air surrounding the actual tank/bag-to-air interface; its inlet/outlet are AIR paths, not purchased oxygen feed or liquid-water pipes. For species x over each synchronized interval, J_x=integral(C_out,x*F_out-C_in,x*F_in)dt + (S_external,end,x-S_external,start,x) + J_sample,x - J_external_reaction,x - J_blank,x, where the matched no-source blank uses the same out-minus-in-plus-storage sign, T/P/humidity basis and interval. Normalize F to measured m3/s and dt to seconds; S_external is the actual external hood gas plus dynamically changing wall/line retained species stock in kg, excluding tank/bag product stocks; J_sample is only cumulative species mass withdrawn through a sampling path not already counted in measured outlet flow, in kg. Thus J is kg. Capture/recovery trials and actual matrix-matched retained-stock measurement or bounded recovery must cover changing wall/line uptake/re-release; an empty-hood fixed blank alone cannot remove this actual dynamic storage. Unknown storage, sampling or incomplete recovery remains explicit uncertainty/incompleteness, not zero. J_external_reaction is independently measured or bounded signed species generation minus destruction in the external hood/apparatus, excluding real fish/tank/bag exchange. Unknown external reaction is incomplete, not assumed zero. J_blank uses this same complete external-volume balance, excluding the true tested tank/bag exchange. Concentrations are measured kg/m3 on declared dry/wet/mass/molar basis and actual volume flow; document calibrated conversion and leakage corrections. J_x is the measured NET boundary exchange over that fixed interval, not independently identified simultaneous gross release and uptake. Fix nonoverlapping native intervals before observing outcomes from independently calibrated response time and recorded operating-state/event boundaries; never select windows to cancel observed directions or split noisy means to manufacture gross flows. Preserve separately identified original directional records. A strictly positive uncertainty interval establishes outward net exchange and a strictly negative interval inward net exchange; a bound crossing zero remains direction-unresolved with its signed bounds, never mean-zero, absolute-valued or clipped. Keep object, g, species, carbon/source role, medium and native interval keys separate. Accumulate only compatible same-direction resolved interval masses: O2 positive -> oxygen_air, negative -> air_oxygen; H2O positive -> vapour, negative -> vapour_uptake. CO2 positive enters co2_air only for its verified biogenic portion; other carbon origins or reverse CO2/NH3 transfers need exact additional identities/cards. NH3 positive -> nh3_air; confirmed NH3-N may convert by17/14, whereas TAN-N is not NH3-N. Purchased cylinder oxygen and dissolved gas entering/leaving in product water, fish/body water and bag-contained delivered gas belong to separate product/stock ledgers, not ambient inputs. DO NOT subtract their contribution from a true measured release to ambient air. Those independent fish/water/cylinder/bag inventories only reconcile the measured interface flux and cannot replace or adjust it to force closure. Check both capture-hood inventory and actual bag/tank stock changes; gas retained in a delivered sealed bag is not released at that boundary. Missing flux provenance, reversed-flow identity, sampling coverage or reliable blank makes the affected exchange incomplete, never zero. These cards report resolution-limited directed net exchanges under this candidate protocol; they do not certify a validated goldfish apparatus or identify hidden simultaneous counterflow. Downstream uses requiring gross release/uptake retain independently identified original directional records, and remain incomplete for any unidentifiable gross part; no net-to-gross conversion is allowed. Biogenic uptake is not a permanent negative-emission credit, and actual carbon stocks and later responsible releases remain in their respective lifecycle records. | cp_gas; cp_care; concentration; gas_flow; time; stock; wall_line_species_open_close; external_reaction_species_mass; unmetered_sampling_removed_species_mass; predefined_interval_keys; response_calibration; signed_interval_uncertainty_bounds; independently_identified_directional_records | A_oxygen; A_air_oxygen; A_oxygen_air; A_co2_air; A_nh3_air; A_vapour; A_vapour_uptake | epa-product-chambers-1989 |
| c_balance | all inventory rows | Maintain independent physical fish-count, water, wet biomass, dry-feed and C/N ledgers. Physical fish count is opening+new receipt+gross physical customer returns+other transfer_in = gross physical customer handovers+supplier/other transfer_out+dead+verified physical loss+closing. Gross handovers include fish subsequently returned or refused after physical transfer; a failed transaction without physical handover creates no fish output. Paired internal moves cancel. Q is separately the final-retained entitlement count under c_reference; never use Q or net retained handover on the physical ledger right side while adding gross returns on the left. For water, W_open+W_supplier_carried+W_new_prepared+W_gross_customer_return+W_other_transfer_in+A_vapour_uptake+W_reaction_net = W_wastewater_out+W_gross_customer_handover+W_other_transfer_out+W_sample_export+W_external_spill+A_vapour+W_close+DeltaW_fish_body+DeltaW_other_retained_material. Define W_open/close by actual tank, bag, pipe, captured condensate, sample and stored-wastewater liquid stocks, without duplicate locations. Every W term is kg of H2O, not total wet carrier kg: use measured water fraction for dissolved/suspended material carriers. DeltaW_fish_body and DeltaW_other_retained_material each equal outgoing-plus-closing contained water minus incoming-plus-opening contained water, including actual feed moisture and fish/dead-body water; do not count that same contained water again as a standalone liquid sample or spill. W_sample_export is separately exported liquid sample water only. W_reaction_net is signed NET internal H2O formation minus consumption, not the separate gross reaction totals. For the same complete period/control volume define n_H,nw,in/out and n_H,nw,open/close as independently analysed mol of H atoms bound in every NON-H2O species (dry feed/body/microbial/solid organics, actual dissolved ions/species and non-water gases), using matched actual mass and elemental composition. With Delta n_H,nw=n_H,nw,close-n_H,nw,open, fix n_H2O,rxn=(n_H,nw,in-n_H,nw,out-Delta n_H,nw)/2 and W_reaction_net=M_H2O*n_H2O,rxn, where M_H2O is kg/mol for the actual composition basis. Independently calculate n_H2O,rxn,O=n_O,nw,in-n_O,nw,out-Delta n_O,nw from mol O atoms in all non-H2O species, including measured O2/CO2 exchange and dissolved/body/solid stocks; require agreement with the H result within the propagated joint uncertainty. Simple moisture transfer is excluded from both non-water elemental ledgers. No organism respiration quotient or generic feed reaction is assumed. An unmeasured relevant non-water H/O stream or unresolved water/species partition makes this reconstruction incomplete, not zero; this finite method is a conservation calculation, not evidence that an actual assay apparatus is validated. It is not an external water input or an arbitrary balancing residual, and excludes simple body/feed water transfers already in DeltaW terms. Unknown metabolic/reaction water keeps the molecular water balance unresolved; never assume zero or nonreactive H2O conservation. Include actual water accompanying incoming fish as W_supplier_carried, whose already-included supplier source burden is not charged again through A_water; A_water is newly attributable prepared-water consumption after that gate. Measure net body/material water incorporation independently. Condensation from ambient air is A_vapour_uptake and subsequent retained liquid stock or transfer, not also a second purchased-water input. Returned samples and recovered spills are paired internal transfers; actual exported samples/spills keep separately measured mass and exact destination, with any additional physical flow card required before completion. Customer-return and handover water are gross physical quantities, not net sales. For carbon/nitrogen balances measure actual fish/feed/wastewater composition, preserving elemental versus ionic bases; gas measurement and these stock balances reconcile independently rather than subtracting product-supplied gas from true atmospheric emissions. Unknown loss or unexplained residual remains unresolved with propagated uncertainty, never a fabricated waste stream or zero. | cp_fish; cp_care; cp_gas; cp_waste; nonwater_H_atom_mol_in_out_open_close; nonwater_O_atom_mol_in_out_open_close; actual_H2O_kg_per_mol; analytical_recovery; elemental_covariance | reconciled ledgers |  |
| c_payment | payment | For each actual provider/configuration/stage/type/result cell, A_payment_cell is the independently logged unique target event count, including actual failed, retry, authorization, capture, settlement, refund, reversal and dispute work as applicable. Duplicate exports do not create events; different real stages have disjoint components. D_cell counts all actual matching provider events and B_cell their complete source-owned resources for reconciliation only. Assign directly measured event CPU/network/storage/retention/work components first under c_target_resources. Residual processing uses actual active CPU core-seconds, network uses measured transferred bytes, retention/storage uses occupied byte-hours, terminal standing resources use actual reserved terminal-seconds across all sessions, provider staff uses active person-seconds and room resources use occupied/reserved area-time. Each physical component has its own all-beneficiary period and matching driver; causal applicability/calibration for the actual component/configuration must be evidenced, otherwise that source is incomplete. Capital and maintenance are separate source-owned components under the existing lifetime/all-user rules, with setup/idle/failed resources retained and no full-device plus included-part duplication. No unlike-unit addition or event-count allocation is permitted by this rule. Form X_target,cell from actual target components under c_target_resources, not A_payment_cell*(B_cell/D_cell). For positive A_payment_cell use f_target,cell=X_target,cell/A_payment_cell and sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q once; Q means this record's final qualified reference denominator, including Q_g where configuration-specific. Zero activity, direct/residual/full attribution and once-only original resource carry follow c_target_resources. Fees, sales counts or monetary refunds do not measure physical work. Keep merchant work, separately metered electricity and source-covered terminal/provider components disjoint. Only complete cash and processor records proving a cash-only cohort may establish that electronic payment did not occur; missing electronic data alone is insufficient. | cp_payment; event_id; provider_stage; source_B; source_D; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_laboratory | laboratory | For each exact run instance p, A_laboratory,p counts executed unique runs of the declared method/load/result type. Repeated log exports do not create runs. A blank, calibration or repeat is either a separately traced run or included in its parent run source, never both; record the exclusive parent link. Directly meter each run resource first. Allocate remaining shared instrument/staff/facility resources by actual reserved instrument-hours, active staff-hours and occupied laboratory m2*h respectively, across all beneficiary runs; include setup, failed work and idle/standing resources in the appropriate complete pool. Instrument capital/maintenance uses its complete lifetime reserved instrument-hours across all users. For each resource component apply c_target_resources: remove a fully directly attributed beneficiary from the residual demand only together with its complete matching resource vector; retain partially attributed runs and remove only the independently measured demand covered by their disjoint direct parts. Use the fixed remaining reserved instrument-hours, active staff-hours or occupied area-hours for that component, never full run demand after its resources are removed. Gross/residual/already-allocated modes, all-user closure, target X/A and zero-activity absolute responsibility follow that rule; provider event means are diagnostics only. The actual resulting run-specific vector X_p yields f_p=X_p/A_laboratory,p; the exchange A_laboratory,p/Q multiplied by f_p yields X_p/Q once. A completed unique run may have A=1 but its actual specimen load/duration/resources are independently measured, never a default resource coefficient. Missing/zero denominator with incurred resources is incomplete. | cp_laboratory; run_id; native_A; source_B_D; allocation_driver; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; Q | A_laboratory/Q; X_laboratory/Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment; laboratory | Completion requires c_target_resources I/F/J membership, direct-resource/physical-demand pairing, all-user component closure, actual target X and independently observed native A. Reject a provider B/D average used as target source; missing values or owner are unresolved, not zero. Source and field inventories must have disjoint component IDs for native, carried and zero-activity absolute paths. | Raw component meters/task logs; source versions; signed attribution and reconciliation; target/native/absolute path register |
| q_identity | retail | Every concrete flow UUID is unbound until direct official response and receipt hashes match exact object, role/state, type, property, unit and environmental compartment. Count support does not identify a goldfish or service. Separately instantiate distinct actual material formulations, species/g, providers and treatment routes; no similar-name UUID substitute. | Official response/receipt/source hashes, actual object and native-unit checks |
| q_complete | retail | For every owner/source reconcile electricity/fuels/heat, feed/water/chemicals, capital/maintenance, transport, gas exchange, mortality, wasted carriers and actual treatment through complete gates. Establish occurrence or absence from full-period logs, inspection and provider source inventory. Unknown identity/chemistry/fate/flux/denominator or missing permission evidence blocks a complete dataset. Add exact missing card/protocol before completion rather than omit an actual activity. | Full period closure, source ownership matrix and explicit gap register |
| q_uncertainty | retail | Keep instrument resolution/calibration drift, sampling/coverage error and below-detection observations. Report detection limits and interval sensitivity without setting nondetects automatically to zero. Check temporal/site/g match, units and covariance for shared measurements; do not give source example ranges compliance or default authority. | Calibration, blanks/duplicates, coverage map, uncertainty budget and sensitivity |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | Check scope_gate/reference_gate/cohort_gate and all required qualifiers; incompatible species/state/channel are not equivalent merely because CPC matches. |  |
| v_balance | retail | Check every card native unit, A/Q, complete B/D source, protocol and a_direct/a_drivers; verify fish/water/gas/mass ledgers and actual pollutant-carrier/gas receiving media without double counting. |  |
| v_completion | retail | Call field data complete only after q_identity/q_complete/q_uncertainty; machine schema/fingerprint and atomic/localized markers are not scientific, permission or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | After complete verification, a unit retail-service source for declared g/channel. |
| allowed_use | Life-cycle modelling preserving goods-inclusive boundary, native methods and declared time/geographic match. |
| excluded_use | Not whole-leaf, other-species/channel, customer long-term keeping or regulatory compliance; unbound identities cannot be treated as verified flows. |
| required_metadata | Actual g, market/supplier/receivers, period, Q, source B/D/hashes and owner matrix. |
| required_quality_disclosure | Collection coverage, mortality/returns/loss, unknowns, methods/measurement uncertainty and identity verification state. |
| update_trigger | Species/variety/life-stage, source/route/configuration, actual chemical/treatment, contract/method changes and late claims. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD CPC3.0 subclass62414; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62414 | Live non-food fish classification only; no local permission, biology or amount evidence. |
| un-route | official_guidance | UNSD CPC3.0 group624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall channel inclusion only; not evidence that an actual merchant is licensed. |
| uf-transport | extension_guidance | UF/IFAS FA-119, On-Farm Transport of Ornamental Fish, reviewed2024; https://edis.ifas.ufl.edu/publication/FA119/pdf | On-farm transport mechanisms, water/gas interactions and species dependence inform collection. No transfer of table doses, good/bad ranges or legal claims to stall goldfish. |
| uf-shipping | extension_guidance | UF/IFAS FA-120, Preparation of Ornamental Fish for Shipping; https://edis.ifas.ufl.edu/publication/FA120/pdf | Holding, stress, packaging and actual additive/permission variation as process evidence; experiments are not defaults, prescriptions or current legal advice. |
| usgs | official_guidance | USGS NAS Carassius auratus species profile; https://nas.er.usgs.gov/queries/factsheet.aspx?speciesid=508 | Taxonomic identity and identification ambiguity only; no claim actual fish verified or permitted market trade. |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074, August1989; https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | Product-chamber mass balance, response, blanks, recovery and wall sinks inform the candidate c_gas control-volume design only; not a goldfish apparatus validation, husbandry limit or proof of simultaneous gross exchange. |

