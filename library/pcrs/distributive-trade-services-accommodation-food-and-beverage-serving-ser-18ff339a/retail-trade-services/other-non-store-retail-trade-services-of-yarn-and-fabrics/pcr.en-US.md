---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-yarn-and-fabrics
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric

## 1. Scope and Applicability

This method is for a reusable retail class, not a measured shop case. Apply scope_gate and every projected boundary, allocation, collection and validation rule.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-yarn-and-fabrics |
| classification_refs | CPC 3.0 62431; narrower |
| covered_products | New finished uncoated woven apparel/craft fabric on bolts, manually measured and cut to customer length at a market stall for final consumers. Admit natural, regenerated and synthetic fibres and blends, colours, prints, widths and brands as separate configurations g: fibre composition, weave, finish, area density, usable width, supplier/lot and measurement condition. No fixed brand, width, colour, mass or piece length defines eligibility. |
| excluded_products | Exclude knitted, elastomeric stretch, coated/laminated, pile and technical protective fabrics, yarn, second-hand textiles, finished articles, and on-site sewing, dyeing, washing or printing. Their deformation, layer structure or manufacturing service needs a separate method. Exclude shop, internet/mail-order, vending and door-to-door transactions from this stall route; an indoor stall is not excluded merely because it is roofed. Admit upstream colouring/finishing as declared g, not foreground processing. Customer travel, sewing, use and ordinary post-consumer disposal are outside this retail service. |
| representative_product | Uncoated woven fabric cut from a bolt across brands and declared g |
| production_route | Fibre -> yarn -> weave -> finish -> supplier dispatch -> road/storage -> stall inspect/measure/cut -> accepted retained handover and claims closure |
| market_state | Finished dry uncoated fabric; measurements at declared relaxed state |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric |
| How much | 1 m2 finally retained usable fabric area of g |
| How well | Correct identity/composition/finish and accepted usable dimensions/defects; no unknown acceptance |
| How long or cycle | Closed original-piece cohort through responsible claims and waste treatment |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | configuration g and exact composition/weave/finish; supplier/lot and original piece IDs; full and usable dimensions and defects; measurement temperature/RH/relaxation criterion; sites/period/owners; acceptance and original-entitlement claims closure; mass/moisture and source B/D gates; stocks/returns/loss/transfer ownership; allocation drivers; actual identities and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Area | m2 | 1 m2 reference flow; Q under c_area is usable area at one declared g/condition; independent native activities and full-area stock are not Q. |
| m_units | all inventory rows |  |  | Normalize X_i/Q once. Convert cm to m by /100, mm to m by /1000, g to kg by /1000, kg*km to tkm by /1000 and minutes to h by /60. Area density in g/m2 converts actual matched area to kg by area*density/1000 only at same condition; never substitute label GSM or moisture regain for measurements. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Finished fabric goods with full upstream source through supplier dispatch |
| starting_condition_role | Goods-inclusive service handoff |
| product_classification_scope | CPC3.0 62431 narrower market-stall fabric class |
| recursive_input_rule | Same-cohort return carries original vectors; no new retail recursion |
| upstream_dataset_requirement | Actual g/source B/D/hash and fixed upstream allocation at exact gate |
| disclosure | configuration g and exact composition/weave/finish; supplier/lot and original piece IDs; full and usable dimensions and defects; measurement temperature/RH/relaxation criterion; sites/period/owners; acceptance and original-entitlement claims closure; mass/moisture and source B/D gates; stocks/returns/loss/transfer ownership; allocation drivers; actual identities and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New finished uncoated woven apparel/craft fabric on bolts, manually measured and cut to customer length at a market stall for final consumers. Admit natural, regenerated and synthetic fibres and blends, colours, prints, widths and brands as separate configurations g: fibre composition, weave, finish, area density, usable width, supplier/lot and measurement condition. No fixed brand, width, colour, mass or piece length defines eligibility. Exclude knitted, elastomeric stretch, coated/laminated, pile and technical protective fabrics, yarn, second-hand textiles, finished articles, and on-site sewing, dyeing, washing or printing. Their deformation, layer structure or manufacturing service needs a separate method. Exclude shop, internet/mail-order, vending and door-to-door transactions from this stall route; an indoor stall is not excluded merely because it is roofed. Admit upstream colouring/finishing as declared g, not foreground processing. Customer travel, sewing, use and ordinary post-consumer disposal are outside this retail service. UNSD establishes route and leaf; the Leicester case establishes an admitted fabric-stall route, not observed stock, transaction quantities or an industry factor. | unsd-624; unsd-62431; leicester-market |
| reference_gate | retail_service | The reference is retail fulfilment of 1 m2 of finally retained usable fabric of g at the declared relaxed condition. Before dispatch record each original customer entitlement e and its agreed usable area E_e, configuration and acceptance conditions. Each physical retained patch is assigned to at most one entitlement and counted only to the extent that it fulfils that entitlement. Replacement patches have their own IDs and replace only the failed/returned or otherwise unfulfilled part of e; retained old qualifying patches keep their assignment. Extra free compensation beyond the entitlement is recorded physically with its goods and service burdens, but does not increase Q and is not an outgoing stock-vector deduction. A distinct new order needs its own independently agreed entitlement before dispatch; compensation cannot be relabelled retrospectively. Refund alone without physical return or failure of original acceptance does not cancel qualified fulfilment. Failed/damaged/unresolved patches and destructive specimens do not enter Q. No functional equivalence is asserted across fibre, weave, finish, width or performance. |  |
| gates | goods; retail | Goods source includes fibre production, spinning, weaving, actual finishing/colouring, all production inputs/emissions, original bolt core and supplier packaging, capital and transport through supplier dispatch. Foreground starts at supplier dispatch and includes freight, off-stall storage, setup/display/cutting, payment, claims, losses and responsible waste chain through final treatment. Supplier and retail gates must meet without overlap. Opening stock carries original upstream plus accumulated retail vectors. Returns within the cohort are internal ledger movements, never a second purchased fabric input. |  |
| dimensions | goods; retail_service; carry; transfer | Before collection declare the g-specific relaxed measurement temperature/RH and documented repeat-measurement stability criterion, without a universal invented tolerance. On a level support without tensile load measure each segment along both edges and centre and record mean L and spread. Each segment is at most 100 m; longer bolts use nonoverlapping coordinate segments. At both ends and each width/selvedge/defect boundary record full outer edges and selvedge inner edges. Build the full envelope F and the selvedge-only excluded base envelope B in the same current (x,y) coordinates: B removes only selvedges and has not removed holes or other defects. Calculate A_base=sum deltaL*(w_base_left+w_base_right)/2. Map every unusable defect polygon D_k, clip each to B, take their geometric UNION U=union(B intersection D_k), then A_usable=A_base-area(U). Overlapping defects, defects outside B and selvedges are therefore deducted only once; already defect-net width must not be used in A_base. Keep full current area area(F), base area and usable area separately. Link each current patch to its original relaxed (x0,y0) polygon by recorded paired fiducials and one-to-one piecewise-linear triangulation; inverse-map new cuts to original coordinates, keep original-area tokens fixed, and invalidate missing/noninvertible geometry rather than rescale burden by current area. ISO22198 public scope supports relaxed dimensions and excludes coatings and defect determination; the geometry, conditioning criterion and defect/acceptance rules here are this PCR collection method, not full ISO compliance. | bsi-22198 |
| source_gate | source-linked cards | Every bounded source needs actual provider/owned-operation contract, configuration, native output D>0, same-period resource vector B, source hash and entry/end gate. Retain energy, water, materials, personnel time, instrument time, space, capital manufacture/lifetime/maintenance/end-of-life, actual emissions and waste treatment. B/D is not a price factor. Supplier evidence must cover all matching runs including failed and setup activity. Unmeasured coverage is incomplete, not zero. If an actual laboratory test is commissioned, its specific method/configuration/run pool has full staff/instrument/space/energy/water/reagent/courier/residue ownership; no fictitious routine test or undefined test item is required. |  |
| ownership | all inventory rows | Freight owns vehicle/driver/fuel/maintenance; storage owns off-stall space/energy/cleaning; stall-space owns occupied land/shelter/lighting/cleaning; handling owns staff and cutting/table/ruler/scissor assets excluding those included in stall-space; payment owns remote processing and merchant terminal only if not in handling. Metered local electricity is separate only when excluded from each source B. Merchant paper bag is separate only when absent from goods and services. Original core/wrap/box remain in goods source until actual removal; their waste treatment remains retail-owned unless proven included. Distinct independently owned space and staff may share time without duplication; one actual component cannot appear in two B vectors. |  |
| occurrence | retail | Before closure inventory each actual utility, packing component, cleaning substance and release by site and condition. Cards absent by signed inventory/meter/source coverage evidence may be not applicable; unknown is never zero. Additional material or emission requires its own precise atomic card and aligned projection before complete data production. No unexplained liquid discharge or combustion may be omitted because hand cutting itself uses no process water/fuel. Atmospheric moisture exchange is kept separate from fabric goods and upstream burden coordinates under c_moisture; do not infer two directional zeros from stable net mass. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric | required | scope_gate is fulfilled | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric (`retail`)

