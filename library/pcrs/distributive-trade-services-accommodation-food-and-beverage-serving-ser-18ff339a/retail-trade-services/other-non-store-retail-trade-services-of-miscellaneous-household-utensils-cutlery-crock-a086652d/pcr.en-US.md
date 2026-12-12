---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-crock-a086652d
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new fired ceramic tableware

## 1. Scope and Applicability

Reusable class methodology; apply every projected gate and collection rule. No observed retail quantity, compliance threshold or product life is inferred from a source case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-crock-a086652d |
| classification_refs | CPC 3.0 62445; narrower |
| covered_products | New finished fired ceramic tableware for serving food or drink: cups/mugs, plates, bowls and serving vessels, including earthenware, stoneware and porcelain, glazed or unglazed as actually declared, handed over intact at a staffed market stall. Configuration g identifies function, body composition, glaze/decoration, forming and firing route, actual dimensions and mass, intended food-contact use and any integral handle or supplied lid. Each delivered article is separately identified; a lid supplied as part of that article is included in its configuration. Eligibility spans brands, makers, sizes, colours and capacities; none is fixed to a single product case. |
| excluded_products | Exclude unfired ware, ornamental-only ceramics, glass/plastic/metal tableware, electric cookware, used/refurbished goods, rental, loose lids/parts and on-stall manufacture, firing or repair. These require different material/state, energy, component or service methods. A multi-article dinner set is not one counted article: decompose genuine original entitlements to each declared article with no doubled set total; if this is not evidenced the set is outside this reference. Consumer travel, washing/use and disposal after retained delivery are outside the retail service; retailer cleaning, responsible returns and waste remain inside. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. Roofed market stalls and maker-operated stalls are eligible; the latter still separate manufacture and retail gates. |
| representative_product | Intact fired ceramic tableware across makers, article forms and capacities |
| production_route | Mineral preparation -> forming/drying/glazing/firing -> supplier dispatch -> freight/storage -> stall display/sale -> retained handover and responsible return/waste closure |
| market_state | New intact fired ceramic tableware; actual body/glaze, function and supplied components declared by g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of new fired ceramic tableware |
| How much | One fulfilled original delivery entitlement for one complete ceramic tableware article g |
| How well | Intact, originally accepted, declared ceramic configuration and intended use, with recorded original acceptance criteria |
| How long or cycle | Closed original cohort through original entitlement and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of new fired ceramic tableware |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and body/glaze/firing/food-contact configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Number of items | Item(s) | One Item(s) is one original entitlement fulfilled by a final qualified complete ceramic article; Q under c_output is not physical dispatch, ceramic article, refund or order count. |
| m_units | all inventory rows |  |  | Use c_normalize once; independently collect all native activities and actual net/gross mass. No fixed mass per unit or material density is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch ceramic articles carrying full upstream vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62445 narrower |
| recursive_input_rule | Internal returns preserve original IDs and vectors; no repeated retail recursion |
| upstream_dataset_requirement | Exact g/gate/hash and fixed upstream allocation evidence; actual applicable validated measurement records when mass adjustment applies |
| disclosure | g and body/glaze/firing/food-contact configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New finished fired ceramic tableware for serving food or drink: cups/mugs, plates, bowls and serving vessels, including earthenware, stoneware and porcelain, glazed or unglazed as actually declared, handed over intact at a staffed market stall. Configuration g identifies function, body composition, glaze/decoration, forming and firing route, actual dimensions and mass, intended food-contact use and any integral handle or supplied lid. Each delivered article is separately identified; a lid supplied as part of that article is included in its configuration. Eligibility spans brands, makers, sizes, colours and capacities; none is fixed to a single product case. Exclude unfired ware, ornamental-only ceramics, glass/plastic/metal tableware, electric cookware, used/refurbished goods, rental, loose lids/parts and on-stall manufacture, firing or repair. These require different material/state, energy, component or service methods. A multi-article dinner set is not one counted article: decompose genuine original entitlements to each declared article with no doubled set total; if this is not evidenced the set is outside this reference. Consumer travel, washing/use and disposal after retained delivery are outside the retail service; retailer cleaning, responsible returns and waste remain inside. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. Roofed market stalls and maker-operated stalls are eligible; the latter still separate manufacture and retail gates. UNSD includes ceramic household articles (3722) and market-stall trade. The Country Craft Market original documents functional ceramic ware at an actual stall; it does not establish food-contact conformity, body/glaze recipes or measured inventory of every admitted configuration. The Tomlins maker originals independently pair a declared ceramic tableware range with regular market sales; neither source establishes a specific transaction or quantitative performance for this methodology. | unsd-624; unsd-62445; country-craft; tomlins-market; tomlins-tableware |
| reference_gate | retail_service | One Item(s) means one fulfilled original commercial entitlement e to one complete ceramic article g, linked to exactly one final originally accepted article p retained after entitlement closure. Replacements fulfil the same e; extra free compensation articles carry burdens but do not add Q. Refund alone cancels neither original acceptance nor physical retention. One final article cannot fulfil two e; close a returned/rejected original entitlement unfulfilled before resale under a new e. Rejects, lost, unresolved or destroyed articles cannot fulfil e. Record original intactness, promised components, actual intended use and agreed acceptance; do not invent food-contact limits or compliance. Different functions, capacities, masses and lifetimes are not functionally equivalent merely because each is counted. |  |
| ceramic | goods; electricity; handling; ceramic_waste; ceramic_chain | Record body/glaze/decoration, fired state, intended food-contact use, actual dimensions and net mass for g. Supplier declarations and existing applicable conformity records must be specific to g; the market case alone is no compliance evidence. No routine migration or destructive test is presumed. If an actual commissioned test is needed, admit only an exact reviewed method/configuration/native-run contract with full source_gate resources and specimen ownership; destroyed specimens leave qualified Q, retain original goods burden once and enter the actual residue chain. Do not extrapolate specimen releases as retail releases. Record chips, cracks and breakage with original IDs and actual acceptance. A receiver may accept the complete recovered ceramic carrier (including its attached glaze) as one waste stream only under an exact acceptance contract. Ceramic fragments sharing that original carrier remain its measured mass; separated glaze, other materials, dust or cleaning residues need state/medium-specific child cards before completeness. Contained glaze constituents are not elementary emissions without directional release evidence under occurrence. Retire parent counted mass before child transfer; no whole-article-plus-shard double counting. Ordinary display does not require a new use-cycle experiment. A temporary display article stays stock with its accumulated resources. Permanent display removes its inherited vector once through T into K_display, owned by handling and allocated on target/all-user lifetime display-hours under capital, without a second goods-manufacture charge. Later disposal keeps residual responsibility; later sale of a used display asset is outside this new-goods scope and transfers only its reconciled residual vector. |  |
| packing | bag; board_waste; paper_waste; board_chain; paper_chain | For each actual kraft-bag ID/lot reconcile K_open+K_received+K_incoming=K_firstuse+K_unused_scrap+K_close_unused+K_unused_transfer using net material kg and mutually disjoint final destinations; K_bag=K_firstuse+K_unused_scrap is native consumed stock mass, including failed sales. First use means first dedication to this retail cohort, not every handling/reuse event; reused bags do not retrigger manufacture. Separate opening/incoming inherited vectors from new purchased manufacture and preserve residual vectors on unused closing/transferred stock; exact source factors are stratum-specific, never a fresh-manufacture factor for inherited/reused bags. Within-cohort reuse adds only actual extra handling/cleaning/resources once; record reuse cycles, deterioration and final waste independently. Source-contained original packaging is not merchant bag consumption. Weigh bag net tare separately from gross packed articles; ceramic net mass excludes all packaging. A kraft bag and its later waste are one physical lineage, not two material purchases. Other wrapping/padding material requires its own card before completion; no default packing occurrence. |  |
| gates | all inventory rows | Goods begin at raw-material extraction and include actual clay/mineral preparation, body mixing, forming, drying, glaze/decoration and every firing/re-firing, finishing, original supplied components and protective packaging, capital, emissions, losses and transport through supplier dispatch. Retail begins at that dispatch and includes freight, off-stall storage, setup/display/sale, payment, cleaning, returns and responsible waste. Boundaries meet without gaps or overlap, including maker-operated stalls. Opening and external transferred stocks retain original goods and accumulated vectors. Closed-cohort customer returns are internal movements, not new upstream purchases. Consumer use and washing are excluded; actual retailer cleaning resources remain included. |  |
| source_gate | source-linked cards | Admit a bounded goods/service source only with actual provider or owned-operation contract, configuration, entry/end gates, native output D>0, matching period full resource vector B and hash. B includes all setup/idle/failed activity, personnel, space, equipment manufacture/lifetime/maintenance/end-of-life, energy, water, actual materials/emissions and waste. Retain all-beneficiary drivers. Invoice value is not an activity model. Missing provider resources blocks completeness. A commissioned test, if actually needed, requires method/configuration/run-specific native output and full staff/instrument/space/energy/water/reagent/courier/residue accounting; never invent routine laboratory occurrence. |  |
| ownership | all inventory rows | Freight owns vehicle/driver/fuel and exact road components; storage owns off-stall space and included utilities; stall-space owns pitch/shelter and included lighting/cleaning; handling owns labour and display tools absent from stall-space. Payment owns its disjoint terminal/remote components. Body, attached glaze/decoration, integral handle and supplied lid included in the goods source are not separate purchased inputs. Original protective packaging belongs to goods. Additional retailer wrapping or cleaning material requires its own material/state card if absent from a verified service source; do not presume occurrence or use the kraft-bag card for another material. Electricity owns only separately metered retail electricity excluded from all service factors. Subsequent packaging and ceramic waste treatment each has one owner. Concurrent independent assets may coexist; the same physical component cannot have two owners. |  |
| occurrence | retail | Before closure audit actual utilities, packaging, display consumables, cleaning substances and releases by site, g, state and exposure history. Claim measured occurrence or a bounded absence only from an actual validated same-scope original measurement/method record: retain exact method/version, object/material/condition applicability, directional species/medium, native unit, time/exposure basis, instruments/calibration, sampling/conditioning, detection or quantification bounds and uncertainty. Adopt a cumulative bound once per matching nonoverlapping exposure; integrate a rate over its declared time basis once, with no repeated area/time factor. Unknown exchange is not zero. Stock/meter/ownership records can establish absence of a purchased activity but cannot establish absence of opposing material releases merely from unchanged net mass. No new experiment or routine laboratory occurrence is presumed. If these records are unavailable, condition-specific occurrence remains incomplete until an exact applicable validated method and actual evidence are available. Actual extra material, waste, emission or damaged/incomplete/component movement requires its own state-specific atomic card and protocol before complete data production. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new fired ceramic tableware | required | scope_gate | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of new fired ceramic tableware (`retail`)

