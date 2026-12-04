---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-books-newspapers-magazines-and-stationery
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new printed bound books

## 1. Scope and Applicability

Reusable class methodology; apply every projected gate and collection rule. No observed retail quantity, compliance threshold or product life is inferred from a source case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-books-newspapers-magazines-and-stationery |
| classification_refs | CPC 3.0 62451; narrower |
| covered_products | New complete printed paper books with a bound text block and paper or paperboard cover, including paperback and hardback constructions, adhesive or sewn binding and declared integral surface laminates. Hand over at a staffed market stall. Configuration g fixes edition/title, print lot, page count and trim dimensions, paper grades and coating, actual cover/binding/ink/adhesive/laminate composition, printing/binding route and supplied integral components. Cross-publisher, cross-title and cross-size eligibility is deliberate; no brand, ISBN, fixed page count or mass defines the class. One physical bound volume is one book; an ISBN identifies an edition, not an individual sold copy. |
| excluded_products | Exclude used/restored books, leather or textile specialty bindings, loose sheets, periodicals, blank stationery, electronic/audio books, battery/sound modules and separable toy/accessory bundles; their reuse, conservation, functional or component methods differ. Printing, binding, repair and wet cleaning at the stall are outside this finished-goods route. A boxed multi-volume set is not one counted book: evidence each volume and original entitlement separately, with shared box allocated once under packing; without this decomposition the set is outside this reference. Consumer reading, travel and end-of-life after retained delivery are outside this retail service; merchant returns, spoiled inventory and responsible waste remain inside. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. Roofed markets and publisher-operated stalls remain eligible with distinct manufacturing and retail gates. |
| representative_product | New paperback or paperboard-covered hardback books across publishers, titles and formats |
| production_route | Materials/paper/ink/adhesive -> printing/binding -> supplier dispatch -> freight/storage -> stall display/sale -> retained handover and responsible return/waste closure |
| market_state | New complete dry-to-handle bound books, actual condition/configuration g declared, not assumed oven-dry |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of new printed bound books |
| How much | One fulfilled original delivery entitlement for one complete bound volume g |
| How well | Correct edition, complete readable pages, secure binding and originally agreed new condition, with original acceptance evidence |
| How long or cycle | Closed original cohort through original entitlement and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of new printed bound books |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and edition/paper/cover/binding/printing configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Number of items | Item(s) | One Item(s) is one original entitlement fulfilled by one final qualified complete bound book; Q under c_output is not gross dispatched-copy, refund or order count. |
| m_units | all inventory rows |  |  | Use c_normalize once; independently collect all native activities and actual net/gross mass. No fixed mass per unit or material density is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch bound books carrying full upstream vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62451 narrower |
| recursive_input_rule | Internal returns preserve original IDs and vectors; no repeated retail recursion |
| upstream_dataset_requirement | Exact g/gate/hash and fixed upstream allocation evidence; actual applicable validated measurement records when mass adjustment applies |
| disclosure | g and edition/paper/cover/binding/printing configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New complete printed paper books with a bound text block and paper or paperboard cover, including paperback and hardback constructions, adhesive or sewn binding and declared integral surface laminates. Hand over at a staffed market stall. Configuration g fixes edition/title, print lot, page count and trim dimensions, paper grades and coating, actual cover/binding/ink/adhesive/laminate composition, printing/binding route and supplied integral components. Cross-publisher, cross-title and cross-size eligibility is deliberate; no brand, ISBN, fixed page count or mass defines the class. One physical bound volume is one book; an ISBN identifies an edition, not an individual sold copy. Exclude used/restored books, leather or textile specialty bindings, loose sheets, periodicals, blank stationery, electronic/audio books, battery/sound modules and separable toy/accessory bundles; their reuse, conservation, functional or component methods differ. Printing, binding, repair and wet cleaning at the stall are outside this finished-goods route. A boxed multi-volume set is not one counted book: evidence each volume and original entitlement separately, with shared box allocated once under packing; without this decomposition the set is outside this reference. Consumer reading, travel and end-of-life after retained delivery are outside this retail service; merchant returns, spoiled inventory and responsible waste remain inside. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. Roofed markets and publisher-operated stalls remain eligible with distinct manufacturing and retail gates. UNSD includes printed books (322) within 62451 and market stalls within 624. Wokingham traders describe an actual stall selling new books alongside other goods. This establishes route occurrence only, not the configuration, quantities, present trading schedule or environmental performance of a particular book. | unsd-624; unsd-62451; wokingham-books |
| reference_gate | retail_service | One Item(s) means one fulfilled original commercial entitlement e to one complete bound volume g, linked to exactly one originally accepted physical copy p finally retained after entitlement closure. Replacements fulfil the same e; extra free compensation copies retain burdens without extra Q. Refund alone cancels neither original acceptance nor physical retention. One final copy cannot fulfil two e; close a returned/rejected original entitlement unfulfilled before resale under a new e. Lost, unresolved, rejected or destroyed copies do not fulfil e. Verify correct edition, complete pagination, readable print, secure binding and agreed condition at original acceptance; do not invent uniform print-quality thresholds. A remainder mark alone does not make an unused book used. Different titles, formats, page counts and reading lifetimes are not functionally equivalent merely because each is counted. |  |
| book_condition | goods; electricity; handling; book_waste; book_chain | Inspect paper/cover/binding integrity, missing pages, abrasion, wetting and mould at receipt, each stall setup/closure, after actual incidents and return. Log storage/display duration, temperature and relative humidity with calibrated instruments, rain protection and actual handling; NARA supports condition sensitivity, not mandatory preservation setpoints or an assumed climate-control installation. Keep wet, mouldy, incomplete or torn copies out of qualified Q unless actual original acceptance is evidenced for the declared new condition. Physical quarantine does not itself make waste or remove stock. No routine laboratory test is presumed. Paper may gain/lose moisture: weigh unpacked net book and packaging/freight separately at recorded actual conditions; use copy counts for entitlement/stock, never an assumed stable kg per book. Original manufacture vectors stay with copy IDs despite moisture change. If dry-mass or condition-normalized conversion is required, admit only an actual applicable validated method defining component sampling, conditioning endpoint, wet/dry basis and uncertainty; absent data means incomplete, never a default moisture fraction. Whole-book waste may remain one specific composite carrier under exact receiver acceptance; attached ink, glue and laminate are not separately purchased inputs or elementary releases. Separated covers/pages/film and actual released species require disjoint child identities and state/medium-specific cards before completeness. No avoided virgin paper credit from recycling. Temporary display copies remain sale stock; permanently dedicated display copies transfer their exact original vector once through T to handling capital, allocated over all-user display-hours without recharging manufacture; any later sale as used lies outside scope. | nara-books |
| packing | bag; board_waste; paper_waste; board_chain; paper_chain | Apply c_bag original never-used identities and original net-mass equivalents to merchant kraft bags; first use in this cohort cannot reset history. Original goods packaging stays in goods. An original multi-volume box belongs only to the goods source; allocate its vector once by each volume independently weighed net mass divided by all volumes in that box at the same measured condition, never as merchant bag input. Other packaging needs its own card. No bag occurrence is presumed. |  |
| gates | all inventory rows | Goods begin at raw-material extraction and include forestry/recovered-fibre preparation, pulp and paper production, inks, adhesives, cover/laminate manufacture, prepress, actual printing/drying/finishing, folding/gathering/binding/trimming, all spoilage and reprints, supplied components and packaging, capital, emissions and transport through supplier dispatch. Recovered fibre uses the fixed c_recycled allocation, exact collection/donor/receiver component boundaries and actual recovery/preprocessing resources; historical manufacture cut-off is explicit PCR policy, never assumed zero recovery resources or avoided-product credit. Retail begins at supplier dispatch: road freight, off-stall storage, setup/display/sale, payment, returns, dry handling and responsible waste. Gates meet without overlap/gaps even for a publisher-operated stall. Opening and external transferred stock retain original manufacture and inherited custody vectors. Closed-cohort customer returns are internal, not new purchases. Consumer reading/use/disposal is outside; actual merchant resources are inside. |  |
| source_gate | source-linked cards | Admit a bounded goods/service source only with actual provider or owned-operation contract, configuration, entry/end gates, native output D>0, matching period full resource vector B and hash. B includes all setup/idle/failed activity, personnel, space, equipment manufacture/lifetime/maintenance/end-of-life, energy, water, actual materials/emissions and waste. Retain all-beneficiary drivers. Invoice value is not an activity model. Missing provider resources blocks completeness. A commissioned test, if actually needed, requires method/configuration/run-specific native output and full staff/instrument/space/energy/water/reagent/courier/residue accounting; never invent routine laboratory occurrence. |  |
| ownership | all inventory rows | Freight owns vehicle/driver/fuel and exact road components. Storage owns off-stall space and source-included utilities or actual environmental control. Stall-space owns pitch/shelter and included lighting/cleaning. Handling owns staff and book display tables/racks absent from stall-space. Payment owns disjoint terminal/remote components. Bound book paper, attached ink, adhesive, thread and cover/laminate already included upstream are not separate retail purchases. Original supplied packaging belongs to goods; merchant-added bags and packaging have separate material identity. Electricity owns only separately metered retail power absent from every service source. Humidifier water, dehumidifier condensate, cleaning substances or additional protective materials, if actual and absent from a source, need their own state/medium-specific atomic cards. Never treat condensate as purchased tap water or all evaporation as a book release. All waste chains have one owner. Coincident independent assets can coexist; identical physical components cannot have two owners. |  |
| occurrence | retail | Before closure audit actual utilities, packaging, display consumables, cleaning substances and releases by site, g, state and exposure history. Claim measured occurrence or a bounded absence only from an actual validated same-scope original measurement/method record: retain exact method/version, object/material/condition applicability, directional species/medium, native unit, time/exposure basis, instruments/calibration, sampling/conditioning, detection or quantification bounds and uncertainty. Adopt a cumulative bound once per matching nonoverlapping exposure; integrate a rate over its declared time basis once, with no repeated area/time factor. Unknown exchange is not zero. Stock/meter/ownership records can establish absence of a purchased activity but cannot establish absence of opposing material releases merely from unchanged net mass. No new experiment or routine laboratory occurrence is presumed. If these records are unavailable, condition-specific occurrence remains incomplete until an exact applicable validated method and actual evidence are available. Actual extra material, waste, emission or damaged/incomplete/component movement requires its own state-specific atomic card and protocol before complete data production. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new printed bound books | required | scope_gate | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of new printed bound books (`retail`)

