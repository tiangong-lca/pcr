---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-leather-goods-and-travel-accessories
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new leather handbags

## 1. Scope and Applicability

New complete non-powered handbags with a load-bearing outer body of animal-origin tanned leather, supplied with their original straps, handles, lining and closures, handed over face-to-face at staffed market stalls. Grain, split and coated leather retaining the original animal-skin fibrous structure, different animal species, tannages, finishes, shapes, capacities, dimensions and makers are admitted as separately declared configurations g. A handbag is a personal carried bag, including shoulder, cross-body and tote forms; it excludes wheeled luggage and backpacks. This class needs hide/tannery provenance, component and finish disclosure, moisture-aware mass accounting and intact-assembly stock/waste ownership. Those methodological reasons define the material and object boundary, not a brand, SKU, colour or arbitrary size. No capacity or service-life equivalence between configurations is presumed.

Exclude reconstituted/bonded fibre sheets, imitation polymer or textile main-body bags, fur-on bags, used/refurbished bags, wallets, footwear, suitcases, backpacks, powered bags, permanent-shop and remote-order channels. Mixed non-leather structural body panels need a separately reviewed class; ordinary straps, hardware, lining and applied finish are characterized components within this class. Sale of manufacturing, repair, recolouring or chemical refinishing is outside the unchanged finished-goods retail route. Actual cohort damage, cleaning, claims and waste liability remain counted; a repaired used object cannot become qualified new output.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-leather-goods-and-travel-accessories |
| classification_refs | CPC 3.0 62456; narrower |
| covered_products | New complete non-powered handbags with a load-bearing outer body of animal-origin tanned leather, supplied with their original straps, handles, lining and closures, handed over face-to-face at staffed market stalls. Grain, split and coated leather retaining the original animal-skin fibrous structure, different animal species, tannages, finishes, shapes, capacities, dimensions and makers are admitted as separately declared configurations g. A handbag is a personal carried bag, including shoulder, cross-body and tote forms; it excludes wheeled luggage and backpacks. This class needs hide/tannery provenance, component and finish disclosure, moisture-aware mass accounting and intact-assembly stock/waste ownership. Those methodological reasons define the material and object boundary, not a brand, SKU, colour or arbitrary size. No capacity or service-life equivalence between configurations is presumed. |
| excluded_products | Exclude reconstituted/bonded fibre sheets, imitation polymer or textile main-body bags, fur-on bags, used/refurbished bags, wallets, footwear, suitcases, backpacks, powered bags, permanent-shop and remote-order channels. Mixed non-leather structural body panels need a separately reviewed class; ordinary straps, hardware, lining and applied finish are characterized components within this class. Sale of manufacturing, repair, recolouring or chemical refinishing is outside the unchanged finished-goods retail route. Actual cohort damage, cleaning, claims and waste liability remain counted; a repaired used object cannot become qualified new output. |
| representative_product | Complete leather handbags across makers and material/design configurations |
| production_route | Manufacture -> supplier dispatch -> road freight/storage -> market-stall handover -> return/claim and waste closure |
| market_state | New complete handbag with declared original supplied configuration g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive staffed market-stall retail delivery of leather handbags |
| How much | One fulfilled original entitlement for one complete handbag of g |
| How well | Originally accepted new complete configuration retained after cohort closure; exact size/design and material condition disclosed |
| How long or cycle | One declared dispatch-to-return/claim-horizon cohort; final responsible waste closure required |
| reference_flow_link | retained_delivery |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive fulfilled handbag retail delivery |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g; species/tannage/finish/component configuration; supplied packaging; size and dimensions; acceptance and original IDs; actual market-stall/provider; geography/period; return/claim horizon; Q; source gates; ownership; unresolved identities and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | One reference flow is one fulfilled original entitlement under c_output, not bag kilograms, a sales price or a staff hour. |
| native_units | all inventory rows | Native measured property | Item(s); kg; h; m2*h; kWh; tkm | Keep native numerators; divide by Q once. 1000 kg = 1 t and 60 min = 1 h; measure mass, area and time separately. No density, nominal mass or size/design conversion is supplied. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New complete handbags at supplier dispatch, with full upstream manufacture sources |
| starting_condition_role | goods_inclusive_retail_service |
| product_classification_scope | CPC 3.0 62456; narrower |
| recursive_input_rule | Never recursively substitute this retail service for original manufacturing; carry prior-custody vectors by original IDs once |
| upstream_dataset_requirement | Verified g-specific cradle-to-dispatch sources and disjoint exact service component factors |
| disclosure | Actual configuration, supplier gates, custody, treatment closure, missing identities/data and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New complete non-powered handbags with a load-bearing outer body of animal-origin tanned leather, supplied with their original straps, handles, lining and closures, handed over face-to-face at staffed market stalls. Grain, split and coated leather retaining the original animal-skin fibrous structure, different animal species, tannages, finishes, shapes, capacities, dimensions and makers are admitted as separately declared configurations g. A handbag is a personal carried bag, including shoulder, cross-body and tote forms; it excludes wheeled luggage and backpacks. This class needs hide/tannery provenance, component and finish disclosure, moisture-aware mass accounting and intact-assembly stock/waste ownership. Those methodological reasons define the material and object boundary, not a brand, SKU, colour or arbitrary size. No capacity or service-life equivalence between configurations is presumed. | unsd-624; unsd-62456; market-case; leather-case; daily-market; lwg-definition |
| gates | retail | Goods include animal husbandry and slaughter jointly allocated hide burdens, preservation, beamhouse/tanning/retanning/dyeing/finishing, cutting and sewing, actual lining/straps/hardware, assembly, original packaging, losses, capital and transport through supplier dispatch. Declare the animal, tannage, finishing chemistry and actual chain; leather is not burden-free slaughter waste by default. Retail then covers all transport, storage, stall/display, handling, cleaning, payment, returns and responsible final waste. Consumer travel/use/later consumer disposal are outside this delivery service. Recycled non-leather components start at declared collection gate with actual recovery resources and no avoided-virgin credit. |  |
| material_and_care | retail | The Leather Working Group definition distinguishes intact tanned animal skin structure from disintegrated fibre reconstituted into sheets, and requires split-leather qualification when grain is absent. Apply the actual versioned material definition including coating classification; a marketing leather label alone does not establish species, tannage, dry content or full BOM. Do not treat lining, hardware or finish as leather merely because the assembly is called a leather bag. The seller and market originals evidence handbag offers and a market location only, not measured sales or any specific configuration composition. The FAQ belongs to the separate neighbouring Spitalfields Traders Market, not the seller-specific Old Spitalfields listing; it is independent route context only and cannot establish that seller's location. It says new bag/leather applications are oversubscribed; this does not mean existing stalls are excluded or prove current attendance by a trader. The operator lists no Thursday trading while the seller lists daily trading including Thursday; neither listing is an actual attendance ledger. Require dated actual stall/consignment evidence. Use actual care/condition requirements for storage and cleaning; no universal recipe or routine laboratory test is presumed. | lwg-definition; market-case; leather-case; market-faq |
| ownership | retail | Goods own the complete handbag and original supplied packaging through supplier dispatch; never add its contained leather, lining, hardware or finish again as purchased inputs. Freight owns vehicle/driver/energy/road and maintenance. Storage owns off-stall facilities; stall owns pitch/shelter and included utilities; handling owns staff, tools and display equipment absent from those sources. Payment owns disjoint terminal/network resources. Direct electricity includes only measured retail power excluded from every service factor. Physical waste outputs add no second treatment factor. Component/stage/time/location ownership must be explicit; distinct simultaneously operated assets are not duplicates. |  |
| occurrence | retail | At every site/stage require signed occurrence or evidenced absence from reconciled material/equipment registers, inspection and supplier component records; missing records mean incomplete. No added retail bag is presumed. Actual added packaging requires its own atomic manufacture/first-use/reuse/stock protocol before completeness. The handbag waste carrier excludes removed packaging and cleaning residues; the carton carrier is conditional on actual original corrugated cartons accepted with their characterized attached components. Recovered handbag fragments may remain one measured leather-assembly carrier only under the same exact accepting contract; separately dispatched children retire the parent mass first and require separate atomic rows. Any actual chemical, cloth, protective film, finish-bearing liquid, leather dust or environmental exchange requires exact state/species/direction/medium and a verified source component or separate card/protocol; no generic waste or intact-handbag input conceals it. For direct moisture or volatile transfer, use c_exchange with exact species, bag configuration and actual condition/exposure history. Verified cumulative source results must match those conditions; if no applicable measurement or bound exists, retain missing exchange coverage and incomplete status, never zero or inference from unchanged net mass. No routine experiment is asserted. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new leather handbags | required | Admitted physical market-stall cohort | foreground | retained_delivery |