#### Inputs

##### Product flows

###### New intact fired ceramic tableware article of g (`goods`)

Physical supplier receipts P/Q; one counted item is one complete ceramic article with original packaging source included. Require actual g-specific upstream source under gates/upstream.

- Selected flow: New intact fired ceramic tableware article of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: P / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Carried-over complete ceramic articles stock of g (`opening`)

Opening stock O/Q with original accumulated vector receipts; no new production factor. Damaged stock uses its actual recorded state and lineage, not this intact-stock card.

- Selected flow: Carried-over complete ceramic articles stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: O / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Externally transferred-in complete ceramic articles stock of g (`incoming`)

Externally transferred complete ceramic articles I/Q carry each original-ID goods and accumulated vectors, not new manufacture and not within-cohort customer returns. Damaged or incomplete-unit incoming stock needs state-specific cards before completeness.

- Selected flow: Externally transferred-in complete ceramic articles stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: I / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight carriage of ceramic articles consignments (`freight`)

Actual closed-tour payload activity A_target/Q under c_road, including returns; verified vector factor owns vehicle/driver/fuel and all empty/failed legs.

- Selected flow: Road freight carriage of ceramic articles consignments
- Flow property / unit: Transport performance / tkm
- Amount rule: A_target / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Off-stall ceramic articles storage space service (`storage`)

Actual occupied area-hours/Q at named storage gate, with bounded resource source, separate from stall.

- Selected flow: Off-stall ceramic articles storage space service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_storage / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Market pitch and shelter occupancy service (`stall`)

Actual stall area-hours/Q including setup, display and clearing; source owns its exact occupied components.