#### Inputs

##### Product flows

###### Finished uncoated woven fabric on original bolt (`goods`)

P_now is actual purchased current full relaxed fabric area at supplier dispatch, excluding core/pack mass; source includes core/pack upstream resources once. Each original/current patch and vector follows dimensions, c_stock, c_vector and fabric_vector; do not use original token area as the current card quantity.

- Selected flow: Finished uncoated woven fabric on original bolt
- Flow property / unit: Area / m2
- Amount rule: P_now/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fabric`
- Sources: 

###### Carried-over uncoated woven fabric stock (`opening`)

O_now is opening current full area of intact or saleable remnant fabric of g, with original patch polygon and full accumulated vector receipt. It is independent of O_tok; use patch-specific inherited V_j/A_now_j, no new production factor. Damaged stock follows actual fate, not this qualified stock identity.

- Selected flow: Carried-over uncoated woven fabric stock
- Flow property / unit: Area / m2
- Amount rule: O_now/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fabric`
- Sources: 

###### Road freight carriage service (`freight`)

Actual closed-tour carriage, A_freight payload tkm, includes outward/return/failed legs. Complete X_freight/A_freight follows c_road with vehicle and road component drivers under road_capital; directly attributed zero-loaded failure vectors remain explicit, without duplicate fuels/assets.

- Selected flow: Road freight carriage service
- Flow property / unit: Transport work / tkm
- Amount rule: A_freight/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_freight`
- Sources: 

###### Dry fabric storage-space occupation service (`storage`)

A_storage is actual named off-stall occupied area-hours; storage resources include their own lifetime/period drivers under capital and pool, with no overlap in stall custody.

- Selected flow: Dry fabric storage-space occupation service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_storage/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Market-stall space occupation service (`stall`)

A_stall is actual named stall occupied area-hours including setup/closure; shelter/floor component capital and maintenance use their own all-user occupied area-hours and idle rule.

- Selected flow: Market-stall space occupation service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Manual fabric measuring and cutting operation service (`handling`)

H_handling is responsible person-hours for inspection/measurement/cutting/setup/claims. Staff and separate table/scissor/ruler assets follow their distinct capital/operating drivers; source excludes elsewhere-owned space/electricity and preserves failed/idle work.

- Selected flow: Manual fabric measuring and cutting operation service
- Flow property / unit: Time / h
- Amount rule: H_handling/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Electronic retail-payment processing service (`payment`)

H_payment is actual terminal merchant-session reserved hours for the linked original workflow. The complete source factor F_payment=(X_terminal+X_remote)/H_payment includes all owned terminal and remote typed later/failed events under c_services/c_payment_components, once. Nonzero remote resources with zero H_payment remain incompatible/incomplete until an explicit reviewed native-event card exists; no fee factor or fabricated hours.

- Selected flow: Electronic retail-payment processing service
- Flow property / unit: Time / h
- Amount rule: H_payment/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Purchased low-voltage electricity (`electricity`)

K_electricity is actual metered attributable local kWh excluded from every bounded source B; retain supplier mix, meter gates and direct/residual ownership.

- Selected flow: Purchased low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: K_electricity/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Uncoated kraft paper carrying bag (`bag`)

M_bag is actual consumed net merchant-added uncoated kraft paper bag kg, including unsuccessful use; original supplier packaging is not a second bag input. Manufacture and responsible waste treatment have separate owners.

- Selected flow: Uncoated kraft paper carrying bag
- Flow property / unit: Mass / kg
- Amount rule: M_bag/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packing`
- Sources: 

###### Collection-to-final-treatment service for segregated uncoated woven fabric waste (`fabric_chain`)

E_fabric is unique first-entry current kg of actual uncoated woven fabric under the named carrier/receiver complete-chain contract. This service owns X_chain_s once under c_waste; include failure resources only when proven excluded from its factor, with E_s=0 direct resources explicit. Re-dispatch/returns/internal children do not multiply the complete chain.

- Selected flow: Collection-to-final-treatment service for segregated uncoated woven fabric waste
- Flow property / unit: Mass of first chain entry / kg
- Amount rule: E_fabric/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Collection-to-final-treatment service for segregated paperboard waste (`board_chain`)

E_board is unique first-entry current kg of actual paperboard under the named carrier/receiver complete-chain contract. This service owns X_chain_s once under c_waste; include failure resources only when proven excluded from its factor, with E_s=0 direct resources explicit. Re-dispatch/returns/internal children do not multiply the complete chain.

- Selected flow: Collection-to-final-treatment service for segregated paperboard waste
- Flow property / unit: Mass of first chain entry / kg
- Amount rule: E_board/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Collection-to-final-treatment service for segregated kraft paper waste (`paper_chain`)

E_paper is unique first-entry current kg of actual uncoated kraft paper under the named carrier/receiver complete-chain contract. This service owns X_chain_s once under c_waste; include failure resources only when proven excluded from its factor, with E_s=0 direct resources explicit. Re-dispatch/returns/internal children do not multiply the complete chain.

- Selected flow: Collection-to-final-treatment service for segregated kraft paper waste
- Flow property / unit: Mass of first chain entry / kg
- Amount rule: E_paper/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Collection-to-final-treatment service for segregated polyethylene film waste (`plastic_chain`)

E_plastic is unique first-entry current kg of actual polyethylene film under the named carrier/receiver complete-chain contract. This service owns X_chain_s once under c_waste; include failure resources only when proven excluded from its factor, with E_s=0 direct resources explicit. Re-dispatch/returns/internal children do not multiply the complete chain.

- Selected flow: Collection-to-final-treatment service for segregated polyethylene film waste
- Flow property / unit: Mass of first chain entry / kg
- Amount rule: E_plastic/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

##### Waste flows

##### Elementary flows

###### Water vapour removed from ambient air (`vapor_in`)

W_uptake is validated owned directional atmospheric water uptake across goods and pre-chain waste intervals under c_moisture. Air compartment; each actual substrate/history matched; U_s contributes once, not supplied process water or an original burden-coordinate increment.

- Selected flow: Water vapour removed from ambient air
- Flow property / unit: Mass / kg
- Amount rule: W_uptake/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_condition`
- Sources: 

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric (`retail_service`)

Accepted current usable area uniquely fulfilling original entitlement e, finally retained after claim closure under c_area/reference_gate. Selvedge, rejected patches and extra free compensation do not increase Q but their responsible goods/service burdens remain.

- Selected flow: Goods-inclusive market-stall retail of cut-to-length uncoated woven fabric
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fabric`
- Sources: 

###### Closing uncoated woven fabric stock (`carry`)

