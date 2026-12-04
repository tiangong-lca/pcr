---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of original-bagged whole oats horse feed

## 1. Scope and Applicability

Apply scope_gate and every boundary, allocation, collection and validation rule. Evidence cases do not prove an actual stall transaction or site quantity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf |
| classification_refs | CPC 3.0 62411; narrower |
| covered_products | Face-to-face market-stall sale of new original sealed single-ingredient whole oats grain for final horse feeding, with no retailer opening of sale units, mixing, milling, pelleting, chemical treatment or repacking. Separately identified destructive matched samples are never sale units and follow c_mass. Declare actual Avena taxon, cultivar, lot, growing/cleaning/drying route, composition, bag construction, acceptance and storage specification per homogeneous g; no brand, model, bag-size or nutritional-number eligibility. Paper and polypropylene original bags are separately characterized by actual full construction; unlike lots and routes are never presumed equivalent. |
| excluded_products | Exclude processed/mixed/medicated feeds, planting seed and food-grade sale routes, other grains, business resale, fixed-shop/mail-order/Internet/vending/door-to-door routes, customer travel, feeding/manure and ordinary customer disposal after retained handover. These are PCR scope exclusions, not claims that CPC62411 excludes every such goods class or non-store route. |
| representative_product | Whole oats horse feed; manufacturer bagged case supports form only, no brand or nominal-quantity constraint. |
| production_route | Cultivation/drying/cleaning/original bagging -> supplier dispatch -> road transport/storage -> face-to-face market-stall qualified handover -> responsible returns and final fate closure. |
| market_state | Original sealed whole bag at actual received moisture/net mass, not mixed/processed; rejects, returns, damage and waste distinct. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail supply of original-bagged whole oats horse feed |
| How much | 1kg finally retained conforming net oats at actual handover moisture. |
| How well | Matched actual lot identity, original seal and declared acceptance specification; unknown qualification is not acceptance. |
| How long or cycle | One complete retail fulfilment cycle for a closed original cohort under c_cohort. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail supply of original-bagged whole oats horse feed |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Actual taxon/lot/g/composition/bag BOM; net/moisture/tare; sites/owners/period; source B/D/gates; acceptance/returns/final fate; ownership matrix; measurement/uncertainty and identity gaps. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Mass | kg | Reference amount is 1kg; Q is measured handover wet-basis net kg under c_cohort; all inventory/input/dry matter independently measured. |
| m_native | all other rows |  |  | Collect each card native unit and divide by Q once; 1000kg=1t, 3600s=1h; volume-to-mass conversion requires measured composition/T/P-matched density, no bulk-density or nominal-bag default. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Goods from raw materials/cultivation through supplier dispatch; physical retail collection starts at actual dispatch. |
| starting_condition_role | Goods-inclusive upstream interface and retail custody boundary. |
| product_classification_scope | CPC 3.0 62411; narrower |
| recursive_input_rule | Returns/internal transfers retain original vectors; no recursive final retail-service input. |
| upstream_dataset_requirement | Exact g/gate/native B and D/source hash/full component ownership under source_gate. |
| disclosure | Disclose goods-inclusive boundary, actual channel/policies, all actual periods/owners/source gates and unverified identities. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | Face-to-face market-stall sale of new original sealed single-ingredient whole oats grain for final horse feeding, with no retailer opening of sale units, mixing, milling, pelleting, chemical treatment or repacking. Separately identified destructive matched samples are never sale units and follow c_mass. Declare actual Avena taxon, cultivar, lot, growing/cleaning/drying route, composition, bag construction, acceptance and storage specification per homogeneous g; no brand, model, bag-size or nutritional-number eligibility. Paper and polypropylene original bags are separately characterized by actual full construction; unlike lots and routes are never presumed equivalent. | un624; un62411; oats-case |
| identity_function | retail | Original ID pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf; CPC3.0 62411 narrower. Exclude processed/mixed/medicated feeds, planting seed and food-grade sale routes, other grains, business resale, fixed-shop/mail-order/Internet/vending/door-to-door routes, customer travel, feeding/manure and ordinary customer disposal after retained handover. These are PCR scope exclusions, not claims that CPC62411 excludes every such goods class or non-store route. Reference is 1kg actual as-delivered net oats finally retained under the declared acceptance specification, provided by the face-to-face stall service. It is neither 1kg dry matter nor 1 nominal bag nor nutrition-equivalent feed. One closed original-receipt cohort includes all its retail events and failed predecessors until physical fate and applicable return obligations resolve; c_cohort defines closure and corrections. Actual supplier/site/period/lot/taxon/route/bag/recipient, net and dry masses, source gates, methods, uncertainty and unresolved identities are mandatory dataset qualifiers. | un62411 |
| gates | retail | Include complete agricultural production, drying/cleaning and original bag manufacture/filling to supplier dispatch in goods; include all responsible inbound, intersite, reverse and replacement freight, off-stall storage, market occupancy, stall handling/payment/inspection, attributable losses and waste treatment through cohort closure. No zero-burden receipt. Supplier sample tests before dispatch remain in goods. Retailer tests after dispatch use separately identified destructive matched samples, never open a retained sale unit; sampled grain, materials, test resources and waste follow the responsible cohort exactly once and samples cannot enter Q. Prior supplier sample burdens already in goods are not added again. Original packaging is already in goods; sell as supplied with no added packaging. Actual added packing or other interventions require exact cards and protocols before completion, never silently omit their resources. | oats-case |
| source_gate | retail | Each supplier/provider/stage and configuration requires an independently inspectable native source: exact delivered object/service, actual contract or owned-operation specification, B resource vector, native output D>0, model/hash, period and exclusions. Goods D is measured net as-dispatched oats kg including original-bag burdens once; collect agriculture inputs/emissions/land, cleaning/drying energy, rejected fractions, packaging, capital and transport to that dispatch gate. Each bounded service must disclose its actual resource stages, energy/water/materials, equipment manufacture/maintenance/end-of-life, emissions and treatment. A fee is not an environmental activity. Maintain one object/component/stage/interval ownership matrix; remove any component included in another card before adding it separately. Missing source content is incomplete, not zero. |  |
| laboratory_gate | retail | Each required moisture/composition/gas-flux or other laboratory analysis has one actual provider, method, instrument, specimen group and uniquely identified bounded measurement run from preparation through measurement and cleanup. One Item(s) is this specified run, never an undefined hour or mixed basket of unrelated analyses. Different methods, specimen loads, durations and resources remain separate source instances. Its complete source includes laboratory staff, instruments and capital/maintenance, calibration/blank/failed-run resources, electricity/water/gases/reagents/consumables, specimen transport and exact laboratory residue handling/treatment. Owned testing follows the same documented source and attribution. Incoming commodity specimens inherit their goods vector once; do not repurchase it in the laboratory source. Unique specimen IDs link sampling/removal/return and native physical balances; destructive specimens never enter qualified Q. Actual cut, dried or chemically altered residues remain in the laboratory source with exact identities, quantities and receiver stages, not in whole-product waste cards. If residues physically return to merchant custody, author their exact state-specific exchange and move the corresponding treatment responsibility out of the laboratory source before completion. Merchant work/electricity, transport and waste sources must exclude these same laboratory components; upstream supplier testing already in goods is not counted again. Unknown method/source/resource/fate remains incomplete. Destructive or reagent-based preparation is confined to uniquely removed specimens and never authorizes treatment of retained sale stock. Keep actual specimen physiological exchanges already assigned to the dedicated biological cards out of the laboratory source; record the trial exposure once in the responsible cohort. Reagent, instrument-combustion and chemically transformed specimen emissions remain in the laboratory process source, distinct from intact-product physiological flux. |  |
| conditions | retail | At receipt and each handling event inspect seal, bag composition, infestation/mould/wetting and released specification. Preserve rejected originals and actual liabilities. Whole-period site/equipment/event logs establish presence or absence of refrigeration, fuels, washing, pest control and added packaging. Unsupported actual activity requires amendment before complete modelling; do not declare an event absent merely because no card is listed. Manufacturer dust-free wording does not prove zero dust, respiration, moisture exchange or spoilage. | oats-case; fao-storage |
| bio_gate | retail | Assign grain respiration/moisture/dust to the actor and interval where it physically occurs, including transport and off-site storage. Goods source stops at dispatch; transport/warehouse profiles explicitly exclude these separately metered grain exchanges. Do not count upstream crop uptake again as a retail credit. Retain bag-interior gas/water as inventory until it crosses the external system boundary. Unexpected gas species, liquids, pest biomass or receiving media require exact identity/card/protocol extension, not a substitute CO2 or net-loss proxy. | fao-storage |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of original-bagged whole oats horse feed | required | scope_gate met and actual occurrence | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of original-bagged whole oats horse feed (`retail`)