#### Inputs

##### Product flows

###### New complete printed bound book of g (`goods`)

Physical supplier receipts P/Q; one counted item is one complete bound book with original packaging source included. Require actual g-specific upstream source under gates/upstream.

- Selected flow: New complete printed bound book of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: P / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Carried-over complete bound books stock of g (`opening`)

Opening stock O/Q with original accumulated vector receipts; no new production factor. Damaged stock uses its actual recorded state and lineage, not this intact-stock card.

- Selected flow: Carried-over complete bound books stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: O / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Externally transferred-in complete bound books stock of g (`incoming`)

Externally transferred complete bound books I/Q carry each original-ID goods and accumulated vectors, not new manufacture and not within-cohort customer returns. Damaged or incomplete-unit incoming stock needs state-specific cards before completeness.

- Selected flow: Externally transferred-in complete bound books stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: I / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight carriage of bound books consignments (`freight`)

Actual closed-tour payload activity A_target/Q under c_road, including returns; verified vector factor owns vehicle/driver/fuel and all empty/failed legs.

- Selected flow: Road freight carriage of bound books consignments
- Flow property / unit: Transport performance / tkm
- Amount rule: A_target / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Off-stall bound books storage space service (`storage`)

Actual occupied area-hours/Q at named storage gate, with bounded resource source, separate from stall.

- Selected flow: Off-stall bound books storage space service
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

###### Bound book display and retail handling labour service (`handling`)

Responsible person-hours/Q for inspection, configuration verification, display, sale and claims, with source-owned tools as specified by ownership.

- Selected flow: Bound book display and retail handling labour service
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

Original never-used merchant kraft-bag net-mass equivalents K_bag/Q under c_bag, including earliest first service use or unused scrap. Current changed wet mass is separately measured and does not reset the original basis; no occurrence is presumed.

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

###### Treatment-chain service for discarded printed bound books (`book_chain`)

One verified exact composite bound-book chain per unique first-entry kg/Q; composition/configuration and receiver contract fixed. Preserve partial/failed resources under c_waste; do not mechanically split a verified printed bound book waste carrier.

- Selected flow: Treatment-chain service for discarded printed bound books
- Flow property / unit: Mass / kg
- Amount rule: E_book / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard (`board_chain`)

Removed bound book-box paperboard unique first-entry kg/Q with exact receiver chain; separate from bound book treatment.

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

###### Goods-inclusive market-stall retail of new printed bound books (`retail_service`)


