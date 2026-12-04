---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-appliances
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners

## 1. Scope and Applicability

Reusable class methodology; apply every projected gate and collection rule. No observed retail quantity, compliance threshold or product life is inferred from a source case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-appliances |
| classification_refs | CPC 3.0 62444; narrower |
| covered_products | New complete mains-powered domestic vacuum cleaners sold through person-to-person in-home direct transactions, with dry suction demonstration when actually performed. The class includes upright and canister, bagged and bagless configurations across brands, models, sizes and rated powers. Declare configuration g: actual motor, body, filtration/dust receptacle, cord, voltage/frequency, supplied heads, hoses and accessories, material composition and acceptance condition. Complete means all promised components. Optional supplied wet-cleaning accessories remain in the goods bill of materials and upstream burdens even though their use is outside this dry-demonstration route. No brand, SKU, precise capacity or arbitrary dimension is an eligibility condition. |
| excluded_products | Exclude battery-only and autonomous robotic machines, industrial hazardous-dust extractors, wet/shampoo demonstration, used/refurbished goods, rental, separate replacement components and on-site manufacture/repair. Those need distinct battery/control, hazardous-media, liquid/reagent or processing methods. Exclude store, Internet/mail-order, market-stall and vending transactions from this route; online appointment booking does not change an actual in-home person-to-person transaction. Consumer use and later disposal after entitlement closure are excluded; seller travel, failed visits, demonstration, responsible returns and waste remain included. No claim is made that all transactions of a named manufacturer use this route. |
| representative_product | Complete mains-powered domestic vacuum cleaner across brands and g |
| production_route | Materials/components -> complete vacuum assembly -> supplier dispatch -> transport/storage/representative visits -> in-home dry demonstration/sale -> retained handover and responsible return/waste closure |
| market_state | New complete mains-powered domestic vacuum, all supplied accessories declared in g, disconnected at handover |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners |
| How much | One fulfilled original delivery entitlement for complete vacuum g |
| How well | Complete, originally accepted, declared electrical configuration with recorded original acceptance criteria |
| How long or cycle | Closed original cohort through original entitlement and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and material/electrical/component configuration; supplier/lot/original unit IDs; actual in-home direct route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Number of items | Item(s) | One Item(s) is one original entitlement fulfilled by a final qualified complete vacuum; Q under c_output is not physical dispatch, vacuum, refund or order count. |
| m_units | all inventory rows |  |  | Use c_normalize once; independently collect all native activities and actual net/gross mass. No fixed mass per unit or material density is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch vacuums carrying full upstream vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62444 narrower |
| recursive_input_rule | Internal returns preserve original IDs and vectors; no repeated retail recursion |
| upstream_dataset_requirement | Exact g/gate/hash and fixed upstream stage contract; exact reviewed measurement records only when mass adjustment applies |
| disclosure | g and material/electrical/component configuration; supplier/lot/original unit IDs; actual in-home direct route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New complete mains-powered domestic vacuum cleaners sold through person-to-person in-home direct transactions, with dry suction demonstration when actually performed. The class includes upright and canister, bagged and bagless configurations across brands, models, sizes and rated powers. Declare configuration g: actual motor, body, filtration/dust receptacle, cord, voltage/frequency, supplied heads, hoses and accessories, material composition and acceptance condition. Complete means all promised components. Optional supplied wet-cleaning accessories remain in the goods bill of materials and upstream burdens even though their use is outside this dry-demonstration route. No brand, SKU, precise capacity or arbitrary dimension is an eligibility condition. Exclude battery-only and autonomous robotic machines, industrial hazardous-dust extractors, wet/shampoo demonstration, used/refurbished goods, rental, separate replacement components and on-site manufacture/repair. Those need distinct battery/control, hazardous-media, liquid/reagent or processing methods. Exclude store, Internet/mail-order, market-stall and vending transactions from this route; online appointment booking does not change an actual in-home person-to-person transaction. Consumer use and later disposal after entitlement closure are excluded; seller travel, failed visits, demonstration, responsible returns and waste remain included. No claim is made that all transactions of a named manufacturer use this route. UNSD establishes household-appliance retail and the direct-sales channel; Kirby originals establish an actual in-home vacuum demonstration route, not class eligibility, performance factors or measured quantities. The current channel-expansion original prevents treating a brand as a route. Methods below are prospective foreground collection contracts. The source demonstration includes wet/shampoo accessory use and does not prove an observed complete dry-only demonstration. This dry subroute requires transaction-level verification; an actual wet demonstration cannot be fitted by deleting water/reagent/wastewater burdens. | unsd-624; unsd-62444; kirby-direct; kirby-demo; kirby-channels |
| reference_gate | retail_service | One Item(s) means one fulfilled original commercial entitlement e to one complete vacuum g, linked to exactly one final originally accepted unit p retained after that entitlement closes. Replacements fulfil the same e; extra free compensation units carry physical burdens but do not add Q. A refund alone cancels neither original acceptance nor physical retention. A final unit cannot fulfil two e; close an earlier returned/rejected entitlement unfulfilled before resale under a new e. Rejects, lost, unresolved or destroyed units cannot fulfil e. Record original completeness, declared electrical configuration, condition and agreed acceptance; do not impose invented compliance thresholds. Different functions, cleaning capabilities, lifetimes and configurations are not functionally equivalent merely because each is counted. |  |
| demonstration | goods; electricity; handling; vacuum_waste; vacuum_chain | Record g and original acceptance without invented performance thresholds. Meter actual demonstration electricity by calibrated plug meter, timestamps and actual circuit ownership, including standby/failed visits; never rated watts times nominal runtime. A sale-stock demo unit keeps its original vector and actual demonstration burden. A permanently assigned demo unit transfers once as T with its original and accumulated vector into K_demo; handling owns this asset and allocates full K_demo by target demonstration-hours over all-user lifetime demonstration-hours, with capital true-up, not a second goods purchase. Later asset sale transfers only residual unallocated burden, closes the capital ledger and is used-state outside scope. For each actual dry demonstration the bounded handling source owns suction from the customer surface through dust capture, filter/bag servicing, actual directional releases and final dust treatment. Customer pre-existing dust is inherited waste, never newly manufactured goods and never a cleaning coproduct credit. Retain exact carrier composition/state, suction event, original customer dust custody, captured dust/receptacle IDs, independently measured input/capture/release changes, actual filter/bag additions, stocks and chain records under occurrence/c_waste. Contained dust is not an elementary emission. The same dust cannot be both inside a whole bag carrier and separately counted. The source must declare whether the host or demonstrator takes residual dust custody and carry its outstanding vectors. No assumption that all collected dust reaches the bag, that suction creates dust, or that net bag weight proves no emission. Actual measurement uses an already independently reviewed exact dry-suction/carrier/condition method with background/blank, moisture and filter-tare changes, calibrated mass and airflow/species methods, duration, detection bounds and uncertainty; absent records block completeness, without inventing routine tests. Host electricity excluded from handling is charged only on the electricity card. Demonstration dust chains included in handling are excluded from the three merchant waste-chain cards. Separately sold cleaning is outside scope; incidental unpaid cleaning remains a sales burden including failed demonstrations. |  |
| demo_dust | handling | Inside the exact handling source, apply c_waste separately to customer dust and each actual carrier. Set J_dust=0 for pre-existing customer dust; I_dust is the measured dust crossing from the customer surface into seller suction custody, with inherited disposal responsibility but no manufactured-product burden. Reconcile W_open_dust+I_dust+receiver_returns_dust+T_in_dust+M_in_dust=gross_dispatch_dust+W_close_dust+T_out_dust+M_out_dust. M_in/M_out are independently established directional airborne dust exchanges, never inferred as a balancing residual; surface dust not crossing the custody boundary stays outside this ledger. Captured dust is internal stock/transfer, not new generation. Each carrier has independent empty-carrier manufacture, current measured tare/moisture and dust-content masses; split mass accounting internally without charging a whole carrier and its content twice. E_dust is its unique first treatment-chain entry and F_dust proves final treatment; redispatch does not create E again. Handling B owns every dust-stage resource and release exactly once, including failed or zero-capture runs. For each matching source cohort collect actual staff h and its full disjoint vector B_handling including all dust stages, with D_handling=sum all same-boundary staff h; B_handling/D_handling remains a provider reconciliation diagnostic only. Determine actual target V_handling from exact component/event membership under pool, including each dust-stage component; for independently observed target H_handling>0 use only V_handling/H_handling or the exclusive absolute vector path. Positive zero-hour responsibility stays with its original cohort. No separate dust vector is added at the retail layer. Missing a direction, carrier correction, final fate or exact method leaves the source incomplete. |  |
| gates | all inventory rows | Goods begin at raw-material extraction/cultivation and include actual metal/polymer/electronic/textile processing, motor and filtration manufacture, assembly, finishing, all promised components including unused wet accessories, original packaging, capital and transport through supplier dispatch. Retail starts there and includes incoming freight, representative and delivery/return journeys, storage, office/admin and actual host demonstration space, dry demonstration/sale/payment, failed visits, claims and responsible waste. Boundaries meet without gaps or overlap. Incoming/opening stocks retain original and accumulated vectors. Internal customer returns create no new purchase. Consumer use electricity is excluded; all seller demonstration electricity is included. |  |
| source_gate | source-linked cards | Admit a bounded goods/service source only with actual provider or owned-operation contract, configuration, entry/end gates, native output D>0, matching period full resource vector B and hash. B includes all setup/idle/failed activity, personnel, space, equipment manufacture/lifetime/maintenance/end-of-life, energy, water, actual materials/emissions and waste. Retain all-beneficiary drivers. Invoice value is not an activity model. Missing provider resources blocks completeness. A commissioned test, if actually needed, requires method/configuration/run-specific native output and full staff/instrument/space/energy/water/reagent/courier/residue accounting; never invent routine laboratory occurrence. D>0 is required only for a native rate factor. A genuinely zero-output responsible source retains its original component IDs and exact absolute vector, outside every positive-output rate numerator and with its named original causal cohort; no division, invented output or silent omission. Unknown owner or original Q remains absolute/incomplete. |  |
| ownership | all inventory rows | The road mission source owns each actual vehicle/driver/fuel/road component once for both goods and representatives; never add passenger and freight sources for the same vehicle leg. Storage owns inventory-storage space. Premises owns actual non-storage office/admin and host demonstration occupied space with included utilities. Handling owns seller labour, demo equipment, its exact consumables, suction releases and demonstration dust treatment; travel driver time and premises space are excluded from handling. Payment owns disjoint terminal/remote components. Supplied motor/filter/bag/head/accessories already inside goods are never extra purchases; replacement consumables actually used by demonstration belong once to handling. Metered demonstration and other retail electricity is separate only where absent from all other sources. Original packaging belongs to goods; merchant packaging waste is separate from handling-owned demonstration dust. Coincident independent assets may coexist; each physical component has one owner. |  |
| packaging | goods; bag; board_waste; paper_waste | For each original uncoated kraft bag ID p determine its unused as-received net bag mass m0_p on a calibrated scale: weighed gross mass of bag plus weighing container minus the separately measured actual empty-container tare. Bag handles and other supplied bag components belong to m0_p; the bag itself is not the container tare. Record time, condition, moisture state, scale and container IDs; no dry-basis conversion or assumed tare. Preserve m0_p thereafter as original-unused-mass equivalent, independently of current m_p(t), moisture uptake, contamination, contents or wear. Measure those current changes and their actual material/waste exchanges separately; never infer manufacture from a changed used-bag mass. Define mutually exclusive unused incoming ID sets S_BO (opening), S_BP (new receipts), S_BI (external unused transfers). Define mutually exclusive destinations S_BF (first deployed), S_BZ (discarded before any use), S_BC (closing unused), S_BT (other outgoing unused). Incoming IDs may naturally become destination IDs. Reconcile sum_in m0_p=sum_(S_BF union S_BZ union S_BC union S_BT) m0_p; K_bag=sum_(S_BF union S_BZ) m0_p is original-unused-mass-equivalent kg first consumed, not current used-bag kg. A within-cohort returned/reused bag never re-enters these incoming or first-consumption sets. Previously used incoming bags have separate S_BU IDs, original m0_p receipts, prior-use counts and remaining-vector custody; they enter neither K_bag nor a new manufacturing purchase. For each bag retain its original manufacture-to-bag-receipt vector U_p, excluding treatment already owned by waste-chain cards, and all-user lifetime actual deployment count L_p. Before retirement use an evidence-based observed-plus-forecast L_p, update and true-up under capital; no default reuse count. Each actual deployment has one ID and one owner. For a first-deployed bag charge only U_p/L_p to V_first, even if it is reused later; for an unused discarded bag in S_BZ charge full U_p to V_first because lifetime use is zero. V_first=sum_(S_BF) U_p/L_p+sum_(S_BZ) U_p. For each later deployment, including deployment of S_BU, charge U_p/L_p once to V_reuse, using the original ledger; never full U_p again. When final L_p=1 the first share is the full U_p, without a separate single-use path. For K_bag>0 the exact first-consumption source factor is f_first=V_first/K_bag and the bag card contributes (K_bag/Q)*f_first once. Later-use manufacture shares contribute V_reuse/Q directly even when K_bag=0; retain them as explicit already-attributed resources in V_cur, not another kg flow or a second f_first multiplication. Track A_prior+A_current+R_next=U_p per original ID, where A are cumulative allocated manufacture vectors and R_next is remaining unallocated manufacture custody; transfer R_next with the used bag and reconcile lifetime estimate revisions by explicit true-up, never by manufacturing the bag again. Record actual cleaning/repair/transport resources once under their exclusive current source, outside these manufacture-only shares. Historical custody resources and their remaining responsibility stay distinct from U_p and current resources. Unused outgoing stock retains full U_p; used outgoing stock carries only R_next and its actual outstanding custody resources. Missing original mass, original U, lifetime-use evidence or allocation ledger makes reuse attribution incomplete. Original supplier packaging remains in goods U and is not a merchant bag purchase; final bag waste treatment stays exclusively in its actual waste-chain source. |  |
| occurrence | retail | Before closure audit actual utilities, packaging, demonstration consumables, cleaning substances and releases by site, g, state and exposure history. Claim measured occurrence or a bounded absence only from an existing independently reviewed same-scope original measurement/method record: retain exact method/version, object/material/condition applicability, directional species/medium, native unit, time/exposure basis, instruments/calibration, sampling/conditioning, detection or quantification bounds and uncertainty. Adopt a cumulative bound once per matching nonoverlapping exposure; integrate a rate over its declared time basis once, with no repeated area/time factor. Unknown exchange is not zero. Stock/meter/ownership records can establish absence of a purchased activity but cannot establish absence of opposing material releases merely from unchanged net mass. No new experiment or routine laboratory occurrence is presumed. If these records are unavailable, condition-specific occurrence remains incomplete until an exact reviewed method is admitted. Actual extra material, waste, emission or damaged/incomplete/component movement requires its own state-specific atomic card and protocol before complete data production. Demonstration dust, filter-bag carriers and directional releases fully inventoried inside the exact bounded handling source may remain there only with atomic identities/quantities/methods and full lineage, without retail-layer duplication; otherwise separate cards are required before completeness. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners | required | scope_gate | foreground | retail_service |