#### Inputs

##### Product flows

###### Original-bagged single-ingredient whole oats horse feed (`goods`)

One actual lot/configuration of whole original packaged oats, quantity is measured net oats at supplier dispatch, not gross package mass. Complete original-bag burden is contained in its source.

- Selected flow: Original-bagged single-ingredient whole oats horse feed
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`
- Sources: oats-case

###### Road freight transport service (`freight`)

One actual road mode/provider/vehicle/segment with full running, empty causal tour and vehicle/infrastructure profile. Actual air/rail/water movement requires a different exact service card, not this road source.

- Selected flow: Road freight transport service
- Flow property / unit: Transport activity / tkm
- Amount rule: A_freight/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Ambient packaged-oats storage service (`warehouse`)

One actual off-stall storage zone/time service; full facility, operating, maintenance and custody resources, excluding separately metered grain biological exchanges. Exclude only the same physical space/asset-component/interval already owned by stall; independent storage equipment may coexist with market space and retains its own nonoverlapping resources.

- Selected flow: Ambient packaged-oats storage service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_warehouse/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Market-stall space occupation service (`stall`)

One actual market operator/site/space contract or equivalent owned market operation. Complete shared site infrastructure, sanitation, security and site cleaning; explicitly exclude merchant metered power, work equipment and handling already elsewhere.

- Selected flow: Market-stall space occupation service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Manual bag handling and retail administration service (`work`)

One defined task/provider person-hour, including actual scales, handling tools, receipt devices and their capital/maintenance profiles but excluding separately metered operational electricity. Include receipt/inspection, setup, failed sale, cash and claims work; wages and general worker food/commuting are outside this work-equipment profile.

- Selected flow: Manual bag handling and retail administration service
- Flow property / unit: Time / h
- Amount rule: A_work/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Grid electricity delivered to merchant equipment (`power`)

Actual metered imported electricity at merchant equipment supply meter, with matching regional/period upstream generation and transmission source. Site/operator bundled electricity is removed before separate addition; no unmeasured export credit.

- Selected flow: Grid electricity delivered to merchant equipment
- Flow property / unit: Energy / kWh
- Amount rule: A_power/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Electronic retail payment processing event service (`payment`)

One actual provider/type electronic authorization, settlement, refund or reversal event, instantiated separately by type and exact profile. Item(s) means one uniquely logged event, not one sale; complete compute/network/equipment resources of that event are included once.

- Selected flow: Electronic retail payment processing event service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_services`