One fulfilled original entitlement to one final accepted retained complete bound book of g under reference_gate/c_output. Replacement and free compensation movements remain in G/R and all burdens without extra Q.

- Selected flow: Goods-inclusive market-stall retail of new printed bound books
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Closing complete bound books stock of g (`carry`)

C/Q with its exact original and accumulated vectors; closing stock is not Q and is disjoint from other transfers.

- Selected flow: Closing complete bound books stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: C / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Transferred complete bound books stock of g (`transfer`)

T/Q of other outgoing intact units, excluding closing C and customer G; retain original vectors. Actual damaged/component transfers require state-specific cards before completeness.

- Selected flow: Transferred complete bound books stock of g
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

###### Discarded printed bound book waste carrier (`book_waste`)


N_book is net external handoff of actual discarded printed bound-book carriers under the exact receiver contract, with actual composition and wet/dry condition recorded. It equals gross dispatch minus same-gate receiver returns. Generation J_book is separate, never reduced by returns; separated pages/covers are nonoverlapping children, not another whole book. No treatment vector on the physical waste output.

- Selected flow: Discarded printed bound book waste carrier
- Flow property / unit: Mass / kg
- Amount rule: N_book / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard bound book box (`board_waste`)


N_board is net external handoff of removed paperboard bound book boxes, gross dispatch minus same-gate receiver returns. Retained customer packaging is outside this waste; parent/child masses are disjoint. Generation J_board is separately recorded.