### Process: Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners (`retail`)

#### Inputs

##### Product flows

###### New complete mains-powered domestic vacuum of g (`goods`)

Physical supplier receipts P/Q; one counted item is one complete vacuum with original packaging source included. Require actual g-specific upstream source under gates/upstream.

- Selected flow: New complete mains-powered domestic vacuum of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: P / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Carried-over complete vacuums stock of g (`opening`)

Opening stock O/Q with original accumulated vector receipts; no new production factor. Damaged stock uses its actual recorded state and lineage, not this intact-stock card.

- Selected flow: Carried-over complete vacuums stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: O / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Externally transferred-in complete vacuums stock of g (`incoming`)

Externally transferred complete vacuums I/Q carry each original-ID goods and accumulated vectors, not new manufacture and not within-cohort customer returns. Damaged or incomplete-unit incoming stock needs state-specific cards before completeness.

- Selected flow: Externally transferred-in complete vacuums stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: I / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road vehicle mission service for goods and sales representatives (`freight`)

Attributable closed-tour vehicle-km L_target/Q under c_road, including incoming goods, representatives, deliveries, returns and failed visits; one source per actual vehicle leg.

- Selected flow: Road vehicle mission service for goods and sales representatives
- Flow property / unit: Length / km
- Amount rule: L_target / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Inventory vacuums storage space service (`storage`)