###### Treatment service for discarded original whole-oats feed bag with remaining contents (`treat_whole`)

One actual receiver/route/stage service for this exact carrier and state, actual accepted kg; full resource profile with explicit freight ownership and no repeated already completed stage.

- Selected flow: Treatment service for discarded original whole-oats feed bag with remaining contents
- Flow property / unit: Mass / kg
- Amount rule: A_treat_whole/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded loose whole-oat feed grain (`treat_grain`)

One actual receiver/route/stage service for this exact carrier and state, actual accepted kg; full resource profile with explicit freight ownership and no repeated already completed stage.

- Selected flow: Treatment service for discarded loose whole-oat feed grain
- Flow property / unit: Mass / kg
- Amount rule: A_treat_grain/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for collected oat-feed fines and dust sweepings (`treat_sweepings`)

One actual receiver/route/stage service for this exact carrier and state, actual accepted kg; full resource profile with explicit freight ownership and no repeated already completed stage.

- Selected flow: Treatment service for collected oat-feed fines and dust sweepings
- Flow property / unit: Mass / kg
- Amount rule: A_treat_sweepings/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded empty woven polypropylene oat-feed sack (`treat_ppbag`)

One actual receiver/route/stage service for this exact carrier and state, actual accepted kg; full resource profile with explicit freight ownership and no repeated already completed stage.

- Selected flow: Treatment service for discarded empty woven polypropylene oat-feed sack
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ppbag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Treatment service for discarded empty unlined multiwall kraft-paper oat-feed sack (`treat_paperbag`)

One actual receiver/route/stage service for this exact carrier and state, actual accepted kg; full resource profile with explicit freight ownership and no repeated already completed stage.

- Selected flow: Treatment service for discarded empty unlined multiwall kraft-paper oat-feed sack
- Flow property / unit: Mass / kg
- Amount rule: A_treat_paperbag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Oat specimen laboratory measurement-run service (`laboratory`)

One actual method/instrument/specimen-load/run-result instance under laboratory_gate and c_laboratory, including its complete laboratory resource and residue source; no commodity specimen burden counted twice.

- Selected flow: Oat specimen laboratory measurement-run service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_laboratory/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_laboratory`

##### Elementary flows

###### Oxygen taken from ambient air (`oxygen`)

Actual oxygen removal from ambient air attributable to grain custody; resource input under c_bio.

- Selected flow: Oxygen taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_oxygen/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`
- Sources: fao-storage

###### Water vapour taken from ambient air (`vapour_in`)

Actual external atmospheric water uptake; separate positive uptake intervals under c_bio.

- Selected flow: Water vapour taken from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_in/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`
- Sources: fao-storage

#### Outputs

##### Product flows

###### Market-stall retail supply of original-bagged whole oats horse feed (`retail_service`)

One kg finally retained conforming net oats at actual handover moisture supplied through the defined service. Gross bag count, dry mass and source input are not this reference quantity.

- Selected flow: Market-stall retail supply of original-bagged whole oats horse feed
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_goods`

##### Waste flows

###### Discarded original whole-oats feed bag with remaining contents (`waste_whole`)

One exact original bag-plus-remaining-oats carrier, gross kg with actual full bag composition and attached state. Custody only under c_balance/c_waste; treatment is assigned only to treat_whole.

- Selected flow: Discarded original whole-oats feed bag with remaining contents
- Flow property / unit: Mass / kg
- Amount rule: W_whole/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded loose whole-oat feed grain (`waste_grain`)

Separated actual loose whole oat grain, at measured moisture and contamination, excluding dust/fines/sweepings and bag; no assumed clean feed state. Custody only under c_balance/c_waste; treatment is assigned only to treat_grain.

- Selected flow: Discarded loose whole-oat feed grain
- Flow property / unit: Mass / kg
- Amount rule: W_grain/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Collected oat-feed fines and dust sweepings (`waste_sweepings`)

One physically collected oat-feed fines/dust carrier, with actual moisture, dust-size state and co-collected contamination documented; no intact whole-grain or bag mass and no duplicate amount already emitted to ambient air. Custody only under c_balance/c_waste; treatment is assigned only to treat_sweepings.

