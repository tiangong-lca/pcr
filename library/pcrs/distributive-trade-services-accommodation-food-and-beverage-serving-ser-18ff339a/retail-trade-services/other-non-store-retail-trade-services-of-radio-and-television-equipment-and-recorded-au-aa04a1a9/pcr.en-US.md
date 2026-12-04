---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-au-aa04a1a9
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs

## 1. Scope and Applicability

Reusable class methodology; all mandatory gates, methods and completion requirements are projected below. Public cases establish real route applicability and supply no foreground default quantity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-au-aa04a1a9 |
| classification_refs | CPC 3.0 62442; narrower |
| covered_products | New complete retail packs of prerecorded factory-pressed vinyl phonograph records sold to final consumers at a staffed market stall. Admit all labels, artists, genres, diameters, speeds, disc counts, colours and packaging constructions; each actual configuration g declares these attributes, disc material composition, original packaging, supplier and lot. A pack may contain one disc or several discs sold together. No brand, model, mass or dimensional threshold defines eligibility. |
| excluded_products | Exclude used/refurbished records, shellac records, individually lathe-cut prototypes, blank media, CDs/DVDs/cassettes, playback equipment, digital downloads/streaming, manufacturing and chemical restoration. These have different material, production or second-life methods. Store, Internet/mail-order, vending and door-to-door transactions are outside this stall route. Consumer travel, playback/use and ordinary post-consumer disposal are outside the retail gate. |
| representative_product | Complete new prerecorded pressed-vinyl record pack across configurations |
| production_route | Raw materials/content/master/stamper -> pressing/packing -> supplier dispatch -> freight/storage -> market-stall sale -> original claims and responsible waste closure |
| market_state | New finished complete retail packs; actual g and new-sale acceptance criteria required |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs |
| How much | One closed original qualifying sale entitlement e for one pack g |
| How well | Complete original configuration and declared condition/content/playback acceptance |
| How long or cycle | Original cohort through entitlement closure and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual g and pack/disc/component lineage; route/sites/cohort period; original sale entitlement and acceptance criteria; gross physical dispatch/returns/refunds separately; source gates/hashes; native quantities and disjoint resource ownership; actual composition; allocation/lifetime drivers; waste stages/fates and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items | Item(s) | One Item(s) is exactly the defined original entitlement; denominator Q is not payment, disc count, gross dispatch or mass. |
| m_native | all inventory rows |  |  | Every card uses its stated independently collected native amount over Q, exactly once under c_normalize; all required qualifiers must be recorded in actual dataset metadata. Missing qualifiers or incompatible units make the dataset incomplete. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch complete record packs with full upstream source vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62442 narrower |
| recursive_input_rule | Internal returns retain original vectors and do not restart goods manufacture |
| upstream_dataset_requirement | Exact configuration/gates/full resource and fixed stage allocation rules under b_source/a_upstream |
| disclosure | Actual g and pack/disc/component lineage; route/sites/cohort period; original sale entitlement and acceptance criteria; gross physical dispatch/returns/refunds separately; source gates/hashes; native quantities and disjoint resource ownership; actual composition; allocation/lifetime drivers; waste stages/fates and uncertainty |

| rule_id | Applies to | Rule |
| --- | --- | --- |
| b_scope | retail | New complete retail packs of prerecorded factory-pressed vinyl phonograph records sold to final consumers at a staffed market stall. Admit all labels, artists, genres, diameters, speeds, disc counts, colours and packaging constructions; each actual configuration g declares these attributes, disc material composition, original packaging, supplier and lot. A pack may contain one disc or several discs sold together. No brand, model, mass or dimensional threshold defines eligibility. Exclude used/refurbished records, shellac records, individually lathe-cut prototypes, blank media, CDs/DVDs/cassettes, playback equipment, digital downloads/streaming, manufacturing and chemical restoration. These have different material, production or second-life methods. Store, Internet/mail-order, vending and door-to-door transactions are outside this stall route. Consumer travel, playback/use and ordinary post-consumer disposal are outside the retail gate. UNSD supports this subset and stall route; the two original market/label pages evidence actual new vinyl sales at stalls, not measured resource factors or universal pack specifications. |
| b_reference | retail_service | One Item(s) is one closed original sale entitlement e for one complete pack g, accepted and finally retained under the originally declared condition, content and playback acceptance criteria. Q counts each qualifying e once. Replacement and compensation packs remain physical goods movements within e and never create additional Q. A refund without return or original nonconformance does not cancel an otherwise qualifying retained delivery. Unfulfilled, unresolved, lost and rejected entitlements do not qualify. Each finally retained physical pack has exactly one final original entitlement assignment; the same pack cannot close two entitlements. H_ret separately counts qualified new retained packs, including qualified replacements/compensation; H_ret need not equal Q. Retained packs failing original new-condition acceptance belong to H_ret_disq, are excluded from both H_ret and qualifying Q, and require separate actual-state output cards if they occur; their goods and responsible retail burdens are retained. Disc count, playing time and musical value are not service equivalence. |
| b_gates | all inventory rows | Goods source starts at raw-material extraction and includes actual compound production, content preparation/master/stamper, pressing/finishing, original sleeves/cover/wrap, capital, utilities, wastes and logistics through supplier dispatch. Retail starts there and includes transport, off-stall storage, setup/display/sale, actual demonstration, payment, original claims and responsible waste completion. Source entry/end gates must join without gaps/overlap. Internal customer returns carry original vectors, not new manufacture. Opening stocks carry original accumulated burdens. |
| b_source | source-linked cards | Each bounded source requires actual provider or owned-operation contract, exact object/configuration, gates, matching period, positive native output D and complete resource vector B with original evidence/hash. B includes setup/idle/failure, personnel, space, manufacture/lifetime/maintenance/end-of-life of each asset, energy, water, materials, emissions and waste. Every all-user denominator is retained. Charges or revenue are not resource activity. Source incompleteness remains explicit; no source case supplies default quantities. Positive D is required only when forming a native rate; an actual zero-native positive owned vector follows c_normalize/c_payment absolute responsibility without fictitious output. For allocated service components use exact target attribution under a_pool/c_target_resources, not a provider average merely matching title/configuration. |
| b_owner | all inventory rows | Goods owns original packaging and upstream stages. Freight owns transport vehicles/drivers/energy and road components. Storage owns off-stall space and declared utilities; stall owns pitch/shelter and declared lighting/cleaning; labour owns personnel and only separately identified display tools. Demonstration owns actual playback equipment and included power/consumables; payment owns local terminal and remote resources absent elsewhere. Separate electricity and merchant kraft bags only enter if excluded from all relevant source B. Each physical component has one owner; coincident time on different assets is not duplication. |
| b_occurrence | all inventory rows | At every site identify actual packing, cleaning, utilities, breakage, abrasion and releases using signed stock/meter/operation/source-coverage records. Nonoccurrence needs positive evidence; manual selling or unchanged net mass cannot prove zero opposing releases. For actual releases admit existing measured boundary records with method, medium, collection efficiency, blanks, detection/quantification limits and uncertainty, or an existing validated exact composition/condition/history-specific directional bound. A cumulative bound in kg is already integrated; do not multiply it by time again. Missing applicable records/bounds means incomplete, not zero; this rule does not require inventing experiments or routine laboratory work. Actual additional materials, emissions or waste require concrete atomic cards/protocols before complete data production. |
| b_demo | demonstration; goods | Playback demonstration is conditional on actual occurrence and the declared acceptance contract. Record which physical pack/disc was opened and played, actual equipment/settings and duration. A degraded or no-longer-new pack cannot use new-sale acceptance by assumption: segregate its actual state, retain original goods and demonstration burdens, and exclude its sale from this new-class Q unless documented original new-condition criteria still apply. Never assign unmeasured wear to zero or count an original record again as an independent equipment component. |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs | required | b_scope | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs (`retail`)