### Process: Goods-inclusive market-stall retail of new leather handbags (`retail`)

#### Inputs

##### Product flows

###### New complete leather handbag (`bag_goods`)

Physical original handbag configuration g, including original supplied packaging; no separately purchased contained component. c_goods defines consumed original IDs and the exact manufacture/earlier-custody factor. Repeat separately by g; no performance-equivalent pooling. Damaged internal returns remain ledger movements, not new intact goods.

- Selected flow: New complete leather handbag
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_g/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_stock
- Sources: 

###### Closed-tour road freight service (`freight`)

Actual dispatch/storage/stall/return tour and exact vehicle contract. Includes driver, energy, vehicle/road capital, maintenance and failed/empty legs under c_freight and capital. Goods-source upstream freight ends before this gate.

- Selected flow: Closed-tour road freight service
- Flow property / unit: Transport work / tkm
- Amount rule: A_freight/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_freight
- Sources: 

###### Off-stall handbag storage service (`storage`)

Exact storage room/locker and condition interval; actual building/safe/rack/security capital, lighting, climate control, electricity, condition protection, cleaning and residues must be evidenced in X_storage. Scope follows actual product instructions; no default dry-storage zero energy. Separate from stall space.

- Selected flow: Off-stall handbag storage service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_storage/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Market-stall space service (`stall`)

Exact pitch/shelter contract with occupied geometry, full setup/idle/close intervals, shelter capital, included utilities and cleaning/waste resources in X_stall. Shared market-site resources allocate by all-user occupied area-time under pool.

- Selected flow: Market-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Staffed handbag handling and try-on service (`handling`)

Native staff person-hours for exact receipt/display/try-on/packing/claims operations. X_handling includes tools/display capital and actual cleaning materials, electricity, water and complete residue handling not owned by storage/stall/payment; any included compound has its exact ingredient/emission accounting in the verified service source. No routine laboratory test is asserted. Actual retail-stage verification is an exclusive component of this service under verification_resources, with its actual run resources and native service basis kept separate.

- Selected flow: Staffed handbag handling and try-on service
- Flow property / unit: Time / h
- Amount rule: A_handling/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Electronic retail payment processing service (`payment`)

Conditional on actual electronic payment. Exact terminal and remote-provider contract uses terminal hours with typed event/provider resource construction under c_services; owns terminal capital, communications and server components once. No per-price factor or undefined transaction item. In cash-only trading, complete cash and processor records must prove that no electronic-payment event occurred; actual cash handling stays with handling.

- Selected flow: Electronic retail payment processing service
- Flow property / unit: Time / h
- Amount rule: A_payment/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Retail electricity at low voltage (`electricity`)

Only separately metered retail electricity excluded from all bounded-service factors, including actual lighting or powered retail equipment. Supplier generation/transmission losses belong to its compatible supply source; do not duplicate them. Absence is evidence-based, not inferred from the absence of powered bag components.

- Selected flow: Retail electricity at low voltage
- Flow property / unit: Energy / kWh
- Amount rule: E/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Complete discarded handbag treatment-chain service (`bag_chain`)

Exact receiver contract accepting the whole discarded handbag carrier in its measured condition, including damaged handbags and recovered same-assembly fragments only when accepted under this exact same contract; c_waste fixes unique first entry and all downstream final treatment. No forced dismantling if the complete carrier source is verified; separate descendants before any additional treatment card.

- Selected flow: Complete discarded handbag treatment-chain service
- Flow property / unit: Mass / kg
- Amount rule: E_bag/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

###### Complete discarded transport-carton treatment-chain service (`carton_chain`)

Conditional exact contract for one intact original corrugated transport carton carrier, attached labels/tape included only if accepted and characterized. Original carton manufacture already belongs to goods; this is treatment only. Removed film, inserts or separated tapes need separate atomic completion.

- Selected flow: Complete discarded transport-carton treatment-chain service
- Flow property / unit: Mass / kg
- Amount rule: E_carton/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Goods-inclusive fulfilled handbag retail delivery (`retained_delivery`)

One fulfilled original entitlement for one retained complete new handbag of g; Q and acceptance follow c_output. No equivalence across sizes/designs, masses or species/tannage configurations is implied. This service output does not add a second manufactured handbag.

- Selected flow: Goods-inclusive fulfilled handbag retail delivery
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: cp_stock
- Sources: 

###### Customer-retained leather handbag carrier (`retained_carrier`)