- Selected flow: Discarded paperboard bound book box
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
| goods_vector | goods; opening; incoming; carry; transfer | Let S_O, S_P and S_I be disjoint incoming original article IDs: opening stock, newly purchased supplier receipts (including replacement/compensation purchases), and external custody transfers. Do not repeat an earlier purchase in P when it is O or I; internal customer returns are not incoming identities. Let S_C and S_T be disjoint outgoing ID sets: closing stock and all other external stock transfers. Outgoing IDs originate in the incoming lineage; incoming and outgoing sets are not mutually disjoint. For each original ID u, M_u is original manufacture-through-supplier-dispatch vector counted once; H_u is inherited earlier-retail-custody vector explicitly excluding M_u and all current-period retail resources. P has H_u=0 unless a separate original historical-custody receipt proves otherwise. X_total is the current-period retail vector from other owned service/material cards only. Attribute its stock-retained portion X_u using the fixed direct/residual pool drivers. V_in=sum over S_O union S_P union S_I (M_u+H_u); V_out=sum over S_C union S_T (M_u+H_u+X_u); V_service=V_in+X_total-V_out. The remaining consumed/lost/compensation/genuinely fulfilled goods and their responsible resources remain in V_service; no avoided-production credit. Goods input factors contain M_u+H_u only, never X_total; service cards contain X_total only. Outgoing stock cards carry the actual M_u+H_u+X_u receipt once. The vector result is an accounting reconciliation, not an additional exchange. Separating an article retires the parent token and transfers its original vector once to nonoverlapping actual children by traceable original constituent vectors; partition traceable direct original constituents/operations first, then shared original components by the fixed upstream physical-usability hierarchy. Unavailable actual original source/child partition evidence retains parent responsibility and incomplete child accounting; do not invent equal shares or require a new named PCR method approval. Do not retain both parent and child vectors. |
| upstream | goods | Subdivide actual pulp/paper, prepress, printing, drying, folding, binding and trimming by direct metering first. For each printing or binding job retain actual setup, idle, make-ready sheets, spoilage, failed runs and reprints. Shared equipment capacity/time components follow occupied machine-minutes across all jobs in that same component pool; energy or material components use that driver only with actual evidence it represents their requirements. Otherwise follow usable component-native physical requirements under c_target_resources, or fixed c_upstream_value only when the physical relationship intrinsically cannot be established or used; normal missing obtainable meters/parameters cannot select economics. Retain rejected-job resources; manual pools use person-hours and storage uses area-hours. Allocate job totals among qualified complete same-g books at the common supplier-dispatch gate by copy count; spoiled sheets and failed copies are not useful coproducts, and their treatment belongs to the job. Zero-qualified-output failed jobs retain their absolute vector in the responsible replacement/order cohort, never disappear through division by zero. Split joint sheet jobs by direct plate/print/imposition records first; remaining common sheet area uses actual occupied m2 including nonoverlapping trim allowance over all jobs only within the same paper grade/grammage/condition. Printing consumables follow directly measured actual coverage/laydown or demonstrated representative equal-per-area requirement; different ink coverage/recipes cannot silently inherit sheet area. If no usable representative physical attribution is intrinsically possible, use the fixed economic component rule, not an invented coverage coefficient. Paper/pulp homogeneous same-material/function useful outputs with evidenced mass-representative component relationships use actual oven-dry mass at the same common mill gate and period, with an exact verified moisture method; do not mix wet and dry mass. Actual different-function forestry or chemical joint components use direct subdivision, then representative usable uniquely established physical component requirements under c_target_resources; if they cannot be established OR USED, c_upstream_value whole-residual-pool economic allocation is mandatory for all useful same-gate outputs. A known mechanism alone does not establish unique usable attribution; no new named stage-method development/approval contract or modeller-selected method is required. Independently isolated useful heat/power uses actual delivered-MJ shares (electricity kWh*3.6; heat mass times delivered-minus-return enthalpy), all useful outputs and conversion losses retained, no substitution or assumed efficiencies. Recovered fibre follows c_recycled, not an arbitrary supplier prior-burden convention. Record actual paper, ink and adhesive sources and their recycled-content/allocation boundaries, not a generic paper or print factor. Do not derive actual book mass from page count times nominal grammage when cover/ink/binding/trim/moisture are unmeasured. No default print coverage, yield, moisture or lifetime. |
| capital | freight; storage; stall; handling; payment | For each physically distinct component c allocate its full manufacture/end-of-life vector K_c over total actual all-beneficiary lifetime use L_c, not available capacity. Before end of life use a documented evidence-based total-lifetime estimate including observed and forecast remaining use; record uncertainty, update each period and true-up cumulative shares at retirement so sum_j allocated K_cj=K_c. Do not amortize unused capacity away: full K_c and all idle/setup operating resources are distributed among actual beneficiaries by the fixed driver. Zero lifetime use assigns the full vector directly to the responsible service cohort. Drivers: vehicle lifetime all-user vehicle-km including empty km (freight alone owns vehicle capital, driver, fuel and maintenance); building/shelter/floor lifetime all-user occupied m2*h; each display stand/table/rack/terminal lifetime all-user occupied asset-h. A whole server including its internal parts uses measured all-user active CPU core-h; each distinct network router/switch uses measured all-user transmitted bytes; a distinct storage appliance uses measured all-user stored byte-h; a separately owned rack/facility uses occupied rack-position-h. These are separate component denominators, never summed across unlike units; whole-server and its included parts cannot both enter. For each component period use the same component-specific all-beneficiary driver to allocate full operating, idle/setup and maintenance vectors after direct assignments under pool. Link actual target event/processing intervals to each component driver before homogeneous event-pool aggregation; unexplained or unavailable drivers block source admission. Road infrastructure is a distinct freight-owned component for each actual travelled segment and lane allocation, including loaded and empty travel. Require a segment-specific original source contract with construction/end-of-life vector K_road, actual segment length and included layers/structures, service life and all-user lifetime vehicle-km L_road (all vehicle classes, not target-only traffic). Here target_vehicle_km and target equivalent-axle-km mean the complete tour vehicle use on the segment before any consignment allocation, not cargo tkm or a preallocated consignment share. Allocate K_road*target_vehicle_km/L_road, using observed traffic plus documented remaining-life forecasts and retirement true-up under this capital rule, with full unused capacity retained. Period maintenance has its own exact segment/work/period vector and actual segment/work causal-component separation under c_road_maintenance, with original physical equation, units, applicability domain, calibration and matched all-user observations; the load-related component uses actual applicable axle-equivalence evidence, not a new reviewer-created methodology contract; allocate its load-related component by target equivalent-axle-km/all-user same-period equivalent-axle-km under pool; allocate evidenced non-load common-service components by all-user actual segment vehicle-km as the candidate PCR convention. Do not invent a universal axle exponent, traffic share or road factor. Actual independently identified exclusive work uses its direct vector path first. Road construction and maintenance vectors enter freight B exactly once; source ownership must exclude road components already contained in another vehicle/carriage source. Missing original road inventory, causal-component evidence, applicable model/coefficients, all-user traffic or load data makes freight incomplete; an established applicable physical method cannot switch to economics because normal data are missing. |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | stock and accepted output | Primary foreground record | original copy/component IDs; ISBN/edition/title/print lot/pages/trim/paper/cover/ink/adhesive/binding/laminate/route g; O/P/I/G/R/C/T/retired; counts and measured net/gross kg/temperature/RH; original entitlement e/copy p/acceptance/closure; replacement/compensation; refunds and physical returns; original vectors; missing pages/wetting/mould/binding condition; actual child separation/material exchanges | Stock keeper checks edition, complete pagination, binding and original acceptance for each physical copy ID; log condition/exposure under book_condition and use calibrated scales separately for unpacked book, packaging and consignment gross mass. Signed handover/physical returns link e and original ID; refunds are separate. Execute c_output/c_stock/c_vector. Held rejects stay stock in actual condition. ISBN cannot replace individual-copy ID; external transfer requires original-vector custody receipts. | Item(s); kg | Every receipt/dispatch/return/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_sources | retail | source boundaries and capital | Primary foreground record | provider/process/configuration g; source original/hash; native D and same-period B; start/end gates; included/excluded components; direct/residual/attributed vectors; all-user drivers and capital lifetime; paper/ink/adhesive materials and recycled-content boundary; print/binding job, imposed area, machine-minutes, make-ready/spoilage/reprints and qualified copies at common dispatch gate; pulp/paper oven-dry mass/moisture method; recovered-fibre and coproduct allocation contracts; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; actual_target_V; physical_usability; all_useful_outputs; same_gate_values; twelve_month_price_records; source_opening_production_dispatch_closing_other_transfer_vectors; actual_dispatch_D; donor_receiver_component_ids; actual_recovery_gate; dedicated_mixed_collection_legs; recovery_preprocessing_resources; usable_fibre_D; recovered_virgin_quantities; paper_grade_grammage_condition; actual_ink_coverage_laydown;| Source owner obtains original provider or owned-operation records, checking source_gate/ownership/upstream/capital and every beneficiary per component. Verify print-lot/paper/cover/binding fit, common gates and failed resources; no generic printing factor. Derive native D and resource B from real originals, retain review references; missing upstream material/allocation/moisture-method evidence stays incomplete, never defaulted.  Responsible source owner collects all-beneficiary component Full/D and matching covered-demand receipts, actual remaining fixed drivers, target vectors and original B closure. Sign usable physical evidence or mandatory c_upstream_value complete twelve-month gate valuation/output/stock records. For c_recycled obtain actual donor/receiver component and collection-leg ownership, virgin/recovered feeds, measured yield/dry-wet basis, MRF/preprocessing resources and reject/final recovery receipts; reconcile included/excluded resources across both sides once. Verify actual common-sheet grade/grammage/condition and ink coverage/laydown before area attribution.| native component/output units; currency; currency/output unit; m2; kg | Every provider/configuration/source-period change | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_freight | retail | road carriage | Primary foreground record | tour/vehicle/consignment/leg IDs; start/end; gross payload kg; loaded/empty km; fuel/resources; direct allocations; all beneficiary tkm; road segment/lane IDs and actual vehicle-km including empty travel; road construction source/hash/included components/lifetime; all-class lifetime traffic and remaining-use forecast; maintenance work/period vector; reviewed axle-equivalence method/units/coefficients; measured axle loads and target/all-user equivalent-axle-km; road ownership and inclusion flags; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; actual_target_V; physical_usability; all_useful_outputs; same_gate_values; twelve_month_price_records; source_opening_production_dispatch_closing_other_transfer_vectors; actual_dispatch_D;| Logistics owner matches calibrated gross weighing to signed consignment, GPS/odometer and source B. Define closed tour before allocation and retain every return/failed/empty leg. Execute c_road; freight mass includes carried packaging, unlike bound book net mass. Logistics owner links GPS/odometer segment passage to actual road-provider original inventory and all-user traffic records. Verify lifetime driver/forecast and period maintenance method before road-source admission; retain calibrated axle-weight records or exact validated original load records, same-method all-user denominator and full uncertainty. Reconcile road component IDs against the carriage/vehicle source boundary; add each excluded road vector to tour B once, preserve already included vectors, and mark missing road evidence incomplete rather than zero.  Apply pool/c_target_resources with exact same-component covered-demand receipts and observed full native A, with original B reconstruction; actual target events use c_services component vectors and homogeneity evidence, not label-based averages. Road provider supplies c_road_maintenance cause split, actual original model/domain/calibration/LEF and complete matched traffic records where relevant.| kg; km; tkm; vehicle-km; equivalent-axle-km | Every leg and consignment | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_activity | retail | space, labour, power and payment | Primary foreground record | site/component; occupied m2; start/end h; person-minutes/asset-hours; calibrated meter kWh; temperature/RH/rain incident/exposure; typed authorization/capture/refund/failure event IDs/counts; H_pay/V_terminal; component B_e/n_e/V_remote; whole V_payment/H_pay; zero-hour absolute vectors; display-copy stock/capital ID and fate; other users; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; actual_target_V; physical_usability; all_useful_outputs; same_gate_values; twelve_month_price_records; source_opening_production_dispatch_closing_other_transfer_vectors; actual_dispatch_D;| Operations owner logs all setup/idle/clearing/claims time and measured area, calibrated meter readings and actual environment/condition under book_condition. Payment owner obtains same-type event resource pools and counts, not fees. Resolve component ownership before pool/c_services; whole-payment source for the same H_pay cohort includes remote vectors once and retains responsible zero-hour vectors. Include all capital/idle/setup; no rated-power replacement for metered electricity; conditional absence needs positive evidence.  Log probe location beside the book stock and instrument timestamps; environmental data are condition metadata, not an inferred water-transfer amount or imposed setpoint. Apply pool/c_target_resources with exact same-component covered-demand receipts and observed full native A, with original B reconstruction; actual target events use c_services component vectors and homogeneity evidence, not label-based averages. Road provider supplies c_road_maintenance cause split, actual original model/domain/calibration/LEF and complete matched traffic records where relevant.| m2*h; h; kWh; degC; %RH | Every shift and event; meter at boundaries; temperature/RH at receipt, setup, closure and incidents | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_packing | retail | merchant bag | Primary foreground record | bag ID/material/lot/source/condition; original unused measured gross kg/tare kg/net k_j; O_unused/P_new/I_unused/C_unused/T_unused original-ID sets and mass equivalents; earliest U/F/S event/time; reuse/physical return/actual scrap IDs; consumer-retained IDs; original inherited vectors; current physical mass and directional additions/losses; calibrated scale/container ID | Stall stock owner weighs each identified kraft bag on a calibrated scale at its first entry into unused stock, retaining that original net mass k_j; before first withdrawal independently verify current mass and condition without overwriting original k_j: gross is bag plus weighing container; tare is the separately weighed empty same container at matching condition; k_j=gross-tare. A direct bag weighing with a zeroed pan records tare=0 explicitly; never call the bag itself tare. Record actual conditioning/state, resolution and uncertainty without default dry-mass correction. Scan every receipt, first use, reuse, scrap/loss, transfer and closure; reconcile the disjoint c_bag ID sets and original vectors, plus separate actual physical-mass/waste records. Later discard after use creates waste, not another K_bag. Verify exact uncoated kraft identity; other materials require their own card. Opening and externally incoming unused stocks must carry original weighing/state/vector receipts; missing originals remain incomplete, and current reweighing cannot fabricate the original manufacturing basis. | kg | At each bag first unused-stock entry and before first withdrawal; every receipt/use/reuse/return/scrap/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_waste | retail | waste generation and service-chain entry | Primary foreground record | waste/original-copy/parent-child IDs; paper/cover/ink/adhesive/laminate and actual wet/dry condition; J/E/gross dispatch/receiver returns/stage acceptance/final completion; W_open/W_close; actual kg/condition; B/D; external I; T_in/T_out; directional M_in/M_out species/medium/method/bounds; net handoff N; final outstanding responsibility; whole-book acceptance contract/actual separated pages-covers and packaging; donor_receiver_component_exclusions; actual_recovery_preprocessing_final_receipts;| Waste owner separately weighs whole-book waste carriers, removed paperboard boxes and kraft bags on calibrated scales, recording moisture condition and receiver contract. Under c_waste distinguish generation, first entry, repeated dispatch, acceptance and final completion. Separation retires parent mass; actual children do not repeat J; verified whole-book acceptance needs no artificial split. Retain zero-accepted failed/partial resources; verify directional exchanges under occurrence, never infer water/emissions from mass difference. Interim custody reconciles stock only, not final completion; retain unresolved fate and responsibility.  For recovered-material output reconcile donor/receiver resource and collection-leg ownership under c_recycled, without relaxing actual final recovery/reject-treatment completion proof.| kg | Every generation/dispatch/return/acceptance/completion | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | For each applicable shared source component, retain exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. For an already-residual source reconstruct original B_k as R_k plus all original complete Full_ik and partial D_ik vectors, with their complete component coverage and matched demand receipts; R_k alone cannot certify full closure. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. For this PCR current retail-service component reconstruction, X_target=X_gross is the pre-stock-carry vector included in X_total; independently observe the complete same-scope current-period native A. goods_vector/c_vector alone transfer X_u with outgoing original stock once after assembling X_total. Do not subtract that stock vector in a component source factor and again in V_out. A source already reported net of the same outgoing-stock carry is admitted only with exact disjoint carried component IDs and X_u receipts that reconstruct gross X_total=net vector+that carried vector before applying the single goods_vector subtraction; missing carry status or reconstruction is incomplete. Upstream goods component allocation likewise retains its production vector until c_upstream_value separates actual dispatch and stock; do not apply a retail-stock carry at that stage. Raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the stock/resource carry belongs exclusively to goods_vector/c_vector on the assembled current-period vector, not component sources or both paths. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_road_maintenance | freight | Road/source owner separates actual work components by engineering work records, pavement/structure condition and diagnosed distress cause, not an arbitrary burden percentage. Direct exclusive work is removed with its matching demand. For load-related remainder, retain the applicable original segment/pavement/vehicle/axle-type model and its native equation, coefficient source/version/hash, load/structure/terminal-condition applicability, calibration/validation and uncertainty. Where the applicable model uses load equivalency, calculate E_j=sum over actual passages and axle groups (n_axles*LEF_actual*segment_km); LEF is dimensionless relative to the declared reference axle, E has equivalent-axle-km. Use actual axle grouping, spacing and calibrated load records (vehicle plus payload) and matching pavement type/structure/serviceability; coefficients cannot be copied from an illustrative table or universal axle exponent. Apply the same method to ALL user classes in the same segment/lane/direction and period; V_load,j=R_load*E_remaining,j/sum_all_remaining E under pool. Do not multiply lane/direction proportions again after traffic has already been restricted. For separately evidenced non-load common-service work use V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km as this PCR usage-attribution convention; it is not a claim of equal pavement damage. Mixed load/non-load work requires an evidenced component inventory split, not the same entire vector under both drivers. Keep original resource B/Full/D/R closure and complete tour vehicle-use driver before cargo allocation; road V enters tour B once. Missing diagnosis, source equation/coefficients, traffic or calibration is actual evidence incompleteness; no newly invented test, coefficient or economic bypass. FHWA HCAS supports distinguishing capacity/load/distress responsibilities as cost guidance; the full-LCI vector split and non-load vehicle-km rule are authored candidate PCR policy. | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_output | retail_service | Q=sum 1 over fulfilled original entitlement IDs e linked to one finally accepted retained complete bound book p; Q>0. Replacements and free compensation retain all burdens and gross movement IDs without extra e. A genuinely separate new purchase requires a distinct final unit; refund alone changes neither physical R nor fulfilment. Record non-Q compensation outputs in the physical ledger. | entitlement_IDs; final_article_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; book_waste | For each complete-unit parent ID reconcile O+P+I+R=G+C+T+retired; I is external stock, G/R are gross customer movements including replacements/compensation. A held reject remains C in actual state, not automatic loss. Retirement marks actual removal to waste/loss or separation, with destination evidence; it is not another physical outflow after the child transfer. When separated, reconcile each actual component count and measured mass independently, recording T_in/T_out and external material additions/releases; the same physical material cannot remain on the parent ledger. Complete-stock cards admit only intact complete declared g; damaged/incomplete stock, separate components require actual state-specific cards and original vector lineage before completeness. Retiring a token creates neither goods manufacture nor Q; on-stall reassembly/manufacture is excluded by scope_gate. Reconcile net bound book mass separately from packaging and freight gross mass; unknown movements or external exchanges remain incomplete. Book wet mass varies with environment; copy-count reconciliation cannot establish material balance. Measure actual material transfers independently; do not bury unmeasured moisture gain/loss in a loss residual. | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_upstream_value | goods | For each upstream economic component k, declare its separation gate/period, gross B_k or evidenced already-residual R_k and disjoint complete/partial direct vectors. Reconstruct gross closure as original B_k=R_k+sum original complete Full_ik+sum original partial D_ik; R alone does not evidence full coverage. Retain F only for complete same-component attribution with evidence that no part of that beneficiary remains in R; X_i=Full_ik for F. All other actual useful residual beneficiaries form J, including partially direct outputs; direct D_j within J is added once, not another whole output exclusion. The common residual is fixed to every j in J at that gate: v_j=q_j*p_j, s_j=v_j/sum_J v, X_j=D_j+R_k*s_j. Sum_F Full+sum_J X must reconstruct original B. Monetary shares do not purport to measure physical demand already covered by D and cannot authorize physical-driver subtraction. q_j is independently measured qualifying production in that output native unit, including closing stock and useful output retained internally for an actual function; p_j is its matching undistorted average same-gate price per native unit over the preceding twelve complete months, common currency and price basis. Compute p_j as the total evidenced comparable same-gate value over the window divided by its corresponding sold native quantity, after common-currency/reference-price-basis conversion; use evidenced representative same-function gate transactions for an internally retained or unsold output. Retain actual monthly quantities/values, currency conversion and evidence for the whole window; verify representative production conditions and remove documented brand, related-party or supply-constraint price distortions with evidenced same-function market values, never a modeller preferred quote. If representative comparable twelve-month gate values cannot be established, keep the affected pool incomplete; do not invent prices or silently use retail exit prices for intermediate outputs. No price of disposed waste, disposal fee, negative burden, omitted zero/negative-valued useful output or zero value denominator is permitted; classify actual destination and establish a defensible positive value for every useful output before completion, otherwise block that pool. Products with the same essential function are grouped before valuation; a homogeneous group splits its vector by measured same-state output mass, not consumer brand premium. Include all groups in one denominator, and add only disjoint direct post-separation operations. Quantify sensitivity to documented actual gate-price variability and the supported physical alternative where one exists; do not invent a physical coefficient solely for sensitivity. These sensitivity results do not replace the fixed baseline. Twelve-month valuation is this PCR fixed convention, not a period prescribed by the source. Supplier/source owner signs component scope, physical-usability decision, output destinations, values and all-member closure. Reconcile opening inherited vectors plus current production/direct operation vectors with disjoint dispatch, closing-stock and other-transfer vectors by original lot. A homogeneous lot split carries its original production share, not a new share based on moisture-changed mass. Production losses and their treatment remain in useful outputs once; later stock loss retains original-cohort responsibility. Only actual dispatch V_dispatch divided by its matching measured dispatched complete-volume D is an admitted goods factor; never full-period X divided by dispatch while also carrying unsent stock. | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_vector | goods; opening; incoming; carry; transfer | Use mutually exclusive original M_u, historical H_u, current X_total and outgoing sets defined in goods_vector. V_in=sum over S_O union S_P union S_I (M_u+H_u); V_out=sum over S_C union S_T (M_u+H_u+X_u); V_service=V_in+X_total-V_out; result=V_service/Q. Physical P/Q, O/Q, I/Q use their own M_u+H_u factors; C/Q and T/Q transfer exact receipts only. Other inputs compose X_total and are not added again to the vector result. | S_O; S_P; S_I; S_C; S_T; M_u; H_u; X_total; X_u; Q; cp_stock; cp_sources | V_service/Q |  |
| c_recycled | goods; waste chains | This PCR fixes the recycled-content (cut-off) convention for actual recovered-fibre inputs and recovery outputs, using GHG Product9.3.6/Figure9.6; extension to complete LCI vectors is authored candidate policy, not a source endorsement. Previous product manufacture/use vectors remain with the donor; no inherited original manufacture vector or virgin-displacement credit is transferred with recovered fibre. Receiver owns actual material-recovery/sorting and recycled-material preprocessing (including actual deinking, repulping, cleaning/drying when performed), its transport/energy/water/capital/emissions and responsible process rejects through matched usable fibre output. Fix the transfer and collection interface from actual custody and process records: dedicated recovered-stream collection starts the receiver recovery source at its actual take-over gate; mixed-waste collection before actual take-over into the recovery process remains donor waste collection. Shared pre-gate collection is allocated once among all donor waste-generating streams by actual gross collected load/distance under pool, not charged again to the receiver. Receiver-owned sorting/reprocessing starts at the evidenced recovery-process take-over; its actual rejects retain receiver process responsibility. Each actual leg/equipment/work component has exactly one donor or receiver owner; a combined source is split by original component receipts before use, never charged in both. This is a declared allocation zero for historical donor manufacture, not assumed zero recycling resources. For each separate virgin or recycled source s, retain its own actual production resource vector and independently measured usable output; recycling sources include every receiver-owned operation and responsible reject resource once. Reconcile inherited opening, current production, actual dispatch, closing and other-transfer vectors under the stock clause of c_upstream_value, applicable to physical as well as economic sources. Set f_s=V_dispatch,s/D_dispatch,s only for the matching actual usable fibre dispatched on its measured dry/wet basis, never the full production vector over dispatch. For actual incoming fibre quantity m_s on that same source basis, V_fibre_input=sum_s(m_s*f_s). Do not sum virgin and recycled vectors then divide by a recycled-only output denominator. An actual common blended-pulp source instead reconstructs its full disjoint vector and matching total blended usable-output dispatch D before one normalization. Positive resources with zero usable output retain absolute source-owner responsibility; no zero-denominator factor is admitted. Keep measured feed/usable-fibre/reject/water/transformation and stock vectors; recycle yields/quality/fractions are not defaulted. Internal same-system scrap recirculation is not another external recovered input and cannot cut off already owned manufacture. Actual outgoing recovery material receives no avoided virgin credit or second waste-treatment vector. Complete retail treatment sources include only donor-owned waste components and exclude receiver-owned recovery/preprocessing already allocated to the next system; exact component/leg exclusions and receiver confirmation must reconstruct the full physical chain once across both systems. Final-fate completion under c_waste still requires actual receiver processing/recovery and reject final-treatment evidence; an interim custody receipt alone is insufficient. Source owner must reconstruct any incompatible supplier recycling allocation before admission, with no selectable method menu. | donor_receiver_component_ids; original_source_version_hash; actual_transfer_gate; dedicated_vs_mixed_collection_legs; virgin_recovered_quantities; dry_wet_basis; usable_fibre_D; recovery_preprocessing_resources; process_rejects; stock_vectors; final_recovery_and_reject_receipts; actual_source_quantities_m_s; source_dispatch_vectors; source_dispatch_D; blended_source_coverage | V_fibre_input; source_factors_f_s; donor_waste_vector; receiver_recovery_vector | ghg-product-2011 |
| c_bag | bag; paper_waste; paper_chain | For each original never-used bag ID j record its original unused net mass k_j in kg and its original supplier/lot burden vector. Use mutually exclusive first-consumption IDs: first customer-retained use U, first service use F (including failed-sale/display use), and unused scrap/loss S; a bag appears in only its earliest qualifying set. K_bag=sum_j k_j over U union F union S. Equivalently K_bag=O_unused+P_new+I_unused-C_unused-T_unused, all terms in those original-ID net-mass equivalents; O is never-used opening stock, P new receipts, I externally transferred never-used stock, C still-unused closing stock and T unused outward transfers. Incoming O/P/I ID sets are mutually exclusive within the incoming side; outgoing C/T ID sets are mutually exclusive within the outgoing side. The same original ID may legitimately occur on both sides. Record actual custody movements separately: first use followed by scrap is F only for K_bag and later waste J once, never both F and S. A reused/returned bag preserves its original first-consumption ID and does not enter P_new/I_unused or trigger another manufacture charge. Previously used outside bags with unresolved inherited burdens require actual state-specific custody/source records and a separate card before completeness, never a new-bag factor. Original unused opening/incoming bags use their original source vectors, not a second new-production event. Sum source-specific consumed vectors over the same original IDs, divide by Q once, and never multiply a blended mass by a mismatched new-bag factor. Record changing physical bag mass separately from original-mass-equivalent K_bag: moisture, contamination or damage cannot create a second bag or silently revise its original manufacture burden. Measure actual waste handoff kg separately under c_waste. Supplier-original product packing stays in goods; this card concerns only merchant-added kraft bags. Consumer-retained bags are outside retail waste until actually returned into responsible waste custody. This method assigns the complete original bag manufacture vector to the first-consumption cohort and creates no separate bag-manufacture capital amortization. Later reuse counts only actual new handling/cleaning vectors. Inherited used bags need original first-consumption and already-charged receipts establishing zero residual manufacture; never repeat historical full manufacture or add a capital reuse share. An outside used bag with explicit still-unallocated custody vector transfers it once through a state-specific card; unproven residual vectors remain incomplete. | original_bag_IDs; k_j; O_unused; P_new; I_unused; C_unused; T_unused; U; F; S; source_vectors; Q; cp_packing | K_bag and consumed_bag_vectors/Q |  |
| c_normalize | all inventory rows | Collect native activities A_i independently (units, h, m2*h, kWh, tkm or kg); a_i=A_i/Q is the card activity. Let V_i denote the attributable resource vector after pool allocation. For an exact source with native D_i>0 and matching resource B_i, V_i=A_i*(B_i/D_i) only if B_i/D_i is already the exact applicable factor; otherwise allocate component vectors first and use V_i/A_i for A_i>0. Already-attributed V_i contributes V_i/Q directly and is never multiplied by B_i/D_i again. Retain responsible V_i/Q when A_i=0. Card native totals are P,O,I,C,T units; A_target tkm; A_storage,A_stall m2*h; H_handling,H_pay h; E_electricity kWh; K_bag kg; E_book,E_board,E_paper unique first-entry kg; N_book,N_board,N_paper net external waste handoff kg. Q is fulfilled original entitlements. Convert g/1000 to kg, minutes/60 to h, kg*km/1000 to tkm; any required unit-to-kg factor must use actual matched net kg and unit count, never a default weight. | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum actual payload_kg*loaded_km/1000. Fix the closed tour and all beneficiaries before allocation. B is the vehicle/driver/fuel/maintenance/capital vector for every loaded/empty/idle leg; vehicle capital uses all-user vehicle-km under capital and enters B once. For each same-component pool apply pool/c_target_resources complete Full and partial D with matching covered load-distance; share R over all remaining same-component actual load-distance d, V_j=D_j+R*d_j/sum_J d. Native full A_target remains independent and unchanged, not the remaining allocation driver. With A_target>0 factor=V_target/A_target and resource contribution=factor*A_target/Q. Already-attributed vectors and responsible zero-loaded failed tours use V_target/Q directly; no full-B reallocation after direct subtraction. The card activity A_target/Q remains tkm, never a resource vector. Add the actual segment road construction and period-maintenance vectors specified by capital to this same tour B before direct/residual allocation, using actual target vehicle-km and contract-native equivalent-axle-km for every loaded/empty segment. These are infrastructure attribution drivers, distinct from cargo tkm A_target; never replace all-user road denominators with cargo tkm or apply a road vector twice. Record the exact road-included/road-excluded provider boundary; an already road-inclusive carriage source cannot receive another road charge. Unverified road source coverage or absent segment/traffic/method data blocks complete freight production. | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; component_ID; complete_F; partial_D; Full; matched_covered_load_distance; remaining_d; original_B_reconstruction; target_V;| A_target/Q and V_target/Q |  |
| c_services | storage; stall; handling; payment; electricity | A_storage and A_stall=sum occupied_m2*hours at separate gates; H_handling=sum person_hours; E_electricity is nonoverlapping attributable meter kWh; H_pay=sum occupied terminal hours for the exact target cohort. For each remote component first apply capital and pool using its own all-user driver. Retain every actual target authorization/capture/refund/failure event ID and its attributable component vectors under pool/c_target_resources; V_remote is their disjoint sum, excluding terminal/other-owned components. Keep all-user typed event-cell B_e and n_e for reconciliation. Only component-wise actual task/meter evidence proving complete per-event vector homogeneity including capital, idle/failed resources and shared uncertainty, with target component sum equal to target_count_e*(B_e/n_e), permits that identical expression of the already reconstructed V_remote; matching labels/provider/result alone do not admit an average factor. Do not add different physical drivers or duplicate component vectors when assembling B_e. V_payment=V_terminal+V_remote with disjoint ownership. For exact target H_pay>0 define the whole-payment factor f_payment=V_payment/H_pay; multiply f_payment*(H_pay/Q) once. This source factor includes both terminal and remote resources; do not append V_remote again. For H_pay=0 retain responsible V_payment/Q as an explicit absolute vector alongside zero native h; missing remote evidence is incomplete, not zero. Terminal lifetime and remote-component idle/setup remain fully assigned under capital. | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; actual_target_event_ids; target_component_vectors; all_beneficiary_component_drivers; component_homogeneity_proof; shared_uncertainty;| native_activities/Q and V_payment/Q |  |
| c_waste | book_waste; board_waste; paper_waste; book_chain; board_chain; paper_chain | For each physical stream s measure W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s. J is newly generated waste from goods, I is external transferred waste with inherited vectors, T_in/T_out are actual within-boundary transformation or separation transfers, and M_in/M_out are independently measured or exact-method bounded directional external mass exchanges with named species/medium and owner under occurrence; unknown terms are not zero. Parent retirement is a token event: if actual separation occurs, transfer parent mass once through T_out to nonoverlapping child T_in, never add child mass again to J. A verified printed bound book waste carrier needs no mechanical separation. Waste output cards are net external handoff N_s=gross_dispatch_s-receiver_returns_s, not generation J_s; returns never subtract from J. N includes actual repeated movements netted at the same handoff gate/period, whereas E_s is unique first chain-entry mass. The full-chain factor B/D applies once to E_s; redispatch/internal stages do not retrigger it. Additional failed/partial V_s/Q enters only with proof it is absent from the full-chain factor, even if accepted mass is zero. Record stage acceptance and final completion F with original IDs; complete treatment closure requires final W_close=0 across the responsible chain and evidenced final treatment completion of every chain. Interim custody handoff may reconcile site stock and must carry exact residual vectors and outstanding responsibility, but cannot establish final completion or erase responsibility. Outstanding stages or missing final fate keep the chain and data production incomplete until the final responsible receiver completion record is obtained. Outputs carry physical N_s/Q only, never a second treatment vector. | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |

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
| v_reference | retail_service | Require Q>0, original eligible handover and entitlement closure, exactly one final complete bound book per e and at most one e per final unit. Replacement/free compensation remains in physical ledger and responsible burdens without extra Q. Reconcile parent tokens and physical children separately; held rejects are not waste removal. |
| v_resources | all inventory rows | Require complete source gates, fixed stage allocation and lifetime drivers, one owner per component, counted original vectors, actual waste stages and once-only normalization. Parent and child masses cannot both count. Missing data makes production incomplete, not zero or passing. |
| v_identity | all inventory rows | Complete official direct-read binding and bilingual identity checks before asserting verified flow identity; unbound methodology does not authorize fabricated UUIDs or complete TIDAS validation. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive bound books market-stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Completed data production for exact g and admitted stall route |
| excluded_use | Bare retail margin; entire CPC leaf; bound books lifetime equivalence; uncollected default dataset |
| required_metadata | g and edition/paper/cover/binding/printing configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, cohort reconciliation and uncertainty; no publication approval |
| update_trigger | Configuration, route, provider, gate, method, occurrence or lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route classification; no quantity factor |
| unsd-62451 | official_guidance | UNSD CPC 3.0 subclass 62451; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62451 | Printed books322 and other leaf goods; supports narrower relation |
| wokingham-books | handbook | Wokingham Market Traders, The Stalls; https://www.spanglefish.com/wokingham-market-traders/index.asp?pageid=540633 | Trader original new-book stall case; not current schedule or measured inventory |
| nara-books | official_guidance | US National Archives, Preserving Books, Prologue Summer 2015; https://www.archives.gov/publications/prologue/2015/summer/preserving-books.html | Book materials, handling and environmental damage; no transplanted preservation setpoints or presumed equipment |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf| Physical relationships that can be established and used, then other relationship such as economic value when unavailable; actual price representativeness. Knowing a physical mechanism is not evidence of a usable allocation relationship. Full-LCI application and fixed branch choice are authored PCR policy.  §9.3.6 printed73–74/Figure9.6/Box9.3 and endnote11 printed77 support recycled-content allocation and actual collection interface; this PCR fixes that method with explicit donor/receiver component ownership. |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | Supports actual useful delivered-energy content allocation as an alternative for process heat; return enthalpy and all useful outputs required, no default efficiencies imported. This PCR fixes that existing separated energy-pool alternative and applies its share to the complete corresponding LCI vector as authored policy. |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA 1997 Federal Highway Cost Allocation Study, Executive Summary, Allocation of 2000 Federal Highway Program Costs. Cost responsibility source supports capacity/load/distress distinction, not a direct environmental-LCI allocation standard; candidate PCR operationalization explicit. |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA Traffic Monitoring Guide2022 AppendixF §§F.1–F.3: actual axle-group/load counts, applicable pavement-specific LEF, observed/forecast traffic and lane/direction matching. No illustrative coefficient or universal axle exponent adopted. |