#### Inputs

##### Product flows

###### New complete prerecorded pressed-vinyl record pack of g (`goods`)

Native original-ID net consumed pack count under a_goods; original packaging is included. Weighted source vectors preserve configuration and original lot; damaged returns are internal movements, not new intact purchases.

- Selected flow: New complete prerecorded pressed-vinyl record pack of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: N/Q Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight carriage of record consignments (`freight`)

Actual consignment payload-distance activity under c_freight; full bounded source owns vehicles/drivers/energy/road, loaded and empty tour resources.

- Selected flow: Road freight carriage of record consignments
- Flow property / unit: Transport performance / tkm
- Amount rule: A_freight/Q tkm
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Off-stall record storage space service (`storage`)

Actual occupied storage area-hours at named off-stall gates; source includes owned building/racks/utilities/handling absent from other cards.

- Selected flow: Off-stall record storage space service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_storage/Q m2*h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Market pitch and shelter occupancy service (`stall`)

Actual stall area-hours including setup, display, sale and clearing; distinguish this gate and component IDs from storage.

- Selected flow: Market pitch and shelter occupancy service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_stall/Q m2*h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Record retail handling labour service (`labour`)

Actual accountable person-hours for receipt, display, sale and claims; includes only source-owned tools absent elsewhere.

- Selected flow: Record retail handling labour service
- Flow property / unit: Time / h
- Amount rule: H_labour/Q h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Record playback demonstration operation service (`demonstration`)

Conditional actual occupied playback-system hours with a fixed recorded equipment set; complete source and original pack lineage under b_demo and c_services.

- Selected flow: Record playback demonstration operation service
- Flow property / unit: Time / h
- Amount rule: H_play/Q h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_demo`
- Sources: 

###### Combined terminal and remote merchant payment service (`payment`)

Conditional actual terminal hours index the exact cohort combined terminal-and-remote service. For H_pay>0 use the complete source factor F_pay=V_payment/H_pay exactly once with H_pay/Q; alternatively use V_payment/Q, never both. Zero-hour remote activity retains its absolute vector under c_payment. Monetary amounts are never physical activity. Its complete target resource factor is formed only after c_target_resources component attribution; all-provider average factors are diagnostics, not admissible substitutes. Preserve the native activity and the zero-activity absolute-resource path.

- Selected flow: Combined terminal and remote merchant payment service
- Flow property / unit: Time / h
- Amount rule: H_pay/Q h
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources: 

###### Metered low-voltage electricity (`electricity`)

Actual attributable meter kWh only when explicitly excluded from every other source component; no unsupported rated-power fallback.

- Selected flow: Metered low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: K_e/Q kWh
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Uncoated kraft paper carrier bag (`bag`)

Actual net mass consumed from merchant-added kraft bags, including failed sales; original record cover is not this bag. Other bag material requires its own card.

- Selected flow: Uncoated kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: K_bag/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_packing`
- Sources: 

###### Treatment-chain service for discarded pressed-vinyl record carrier (`record_chain`)

Unique first-entry mass for this exact carrier/state/composition and receiver contract. Whole-chain B/D applies once under c_waste, not at each redispatch or stage; extra failed resources require proved exclusion from B.

- Selected flow: Treatment-chain service for discarded pressed-vinyl record carrier
- Flow property / unit: Mass / kg
- Amount rule: E_record/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard record cover (`board_chain`)

Unique first-entry mass for this exact carrier/state/composition and receiver contract. Whole-chain B/D applies once under c_waste, not at each redispatch or stage; extra failed resources require proved exclusion from B.

- Selected flow: Treatment-chain service for discarded paperboard record cover
- Flow property / unit: Mass / kg
- Amount rule: E_board/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paper record inner sleeve (`paper_chain`)

Unique first-entry mass for this exact carrier/state/composition and receiver contract. Whole-chain B/D applies once under c_waste, not at each redispatch or stage; extra failed resources require proved exclusion from B.

- Selected flow: Treatment-chain service for discarded paper record inner sleeve
- Flow property / unit: Mass / kg
- Amount rule: E_paper/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded low-density polyethylene wrapping film (`film_chain`)

Unique first-entry mass for this exact carrier/state/composition and receiver contract. Whole-chain B/D applies once under c_waste, not at each redispatch or stage; extra failed resources require proved exclusion from B.

- Selected flow: Treatment-chain service for discarded low-density polyethylene wrapping film
- Flow property / unit: Mass / kg
- Amount rule: E_film/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded uncoated kraft paper carrier bag (`bag_chain`)

Unique first-entry mass for this exact carrier/state/composition and receiver contract. Whole-chain B/D applies once under c_waste, not at each redispatch or stage; extra failed resources require proved exclusion from B.