- Selected flow: Market pitch and shelter occupancy service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_stall / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Ceramic article display and retail handling labour service (`handling`)

Responsible person-hours/Q for inspection, configuration verification, display, sale and claims, with source-owned tools as specified by ownership.

- Selected flow: Ceramic article display and retail handling labour service
- Flow property / unit: Time / h
- Amount rule: H_handling / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Merchant payment-terminal operation service (`payment`)


Actual H_pay terminal hours per fulfilled entitlement. This bounded card uses the whole terminal-plus-remote V_payment/H_pay factor under c_services; zero-hour responsible absolute vectors remain explicit.

- Selected flow: Merchant payment-terminal operation service
- Flow property / unit: Time / h
- Amount rule: H_pay / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Metered low-voltage electricity (`electricity`)

Attributable separately metered electricity/Q only if explicitly excluded from all bounded service sources.

- Selected flow: Metered low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: E_electricity / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Uncoated kraft paper carrier bag (`bag`)

Actually consumed merchant-added bag net mass/Q including failed sales; absent by evidence if no such bags occur.

- Selected flow: Uncoated kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: K_bag / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packing`
- Sources: 

###### Treatment-chain service for recovered fired ceramic tableware waste (`ceramic_chain`)

One verified exact composite ceramic articles chain per unique first-entry kg/Q; composition/configuration and receiver contract fixed. Preserve partial/failed resources under c_waste; do not mechanically split a verified ceramic tableware waste carrier.

- Selected flow: Treatment-chain service for recovered fired ceramic tableware waste
- Flow property / unit: Mass / kg
- Amount rule: E_ceramic / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard (`board_chain`)

Removed ceramic article-box paperboard unique first-entry kg/Q with exact receiver chain; separate from ceramic article treatment.

- Selected flow: Treatment-chain service for discarded paperboard
- Flow property / unit: Mass / kg
- Amount rule: E_board / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded kraft paper (`paper_chain`)

Unique first-entry discarded kraft-bag kg/Q under c_waste, only if generated.

- Selected flow: Treatment-chain service for discarded kraft paper
- Flow property / unit: Mass / kg
- Amount rule: E_paper / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail of new fired ceramic tableware (`retail_service`)


One fulfilled original entitlement to one final accepted retained complete ceramic article of g under reference_gate/c_output. Replacement and free compensation movements remain in G/R and all burdens without extra Q.

- Selected flow: Goods-inclusive market-stall retail of new fired ceramic tableware
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Closing complete ceramic articles stock of g (`carry`)

C/Q with its exact original and accumulated vectors; closing stock is not Q and is disjoint from other transfers.

- Selected flow: Closing complete ceramic articles stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: C / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Transferred complete ceramic articles stock of g (`transfer`)

T/Q of other outgoing intact units, excluding closing C and customer G; retain original vectors. Actual damaged/component transfers require state-specific cards before completeness.

- Selected flow: Transferred complete ceramic articles stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: T / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

##### Waste flows

###### Discarded fired ceramic tableware waste carrier (`ceramic_waste`)


N_ceramic is net external handoff of actual discarded ceramic tableware carriers (intact article or recovered fragments of one original ID, actual state/composition recorded), measured gross dispatch minus same-gate receiver returns. Generation J_ceramic is separate, never reduced by returns. No treatment vector on the physical waste output.

- Selected flow: Discarded fired ceramic tableware waste carrier
- Flow property / unit: Mass / kg
- Amount rule: N_ceramic / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard ceramic article box (`board_waste`)


N_board is net external handoff of removed paperboard ceramic article boxes, gross dispatch minus same-gate receiver returns. Retained customer packaging is outside this waste; parent/child masses are disjoint. Generation J_board is separately recorded.

- Selected flow: Discarded paperboard ceramic article box
- Flow property / unit: Mass / kg
- Amount rule: N_board / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded kraft paper carrier bag (`paper_waste`)


N_paper is net external handoff of discarded kraft bags, gross dispatch minus same-gate receiver returns; retained customer bags are not waste. Generation J_paper is separately recorded.

- Selected flow: Discarded kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: N_paper / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule |
| --- | --- | --- |
| pool | all resource pools | Each component uses exactly one complete target-direct, gross-pool, evidenced already-residual or complete already-target-attributed vector path under c_target_resources; V_target denotes that same X_target, never native A. Gross B=R+sum complete Full+sum partial D; an already-residual R alone cannot certify original full coverage. Remove complete beneficiaries only with their full same-component vector and matching complete demand; partially direct beneficiaries remain with exactly measured covered same-component demand removed. No D/B burden ratio is a physical demand measure. Positive residual is shared by all remaining beneficiaries using that component fixed driver; preserve full idle/setup/failure and zero-native-activity absolute owner. Handling uses person-minutes, space/lighting occupied area-hours, local equipment occupied asset-hours. Remote components use capital component drivers and actual target event-component attribution under c_services; event labels alone do not establish homogeneity. Native A stays independently observed; use target V/A for positive A or responsible absolute V/Q for zero A, exclusively. Already attributed V is never shared or multiplied by a provider factor again. |
| goods_vector | goods; opening; incoming; carry; transfer | Let S_O, S_P and S_I be disjoint incoming original article IDs: opening stock, newly purchased supplier receipts (including replacement/compensation purchases), and external custody transfers. Do not repeat an earlier purchase in P when it is O or I; internal customer returns are not incoming identities. Let S_C and S_T be disjoint outgoing ID sets: closing stock and all other external stock transfers. Outgoing IDs originate in the incoming lineage; incoming and outgoing sets are not mutually disjoint. For each original ID u, M_u is original manufacture-through-supplier-dispatch vector counted once; H_u is inherited earlier-retail-custody vector explicitly excluding M_u and all current-period retail resources. P has H_u=0 unless a separate original historical-custody receipt proves otherwise. X_total is the current-period retail vector from other owned service/material cards only. Attribute its stock-retained portion X_u using the fixed direct/residual pool drivers. V_in=sum over S_O union S_P union S_I (M_u+H_u); V_out=sum over S_C union S_T (M_u+H_u+X_u); V_service=V_in+X_total-V_out. The remaining consumed/lost/compensation/genuinely fulfilled goods and their responsible resources remain in V_service; no avoided-production credit. Goods input factors contain M_u+H_u only, never X_total; service cards contain X_total only. Outgoing stock cards carry the actual M_u+H_u+X_u receipt once. The vector result is an accounting reconciliation, not an additional exchange. Separating an article retires the parent token and transfers its original vector once to nonoverlapping actual children by traceable original constituent vectors; partition direct original constituents/operations first and residual original components by the fixed upstream physical-usability hierarchy, not an arbitrary equal count split. Preserve parent responsibility if actual source/child partition evidence is unavailable; a new named reviewer-created method contract is not required. Do not retain both parent and child vectors. |
| upstream | goods | First subdivide actual preparation, forming, drying, glazing, firing and finishing by directly metered resources. Each firing batch retains all firing/cooling/idle/startup/re-firing resources and rejected loads. Separate kiln resource components before allocation. The fixed occupied setting-volume m3 times exposure hours h (m3*h), with identical setter/clearance geometry and actual load maps, applies to the batch common capacity/occupancy component. Apply it to a process-heat component only when actual body/glaze/load/thermal-cycle evidence establishes that component requirements representative of this same volume-time driver; equal external volume alone is insufficient. Otherwise use evidenced uniquely established usable component-native thermal requirements under c_target_resources, or the fixed c_upstream_value whole-residual-component economic branch only when no representative physical relationship can be established or used. Ordinary missing obtainable thermal parameters/meters remain a field gap and cannot select economics. For each applicable physical component include all products and rejected articles in that physical driver denominator, then charge rejected-article burdens to the qualified complete articles of their original g batch by their complete-article count at the common supplier-dispatch gate, with zero qualified output retained as a responsible absolute vector. An empty/failed batch retains responsible absolute vectors; never divide by zero or discard it. Kiln capital uses all-user actual lifetime firing-hours and refractory replacements are disjoint maintenance components under capital. Other shared forming/finishing pools use actual machine minutes, manual pools person-hours, storage space area-hours, retaining setup/idle under pool. Homogeneous same-material/function joint useful outputs at one gate use measured net mass at the same recorded state/period only with evidence that mass represents that component relationship; waste has no coproduct share and its generating stage owns treatment. Actual mining/mineral/chemical joint components follow direct subdivision, then a representative usable physical relationship under c_target_resources, otherwise mandatory c_upstream_value whole-pool economics across every useful beneficiary at the same gate. No future named stage-method development/approval contract or discretionary modeller method choice is required. Independently isolated useful heat/power uses actual delivered-MJ shares (electricity kWh*3.6; heat mass times delivered-minus-return enthalpy); all useful outputs and conversion losses retained at the plant boundary, no substitution or assumed efficiency. Preserve inherited vectors unchanged; do not reallocate them as new current input burdens. Do not infer dry body, fired yield, glaze composition, density or loss-on-ignition from generic constants. Any required wet/dry/composition conversion admits only actual applicable validated original method and measurement records with sampling estimator, conditioning, native basis, calibration and uncertainty. Missing stage/measurement evidence blocks completeness instead of inventing tests or factors. |
| capital | freight; storage; stall; handling; payment | For each physically distinct component c allocate its full manufacture/end-of-life vector K_c over total actual all-beneficiary lifetime use L_c, not available capacity. Before end of life use a documented evidence-based total-lifetime estimate including observed and forecast remaining use; record uncertainty, update each period and true-up cumulative shares at retirement so sum_j allocated K_cj=K_c. Do not amortize unused capacity away: full K_c and all idle/setup operating resources are distributed among actual beneficiaries by the fixed driver. Zero lifetime use assigns the full vector directly to the responsible service cohort. Drivers: vehicle lifetime all-user vehicle-km including empty km (freight alone owns vehicle capital, driver, fuel and maintenance); building/shelter/floor lifetime all-user occupied m2*h; each display stand/table/rack/terminal lifetime all-user occupied asset-h. A whole server including its internal parts uses measured all-user active CPU core-h; each distinct network router/switch uses measured all-user transmitted bytes; a distinct storage appliance uses measured all-user stored byte-h; a separately owned rack/facility uses occupied rack-position-h. These are separate component denominators, never summed across unlike units; whole-server and its included parts cannot both enter. For each component period use the same component-specific all-beneficiary driver to allocate full operating, idle/setup and maintenance vectors after direct assignments under pool. Link actual target event/processing intervals to each component driver before homogeneous event-pool aggregation; unexplained or unavailable drivers block source admission. Road infrastructure is a distinct freight-owned component for each actual travelled segment and lane allocation, including loaded and empty travel. Require a segment-specific original source contract with construction/end-of-life vector K_road, actual segment length and included layers/structures, service life and all-user lifetime vehicle-km L_road (all vehicle classes, not target-only traffic). Here target_vehicle_km and target equivalent-axle-km mean the complete tour vehicle use on the segment before any consignment allocation, not cargo tkm or a preallocated consignment share. Allocate K_road*target_vehicle_km/L_road, using observed traffic plus documented remaining-life forecasts and retirement true-up under this capital rule, with full unused capacity retained. Period maintenance has its own exact segment/work/period vector and actual segment/work causal-component separation under c_road_maintenance, with original physical equation, units, applicability domain, calibration and matched all-user observations; the load-related component uses actual applicable axle-equivalence evidence, not a new reviewer-created methodology contract; allocate its load-related component by target equivalent-axle-km/all-user same-period equivalent-axle-km under pool; allocate evidenced non-load common-service components by all-user actual segment vehicle-km as the candidate PCR convention. Do not invent a universal axle exponent, traffic share or road factor. Actual independently identified exclusive work uses its direct vector path first. Road construction and maintenance vectors enter freight B exactly once; source ownership must exclude road components already contained in another vehicle/carriage source. Missing original road inventory, causal-component evidence, applicable model/coefficients, all-user traffic or load data makes freight incomplete; an established applicable physical method cannot switch to economics because normal data are missing. |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | stock and accepted output | Primary foreground record | original article/component IDs; g/body/glaze/decoration/forming/firing/function/capacity/dimensions/supplied lid/lot; O/P/I/G/R/C/T/retired; count and net/gross kg; original entitlement e/article p/acceptance/closure; replacement/compensation; refunds versus physical returns; original vectors; state/location; actual fragment/component separation/movement; directional material exchanges ; S_O/S_P/S_I/S_C/S_T; M_u/H_u/X_total/X_u and mutually exclusive source evidence | Stock keeper checks each original ID for complete configuration, cracks/chips, condition and original acceptance evidence, weighing unpacked articles and gross consignments independently on calibrated scales. Link signed handover/physical return to e and original ID; record refunds separately. Apply c_output/c_stock/c_vector at every event; fragment/component movements never duplicate parent burdens. Held rejects remain stock in actual state. External incoming requires original-vector custody receipts. | Item(s); kg | Every receipt/dispatch/return/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_sources | retail | source boundaries and capital | Primary foreground record | provider/contract/g/gates/hash; B/D/unit; direct/residual drivers; all beneficiaries; component IDs; actual/forecast lifetime use/maintenance/retirement true-up; fixed stage allocation contract; remote component event-driver links; exact mass/composition method/review/hash when applicable ; kiln batch/loading map/each article setting volume with setter-clearance/exposure hours/rejects and empty batches/qualified outputs/re-firings; firing-hours/refractory components; original_B_reconstruction; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; actual_target_V; physical_usability_evidence; all_useful_outputs; same_gate_prices; twelve_month_values; stock_opening_production_dispatch_closing_transfer_vectors; dispatch_D;  kiln_resource_component; capacity_vs_thermal_scope; actual_body_glaze_load_cycle; representative_driver_evidence; actual_native_thermal_requirement;| Model owner verifies original supplier resource numerator/native denominator and every component gate under source_gate, upstream and capital; checks all-user lifetime, full capital conservation and unused-capacity allocation. Mass adjustment uses actual applicable validated original method and measurements under upstream; no presumed testing activity. Verify the fixed upstream firing allocation, measured loading geometry, all beneficiaries, reject burden and kiln capital; check existing food-contact-use evidence under ceramic without presuming migration testing.  Supplier/kiln owner supplies actual batch capacity versus thermal-component boundary and original loading/thermal-demand evidence for upstream; no generic material heat constant or automatic volume proxy. Supplier/source owner signs actual physical-usability and component-demand evidence, or required c_upstream_value twelve-month same-gate price/value records, all useful output destinations and source opening/production/actual-dispatch/closing/other-transfer vector reconciliation. Retain raw transaction quantities, prices, currency/reference-price conversion and uncertainty; no source stock burden is charged to dispatch twice. | native component/output units; currency; currency/output unit | Every provider/configuration/source-period change | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_freight | retail | road carriage | Primary foreground record | tour/vehicle/consignment/leg IDs; start/end; gross payload kg; loaded/empty km; fuel/resources; direct allocations; all beneficiary tkm; road segment/lane IDs and actual vehicle-km including empty travel; road construction source/hash/included components/lifetime; all-class lifetime traffic and remaining-use forecast; maintenance work/period vector; reviewed axle-equivalence method/units/coefficients; measured axle loads and target/all-user equivalent-axle-km; road ownership and inclusion flags; road_work_cause_component_split; actual_model_equation_domain_calibration; LEF_reference_axle; all_class_axle_group_load_counts; E_remaining; matched_direct_demand; remaining_vehicle_km; original_B_Full_D_R; | Logistics owner matches calibrated gross weighing to signed consignment, GPS/odometer and source B. Define closed tour before allocation and retain every return/failed/empty leg. Execute c_road; freight mass includes carried packaging, unlike ceramic article net mass. Logistics owner links GPS/odometer segment passage to actual road-provider original inventory and all-user traffic records. Verify lifetime driver/forecast and period maintenance method before road-source admission; retain calibrated axle-weight records or exact validated original load records, same-method all-user denominator and full uncertainty. Reconcile road component IDs against the carriage/vehicle source boundary; add each excluded road vector to tour B once, preserve already included vectors, and mark missing road evidence incomplete rather than zero.; Road-provider engineering owner supplies actual cause/component inventory split and calibrated axle/traffic/model/LEF records under c_road_maintenance, matching all classes, direction/lane/period with no duplicated lane factor; non-load common-service share is vehicle-km by PCR convention. No example factors are measured coefficients. | kg; km; tkm; vehicle-km; equivalent-axle-km | Every leg and consignment | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_activity | retail | space, labour, power and payment | Primary foreground record | site/component; occupied m2; start/end h; staff minutes; asset hours; meter kWh; typed authorization/capture/refund/failure IDs/counts; remote B/n; H_pay; V_terminal; component-driver-attributed B_e; n_e; V_remote; whole V_payment/H_pay; absolute zero-hour vectors; display-article ID/asset-or-stock owner/fate; calibrated circuit readings and other users; target_event_IDs; exact_target_component_vectors; all_beneficiary_drivers; complete_F; partial_D; Full; matched_covered_demand; remaining_d; zero_activity_owner; homogeneity_component_comparison; shared_uncertainty; | Operations owner logs every setup/idle/clearing/claims interval and measured area, using calibrated meter boundary readings. Payment owner obtains same-type event resource pools and counts, never fees. Resolve component ownership before pool/c_services and retain positive absence evidence for conditional power/payment. Construct the whole payment source for exactly the card H_pay cohort; include remote vectors once and retain absolute responsible vectors at H_pay=0. Preserve full component idle/setup resources and separate physical drivers before event aggregation. Apply ceramic to exclusive permanent display-asset versus temporary sale-stock ownership; no rated-power substitution for measured electricity.; Collect all actual target event component drivers and reconstruct V_remote under c_services; cell B_e/n_e remains diagnostic unless actual component homogeneity and target equality are evidenced. Provide matched covered-demand receipts for every partial direct component, retaining actual native activities separately. | m2*h; h; kWh | Every shift and event; meter at boundaries | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_packing | retail | merchant bag | Primary foreground record | bag material/lot; opening/received/used/discarded/closing; net tare kg; included source components ; K_open/K_received/K_incoming/K_firstuse/K_unused_scrap/K_close_unused/K_unused_transfer; original manufacture and inherited vectors; reuse cycles; separate bag tare and packed-article gross mass | Stall owner weighs actual uncoated kraft bags by calibrated scale and reconciles stock and usage, including failed sales. Record actual material identity; other polymers/laminations require their own card. Apply packing to disjoint consumed/unused/transferred destinations and reuse lineage per lot; never repeat manufacture for reuse. | kg | Every lot/shift and exception | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_waste | retail | waste generation and service-chain entry | Primary foreground record | waste/parent/child IDs; body-glaze composition and actual state; generation J; first entry E; gross dispatch/receiver returns; stage acceptance/completion; W_open/W_close; kg; treatment B/D; external transferred-in I; transformation T_in/T_out; parent retirement versus child mass; directional M_in/M_out species/medium/method/bounds; net handoff N; final residual responsibility; recovered ceramic-carrier acceptance; fragments/glaze/cleaning residues and actual releases | Waste owner separately weighs ceramic waste carriers, removed paperboard and kraft paper using calibrated scales and reconciles receiver records and stage gates. Retire parent counted mass before separated children enter; a verified complete recovered ceramic carrier needs no artificial splitting. Retain failed/partial treatment resources even at zero acceptance. Weigh every transformation/inward transfer independently and execute the complete c_waste equation; token retirement is not mass disappearance. Use exact actual validated condition-exchange records under occurrence; unknown exchange blocks completeness. Net handoff N differs from J and E. Require evidenced final treatment completion and all downstream resources under c_waste. Interim custody transfer reconciles site stock only and carries exact residual vectors and outstanding responsibility; it does not establish final fate or permit complete results. Keep the chain incomplete until final completion records are obtained; no unexplained closing stock. Apply ceramic to exclusive article/fragment/glaze ownership and actual releases; contained constituent mass is not an emission estimate. | kg | Every generation/dispatch/return/acceptance/completion | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | For each applicable shared source component, retain exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. For an already-residual source reconstruct original B_k as R_k plus all original complete Full_ik and partial D_ik vectors, with their complete component coverage and matched demand receipts; R_k alone cannot certify full closure. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. For this PCR current retail-service component reconstruction, X_target=X_gross is the pre-stock-carry vector included in X_total; independently observe the complete same-scope current-period native A. goods_vector/c_vector alone transfer X_u with outgoing original stock once after assembling X_total. Do not subtract that stock vector in a component source factor and again in V_out. A source already reported net of the same outgoing-stock carry is admitted only with exact disjoint carried component IDs and X_u receipts that reconstruct gross X_total=net vector+that carried vector before applying the single goods_vector subtraction; missing carry status or reconstruction is incomplete. Upstream goods component allocation likewise retains its production vector until c_upstream_value separates actual dispatch and stock; do not apply a retail-stock carry at that stage. Raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the stock/resource carry belongs exclusively to goods_vector/c_vector on the assembled current-period vector, not component sources or both paths. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_road_maintenance | freight | Road/source owner separates actual work components by engineering work records, pavement/structure condition and diagnosed distress cause, not an arbitrary burden percentage. Direct exclusive work is removed with its matching demand. For load-related remainder, retain the applicable original segment/pavement/vehicle/axle-type model and its native equation, coefficient source/version/hash, load/structure/terminal-condition applicability, calibration/validation and uncertainty. Where the applicable model uses load equivalency, calculate E_j=sum over actual passages and axle groups (n_axles*LEF_actual*segment_km); LEF is dimensionless relative to the declared reference axle, E has equivalent-axle-km. Use actual axle grouping, spacing and calibrated load records (vehicle plus payload) and matching pavement type/structure/serviceability; coefficients cannot be copied from an illustrative table or universal axle exponent. Apply the same method to ALL user classes in the same segment/lane/direction and period; V_load,j=R_load*E_remaining,j/sum_all_remaining E under pool. Do not multiply lane/direction proportions again after traffic has already been restricted. For separately evidenced non-load common-service work use V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km as this PCR usage-attribution convention; it is not a claim of equal pavement damage. Mixed load/non-load work requires an evidenced component inventory split, not the same entire vector under both drivers. Keep original resource B/Full/D/R closure and complete tour vehicle-use driver before cargo allocation; road V enters tour B once. Missing diagnosis, source equation/coefficients, traffic or calibration is actual evidence incompleteness; no newly invented test, coefficient or economic bypass. FHWA HCAS supports distinguishing capacity/load/distress responsibilities as cost guidance; the full-LCI vector split and non-load vehicle-km rule are authored candidate PCR policy. | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_output | retail_service | Q=sum 1 over fulfilled original entitlement IDs e linked to one finally accepted retained complete ceramic article p; Q>0. Replacements and free compensation retain all burdens and gross movement IDs without extra e. A genuinely separate new purchase requires a distinct final unit; refund alone changes neither physical R nor fulfilment. Record non-Q compensation outputs in the physical ledger. | entitlement_IDs; final_article_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; ceramic_waste | For each complete-unit parent ID reconcile O+P+I+R=G+C+T+retired; I is external stock, G/R are gross customer movements including replacements/compensation. A held reject remains C in actual state, not automatic loss. Retirement marks actual removal to waste/loss or separation, with destination evidence; it is not another physical outflow after the child transfer. When separated, reconcile each actual component count and measured mass independently, recording T_in/T_out and external material additions/releases; the same physical material cannot remain on the parent ledger. Complete-stock cards admit only intact complete declared g; damaged/incomplete stock, separate components require actual state-specific cards and original vector lineage before completeness. Retiring a token creates neither goods manufacture nor Q; on-stall reassembly/manufacture is excluded by scope_gate. Reconcile net ceramic article mass separately from packaging and freight gross mass; unknown movements or external exchanges remain incomplete. | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_upstream_value | goods | For each upstream economic component k, declare its separation gate/period, gross B_k or evidenced already-residual R_k and disjoint complete/partial direct vectors. Reconstruct gross closure as original B_k=R_k+sum original complete Full_ik+sum original partial D_ik; R alone does not evidence full coverage. Retain F only for complete same-component attribution with evidence that no part of that beneficiary remains in R; X_i=Full_ik for F. All other actual useful residual beneficiaries form J, including partially direct outputs; direct D_j within J is added once, not another whole output exclusion. The common residual is fixed to every j in J at that gate: v_j=q_j*p_j, s_j=v_j/sum_J v, X_j=D_j+R_k*s_j. Sum_F Full+sum_J X must reconstruct original B. Monetary shares do not purport to measure physical demand already covered by D and cannot authorize physical-driver subtraction. q_j is independently measured qualifying production in that output native unit, including closing stock and useful output retained internally for an actual function; p_j is its matching undistorted average same-gate price per native unit over the preceding twelve complete months, common currency and price basis. Compute p_j as the total evidenced comparable same-gate value over the window divided by its corresponding sold native quantity, after common-currency/reference-price-basis conversion; use evidenced representative same-function gate transactions for an internally retained or unsold output. Retain actual monthly quantities/values, currency conversion and evidence for the whole window; verify representative production conditions and remove documented brand, related-party or supply-constraint price distortions with evidenced same-function market values, never a modeller preferred quote. If representative comparable twelve-month gate values cannot be established, keep the affected pool incomplete; do not invent prices or silently use retail exit prices for intermediate outputs. No price of disposed waste, disposal fee, negative burden, omitted zero/negative-valued useful output or zero value denominator is permitted; classify actual destination and establish a defensible positive value for every useful output before completion, otherwise block that pool. Products with the same essential function are grouped before valuation; a homogeneous group splits its vector by measured same-state output mass, not consumer brand premium. Include all groups in one denominator, and add only disjoint direct post-separation operations. Quantify sensitivity to documented actual gate-price variability and the supported physical alternative where one exists; do not invent a physical coefficient solely for sensitivity. These sensitivity results do not replace the fixed baseline. Twelve-month valuation is this PCR fixed convention, not a period prescribed by the source. Supplier/source owner signs component scope, physical-usability decision, output destinations, values and all-member closure. Reconcile opening inherited vectors plus current production/direct operation vectors with disjoint dispatch, closing-stock and other-transfer vectors by original lot. A homogeneous lot split carries its original production share, not a new share based on moisture-changed mass. Production losses and their treatment remain in useful outputs once; later stock loss retains original-cohort responsibility. Only actual dispatch V_dispatch divided by its matching measured dispatched complete-article D is an admitted goods factor; never full-period X divided by dispatch while also carrying unsent stock. | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_vector | goods; opening; incoming; carry; transfer | Use mutually exclusive original M_u, historical H_u, current X_total and outgoing sets defined in goods_vector. V_in=sum over S_O union S_P union S_I (M_u+H_u); V_out=sum over S_C union S_T (M_u+H_u+X_u); V_service=V_in+X_total-V_out; result=V_service/Q. Physical P/Q, O/Q, I/Q use their own M_u+H_u factors; C/Q and T/Q transfer exact receipts only. Other inputs compose X_total and are not added again to the vector result. | S_O; S_P; S_I; S_C; S_T; M_u; H_u; X_total; X_u; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | Collect native activities A_i independently (units, h, m2*h, kWh, tkm or kg); a_i=A_i/Q is the card activity. Let V_i denote the attributable resource vector after pool allocation. For an exact source with native D_i>0 and matching resource B_i, V_i=A_i*(B_i/D_i) only if B_i/D_i is already the exact applicable factor; otherwise allocate component vectors first and use V_i/A_i for A_i>0. Already-attributed V_i contributes V_i/Q directly and is never multiplied by B_i/D_i again. Retain responsible V_i/Q when A_i=0. Card native totals are P,O,I,C,T units; A_target tkm; A_storage,A_stall m2*h; H_handling,H_pay h; E_electricity kWh; K_bag kg; E_ceramic,E_board,E_paper unique first-entry kg; N_ceramic,N_board,N_paper net external waste handoff kg. Q is fulfilled original entitlements. Convert g/1000 to kg, minutes/60 to h, kg*km/1000 to tkm; any required unit-to-kg factor must use actual matched net kg and unit count, never a default weight. | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum actual payload_kg*loaded_km/1000. Fix the closed tour and all beneficiaries before allocation. B is the vehicle/driver/fuel/maintenance/capital vector for every loaded/empty/idle leg; vehicle capital uses all-user vehicle-km under capital and enters B once. For each same-component pool apply pool/c_target_resources complete Full and partial D with matching covered load-distance; share R over all remaining same-component actual load-distance d, V_j=D_j+R*d_j/sum_J d. Native full A_target remains independent and unchanged, not the remaining allocation driver. With A_target>0 factor=V_target/A_target and resource contribution=factor*A_target/Q. Already-attributed vectors and responsible zero-loaded failed tours use V_target/Q directly; no full-B reallocation after direct subtraction. The card activity A_target/Q remains tkm, never a resource vector. Add the actual segment road construction and period-maintenance vectors specified by capital to this same tour B before direct/residual allocation, using actual target vehicle-km and contract-native equivalent-axle-km for every loaded/empty segment. These are infrastructure attribution drivers, distinct from cargo tkm A_target; never replace all-user road denominators with cargo tkm or apply a road vector twice. Record the exact road-included/road-excluded provider boundary; an already road-inclusive carriage source cannot receive another road charge. Unverified road source coverage or absent segment/traffic/method data blocks complete freight production. | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; component_ID; complete_F; partial_D; Full; matched_covered_load_distance; remaining_d; original_B_reconstruction; target_V;| A_target/Q and V_target/Q |  |
| c_services | storage; stall; handling; payment; electricity | A_storage and A_stall=sum occupied_m2*hours at separate gates; H_handling=sum person_hours; E_electricity is nonoverlapping attributable meter kWh; H_pay=sum occupied terminal hours for the exact target cohort. For each remote component first apply capital and pool using its own all-user driver. Retain every actual target authorization/capture/refund/failure event ID and its attributable component vectors under pool/c_target_resources; V_remote is their disjoint sum, excluding terminal/other-owned components. Keep all-user typed event-cell B_e and n_e for reconciliation. Only component-wise actual task/meter evidence proving complete per-event vector homogeneity including capital, idle/failed resources and shared uncertainty, with target component sum equal to target_count_e*(B_e/n_e), permits that identical expression of the already reconstructed V_remote; matching labels/provider/result alone do not admit an average factor. Do not add different physical drivers or duplicate component vectors when assembling B_e. V_payment=V_terminal+V_remote with disjoint ownership. For exact target H_pay>0 define the whole-payment factor f_payment=V_payment/H_pay; multiply f_payment*(H_pay/Q) once. This source factor includes both terminal and remote resources; do not append V_remote again. For H_pay=0 retain responsible V_payment/Q as an explicit absolute vector alongside zero native h; missing remote evidence is incomplete, not zero. Terminal lifetime and remote-component idle/setup remain fully assigned under capital. | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; actual_target_event_ids; target_component_vectors; all_beneficiary_component_drivers; component_homogeneity_proof; shared_uncertainty;| native_activities/Q and V_payment/Q |  |
| c_waste | ceramic_waste; board_waste; paper_waste; ceramic_chain; board_chain; paper_chain | For each physical stream s measure W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s. J is newly generated waste from goods, I is external transferred waste with inherited vectors, T_in/T_out are actual within-boundary transformation or separation transfers, and M_in/M_out are independently measured or exact-method bounded directional external mass exchanges with named species/medium and owner under occurrence; unknown terms are not zero. Parent retirement is a token event: if actual separation occurs, transfer parent mass once through T_out to nonoverlapping child T_in, never add child mass again to J. A verified ceramic tableware waste carrier needs no mechanical separation. Waste output cards are net external handoff N_s=gross_dispatch_s-receiver_returns_s, not generation J_s; returns never subtract from J. N includes actual repeated movements netted at the same handoff gate/period, whereas E_s is unique first chain-entry mass. The full-chain factor B/D applies once to E_s; redispatch/internal stages do not retrigger it. Additional failed/partial V_s/Q enters only with proof it is absent from the full-chain factor, even if accepted mass is zero. Record stage acceptance and final completion F with original IDs; complete treatment closure requires final W_close=0 across the responsible chain and evidenced final treatment completion of every chain. Interim custody handoff may reconcile site stock and must carry exact residual vectors and outstanding responsibility, but cannot establish final completion or erase responsibility. Outstanding stages or missing final fate keep the chain and data production incomplete until the final responsible receiver completion record is obtained. Outputs carry physical N_s/Q only, never a second treatment vector. | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | No concrete flow UUID is claimed. Reference Number of items and Units of items support are verified from retained official direct records; historical state100 is not a fresh remote-state claim. Before binding each actual flow obtain official direct response plus hash-bound receipt; verify exact object/state/configuration, direction/type, reference property/unit and elementary compartment if any. Match official Chinese names where supplied. Search hits or historical approvals do not bind identity. Until completed, all concrete card and reference-product flow identities remain explicitly unverified. | Official raw response and receipt, or unverified per-instance completion list |
| q_measure | all protocols | Retain named accountable recorder, calibrated instrument range/resolution, raw records, repeats and independent reconciliation. Propagate count/mass/time/source uncertainty and correlated allocation denominators to result; no invented tolerance. Reconcile discrepancies against actual measurement uncertainty, never force residuals to zero. | Signed logs, calibration, uncertainty and reconciliation records |
| q_complete | all sources | Cover full original cohort and responsible claims/waste closure, including setup/idle/failures. Record site/time/configuration fit, source hashes, allocation method contract and positive occurrence/absence evidence. Missing resources, upstream allocation, identity or actual releases stay explicit; candidate methodology is not a complete measured dataset. | Source and component ownership matrix; completeness register |

## 9. Validation Rules

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | Require actual stall transactions and g in scope_gate. Source case is evidence of an admitted route only. |
| v_reference | retail_service | Require Q>0, original eligible handover and entitlement closure, exactly one final complete ceramic article per e and at most one e per final unit. Replacement/free compensation remains in physical ledger and responsible burdens without extra Q. Reconcile parent tokens and physical children separately; held rejects are not waste removal. |
| v_resources | all inventory rows | Require complete source gates, fixed stage allocation and lifetime drivers, one owner per component, counted original vectors, actual waste stages and once-only normalization. Parent and child masses cannot both count. Missing data makes production incomplete, not zero or passing. |
| v_identity | all inventory rows | Complete official direct-read binding and bilingual identity checks before asserting verified flow identity; unbound methodology does not authorize fabricated UUIDs or complete TIDAS validation. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive ceramic articles market-stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Completed data production for exact g and admitted stall route |
| excluded_use | Bare retail margin; entire CPC leaf; ceramic articles lifetime equivalence; uncollected default dataset |
| required_metadata | g and body/glaze/firing/food-contact configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, cohort reconciliation and uncertainty; no publication approval |
| update_trigger | Configuration, route, provider, gate, method, occurrence or lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route inclusion; no quantitative factor |
| unsd-62445 | official_guidance | UNSD CPC 3.0, subclass 62445; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62445 | Ceramic household articles of class 3722 and narrower tableware class; no quantity factor |
| country-craft | handbook | Country Craft Market, Our Vendors, Gift Ceramics Stall 30; https://countrycraftmarket.org/ | Actual market-stall case of functional ceramic ware; no food-contact conformity or measured class quantities |
| tomlins-market | handbook | Louise Tomlins Ceramics, Stockists and Sales Events; https://www.louisetomlinsceramics.com/stockists-and-sales-events | Maker-declared regular market sales route; not event scheduling or measured inventory evidence |
| tomlins-tableware | handbook | Louise Tomlins Ceramics, featured tableware; https://www.louisetomlinsceramics.com/ | Maker range includes ceramic tumblers, bowls and serving vessels; no brand, size or pair-selling constraint adopted |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical relationships that can be established and used, then other relationship such as economic value when unavailable; actual price representativeness. Knowing a physical mechanism is not evidence of a usable allocation relationship. Full-LCI application and fixed branch choice are authored PCR policy. |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | Supports actual useful delivered-energy content allocation as an alternative for process heat; return enthalpy and all useful outputs required, no default efficiencies imported. This PCR fixes that existing separated energy-pool alternative and applies its share to the complete corresponding LCI vector as authored policy. |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA 1997 Federal Highway Cost Allocation Study, Executive Summary, Allocation of 2000 Federal Highway Program Costs. Cost responsibility source supports capacity/load/distress distinction, not a direct environmental-LCI allocation standard; candidate PCR operationalization explicit. |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA Traffic Monitoring Guide2022 AppendixF §§F.1–F.3: actual axle-group/load counts, applicable pavement-specific LEF, observed/forecast traffic and lane/direction matching. No illustrative coefficient or universal axle exponent adopted. |