C_now is independently measured current full area of closing saleable stock/remnants, not C_tok. Every patch retains original geometry and vector and its current factor V_j/A_now_j; closing and other transfers are disjoint and neither is Q.

- Selected flow: Closing uncoated woven fabric stock
- Flow property / unit: Area / m2
- Amount rule: C_now/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fabric`
- Sources: 

###### Transferred uncoated woven fabric stock (`transfer`)

T_now is independently measured current full area of other outward saleable stock (supplier/intersite transfer), not T_tok and excluding closing stock/compensation. Each original patch carries its inherited plus incurred vector at exact current factor V_j/A_now_j; damaged waste is not intact stock.

- Selected flow: Transferred uncoated woven fabric stock
- Flow property / unit: Area / m2
- Amount rule: T_now/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fabric`
- Sources: 

##### Waste flows

###### Uncoated woven fabric cutting and reject waste (`fabric_waste`)

Mass-only external carrier: E_fabric unique first-entry current kg of actual uncoated woven fabric, separate from generation J_s and gross H_s/R_s. Reconcile directional water and transformations under c_waste; retire parent before children. Original goods loss remains in service; treatment belongs only to matching chain input.

- Selected flow: Uncoated woven fabric cutting and reject waste
- Flow property / unit: Mass / kg
- Amount rule: E_fabric/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Waste paperboard (`board_waste`)

Mass-only external carrier: E_board unique first-entry current kg of actual paperboard, separate from generation J_s and gross H_s/R_s. Reconcile directional water and transformations under c_waste; retire parent before children. Original goods loss remains in service; treatment belongs only to matching chain input.

- Selected flow: Waste paperboard
- Flow property / unit: Mass / kg
- Amount rule: E_board/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Waste uncoated kraft paper (`paper_waste`)

Mass-only external carrier: E_paper unique first-entry current kg of actual uncoated kraft paper, separate from generation J_s and gross H_s/R_s. Reconcile directional water and transformations under c_waste; retire parent before children. Original goods loss remains in service; treatment belongs only to matching chain input.

- Selected flow: Waste uncoated kraft paper
- Flow property / unit: Mass / kg
- Amount rule: E_paper/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Waste polyethylene film (`plastic_waste`)

Mass-only external carrier: E_plastic unique first-entry current kg of actual polyethylene film, separate from generation J_s and gross H_s/R_s. Reconcile directional water and transformations under c_waste; retire parent before children. Original goods loss remains in service; treatment belongs only to matching chain input.

- Selected flow: Waste polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: E_plastic/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

###### Water vapour released to ambient air (`vapor_out`)

W_release is validated owned directional water release to air across goods and pre-chain waste intervals under c_moisture. V_s contributes once; exclude actual downstream chain/laboratory-owned and provider-contained exchanges, separately from uptake and liquid drainage.