Actual occupied area-hours/Q at named storage gate, with bounded resource source, separate from premises.

- Selected flow: Inventory vacuums storage space service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_storage / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Office and host demonstration premises occupancy service (`premises`)

Actual non-storage office and host-demonstration occupied area-hours/Q, including setup and clearing; exact components and utilities under ownership.

- Selected flow: Office and host demonstration premises occupancy service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_premises / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activity`
- Sources: 

###### Vacuum dry-demonstration and retail handling service (`handling`)

Responsible person-hours/Q for inspection, configuration verification, demonstration, display, sale and claims, with source-owned tools as specified by ownership.

- Selected flow: Vacuum dry-demonstration and retail handling service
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

K_bag/Q is original-unused-bag-mass equivalent first consumed under packaging, measured from original receipt gross minus actual container tare, not current wet/soiled bag mass. Its manufacture source carries only V_first/K_bag, never both full original manufacture and lifetime-use shares; later reuse adds no kg and V_reuse/Q is recorded once as an explicit attributed vector of the same source. Absence requires evidence.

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

###### Treatment-chain service for discarded complete vacuums (`vacuum_chain`)

One verified exact composite vacuums chain per unique first-entry kg/Q; composition/configuration and receiver contract fixed. Preserve partial/failed resources under c_waste; do not mechanically split a verified complete vacuum carrier.

- Selected flow: Treatment-chain service for discarded complete vacuums
- Flow property / unit: Mass / kg
- Amount rule: E_vacuum / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard (`board_chain`)

Removed vacuum-box paperboard unique first-entry kg/Q with exact receiver chain; separate from vacuum treatment.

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

###### Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners (`retail_service`)


One fulfilled original entitlement to one final accepted retained complete vacuum of g under reference_gate/c_output. Replacement and free compensation movements remain in G/R and all burdens without extra Q.

- Selected flow: Goods-inclusive in-home direct retail of new complete mains-powered domestic vacuum cleaners
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

###### Closing complete vacuums stock of g (`carry`)

C/Q with its exact original and accumulated vectors; closing stock is not Q and is disjoint from other transfers.

- Selected flow: Closing complete vacuums stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: C / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Transferred complete vacuums stock of g (`transfer`)

T/Q of other outgoing intact units, excluding closing C and customer G; retain original vectors. Actual damaged/component transfers require state-specific cards before completeness.

- Selected flow: Transferred complete vacuums stock of g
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

###### Discarded complete domestic vacuum (`vacuum_waste`)


N_vacuum is net external handoff of actual discarded complete vacuums (intact or damaged, actual state/composition recorded), measured gross dispatch minus same-gate receiver returns. Generation J_vacuum is separate, never reduced by returns. No treatment vector on the physical waste output.

- Selected flow: Discarded complete domestic vacuum
- Flow property / unit: Mass / kg
- Amount rule: N_vacuum / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard vacuum box (`board_waste`)


N_board is net external handoff of removed paperboard vacuum boxes, gross dispatch minus same-gate receiver returns. Retained customer packaging is outside this waste; parent/child masses are disjoint. Generation J_board is separately recorded.

- Selected flow: Discarded paperboard vacuum box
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

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | For each exact component k fix original source/version/gate/period, all beneficiaries I, target membership and actual native driver under capital/c_road before allocation. F contains only beneficiaries whose complete directly observed vector Full and matching complete physical demand are removed together; J=I minus F retains partial-direct beneficiaries. Their disjoint partial direct vectors are T_j. Gross mode R=B-sum_F Full-sum_J T; already-residual mode uses the evidenced same R with original subtraction and demand-removal receipts unchanged; do not subtract again. For j in J independently measure d_remaining,j=d_total,j-d_covered,j in the SAME component/covered interval, then X_j=T_j+R*d_remaining,j/sum_J d_remaining. Full beneficiaries receive only Full. Direct work in a different component removes none of this demand; resource-value ratios cannot infer covered demand. Already-attributed exact target X is used unchanged, with no extra direct addition/share. Require nonnegative quantities, complete all-user/idle coverage and sum_all X=B. R=0 needs no division; positive R with zero/unknown remaining demand retains named causal absolute responsibility and incomplete attribution. Native full service A remains independently observed, not d_remaining; target factor=V_target/A with A/Q yields V_target/Q once, and positive zero-A X is absolute V_target/Q without invented activity. Preserve source versions and original-cohort corrections; no unrelated later cohort charge. Shared labour uses actual person-hours, space occupied area-hours and equipment occupied asset-hours, with component lifetime drivers under capital. Payment keeps c_services as the authoritative exact implementation; this rule does not restore provider averages. Assemble current target vectors before goods_vector carry; retain inherited component vectors separately, with exact already-net carry receipts or pre-export reconstruction, never a second C/T deduction. V_target is the sum of the actual target X_j component vectors; it is not an additional resource or another allocation. | ghg-product-2011 |
| goods_vector | goods; opening; incoming; carry; transfer | Define disjoint incoming original-ID sets S_O,S_P,S_I for opening stock, new purchases and external transfers; each ID enters one set only, never a repeated internal return. Define outgoing sets S_C,S_T disjoint from each other, not disjoint from incoming IDs. For every original p retain U_p, its original manufacture-to-supplier-dispatch vector including promised components/packaging, and H_p, inherited historical custody vector before this cohort. V_orig=sum_(p in S_O union S_P union S_I) U_p; V_hist=sum same H_p. Fresh P normally has H_p=0 only with gate evidence. V_cur=sum_i X_i is the independently attributed current retail vector of all other owned inputs, including failures and dust, excluding U/H. Assign current stock-custody shares C_p by actual direct activity plus residual stock-specific occupied area-hours for storage/premises, handling person-minutes and c_road mission allocation, retaining all-user denominators. V_out=sum_(p in S_C union S_T)(U_p+H_p+C_p). V_service=V_orig+V_hist+V_cur-V_out; result=V_service/Q. Every C_p is already inside V_cur and is deducted only via V_out, never also omitted at input. Consumed replacement/compensation/waste goods remain in V_service without extra Q. Internal G/R carries IDs and vectors but creates no U/H.  No avoided-production/recycling credit. S_C/S_T are only recoverable original stock or actual state-specific component transfers with matched receiver and vector receipts, never customer fulfilment, destruction or irreversible failure credits. Assemble V_cur first and deduct each C_p only in V_out. For an exactly evidenced already-C_p-net current source, preserve the net source unchanged or reconstruct its gross preexport vector before this single deduction; no component-plus-whole double carry. Original U/H, packaging lifetime shares and current service vectors retain their distinct ledgers. | ghg-product-2011 |
| upstream | goods | Directly subdivide actual material/electronic manufacturing and assembly stages by metered inputs first. Choose the fixed key separately by actual resource component. Useful complete-unit count among identical completed g units is admitted only where the actual component demand is independently shown proportional to those equal-function units at the same state/process gate. Actual processing-machine minutes across configurations are a capacity/occupancy key, and may represent a particular operating component only with independent mechanistic/controlled evidence of usable causal intensity for the actual configurations/cycles. Neither the same g label nor occupied time proves equal electrical, thermal, material or other component demand. Directly meter/subdivide unequal-intensity components first; otherwise use uniquely usable actual physical demand under physical_source_basis, with actual material/loading/state/temperature/cycle, complete base/idle/loss/storage coverage and independent validation. For heat/energy include actual sensible/latent/phase needs where applicable, never an assumed equal heat per machine-minute. A same-state/common-gate useful-output mass key requires comparable same material functions and a component actually governed by conserved common-material throughput or independently evidenced equal component intensity; same material alone is insufficient. Exclude separately owned water/solvent from that material denominator. Nonqualifying components use physical_source_basis or only intrinsically unusable whole-pool economic_source_pool; obtainable missing component evidence stays missing_field_evidence. Every admitted branch includes useful finished stock and retains setup/idle/failure responsibility. These are bounded candidate stage conventions, not a claim that arbitrary unlike outputs have equal causality. undefined R=B-sum_all Direct_j; X_j=Direct_j+R*d_j/sum_all useful d_j using that fixed count/time/mass key. Product-specific direct work outside the joint mechanism does not remove its product from the joint denominator. R=0 needs no division; positive R with missing/zero valid denominator remains absolute/incomplete. Waste gets no denominator share and its generating stage owns treatment. For mining/metallurgical, chemical, different-material, heat/power and other unlike-function residual outputs use physical_source_basis only with usable uniquely identified actual physical contributions; do not sum unlike native units or treat a total process law alone as output contributions. If those physical relationships intrinsically cannot be established OR USED for the whole residual pool, use the already fixed whole-pool economic_source_pool. Obtainable missing measurement/output/stock/price/validation evidence is a field-evidence gap, never an economic switch; the unresolved branch is allocation_basis_unresolved with exact evidence. Source mass dry/composition adjustment requires existing independently reviewed exact material/state selective-analyte method/version, sampling estimator, conditioning, native basis, calibration and uncertainty, without inventing a test/default. All branches carry original WIP/opening vectors and reconcile actual useful production, actual dispatch, finished closing stock, other transfers and responsible losses by original lot/component. Only V_actual_dispatch divides matching actual native D_dispatch at the same gate; never full production/smaller dispatch, inherited-stock reallocation or loss export credit. Raw B is complete owned source before direct subtraction; an evidenced already-residual R keeps original subtraction/beneficiary receipts unchanged, or reconstruct B before one subtraction. An exact complete already-allocated output vector retains original scope/version/stock lineage with no new share. | ghg-product-2011 |
| capital | freight; storage; premises; handling; payment | For each physically distinct component c allocate its full manufacture/end-of-life vector K_c over total actual all-beneficiary lifetime use L_c, not available capacity. Before end of life use a documented evidence-based total-lifetime estimate including observed and forecast remaining use; record uncertainty, update each period and true-up cumulative shares at retirement so sum_j allocated K_cj=K_c. Do not amortize unused capacity away: full K_c and all idle/setup operating resources are distributed among actual beneficiaries by the fixed driver. Zero lifetime use assigns the full vector directly to the responsible service cohort. Drivers: vehicle lifetime all-user vehicle-km including empty km (the road mission source alone owns vehicle capital, driver, fuel and maintenance); building/structure/floor lifetime all-user occupied m2*h; each table/rack/terminal lifetime all-user occupied asset-h. A whole server including its internal parts uses measured all-user active CPU core-h; each distinct network router/switch uses measured all-user transmitted bytes; a distinct storage appliance uses measured all-user stored byte-h; a separately owned rack/facility uses occupied rack-position-h. These are separate component denominators, never summed across unlike units; whole-server and its included parts cannot both enter. For each component period use the same component-specific all-beneficiary driver to allocate full operating, idle/setup and maintenance vectors after direct assignments under pool. Link actual target event/processing intervals to each component driver before homogeneous event-pool aggregation; unexplained or unavailable drivers block source admission. Road infrastructure is a distinct road-mission-owned component for each actual travelled segment and lane allocation, including loaded and empty travel. Require a segment-specific original source contract with construction/end-of-life vector K_road, actual segment length and included layers/structures, service life and all-user lifetime vehicle-km L_road (all vehicle classes, not target-only traffic). Here target_vehicle_km and target equivalent-axle-km mean the complete tour vehicle use on the segment before any consignment allocation, not cargo tkm or a preallocated consignment share. Allocate K_road*target_vehicle_km/L_road, using observed traffic plus documented remaining-life forecasts and retirement true-up under this capital rule, with full unused capacity retained. Period maintenance/rehabilitation follows road_components, with actual engineering work/cause/component separation and applicable independently validated load-response or explicit nonload service driver. Road vectors join complete mission B once before task allocation; no unspecified future method contract. Missing inventory/load/user evidence remains incomplete. Each demonstration machine uses all-user lifetime actual demonstration-hours; premises includes actual non-storage office and host demonstration space with all-user occupied area-hours, without omitting private-home assets or duplicating storage areas. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| road_components | freight | Keep actual segment construction/end-of-life capital, matching full service-life all-user vehicle-km and target segment vehicle-km as the existing candidate common-road-service allocation convention, with justified remaining-life forecasts/uncertainty/true-up; this is not a universal axle-damage law. Bridges/tunnels actually used and excluded elsewhere remain in the owned numerator. For period maintenance/rehabilitation first separate actual engineering work/cause/component inventories and directly attributable work. Load-related pavement/structural components use the independently evidenced applicable segment pavement/distress/structural load-response or axle-equivalence model, calibrated actual vehicle-plus-payload axle loads/groups and passes, the same segment/lane/direction/period and full all-user class/load spectrum. For an admitted ESAL model the driver is sum_axle_groups(actual passes*applicable LEF*travelled segment km); each LEF must match actual axle group, pavement type/thickness or structural number and terminal serviceability/validity domain, never a universal exponent/example factor. Non-load/weather/common-service maintenance uses all-user actual same-segment vehicle-km as a declared candidate service convention. The actual load/nonload inventory separation must come from engineering work/cause records or an independently supported physical component model, not a modeller-selected percentage of total cost/resource B. Reconcile separate component vectors to complete road responsibility, then target vehicle resources join the closed tour once before task pool/c_road attribution. Unknown component split, load model/data, user coverage or original gates remains incomplete with named absolute responsibility; do not omit road or reclassify an unknown load component as nonload. FHWA HCAS supports the load/capacity/distress distinction and TMG supports actual axle/LEF observations; neither establishes this full-LCI convention or validates an actual road model. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | stock and accepted output | Primary foreground record | original vacuum/component IDs; g/material/motor/filtration/rated voltage-frequency/connection/lot; O/P/I/G/R/C/T/retired; count and net/gross kg; original entitlement e/unit p/acceptance/closure; replacement/compensation; refunds versus physical returns; original vectors; state/location; actual component separation/movement; directional material exchanges; S_O; S_P; S_I; S_C; S_T; U_p; H_p; C_p; inherited_original_and_historical_vectors; current_component_vectors; matched_C_T_receipts; carry_applied_status; child_constituent_lineage; parent_remaining_responsibility; actual_joint_reception | Stock keeper scans each original ID and verifies declared complete configuration, condition and original acceptance evidence, weighing unpacked vacuums and gross consignments independently on calibrated scales. Link signed handover/physical return to e and original ID; record refunds separately. Apply c_output/c_stock/c_vector at each event without duplicating parent/component burdens. Held rejects remain stock in actual state. External incoming requires original-vector custody receipt. Apply goods_vector per original ID to separate original manufacture U, historical custody H, current X and outgoing U+H+C; each final object fulfils one original entitlement only. Execute fixed pool/goods_vector/road_components with actual target component attribution and original child/stock receipts; provider means are diagnostic only. | Item(s); kg | Every receipt/dispatch/return/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_sources | retail | source boundaries and capital | Primary foreground record | provider/contract/g/gates/hash; B/D/unit; direct/residual drivers; all beneficiaries; component IDs; actual/forecast lifetime use/maintenance/retirement true-up; fixed stage allocation contract; remote component event-driver links; exact mass/composition method/review/hash when applicable; source_mode; complete_Full_all; partial_direct_vectors; independently_measured_same_component_total_covered_remaining_demand; all_beneficiary_IDs; target_membership; actual_target_X; carry_applied_status; preexport_or_alreadynet_receipts; original_period_versions; child_original_constituent_vectors; common_parent_remaining_vectors; actual_separation_work; actual_joint_group_receiver_receipt; actual_resource_component_ID; equal_function_count_causality; capacity_vs_energy_function; actual_material_loading_state_temperature_cycle; independent_component_demand_or_equal_intensity; sensible_latent_phase_storage_loss_base_terms; comparable_material_functions; conserved_common_material_throughput; matched_covered_remaining_physical_demand | Model owner verifies original supplier resource numerator/native denominator and every component gate under source_gate, upstream and capital; checks all-user lifetime, full capital conservation and unused-capacity allocation. Mass adjustment uses only the original reviewed records required by upstream; no presumed testing activity. Execute fixed pool/goods_vector/road_components with actual target component attribution and original child/stock receipts; provider means are diagnostic only. Audit upstream component applicability before count/time/mass sharing; labels/occupancy alone do not establish energy or material causality and missing actual evidence does not select economics. | native source units | Every provider/configuration/source-period change | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_upstream | retail | goods | Upstream source branch/stock originals | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | Source engineer and custodian record every actual common stage, useful-output function/state, original vector, fixed upstream branch and primary physical evidence or intrinsic unusability; measure all actual useful output counts, processing time or same-material mass as applicable and applicable moisture and same-year gate values for economic_source_pool, all direct components and original WIP/finished/actual dispatch vectors. Reconcile all output resources and supplier/receiver receipts; missing usable inputs remain field gaps, not future method selection. | actual output/component native units; kg; kg dry matter; currency/native output | Each source/stage change and period/stock closure | Complete original production cohorts and stocks | Actual supplier stages and all useful recipients | per reference flow | Primary equations/calibration, full-output/vector/stock and quantity/value closure |
| cp_freight | retail | road carriage | Primary foreground record | tour/vehicle/all goods and representative task IDs; commissioning and booked task person-minutes; leg GPS/odometer/loaded-empty-failed; L_tour; all-beneficiary staff/start-end service minutes d_j; B/Direct_j; road segment/lane/construction components/lifetime/all-user vehicle-km; measured axle loads and reviewed maintenance equivalent-axle-km method; source hashes/ownership; source_mode; complete_Full_all; partial_direct_vectors; same_component_total_covered_remaining_task_minutes; all_task_membership; engineering_work_cause_component_vectors; load_nonload_separation_evidence; alluser_axle_group_load_passes; LEF_domain_validation | Logistics owner links calibrated odometer/GPS to signed handoffs and visit records for every tour, including failed/empty legs; records task service person-minutes, with driving time owned once by vehicle. Apply c_road over all tasks and exclude duplicate passenger/freight sources on the same vehicle leg. Verify original segment construction/maintenance inventory, all-user traffic and independent axle-load method under capital; missing evidence remains incomplete. Execute fixed pool/goods_vector/road_components with actual target component attribution and original child/stock receipts; provider means are diagnostic only. | km; vehicle-km; person-min; equivalent-axle-km | Every leg and consignment | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_activity | retail | space, labour, power and payment | Primary foreground record | site/component; occupied m2; start/end h; staff minutes; asset hours; meter kWh; typed authorization/capture/refund/failure IDs/counts; remote B/n; H_pay; I_dust; M_in_dust; M_out_dust; E_dust; F_dust; B_handling; D_handling; V_terminal; component-driver-attributed B_e; n_e; V_remote; whole V_payment/H_pay; absolute zero-hour vectors ; demo-unit ID/asset-or-stock owner/fate; demo circuit/standby/failure/other users; calibrated boundary meter timestamps ; office/host demo occupied area and time/all users; actual dry-suction task/surface dust custody/captured dust and filter-bag carrier IDs/moisture and tare changes/directional releases/original method/final dust fate; all_component_beneficiary_IDs; target_membership; exact_target_X; matched_covered_remaining_component_demand; source_mode; preexport_or_alreadynet_receipts; zero_activity_owner; original_cohort_Q | Operations owner logs all setup/idle/clearing/claims time and measured areas, with calibrated meter boundary readings. Payment owner obtains same-type event resource pools and counts; no fee substitution. Resolve component ownership before pool/c_services and retain positive absence evidence for conditional power/payment. Construct the whole payment source for exactly the same H_pay cohort as the card; include remote vectors once and retain absolute vectors when H_pay=0. Retain full component idle/setup resources and separate physical driver records before event aggregation. Apply demonstration to measured demonstration energy without nameplate substitution; reconcile exclusive demo-asset lifetime versus later sale attribution. The handling source retains full dust balance and treatment lineage under demonstration, with final dust custody disjoint from other waste cards; unsupported measurement methods/bounds remain incomplete. Record actual dry/wet mode per transaction; wet occurrence makes this route inapplicable, without deleting its burdens. Execute fixed pool/goods_vector/road_components with actual target component attribution and original child/stock receipts; provider means are diagnostic only. | m2*h; h; kWh | Every shift and event; meter at boundaries | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_packing | retail | merchant bag | Primary foreground record | original bag ID/material/lot/state; S_BO/S_BP/S_BI/S_BF/S_BZ/S_BC/S_BT/S_BU; original unused m0_p; weighing-container ID/measured empty tare/bag-plus-container gross/scale calibration/moisture state; current m_p(t)/contamination/contents/wear and exchanges; original U_p/historical custody; each deployment ID/all-user observed and forecast L_p; A_prior/A_current/R_next; V_first/V_reuse/f_first; exclusive cleaning-repair-transport ownership | At unused-bag receipt the retail packing owner weighs bag plus container and the same empty container per original ID on a calibrated scale; their difference is original unused as-received m0_p. Preserve it without substituting current used mass, assumed tare or dry conversion. At each receipt/use/return/transfer/discard record original ID and actual state, reconcile unused mass-equivalent sets under packaging, and independently measure current mass/material changes. For previously used S_BU verify original m0_p, U_p, all-user use history and residual vectors; do not treat it as a new unused receipt. Calculate exclusive V_first and V_reuse under packaging and reconcile A_prior+A_current+R_next=U_p per ID, retaining original source/lifetime evidence and retirement true-up; absent evidence is incomplete. Cleaning/repair/transport and final waste treatment each have one source with no duplicate manufacture or treatment. | kg original-unused equivalent; kg current measured; deployment count | Each original unused-bag receipt and every use/movement/retirement; lifetime update each period | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_waste | retail | waste generation and service-chain entry | Primary foreground record | waste/parent/child IDs; composition/state; generation J; first entry E; gross dispatch/receiver returns; stage acceptance/completion; W_open/W_close; kg; treatment B/D; external transferred-in I; transformation T_in/T_out; parent retirement vs child mass; directional M_in/M_out species/medium/method/bounds; net handoff N; final residual responsibility ; motor/filter/housing composition and contained-substance evidence; complete broken-carrier acceptance; removed components/fragments/actual releases | Waste owner separately weighs complete vacuum waste, removed paperboard and kraft paper on calibrated scale and reconciles receiver records and contract stage gates. Retire parent counted mass before separated child masses enter. Verified bounded composite vacuums need no artificial splitting. Retain failed/partial treatment resources even at zero acceptance; execute c_waste. Weigh each actual transformation/inward transfer separately and reconcile the full c_waste equation, with no token retirement treated as physical mass disappearance. Use exact existing reviewed condition-specific external-exchange records under occurrence; unknown exchange blocks completion. Report net handoff output N separately from J and E. Record any actual interim custody handoff only to reconcile site stock and carry residual vectors/responsibility. Require final treatment fate evidence and all downstream resources for every original chain before complete production; interim custody is never a substitute and unexplained closing stock remains incomplete. Apply demonstration to exclusive composite-vacuum versus removed motor/filter/electronics mass and actual releases; do not infer emissions from contained substance mass. | kg | Every generation/dispatch/return/acceptance/completion | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q=sum 1 over fulfilled original entitlement IDs e linked to one finally accepted retained complete vacuum p; Q>0. Replacements and free compensation retain all burdens and gross movement IDs without extra e. A genuinely separate new purchase requires a distinct final unit; refund alone changes neither physical R nor fulfilment. Record non-Q compensation outputs in the physical ledger. | entitlement_IDs; final_vacuum_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; vacuum_waste | For each complete-unit parent ID reconcile O+P+I+R=G+C+T+retired; I is external stock, G/R are gross customer movements including replacements/compensation. A held reject remains C in actual state, not automatic loss. Retirement marks actual removal to waste/loss or separation, with destination evidence; it is not another physical outflow after the child transfer. When separated, reconcile each actual component count and measured mass independently, recording T_in/T_out and external material additions/releases; the same physical material cannot remain on the parent ledger. Complete-stock cards admit only intact complete declared g; damaged/incomplete stock, separate components require actual state-specific cards and original vector lineage before completeness. Retiring a token creates neither goods manufacture nor Q; on-site reassembly/manufacture is excluded by scope_gate. Reconcile net vacuum mass separately from packaging and freight gross mass; unknown movements or external exchanges remain incomplete. | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_vector | goods; opening; incoming; carry; transfer | Apply goods_vector: V_orig=sum_in U_p; V_hist=sum_in H_p; V_cur=sum_i X_i; V_out=sum_(S_C union S_T)(U_p+H_p+C_p); V_service=V_orig+V_hist+V_cur-V_out; result=V_service/Q. P/Q, O/Q and I/Q attach only their original U and inherited H factors, excluding current X_i. Current service cards attach X_i once. Outgoing receipts transfer U+H+C once with original IDs. The resulting vector is a reconciliation of those cards, not a second exchange. | S_O; S_P; S_I; S_C; S_T; U_p; H_p; C_p; X_i; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | Collect native activities A_i independently (units, h, m2*h, kWh, vehicle-km or kg); a_i=A_i/Q is the card activity. Let V_i denote the attributable resource vector after pool allocation. For an exact source with native D_i>0 and matching resource B_i, V_i=A_i*(B_i/D_i) only if B_i/D_i is already the exact applicable factor; otherwise allocate component vectors first and use V_i/A_i for A_i>0. Already-attributed V_i contributes V_i/Q directly and is never multiplied by B_i/D_i again. Retain responsible V_i/Q when A_i=0. Card native totals are P,O,I,C,T units; L_target vehicle-km; A_storage,A_premises m2*h; H_handling,H_pay h; E_electricity kWh; K_bag kg; E_vacuum,E_board,E_paper unique first-entry kg; N_vacuum,N_board,N_paper net external waste handoff kg. Q is fulfilled original entitlements. Convert g/1000 to kg, minutes/60 to h, any required unit-to-kg factor must use actual matched net kg and unit count, never a default weight. | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | Fix each closed actual vehicle tour and every goods/representative task before allocation. L_tour is actual vehicle-km over all loaded/empty/failed legs. Measure each task full service person-minutes d_total,j at pickup/delivery/visit, including failures and concurrent staff minutes once, excluding travel-driver minutes. Native card activity remains L_target=L_tour*d_total,target/sum_all d_total over ALL tasks, independent of resource direct attribution; this fixed task convention is not a physical route-distance measurement for each consignment. B is the complete vehicle/driver/fuel/capital/road tour vector; add road_components once. Apply pool separately to each resource component: Full recipients and their matching complete task demand leave together; partial direct resources remove only their independently traced covered SAME-component task minutes. Split R over remaining same-component minutes, never original full d after direct subtraction; actual target V sums its component X. Different-component work removes no demand here. For L_target>0 use V_target/L_target times L_target/Q once; exact absolute V_target/Q is exclusive, including responsible zero-km components. Already-residual/already-target sources retain original receipts unchanged. If sum_all d_total=0 on an aborted mission, allocate full L_tour and responsibility by documented commissioning cohort; multiple commissioning cohorts use booked task person-minutes fixed before departure, with missing/zero total bookings absolute/incomplete. All actual task cohorts, other goods/non-target demos and failed visits participate. Road lifetime/maintenance uses all road users, then one task share; no duplicate passenger/freight source for one vehicle leg, presumed commute or fee/distance-only third-party source. | L_tour; d_j; Direct_j; B; commissioned_task_bookings; Q; cp_freight; d_total_j; complete_Full_all; partial_direct_vectors; matching_component_covered_remaining_task_minutes; original_task_membership; road_component_cause_models | L_target/Q and V_target/Q | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_services | storage; premises; handling; payment; electricity | A_storage and A_premises=sum occupied_m2*hours at separate gates; H_handling=sum person_hours; E_electricity is nonoverlapping attributable meter kWh; H_pay=sum occupied terminal hours for the exact target cohort. For each disjoint terminal/remote component retain the exact source/version/gate/period, all actual beneficiary event/run IDs and target membership. Apply capital then pool using each component fixed physical driver and matching complete/partial covered demand; assemble V_remote from the actual target X_j only, never target_count_e*(B_e/n_e). Provider event means B_e/n_e and counts are reconciliation diagnostics, including apparently homogeneous event labels, not target resource factors. Different physical drivers are never added; each component appears once. V_payment=V_terminal+V_remote. Apply goods_vector current-resource carry once after assembling target components, with exact pre-export versus already-net receipts. For exact target H_pay>0 use f_payment=V_payment/H_pay, then f_payment*(H_pay/Q)=V_payment/Q once; an absolute vector is an exclusive equivalent, never an addition. H_pay=0 retains responsible V_payment/Q with original causal cohort and no invented hours; unknown owner/Q or missing component evidence remains absolute/incomplete. Full component idle/setup/failure and lifetime resources remain assigned. | A_storage; A_premises; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; all_component_beneficiary_IDs; target_membership; actual_target_X; matching_covered_remaining_demand; carry_applied_status; exact_outgoing_vectors; original_cohort_Q; exclusive_path | native_activities/Q and V_payment/Q |  |
| c_waste | vacuum_waste; board_waste; paper_waste; vacuum_chain; board_chain; paper_chain | For each physical stream s measure W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s. J is newly generated waste from goods, I is external transferred waste with inherited vectors, T_in/T_out are actual within-boundary transformation or separation transfers, and M_in/M_out are independently measured or exact-method bounded directional external mass exchanges with named species/medium and owner under occurrence; unknown terms are not zero. Parent retirement is a token event: if actual separation occurs, transfer parent mass once through T_out to nonoverlapping child T_in, never add child mass again to J. A verified complete vacuum carrier needs no mechanical separation. Waste output cards are net external handoff N_s=gross_dispatch_s-receiver_returns_s, not generation J_s; returns never subtract from J. N includes actual repeated movements netted at the same handoff gate/period, whereas E_s is unique first chain-entry mass. The full-chain factor B/D applies once to E_s; redispatch/internal stages do not retrigger it. Additional failed/partial V_s/Q enters only with proof it is absent from the full-chain factor, even if accepted mass is zero. Record stage acceptance and final completion F with original IDs; Site stock closure requires reconciled W_close=0 or an actual documented stock transfer carrying exact residual vectors and outstanding responsibility. This is only site stock reconciliation. Complete chain closure additionally requires evidenced final treatment fate for every original chain ID and inclusion of all downstream treatment resources and residual obligations; no custody transfer substitutes for that evidence. Missing final fate, downstream resources or assigned residual responsibility prevents complete production. Outputs carry physical N_s/Q only, never a second treatment vector. An interim custody handoff reconciles physical stock only; it neither proves final treatment nor extinguishes outstanding responsibility. A complete cohort still requires final treatment evidence per original chain ID and all residual chain resources; absent evidence remains incomplete rather than becoming complete through transfer. The same rule applies to handling-owned demonstration dust chains, disjoint from merchant waste cards. | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |
| economic_source_pool | All physically inseparable residual useful source outputs | Use only upstream physical_allocation_unusable, never an obtainable missing record. Fix the common actual production gate/period, all useful outputs, functions/native units, direct components and beneficiaries before outcomes. R_k=B_k-sum_all D_ik; each product i value v_i=sum_l q_il*p_il, with measured same-gate useful lot quantities including useful stocks and evidenced nonnegative comparable net gate prices in common currency/base date, quantity-weighted over the matched complete production year. Derive gate values from actual independent contracts or comparable same-product/condition markets after measured downstream cost removal; reject arbitrary related-party/brand effects or retail vacuum prices for material/energy coproducts. Apply the same valuation to sold/transferred/unsold useful outputs. X_ik=D_ik+R_k*v_i/sum_all v, all useful products participate in the entire residual pool. No mixed physical/economic recipient weights, disposal-fee value, useful output relabelled waste, zero-value default or substitution credit. R=0 needs no division; positive R with missing/nonpositive sum value is absolute/incomplete, negative quantities/residual require correction. Direct post-separation work keeps its product in the joint denominator. Require sum_all X=B, exact native quantities, same-gate values and original-stock/actual-dispatch closure under upstream; original-period quantity/price/resource corrections update all same-original sold/held beneficiaries. Report actual annual gate-price min/max sensitivity for the same complete useful-output set; sensitivity cannot select another lower base method. This full-vector policy implements GHG physical-then-economic reasoning, not universal causal proof. An independently evidenced true zero gate value useful output remains explicitly in the full output set with v_i=0 and weight zero when the overall denominator is positive; never invent a positive price or delete the output. Missing/unreliable value is not true zero. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | goods upstream source pools | After the fixed upstream count/time/same-material mass branches and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use pool complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | No concrete flow UUID is claimed. Reference Number of items and Units of items support are verified from retained official direct records; historical state100 is not a fresh remote-state claim. Before binding each actual flow obtain official direct response plus hash-bound receipt; verify exact object/state/configuration, direction/type, reference property/unit and elementary compartment if any. Match official Chinese names where supplied. Search hits or historical approvals do not bind identity. Until completed, all concrete card and reference-product flow identities remain explicitly unverified. | Official raw response and receipt, or unverified per-instance completion list |
| q_measure | all protocols | Retain named accountable recorder, calibrated instrument range/resolution, raw records, repeats and independent reconciliation. Propagate count/mass/time/source uncertainty and correlated allocation denominators to result; no invented tolerance. Reconcile discrepancies against actual measurement uncertainty, never force residuals to zero. | Signed logs, calibration, uncertainty and reconciliation records |
| q_complete | all sources | Cover full original cohort and responsible claims/waste closure, including setup/idle/failures. Record site/time/configuration fit, source hashes, allocation method contract and positive occurrence/absence evidence. Missing resources, upstream allocation, identity or actual releases stay explicit; candidate methodology is not a complete measured dataset. | Source and component ownership matrix; completeness register |

## 9. Validation Rules

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | Require actual in-home person-to-person direct transactions and g under scope_gate; case evidence proves a route only and booking is not Internet retail. |
| v_reference | retail_service | Require Q>0, original eligible handover and entitlement closure, exactly one final complete vacuum per e and at most one e per final unit. Replacement/free compensation remains in physical ledger and responsible burdens without extra Q. Reconcile parent tokens and physical children separately; held rejects are not waste removal. |
| v_resources | all inventory rows | Require complete source gates, fixed stage allocation and lifetime drivers, one owner per component, counted original vectors, actual waste stages and once-only normalization. Parent and child masses cannot both count. Missing data makes production incomplete, not zero or passing. |
| v_identity | all inventory rows | Complete official direct-read binding and bilingual identity checks before asserting verified flow identity; unbound methodology does not authorize fabricated UUIDs or complete TIDAS validation. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive vacuums in-home direct retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Complete data production for exact g and admitted in-home dry-demonstration direct-sales route |
| excluded_use | Bare retail margin; entire CPC leaf; vacuums lifetime equivalence; uncollected default dataset |
| required_metadata | g and material/electrical/component configuration; supplier/lot/original unit IDs; actual in-home direct route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, cohort reconciliation and uncertainty; no publication approval |
| update_trigger | Configuration, route, provider, gate, method, occurrence or lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Door-to-door/direct channel inclusion; no factor |
| unsd-62444 | official_guidance | UNSD CPC 3.0 subclass 62444; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62444 | Household-appliance retail classification; this PCR is narrower |
| kirby-direct | handbook | Kirby Company; https://kirby.com/pages/about-the-kirby-company | Actual vacuum in-home direct-sales case; no brand eligibility or factor |
| kirby-demo | handbook | Kirby distributor demonstration; https://kirby.com/pages/find-a-distributor | Actual in-home demo and optional wet accessories; dry demonstration route retains all supplied goods components |
| kirby-channels | handbook | Kirby FAQ; https://kirby.com/pages/frequently-asked-questions-for-kirby-owners | Channel-expansion counterevidence: brand is not a direct-sales transaction |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Allocation/subdivision/usable-physical then economic hierarchy; fixed count/time/same-material conventions and whole-inventory implementation are candidate PCR policy, not universal physical causality, GHG endorsement or actual source validation. |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | Base capacity versus load increments and maintenance/rehabilitation distress contribution; primary cost-responsibility guidance, not a full-LCI standard. Actual component engineering separation and nonload vehicle-km full-inventory policy are explicit candidate requirements here, no cost-share-to-resource conversion. |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | Actual axle groups/load spectra/WIM and domain-matched ESAL/LEF inputs; load contains vehicle and cargo, same lane/direction coverage. No table example, universal power exponent or unvalidated pavement model adopted. |