- Selected flow: Treatment-chain service for discarded uncoated kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: E_bag/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs (`retail_service`)

One original qualified closed sale entitlement for a pack g under b_reference/c_reference. The fixed reference amount is Q/Q=1 for the collected qualifying cohort with Q>0; this is the sole quantitative reference.

- Selected flow: Goods-inclusive market-stall retail of new prerecorded pressed-vinyl record packs
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Finally retained qualified-new physical pressed-vinyl record pack of g (`physical_delivery`)

Physical companion delivery includes qualified-new retained replacements/compensation only, each assigned to one final original entitlement. Disqualified retained packs use separate actual-state cards under b_reference/c_reference, not this new-condition card. It is not an independently burdened coproduct and does not receive a second goods factor or separate allocation. Record actual condition per pack.

- Selected flow: Finally retained qualified-new physical pressed-vinyl record pack of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: H_ret/Q Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

##### Waste flows

###### Discarded pressed-vinyl record carrier (`record_waste`)

Actual net external waste transfer mass under c_waste. This physical carrier has no second treatment burden. Retain identity/receiver/actual composition; whole carrier and separated components are mutually exclusive.

- Selected flow: Discarded pressed-vinyl record carrier
- Flow property / unit: Mass / kg
- Amount rule: N_record/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard record cover (`board_waste`)

Actual net external waste transfer mass under c_waste. This physical carrier has no second treatment burden. Retain identity/receiver/actual composition; whole carrier and separated components are mutually exclusive.

- Selected flow: Discarded paperboard record cover
- Flow property / unit: Mass / kg
- Amount rule: N_board/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paper record inner sleeve (`paper_waste`)

Actual net external waste transfer mass under c_waste. This physical carrier has no second treatment burden. Retain identity/receiver/actual composition; whole carrier and separated components are mutually exclusive.

- Selected flow: Discarded paper record inner sleeve
- Flow property / unit: Mass / kg
- Amount rule: N_paper/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded low-density polyethylene wrapping film (`film_waste`)

Actual net external waste transfer mass under c_waste. This physical carrier has no second treatment burden. Retain identity/receiver/actual composition; whole carrier and separated components are mutually exclusive.

- Selected flow: Discarded low-density polyethylene wrapping film
- Flow property / unit: Mass / kg
- Amount rule: N_film/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded uncoated kraft paper carrier bag (`bag_waste`)

Actual net external waste transfer mass under c_waste. This physical carrier has no second treatment burden. Retain identity/receiver/actual composition; whole carrier and separated components are mutually exclusive.