- Selected flow: Water vapour released to ambient air
- Flow property / unit: Mass / kg
- Amount rule: W_release/Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_condition`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | Each resource component takes exactly one path: direct X_target; residual X_target=D_target+(B-sum_all D_j)*d_target/sum_all d_j; or verified already-attributed X_target. B and all direct assignments cover the same named pool/period/all users; residual nonnegative, denominator positive. Use staff minutes for shared handling staff; occupied area-hours for storage/stall operation; actual instrument use seconds for instrument operating pools. Remote operating components follow c_payment_components, and every capital component follows capital or road_capital, not generic event counts. All unassigned idle/setup resource remains in B and receives the same stated residual driver over all users in that fixed period. If that denominator is zero, directly charge only a documented sole-responsible reserved cohort; shared zero-driver pools are incomplete until their full responsible pool is measured, never omitted or shifted opportunistically to a later period. For every component apply the covered/remaining demand scope of c_causal_source also to these fixed service/asset drivers: directly attributable resources remove only their corresponding measured same-component demand. Fully covered responsibility leaves the residual, partial coverage retains unmatched demand, and directly metered work still using separate shared base/capital keeps that separate driver. In the pool and c_payment_components formulas d means these remaining drivers, not all original events. Preserve original gross/direct receipts, all-beneficiary closure and the exact component/version; burden amount or cost share cannot stand for covered native demand. |  |
| fabric_vector | goods; opening; carry; transfer; retail_service | For each original received piece partition disjoint original-coordinate patches before dimensional changes. Incoming vector for a patch is original_piece_vector*patch_original_area/original_piece_full_area, never current wet mass, price or changed area. Preserve this vector through each measured coordinate transform. For each physical current input/output patch j with current area A_now_j>0, its matching factor is V_j/A_now_j, so (A_now_j/Q)*(V_j/A_now_j)=V_j/Q; use that patch-specific factor and exact gate, never a new average supplier factor. Zero-area remnants with nonzero burden remain a direct responsible loss vector, not division by zero. Closing and other transferred original patch sets are disjoint and carry original plus actually attributable incurred vectors. Saleable remnants count only against an eligible original entitlement. Free compensation retains burdens in the responsible service and is neither Q nor C/T. No avoided-production or recycling credit.   |  |
| upstream | goods | First subdivide fibre/spinning/weaving/finishing by actual routes and directly measured inputs. This candidate PCR permits a same-stage dry-mass driver m_dry=m_wet*(1-w) only for chemically/functionally comparable grades or saleable remnants with independently evidenced resource-throughput comparability at the common gate, not merely equal dry mass. Cotton lint/seed or other different-function fibre/material co-products are not automatically comparable: apply the usable physical mechanism or intrinsic-inapplicability economic branch below. All useful same-pool outputs participate; waste receives no denominator share and responsible production/treatment stays in production. GHG physical-causality principles inform this admission policy but do not establish an empirical universal textile or crop mass relation. Isolate independent heat/power generation as its complete owned pool; CHP follows only upstream_chp/c_upstream_chp fixed efficiency allocation and never enters fabric dry mass. A residual pool of chemically/functionally incomparable joint material outputs, including an inseparable mixed material-plus-useful-energy stage after documented failure of complete independent energy-source subdivision, uses upstream_economic only when q_joint_mechanism establishes that a usable physical allocation basis cannot be established or used. An additional physical mechanism uses a_causal_source/c_causal_source when usable; q_joint_mechanism routes intrinsically unusable attribution to fixed whole-pool economics and retains temporary missing physical evidence as incomplete, with no discretionary supplier method selection. Preserve original vectors/stock/loss responsibility by stage, never allocate all upstream by retail Q or invent yields. For every admitted upstream branch, not only economic or causal-source allocation, reconcile original stage output vectors before a dispatch factor: V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage with mutually exclusive original finished/WIP/other-transfer sets at matched actual gates/state/version. All causally assigned failed/rework/setup resources stay with the precommitted campaign and actual useful outputs/stocks; an all-zero useful campaign retains absolute responsibility rather than moving to a later selected success. D_dispatch_stage is independently measured actual native quantity of those same dispatched outputs, never the full production quantity or retail Q. Bind V_dispatch_stage/D_dispatch_stage only when positive; at the fabric dispatch interface it is actual full relaxed area of the same original pieces under dimensions, not later usable Q or changed token area. Missing original stock vectors cannot be estimated from current wet mass/area; all donor/receiver versions and later corrections remain linked. | ghg-product-2011; ghg-chp-2006 |
| upstream_chp | goods | For an isolated integrated CHP plant whose useful outputs are electricity and heat/steam, first subdivide independent product-specific generation and delivery operations. Fix the source-specific separate-production efficiency method for its inseparable common vector, using common fuel-energy convention and source period. Delivered electricity P=3.6*net_kWh MJ; heat H_i=m_i*(h_supply_i-h_return_i)/1000 MJ for kg and kJ/kg, using measured matched steam/water mass, temperature/pressure and actual return/feedwater reference enthalpy (no default reference). H=sum_all useful H_i and P include own use and all external recipients at the plant gate; vented heat and generation losses have no denominator product, but keep their resources/emissions in the numerator. Record source-specific separately produced heat efficiency eta_H and power efficiency eta_P from traceable plant engineering/test evidence, both >0 and <=1 on the same fuel basis, with technology/load/thermal-grade applicability and uncertainty. Never set eta_H=H/fuel and eta_P=P/fuel from the same CHP balance, which would erase the intended split; no example 80%/35% defaults. c_upstream_chp applies this one method to the complete residual inventory vector as PCR policy; the cited source prescribes GHG shares, not full LCI rules. All producer/receiver factors must carry the identical source method/version and gate; no duplicate export or avoided-grid/heat credit. | ghg-chp-2006 |
| upstream_economic | goods | A mixed material/useful-energy stage requires evidence that complete independent energy-source subdivision is infeasible; isolatable heat/electricity CHP must use upstream_chp/c_upstream_chp, without economic fallback. Multiply material units and MJ by their matching gate currency/native-unit values and sum only money. After subdivision and the applicable fixed physical methods, this branch is mandatory for the entire named residual joint pool when q_joint_mechanism establishes physical_allocation_unusable: physical relationships alone cannot be established OR USED as an allocation basis. This includes a documented nonlinear interaction or physically constrained joint output ratio for which no usable output-specific physical contribution can be determined, even though the total production mechanism is known. Nonlinearity alone is insufficient if a usable validated physical basis exists. No proprietary method choice or new mechanism-specific PCR development is required for this already fixed fallback. Ordinary missing meter/output/stock records, obtainable coefficients or validation for an otherwise usable basis are missing_field_evidence, not this gate; neither convenience nor a lower result permits switching. The signed source decision records the actual mechanism/constraint, attempted applicable physical bases and why those bases cannot represent contributions, separately from records still to be collected. Check significant brand-only premiums, constrained-supply and related-party price effects under the source hierarchy; use evidenced common-gate physical-grade-equivalent values without such effects, retaining actual third-party comparisons and any downstream-cost deductions. Arbitrary price corrections are forbidden; absent reliable gate valuation remains incomplete evidence, not a zero value. This PCR fixes economic allocation for that entire residual pool, including its target product and ALL other useful outputs; do not keep a physical target share and append an economic coproduct share. Use each output actual net quantity q_j and its same-stage-gate pre-further-processing unit value p_j, with common currency/base date and matched 12-month production-year quantity-weighted gate prices; calculate v_j=q_j*p_j, R=B_gross-sum_all D_j and X_j=D_j+R*v_j/sum_all v. D_j comprises disjoint separately measured product-specific operations; those operations do not remove the product from the remaining joint-production beneficiaries. Already residual R is not subtracted again, and already attributed X is used unchanged. Entire useful output production, including allocated finished stock, participates; stock keeps its exact vector for later release, with no repeat allocation. Separate unresolved work-in-progress and inherited opening stock with their actual vectors before closure; losses/waste receive no product value or credit, and their responsible production/treatment resources stay once in B. Every actual useful output has nonnegative measured common-gate quantity and a reliably evidenced nonnegative unit value. A confirmed useful output with reliable zero price stays in the complete output/stock register and has zero economic weight; only the complete total value must be positive when R>0. Unknown or not-yet-classified zero values require classification/valuation evidence, not omission. Negative-price disposal retains actual waste/treatment responsibility and is not useful-output credit or negative denominator; unresolved negative values remain incomplete rather than clamped. Disposal fees are not product values. R=0 needs no division; positive R with nonpositive/missing total value retains absolute responsibility and is incomplete; negative R or quantities require correction. X_target is the vector of the entire allocated production output, not a dispatch vector. Preserve unit/lot lineage: inherited opening-stock vectors and this period production vectors reconcile to the disjoint vectors actually released/dispatched, carried as closing stock and exported by other transfers. Allocate homogeneous new-output splits by their actual share of that produced output, or retain directly traced item/lot vectors; stock releases retain their original already-allocated vectors without reallocation. Production losses/waste and their treatment are already retained in the responsible useful-output X once; later stock losses keep their original vector with the responsible fulfilment/loss cohort, never an inventory-export credit or an extra production-loss term. Bind the dispatch factor only as V_actual_dispatch/actual_target_dispatch; never divide the full period X_target by the smaller dispatched quantity. Carry only that exact released vector once to the retail cohort. Require all-output/component reconciliation sum X=B, supplier/receiver transfer IDs and price-period sensitivity (each annual observed minimum/maximum gate unit price); sensitivity cannot replace this fixed base branch. No substitution credit. | ghg-product-2011 |
| a_causal_source | goods | After the expressly fixed product/stage methods and independent subdivision, use c_causal_source when primary mechanistic equations or controlled evidence establish a usable physical allocation basis: each actual beneficiary j has nonnegative same-component native demand d_total_kj determined from measured production inputs/outputs and the applicable operating state. An identifiable additive law d_total_kj=a_kj*q_j is one admitted form, with a_kj in component-native resource units/output-native unit; it is not a universal model or the only usable physical relationship. A nonlinear native-demand function is also usable when primary equations uniquely determine each beneficiary demand without an extra modeller-selected interaction/base split. A total nonlinear production law alone does not establish those individual demands. Independently measured U_k must reconcile to sum_all d_total_kj within the validated metering/model uncertainty, with all users, stocks and failures represented and no hidden interaction/base component. Coefficients or functions require identified primary equations, units, applicable conditions and independent validation; regression fit alone is insufficient. For additive coefficients not uniquely fixed by primary conservation, controlled independent variation must identify them; physically fixed-ratio outputs do not become identifiable through invented independent observations. Shared standby/setup/capital components use existing matching service/capacity rules where applicable. q_j is causal production demand with identifiable failures assigned to their responsible beneficiary, never waste as an extra product or the dispatch denominator. The comparable-material dry-mass method (upstream), isolated-CHP method (upstream_chp/c_upstream_chp), and existing asset/capacity rules (capital/road_capital) retain precedence wherever applicable. Distinguish intrinsically unusable physical attribution from missing measurements using q_joint_mechanism; a known production mechanism does not itself forbid the fixed economic fallback. | ghg-product-2011 |
| capital | storage; stall; handling; payment | For each separately identified asset a use its own manufacturing/end-of-life vector K_a and complete justified lifetime all-user driver L_a; target capital=K_a*d_a/L_a with L_a>0. Fix drivers by component: shelter and floor occupied m2*h; cutting table occupied m2*h; scissors cutting plus setup seconds; ruler measurement plus setup seconds; payment terminal reserved merchant-session seconds; compute server reserved core-seconds; data-centre rack/cooling infrastructure rack-unit-hours assigned to physical servers; network router/switch carried bytes through that identified device. These are distinct driver definitions, not selectable alternatives. Sum all users, all configurations and failed/setup uses in L_a; retain unused/idle lifetime capital in K_a rather than dropping a utilisation fraction. Maintenance/standby energy in a named period uses the same component driver across all period users after direct subdivision; idle follows pool including its zero-driver condition. Actual lifetime endpoints, replacement/maintenance inclusion and measured or justified lifetime totals and uncertainty are mandatory. Propagate rack shares to server/event users by their actual server reserved core-seconds, without adding the same cooling/energy twice. Whole-asset and included-part burdens cannot both be included.   |  |
| road_capital | freight | Vehicle manufacture/end-of-life uses actual total lifetime odometer km over all users, loaded and empty: K_vehicle*target_tour_km/L_vehicle_km. Vehicle period maintenance/standby/depot idle first enters the all-tour period pool, allocated by all-user tour km including empty km under pool; never omit parking/setup resources. For each actual road section s, construction/end-of-life uses total lifetime gross-vehicle-tonne-km of all traffic over that section; target driver sums actual vehicle gross mass in tonnes times section km on every loaded and empty leg, including vehicle tare and carried payload. Road maintenance uses the same all-traffic gross-vehicle-tonne-km within its actual period. Require road length/lifetime/traffic mass records or a justified source estimate and uncertainty, not payload tkm or assumed axle factors. These vehicle/road component shares enter tour B exactly once before c_road allocates freight service to payload beneficiaries.   |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fabric | retail | fabric identity, dimensions and stock | Primary foreground record | supplier/lot/g; original piece and (x0,y0) patch polygons; current (x,y) fiducials and invertible triangulation; original O_tok/P_tok/R_tok/G_tok/C_tok/T_tok/W_tok; current O_now/P_now/C_now/T_now and gross movements; selvedge-only B/full F; D_k polygons and clipped union U; wet/dry mass/moisture; entitlement e/E_e and unique fulfilment assignment; compensation; original vector receipts | Stock keeper records each gate and calibrated measurements, excluding core/pack tare. Before dispatch record actual original entitlement and agreed usable area; follow replacement assignments and physical/monetary returns separately. Trained measurer follows dimensions: full and selvedge-only widths, raw defect polygons, union clipping and original/current coordinate linkage; record declared condition, repeat spread and calibration. Calculate Q by c_area and reconcile original tokens/current physical areas separately under c_stock and c_vector. Collect lot-matched measured wet/dry mass with uncertainty, never assumed regain. | m; m2; kg | Each receipt/cut/dispatch/return/closure | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |
| cp_sources | retail | bounded goods and service sources | Primary foreground record | provider/contract/hash/g/gates; B/D and component IDs; actual all-user same-period direct/residual drivers; each asset K_a/L_a and lifetime endpoints; shelter/floor/table m2*h, scissors/ruler/terminal seconds, server core-seconds, rack-unit-hours, device bytes; vehicle lifetime odometer km; road lifetime/period gross-vehicle-tonne-km; inclusion/exclusion and idle ownership; exact source vector; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | Model owner verifies original supplier/owned-operation inventories against the exact native outputs and gates, builds a one-owner matrix, and applies source_gate/upstream/pool/capital/road_capital. Verify actual component-specific period and lifetime denominators, all beneficiaries, replacement/maintenance coverage and idle resources; never replace them with generic service hours or fees. Track source uncertainty and direct resource vectors when a recorded zero-activity failure cannot be represented by multiplication. | native source units | Each provider/configuration/period change | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |
| cp_upstream_joint | retail | goods | Joint material/CHP source raw record | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity; failed_independent_energy_subdivision_proof; mixed_stage_material_and_useful_energy_output_register; useful_energy_MJ_and_same_gate_currency_per_MJ; CHP_plant_gate_and_all_recipient_IDs; source_specific_separate_heat_power_efficiency_test; fuel_basis; actual_net_kWh; steam_water_kg; supply_return_temperature_pressure_enthalpy; heat_grade; actual_own_use_export; plant_energy_balance; included_asset_fuel_emission_IDs; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | Producer/CHP owner supplies independently complete component inventory, original metering/engineering tests and all own-use/export records per source gate/period. Retain original separate-production efficiency tests, applicable conditions and fuel basis; same-CHP heat/power divided by total fuel cannot masquerade as separate efficiencies. Meter net electricity, thermal mass and supply/return states; obtain enthalpies from identified thermodynamic tables and reconcile energy/losses. For incomparable materials retain mechanism/failed-physical-basis evidence, failed independent-energy-subdivision proof for a mixed stage, and every output same-gate annual measured quantity/price/currency/base date/stock vector, including each useful energy recipient in MJ and matching currency/MJ. Donor/receiver owners align method version/gate/all vectors; retain calibration, model uncertainty, price/efficiency sensitivities and sum X=B. | kg; kWh; MJ; kJ/kg; degree C; pressure unit; dimensionless efficiency; currency/native output | Each gate period and output/configuration change | Complete production period, matched price year and asset lifetime | Exact material/textile joint stage and isolated CHP plant through actual recipients | per reference flow | All original tests, metering/calibration, identical-method paired transfer and full-vector reconciliation |
| cp_causal_source | retail | goods | Physical-source measurements and allocation-route evidence record | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision | The named supplier process engineer provides the actual process/component diagram, primary physical equations and demand derivation with units, complete original input/output/meter data and calibration over the applicable operating envelope. Establish actual output-specific demand by mechanistic conservation and independent validation; where using the additive coefficient form, require unique mechanism identification or controlled identifying variation, not observational correlation alone. Record intrinsic joint-output/interaction constraints separately from merely missing measurements; route according to q_joint_mechanism. Source owner records every beneficiary and matched direct/covered demand, independent U_k, uncertainty fixed before acceptance, resource/stock vectors and sum X=B. Dataset author checks a_causal_source/c_causal_source with exact evidence hashes and records pass or the specific q_joint_mechanism failure for each row/source/component. Collect by actual run/configuration and reconcile the whole source period, all useful outputs, stock and failures. For an economic route the responsible finance/source custodian supplies all-output common-gate twelve-month quantities/prices, paired stock/transfer vectors and actual physical-grade third-party value comparisons, identifying any brand, supply constraint, related-party and documented downstream-cost adjustment. The dataset author checks reliable matched valuation and all-pool reconciliation under the fixed economic rule. No synthetic coefficient, default demand, arbitrary regression normalization or supplier-selected allocation factor. | component-native resource unit; output-native unit; resource-unit/output-unit; declared uncertainty units | Each actual run/configuration change and source-period closure | Complete original source period, controlled runs and independent validation | Exact original production-stage component and all actual recipients | per reference flow | Primary mechanism, identifiability derivation, raw interventions/independent validation, calibration and all-component reconciliation |
| cp_freight | retail | closed-tour carriage | Primary foreground record | closed tour/vehicle/driver/actual road sections; loaded/empty leg km and payload kg; vehicle tare/gross mass; all consignment IDs; direct B components; actual lifetime/all-user vehicle km and road gross-vehicle-tonne-km; period maintenance/depot idle; all payload beneficiaries; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version; A_remaining_target; A_remaining_all | Logistics owner reconciles signed payload weights, vehicle tare/gross mass, actual section/odometer/GPS traces, fuel/driver/maintenance and capital source receipts. Record all loaded/empty/failed legs and period idle before c_road/road_capital. Freight mass includes carried packaging; fabric net mass excludes it. Freeze same-period all-beneficiary denominators and validate lifetime vehicle/road drivers, no default road life or axle factor. | kg; km; tkm | Every tour/leg/consignment | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |
| cp_activity | retail | space/personnel/electricity/payment | Primary foreground record | site/g/date and fixed source period; occupied area/hours; personnel minutes; actual scissors/setup seconds, ruler/setup seconds, table m2*h; meter start/end kWh; terminal reserved merchant-session seconds; original workflow and typed later/failed event IDs; server reserved core-seconds; per-device bytes; rack-unit-hours; remote staff seconds; all-user period denominators; idle/setup ownership; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version | Operations owner records every setup/idle/work/claim interval and disjoint storage/stall custody. Calibrated submeters and component ownership exclude included electricity. Payment owner reconciles typed events to actual terminal session H_payment and remote component counters, obtains all-user same-period numerator/driver records and capital lifetime records, then calculates complete X_terminal+X_remote and F_payment under c_payment_components/c_services. Per-event traces or a documented matched sampling estimator with uncertainty must recover actual component counters; fees/event counts alone are insufficient. Retain zero-driver incompleteness under pool. | m2*h; h; kWh | Every shift and payment event, meter at boundaries | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |
| cp_packing | retail | merchant kraft paper bags | Primary foreground record | bag composition/lot/stock opening/receipts/closing/used/return/discard; net tare kg; source included component IDs | Stall owner weighs actual uncoated kraft bags using calibrated scale; sum used mass including unsuccessful sale usage; no default bag per transaction. Original supplier packaging is not a new bag input. Complete aggregation rule: Attributable net kg/Q per reference flow under c_normalize | kg | Each lot and shift, all exceptional events | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |
| cp_waste | retail | stream-specific generation and treatment | Primary foreground record | stream s/g/composition/state; parent-child transformation IDs and source/receiver gates; S_open_s/J_s/R_s/U_s/T_in_s/H_s/S_close_s/V_s/L_s/T_out_s/Z_s; unique first-entry E_s; actual stage acceptance/completion; wet mass and moisture; f_chain_s included component registry; X_failed_excluded_s proof | Waste owner weighs each actual stream on calibrated scales at generation, dispatch, receiver return, transformation and closure; records direct directional water under cp_condition and all liquid/other releases separately. At physical separation close the parent contribution and create child transfer IDs, not a second generation; reconcile the transformation mass equation. Receiver verifies unique first entry, all repeats/stages/fates and exact included failure resources. Compare excluded-failure component IDs against complete-chain source before adding any X_failed_excluded_s; unknown overlap means incomplete. | kg | Every generation/dispatch/return/stage and closure | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |
| cp_condition | retail | condition and directional moisture | Primary foreground record | material/g/waste stream and exact substrate/state; interval owner/gate; original dry mass; current wet mass; T/RH/time; directional coefficient/source units and matched geometry/history; U_s/V_s; water liquid and other transfer checks; test-specimen handover; source included/excluded exchange IDs | Quality owner logs calibrated actual condition/exposure intervals through goods and pre-chain waste custody. Validate both directional source coefficients against exact substrate/history; carry no fabric coefficient into paper/plastic or altered waste. Follow c_moisture integration with nonoverlapping intervals, bounds and correlation. Reconcile waste moisture to U_s/V_s and both directions to global W_uptake/W_release. Exclude laboratory-owned specimen intervals and downstream chain-owned exchange; net wet drift cannot establish zero directions. | kg; h; degree C; %RH | Continuous or validated interval logging through each custody gate | Entire original cohort, all claims and responsible waste closure | Actual named sites/provider gates for g | per reference flow | Named accountable owner; signed records/calibration/source hashes; independent reconciliation and uncertainty; positive occurrence/absence evidence, missing data explicit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_area | retail_service | For each original entitlement e compute the union of finally retained, accepted current usable patches assigned uniquely to e after original claim closure. Q_e=min(E_e,A_assigned_e); Q=sum Q_e and require Q>0. Map any part above E_e to compensation, retain its burdens but exclude its area from Q. Replacement plus qualifying old patches cannot exceed the same E_e; never count one patch twice. Gross dispatch/physical-return events and monetary refunds are separate ledgers. | E_e; accepted_patch_IDs; assigned_entitlement_IDs; A_base; U; original_claim_status; cp_fabric | Q |  |
| c_stock | goods; opening; carry; transfer; fabric_waste | Original-coordinate tokens use O_tok+P_tok+R_tok=G_tok+C_tok+T_tok+W_tok. G_tok/R_tok are gross customer movements and may repeat; C_tok is closing stock, T_tok all other external stock transfers, W_tok irreversibly lost/rejected original patches; C_tok and T_tok are disjoint. Independently measure current full-area sums O_now, P_now, C_now and T_now at their own declared gates, plus current gross dispatch/return areas. Tokens and current areas are distinct quantities and must never be substituted in this balance or burden allocation. Every current polygon carries its original token polygon and inherited vector. Record wet/dry mass, moisture and current usable area as additional independent ledgers; dimensional change follows measured coordinate mapping, not material creation. Finally retained physical patches include qualified fulfilment and compensation separately; only the former supplies Q. | O_tok; P_tok; R_tok; G_tok; C_tok; T_tok; W_tok; O_now; P_now; C_now; T_now; original_current_polygon_pairs; cp_fabric | reconciled_original_token_and_current_area_ledgers |  |
| c_vector | goods; opening; carry; transfer | V_service=V_opening+V_purchased+V_incurred-sum V_outgoing, with outgoing the disjoint original patch set C_tok union T_tok. V_incurred is exactly the uniquely owned resource vectors from other inventory inputs, not an extra exchange. V_outgoing retains original vectors plus incurred shares determined by the same component drivers; compensation/loss/failed-sale burdens remain in V_service. Divide V_service/Q once. Current input/output areas P_now/O_now/C_now/T_now are physical card quantities; use exact patch V_j/A_now_j factors under fabric_vector. Never treat original token area as current product output or add full input-average burdens again after calculating this net vector. | V_opening; V_purchased; V_incurred; V_outgoing; C_tok; T_tok; A_now_j; V_j; Q; cp_fabric; cp_sources | V_service/Q |  |
| c_upstream_chp | goods | Validate plant/output/efficiency evidence under upstream_chp. Per common component R=B_gross-sum_all D; fix s_H=(H/eta_H)/(H/eta_H+P/eta_P), s_P=1-s_H; X_heat_i=D_heat_i+R*s_H*H_i/H and X_power=D_power+R*s_P. H=0 assigns zero residual heat share without dividing H; P=0 assigns zero power share; both zero with positive R retains documented absolute responsibility and incompleteness, never invented energy. R=0 needs no allocation; negative R/energy or missing efficiencies need correction/evidence, never a method switch. The CHP pool includes all upstream feed/fuel, plant assets/maintenance, operations/emissions and losses once; allocate heat/power first, then each product measured MJ among all own-use/export recipients. Own-use energy enters the actual textile stage only; exports retain their vectors. Never allocate the whole plant again. Already allocated vectors are used unchanged. Require component sum X=B and matched producer/receiver quantities/factors, then bind textile output per its actual native stage-gate unit once. | P; H_i; eta_H; eta_P; gross_B; direct_D; all_recipients; cp_upstream_joint | X_heat_i; X_power; source_energy_vectors | ghg-chp-2006 |
| c_upstream_economic | goods | Only the incomparable joint material or nonseparable mixed-material/useful-energy stage passing upstream_economic uses its fixed v_j, R and X_j allocation and complete output/stock reconciliation, then binds the target vector per actual native stage output. Never use this branch for the applicable comparable dry-material method or a usable physical allocation basis, or append it to the same isolated CHP pool. | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity; cp_upstream_joint; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | allocated_stage_product_vectors | ghg-product-2011 |
| c_causal_source | goods | For each admitted k and source mode, keep complete-direct vectors Full_kj and partial-direct D_kj distinct. Gross mode R_k=B_k-sum_all Full_kj-sum_all D_kj; already-residual mode uses recorded R_k unchanged, while retaining the original same-component gross/direct receipts and reconstructing original B_k=R_k+sum_all original Full_kj+sum_all original D_kj with their original all-beneficiary coverage and matched covered native demands. Missing original complete coverage cannot establish full-vector closure from R_k alone; retain R_k and its responsibility but keep the dependent source incomplete, without subtracting those direct terms again; already-attributed mode uses X_kj unchanged and bypasses all sharing. B_k, Full_kj, D_kj, U_k and every d_kj must cover the same physical resource component, meter/process boundary, period and all users. A D_kj burden amount, money value or its fraction of B_k cannot establish covered native demand. Remove only directly measured or mechanistically evidenced same-component covered demand from d_total_kj: d_remaining_kj=d_total_kj-d_covered_kj. Fully covered responsibility has no residual demand; direct work on another component removes none. For remaining beneficiaries J, X_kj=D_kj+R_k*d_remaining_kj/sum_J d_remaining_kj; fully covered beneficiaries receive Full_kj only. Require nonnegative coefficients, quantities, demand and residual, complete all-beneficiary coverage and componentwise sum_all X_kj=B_k. R_k=0 needs no division; positive R_k with zero/unknown remaining demand retains absolute ownership and is incomplete. Never add incompatible driver units across components or use one component coefficient for all other inventory flows. Stocks and dispatch carry their actually assigned vectors under the existing source/stock rules; only the actual dispatch vector divides its matching native dispatch quantity. Parameter uncertainty is propagated through attribution, not replaced with a freely chosen share. Failure to establish usable physical demand goes to q_joint_mechanism: intrinsic allocation unusability takes the fixed economic branch; temporary missing measurements remain incomplete. Do not manufacture a physical share from an arbitrary nonlinear decomposition. | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision; cp_causal_source; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | component_target_vectors; actual_dispatch_vector | ghg-product-2011 |
| c_normalize | all inventory rows | Each card numerator is an independently collected native quantity N_i, divided by Q once; resource attribution uses pool without changing the physical unit. For goods/current-stock cards N_i is P_now/O_now/C_now/T_now under c_stock and each patch carries its own vector factor under fabric_vector. A_freight is native tkm under c_road; A_storage/A_stall are native m2*h; H_handling/H_payment native h under c_services. K_electricity is metered attributable kWh excluded from other source B; M_bag is actual consumed net uncoated kraft paper bag kg including unsuccessful sale use. E_fabric/E_board/E_paper/E_plastic are unique first-chain-entry kg for their respective actual streams under c_waste; each same E symbol appears once as mass-only waste output and once as the separate resource-owning chain-service activity, never two treatment vectors. W_uptake/W_release are owned directional kg under c_moisture. Complete matching source vectors per native quantity, including F_payment, multiply the physical activity only once. Reference output is 1 m2 of qualified entitlement fulfilment; revenue, order count, kg and linear metres cannot replace Q. | P_now; O_now; C_now; T_now; A_freight; A_storage; A_stall; H_handling; H_payment; K_electricity; M_bag; E_fabric; E_board; E_paper; E_plastic; W_uptake; W_release; source_vectors; Q; cp_fabric; cp_activity; cp_packing; cp_sources | N_i/Q |  |
| c_road | freight | A_freight=sum payload_kg*loaded_km/1000 in tkm for actual outward/return consignments. Define each closed tour start/end, every beneficiary payload and loaded leg. B includes actual loaded/empty travel, driver/fuel/idling and vehicle/road capital and maintenance under road_capital; each component has one owner. R=B-sum_all Direct_j; X_freight=Direct_target+R*A_remaining,target/sum_all A_remaining,j, using only same-component remaining cargo work after direct-covered scopes. Full native A_freight remains independently measured for its target factor; it is not A_remaining. For A_freight>0 its complete matching factor is X_freight/A_freight and card A_freight/Q gives X_freight/Q once. Already-attributed X_freight bypasses reallocation. A responsible zero-loaded failed tour carries direct X_freight/Q and must not be hidden by multiplying zero activity. All closed-tour beneficiaries are fixed from actual logs, including for empty legs; do not reallocate full B after direct subtraction. | payload_kg; loaded_km; B; Direct_j; A_j; vehicle_km; road_gross_tonne_km; lifetime_all_user_drivers; Q; cp_freight; cp_sources; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version; A_remaining_target; A_remaining_all | A_freight/Q and X_freight/Q |  |
| c_services | storage; stall; handling; payment | A_storage=sum actual off-stall occupied_m2*hours; A_stall=sum actual stall occupied_m2*hours with disjoint custody gates. H_handling=sum attributable person-hours; separately collect each asset driver under capital, not person-time as a substitute. H_payment is measured target terminal merchant-session reserved hours linked to the original payment workflow and its later authorization/capture/refund/failure events. X_payment=X_terminal+X_remote, with all components and later/failed events under c_payment_components and no overlap with handling/space/electricity. For H_payment>0 define complete factor F_payment=X_payment/H_payment; the single payment card H_payment/Q therefore carries exactly F_payment*H_payment/Q=X_payment/Q, including remote resources once. A payment workflow with nonzero remote resources but H_payment=0 is incompatible with this hour source and stays incomplete until an explicit separately reviewed native-event card is supplied; never invent terminal hours or drop remote resources. Fees and transaction value are not activities. For storage, stall and handling independently collect target_native_A in the defined native area-hours or person-hours, assemble complete target_source_X from pool/capital and use only target_source_X/target_native_A for that same target activity. The provider-wide B/D average cannot replace an already physically attributed target vector. Positive target resource with zero native activity retains absolute causal ownership and is incomplete for that scalar service factor; do not fabricate hours. | occupied_m2; custody_hours; person_hours; terminal_reserved_hours; typed_event_IDs; X_terminal; X_remote; Q; cp_activity; cp_sources; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version | A_storage/Q; A_stall/Q; H_handling/Q; H_payment/Q; F_payment |  |
| c_waste | fabric_waste; board_waste; paper_waste; plastic_waste; fabric_chain; board_chain; paper_chain; plastic_chain | For each composition/state-specific stream s and retail waste-custody interval, reconcile S_open_s+J_s+R_s+U_s+T_in_s=H_s+S_close_s+V_s+L_s+T_out_s+Z_s in measured current kg. J_s is newly generated external-to-waste-custody material, R_s gross receiver returns, H_s gross dispatches (including repeats), U_s/V_s measured directional atmospheric water uptake/release, L_s separately measured liquid drainage, Z_s other separately identified external releases, and T_in_s/T_out_s internal transformation transfers. Every transformation is its own measured ledger node: parent-to-node and node-to-child transfers each have one identical mass on the two ends of that edge; transformation water/liquid/other exchange belongs only to that node and is excluded from parent/child custody intervals. Thus internal edge transfers cancel globally even when parent and child wet masses differ. Record actual occurrence or supported absence for every term; nonzero L_s/Z_s requires its own precise atomic exchange and supported treatment/source coverage before completion. For each physical separation retire the parent contribution before entering child T_in_s; at the transformation gate parent wet mass plus measured water/other inputs equals sum child wet masses plus measured liquid/vapour/other releases. Child transfer is not again J_s; internal T terms cancel only across matching parent-child IDs, with original burden lineage retained. No forced breakup of a valid complete composite carrier. E_s is the sum of unique first-entry current masses at the named retail-to-chain boundary, distinct from J_s, H_s, R_s, stage acceptance and final treatment. Repeat dispatch/return and children generated inside an already owned complete chain do not create a second E_s. The waste output carries E_s/Q mass only. The matching chain-service owns the complete vector X_chain_s=E_s*f_chain_s+X_failed_excluded_s; add X_failed_excluded_s only for specifically identified failure/partial-stage components demonstrably excluded from f_chain_s, never those already included. When E_s>0 its complete source factor is X_chain_s/E_s; a responsible E_s=0 attempted chain retains the explicit directly attributed X_failed_excluded_s/Q instead of a zero-mass multiplier. Source-owned downstream transformations and moisture belong only to that chain, not a second retail release. | S_open_s; J_s; R_s; U_s; T_in_s; H_s; S_close_s; V_s; L_s; T_out_s; Z_s; E_s; f_chain_s; X_failed_excluded_s; parent_child_IDs; component_ownership; Q; cp_waste; cp_condition; cp_sources | E_s/Q; reconciled_current_mass_ledgers; X_chain_s/Q |  |
| c_moisture | vapor_out; vapor_in | For each retailer-owned goods or pre-chain waste-custody material interval use validated directional water-transfer coefficients matched to actual substrate/composition/finish, state, geometry, temperature/RH and exposure history. Never apply a fabric coefficient to paper/plastic or an altered waste substrate without exact validation. A cumulative kg per kg original dry substrate for an exact matched history is already integrated: multiply once by tracked original dry mass. A rate kg/(kg dry substrate*h) instead integrates over nonoverlapping matched exposure hours then multiplies original dry mass. Set W_uptake=sum owned directional uptake kg and W_release=sum owned directional release kg; cards carry W_uptake/Q and W_release/Q once, with waste interval contributions explicitly linked as U_s/V_s in c_waste. Propagate bounds and correlation; unmatched conditions or missing directional evidence remain incomplete. Net wet-mass drift only checks the difference after all transfers and cannot establish either directional zero. Dedicated fabric/waste-air exchanges must be excluded from storage/stall/provider B if shown on these cards. Actual test-specimen exchanges after laboratory handover belong only to the full laboratory source; exclude those specimen intervals from retail coefficient extrapolation. Chain-owned downstream intervals are excluded from these retail totals. | directional_coefficients; original_dry_substrate_mass; exposure_hours; substrate_condition_history; interval_owner; U_s; V_s; Q; cp_condition; cp_waste | W_uptake/Q; W_release/Q |  |
| c_payment_components | payment | For each named source period and typed event e retain all-user event IDs, direct resource vectors, measured reserved server core-seconds, per-device carried bytes, and operating staff seconds. Subdivide directly attributable resources first. Server operating energy/maintenance and server capital use actual event reserved core-seconds over all events/users; router/switch energy/maintenance and capital use actual per-device bytes over all events/users; rack/cooling components first allocate by server rack-unit-hours then server reserved core-seconds; remote operating staff uses measured staff seconds. For each residual component B_a-sum D_a,j, apply its fixed driver d_a,target/sum_all d_a,j; all unassigned idle/failed/setup resources remain in B_a under pool. Capital amounts first follow their own full-lifetime K_a/L_a from capital, never event count or fee. X_remote is the sum of these uniquely attributed target-event component vectors. X_terminal covers terminal capital/maintenance/standby by reserved session seconds under capital, plus actual terminal operation resources excluded from other cards. Reconcile X_terminal+X_remote to the complete payment ownership matrix before forming F_payment; event counts are reconciliation counts only, not a selectable resource-allocation driver. | event_IDs; component_direct_vectors; reserved_core_seconds; device_bytes; rack_unit_hours; staff_seconds; terminal_session_seconds; K_a; L_a; B_a; all_user_d_a; cp_activity; cp_sources; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version | X_terminal; X_remote |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | No concrete flow UUID is claimed; historical official Area property and m2 unit-group support are verified, without a fresh remote-state claim. Before binding each actual g/provider/flow obtain official direct-read record and hash-bound receipt; verify object/state, product/waste/elementary direction, reference property/unit and air compartment. Search hits are insufficient. Missing identity stays explicit and blocks binding, never forces a near match. | Official raw response and receipt or explicit unverified per-instance list |
| q_measure | cp_fabric; cp_condition | Retain calibrations, instrument range/resolution, repeats and raw dimensional geometry, condition history and acceptance owner. Propagate correlated length/width/defect/moisture uncertainty to Q and result; discrepancy outside measured uncertainty stays unresolved, no invented tolerance. Verify defect UNION clipping, original/current one-to-one coordinate maps, entitlement/compensation partition and distinct native card numerators; no duplicate defect deduction or current-area burden reallocation. | Calibration certificates, dimension maps, condition logs and uncertainty calculation |
| q_coverage | all sources | Cover whole cohort including setup/idle, returns, failed delivery and waste closure; sources match site, configuration and period. Record source age and sensitivity rather than extrapolate a market case as data. Missing actual utilities, provider resources or directional-transfer evidence means incomplete production. | Ownership matrix, source B/D/hash ledger, occurrence and absence evidence |
| q_joint_mechanism | goods | For each row_id goods/source version/component/gate-period record all output identities/functions/quantities/native units/destinations, absolute B/direct/stock/loss vectors and the applicable fixed physical rule. Supplier process engineer provides the actual mechanistic constraint and primary equation/validation evidence; source custodian provides raw meter/output/stock/price and donor/receiver records; dataset author applies this PCR hierarchy and signs one evidence-bound decision. Use physical_basis_usable when a named fixed method or a_causal_source determines actual contributions; missing inputs for that basis are missing_field_evidence, with exact field/owner/collection requirement and no discretionary economic switch. Use physical_allocation_unusable when documented joint interaction, fixed co-production constraints or incompatible functions make a representative output-specific physical basis unavailable, rather than merely unmeasured. Then execute upstream_economic for ALL useful outputs of the entire residual pool with its fixed gate values, direct-component, stock/dispatch and denominator rules; knowledge of a total physical mechanism does not block this route. No additional PCR-method amendment is required for this case. If the evidence cannot distinguish unusability from temporary missing data, record allocation_basis_unresolved and the exact missing engineer/custodian evidence; retain absolute vectors and incomplete dependent results until the existing branch decision is evidenced. Completion requires recorded route/evidence hashes, all-beneficiary/vector reconciliation, reliable prices when economic, original gross reconstruction for residual sources and dispatch-stock lineage. A supplier explanation without raw records, or an arbitrary nonlinear interaction coefficient, cannot pass. | cp_causal_source; ghg-product-2011 |

## 9. Validation Rules

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | Require actual market-stall route, g and all gates. Source cases are not measured foreground data and do not authorize excluded routes. |
| v_reference | retail_service | Require positive Q and original-entitlement closure, full versus usable area distinction, original patch identity, accepted retained area and no double count of returns/replacements/remnants. |
| v_resources | all inventory rows | Require one owner per actual component, complete B/D and fixed all-beneficiary allocation, stock vector receipts, all actual waste stages and treatment charged once. No physical parent plus separated children double count. Missing data or unsupported method is incomplete, not passing or zero. Verify each fixed period/lifetime capital driver, idle ownership, full F_payment, gross waste versus unique E_s and moisture/transformation closure; add failed resources only on demonstrated source exclusion. |
| v_identity | all inventory rows | Unbound candidate names cannot be advertised as official flow validation. Complete direct-read identity and bilingual name verification before actual binding, and resolve quantitative/source gaps before claiming a complete dataset. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive market-stall fabric supply methodology |
| downstream_use | secondary_dataset; background_dataset only after complete data production |
| allowed_use | Specified g and actual admitted route with all resources and uncertainty |
| excluded_use | No fabric functional equivalence, whole-leaf coverage, official UUID validation or consumer-use footprint claim |
| required_metadata | configuration g and exact composition/weave/finish; supplier/lot and original piece IDs; full and usable dimensions and defects; measurement temperature/RH/relaxation criterion; sites/period/owners; acceptance and original-entitlement claims closure; mass/moisture and source B/D gates; stocks/returns/loss/transfer ownership; allocation drivers; actual identities and uncertainty |
| required_quality_disclosure | Actual data completeness, source boundaries and hashes, unresolved identities and uncertainty |
| update_trigger | Change of g, route, measurement state, supplier, source allocation, stock ownership or service coverage |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | CPC3.0 market-stall route only; no activity factors |
| unsd-62431 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62431 | CPC3.0 fabric leaf scope; narrower relation |
| leicester-market | official_guidance | https://www.leicester.gov.uk/business-and-licences/business-start-and-growth-leicester/trading-leicester-market | Council admitted fabric-stall case; no universal fibre configuration, cutting method or LCI |
| bsi-22198 | standard | BS ISO 22198:2006 public scope; https://knowledge.bsigroup.com/products/textiles-fabrics-determination-of-width-and-length-1 | Relaxed dimension scope; coated-fabric exclusion; full standard procedure not acquired |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapter 9 requirements, printed p. 63; Figure 9.2, printed p. 66; sections 9.3.3–9.3.4, printed pp. 69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical-factor causality and fixed economic fallback when physical relationships alone cannot be established OR USED as an allocation basis (chapter9 requirements, printed63; guidance9.3.3–9.3.4), common-process exit values and representative prices; the source concerns GHG accounting. Usable-demand admission and the intrinsic-unusability versus temporary-missing-data gate are this PCR operationalization of the source hierarchy, not a universal nonlinear model supplied by the source. Applying the stated shares to the complete joint inventory vector is this candidate PCR policy, not a source mandate for all environmental flows or an approval of this PCR. |
| ghg-chp-2006 | official_guidance | WRI/WBCSD, Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant, September 2006 v1.0, section III, printed pp. 6–7; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | Fixed efficiency method, separate heat/power efficiencies, common energy units and producer/consumer consistency; this PCR requires source-specific efficiencies with no example defaults. Extending the shares to the inseparable complete joint inventory vector is candidate PCR policy; the source itself addresses GHG emissions. |