- Selected flow: Collected oat-feed fines and dust sweepings
- Flow property / unit: Mass / kg
- Amount rule: W_sweepings/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded empty woven polypropylene oat-feed sack (`waste_ppbag`)

One whole actual unlined woven polypropylene sack, including original PP stitching and printed ink, no retained grain. Different liner/laminate construction requires its exact new carrier card. Custody only under c_balance/c_waste; treatment is assigned only to treat_ppbag.

- Selected flow: Discarded empty woven polypropylene oat-feed sack
- Flow property / unit: Mass / kg
- Amount rule: W_ppbag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

###### Discarded empty unlined multiwall kraft-paper oat-feed sack (`waste_paperbag`)

One whole actual unlined multiwall kraft-paper sack with original adhesive and ink, no retained grain; coated/plastic-lined constructions require exact new carrier cards. Custody only under c_balance/c_waste; treatment is assigned only to treat_paperbag.

- Selected flow: Discarded empty unlined multiwall kraft-paper oat-feed sack
- Flow property / unit: Mass / kg
- Amount rule: W_paperbag/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_waste`

##### Elementary flows

###### Biogenic carbon dioxide emitted to ambient air (`co2`)

Measured grain-custody biogenic CO2 crossing to ambient air; do not substitute gross shrinkage.

- Selected flow: Biogenic carbon dioxide emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_co2/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`
- Sources: fao-storage

###### Water vapour emitted to ambient air (`vapour_out`)

Actual external water release during positive outflow intervals, excluding water retained within bag inventory.