- Selected flow: Discarded uncoated kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: N_bag/Q kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all resource components | For each exact component k fix original source/version/gate/period, all beneficiaries I, target membership and actual native driver under a_capital/c_freight before allocation. F contains only beneficiaries whose complete directly observed vector Full and matching complete physical demand are removed together; J=I minus F retains partial-direct beneficiaries. Their disjoint partial direct vectors are T_j. Gross mode R=B-sum_F Full-sum_J T; already-residual mode uses the evidenced same R with original subtraction and demand-removal receipts unchanged; do not subtract again. For j in J independently measure d_remaining,j=d_total,j-d_covered,j in the SAME component/covered interval, then X_j=T_j+R*d_remaining,j/sum_J d_remaining. Full beneficiaries receive only Full. Direct work in a different component removes none of this demand; resource-value ratios cannot infer covered demand. Already-attributed exact target X is used unchanged, with no extra direct addition/share. Require nonnegative quantities, complete all-user/idle coverage and sum_all X=B. R=0 needs no division; positive R with zero/unknown remaining demand retains named causal absolute responsibility and incomplete attribution. Native full service A remains independently observed, not d_remaining; target factor=V_target/A with A/Q yields V_target/Q once, and positive zero-A X is absolute V_target/Q without invented activity. Preserve source versions and original-cohort corrections; no unrelated later cohort charge. Shared labour uses actual person-hours, space occupied area-hours and equipment occupied asset-hours, with component lifetime drivers under a_capital. Payment keeps c_target_resources as the authoritative exact implementation; this rule does not restore provider averages. Assemble current target vectors before a_goods carry; retain inherited component vectors separately, with exact already-net carry receipts or pre-export reconstruction, never a second C/T deduction. V_target is the sum of the actual target X_j component vectors; it is not an additional resource or another allocation. | ghg-product-2011 |
| a_goods | goods; physical_delivery | Keep original pack/component IDs and source vectors. N=O+P-C-T is the native goods consumption count: O opening packs and P actual supplier receipts are disjoint incoming original-ID sets. C closing carried stock and T other transfers are disjoint outgoing sets; the same original ID may legitimately occur on both incoming and outgoing sides through its tracked lineage. External inter-cohort receipts must be recorded in P with original vectors, never also in O or as internal customer returns. C includes rejected goods still held, in their actual state, until a documented transfer/disposal occurs. Goods source is ID-weighted, never average vinyl mass or sale price. Its upstream-only vector is V_goods=V_O+V_P-V_C-V_T; these four terms contain only manufacture through supplier-dispatch burdens. Opening accumulated retail vectors remain in their separately owned component ledgers, never inside V_goods. Outgoing carries its attributable accumulated vector of every other owned retail component too; those same carried vectors are removed from the responsible component pool once. Failed sales/loss and destroyed demonstration packs remain responsibility of their cohort. Whole pack and separated children cannot carry duplicate original vectors. C/T reduce only recoverable physical originals accepted by named stock/transfer receivers with exact vector receipts, never final customer fulfilment, lost/destroyed or test specimens. In every other retail component keep historical inherited and current pre-export vectors separate, transfer their actually attached C/T vectors once after assembly, and use complete evidenced already-net vectors unchanged or reconstruct gross then deduct once. Do not subtract historical resources from current X or charge a receiver-carried current vector again to retained Q. Native activity and H_pay remain independently observed. | ghg-product-2011 |
| a_upstream | goods | Directly subdivide actual material, content-preparation and manufacturing stages first. For homogeneous same-compound pressing output at a common stage gate, the fixed residual key is measured accepted pressed-disc mass of all useful outputs, using the complete/direct/residual definitions below; rejected material is not a denominator beneficiary and its processing remains in full B. Master/stamper resources dedicated to a recording/pressing series use all accepted press counts over its evidenced service life; unlike pressing configurations use measured machine processing time. Do not infer pure PVC composition, dry mass or fixed per-disc mass.  These limited physical keys are predeclared candidate stage policies, not evidence that all material/function outputs have equal causality. For homogeneous pressing apply R=B-sum_all Direct_j then X_j=Direct_j+R*m_accepted,j/sum_all useful m_accepted; all useful completed output including finished stock participates. Direct product-specific post-separation work does not remove that product from still-joint production. R=0 needs no division; positive R with unknown/nonpositive valid denominator remains absolute/incomplete; negative quantity/residual requires reconciliation. Joint petrochemical outputs, cross-format masters, energy and other unlike-function stages use physical_source_basis if actual independent primary evidence uniquely defines usable output contributions; do not sum kg, hours, kWh or heat/work as an automatic common weight. If physical relationships intrinsically cannot be established OR USED for that entire residual pool, apply fixed economic_source_pool to every useful output, not a supplier-selected future stage contract. Obtainable missing meters/coefficients/validation/output/stock records remain missing_field_evidence, never an economic switch; unresolved branch gets allocation_basis_unresolved with exact engineer/custodian evidence. All production branches retain original inherited WIP/opening vectors and reconcile complete actual useful production to released/packed actual dispatch, closing stock, other transfers and responsible losses by original lot/component. Only V_actual_dispatch divides matching actual native D_dispatch at the same source gate; no full production/smaller dispatch division, inherited-stock reallocation or loss export credit. Raw B means the complete owned source before direct subtraction. A documented already-residual R retains its same direct subtraction/beneficiary receipts unchanged, or is reconstructed to complete B before one subtraction; never subtract direct work twice. A complete already-allocated output vector is retained unchanged with its exact scope/version/stock lineage and no further share. | ghg-product-2011 |
| a_capital | freight; storage; stall; labour; demonstration; payment | Inventory every actual component and use its manufacture/end-of-life vector with evidenced lifetime and all-user lifetime denominator. Vehicle: lifetime vehicle-km including empty legs. Building/pitch/shelter/floor: lifetime occupied area-hours. Tables/racks/playback device/stylus/terminal: lifetime occupied asset-hours, with full idle/setup manufacture and maintenance assigned to responsible occupied uses; do not mix target occupied hours with available-capacity denominator. Whole devices exclude included parts from additional counting; actual replacements carry their own evidenced service-life denominator without counting original included parts twice. CPU, memory and network components use separately recorded lifetime CPU-core-hours, GB-hours and bytes respectively; never sum unlike units. Period maintenance uses the same component actual all-user period driver. Uncertain lifetime is disclosed, not defaulted. | ghg-product-2011 |
| a_road | freight | Keep actual segment construction/end-of-life capital, matching full service-life all-user vehicle-km and target segment vehicle-km as the existing candidate common-road-service allocation convention, with justified remaining-life forecasts/uncertainty/true-up; this is not a universal axle-damage law. Bridges/tunnels actually used and excluded elsewhere remain in the owned numerator. For period maintenance/rehabilitation first separate actual engineering work/cause/component inventories and directly attributable work. Load-related pavement/structural components use the independently evidenced applicable segment pavement/distress/structural load-response or axle-equivalence model, calibrated actual vehicle-plus-payload axle loads/groups and passes, the same segment/lane/direction/period and full all-user class/load spectrum. For an admitted ESAL model the driver is sum_axle_groups(actual passes*applicable LEF*travelled segment km); each LEF must match actual axle group, pavement type/thickness or structural number and terminal serviceability/validity domain, never a universal exponent/example factor. Non-load/weather/common-service maintenance uses all-user actual same-segment vehicle-km as a declared candidate service convention. The actual load/nonload inventory separation must come from engineering work/cause records or an independently supported physical component model, not a modeller-selected percentage of total cost/resource B. Reconcile separate component vectors to complete road responsibility, then target vehicle resources join the closed tour once before consignment a_pool/c_freight attribution. Unknown component split, load model/data, user coverage or original gates remains incomplete with named absolute responsibility; do not omit road or reclassify an unknown load component as nonload. FHWA HCAS supports the load/capacity/distress distinction and TMG supports actual axle/LEF observations; neither establishes this full-LCI convention or validates an actual road model. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | goods; retail_service; physical_delivery | Primary foreground records | g; pack/disc/entitlement IDs; O,P,G,R,C,T,W; original source vectors; original acceptance criteria; customer returns/refunds/replacements; retained pack IDs; final entitlement assignment; qualified/disqualified actual state; rejected held stock; close dates | Stock custodian scans each physical movement and recounts at period start/end; sales owner records original condition/content/playback agreement before sale and closes each original entitlement against claim records. Enforce one final entitlement per retained pack, reconcile H_ret_all=H_ret+H_ret_disq and preserve rejected held stock in C; trace incoming/outgoing ID overlap without duplicate sets. Separate monetary from physical events. Weigh actual net/gross consignments on calibrated scales; record actual component composition from lot documentation, with unresolved components explicit. Reconcile pack IDs and separately disc counts, damaged parts and all original vectors. | Item(s); kg | Each movement and entitlement event; opening/end reconciliation | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_sources | retail | all source-linked cards | Primary foreground records | provider/owner; g; component IDs; start/end gates; B,D; Direct_j,d_j; full beneficiary/lifetime records; method contract; original source hashes; uncertainty; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | Source owner obtains complete actual operating and component manufacture/maintenance/end-of-life records before source admission; reviewer checks b_source and fixed allocation stage by stage, and all-source ownership matrix. Record units separately for each vector element and native activity. Validate original source evidence and lifetime rationale, exclusions and matching-period all-user denominators. Missing fields block complete use. Collect complete/partial direct vectors paired with independently measured same-component total/covered/remaining demand, exact leg/task/interval receipts and all-user closure under a_pool. Preserve raw native A, historical versus current vectors, and exact C/T carry/source-state receipts before once-only factor/normalization. | source-specific native unit; component units | Before admission and each provider/configuration/gate change; every covered period | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_upstream | retail | goods | Upstream source branch/stock originals | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | Source engineer and custodian record every actual common stage, useful-output function/state, original vector, fixed a_upstream branch and primary physical evidence or intrinsic unusability; measure all actual outputs/accepted compound mass and applicable moisture and same-year gate values for economic_source_pool, all direct components and original WIP/finished/actual dispatch vectors. Reconcile all output resources and supplier/receiver receipts; missing usable inputs remain field gaps, not future method selection. | actual output/component native units; kg; kg dry matter; currency/native output | Each source/stage change and period/stock closure | Complete original production cohorts and stocks | Actual supplier stages and all useful recipients | per reference flow | Primary equations/calibration, full-output/vector/stock and quantity/value closure |
| cp_freight | retail | freight | Primary foreground records | tour/leg/segment IDs; departure/arrival; payload_kg; loaded_km; empty_km; all consignments; fuel/vehicle/driver/road sources; Direct_j,A_j; recipient returns; failed trip owner; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status; road_construction_lifetime_vehicle_km; maintenance_work_cause_component_inventory; load_nonload_physical_split_evidence; axle_group_load_WIM_passes; actual_vehicle_plus_payload_load; applicable_LEF_model_domain; all_user_segment_lane_direction_period_spectra; target_and_all_user_equivalent_axle_segment_km; nonload_all_user_vehicle_km | Dispatcher logs every loaded, empty, return and failed leg of the closed tour with calibrated load mass and actual distance records; reconcile carrier manifest and full resources. Source owner verifies actual road segment construction/lifetime/maintenance and all-user vehicle-km coverage under a_road. A missing tour beneficiary or road segment remains incomplete. Collect complete/partial direct vectors paired with independently measured same-component total/covered/remaining demand, exact leg/task/interval receipts and all-user closure under a_pool. Preserve raw native A, historical versus current vectors, and exact C/T carry/source-state receipts before once-only factor/normalization. Road owner/engineer supplies actual engineering component/cause separation, calibrated axle-group/load/pass records, applicable physical-response/LEF model and same-segment all-user exposure coverage under a_road. Reconcile actual component resources and separate capital lifetime versus maintenance-period denominators; no expense share substitutes for the physical split. | kg; km; tkm; vehicle-km; axle-group passes; axle load kg or t; dimensionless LEF; equivalent-axle*km | Each leg, closed-tour reconciliation, each source period | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_activity | retail | storage; stall; labour; electricity | Primary foreground records | site/component IDs; occupied_m2; start/end hours; person_hours; meter_start/end; source-covered components; C/T carried vectors; shared all-user drivers; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | Site owner measures occupied footprint with calibrated length tools, logs occupancy intervals through setup/idle/clearance at storage and stall separately, and signs actual staff timesheets. Meter owner records disjoint calibrated electricity readings. Source owner reconciles included tools/racks/utilities and all-user lifetime/period drivers; assign full idle/setup through a_pool/a_capital. No invoice or rated-power estimate substitutes for absent actual activity evidence. Collect complete/partial direct vectors paired with independently measured same-component total/covered/remaining demand, exact leg/task/interval receipts and all-user closure under a_pool. Preserve raw native A, historical versus current vectors, and exact C/T carry/source-state receipts before once-only factor/normalization. | m2; h; m2*h; person*h; kWh | Every interval/shift and meter boundary; entire source period | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_demo | retail | demonstration | Primary foreground records | pack/disc IDs; equipment set/component IDs; settings; occupied hours; actual power/stylus/cleaning; state before/after; source B,D; absence evidence; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | Stall operator logs each actual playback setup/idle/play interval and all-user equipment occupancy. Inspect and document pack/disc state against original new-sale criteria before/after; do not invent routine testing. Source owner verifies complete configured playback service and actual component wear/maintenance/replacement/electricity/waste coverage. Signed device/operation logs establish absence; unknown occurrence remains open. Collect complete/partial direct vectors paired with independently measured same-component total/covered/remaining demand, exact leg/task/interval receipts and all-user closure under a_pool. Preserve raw native A, historical versus current vectors, and exact C/T carry/source-state receipts before once-only factor/normalization. | h; source component units | Every actual demonstration/condition event and source period | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_payment | retail | payment | Primary foreground records | terminal IDs; occupied hours; typed authorization/capture/refund/failure events; target_event_e,n_e; B_e; CPU-core-hours; GB-hours; network bytes; residual hardware partition; occupied server-hours and all-user bounds; full idle/setup/cooling; source ownership; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | Payment owner reconciles terminal session logs and provider event IDs including failed attempts and claims; collect actual provider resource pools for the same typed events/period, excluding local terminal. Provider must provide all-user component drivers and lifetime coverage separately for CPU, memory, storage and network, with occupied byte-hours for storage capacity. Verify residual hardware excludes counted subcomponents; reconcile mutually exclusive all-user physical server occupancy reservations for residual hardware and shared indivisible energy/cooling, lifetime/period bounds and full idle/setup/failure under c_payment. Archive exact cohort H_pay,V_payment,F_pay and chosen exclusive normalization path. Missing provider resources are incomplete; electronic-payment nonoccurrence for a cash-only cohort requires reconciled actual payment records, never an assumption. For payment: the responsible provider supplies component raw meters/task logs, all I/F/J beneficiary IDs, complete and partial direct resource receipts, matched removed physical demand, remaining component drivers and all-user coverage at each event/run and source-period closure. Merchant/source owner reconciles sum_all X to the full owned component B, actual target membership, native A and original-cohort/stock carry. Retain calibration and signed source-version evidence. Bind only target X/A under c_target_resources; any earlier B/D collection is diagnostic, never an all-provider average target factor. A=0 uses separately identified absolute responsibility and disjoint source-component IDs; missing actual ownership/driver evidence is incomplete. | h; typed event count; CPU-core*h; GB*h; byte*h; byte | Each terminal session/event and complete provider period | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty; component-level direct/remaining-demand reconciliation; target-factor proof and zero-activity ownership |
| cp_packing | retail | bag | Primary foreground records | bag lot/material; original bag IDs; opening/purchases/closing/other transfer/waste; actual net mass; actual other packaging occurrence | Packaging custodian weighs actual unpackaged kraft bag consumption on calibrated scales and reconciles stocks per c_packing. Do not estimate mass from a catalogue dimension. Verify original sleeves/cover/film remain in goods source and new merchant bags separately. Record absent bags with signed stock and dispensing logs; identify any other material before its separate card. | kg | Each receipt/issue and period opening/close | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_waste | retail | all waste and treatment rows | Primary foreground records | carrier/child/chain/stage IDs; actual composition/state; W_open,J,H,R,W_close; transformation inputs/outputs; U_env,L_env,U_mat,L_mat; actual media and nonoverlapping histories; external-exchange ownership; E; stage acceptance; final fate; receiver contract; B,D; extra resources | Waste owner weighs each generated, stored, dispatched and returned stream with calibrated scale and actual tare at every transfer; obtains signed stage receipts and verified final-fate closure. Trace separation with retired parent IDs and child mass/identity; complete-carrier contract may remain only with exact residual composition and gates. Record stationary-stock and transformation external uptake/release and other material additions/removals independently under cp_occurrence, with existing source-defined cumulative kg method/bounds, actual medium/history/uncertainty and unique ownership; never infer opposed flows from net stock change. Reconcile all c_waste directional terms, generation, unique chain entry and actual stage resources separately. Record spills/cleaning residues under their actual material and owner; no unknown destination becomes recycling. | kg; source resource units | Every generation/transfer/transformation/stage; full final-fate closure | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |
| cp_occurrence | retail | all inventory rows | Primary foreground records | site/activity/component; occurrence/absence; actual condition/history; boundary method; medium; blanks/limits/efficiency; directional cumulative bounds; U_env,L_env,U_mat,L_mat; stock/transfer ownership; nonoverlapping interval IDs; uncertainty; missing fields | Responsible operator and data reviewer inspect all site/source logs at start and every change, apply b_occurrence to existing applicable records, and sign occurrence/coverage register. Identify each actual material/medium/direction separately and assign its stock owner and c_waste term or other exact boundary. For retained-source cumulative directional kg, match composition/condition/history and integrate by summing nonoverlapping intervals only once, preserving directional uncertainty/bounds. Confirm additions/removals are outside carrier/J/R/H/T quantities before recording U/L. A proposed bound without validated matching-condition evidence cannot close the register. | kg; record-native units | Start, each change/event and cohort closure | Entire original cohort through claims and responsible waste closure | Named actual sites/providers, actual g and complete source period | per reference flow | Named accountable owner, signed original evidence/calibration/source hashes, independent reconciliation and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. Apply the record's applicable original-ID resource carry once to obtain net X_target before forming a target factor. If no carry applies, X_target=X_gross. An already-attributed source must declare whether that same carry is already applied and identify the carried component IDs; apply only outstanding carry, never subtract it twice. The independently observed A is the card's actual native activity for that same target scope under its existing activity-carry rule; raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the applicable stock/resource carry is performed once on the assembled vector before the final reference normalization, not on each part and again on the whole. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_reference | retail_service; physical_delivery | Q=sum_e I_e, where I_e=1 only for the closed original qualifying entitlement under b_reference, otherwise 0; Q>0. H_ret=count unique qualified-new finally retained physical pack IDs including qualified retained replacements and compensation. Assign every final physical pack to exactly one original entitlement e; a qualifying e must have at least one distinct qualified retained pack assigned exclusively to it. H_ret_all=H_ret+H_ret_disq partitions all physical retained packs into disjoint qualified-new and disqualified actual-state sets; H_ret_disq cannot justify I_e=1 and is represented by separate actual-state output cards on occurrence. Do not set H_ret=Q or erase retained delivery solely because payment was refunded. Units are original-entitlement count and pack count respectively. | entitlement IDs; I_e; retained pack IDs; final entitlement assignment; acceptance state; cp_stock | Q; H_ret; H_ret_disq; H_ret_all |  |
| c_stock | goods; physical_delivery | Physical pack balance O+P+R=G+C+T+W uses gross customer dispatch G and actual physical returns R, independent of entitlement Q. O and P are disjoint incoming sets and C and T disjoint outgoing sets; incoming/outgoing IDs may overlap through lineage. C retains rejected held packs in actual state, not automatic waste. Final pack-to-entitlement assignment and qualified/disqualified retained output reconciliation follow c_reference. W removes packs to loss/waste or separately tracked disassembly. Each original parent pack is retired once upon separation, with every child disc/package recorded; no silent conversion of child count to pack count. N=O+P-C-T and V_goods under a_goods include retained deliveries and responsible failed/lost packs. Internal R/G movements do not add upstream purchase. Preserve original per-ID vectors through return/state changes, never current mass-based reassignment. | O; P; R; G; C; T; W; original vectors; cp_stock | N; physical balance; V_goods |  |
| c_normalize | all inventory rows | Collect each native amount independently, then card amount=A_i/Q in its declared unit. A_i is not assumed equal to Q and is not a resource vector. If a verified matching source has factor B_i/D_i, apply A_i*(B_i/D_i)/Q once. An already-attributed absolute vector V_i uses V_i/Q directly, never another factor or allocation. Goods V_goods uses its actual ID weighting; native N is not a universal average-pack factor. When responsible resource V_i exists despite zero native output/activity, preserve V_i/Q explicitly; zero activity never deletes failed-resource burdens. Convert only exact units: kg to t by /1000, minutes to hours by /60. No mass/density/moisture/playing-time equivalence is assumed. | A_i; B_i; D_i; V_i; Q; all protocols | A_i/Q; resource vector/Q |  |
| c_freight | freight | Independently measure full native A_freight=sum_target(payload_kg*loaded_km)/1000 and each all-beneficiary original load-distance over one closed tour, including all loaded/empty/return/failed legs in complete B. Apply a_pool for each exact component: complete directly covered vector and full matching load-distance leave together, partial Direct_j requires actual covered leg/load-distance receipts. d_remaining,j=d_original,j-d_covered,j for that same component/interval; remaining partial beneficiaries stay in J. Allocate only R by nonnegative all-J remaining load-distance, add direct components once, sum actual target V_target and reconcile all-user B. Direct work in another component does not delete this demand; D/B cannot infer covered km. Native A_freight remains independently measured full tkm. For positive native A, V_target/A times A/Q is the exclusive pre-export target-vector representation; actual attached C/T vectors are then carried once under a_goods, not a second activity share. Already-target-attributed or complete already-net modes require exact source-state/vector receipts and get no second share/deduction. Zero native activity with actual resources retains named absolute causal vectors; R=0 no division, positive R with unknown/zero remaining demand remains absolute/incomplete. Actual a_road components join the tour once; include unrelated cargo and all failure/empty resources, no overlap with pre-gate/waste-chain carriage. | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; cp_sources; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | A_freight; V_target/Q | ghg-product-2011 |
| c_services | storage; stall; labour; demonstration; electricity | A_storage=sum(occupied_m2*hours) at off-stall sites; A_stall=sum(occupied_m2*hours) at stall sites; H_labour=sum(person_hours); H_play=sum(occupied playback-system hours); K_e=attributed disjoint metered kWh. Each bounded service requires configuration/gates/full B and D in its own native unit. H_play counts one fixed complete system, not a sum of its included component hours; component lifetime and resources remain separately owned within B. Multiple unlike systems remain source-stratified; no generic equipment package substitution. Use a_pool for shared resources and remove outgoing carried vectors once under a_goods. For each source sum actual target component V before exact C/T carry, then use its exclusive retained V/A native factor or retained absolute V once; a whole-provider B/D is not a target substitute. | occupied_m2; hours; person_hours; playback-system hours; meter kWh; B; D; cp_activity; cp_demo; cp_sources; independently_observed_total_covered_remaining_native_demand; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | A_storage; A_stall; H_labour; H_play; K_e; service vectors |  |
| c_payment | payment | H_pay=sum actual occupied terminal hours. For each typed provider/configuration/period retain all event IDs and actual target membership, including failures. Apply c_target_resources to every remote component to obtain each actual target X_target,k; V_remote=sum_k X_target,k. B_e/n_e for all matching provider events is diagnostic only, never a target factor. Preserve direct event vectors outside residual allocation; do not multiply target X by event count or a second physical share. Shared remote components use measured all-user CPU-core-hours, GB-hours, storage byte-hours and network bytes separately through a_pool; capital follows a_capital with storage lifetime occupied byte-hours. Partition remote hardware once: CPU, memory, storage and network owned subcomponents exclude their vectors from the residual chassis/motherboard/power-supply hardware pool. Allocate that residual manufacture/end-of-life and period maintenance with all-user occupied server-hours over the matching lifetime or maintenance period. Assign shared indivisible server energy and cooling through a_pool using measured occupied server-hours over the same all-user period, never sums of CPU/GB/byte units; preserve full idle/setup/failure resources in the responsible pool. Time reservations must be nonoverlapping partitions of physical server occupancy: target share is between zero and total all-user occupied server-hours, positive denominator required; unknown partition or coverage prevents completion. Terminal vector plus disjoint remote vector forms exact cohort V_payment. If H_pay>0 set F_pay=V_payment/H_pay and apply (H_pay/Q)*F_pay once; alternatively use V_payment/Q directly. These are mutually exclusive implementations of c_normalize; neither adds a second terminal/remote vector or factor. Do not multiply remote V again by H_pay. If H_pay=0 but responsible remote events exist, retain their V_remote/Q explicitly. | terminal hours; target_event_e; B_e; n_e; component drivers; occupied server-hours; hardware partition; Q; cp_payment; cp_sources; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | H_pay; F_pay; V_payment/Q |  |
| c_packing | bag | K_bag=opening_bag_kg+purchased_bag_kg-closing_bag_kg-other_transfer_bag_kg; closing and other transfers are disjoint original-lot sets with original vectors. Used/scrapped bags remain in consumption and their actual waste chain; not counted again as newly purchased waste. Use actual net mass, not number*assumed bag mass. | opening_bag_kg; purchased_bag_kg; closing_bag_kg; other_transfer_bag_kg; cp_packing | K_bag |  |
| physical_source_basis | goods upstream source pools | After the fixed same-function dry-mass branch and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use a_pool complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |
| economic_source_pool | All physically inseparable residual useful source outputs | Use only a_upstream physical_allocation_unusable, never an obtainable missing record. Fix the common actual production gate/period, all useful outputs, functions/native units, direct components and beneficiaries before outcomes. R_k=B_k-sum_all D_ik; each product i value v_i=sum_l q_il*p_il, with measured same-gate useful lot quantities including useful stocks and evidenced nonnegative comparable net gate prices in common currency/base date, quantity-weighted over the matched complete production year. Derive gate values from actual independent contracts or comparable same-product/condition markets after measured downstream cost removal; reject arbitrary related-party/brand effects or retail record-pack prices for compound coproducts. Apply the same valuation to sold/transferred/unsold useful outputs. X_ik=D_ik+R_k*v_i/sum_all v, all useful products participate in the entire residual pool. No mixed physical/economic recipient weights, disposal-fee value, useful output relabelled waste, zero-value default or substitution credit. R=0 needs no division; positive R with missing/nonpositive sum value is absolute/incomplete, negative quantities/residual require correction. Direct post-separation work keeps its product in the joint denominator. Require sum_all X=B, exact native quantities, same-gate values and original-stock/actual-dispatch closure under a_upstream; original-period quantity/price/resource corrections update all same-original sold/held beneficiaries. Report actual annual gate-price min/max sensitivity for the same complete useful-output set; sensitivity cannot select another lower base method. This full-vector policy implements GHG physical-then-economic reasoning, not universal causal proof. An independently evidenced true zero gate value useful output remains explicitly in the full output set with v_i=0 and weight zero when the overall denominator is positive; never invent a positive price or delete the output. Missing/unreliable value is not true zero. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| c_waste | all waste and treatment rows | For each s, W_open_s+J_s+R_s+T_in_s+U_env_s+U_mat_s=H_s+W_close_s+T_out_s+L_env_s+L_mat_s. H is gross external carrier dispatch, R physical receiver returns, and T_in/T_out documented internal transformation receipts/issues. U_env/L_env independently record environmental uptake/release (including water or abrasion species where actually present); U_mat/L_mat independently record other material additions/removals not already in J,R,H,T. These directional terms apply during stationary storage as well as transformation, each with actual medium/material, time interval, stock owner and lineage. They are not obtained as opposing flows inferred from a net residual. N_s=H_s-R_s. J is newly generated external-to-waste-stock carrier material, never child material already in T_in or uptake/additions already in U_env/U_mat. Actual outgoing carriers contain their measured constituents; a contained constituent is not also L_env/L_mat until it physically leaves that carrier. Use existing source-defined cumulative directional kg measurements/bounds under b_occurrence/cp_occurrence over nonoverlapping actual condition histories, once with their uncertainty, not another time multiplier. Every actual U/L exchange has a separate matched material or elementary card with medium/direction before complete production; missing directional evidence remains incomplete without forced zero residual or invented testing. Retire each parent upon separation, enter all children with measured mass, and reconcile transformation mass including actual external additions/removals and releases with direction-specific records. A retained whole record carrier may include actual inseparable residual packaging only under one exact composition/receiver contract; never also count its contained materials. Separated paperboard, paper sleeve, LDPE film and kraft bags use their own cards; unidentified or different actual materials require separate cards, never assumed LDPE. E_s is unique first entry to an exact chain per carrier ID, independent of N_s and each later dispatch. Verified complete-chain B/D is charged only as E_s*(B/D)/Q, not again at internal stages/retries. Extra failed/partial-stage absolute V_extra/Q is retained only if demonstrably excluded from B. Stage acceptance, processing and final fate IDs must close the ledger; open stock/fate remains incomplete. Physical N_s/Q carries no second treatment factor, and no avoided-production credit is given. | W_open_s; J_s; R_s; T_in_s; H_s; W_close_s; T_out_s; U_env_s; L_env_s; U_mat_s; L_mat_s; E_s; stage/fate IDs; B; D; V_extra; Q; cp_waste; cp_sources | N_s; E_s; waste balance; treatment vector/Q |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment | Completion requires c_target_resources I/F/J membership, direct-resource/physical-demand pairing, all-user component closure, actual target X and independently observed native A. Reject a provider B/D average used as target source; missing values or owner are unresolved, not zero. Source and field inventories must have disjoint component IDs for native, carried and zero-activity absolute paths. | Raw component meters/task logs; source versions; signed attribution and reconciliation; target/native/absolute path register |
| q_identity | all inventory rows | All concrete flow UUIDs remain unbound/unverified, including reference product. The retained official direct records and hash-matched receipt verify only Number of items / Units of items support and historical state100. Before actual binding require exact official object/state/type/reference property/unit/compartment and original response+receipt hashes; retain exact official Chinese names where supplied. Search hits or another author conclusion are not binding. | Per-instance official direct evidence or explicit unresolved identity list |
| q_collection | all protocols | Require named accountable recorder, actual site/period/g, calibrated instrument identifiers/ranges/resolution and signed original records; independent reconciler checks all balances and source ownership. Propagate count/mass/time/source and correlated denominator uncertainty; no invented tolerance or forced zero residual. Missing observation/source/identity stays missing, not zero. | Raw records, calibration, reconciliation and uncertainty register |
| q_completion | all inventory rows | Require complete cohort through original claims and responsible final waste fate; source-admission contracts and all native denominators; actual additional cards/medium records where occurrence exists. Prospective candidate methods and aligned translations do not imply measured complete datasets, scientific approval or publication. No source schedule, price, weight or format example is a default. Require a_upstream/physical_source_basis/economic_source_pool fixed branch evidence, complete all-output/value/stock/actual-dispatch reconciliation, matched direct demand and exact inherited/current C/T carry receipts; a future stage-method approval or aggregate sum alone cannot replace them. | Completeness and occurrence register; method/source contract inventory |

