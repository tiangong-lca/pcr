---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-other-04578b79
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new wooden decorative objects

## 1. Scope and Applicability

Reusable class methodology; apply every projected gate and collection rule. No observed retail quantity, compliance threshold or product life is inferred from a source case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-other-04578b79 |
| classification_refs | CPC 3.0 62446; narrower |
| covered_products | New finished non-powered wooden decorative objects made by carving or cut/scroll-work, handed over intact at a staffed market stall. Include solid-wood and assembled wooden ornaments with their original integral supports or hanging fittings; actual wood species, solid/laminated/panel construction, adhesive and coating/finish, decorative function, dimensions, mass, moisture condition and components define configuration g. Coated and uncoated articles, makers, sizes and designs form a reusable class, without a brand or SKU restriction. Decoration rather than structural, electrical, play or food-contact service defines this boundary. |
| excluded_products | Exclude furniture, structural wood products, toys, kitchenware, powered articles, musical instruments, wickerwork, cork goods, used/refurbished goods, loose replacement parts, rental, and on-stall cutting/carving/coating/repair. Their functional, material, emission or use-cycle methods differ. A multi-object set is not one object: retain a separate original entitlement for each separately delivered article or exclude an inseparable set from this reference. Consumer travel/use/disposal after retained delivery is outside; responsible retailer returns, cleaning and waste stay inside. Store, Internet/mail-order, vending and door-to-door transactions are outside this stall route. Roofed and maker-operated stalls remain eligible with explicit manufacture/retail gates. |
| representative_product | Intact wooden carvings or scroll-work ornaments across makers, species, construction and sizes |
| production_route | Wood sourcing/preparation -> cutting/carving/assembly/finish -> supplier dispatch -> freight/storage -> stall sale -> retained handover and responsible waste closure |
| market_state | New intact finished wooden decorative objects; construction, finish, moisture condition and supplied components declared by g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of new wooden decorative objects |
| How much | One fulfilled original delivery entitlement for one complete wooden decorative object g |
| How well | Intact, originally accepted, declared wooden configuration and intended use, with recorded original acceptance criteria |
| How long or cycle | Closed original cohort through original entitlement and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of new wooden decorative objects |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and species/construction/finish/moisture/component configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Number of items | Item(s) | One Item(s) is one original entitlement fulfilled by a final qualified complete wooden decorative object; Q under c_output is not physical dispatch, wooden decorative object, refund or order count. |
| m_units | all inventory rows |  |  | Use c_normalize once; independently collect all native activities and actual net/gross mass. No fixed mass per unit or material density is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch wooden decorative objects carrying full upstream vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62446 narrower |
| recursive_input_rule | Internal returns preserve original IDs and vectors; no repeated retail recursion |
| upstream_dataset_requirement | Exact g/gate/hash and fixed upstream stage contract; exact reviewed measurement records only when mass adjustment applies |
| disclosure | g and species/construction/finish/moisture/component configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New finished non-powered wooden decorative objects made by carving or cut/scroll-work, handed over intact at a staffed market stall. Include solid-wood and assembled wooden ornaments with their original integral supports or hanging fittings; actual wood species, solid/laminated/panel construction, adhesive and coating/finish, decorative function, dimensions, mass, moisture condition and components define configuration g. Coated and uncoated articles, makers, sizes and designs form a reusable class, without a brand or SKU restriction. Decoration rather than structural, electrical, play or food-contact service defines this boundary. Exclude furniture, structural wood products, toys, kitchenware, powered articles, musical instruments, wickerwork, cork goods, used/refurbished goods, loose replacement parts, rental, and on-stall cutting/carving/coating/repair. Their functional, material, emission or use-cycle methods differ. A multi-object set is not one object: retain a separate original entitlement for each separately delivered article or exclude an inseparable set from this reference. Consumer travel/use/disposal after retained delivery is outside; responsible retailer returns, cleaning and waste stay inside. Store, Internet/mail-order, vending and door-to-door transactions are outside this stall route. Roofed and maker-operated stalls remain eligible with explicit manufacture/retail gates. UNSD62446 includes wooden products of group319 and UNSD624 admits market stalls. The Country Craft Market original lists wood carvings and hand-cut wooden scroll-work at identified stalls. It establishes an actual route and class case, not species, moisture, finish composition, transactions or inventory for every admitted configuration. | unsd-624; unsd-62446; country-craft |
| reference_gate | retail_service | One Item(s) means one fulfilled original commercial entitlement e for one complete wooden decorative object g linked to exactly one finally retained originally accepted object p after entitlement closure. Replacements fulfil the same e; extra free compensation bears burdens without Q. Refund alone cancels neither original acceptance nor physical retention. One object cannot fulfil two e; close a returned/rejected original e unfulfilled before resale under a new e. Rejects, lost, unresolved or destroyed objects cannot fulfil e. Record original intactness, promised components, function and agreed acceptance. Different designs, sizes, masses and lives are not functionally equivalent merely because counted. |  |
| wood | goods; electricity; handling; wood_waste; wood_chain | Record original species/wood origin, construction and actual component composition, coating/adhesive chemistry and cure state, original fittings, net mass and moisture condition. No generic wood density, moisture or carbon fraction is permitted. Wood, bound water and attached finish remain the goods carrier, not separate retail purchases or emissions. Retail conditioning, sorption/desorption and finish release require directional species/medium evidence under occurrence, even if net mass is unchanged. For each actual exposure interval use an independently reviewed exact material/finish/temperature/humidity/history record giving cumulative inward and outward kg per original object and species, with measurement method, blanks, detection bounds and uncertainty; sum matched nonoverlapping intervals once without multiplying time or area again. A rate record is admitted only with explicit native rate unit and exact integration/geometry method. Do not use water mass loss as organic or CO2 release. Existing dry-basis data require an exact reviewed moisture method: dry-basis w=(m_wet-m_dry)/m_dry implies m_dry=m_wet/(1+w), whereas wet-basis x=(m_wet-m_dry)/m_wet implies m_dry=m_wet*(1-x); fractions, sampling estimator, conditioning and whether finish is included must match. Retail net-mass change never rescales inherited original manufacturing vectors. Preserve verified upstream biogenic-carbon origin, uptake, content and release ownership without adding another uptake credit or assuming storage permanence. No routine destructive laboratory run is presumed; actual required testing admits only the complete source_gate native-run contract and nonduplicated specimen goods and residue responsibility. A wooden waste carrier may be an intact object with attached finish/fittings or recovered fragments of one original ID kept as one measurable carrier, only when the exact receiver contract verifies that actual composition and recovered state at the same gate. Such verified same-contract fragments do not require mechanical splitting or duplicate cards. Separately collected or transferred children with distinct composition, physical state, medium or receiver acceptance require separate atomic cards before completion, including separated fittings, finish, airborne dust or cleaning residues; a whole carrier cannot conceal these children. Record their actual masses and remove them from the retained carrier mass once. Retire parent mass before children; never infer elementary releases from contained mass. Temporary display remains stock. Permanent display transfers the original vector once through T to handling-owned K_display, allocated on all-user lifetime display-hours under capital; later used-asset sale is outside this new-goods scope and final waste retains responsibility. |  |
| packing | bag; board_waste; paper_waste; board_chain; paper_chain | For each original never-used kraft-bag ID u retain its original unused net mass m0_u in kg: directly weigh each unused bag and subtract its actual weighing-container tare from gross mass; independently weigh the lot for reconciliation, never substitute a default or inferred per-ID mass. This is the original recorded moisture/state basis, not dry mass or current used-bag mass. Preserve m0_u across custody transfers; measure current physical kg, moisture exchange and contamination separately and never replace m0_u with them. On this fixed original-unused basis reconcile K_open+K_received+K_incoming=K_firstuse+K_unused_scrap+K_close_unused+K_unused_transfer. Each K is the sum of m0_u of its ID set: incoming sets are mutually disjoint and outgoing/first-consumed sets are mutually disjoint, but an outgoing ID naturally comes from an incoming set. K_firstuse is the first-ever use of that ID over its whole history, including a failed sale; never reset that flag for a new cohort. K_bag=K_firstuse+K_unused_scrap. Used bags do not enter any never-used set or K_bag. Charge each consumed never-used ID its exact original manufacture plus inherited unexpensed custody vector once, preserving those vectors on unused closing/transferred IDs; source-contained original packaging is excluded. Previously used bags carry only documented unexpensed residual vectors U_u, excluding manufacture/custody already charged in earlier cohorts. Allocate U_u by actual target occupied bag-hours divided by all-beneficiary actual plus documented forecast remaining occupied bag-hours; apply capital lifetime estimation, retirement true-up and zero-use responsibility rules to this residual only. Transfer the uncharged residual on closing/outgoing used IDs once. Add the attributed used-bag residual V_used/Q directly, never K_bag times a fresh-manufacture factor and never a second allocation; proven fully charged historical bags have zero manufacture residual, while missing history is incomplete. Current reuse handling/cleaning is owned only by its existing service cards and is not included again in U_u. Record reuse, physical deterioration and final waste by original ID; a used bag and its waste are one lineage. Weigh unpacked wooden goods separately; packed-goods gross mass includes bag/other packaging, whereas bag gross weighing includes only the bag lot and its weighing container. Other material requires its own card; no default packing occurrence. |  |
| gates | all inventory rows | Goods start at actual forest/raw-material extraction and include cultivation/harvest, land-use and carbon accounting where applicable, sawmilling, drying/conditioning, solid/panel manufacture, adhesives, cutting/carving, assembly, sanding, coating/cure, fittings, protective packaging, capital, losses, emissions and transport through supplier dispatch. Retail begins at dispatch and includes freight, off-stall storage, setup/display/sale, payment, cleaning, returns and responsible waste; no gap or overlap even for maker-operated stalls. Opening/external stock carries original manufacture and historical custody separately. Internal customer returns create no new purchase. Consumer display/use is outside; actual retailer cleaning and directional material exchanges remain included. |  |
| source_gate | source-linked cards | Admit a bounded goods/service source only with actual provider or owned-operation contract, configuration, entry/end gates, native output D>0, matching period full resource vector B and hash. B includes all setup/idle/failed activity, personnel, space, equipment manufacture/lifetime/maintenance/end-of-life, energy, water, actual materials/emissions and waste. Retain all-beneficiary drivers. Invoice value is not an activity model. Missing provider resources blocks completeness. A commissioned test, if actually needed, requires method/configuration/run-specific native output and full staff/instrument/space/energy/water/reagent/courier/residue accounting; never invent routine laboratory occurrence. D>0 is required only for a native rate factor. A genuinely zero-output responsible source retains its original component IDs and exact absolute vector, outside every positive-output rate numerator and with its named original causal cohort; no division, invented output or silent omission. Unknown owner or original Q remains absolute/incomplete. |  |
| ownership | all inventory rows | Freight owns vehicle/driver/fuel and exact road components; storage owns off-stall space and included utilities; stall-space owns pitch/shelter and included lighting/cleaning; handling owns labour and display tools absent from stall-space. Payment owns disjoint terminal/remote components. Wood, original coatings/adhesive, integral supports and original supplied fittings and packaging already included in goods cannot be purchased again. Additional retailer wrapping or cleaning material requires its own material/state card when absent from an exact verified service source. Electricity owns only separately metered retail electricity excluded from all service factors. Every actual release and subsequent wooden/packaging waste chain has one owner. Concurrent distinct assets coexist; identical physical components cannot have two owners. |  |
| occurrence | retail | Before closure audit actual utilities, packaging, display consumables, cleaning substances and releases by site, g, state and exposure history. Claim measured occurrence or a bounded absence only from an existing independently reviewed same-scope original measurement/method record: retain exact method/version, object/material/condition applicability, directional species/medium, native unit, time/exposure basis, instruments/calibration, sampling/conditioning, detection or quantification bounds and uncertainty. Adopt a cumulative bound once per matching nonoverlapping exposure; integrate a rate over its declared time basis once, with no repeated area/time factor. Unknown exchange is not zero. Stock/meter/ownership records can establish absence of a purchased activity but cannot establish absence of opposing material releases merely from unchanged net mass. No new experiment or routine laboratory occurrence is presumed. If these records are unavailable, condition-specific occurrence remains incomplete until an exact reviewed method is admitted. Actual extra material, waste, emission or damaged/incomplete/component movement requires its own state-specific atomic card and protocol before complete data production. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new wooden decorative objects | required | scope_gate | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of new wooden decorative objects (`retail`)