Physical companion output by actual complete-original configuration and handover state, including retained compensation or nonconforming carriers. Repeat separately by state; neither damaged nor rejected states are described as intact new goods. H follows c_output; only original accepted fulfilment contributes Q. This physical output adds no second manufacture factor.

- Selected flow: Customer-retained leather handbag carrier
- Flow property / unit: Number of items / Item(s)
- Amount rule: H/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_stock
- Sources: 

##### Waste flows

###### Discarded complete leather handbag carrier (`bag_waste`)

Net actual handoff of the complete discarded handbag in receiver-accepted state, intact, damaged or same-contract recovered fragments as specifically recorded. Removed packaging/residues are excluded. Mass includes attached components only; separated descendants leave this carrier before their own rows. Physical output only; treatment belongs to bag_chain.

- Selected flow: Discarded complete leather handbag carrier
- Flow property / unit: Mass / kg
- Amount rule: N_bag/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

###### Discarded complete corrugated transport carton carrier (`carton_waste`)

Net measured handoff of one complete original transport carton with characterized attached components accepted under carton_chain. Excludes already removed components and customer-retained retail packaging. No manufacture or treatment factor is applied twice.

- Selected flow: Discarded complete corrugated transport carton carrier
- Flow property / unit: Mass / kg
- Amount rule: N_carton/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule |
| --- | --- | --- |
| pool | retail | For each resource component B use three exclusive paths: already-attributed target vector X is retained once; directly observed target quantities are retained once; for a gross shared pool first subtract every beneficiary direct vector, R=B-sum_all_direct, then X_target=direct_target+R*d_target/sum_all_d. Preserve setup, idle, failed and zero-output resources in the responsible pool. Negative residuals or zero driver denominators block closure. If native activity A_target>0 construct exact source factor X_target/A_target and apply A_target/Q; if A_target=0 retain X_target/Q as an explicitly attributed resource vector, never divide by zero or drop it. Do not reallocate already-attributed X or apply a second B/D. For actual verification components only, verification_resources governs the full/partial/already-attributed paths and takes precedence over this generic expression. Here the generic B scope is after receipt-proven F_c complete-component resources and their matched full demand have been removed together. sum_all_direct contains only the J_c partial direct D vectors, never Full again because Full has already been removed from this generic B. direct_target is the target J_c partial direct contribution; every d/sum_all_d uses only measured remaining d_res demand of J_c in that same component/interval. The generic target expression is the J_c contribution only; target Full contributions are added once outside it under verification_resources. An already-residual or complete-target source never undergoes another gross-pool subtraction/allocation. This clarification does not change other service drivers or routes. For every ordinary non-verification component, pair removal of each directly measured resource slice with its independently measured same-component covered work/capacity: d_remaining=d_total-d_covered. All residual d/sum_all_d use these remaining drivers across all beneficiaries, with fully covered scopes excluded and partial scopes retaining unmatched demand. Direct work still using separate base/capital keeps that component driver. Costs/burden shares do not establish covered native demand. Preserve A_j and target X_j separately; same labels alone do not justify provider-average scaling. Positive residual with unknown/zero remaining demand retains absolute responsibility and incomplete status. Verification continues to use the already explicit verification_resources F_c/J_c method unchanged. |
| verification_resources | retail | Apply only to actual verification runs; no routine test is presumed. Before outcomes the quality/performing-laboratory owner fixes request/run/specimen/original-g/lot/cohort IDs, actual method/configuration, performing stage, component/source version, interval start/end and all served runs/users including other lots, failures, setup and idle owners. At each run/interval and batch close retain signed original instrument/work/reservation/space logs and calibrated meter/scale/clock records with range, resolution, synchronization, drift checks and uncertainty; a method/configuration/result label is not equal resource demand. For each physical component c use its complete all-beneficiary scope I_c. F_c contains only runs/users with receipt-proven COMPLETE component vectors Full_rc; remove their vectors and exactly matching covered physical demand together. J_c=I_c minus F_c retains partially direct and unassigned runs. For each r in J_c retain partial direct resource D_rc and measured remaining demand d_res_rc, excluding only that same component's direct-covered demand slices; unrelated shared/background benefit remains. For a gross source R_c=B_c-sum_Fc(Full_rc)-sum_Jc(D_rc); an already-residual source uses its reconciled R_c without deducting the same covered resources again. For positive remaining demand, X_target,c=sum_target_Fc(Full_rc)+sum_target_Jc(D_rc)+R_c*sum_target_Jc(d_res_rc)/sum_all_Jc(d_res_rc). Already-attributed complete target X is an exclusive alternative that bypasses this reconstruction and every charged shared numerator. Source mode, full/partial coverage, matched removed/remaining demand and all beneficiaries must be auditable. Instrument running resources use actual component-meter/load-trace attribution; time ratios are allowed only within validated same operating-state strata with measured equal resource per instrument-hour, otherwise attributable measured energy/resources are required. Instrument original capital uses assigned exclusive operating plus committed-idle instrument-hours over that asset's all-user evidenced lifetime hours under capital; an already lifetime-attributed component is not charged again. Staff uses actual task person-hours; space uses measured occupied m2*h; each water/reagent/material uses its own measured native run quantity; shared-process quantities require calibrated flow/mass traces integrated over exclusive recorded run work intervals. Simultaneous inseparable use requires actual per-run attributable native quantities; a whole-process trace alone is insufficient and missing attribution stays incomplete, never run-count allocation. Courier and residue treatment keep actual consignment/state/route and final-stage resource records with their matching all-beneficiary physical drivers and exclusive source ownership; missing causal driver/coverage stays incomplete. Preserve all setup/idle/failed resources. If R_c=0 retain Full/D only without division; nonzero R_c with zero remaining driver stays an absolute named original-stage/cohort owner vector and incomplete allocation, never a fabricated rate or transfer to later sales. Missing actual run records is not evidence of absence. Sum actual target components into V_verify_target once; all-run totals/counts are diagnostic only, never a target factor or a multiplier on actual target vectors. Upstream verification remains solely in its already-covered supplier source; retail verification is a disjoint current component of handling. Specimen original manufacture already in goods is not another run input; preserve actual sample retirement/parent-child quantities and actual residues once under the existing original-ID stage ledger. Never multiply actual run/specimen resources by estimated nonsampled population or repeat them in emission extrapolation. Assemble the complete current service vector before one exact C/T carry of independently evidenced original-ID shares; already-carried shares are not deducted twice. A_handling remains actual measured person-hours of the declared handling contract. Include test staff time once only when that contract owns the measured person-hours; a purchased run or resource vector never invents staff hours. Add the exclusive actual verification vector to the complete handling source under c_services; positive A_handling uses final net X_handling/A_handling with A_handling/Q, or the exclusive absolute component path at zero A_handling. Q=0 retains original-cohort absolute resources and incomplete normalization. |
| capital | retail | Allocate each actual asset manufacture and terminal disposal vector by target/all-user lifetime service drivers: documented assigned display/try-on service hours for actual permanent display bags and display/try-on assets, measured tool operating hours, shelter/storage area-hours, vehicle kilometres. An ordinary sold bag has no assumed operating time; a permanent display bag enters via its original-ID stock-transfer receipt and inherited manufacture vector once, never a second whole-bag purchase. Include idle/setup within the same lifetime accounting. Actual replacement parts and maintenance are disjoint from whole-asset manufacture. Road capital uses target vehicle-km/all-user vehicle-km across the same road segment lifetime; pavement wear-dependent maintenance requires a separately reviewed exact vehicle/load function with units and all-user denominator, never an assumed universal axle exponent. Update actual and estimated all-user lifetime totals at each reporting period, retain previously allocated vectors, and recompute final shares for all affected prior beneficiaries at retirement/replacement and issue traceable positive or negative corrections against their prior allocations so total shares equal one; never dump the remainder on the last cohort; zero-use assets retain responsible absolute resources. Unknown lifetime totals require declared uncertainty and reviewed estimation evidence, not a default useful life. |
| upstream | retail | Subdivide animal, slaughter, hide preparation, tanning, finishing, cutting and assembly stages with direct records first. Do not combine farm and slaughter allocation. At cattle/buffalo farm gates, follow the FAO large-ruminant stage hierarchy: separate actual activities first, then use actual feed-intake/physiological-energy requirements of the actual milk/live-animal/draught output functions to allocate common farm resources biophysically. Bind the established model equations/version, species/physiological states, feed energy and all actual co-functions; no default coefficient or cattle model extrapolated to other species. The actual live-animal output carries its allocated inherited farm vector into slaughter once; raw hide is not an additional farm output carrying that vector a second time. Slaughter separates directly traced processing resources; the inseparable different-function common pool (human-edible meat group versus hides/other co-function groups) follows economic shares at that common slaughter gate, including inherited live-animal burden once. Do not substitute mass or leather retail price for that group functional distinction. Record live/carcass/green/salted hide states explicitly; do not mix dry and wet mass or retail bag prices, presume zero hide burden or give waste credits. For tanning/split co-products, lack of subdivision alone does not authorize economic allocation: apply the fixed causal-physical/intrinsic-inapplicability admission below. Shared leather processing may use qualified saleable area at measured thickness/condition, cutting actual cut area, and sewing/assembly actual machine/person-time only where the exact component has independently demonstrated equal relevant resource-throughput per such unit over all beneficiaries. Same material/operation labels or elapsed time alone do not prove equal energy/chemistry/geometry demand; otherwise use the source-specific causal branch below. Fix responsible manufacturing campaign, stage gates, product cohort and all qualified same-gate output denominator before results are known. Rejected and zero-qualified batch resources remain in that campaign pool and divide only by its complete actual qualified output. If the entire fixed campaign has zero qualified output, retain absolute resources and incomplete status; no discretionary transfer to a later successful batch or undefined factor. Internal cutting scrap has one lineage: reprocessing resources count each time but external hide purchase once. No speculative avoided-material credit. Preserve supplier original allocation and sensitivity. For any admitted animal species or leather/component stage, apply direct/subdivide first, then an established independently reviewed source-specific physical model only with actual causal resource/output relations, equations/units, conditions, full useful co-output functions/quantities and applicability evidence. FAO large-ruminant biophysical equations apply only within their actual species/system domain. Other species require their applicable established causal model, not invented coefficients or an automatic economic default. If an inseparable different-function common pool intrinsically cannot establish or use representative physical relations, allocate the whole remaining pool economically: X_j=Direct_j+R*q_j*p_j/sum_all(q*p), with actual useful quantities at each common gate and quantity-weighted net common-gate prices over the latest five completed production years; use every available completed year for a younger source, disclose window/uncertainty and never impute unavailable years. Fix currency/base date and independently evidenced deductions if only later-market prices exist. All useful co-products/finished stock participate, disposal fees and hypothetical avoided products do not. Missing obtainable physical records, q or reliable prices remains instance evidence missing, not fallback permission. Source engineer/custodian and independent reviewer fix one method/version/validity for every source output/purchaser before admission; five-year valuation and exact all-vector implementation are candidate PCR policy informed by FAO, not an empirical leather model or a claim of legal compliance. Preserve existing pre-outcome campaign, rejection/rework/zero-qualified-campaign responsibility. Across all branches reconcile V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage over disjoint original stage/state/gate/source-version stock sets. Only independently measured actual same-output D_dispatch_stage>0 divides the corresponding dispatch vector; at complete-handbag dispatch it is the count of those same original complete bags. Allocate campaign resources first over all qualified produced output including retained finished stock; release carries its actual allocated vector, not full production divided by smaller dispatch quantity. Keep actual source changes and inherited vector corrections; no current-wet-mass estimate of original manufacture. Source basis: fao-leap-large-ruminants-2016; ghg-product-allocation. At every economic gate all actual useful-output q_j are nonnegative and their verified same-gate values are nonnegative; keep genuinely zero-priced useful outputs explicitly in the output/value register, with their actual zero share rather than omitting their identity or stock. Negative-price disposal is classified with its actual waste/treatment responsibility, never a useful-output credit or negative denominator; an unresolved negative value remains a classification/valuation gap. R=0 retains direct vectors without forming an economic fraction. If R>0 and the complete matched total gate value is nonpositive or unknown, retain absolute common-pool responsibility and incomplete allocation; do not invent prices, equal shares, drop outputs or switch method. |
| cohort | retail | Allocate resource vectors to original physical IDs with direct traces first; shared storage/stall uses actual occupied area-time, handling uses logged person-time, and freight follows c_freight. Failed-sale resources remain with the responsible offered g cohort. Carry the actual vectors of unsold/externally transferred IDs forward, including current retail vectors; do not charge them now and again at later sale. A permanent display/try-on-asset transfer is an outgoing transfer with a receipt. Q=0 cohorts carry their absolute vectors and cannot issue a normalized dataset. Never allocate by price or presume a return rate. |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | cp_stock | foreground_records | Original handbag IDs; g; species/tannage/finish/component state; composition; tannery/BOM; supplied components; e; acceptance; O/P/I/G/R/C/T/J/L; net and gross kg; condition; vectors | Stock owner checks configuration and original acceptance at receipt/handover/return; scans each ID and weighs net handbag and gross consignment independently on calibrated scales. Distinguish financial refund, physical return, replacement and retained fulfilment; damaged states remain explicit. Apply c_output/c_stock/c_goods; keep g-specific count and independent mass balance, then native amount per reference flow | Item(s); kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_material | retail | cp_material | foreground_records | g; species; grain/split status; tannage; coating/finish; component BOM and measured masses; conditioning temperature/RH/time; gross/container tare; component moisture method/wet basis; specimen IDs; calibration; uncertainty; actual verification request/run/specimen/original cohort and performing-stage owner; exact component/source/configuration/interval and every run/user; gross/residual/already-attributed source mode; B_c/F_c/Full_rc/J_c/D_rc; paired covered/remaining physical d_res_rc and removal receipts; calibrated operating/reserved instrument h, task person*h, occupied m2*h, metered energy/water/each reagent/material, actual courier/residue/final stage; all-user lifetime/correction receipts; X_target,c/V_verify_target; exact service/native and C/T continuation; zero-driver owner/unknowns | Quality owner obtains original component/tannery/assembly records for every g and verifies actual delivered state at each lot receipt; independently weighs complete bags and loose packaging using calibrated scales. Missing composition cannot be inferred from a brand label. When actual destructive verification is necessary, record exact method/configuration/result-specific runs and specimen IDs, staff/instrument operating and lifetime time, space, electricity, water, each reagent, courier and final residues. Executing quality/laboratory and source owners collect the actual run/component records, calibration and all-beneficiary physical attribution under verification_resources; directly sum the complete actual target run vectors without an all-run count mean. Destroyed specimens retire to J and never enter Q; sample resources and residues have one stage owner. Apply c_material and reconcile actual component/mass conditions without changing original burden vectors | kg; mass fraction; actual verification component units: instrument h; person*h; m2*h; kWh; measured reagent/water/material native units; resource vectors separate | Every event and opening/closing reconciliation; each actual verification run/interval and batch closure | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_sources | retail | cp_sources | foreground_records | Supplier; stage gates; raw component vector B; direct/all-user drivers; manufacture and earlier-custody vectors; source native denominator; capital lifetime/maintenance; included utilities; asset IDs; whole-server BOM and included disks/interfaces; excluded distinct storage/network assets; S_t and B_t gates; direct vectors; waste completion; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to; stage_common_gate; animal_species_farm_system; actual_feed_intake; physiological_energy_requirement; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_five_year_prices_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; inherited_live_animal_vector; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | Source owner obtains original supplier resource records and gate/component contracts for each exact g and bounded service; verify source hashes, upstream common-gate allocation and pool/capital ownership. Verify whole-server versus distinct hardware exclusion and all-user physical-driver pools under c_services; reject duplicated included hardware and unmatched full event-set resource/count denominators. Reject unidentified quantitative components; do not derive manufacturing from a retail invoice. Construct verified exact X/A factors only after pool and outgoing-vector accounting; per reference flow through linked cards. For actual verification components, audit verification_resources complete/partial coverage, matched J_c remaining demand and source mode before using pool or a native service factor. Preserve already-residual/target vectors without another deduction; no all-event/all-run count mean may replace the actual target vector. | native component units | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_activity | retail | cp_activity | foreground_records | Site/component; occupied m2; interval start/end; person-minutes; lifetime hours; metered kWh; circuits; terminal hours; typed payment event IDs/counts, processing seconds, network bytes, storage byte-hours, same-type full matching event set S_t including direct-work residual beneficiaries; B_t; direct-event vectors; target/all S_t counts; actual per-component all-user physical drivers; asset/BOM exclusions; remote lifetime totals and prior allocation; cleaning resource/residue IDs; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to | Operations owner logs setup/idle/display/manual try-on/handling/closure intervals and measured areas; electricity owner retains calibrated meter interval readings and circuit ownership. Payment owner reconciles authorization/capture/refund/failure, full S_t resource/event membership, residual overhead shared by direct-work events, physical all-user drivers and whole-server/BOM exclusions under c_services. Record actual cleaning and independent absence evidence; no inferred zero from no sales. Apply c_services/pool/capital and carry C/T vectors; normalize native activities per reference flow once | m2*h; h; kWh | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_freight | retail | cp_freight | foreground_records | Tour and base ID; each leg; actual km; calibrated gross consignment kg; all beneficiaries; loaded/empty; energy/driver/vehicle/road components; direct attribution; C/T vectors; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | Transport owner pairs signed consignments with calibrated weights and odometer/GPS road distance, defines full closed tours including empty returns, obtains vehicle/road source resources and all-beneficiary drivers before c_freight. Retain failed delivery and collection journeys. Use c_freight to obtain exact attributed source and native tkm per reference flow Carrier/source engineer verifies actual usable mass/volume capacity, all-cargo packing/stacking/reserved occupancy and limiting ratios before the source period and each loading/configuration change; preserve complete joint scenarios and all-beneficiary closure. | kg; km; tkm; m3; dimensionless capacity ratio | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_waste | retail | cp_waste | foreground_records | Parent/child/carrier ID; exact state/material; generation; open/close stock; gross dispatch/physical return; first chain entry E_s; stage and contract IDs; acceptance/completion; kg; directional transfers; final fate and responsibility; carrier_state_compatibility; N_out_s; N_in_s; exact_inward_outward_IDs | Waste owner independently weighs carriers with calibrated gross-minus-container-tare records at each generation/handoff/return and checks receiver material acceptance. Log state changes and retired parents without losing mass. Obtain final-treatment completion and every failed stage resource; custody alone is insufficient. If external transfer occurs apply the exact reviewed occurrence method, not stock-loss inference. Reconcile c_waste; E_s/Q for complete-chain native kg, N_s/Q for net waste handoff per reference flow | kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_occurrence | retail | cp_occurrence | foreground_records | Site/period/stage; inspection and component list; occurrence/absence; exact species/direction/medium; original method and units; exposure history; actual n and bag IDs; fixed synchronized bin endpoints/resolution; raw inlet/outlet/blank concentrations and flow time series; T/P/water normalization; gas/wall/condensate inventory at each endpoint; matched blank inventory; calibration/response checks; signed inventory bounds; z_kb; F_k_out/F_k_in; detection bounds; uncertainty; incomplete components | Responsible operator reconciles site inspections, actual material/equipment logs and supplier contracts; Environmental specialist synchronizes all c_exchange test/blank time series and endpoint inventories, verifies actual bag count and matching exposures, and validates bin resolution and enclosure retention recovery or independent bounds before calculating z_kb and directional sums. Preserve raw originals, owner signatures, calibration, response lag and propagated uncertainty; unresolved wall/condensate retention is not zero. Missing identity or method is unresolved, not zero. Match each occurrence to one owner/card or record incomplete scope; sum compatible nonoverlapping kg and normalize per reference flow | native method units | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail | Q=sum_e q_e. q_e=1 only where one original entitlement e is finally fulfilled by one originally accepted, complete new handbag p of declared g retained by the customer after the declared return/claim horizon. Each retained p belongs to one e; exactly one originally accepted p is designated to fulfil e. H counts all finally customer-retained original carriers by actual handover state, including additional compensation; these extra carriers never create additional Q. H=sum original-ID gross dispatch minus physical returns after closure, with G/R movements paired before counting unique retained IDs. Replacements under e do not create extra e; rejected, destroyed, cancelled-without-retention and internal transfers give no new Q. A financial refund alone neither proves physical return nor cancels a fulfilled retained original entitlement; record financial and physical events separately. | e; p; g; acceptance; retention; cp_stock | Q; H |  |
| c_stock | retail | For each original-ID cohort: O+P+I+R=G+C+T+J+L. O is opening stock, P newly externally acquired stock and I external prior-custody stock; these incoming sets are mutually disjoint. G gross customer dispatch, R actual physical return, C closing stock, T other outward stock transfer, J retired-to-measured-waste original handbags and L separately retired irrecoverably lost original IDs; C/T are mutually disjoint, and an outgoing ID may originate in O/P/I. Repeated internal movements stay in G/R, never become new P/I. Track damaged returns by actual state in the ledger, not as a new intact-product input. J counts original IDs once; fragment descendants never become extra original handbags. Unknown-location loss L is not measured J or a measured environmental release. Record last custody/condition, searches, estimated missing original mass and uncertainty without fabricated treatment. Loss liability and unresolved exchanges remain explicit. Count and independently measured mass ledgers are distinct. | O; P; I; R; G; C; T; J; L; cp_stock | reconciled original-ID stock |  |
| c_goods | retail | N_g=count((O union P union I) minus (C union T)) for each g, including consumed original IDs that were later lost/rejected/wasted and retained sale handbags. V_goods=sum incoming original manufacture plus inherited earlier-custody vectors minus the exact corresponding vectors carried by C/T. Goods factor for g is V_goods_g/N_g and its card activity N_g/Q; do not pool different configurations as performance equivalents. Current retail vectors are excluded from V_goods. Independently reconcile inherited vectors; no proxy by changed current wet/gross mass. If N_g=0 with a responsible nonzero vector, retain that absolute vector/Q explicitly. | O; P; I; C; T; original vectors; cp_stock; cp_sources; stage_common_gate; animal_species_farm_system; actual_feed_intake; physiological_energy_requirement; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_five_year_prices_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; inherited_live_animal_vector; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs | N_g; V_goods_g | fao-leap-large-ruminants-2016; ghg-product-allocation |
| c_material | retail | For each g measure gross complete-bag mass minus actual weighing-container tare to obtain current net bag mass m_net at recorded temperature/RH/conditioning history, excluding loose original packaging weighed separately. Obtain each component m_b from actual supplier component records or disassembly measurements on separately identified specimens. All component and whole-bag masses must represent the same conditioning state or have documented measured moisture corrections with propagated uncertainty. m_net=sum_b m_b within stated uncertainty; retained uncharacterized remainder prevents composition completion. For component dry-basis evidence only, m_dry=m_wet*(1-w_water) where w_water is measured water mass fraction on that exact wet basis by an applicable documented method; never assume a moisture factor or convert all whole-bag kg using leather moisture. Component chemistry fractions use their own declared wet/dry denominator. Keep original-ID manufacture burdens unchanged through later humidity gain/loss; mass change is neither a new bag nor proof of directional emissions. | m_gross; m_tare; m_b; w_water; condition; cp_material | m_net; m_dry; composition closure |  |
| c_services | retail | A_storage=sum occupied m2*h; A_stall=sum occupied m2*h on the separate stall boundary; A_handling=sum staff minutes/60; A_payment=terminal active/setup/idle hours attributable to this retail cohort. For each j collect raw activity, apply pool to resources with its physical driver, then carry C/T current vectors forward: X_j=attributed current resources minus current resources carried by C/T. For A_j>0 use X_j/A_j as the exact service source and A_j/Q as native card activity. Retain attributable X_j/Q at zero A_j. Electricity E_gross is independently metered kWh attributed by calibrated circuit/interval records after all other users and service-owned electricity are removed. For each identical supply/time stratum carry the exact C/T kWh and associated supply vectors forward, E=E_gross-E_C-E_T; use E/Q once. Never remove observed readings or current retail resources twice. Payment first assembles terminal and remote component vectors, then performs the C/T carry-forward deduction exactly once on that complete vector. Remote hardware has an asset-ID/BOM/source-gate ownership matrix: a whole-server source owns its included disks, memory, network interfaces and chassis and all their manufacture/disposal burdens. Allocate that whole hardware by the same measured processing-seconds driver across all its users; do not reallocate its included disks by byte-hours or included interface by bytes in separate hardware rows. Separately sourced storage arrays and network equipment must be distinct asset IDs explicitly excluded from the whole-server BOM/source and use their own all-user byte-hours and transferred-byte drivers. Each actual component electricity/maintenance source has the same explicit included/excluded ownership, with no whole-source plus component duplication. Physical all-user driver allocation first identifies each typed authorization/capture/refund/failure event pool. For type t define the full matching beneficiary event set S_t and its complete resource vector B_t on the same configuration, period and gate before results; include every event sharing residual overhead, including events with direct work. R_t=B_t-sum_all_S_t(direct_event). After proving homogeneous residual intensity across that full S_t, X_target_t=sum_target_direct+R_t*n_target_S_t/n_all_S_t; target and all counts use exactly the same eligibility, including direct-work events when they share residual. Direct vectors are retained once and are never averaged or re-added. If residual intensity is not homogeneous, use actual event-specific physical drivers over all S_t instead of event counts, preserving every beneficiary. Already-attributed target provider vectors are an exclusive alternative: use once without another B_t/D, residual or physical-driver allocation. Retain setup, idle and failed resources and zero-count responsibility. Assemble terminal plus these disjoint remote vectors before the single C/T deduction. Remote capital uses the corresponding same all-user lifetime driver; refresh lifetime estimates at each reporting period and at replacement/retirement recompute all affected historical beneficiary shares and issue documented corrections against prior allocations so lifetime shares sum to one, never burden only the final cohort. Zero-use periods retain responsible absolute vectors; unknown remote totals mean incomplete, not fee-based estimates. | area; time; staff minutes; meter kWh; typed events; component resources; C; T; cp_activity; cp_sources; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to | A_storage; A_stall; A_handling; A_payment; E_gross; E; X_j |  |
| c_freight | retail | A_freight=sum_leg actual consignment gross kg*actual road km/1000 in tkm, with independent consignment weights. Define a closed tour from departure to return to the dispatch base and all beneficiary consignments before allocating empty legs. For each vehicle/driver/energy component, gross complete-tour B includes all empty-return resources; subtract all direct resources with matched covered component work and allocate R with the fixed capacity-normalized remaining drivers below. X_target=direct_target+R*d_target/sum_all_d uses those remaining drivers, then subtract actual vectors carried by C/T once. Source factor X_target/A_freight, card A_freight/Q. Already-attributed transport X is used once without another allocation. Zero-loaded-activity failed tours retain responsible X/Q. Road capital and wear follow capital independently; no distance-only fuel or rated-power fallback. GHG Product Box 9.1 supports mass or volume according to the actual limiting carriage factor; the following cross-leg algorithm is this candidate PCR policy, not an empirically validated GHG formula. Before the source period fix vehicle/load configuration, evidenced usable payload mass capacity M_cap (kg), effective reservable loading volume V_cap (m3), packing/stacking restrictions and measurement uncertainty; verify applicability at every loading/configuration change. Retain every beneficiary actual gross carried m_jl and nonoverlapping effective occupied/reserved v_jl on each loaded leg l, including justified physically unavailable packing space, with owner and original reservation records; no generic density or nominal handbag envelope substitutes. Compute full-load utilization r_m,l=sum_j m_jl/M_cap,l and r_v,l=sum_j v_jl/V_cap,l before any direct-resource removal. If their uncertainty intervals distinguish the larger ratio, that ratio fixes the leg limiting dimension, including underfilled legs; it is never selected by the lower result. For a mass-controlled leg define d_jl=(m_remaining,jl/M_cap,l)*km_l; for a volume-controlled leg define d_jl=(v_remaining,jl/V_cap,l)*km_l. Covered mass/volume must be independently evidenced for that same component/direct-covered cargo-work scope; partial direct attribution subtracts only its matched covered work, full coverage leaves no residual work, and separately shared vehicle/base capacity retains its own still-used driver. Do not infer covered work from burden/cost shares or change the original full-load constraint after removing direct slices. Sum d_capacity_j=sum_l d_jl: both branches are capacity-normalized km, so never add kg*km and m3*km. Empty legs contribute actual resources to the fixed closed tour but no fictitious payload driver. Both constraints simultaneously binding or not distinguishable within uncertainty require both complete mass- and volume-controlled allocations for each affected leg: if every beneficiary fraction agrees, use that common share; otherwise preserve the finite set of consistent all-beneficiary leg scenarios and its result bounds as the fixed constraint-uncertainty output. Each scenario uses one identical leg constraint for all beneficiaries and satisfies component sum_j X_j=B; no purchaser chooses an endpoint, no arbitrary 50/50 mix and no unique scalar is claimed from unresolved constraint effects. Known underfilled capacity alone is not missing data; missing capacities, reservations, coverage or a load configuration not represented by mass/volume records is an explicit instance-evidence gap. Incompatible/overlapping capacity or load records require reconciliation, not invented utilization. A zero-loaded responsible tour retains its existing absolute vector/ownership rule. Apply c_services C/T custody netting exactly once to each complete scenario before the unchanged X_freight/A_freight conversion; propagate joint bounds and retain source version/period across all purchasers. Every scenario is one complete tour-wide assignment, with common source/measurement covariance and correlations across legs, outputs and beneficiaries retained. Do not assemble per-product or per-leg favourable endpoints from different scenarios as though they formed one feasible allocation. Two complete constraint scenarios require complete measurements for both; ordinary missing observations are not scenario uncertainty. | gross kg; road km; closed tour; all beneficiaries; B; direct vectors; C; T; cp_freight; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | A_freight; X_freight | ghg-product-allocation |
| c_exchange | retail | For species k and a fixed test group of n>0 actual admitted intact bags of identical g, condition and matched exposure, define synchronized time bins b=[t_b,t_b1] before testing. Normalize inlet/outlet concentrations c (kg/m3) and flows v (m3/h) to the same recorded T/P/water basis. Let I_k(t)=gas inventory plus relevant chamber-wall and condensate retained inventory of species k in kg. For each bin z_kb={integral_b(c_out*v_out-c_in*v_in)dt+[I_k(t_b1)-I_k(t_b)]-integral_b(c_blank_out*v_blank_out-c_blank_in*v_blank_in)dt-[I_blank_k(t_b1)-I_blank_k(t_b)]}/n, using the synchronized matched empty-chamber blank and actual counted n exactly once. Independently validated species/configuration/condition-specific bounds may replace an unmeasurable wall/condensate inventory change only with their stated signed intervals and propagated uncertainty; unknown enclosure storage or an unmatched blank is incomplete, never zero. F_k_out=sum_b max(z_kb,0); F_k_in=sum_b max(-z_kb,0), in kg per bag for the exact exposure. Preserve bin-level values before directional summation. Bin duration and concentration/flow/inventory response resolution must be validated to resolve direction changes; unresolved within-bin reversals retain bounds and incomplete directional coverage, not a claim of measured gross directional transfer. For interval bounds [l_kb,u_kb], propagate outward [max(l_kb,0),max(u_kb,0)] and inward [max(-u_kb,0),max(-l_kb,0)] and sum endpoints. Apply these per-bag cumulative results only to counted actual matching non-test bag/exposure intervals without overlap, another division by n, or an additional time/area multiplier; divide attributed species totals by Q once for the actual atomic direction-specific card. Test specimens retain their actual corrected total transfers once in the test stage (n*z_kb before direction sums); never extrapolate onto those same specimen exposures. Actual test staff, energy, instrument/lifetime, chamber space, inlet gases, reagents, courier and final residues follow cp_material with disjoint ownership. No routine test occurrence or rate is assumed. | k; g; n; t_b; t_b1; c; v; T; P; water basis; I_k; I_blank_k; blank synchronization; inventory bounds; matching exposure counts; cp_occurrence; cp_material | z_kb; F_k_out; F_k_in; directional exchange bounds |  |
| c_waste | retail | For each physical carrier state s in kg: W_open+J_s+I_s+R_s+T_in+M_in=D_s+W_close+T_out+M_out. J_s is measured generation, I external incoming, D gross outward dispatch, R receiver physical return, T state transformation and M measured/bounded external material exchange. Net physical handoff N_s=D_s-R_s; N_s is not generation or chain entry. E_s is unique first entry into the verified complete-chain contract; charge its exact complete-chain source once as E_s/Q kg. Re-dispatch, rejection and internal stages do not create new E_s; complete-chain B retains every actual partial/failed stage, even at zero accepted mass, using attributable X/Q when E_s=0 only for explicit chain/stage/component IDs absent from every already-charged source numerator. An exception vector is never added when that same failure or stage is already included in a charged complete-chain source. Retire parent measured mass before children enter, retaining lineage and resources. Every carrier needs final treatment completion evidence, all stage IDs and discharged responsibility. Interim custody receipts reconcile stock but never prove final treatment; outstanding W_close/responsibility blocks complete closure even after custody transfer. N_s=D_s-R_s is admissible only for identical verified carrier/configuration/state/unit and custody boundary. Incompatible returned state/composition uses separate actual outward and inward instances. For a compatible net use N_out_s=max(N_s,0), N_in_s=max(-N_s,0), each /Q on exact outward/inward waste cards; a negative output is not admissible. Preserve gross events, existing state/transform/species ledgers and first-entry E_s complete-chain resource ownership; no treatment inferred from net direction. | W_open; J_s; I_s; R_s; T_in; M_in; D_s; W_close; T_out; M_out; E_s; cp_waste; carrier_state_compatibility; N_out_s; N_in_s; exact_inward_outward_IDs | N_s; E_s; waste closure |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | retail | All concrete flow identities are unverified. Before use obtain direct official response and hash-bound receipt for exact product/service/waste state, flow type, property/unit and compartment where applicable; verify official EN/ZH names and dataset status. Native count meaning does not bind a UUID or service identity. | Original responses; receipt hashes; applicability decision |
| measurement | retail | Each responsible collector records raw observations at every boundary event for the whole cohort including returns/claims, calibration, owner, timestamp, location, missing values and uncertainty. Native units remain visible. No catalogue mass, default fuel factor, rated power or payment price substitutes for measurement. | Calibration and ledgers; signed raw-to-total reconciliation |
| sources | retail | Each complete service factor must expose actual supplier/configuration, start/end gates, native activity, resource vector, all-beneficiary drivers, capital/maintenance, losses and waste final fate. If an included component cannot be verified, disclose incomplete coverage and obtain its atomic evidence; no generic all-in service assertion closes a gap. | Contract, component ownership matrix, supplier raw data and final-treatment receipts |
| alignment | retail | Retain original-ID, configuration and e-to-p lineage; independent count/mass/vector reconciliation and bilingual same-meaning audit. Examples describe possible routes, not measured inventories or default factors. Unknown identities, missing exchanges, unresolved waste or unclosed Q prevent complete instance status. | Signed closure matrix and uncertainty/missing-data register |