- Selected flow: Water vapour emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_out/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`
- Sources: fao-storage

###### Whole-oat grain dust emitted to ambient air (`dust`)

Actual oat dust from damaged bags or handling that crosses the outer custody boundary into ambient air. Indoor deposition/collected sweepings are waste_sweepings, never this air emission unless separately measured later release actually occurs.

- Selected flow: Whole-oat grain dust emitted to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_dust/Q
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_bio`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resources | retail | Label each source component as gross, residual or already allocated and use exactly one path. For gross B_k, assign measured direct target T_k and subtract all disjoint beneficiaries direct amounts: R_k=B_k-sum direct_k; X_k=T_k+R_k*w_target/sum_all w. For already residual B_k, use X_k=T_k+B_k*w_target/sum_all w without another subtraction. For already allocated B_k, use X_k=B_k unchanged, with no additional direct term or allocation share. Record coverage so the three paths cannot overlap. Fix drivers before collection: electricity measured device kWh, unmetered shared residual occupied capacity*time only with calibrated device-load evidence; work active person-seconds; stall infrastructure occupied/reserved m2*h; warehouse occupied/reserved m3*h; transport same-segment gross kg*km with vehicle capacity constraints. Each tour has one unique tour_id from depot departure through depot return; its causal empty legs are allocated once using all loaded beneficiaries gross kg*km over that complete tour, never just the target or one leg; capital actual lifetime capacity-time over all users, repairs by actual service exposure. Include idle/setup/closure/reserved exposure; no per-visit whole asset charge. For each service f_k=X_k/A; inventory A/Q multiplied by f_k gives X_k/Q once. If A or driver sum is zero or unknown, a nonzero source cannot be normalized: investigate and mark incomplete. Before each residual share, record the complete component/period beneficiary set, its direct-covered work/capacity intervals and the paired remaining driver w_remaining. Fully covered beneficiary components leave both residual resources and matching demand; partially direct beneficiaries retain only the still-unrepresented component/work scope. Direct work that still uses shared base/capital retains that separate residual driver. In the equations sum_all w and w_target mean exactly those remaining drivers, not all original events or fully direct-covered demand. Reconcile every complete target vector X to all beneficiaries and responsible unused/failed capacity; never use an all-provider B/D average as the target profile. For payment, construct the target terminal/remote/hardware/energy/staff/facility vector from actual directly attributable component records and measured all-user physical work, reserved capacity-time, equipment lifetime and space/cooling usage, then retain independently counted target typed events A. Only f_target=X_target/A_target applies to that same target activity; event counts do not substitute for physical allocation of unlike workloads. Unresolved physical scope or telemetry remains incomplete. |  |
| a_goods | retail | Use actual g-specific source B/D for every original, retaining its independent dispatch net mass. For agricultural/processing co-output attribution, separate actual crop/process production units and their directly attributable operations first. This PCR applies FAO LEAP feed guidelines sections 9.2 and 11.2.5 conditionally: same-function comparable whole-grain grades at a common gate use measured dry-grain mass; a grain/straw pool uses measured q_j*DE_j shares only where every useful output actually serves compatible feed functions and DE_j is independently established on one recipient/use and moisture basis. No assumed straw yield, gross-energy default or dry-mass split of functionally different grain/straw/processing products is allowed. Other intrinsically nonphysical inseparable different-function pools follow the economic rule below; a missing but obtainable DE or causal record is not intrinsic nonphysicality. Non-saleable residues retain causal treatment burden and are not denominator co-products. Retail has no co-product credit; returns/recovered own stock are transfers. A genuinely sold secondary product requires an explicit allocation revision before completing, not negative waste mass. For each actual upstream g/common gate/source period, first retain stage-native input/intermediate/output quantities, compatible moisture/state, failed/rework resources and original-ID opening, finished-closing and work-in-progress stock vectors. After the specified stage/co-product allocation, reconcile B_available_g=B_open_g+B_current_g into mutually exclusive actually dispatched goods, closing finished stock, WIP and other outgoing transfer vectors: B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g. Every vector uses the same actual ownership/component boundary and original version; no missing stock vector is estimated from final retail Q or current wet mass. D_dispatch_g is independently measured actual dispatch net oats kg for those same original lots. The source used here is f_g=B_dispatch_g/D_dispatch_g only for positive D_dispatch_g, never the entire production-period vector divided by a smaller dispatched quantity. Retain all causally assigned failed/rejected/setup resources in the committed production campaign and its actual qualified outputs/stocks; an all-zero qualified campaign remains absolute, not shifted to a later selected successful batch. Preserve dispatch/stock/source-version corrections to every original beneficiary. These are fixed candidate-PCR allocation policies, informed by GHG Product chapter 9; the cited standard does not validate the actual source model. At each common separation gate first subdivide and directly assign causal operations. A physical model is admissible only with an independently reviewed source-specific resource/output relation, complete same-gate quantities/state, all beneficiaries, formula, validity dates and source version, fixed consistently for every output and purchaser. Dry mass alone is not evidence of causality. If such a physical basis is intrinsically unable to be established or used for the inseparable different-function co-product pool, apply economic allocation to that entire remaining common pool, not selected outputs: alpha_j=q_j*p5_j/sum_all(q*p5), X_j=direct_j+R*alpha_j. q_j is independently measured qualified output at that common gate; p5_j is its documented common five-year average net ex-gate unit value, with period/currency/price basis and downstream costs removed if only later-market prices exist. All useful co-products must be included, grouping only equivalent essential functions; no disposal fee, waste or hypothetical avoided product is positive denominator value. Missing actual quantities, obtainable physical records, prices or nonpositive denominator remains an instance-data gap and cannot trigger economic substitution. Record physical-inapplicability evidence and independent reviewer/decision before source admission; sources cannot choose a favourable method later. The same contract/version applies to all output vectors, original stocks and later corrections; dry-mass/economic sensitivity is separately reported and never changes the fixed baseline. All actual useful-output q_j are nonnegative and verified same-gate values nonnegative; keep genuinely zero-priced useful outputs and their stock explicitly in the register with actual zero share. Negative-price disposal retains its waste/treatment classification and responsibility, never a useful-output credit/negative denominator; unresolved negative values require classification/valuation evidence. R=0 retains direct vectors without any fraction; for positive R the existing nonpositive/missing-denominator gate retains absolute common-pool responsibility and incomplete allocation. No invented price/equal share or dropped zero-price identity. | fao-leap-feed-2016; ghg-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | Raw measurement and traceability ledger | original_id; g; lot; Avena_taxon; supplier; growing_cleaning_drying_route; grain_composition; full_bag_BOM; G; T; wet_dry_samples; destructive_sample_id; inherited_sample_goods_vector; sample_consumption_fate; method_endpoint; acceptance_spec; receipt_handover_return_disposal_time; entitlement_id; claim_policy; source_B_D_hash; history; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Supplier provides matched lot identity/release/production inventory; merchant weighs each original at receipt and handover plus every changed state, verifies matched sample tare/moisture and signs acceptance, event and policy ledgers. Apply c_cohort/c_mass/c_goods/c_balance; reconcile supplier invoice/dispatch, actual receipts, all stock moves and final fates. Retain calibration traceability, sampling uncertainty, labels and dated contract evidence; no nominal mass substitution. Supplier/source owner and independent reviewer verify the fixed stage allocation contract and original q/DE/price/physical-admission records before first source use and at every configuration/version change; reconcile all output shares and source-vector corrections. | kg; h; timestamp | Each original/event; matched samples per lot and changed condition | Complete closed cohort and every associated interval | Supplier dispatch, every custody site and actual stall handover | per reference flow | Raw records/calibration/contracts/receipts/full reconciliation and uncertainty |
| cp_services | retail | freight; warehouse; stall; work; power; payment | Raw measurement and traceability ledger | provider_owner; object_stage_interval; actual_contract; segment_GPS_km; tour_id; depot_departure_return; all_loaded_tour_beneficiaries_kg_km; gross_kg; volume_m3; area_m2; occupied_reserved_h; person_seconds; kWh_meter_start_end; payment_event_id_type; all_beneficiary_driver; B; D; lifetime_capacity; source_hash; exclusions; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | Carrier logs each loaded/empty leg, weighs load; storage/market operator measures dimensions and half-open occupation intervals; merchant meters electricity and task time; payment provider supplies typed unique event logs. Collect complete independently inspectable resource profiles and ownership exclusions for every instance. Allocate by a_resources and derive c_native. Match invoices only as evidence, never fee-to-emission conversion. Record instrument calibration, time synchronization and all-beneficiary reconciliation including no-activity evidence. | tkm; m3*h; m2*h; h; kWh; Item(s) | Each segment/event and meter interval; every contract/source change | Complete closed cohort and every associated interval | All actual transport, warehouse, market, merchant and payment sites/providers | per reference flow | Raw records/calibration/contracts/receipts/full reconciliation and uncertainty |
| cp_bio | retail | oxygen; vapour_in; co2; vapour_out; dust | Raw measurement and traceability ledger | lot; bag_barrier; custody_T_RH_time; wet_dry_mass; inlet_outlet_kg_m3; flow_m3_h; gas_T_P; dry_wet_basis; signed_J; outer_boundary; external_analytical_storage; matched_signed_blank; indoor_deposit_inventory; kg_h_exposure; grain_dust_carbon; calibration; detection_limit; uncertainty | Qualified test owner obtains representative paired lot/bag samples and calibrated custody-matched gas flux and escaping-dust measurements following c_bio, alongside whole-period temperature/humidity/stock mass observations at every owner. Document sample selection, enclosure permeability, gas-storage correction, blanks and applicability; assign sample activity/resources to its actual owner. Keep measured uptake/emission separate from commercial grain mass and source-contained flux; all conditions/periods covered or explicitly incomplete. | kg; kg/m3; m3/h; K; Pa; h | Every lot/condition stratum and continuous exposure records | Complete closed cohort and every associated interval | All custody actors and matched test facility | per reference flow | Raw records/calibration/contracts/receipts/full reconciliation and uncertainty |
| cp_waste | retail | all waste and treatment rows | Raw measurement and traceability ledger | original_carrier_id; parent_child; exact_composition; remaining_grain; wet_dry_tare; new_generated_kg; opening_closing_stock; stage_accepted_rejected_kg; receiver; route; treatment_source_B_D_hash; freight_owner; evidence | Merchant and receiver weigh every generated/transferred/separated/accepted/rejected carrier under c_balance/c_waste, identify exact construction and contamination, retain waste transfer and actual receiver process records. Trace partial treatment and re-dispatch through unique stage IDs. Reconcile native mass inventories and test inferred totals against weighed receipts; unknown receiver/fate remains incomplete. | kg | Every waste event and each receiver stage | Complete closed cohort and every associated interval | All actual custody and waste receivers | per reference flow | Raw records/calibration/contracts/receipts/full reconciliation and uncertainty |
| cp_laboratory | retail | laboratory | Bounded laboratory-run resource and specimen ledger | run_id; parent_run_id; provider; method_id; instrument_id; specimen_ids; sample_origin_g; actual_load; preparation_start; measurement_start_end; cleanup_end; failed_blank_repeat; instrument_reserved_h; staff_active_h; lab_area_m2_h; all_beneficiaries; kWh; water_kg; exact_gases_reagents_consumables; source_B_D_hash; capital_lifetime; residue_identity_mass_receiver_stage; component_owner; uncertainty; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | Laboratory owner logs every actual method run, specimen transfer, calibration/blank/repeat and failed result. Meter direct energy/materials and calibrated times, retain complete all-beneficiary instrument/staff/space pools, source inventory and actual residue receiver records under laboratory_gate/c_laboratory. Reconcile specimen histories to goods and physical stocks, excluding duplicate merchant resources. Sign source ownership and record method calibration, uncertainty and unresolved identities. | Item(s); h; m2*h; kg; kWh | Each run and specimen movement; every source/method change | Complete cohort-related testing including failed and supporting runs | Actual laboratory, specimen transport and residue receivers | per reference flow | Run logs, meter/calibration records, actual contract, full resource and fate reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_cohort | retail_service | Before collection identify a finite original-receipt cohort by actual g/lot/first receipt and responsible merchant; follow every original, sale, replacement, return and waste event until no physical original remains in stock or unresolved custody and all applicable dated return/claim clocks close. Record each actual policy trigger/duration/calendar/timezone and known claim resolution, never a default period. Q=sum finally retained conforming net kg at actual last qualified handover, excluding tare. A replacement fulfils one entitlement; reverse prior returned mass before adding retained replacement. Refund alone does not prove physical return. Unknown outcome or unresolved stock makes the cohort incomplete; zero Q has no unit result. Late events reopen a version with linked reversals. Internal moves never create Q. | original_id; entitlement_id; net_kg; acceptance; return_events; policy_clock | Q |  |
| c_mass | goods; retail_service | For each original and changed state weigh gross G and matched actual packaging tare T on calibrated balances: net M=G-T. T comes from same-construction weighed empty sample bags corrected for attached contents/liner/moisture; sampling method, representativeness and uncertainty are retained, not nominal bag labels. At supplier/receipt/handover obtain separately identified matched lot samples under a validated grain moisture method; retain sale bags sealed, never return destructive specimens to sale inventory, and record every specimen dispatch/consumption/fate and its inherited goods vector. Use that method with documented drying endpoint and bias for volatile loss; w=(m_wet-m_dry)/m_wet, dry=M*(1-w). Wet and dry ledger bases stay separate; no standard-moisture rescaling of Q. Retain temperature/humidity/time and bag state. Sampling grain consumption, materials, transport, energy and wastes are attributed to the responsible test owner/cohort once; the sample original source vector cannot also enter retained sale stock or a second source. | G; T; m_wet; m_dry; sample_method | net_kg; dry_kg; w | fao-storage |
| c_goods | goods | A_goods is the sum of original dispatch net kg introduced for this closed cohort, including causally lost/rejected/discarded originals, each counted once. Its source f=B/D includes original packaging and all production to dispatch. Incoming returned same originals do not add manufacture. Carry opening original histories and their source vectors into the cohort; reconcile all actual newly introduced originals before closure. For mixed g preserve separate A_goods,g and f_g and sum A_goods,g*f_g/Q; never set A_goods=Q or infer it from final bag count. Here B and D are the matched B_dispatch_g and D_dispatch_g fixed in a_goods; source_gate cannot supply an unallocated production-pool numerator. | original_dispatch_net_kg; g; B; D; history; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate | A_goods; goods_resource_per_Q |  |
| c_native | all input service rows | Record independent native A for each actual instance: freight=sum(gross transported kg/1000*actual segment km), storage=sum occupied/reserved m3*h of the identified storage-space/asset components, stall=sum occupied/reserved m2*h of the identified market-space/asset components. Deduplicate the same physical space, asset component and interval by one ownership key; independent storage equipment and market space can coexist in time, so equal timestamps alone never remove a distinct resource, work=active person-seconds/3600, power=direct metered imported kWh, payment=count documented provider event type and identifier with its matching per-event resource profile. Failed/refunded/reversed payment events remain separately classified actual events, not sales or Q. Cash-only operation has evidence-based absence of electronic events; cash handling belongs to work. Services bundled by a market operator must be decomposed by ownership scope so market cleaning/security/shared sanitary/capital stays in stall profile while merchant power and work do not repeat it. For each exact service retain independently observed A_target and completely assembled X_target under a_resources, not provider-wide B/D; f_target=X_target/A_target and A_target/Q yield X_target/Q once. Keep component-specific direct/remnant driver receipts and all-provider closure; no positive activity denominator with incomplete target coverage is a complete source. | native_activity; resource_B; D; owner_matrix; driver; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | A_i; f_i; X_i/Q |  |
| c_bio | oxygen; vapour_in; co2; vapour_out; dust | For representative same-lot bags and actual custody temperature/humidity/time/ventilation, collect calibrated inlet/outlet mass concentrations kg/m3 and volumetric flow m3/h at matched T/P and dry/wet-gas basis plus enclosure gas storage change. For each species s and disjoint interval, signed reconstructed external flux is J_s=integral[(F_out*C_out-F_in*C_in)-(F_blank,out*C_blank,out-F_blank,in*C_blank,in)]dt+(DeltaS_s-DeltaS_blank,s), in kg. F is m3/h, C is kg/m3, time is h; blank uses the same sign, boundaries and interval. S is species temporarily retained in the external analytical enclosure, never bag/custody-space stock or collected indoor deposits. Positive J is release and negative J is uptake recorded as abs(J), separately by interval; do not net uptake against release across periods. Only flux that actually crosses the declared outer custody boundary to ambient air is elementary output. Retain indoor suspended/deposited material as internal stock or collected waste until its actual boundary crossing; no duplicate dust emission plus sweeping. Unsupported negative CO2/dust or positive oxygen needs an exact opposite-direction card before completion. Test blank, bag permeability, closed/open gas boundary, detection limit and extrapolation uncertainty must match original exposures. Scale same-lot test rates by actual net grain kg*h only over matched conditions; unknown conditions require testing, never a generic factor. Dust is separately sampled gravimetrically in air actually escaping the outer custody boundary; indoor deposition and collected sweepings are retained stock/waste_sweepings rather than an ambient-air emission. Reconcile dry matter/carbon and water against stock using measured grain/dust carbon; do not infer one species from gross weight loss. Other species require extension. Below detection is a bounded uncertainty result, not proven zero. | lot; kg_m3; m3_h; h; T; P; chamber_storage; grain_kg_h; sample_uncertainty | A_oxygen; A_vapour_in; A_co2; A_vapour_out; A_dust | fao-storage |
| c_balance | goods; waste rows | Use separate counts, net grain wet kg, grain dry kg, packaging kg and resource-vector ledgers. For each compatible physical mass ledger: opening+receipts+returns+transfers_in+measured environmental uptake=gross physical customer handover+transfers_out+new waste+measured emissions+closing. Gross physical customer handover includes prior outward deliveries later returned or refused, measured in the same physical ledger as returns; it is not finally retained Q. Count the actual returned carrier once in returns, paired to its prior physical handover; retain state-conversion links, do not add a net dry ledger directly to a wet ledger. Returned and resold originals are paired reversals/movements, not new supply. Allocate measured causal loss and failed-event resources to the cohort that caused them. Whole original with grain and bag is one waste carrier; after actual separation it becomes weighed loose grain plus exact remaining empty-bag carrier, never parent+children simultaneously. Other contaminants/composites require exact card and treatment amendment. | opening; receipts; returns; transfers; uptake; handover; new_waste; emissions; closing | balanced native ledgers |  |
| c_waste | waste and treatment rows | Waste W_i is actual newly generated carrier kg in its measured received condition, independent of treatment A_treat_i: the latter is actual accepted kg at each disjoint receiver stage. Preserve stock, rejected loads, partial treatment and re-dispatch; no repeated completed stage. Waste-output cards are physical custody records with no second automatic treatment source; corresponding treatment service owns the actual fate/resources, with transport excluded where freight separately accounts for it. Never multiply an already fate-specific source by the fate share twice. Receivers and routes may be collected later, but actual per-stage mass and exact material identity are mandatory. | carrier_id; stage_id; W_i; accepted_kg; rejected_kg; fate; source | W_i; A_treat_i |  |
| c_laboratory | laboratory | For each exact run instance p, A_laboratory,p counts executed unique runs of the declared method/load/result type. Repeated log exports do not create runs. A blank, calibration or repeat is either a separately traced run or included in its parent run source, never both; record the exclusive parent link. Directly meter each run resource first. Allocate remaining shared instrument/staff/facility resources by actual reserved instrument-hours, active staff-hours and occupied laboratory m2*h respectively, across all beneficiary runs; include setup, failed work and idle/standing resources in the appropriate complete pool. Instrument capital/maintenance uses its complete lifetime reserved instrument-hours across all users. For each resource component record gross/residual/already-allocated mode, remove ALL beneficiaries direct parts only from a gross pool, and apply the specified driver share once; already residual or allocated amounts are not subtracted/reallocated again. The actual resulting run-specific vector X_p yields f_p=X_p/A_laboratory,p; the exchange A_laboratory,p/Q multiplied by f_p yields X_p/Q once. A completed unique run may have A=1 but its actual specimen load/duration/resources are independently measured, never a default resource coefficient. Missing/zero denominator with incurred resources is incomplete. Apply the paired resource-and-demand removal in a_resources separately to every laboratory component: fully attributed scopes leave the residual, partial direct runs retain only unmatched work/capacity, and already-attributed X_p bypasses further sharing. | cp_laboratory; run_id; native_A; source_B_D; allocation_driver; Q; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_laboratory/Q; X_laboratory/Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | All concrete reference/product/waste/elementary flow identities are currently unbound; Mass and its unit group identify the reference measurement property only, not a concrete flow. For every actual instance obtain official direct response and receipt, validate raw hashes/status/UUID/name EN/ZH/type/state/property/unit and elementary compartment against this exact object. Unknown identity blocks complete dataset; neither similar-name search hit nor this prospective class is a UUID. Distinct instances remain separate exchanges. | Exact raw responses, receipts, hashes and applicability decision per instance |
| q_completeness | retail | No measured/identity/source gap is zero. Prove occurrence or absence for every card over the whole cohort and all custody periods. Check all source components against the ownership matrix and original bag BOM; source incompleteness, unmodelled actual interventions/species/materials or unresolved final fate prevents completion. No fixed safety threshold, emission factor, bag weight or lifetime is supplied by this PCR. | Complete signed ledgers, original source inventories, calibration and uncertainty ranges |
| q_alignment | retail | Preserve identical ordered card/rule/protocol IDs and quantities in both languages. Verify complete source-table and card content in structured guidance; absence of schema errors alone is insufficient. Dates/geographies/storage strata and uncertainty must accompany reported totals, with versioned corrections for late events. | Bilingual semantic review, exact projection field readback, source hashes |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | Check each object/direction/type/state/medium/unit/formula/protocol against raw evidence; every source_gate and q_completeness duty must be satisfied, and inventory/material/resource denominators and ownership reconciled before dataset completion. |  |
| v_candidate | retail | This is candidate methodology with unbound identities; mapping/atomic/localized markers, schema and measurement checks do not establish scientific, site-compliance or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Downstream modelling only for actual matched g and service route. |
| allowed_use | Same-boundary use after all identity/source/measurement and closure requirements complete. |
| excluded_use | No whole-leaf average, nutritional equivalence, brand compliance or zero-burden goods. |
| required_metadata | Complete qualifiers, owners/source gates/periods, Q and stratified results. |
| required_quality_disclosure | Source/measurement/identity gaps, uncertainty, absence evidence and completeness status. |
| update_trigger | Changed lot/route/bag/site/contract/source/measurement method or late responsible event. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall group inclusion only, not an actual transaction. |
| un62411 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62411 | Leaf scope, not whole-leaf equivalence. |
| oats-case | handbook | https://www.mccauleysfeeds.com/horse-feeds/whole-oats/ | Bagged single-ingredient whole oats horse-feed case only; no brand gate, bag-mass/nutrition/safety/dust-free default, actual bag material/taxon or stall transaction proof. |
| fao-storage | handbook | https://www.fao.org/4/x5065e/x5065e04.htm | Respiration and moisture-exchange mechanisms only; no threshold/table/ambiguous absolute-humidity-unit defaults; c_mass/c_bio define actual measurement. |
| fao-leap-feed-2016 | handbook | FAO 2016, Environmental performance of animal feeds supply chains, sections 9.2 and 11.2.5; https://www.fao.org/4/i6433e/i6433e.pdf | Actual feed-function/common-gate physical-causality examples and five-year economic method; not universal dry-mass allocation or default yields/energy. |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/direct attribution, demonstrated physical relationship before intrinsic nonphysical economic allocation at the common gate, consistency across outputs; concrete drivers and five-year window here are PCR policies, not source-validated actual models. |