#### Inputs

##### Product flows

###### New intact finished wooden decorative object of g (`goods`)

Physical supplier receipts P/Q; one counted item is one complete wooden decorative object with original packaging source included. Require actual g-specific upstream source under gates/upstream.

- Selected flow: New intact finished wooden decorative object of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: P / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Carried-over complete wooden decorative objects stock of g (`opening`)

Opening stock O/Q with original accumulated vector receipts; no new production factor. Damaged stock uses its actual recorded state and lineage, not this intact-stock card.

- Selected flow: Carried-over complete wooden decorative objects stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: O / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Externally transferred-in complete wooden decorative objects stock of g (`incoming`)

Externally transferred complete wooden decorative objects I/Q carry each original-ID goods and accumulated vectors, not new manufacture and not within-cohort customer returns. Damaged or incomplete-unit incoming stock needs state-specific cards before completeness.

- Selected flow: Externally transferred-in complete wooden decorative objects stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: I / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight carriage of wooden decorative objects consignments (`freight`)

Actual closed-tour payload activity A_target/Q under c_road, including returns; verified vector factor owns vehicle/driver/fuel and all empty/failed legs.

- Selected flow: Road freight carriage of wooden decorative objects consignments
- Flow property / unit: Transport performance / tkm
- Amount rule: A_target / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Off-stall wooden decorative objects storage space service (`storage`)