## 9. Validation Rules

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | Require actual stall route and reusable class under b_scope; each g declared, with no brand eligibility or inferred whole-leaf equivalence. |
| v_reference | retail_service; physical_delivery; goods | Require Q>0, original entitlement closure and separate H_ret, G/R and stock reconciliation; preserve replacement, loss, refund and outgoing vectors without duplicate goods manufacture. |
| v_resources | all inventory rows | Require complete source gates, fixed upstream/all-user/lifetime allocation, actual road and remote resources, once-only normalization and carrier/child waste reconciliation. Unknown resource, occurrence, stock or fate prevents complete production. |
| v_identity | all inventory rows | Before claiming verified actual flows, complete exact official binding under q_identity and full bilingual object/role/state/quantity alignment. Schema/marker/fingerprint checks do not replace this or establish scientific approval. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive new pressed-vinyl pack market-stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Completed actual data for the declared g and admitted route |
| excluded_use | Entire CPC leaf; bare retail margin; brand-specific eligibility; equal musical utility or duration across packs; uncollected defaults |
| required_metadata | Actual g and pack/disc/component lineage; route/sites/cohort period; original sale entitlement and acceptance criteria; gross physical dispatch/returns/refunds separately; source gates/hashes; native quantities and disjoint resource ownership; actual composition; allocation/lifetime drivers; waste stages/fates and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, actual cohort balances and uncertainty; no scientific/publication approval |
| update_trigger | Configuration, route, source gate, allocation contract, occurrence or component lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC3.0 group624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route inclusion |
| unsd-62442 | official_guidance | UNSD CPC3.0 subclass62442; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62442 | Recorded-media subset; class narrower than entire leaf |
| spitalfields-vinyl | handbook | Old Spitalfields Market, Vinyl Market; https://oldspitalfieldsmarket.com/events/vinyl-market | Market operator qualitative record of pressed vinyl including new stock; no measured inventory or format default |
| fabric-label-market | handbook | fabric, fabric Records and Houndstooth return to the Independent Label Market; https://www.fabriclondon.com/posts/newsflash-fabric-records-houndstooth-return-to-the-independent-label-market | First-party historical label-stall example confirms new releases; artist/label/format/price/schedule are case context, never eligibility or defaults |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Direct monitoring/mass balance and allocation/subdivision/sensitivity hierarchy; bounded comparable-compound/physical/economic hierarchy and full-inventory implementation are candidate PCR policy, not universal physical causality, GHG endorsement or vinyl apparatus validation. |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | Base capacity versus load increments and maintenance/rehabilitation distress contribution; primary cost-responsibility guidance, not a full-LCI standard. Actual component engineering separation and nonload vehicle-km full-inventory policy are explicit candidate requirements here, no cost-share-to-resource conversion. |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | Actual axle groups/load spectra/WIM and domain-matched ESAL/LEF inputs; load contains vehicle and cargo, same lane/direction coverage. No table example, universal power exponent or unvalidated pavement model adopted. |