## 9. Validation Rules

| rule_id | Applies to | Rule |
| --- | --- | --- |
| complete_instance | retail | Require admitted scope, Q>0 and fulfilled original entitlements; closed stock/mass/vector ledgers, all original g source gates, service component ownership, all conditional occurrences and final waste completion. Unknown data/identity or missing actual exchange means incomplete, never zero. |
| no_duplication | retail | Verify each original ID, component and vector charged once; G/R internal movements do not add goods, C/T carry their actual vectors, goods exclude current retail, complete-chain E differs from generation/net dispatch, and no service-included resource is repeated as a direct input. |
| translation | retail | EN/ZH must preserve all conditions, negations, formulas, card states/units, protocols and source limitations. Candidate/aligned is not scientific or publication approval. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | goods_inclusive_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Exact declared new leather handbags g and physical market-stall delivery boundary after complete evidence |
| excluded_use | Exclude reconstituted/bonded fibre sheets, imitation polymer or textile main-body bags, fur-on bags, used/refurbished bags, wallets, footwear, suitcases, backpacks, powered bags, permanent-shop and remote-order channels. Mixed non-leather structural body panels need a separately reviewed class; ordinary straps, hardware, lining and applied finish are characterized components within this class. Sale of manufacturing, repair, recolouring or chemical refinishing is outside the unchanged finished-goods retail route. Actual cohort damage, cleaning, claims and waste liability remain counted; a repaired used object cannot become qualified new output. |
| required_metadata | All required qualifiers, raw-to-normalized lineage, service contracts, native units, original-ID/entitlement mapping and source hashes |
| required_quality_disclosure | Identity status, missingness, uncertainty, all conditional exchanges, final treatment and qualification status |
| update_trigger | Configuration, gate, supplier, site, method, custody, treatment or identity evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route; no quantities |
| unsd-62456 | official_guidance | UNSD CPC 3.0 subclass 62456; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62456 | Leather goods and travel accessories leaf; narrower handbag class |
| market-case | handbook | Old Spitalfields Market, A to Z Leather; https://oldspitalfieldsmarket.com/shops-and-stalls/kashif-london | Market operator handbag trader case; no inventory quantity or current attendance claim |
| leather-case | handbook | A to Z Leather official catalogue; https://atozleather.co.uk/ | Multiple handbag offers and market address; cases never brand eligibility or exact composition proof |
| daily-market | handbook | Old Spitalfields Market Daily Market; https://oldspitalfieldsmarket.com/events/daily-market | Operator describes retail-stall format; no measured handbag activity |
| market-faq | handbook | Spitalfields Traders Market New Applications FAQ; https://www.spitalfields.co.uk/wp-content/uploads/2025/02/Spitalfields-Traders-Market-New-Applications-FAQ.pdf | Stall route and oversubscribed bags/leather applications; not proof of field activity |
| lwg-definition | handbook | Leather Working Group List of Definitions v1.1 January 2024; https://www.leatherworkinggroup.com/fileadmin/uploads/lwg/Knowledge/LWG_List_of_Definitions_v1.1.pdf | Animal leather, split and reconstituted/coated-material distinctions; no process factor |
| fao-leap-large-ruminants-2016 | handbook | FAO LEAP 2016, Environmental performance of large ruminant supply chains, section 9.3.1/Table 4 and 9.3.2; https://www.fao.org/4/i6494e/i6494e.pdf | Cattle/buffalo farm biophysical functional allocation is distinct from common slaughter-gate meat/hide economic allocation; five-year prices recommended. Not a model for every animal species or measured leather/handbag factor. |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard, chapter 9/Box 9.1; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Direct/subdivide, demonstrated physical causality before intrinsically nonphysical whole-pool economic allocation and limiting freight mass/volume dimension. Exact component/price/stock/capacity algorithms are candidate PCR policy, not source formulas or field validation. |