Actual occupied area-hours/Q at named storage gate, with bounded resource source, separate from stall.

- Selected flow: Off-stall wooden decorative objects storage space service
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

###### Wooden decorative object display and retail handling labour service (`handling`)

Responsible person-hours/Q for inspection, configuration verification, display, sale and claims, with source-owned tools as specified by ownership.

- Selected flow: Wooden decorative object display and retail handling labour service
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

K_bag/Q is first consumption (first-ever use plus unused scrap), including failed sales, in original unused net kg by bag ID: original unused gross mass minus actual weighing-container tare, not current used-bag mass. First-ever use never resets across cohorts. Used bags contribute only documented unexpensed residual V_used/Q directly under packing, not new material mass or new manufacture; current reuse handling/cleaning appears only in its service cards.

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

###### Treatment-chain service for recovered finished wooden decorative objects waste (`wood_chain`)

E_wood/Q is unique first-entry kg for the exact verified wooden carrier chain under wood, fixing original ID, intact or recovered-fragment state, actual composition and receiver contract. Same-contract recovered fragments within that carrier are not mechanically split; separately collected/transferred children with distinct composition/state/medium/receiver acceptance need separate cards with nonoverlapping mass and chain-resource ownership. Preserve partial/failed resources under c_waste without repeating first entry or the complete-chain factor.

- Selected flow: Treatment-chain service for recovered finished wooden decorative objects waste
- Flow property / unit: Mass / kg
- Amount rule: E_wood / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard (`board_chain`)

Removed wooden decorative object-box paperboard unique first-entry kg/Q with exact receiver chain; separate from wooden decorative object treatment.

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

##### Elementary flows

###### Water vapour from air (`vapour_in`)

Only actual directional water-vapour exchange across the retail object boundary from the exact matched-condition source under wood/c_exchange; excludes purchased water, water carried in goods and waste transfers. Sum cumulative kg once; do not infer it from wet-mass difference or invent drying tests.

- Selected flow: Water vapour from air
- Flow property / unit: Mass / kg
- Amount rule: W_vap_in / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange`
- Sources: 

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail of new wooden decorative objects (`retail_service`)


One fulfilled original entitlement to one final accepted retained complete wooden decorative object of g under reference_gate/c_output. Replacement and free compensation movements remain in G/R and all burdens without extra Q.

- Selected flow: Goods-inclusive market-stall retail of new wooden decorative objects
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Closing complete wooden decorative objects stock of g (`carry`)

C/Q with its exact original and accumulated vectors; closing stock is not Q and is disjoint from other transfers.

- Selected flow: Closing complete wooden decorative objects stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: C / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Transferred complete wooden decorative objects stock of g (`transfer`)

T/Q of other outgoing intact units, excluding closing C and customer G; retain original vectors. Actual damaged/component transfers require state-specific cards before completeness.

- Selected flow: Transferred complete wooden decorative objects stock of g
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

###### Discarded wooden decorative object waste carrier (`wood_waste`)

N_wood is net external handoff of the actual discarded wooden decorative object carrier (measured gross dispatch minus same-gate receiver returns). It may be intact or a recovered-fragment group of one original ID whose actual composition/recovered state is verified under the same exact receiver contract in wood; no mechanical split is required. Separately collected/transferred children with distinct composition/state/medium/receiver acceptance need separate cards and leave this carrier mass once. Generation J_wood is independent and never reduced by returns. The physical output carries no treatment vector.

- Selected flow: Discarded wooden decorative object waste carrier
- Flow property / unit: Mass / kg
- Amount rule: N_wood / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard wooden decorative object box (`board_waste`)


N_board is net external handoff of removed paperboard wooden decorative object boxes, gross dispatch minus same-gate receiver returns. Retained customer packaging is outside this waste; parent/child masses are disjoint. Generation J_board is separately recorded.

- Selected flow: Discarded paperboard wooden decorative object box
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

##### Elementary flows

###### Water vapour to air (`vapour_out`)

Only actual directional water-vapour exchange across the retail object boundary from the exact matched-condition source under wood/c_exchange; excludes purchased water, water carried in goods and waste transfers. Sum cumulative kg once; do not infer it from wet-mass difference or invent drying tests.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: W_vap_out / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exchange`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | For each exact component k fix original source/version/gate/period, all beneficiaries I, target membership and actual native driver under capital/c_road before allocation. F contains only beneficiaries whose complete directly observed vector Full and matching complete physical demand are removed together; J=I minus F retains partial-direct beneficiaries. Their disjoint partial direct vectors are T_j. Gross mode R=B-sum_F Full-sum_J T; already-residual mode uses the evidenced same R with original subtraction and demand-removal receipts unchanged; do not subtract again. For j in J independently measure d_remaining,j=d_total,j-d_covered,j in the SAME component/covered interval, then X_j=T_j+R*d_remaining,j/sum_J d_remaining. Full beneficiaries receive only Full. Direct work in a different component removes none of this demand; resource-value ratios cannot infer covered demand. Already-attributed exact target X is used unchanged, with no extra direct addition/share. Require nonnegative quantities, complete all-user/idle coverage and sum_all X=B. R=0 needs no division; positive R with zero/unknown remaining demand retains named causal absolute responsibility and incomplete attribution. Native full service A remains independently observed, not d_remaining; target factor=V_target/A with A/Q yields V_target/Q once, and positive zero-A X is absolute V_target/Q without invented activity. Preserve source versions and original-cohort corrections; no unrelated later cohort charge. Shared labour uses actual person-hours, space occupied area-hours and equipment occupied asset-hours, with component lifetime drivers under capital. Payment keeps c_services as the authoritative exact implementation; this rule does not restore provider averages. Assemble current target vectors before goods_vector carry; retain inherited component vectors separately, with exact already-net carry receipts or pre-export reconstruction, never a second C/T deduction. V_target is the sum of the actual target X_j component vectors; it is not an additional resource or another allocation. | ghg-product-2011 |
| goods_vector | goods; opening; incoming; carry; transfer | Let S_O, S_P and S_I be disjoint incoming original article IDs: opening stock, newly purchased supplier receipts (including replacement/compensation purchases), and external custody transfers. Do not repeat an earlier purchase in P when it is O or I; internal customer returns are not incoming identities. Let S_C and S_T be disjoint outgoing ID sets: closing stock and all other external stock transfers. Outgoing IDs originate in the incoming lineage; incoming and outgoing sets are not mutually disjoint. For each original ID u, M_u is original manufacture-through-supplier-dispatch vector counted once; H_u is inherited earlier-retail-custody vector explicitly excluding M_u and all current-period retail resources. P has H_u=0 unless a separate original historical-custody receipt proves otherwise. X_total is the current-period retail vector from other owned service/material cards only. Attribute its stock-retained portion X_u using the fixed direct/residual pool drivers. V_in=sum over S_O union S_P union S_I (M_u+H_u); V_out=sum over S_C union S_T (M_u+H_u+X_u); V_service=V_in+X_total-V_out. The remaining consumed/lost/compensation/genuinely fulfilled goods and their responsible resources remain in V_service; no avoided-production credit. Goods input factors contain M_u+H_u only, never X_total; service cards contain X_total only. Outgoing stock cards carry the actual M_u+H_u+X_u receipt once. The vector result is an accounting reconciliation, not an additional exchange.  S_C/S_T only credit recoverable original stock or actual state-specific component transfers with matched receiver/vector receipts, never fulfilment, destruction or irreversible failures. Assemble X_total first and deduct each X_u only once in V_out. An exactly evidenced already-X_u-net service source is retained unchanged or reconstructed to pre-export gross before that single deduction; no component-plus-whole double carry. | ghg-product-2011 |
| upstream | goods | First subdivide actual forestry, sawmill, drying, fabrication, coating and packing resources by direct observation. Separate every resource component before choosing its fixed driver. Actual manual work uses person-minutes and occupied storage/capacity services use measured area-hours; machine occupied minutes and drying/conditioning actual load-volume m3 times exposure h, with spacing/supports and every loaded beneficiary including rejects, are capacity/occupancy drivers only. They may allocate a particular operating component only with independent mechanistic or controlled evidence that the actual states/cycles and that component intensity make those occupied units a usable causal demand. They do not by themselves allocate electricity, shaft work or heating/evaporation energy across different wood species, moisture states, temperatures or drying needs. Directly meter/subdivide those actual component resources first; otherwise use independently usable actual physical thermal/energy demands under physical_source_basis, with actual loading, selective moisture/removal, temperature/state histories and complete sensible/latent/storage/loss/base-demand coverage and independent validation. Do not infer a universal heat per water mass, equal energy per machine-minute or volume-hour. Only intrinsic physical-allocation unusability triggers the existing whole-pool economic_source_pool; ordinary missing heat/meters/state evidence remains missing_field_evidence. Retain all startup/idle/failed resources and original reject responsibility. Allocate reject-specific burden to qualified articles of the original g batch by complete-article count at the common supplier-dispatch gate; zero qualified output retains the responsible absolute vector. Capital and maintenance use distinct full all-user lifetime and period drivers under capital. The common-gate oven-dry wood mass key is admitted only for physically comparable useful outputs providing the same material function and a particular source component actually governed by conserved common wood throughput or independently established equal component intensity at those states; require original mechanism/controlled evidence. Same wood species/material alone does not establish comparable function or causal processing/thermal demand. Keep coating/nonwood components separate and use the exact selective moisture method of wood; nonqualifying components follow physical_source_basis or intrinsically unusable economic_source_pool. Physical discard is waste, not automatically a valuable coproduct. Distinct forestry services, mixed-material outputs, chemical coproducts, heat/power and other unlike-function residual outputs use physical_source_basis only when actual contributions are uniquely identified and usable. Intrinsically nonestablishable OR unusable physical relationships for the whole residual pool use fixed economic_source_pool; obtainable missing meters/outputs/validation/values remain missing_field_evidence, never a switch or new method contract. Record unresolved branch allocation_basis_unresolved with original engineer/custodian evidence. Require actual origin/land-use/carbon scope in the upstream source; no generic carbon credit or fixed conversion. No invented laboratory occurrence or default wood recipe. undefined, with independently matched complete/partial covered and remaining work; drying rejects participate in actual load demand before their responsible vectors transfer once to the original g qualified cohort. undefined R=B-sum_all Direct_j then X_j=Direct_j+R*m_dry,j/sum_all useful m_dry, with all useful finished stock included; direct work outside the still-joint mechanism removes no beneficiary. R=0 needs no division; positive R with missing/nonpositive valid demand remains absolute/incomplete. All branches carry original WIP/opening vectors and reconcile actual useful production, dispatch, finished stock, other transfers and responsible losses by original lot/component. Only V_actual_dispatch divides matching native D_dispatch at the same gate, not complete production/smaller dispatch or inherited-stock reallocation. Raw B is complete source before direct subtraction; evidenced already-residual R keeps original subtraction/demand receipts unchanged or reconstruct B before one subtraction. Exact complete already-allocated output vectors retain original versions/stock scope with no new share. Qualified article count at the common supplier-dispatch gate includes all accepted dispatch-ready finished stock as well as dispatched articles; it is not the smaller physical-dispatch count. | ghg-product-2011 |
| capital | freight; storage; stall; handling; payment | For each physically distinct component c allocate its full manufacture/end-of-life vector K_c over total actual all-beneficiary lifetime use L_c, not available capacity. Before end of life use a documented evidence-based total-lifetime estimate including observed and forecast remaining use; record uncertainty, update each period and true-up cumulative shares at retirement so sum_j allocated K_cj=K_c. Do not amortize unused capacity away: full K_c and all idle/setup operating resources are distributed among actual beneficiaries by the fixed driver. Zero lifetime use assigns the full vector directly to the responsible service cohort. Drivers: vehicle lifetime all-user vehicle-km including empty km (freight alone owns vehicle capital, driver, fuel and maintenance); building/shelter/floor lifetime all-user occupied m2*h; each display stand/table/rack/terminal lifetime all-user occupied asset-h. A whole server including its internal parts uses measured all-user active CPU core-h; each distinct network router/switch uses measured all-user transmitted bytes; a distinct storage appliance uses measured all-user stored byte-h; a separately owned rack/facility uses occupied rack-position-h. These are separate component denominators, never summed across unlike units; whole-server and its included parts cannot both enter. For each component period use the same component-specific all-beneficiary driver to allocate full operating, idle/setup and maintenance vectors after direct assignments under pool. Link actual target event/processing intervals to each component driver before homogeneous event-pool aggregation; unexplained or unavailable drivers block source admission. Road infrastructure is a distinct freight-owned component for each actual travelled segment and lane allocation, including loaded and empty travel. Require a segment-specific original source contract with construction/end-of-life vector K_road, actual segment length and included layers/structures, service life and all-user lifetime vehicle-km L_road (all vehicle classes, not target-only traffic). Here target_vehicle_km and target equivalent-axle-km mean the complete tour vehicle use on the segment before any consignment allocation, not cargo tkm or a preallocated consignment share. Allocate K_road*target_vehicle_km/L_road, using observed traffic plus documented remaining-life forecasts and retirement true-up under this capital rule, with full unused capacity retained. Period maintenance/rehabilitation follows road_components using actual engineering cause/component and applicable load-response/nonload service drivers. Road vectors join tour B once before cargo attribution; no unspecified future maintenance contract. Missing original inventory, load/user evidence remains incomplete. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| road_components | freight | Keep actual segment construction/end-of-life capital, matching full service-life all-user vehicle-km and target segment vehicle-km as the existing candidate common-road-service allocation convention, with justified remaining-life forecasts/uncertainty/true-up; this is not a universal axle-damage law. Bridges/tunnels actually used and excluded elsewhere remain in the owned numerator. For period maintenance/rehabilitation first separate actual engineering work/cause/component inventories and directly attributable work. Load-related pavement/structural components use the independently evidenced applicable segment pavement/distress/structural load-response or axle-equivalence model, calibrated actual vehicle-plus-payload axle loads/groups and passes, the same segment/lane/direction/period and full all-user class/load spectrum. For an admitted ESAL model the driver is sum_axle_groups(actual passes*applicable LEF*travelled segment km); each LEF must match actual axle group, pavement type/thickness or structural number and terminal serviceability/validity domain, never a universal exponent/example factor. Non-load/weather/common-service maintenance uses all-user actual same-segment vehicle-km as a declared candidate service convention. The actual load/nonload inventory separation must come from engineering work/cause records or an independently supported physical component model, not a modeller-selected percentage of total cost/resource B. Reconcile separate component vectors to complete road responsibility, then target vehicle resources join the closed tour once before consignment pool/c_road attribution. Unknown component split, load model/data, user coverage or original gates remains incomplete with named absolute responsibility; do not omit road or reclassify an unknown load component as nonload. FHWA HCAS supports the load/capacity/distress distinction and TMG supports actual axle/LEF observations; neither establishes this full-LCI convention or validates an actual road model. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | stock and accepted output | Primary foreground record | original object/component IDs; g/species/origin/construction/finish/adhesive/moisture/function/dimensions/original fittings/lot; O/P/I/G/R/C/T/retired; count and net/gross kg; original entitlement e/object p/acceptance/closure; replacement/compensation; refunds versus physical returns; S_O/S_P/S_I/S_C/S_T; M_u/H_u/X_total/X_u; state/location; fragment/component movements; directional material exchanges; inherited_original_and_historical_vectors; current_component_vectors; matched_C_T_receipts; carry_applied_status; child_constituent_lineage; parent_remaining_responsibility; actual_joint_reception | Stock keeper checks each original ID for complete configuration, cracks/chips, condition and original acceptance evidence, weighing unpacked articles and gross consignments independently on calibrated scales. Link signed handover/physical return to e and original ID; record refunds separately. Apply c_output/c_stock/c_vector at every event; fragment/component movements never duplicate parent burdens. Held rejects remain stock in actual state. External incoming requires original-vector custody receipts. Execute fixed pool/goods_vector/road_components with actual target component attribution, independently matched remaining work and original child/stock/carry receipts; provider means are diagnostic only. | Item(s); kg | Every receipt/dispatch/return/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_sources | retail | source boundaries and capital | Primary foreground record | provider/contract/g/gates/hash; B/D/unit; direct/residual drivers; all beneficiaries; component IDs; actual/forecast lifetime use/maintenance/retirement true-up; fixed stage allocation contract; remote component event-driver links; actual wood origin/species/land-use/carbon scope; drying batch volume/spacing/supports/exposure hours/all loads/rejects/qualified articles; actual finish/adhesive; exact moisture/directional exchange method/review/hash; source_mode; complete_Full_all; partial_direct_vectors; independently_measured_same_component_total_covered_remaining_demand; all_beneficiary_IDs; target_membership; actual_target_X; carry_applied_status; preexport_or_alreadynet_receipts; original_period_versions; child_original_constituent_vectors; common_parent_remaining_vectors; actual_separation_work; actual_joint_group_receiver_receipt; actual_resource_component_ID; capacity_vs_energy_function; actual_species_moisture_temperature_loading_history; independently_measured_thermal_energy_demand; sensible_latent_storage_loss_base_terms; equal_intensity_or_conserved_throughput_evidence; comparable_output_functions; matched_covered_remaining_thermal_demand | Model owner verifies original resource numerator/native denominator and every component gate under source_gate/upstream/capital; checks all-user lifetime and full capital conservation. Under wood verify original origin, measured loading, fixed allocation, moisture basis, sampling estimator and condition-exchange records; missing evidence blocks completeness rather than adding default testing. Execute fixed pool/goods_vector/road_components with actual target component attribution, independently matched remaining work and original child/stock/carry receipts; provider means are diagnostic only. Audit upstream component applicability before any volume/time or dry-mass share; occupancy does not establish energy demand and missing thermal records do not authorize economic selection. | native source units | Every provider/configuration/source-period change | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_upstream | retail | goods | Upstream source branch/stock originals | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | Source engineer and custodian record every actual common stage, useful-output function/state, original vector, fixed upstream branch and primary physical evidence or intrinsic unusability; measure all actual useful output counts, component work or oven-dry wood mass as applicable and applicable moisture and same-year gate values for economic_source_pool, all direct components and original WIP/finished/actual dispatch vectors. Reconcile all output resources and supplier/receiver receipts; missing usable inputs remain field gaps, not future method selection. | actual output/component native units; kg; kg dry matter; currency/native output | Each source/stage change and period/stock closure | Complete original production cohorts and stocks | Actual supplier stages and all useful recipients | per reference flow | Primary equations/calibration, full-output/vector/stock and quantity/value closure |
| cp_freight | retail | road carriage | Primary foreground record | tour/vehicle/consignment/leg IDs; start/end; gross payload kg; loaded/empty km; fuel/resources; direct allocations; all beneficiary tkm; road segment/lane IDs and actual vehicle-km including empty travel; road construction source/hash/included components/lifetime; all-class lifetime traffic and remaining-use forecast; maintenance work/period vector; reviewed axle-equivalence method/units/coefficients; measured axle loads and target/all-user equivalent-axle-km; road ownership and inclusion flags; source_mode; complete_Full_all; partial_direct_vectors; matching_covered_remaining_tkm; engineering_work_cause_component_vectors; load_nonload_separation_evidence; actual_alluser_axle_group_load_passes; LEF_domain_and_validation | Logistics owner matches calibrated gross weighing to signed consignment, GPS/odometer and source B. Define closed tour before allocation and retain every return/failed/empty leg. Execute c_road; freight mass includes carried packaging, unlike wooden decorative object net mass. Logistics owner links GPS/odometer segment passage to actual road-provider original inventory and all-user traffic records. Verify lifetime driver/forecast and period maintenance method before road-source admission; retain calibrated axle-weight records or exact validated original load records, same-method all-user denominator and full uncertainty. Reconcile road component IDs against the carriage/vehicle source boundary; add each excluded road vector to tour B once, preserve already included vectors, and mark missing road evidence incomplete rather than zero. Execute fixed pool/goods_vector/road_components with actual target component attribution, independently matched remaining work and original child/stock/carry receipts; provider means are diagnostic only. | kg; km; tkm; vehicle-km; equivalent-axle-km | Every leg and consignment | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_activity | retail | space, labour, power and payment | Primary foreground record | site/component; occupied m2; start/end h; staff minutes; asset hours; meter kWh; typed authorization/capture/refund/failure IDs/counts; remote B/n; H_pay; V_terminal; component-driver-attributed B_e; n_e; V_remote; whole V_payment/H_pay; absolute zero-hour vectors; display-article ID/asset-or-stock owner/fate; calibrated circuit readings and other users; all_component_beneficiary_IDs; target_membership; exact_target_X; matched_covered_remaining_component_demand; source_mode; preexport_or_alreadynet_receipts; zero_activity_owner; original_cohort_Q | Operations owner logs every setup/idle/clearing/claims interval and measured area, using calibrated meter boundary readings. Payment owner obtains same-type event resource pools and counts, never fees. Resolve component ownership before pool/c_services and retain positive absence evidence for conditional power/payment. Construct the whole payment source for exactly the card H_pay cohort; include remote vectors once and retain absolute responsible vectors at H_pay=0. Preserve full component idle/setup resources and separate physical drivers before event aggregation. Apply wood to exclusive permanent display-asset versus temporary sale-stock ownership; no rated-power substitution for measured electricity. Execute fixed pool/goods_vector/road_components with actual target component attribution, independently matched remaining work and original child/stock/carry receipts; provider means are diagnostic only. | m2*h; h; kWh | Every shift and event; meter at boundaries | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_packing | retail | merchant bag | Primary foreground record | original bag ID/material/lot; original unused state/time; actual weighing-container ID/tare; bag-plus-container gross kg; m0_u and independent lot count/mass reconciliation; current bag net kg and moisture/contamination; immutable first-ever-use history flag; disjoint ID sets for K_open/K_received/K_incoming/K_firstuse/K_unused_scrap/K_close_unused/K_unused_transfer; original manufacture/unexpensed custody vectors; used-bag U_u and prior-expense receipts; target/all-user occupied bag-hours and remaining forecast/retirement true-up; V_used; closing/outgoing residual receipts; packed-goods gross kg | Stall owner uses calibrated scales to record actual weighing-container tare separately from each original unused bag plus its container gross mass, deriving m0_u by subtraction; independently reconcile measured lot mass and actual bag counts with the sum of original per-ID records and instrument uncertainty, with no default weight when original records are absent. Preserve first-ever-use history by original ID and reconcile never-used sets at each event under packing; current moisture/contamination/physical-state mass has a separate ledger. Verify used-bag prior charged/unexpensed residual receipts and occupied hours, attribute V_used by the fixed packing rule, and reconcile the once-only transfer of closing/outgoing uncharged residuals; no repeated manufacture or current cleaning already in service cards. Actual final waste mass is measured under cp_waste, not replaced by m0_u. | kg | Every lot/shift and exception | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_waste | retail | waste generation and service-chain entry | Primary foreground record | waste/parent/child IDs; wood/finish/fittings composition and actual state; generation J; first entry E; gross dispatch/receiver returns; stage acceptance/completion; W_open/W_close; kg; treatment B/D; external transferred-in I; transformation T_in/T_out; parent retirement versus child mass; directional M_in/M_out species/medium/method/bounds; net handoff N; final residual responsibility; recovered wooden-carrier acceptance; fragments/finish/cleaning residues and actual releases | Waste owner separately weighs wooden waste carriers, removed paperboard and kraft paper using calibrated scales and reconciles receiver records and stage gates. Retire parent counted mass before separated children enter; a verified complete recovered wooden carrier needs no artificial splitting. Retain failed/partial treatment resources even at zero acceptance. Weigh every transformation/inward transfer independently and execute the complete c_waste equation; token retirement is not mass disappearance. Use exact existing reviewed condition-exchange records under occurrence; unknown exchange blocks completeness. Net handoff N differs from J and E. Require evidenced final treatment completion and all downstream resources under c_waste. Interim custody transfer reconciles site stock only and carries exact residual vectors and outstanding responsibility; it does not establish final fate or permit complete results. Keep the chain incomplete until final completion records are obtained; no unexplained closing stock. Apply wood to exclusive object/fragment/finish/fittings ownership and actual releases; contained constituent mass is not an emission estimate. | kg | Every generation/dispatch/return/acceptance/completion | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_exchange | retail | directional water vapour exchange | Primary measurement or verified original source | original object/species/construction/finish/state ID; exposure interval; temperature/humidity/history; species/medium; cumulative inward kg/outward kg; original method/version/review/hash; blank/instrument/calibration/detection bounds/sampling estimator/uncertainty; source_boundary_owner | Materials owner checks existing exact original method and cumulative directional kg records required by wood for each object/interval, matching humidity, temperature, finish and time history. Retain original measurement boundary and blank/analytical-enclosure storage corrections, representativeness and uncertainty; stable net mass cannot prove no exchange. Source must directly give cumulative kg for that object interval or a definite reviewed estimator scaling to it; this rule adds no mass/time/area multiplier. If actual specimen measurement alters an object, retain its separate goods/residue ownership without duplicate extrapolation to target goods. No valid record means unknown, not zero. | kg | Every actual nonoverlapping exposure interval | Original cohort through responsibility closure | Actual object and site conditions | per reference flow | Original hash, named owner, calibration and condition-match review, directional bounds and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q=sum 1 over fulfilled original entitlement IDs e linked to one finally accepted retained complete wooden decorative object p; Q>0. Replacements and free compensation retain all burdens and gross movement IDs without extra e. A genuinely separate new purchase requires a distinct final unit; refund alone changes neither physical R nor fulfilment. Record non-Q compensation outputs in the physical ledger. | entitlement_IDs; final_article_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; wood_waste | For each complete-unit parent ID reconcile O+P+I+R=G+C+T+retired; I is external stock, G/R are gross customer movements including replacements/compensation. A held reject remains C in actual state, not automatic loss. Retirement marks actual removal to waste/loss or separation, with destination evidence; it is not another physical outflow after the child transfer. When separated, reconcile each actual component count and measured mass independently, recording T_in/T_out and external material additions/releases; the same physical material cannot remain on the parent ledger. Complete-stock cards admit only intact complete declared g; damaged/incomplete stock, separate components require actual state-specific cards and original vector lineage before completeness. Retiring a token creates neither goods manufacture nor Q; on-stall reassembly/manufacture is excluded by scope_gate. Reconcile net wooden decorative object mass separately from packaging and freight gross mass; unknown movements or external exchanges remain incomplete. | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_vector | goods; opening; incoming; carry; transfer | Use mutually exclusive original M_u, historical H_u, current X_total and outgoing sets defined in goods_vector. V_in=sum over S_O union S_P union S_I (M_u+H_u); V_out=sum over S_C union S_T (M_u+H_u+X_u); V_service=V_in+X_total-V_out; result=V_service/Q. Physical P/Q, O/Q, I/Q use their own M_u+H_u factors; C/Q and T/Q transfer exact receipts only. Other inputs compose X_total and are not added again to the vector result. | S_O; S_P; S_I; S_C; S_T; M_u; H_u; X_total; X_u; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | Collect native activities A_i independently (units, h, m2*h, kWh, tkm or kg); a_i=A_i/Q is the card activity. Let V_i denote the attributable resource vector after pool allocation. For an exact source with native D_i>0 and matching resource B_i, V_i=A_i*(B_i/D_i) only if B_i/D_i is already the exact applicable factor; otherwise allocate component vectors first and use V_i/A_i for A_i>0. Already-attributed V_i contributes V_i/Q directly and is never multiplied by B_i/D_i again. Retain responsible V_i/Q when A_i=0. Card native totals are P,O,I,C,T units; A_target tkm; A_storage,A_stall m2*h; H_handling,H_pay h; E_electricity kWh; K_bag kg; E_wood,E_board,E_paper unique first-entry kg; N_wood,N_board,N_paper net external waste handoff kg. W_vap_in and W_vap_out are directional water-vapour kg under c_exchange. Q is fulfilled original entitlements. Convert g/1000 to kg, minutes/60 to h, kg*km/1000 to tkm; any required unit-to-kg factor must use actual matched net kg and unit count, never a default weight. | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum actual payload_kg*loaded_km/1000. Fix the closed tour and all beneficiaries before attribution. Add each actual road_components construction/maintenance vector to the complete vehicle/driver/fuel/capital B once, including all loaded/empty/idle/failed legs. Apply pool separately to each exact component, pairing complete/partial direct vectors with the actual same-component covered and remaining cargo tkm demand; no full-demand residual share after direct subtraction. Direct work in another component removes no tkm here. The card A_target remains the independently measured full native cargo tkm, never the remaining driver or a resource vector. For A_target>0 use exact V_target/A_target times A_target/Q once; retain responsible positive zero-activity vectors absolutely. Already-residual/already-target sources preserve their original receipts without another subtraction/share. Road drivers use whole-vehicle segment km or applicable load drivers before consignment allocation, never cargo tkm denominators at the road gate; road-inclusive sources get no second road charge. Missing component/road/user evidence remains incomplete. | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; complete_Full_all; partial_direct_vectors; matching_covered_remaining_tkm; road_component_cause_models | A_target/Q and V_target/Q | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_services | storage; stall; handling; payment; electricity | A_storage and A_stall=sum occupied_m2*hours at separate gates; H_handling=sum person_hours; E_electricity is nonoverlapping attributable meter kWh; H_pay=sum occupied terminal hours for the exact target cohort. For each disjoint terminal/remote component retain the exact source/version/gate/period, all actual beneficiary event/run IDs and target membership. Apply capital then pool using each component fixed physical driver and matching complete/partial covered demand; assemble V_remote from the actual target X_j only, never target_count_e*(B_e/n_e). Provider event means B_e/n_e and counts are reconciliation diagnostics, including apparently homogeneous event labels, not target resource factors. Different physical drivers are never added; each component appears once. V_payment=V_terminal+V_remote. Apply goods_vector current-resource carry once after assembling target components, with exact pre-export versus already-net receipts. For exact target H_pay>0 use f_payment=V_payment/H_pay, then f_payment*(H_pay/Q)=V_payment/Q once; an absolute vector is an exclusive equivalent, never an addition. H_pay=0 retains responsible V_payment/Q with original causal cohort and no invented hours; unknown owner/Q or missing component evidence remains absolute/incomplete. Full component idle/setup/failure and lifetime resources remain assigned. | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; all_component_beneficiary_IDs; target_membership; actual_target_X; matching_covered_remaining_demand; carry_applied_status; exact_outgoing_vectors; original_cohort_Q; exclusive_path | native_activities/Q and V_payment/Q |  |
| c_waste | wood_waste; board_waste; paper_waste; wood_chain; board_chain; paper_chain | For each physical stream s measure W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s. J is newly generated waste from goods, I is external transferred waste with inherited vectors, T_in/T_out are actual within-boundary transformation or separation transfers, and M_in/M_out are independently measured or exact-method bounded directional external mass exchanges with named species/medium and owner under occurrence; unknown terms are not zero. Parent retirement is a token event: if actual separation occurs, transfer parent mass once through T_out to nonoverlapping child T_in, never add child mass again to J. A verified wooden decorative object waste carrier needs no mechanical separation. Waste output cards are net external handoff N_s=gross_dispatch_s-receiver_returns_s, not generation J_s; returns never subtract from J. N includes actual repeated movements netted at the same handoff gate/period, whereas E_s is unique first chain-entry mass. The full-chain factor B/D applies once to E_s; redispatch/internal stages do not retrigger it. Additional failed/partial V_s/Q enters only with proof it is absent from the full-chain factor, even if accepted mass is zero. Record stage acceptance and final completion F with original IDs; complete treatment closure requires final W_close=0 across the responsible chain and evidenced final treatment completion of every chain. Interim custody handoff may reconcile site stock and must carry exact residual vectors and outstanding responsibility, but cannot establish final completion or erase responsibility. Outstanding stages or missing final fate keep the chain and data production incomplete until the final responsible receiver completion record is obtained. Outputs carry physical N_s/Q only, never a second treatment vector. | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |
| c_exchange | vapour_in; vapour_out | W_vap_in=sum matched cumulative inward water-vapour kg; W_vap_out=sum matched cumulative outward water-vapour kg, separately over original objects and nonoverlapping intervals, each divided by Q once. Cumulative records already integrate exposure: no additional time/area/mass multiplier or netting opposite directions. Water carried in goods/waste moves with that carrier and is not these elementary flows. Remove the same object-boundary exchange from an inclusive service source before using these cards; unknown disaggregation is incomplete. Missing complete condition sources cannot set W to zero; other species and actual dust each require state/medium-specific cards. | cumulative_inward_kg; cumulative_outward_kg; object_IDs; exposure_intervals; source_boundary_owner; Q; cp_exchange | W_vap_in/Q and W_vap_out/Q |  |
| economic_source_pool | All physically inseparable residual useful source outputs | Use only upstream physical_allocation_unusable, never an obtainable missing record. Fix the common actual production gate/period, all useful outputs, functions/native units, direct components and beneficiaries before outcomes. R_k=B_k-sum_all D_ik; each product i value v_i=sum_l q_il*p_il, with measured same-gate useful lot quantities including useful stocks and evidenced nonnegative comparable net gate prices in common currency/base date, quantity-weighted over the matched complete production year. Derive gate values from actual independent contracts or comparable same-product/condition markets after measured downstream cost removal; reject arbitrary related-party/brand effects or retail wooden-object prices for material/energy coproducts. Apply the same valuation to sold/transferred/unsold useful outputs. X_ik=D_ik+R_k*v_i/sum_all v, all useful products participate in the entire residual pool. No mixed physical/economic recipient weights, disposal-fee value, useful output relabelled waste, zero-value default or substitution credit. R=0 needs no division; positive R with missing/nonpositive sum value is absolute/incomplete, negative quantities/residual require correction. Direct post-separation work keeps its product in the joint denominator. Require sum_all X=B, exact native quantities, same-gate values and original-stock/actual-dispatch closure under upstream; original-period quantity/price/resource corrections update all same-original sold/held beneficiaries. Report actual annual gate-price min/max sensitivity for the same complete useful-output set; sensitivity cannot select another lower base method. This full-vector policy implements GHG physical-then-economic reasoning, not universal causal proof. An independently evidenced true zero gate value useful output remains explicitly in the full output set with v_i=0 and weight zero when the overall denominator is positive; never invent a positive price or delete the output. Missing/unreliable value is not true zero. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | goods upstream source pools | After the fixed upstream component-demand/oven-dry wood branches and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use pool complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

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
| v_reference | retail_service | Require Q>0, original eligible handover and entitlement closure, exactly one final complete wooden decorative object per e and at most one e per final unit. Replacement/free compensation remains in physical ledger and responsible burdens without extra Q. Reconcile parent tokens and physical children separately; held rejects are not waste removal. |
| v_resources | all inventory rows | Require complete source gates, fixed stage allocation and lifetime drivers, one owner per component, counted original vectors, actual waste stages and once-only normalization. Parent and child masses cannot both count. Missing data makes production incomplete, not zero or passing. |
| v_identity | all inventory rows | Complete official direct-read binding and bilingual identity checks before asserting verified flow identity; unbound methodology does not authorize fabricated UUIDs or complete TIDAS validation. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive wooden decorative objects market-stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Completed data production for exact g and admitted stall route |
| excluded_use | Bare retail margin; entire CPC leaf; wooden decorative objects lifetime equivalence; uncollected default dataset |
| required_metadata | g and species/construction/finish/moisture/component configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, cohort reconciliation and uncertainty; no publication approval |
| update_trigger | Configuration, route, provider, gate, method, occurrence or lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route inclusion; no quantitative factor |
| unsd-62446 | official_guidance | UNSD CPC 3.0, subclass 62446; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62446 | Wooden goods of group319 and narrower carvings/scroll-work decorative class; no quantity factor |
| country-craft | handbook | Country Craft Market, Our Vendors, Stall16 and Stall104; https://countrycraftmarket.org/ | Actual stalls for wood carvings and hand-cut wooden scroll-work; no species, finish or measured class inventory |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/usable physical then economic allocation hierarchy; bounded wood/service conventions and full-inventory implementation are candidate PCR policies, not universal physical causality, GHG endorsement or actual material/exchange validation. |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | Base capacity versus load increments and maintenance/rehabilitation distress contribution; primary cost-responsibility guidance, not a full-LCI standard. Actual component engineering separation and nonload vehicle-km full-inventory policy are explicit candidate requirements here, no cost-share-to-resource conversion. |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | Actual axle groups/load spectra/WIM and domain-matched ESAL/LEF inputs; load contains vehicle and cargo, same lane/direction coverage. No table example, universal power exponent or unvalidated pavement model adopted. |
