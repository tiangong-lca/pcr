---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-footwear
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new paired everyday footwear

## 1. Scope and Applicability

Reusable class methodology; apply every projected gate and collection rule. No observed retail quantity, compliance threshold or product life is inferred from a source case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-footwear |
| classification_refs | CPC 3.0 62434; narrower |
| covered_products | New complete matching left/right pairs of everyday footwear in CPC goods group 293: shoes, boots, sandals and slippers with declared rubber/plastic soles and uppers or leather/textile uppers, sold to final consumers at a market stall. Admit all brands, sizes, colours and material constructions as separate configuration g (style/function, left/right size, upper/sole/lining composition, fastening, supplier and lot). No brand, mass or arbitrary size threshold defines eligibility. |
| excluded_products | Exclude sports, protective/safety, orthopaedic and other special footwear, loose parts/insoles, used goods, rental, repair and on-stall manufacturing or chemical finishing: their performance, lifetime or processing requires another method. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. A roofed market stall remains eligible. Customer travel, wear/use and ordinary post-consumer disposal lie outside this retail service. |
| representative_product | Complete matching everyday footwear pair across declared g |
| production_route | Raw materials -> footwear manufacture -> supplier dispatch -> transport/storage -> stall fitting/sale -> retained handover and claims/waste closure |
| market_state | New finished complete matching pairs, configuration-specific |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of new paired everyday footwear |
| How much | One fulfilled original commercial entitlement with one final accepted retained pair of g |
| How well | Matching left/right configuration, intact and accepted under declared customer criteria |
| How long or cycle | Closed original cohort through original entitlement and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of new paired everyday footwear |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and material/left-right configuration; supplier/lot/original pair IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; pair counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Number of items | Item(s) | One Item(s) is one original entitlement fulfilled by a final qualified matching pair; Q under c_output is not physical dispatch, shoe, refund or order count. |
| m_units | all inventory rows |  |  | Use c_normalize once; independently collect all native activities and actual net/gross mass. No fixed mass per pair or material density is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch footwear carrying full upstream vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62434 narrower |
| recursive_input_rule | Internal returns preserve original IDs and vectors; no repeated retail recursion |
| upstream_dataset_requirement | Exact g/gate/hash, fixed upstream allocation evidence and actual validated same-scope dry-mass/water measurements before source admission |
| disclosure | g and material/left-right configuration; supplier/lot/original pair IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; pair counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New complete matching left/right pairs of everyday footwear in CPC goods group 293: shoes, boots, sandals and slippers with declared rubber/plastic soles and uppers or leather/textile uppers, sold to final consumers at a market stall. Admit all brands, sizes, colours and material constructions as separate configuration g (style/function, left/right size, upper/sole/lining composition, fastening, supplier and lot). No brand, mass or arbitrary size threshold defines eligibility. Exclude sports, protective/safety, orthopaedic and other special footwear, loose parts/insoles, used goods, rental, repair and on-stall manufacturing or chemical finishing: their performance, lifetime or processing requires another method. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. A roofed market stall remains eligible. Customer travel, wear/use and ordinary post-consumer disposal lie outside this retail service. UNSD establishes leaf and stall inclusion; the Romford original documents an actual footwear stall, not measured activity or a universal product specification. | unsd-624; unsd-62434; romford-shoes |
| reference_gate | retail_service | One Item(s) means one fulfilled original commercial entitlement e to one matching pair of g, with one final accepted pair p retained after that original entitlement closes. Link every outward pair, replacement, return and free compensation to e. Q counts fulfilled e once, not physical dispatches: a replacement fulfilling an originally rejected or returned pair does not create another e; extra free compensation pairs are physical outputs with responsible burdens but never additional Q. A refund alone does not cancel an originally accepted retained entitlement. Each final pair p can fulfil at most one e; an earlier returned/rejected entitlement must be closed unfulfilled before resale under a different e. Rejects, losses, unresolved claims and destroyed specimens cannot fulfil e. Do not assume functional equivalence across configurations. Record the original acceptance conditions and eligibility at original handover, not retrospectively after later use. |  |
| gates | all inventory rows | Goods start at raw-material extraction/cultivation/animal production and include actual processing, sole/upper manufacture, assembly, finishing, original box/wrap, capital and logistics through supplier dispatch. Retail starts at that dispatch and includes freight, off-stall storage, setup/display/fitting/sale, payment, returns/losses and responsible waste treatment. Source gates must meet without a gap or overlap. Opening stock carries original goods and accumulated retail vectors. Customer returns inside this closed cohort are internal ledger movements, never a new upstream shoe purchase. |  |
| source_gate | source-linked cards | Admit a bounded goods/service source only with actual provider or owned-operation contract, configuration, entry/end gates, native output D>0, matching period full resource vector B and hash. B includes all setup/idle/failed activity, personnel, space, equipment manufacture/lifetime/maintenance/end-of-life, energy, water, actual materials/emissions and waste. Retain all-beneficiary drivers. Invoice value is not an activity model. Missing provider resources blocks completeness. A commissioned test, if actually needed, requires method/configuration/run-specific native output and full staff/instrument/space/energy/water/reagent/courier/residue accounting; never invent routine laboratory occurrence. |  |
| ownership | all inventory rows | Freight owns vehicle/driver/transport fuel; storage owns off-stall space and its included utilities; stall-space owns pitch/shelter and included lighting/cleaning; handling owns personnel and fitting/display/table tools only where absent from stall-space. Payment owns merchant terminal and remote processing only where absent elsewhere. Separate metered electricity and merchant kraft bags are admitted only when excluded from every relevant B. Original supplier packaging is in goods source; actual retail waste treatment is separate unless explicitly included. Same-time independent assets are not duplicates; the same physical component has exactly one owner. |  |
| occurrence | retail | Before closure audit actual utilities, packaging, fitting consumables, cleaning substances and releases by site, g, state and exposure history. Claim measured occurrence or a bounded absence only from an actual validated same-scope original measurement/method record: retain exact method/version, object/material/condition applicability, directional species/medium, native unit, time/exposure basis, instruments/calibration, sampling/conditioning, detection or quantification bounds and uncertainty. Adopt a cumulative bound once per matching nonoverlapping exposure; integrate a rate over its declared time basis once, with no repeated area/time factor. Unknown exchange is not zero. Stock/meter/ownership records can establish absence of a purchased activity but cannot establish absence of opposing material releases merely from unchanged net mass. No new experiment or routine laboratory occurrence is presumed. If these records are unavailable, condition-specific occurrence remains incomplete until an exact applicable validated method and actual evidence are available. Actual extra material, waste, emission or damaged/half/component movement requires its own state-specific atomic card and protocol before complete data production. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new paired everyday footwear | required | scope_gate | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of new paired everyday footwear (`retail`)

#### Inputs

##### Product flows

###### New complete paired everyday footwear of g (`goods`)

Physical supplier receipts P/Q; one counted item is one matching pair with original packaging source included. Require actual g-specific upstream source under gates/upstream.

- Selected flow: New complete paired everyday footwear of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: P / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

###### Carried-over paired footwear stock of g (`opening`)

Opening stock O/Q with original accumulated vector receipts; no new production factor. Damaged stock uses its actual recorded state and lineage, not this intact-stock card.

- Selected flow: Carried-over paired footwear stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: O / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

###### Externally transferred-in paired footwear stock of g (`incoming`)

Externally transferred complete matching pairs I/Q carry each original-ID goods and accumulated vectors, not new manufacture and not within-cohort customer returns. Damaged or half-pair incoming stock needs state-specific cards before completeness.

- Selected flow: Externally transferred-in paired footwear stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: I / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight carriage of footwear consignments (`freight`)

Actual closed-tour payload activity A_target/Q under c_road, including returns; verified vector factor owns vehicle/driver/fuel and all empty/failed legs.

- Selected flow: Road freight carriage of footwear consignments
- Flow property / unit: Transport performance / tkm
- Amount rule: A_target / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_freight`
- Sources: 

###### Off-stall footwear storage space service (`storage`)

Actual occupied area-hours/Q at named storage gate, with bounded resource source, separate from stall.

- Selected flow: Off-stall footwear storage space service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_storage / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Market pitch and shelter occupancy service (`stall`)

Actual stall area-hours/Q including setup, display and clearing; source owns its exact occupied components.

- Selected flow: Market pitch and shelter occupancy service
- Flow property / unit: Area*time / m2*h
- Amount rule: A_stall / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Footwear fitting and retail handling labour service (`handling`)

Responsible person-hours/Q for inspection, matching, fitting, display, sale and claims, with source-owned tools as specified by ownership.

- Selected flow: Footwear fitting and retail handling labour service
- Flow property / unit: Time / h
- Amount rule: H_handling / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Merchant payment-terminal operation service (`payment`)


Actual H_pay terminal hours per fulfilled entitlement. This bounded card uses the whole terminal-plus-remote V_payment/H_pay factor under c_services; zero-hour responsible absolute vectors remain explicit.

- Selected flow: Merchant payment-terminal operation service
- Flow property / unit: Time / h
- Amount rule: H_pay / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Metered low-voltage electricity (`electricity`)

Attributable separately metered electricity/Q only if explicitly excluded from all bounded service sources.

- Selected flow: Metered low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: E_electricity / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activity`
- Sources: 

###### Uncoated kraft paper carrier bag (`bag`)

Actually consumed merchant-added bag net mass/Q including failed sales; absent by evidence if no such bags occur.

- Selected flow: Uncoated kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: K_bag / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packing`
- Sources: 

###### Treatment-chain service for discarded complete footwear (`shoe_chain`)

One verified exact composite footwear chain per unique first-entry kg/Q; composition/configuration and receiver contract fixed. Preserve partial/failed resources under c_waste; do not mechanically split a verified complete shoe carrier.

- Selected flow: Treatment-chain service for discarded complete footwear
- Flow property / unit: Mass / kg
- Amount rule: E_shoe / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard (`board_chain`)

Removed shoe-box paperboard unique first-entry kg/Q with exact receiver chain; separate from shoe treatment.

- Selected flow: Treatment-chain service for discarded paperboard
- Flow property / unit: Mass / kg
- Amount rule: E_board / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded kraft paper (`paper_chain`)

Unique first-entry discarded kraft-bag kg/Q under c_waste, only if generated.

- Selected flow: Treatment-chain service for discarded kraft paper
- Flow property / unit: Mass / kg
- Amount rule: E_paper / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

#### Outputs

##### Product flows

###### Goods-inclusive market-stall retail of new paired everyday footwear (`retail_service`)


One fulfilled original entitlement to one final accepted retained matching pair of g under reference_gate/c_output. Replacement and free compensation movements remain in G/R and all burdens without extra Q.

- Selected flow: Goods-inclusive market-stall retail of new paired everyday footwear
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

###### Closing paired footwear stock of g (`carry`)

C/Q with its exact original and accumulated vectors; closing stock is not Q and is disjoint from other transfers.

- Selected flow: Closing paired footwear stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: C / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

###### Transferred paired footwear stock of g (`transfer`)

T/Q of other outgoing intact pairs, excluding closing C and customer G; retain original vectors. Actual damaged/component transfers require state-specific cards before completeness.

- Selected flow: Transferred paired footwear stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: T / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: 

##### Waste flows

###### Discarded complete everyday footwear (`shoe_waste`)


N_shoe is net external handoff of actual discarded complete footwear (intact or damaged, actual state/composition recorded), measured gross dispatch minus same-gate receiver returns. Generation J_shoe is separate, never reduced by returns. No treatment vector on the physical waste output.

- Selected flow: Discarded complete everyday footwear
- Flow property / unit: Mass / kg
- Amount rule: N_shoe / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard shoe box (`board_waste`)


N_board is net external handoff of removed paperboard shoe boxes, gross dispatch minus same-gate receiver returns. Retained customer packaging is outside this waste; parent/child masses are disjoint. Generation J_board is separately recorded.

- Selected flow: Discarded paperboard shoe box
- Flow property / unit: Mass / kg
- Amount rule: N_board / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded kraft paper carrier bag (`paper_waste`)


N_paper is net external handoff of discarded kraft bags, gross dispatch minus same-gate receiver returns; retained customer bags are not waste. Generation J_paper is separately recorded.

- Selected flow: Discarded kraft paper carrier bag
- Flow property / unit: Mass / kg
- Amount rule: N_paper / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule |
| --- | --- | --- |
| pool | all resource pools | Each component uses exactly one complete target-direct, gross-pool, evidenced already-residual or complete already-target-attributed vector path under c_target_resources; V_target denotes that same X_target, never native A. Gross B=R+sum complete Full+sum partial D; an already-residual R alone cannot certify original full coverage. Remove complete beneficiaries only with their full same-component vector and matching complete demand; partially direct beneficiaries remain with exactly measured covered same-component demand removed. No D/B burden ratio is a physical demand measure. Positive residual is shared by all remaining beneficiaries using that component fixed driver; preserve full idle/setup/failure and zero-native-activity absolute owner. Handling uses person-minutes, space/lighting occupied area-hours, local equipment occupied asset-hours. Remote components use capital component drivers and actual target event-component attribution under c_services; event labels alone do not establish homogeneity. Native A stays independently observed; use target V/A for positive A or responsible absolute V/Q for zero A, exclusively. Already attributed V is never shared or multiplied by a provider factor again. |
| goods_vector | goods; opening; incoming; carry; transfer | Use original pair and left/right shoe IDs with source-specific vectors. V_service=V_opening+V_purchased+V_incoming+V_incurred-sum V_outgoing. Incoming transfers carry original goods and accumulated vectors, never new-manufacture averages; external transfer inputs are not internal customer returns. Outgoing is one disjoint union C union T (closing and other transfers); compensation and failed-entitlement consumption stay in service burdens. Parent retirement when separating a pair is a lineage event, not disposal or a second burden. Assign each child only its traceable original constituent vector; partition traceable direct constituents/operations first, then shared original manufacturing components by their evidenced actual left/right physical requirements. Identical mirrored source components may split equally only with evidence of physical per-shoe symmetry. Apply upstream fixed physical-usability hierarchy to any other actual original joint component, never half the complete vector merely from two children. If the actual original source and child partition cannot be evidenced, retain the unresolved parent responsibility rather than inventing a child vector or approving a new PCR method; child separation accounting is incomplete. Never retain both parent and children vectors. V_incurred is exactly the other owned input vectors, not an additional exchange. No avoided-production/recycling credit. |
| upstream | goods | Subdivide actual material and footwear manufacturing operations with directly measured inputs first; assign post-separation work directly to its output. At a common material gate, measured dry product mass over ALL useful outputs applies only to outputs with similar essential function/properties and evidenced representative common-component physical dependence, not merely any materials. Use wet-basis water fraction w and m_dry=m_wet*(1-w). At assembly same-g completed pairs use pair count only for evidenced homogeneous common operations; unlike configurations use measured processing time per component. For actual animal/hide/meat, chemical or other joint source components, use representative uniquely established usable physical component requirements under c_target_resources; when such a relationship cannot be established OR USED, the PCR fixes the whole eligible residual pool to c_upstream_value across all useful beneficiaries. A plausible mechanism alone is not uniquely usable attribution; ordinary missing obtainable meters/parameters/validation for an established usable method remains a field-data gap, not an economic switch. Do not impose a future named stage-method development or approval contract. Waste is excluded from useful denominator and responsible treatment/losses remain once; internal loops are not new useful outputs. Independently isolated useful heat/power cogeneration uses actual delivered-MJ shares (electricity kWh*3.6; heat mass times delivered-minus-return enthalpy), all useful outputs and losses retained in the plant boundary, no substitution or assumed efficiency. For any admitted dry-mass source require actual same-material/stage/condition water-specific method and original measurements: method/version, population and sampling estimator, wet-mass water denominator, distinction from other volatiles, units, calibrated instruments, conditioning endpoint, repeats and uncertainty/correlation for all useful outputs. A validated supplier method record can establish these facts; no separate PCR-author approval or hypothetical routine experiment is required. Labels or convenient assumed moisture are insufficient; ordinary missing measurement/coverage remains incomplete. |
| capital | freight; storage; stall; handling; payment | For each physically distinct component c allocate its full manufacture/end-of-life vector K_c over total actual all-beneficiary lifetime use L_c, not available capacity. Before end of life use a documented evidence-based total-lifetime estimate including observed and forecast remaining use; record uncertainty, update each period and true-up cumulative shares at retirement so sum_j allocated K_cj=K_c. Do not amortize unused capacity away: full K_c and all idle/setup operating resources are distributed among actual beneficiaries by the fixed driver. Zero lifetime use assigns the full vector directly to the responsible service cohort. Drivers: vehicle lifetime all-user vehicle-km including empty km (freight alone owns vehicle capital, driver, fuel and maintenance); building/shelter/floor lifetime all-user occupied m2*h; each fitting seat/table/rack/terminal lifetime all-user occupied asset-h. A whole server including its internal parts uses measured all-user active CPU core-h; each distinct network router/switch uses measured all-user transmitted bytes; a distinct storage appliance uses measured all-user stored byte-h; a separately owned rack/facility uses occupied rack-position-h. These are separate component denominators, never summed across unlike units; whole-server and its included parts cannot both enter. For each component period use the same component-specific all-beneficiary driver to allocate full operating, idle/setup and maintenance vectors after direct assignments under pool. Link actual target event/processing intervals to each component driver before homogeneous event-pool aggregation; unexplained or unavailable drivers block source admission. Road infrastructure is a distinct freight-owned component for each actual travelled segment and lane allocation, including loaded and empty travel. Require a segment-specific original source contract with construction/end-of-life vector K_road, actual segment length and included layers/structures, service life and all-user lifetime vehicle-km L_road (all vehicle classes, not target-only traffic). Here target_vehicle_km and target equivalent-axle-km mean the complete tour vehicle use on the segment before any consignment allocation, not cargo tkm or a preallocated consignment share. Allocate K_road*target_vehicle_km/L_road, using observed traffic plus documented remaining-life forecasts and retirement true-up under this capital rule, with full unused capacity retained. Period maintenance has its own exact segment/work/period vector and actual segment/work causal-component separation under c_road_maintenance, with original physical equation, units, applicability domain, calibration and matched all-user observations; the load-related component uses actual applicable axle-equivalence evidence, not a new reviewer-created methodology contract; allocate its load-related component by target equivalent-axle-km/all-user same-period equivalent-axle-km under pool; allocate evidenced non-load common-service components by all-user actual segment vehicle-km as the candidate PCR convention. Do not invent a universal axle exponent, traffic share or road factor. Actual independently identified exclusive work uses its direct vector path first. Road construction and maintenance vectors enter freight B exactly once; source ownership must exclude road components already contained in another vehicle/carriage source. Missing original road inventory, causal-component evidence, applicable model/coefficients, all-user traffic or load data makes freight incomplete; an established applicable physical method cannot switch to economics because normal data are missing. |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | stock and accepted output | Primary foreground record | pair/left/right IDs; g/materials/lot; O/P/G/R/C/T/W; count and net/gross kg; timestamps; acceptance; original entitlement; refund vs physical return; inherited vectors; original entitlement e/final pair p and eligibility/closure; replacement/free compensation; external incoming I and original vectors; parent formation/retirement; child actual state/location; gross child movements; material exchanges | Stock keeper scans each original pair and separately counts left/right shoes, inspects matching g/condition, weighs actual unpacked shoes and gross consignment on calibrated scale. Link returns to original IDs, signed handover and entitlement closure; reconcile counts and mass. Do not infer return from refund. Execute c_output/c_stock/c_vector. Record entitlement fulfilment independently of physical pair/shoe movements. Reconcile each child ID and parent token under c_stock; rejected-held units remain actual closing stock. External incoming needs original-vector custody receipt. No undefined half-pair count. | Item(s); kg | Every receipt/dispatch/return/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_sources | retail | source boundaries and capital | Primary foreground record | provider/contract/g/gates/hash; B/D/unit; direct/residual drivers; all beneficiaries; component IDs; lifetime/maintenance; stage allocation contract; component lifetime actual/estimated all-user driver; observed/forecast use; full K allocation/retirement true-up; each remote component event-driver link; exact dry/water method/review/hash; original_B_reconstruction; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; actual_target_V; physical_usability_evidence; all_useful_outputs; same_gate_prices; twelve_month_values; stock_opening_production_dispatch_closing_transfer_vectors; dispatch_D;| Model owner verifies original supplier records, matching resource numerator/output denominator and every component gate. Apply source_gate, upstream and capital before admission. Retain source-covered emissions/materials and uncertainty; inspect the all-user lifetime basis, not just sales events. Verify each distinct component full-vector conservation under capital, including unused-capacity allocation and life-estimate true-up. Admit dry-basis sources only with actual validated method and original measurements under upstream, with no extra named PCR approval; verify water selectivity, sampling, conditioning, instruments, units and uncertainty. No invented testing activity.  Source owner signs fixed physical-usability decision and actual demand evidence or required complete c_upstream_value twelve-month values, output destinations and stock/actual-dispatch vectors; reconcile original B and all disjoint component vectors, not R alone.| native component/output units; currency; currency/output unit | Every provider/configuration/source-period change | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_freight | retail | road carriage | Primary foreground record | tour/vehicle/consignment/leg IDs; start/end; gross payload kg; loaded/empty km; fuel/resources; direct allocations; all beneficiary tkm; road segment/lane IDs and actual vehicle-km including empty travel; road construction source/hash/included components/lifetime; all-class lifetime traffic and remaining-use forecast; maintenance work/period vector; reviewed axle-equivalence method/units/coefficients; measured axle loads and target/all-user equivalent-axle-km; road ownership and inclusion flags; road_work_cause_component_split; actual_model_equation_domain_calibration; LEF_reference_axle; all_class_axle_group_load_counts; E_remaining; matched_direct_demand; remaining_vehicle_km; original_B_Full_D_R;| Logistics owner matches calibrated gross weighing to signed consignment, GPS/odometer and source B. Define closed tour before allocation and retain every return/failed/empty leg. Execute c_road; freight mass includes carried packaging, unlike shoe net mass. Logistics owner links GPS/odometer segment passage to actual road-provider original inventory and all-user traffic records. Verify lifetime driver/forecast and period maintenance method before road-source admission; retain calibrated axle-weight records or exact validated original load records, same-method all-user denominator and full uncertainty. Reconcile road component IDs against the carriage/vehicle source boundary; add each excluded road vector to tour B once, preserve already included vectors, and mark missing road evidence incomplete rather than zero.  Road-provider engineering owner supplies actual cause/component inventory split and calibrated axle/traffic/model/LEF records under c_road_maintenance, matching all classes, direction/lane/period with no duplicated lane factor; non-load common-service share is vehicle-km by PCR convention. No example factors are measured coefficients.| kg; km; tkm; vehicle-km; equivalent-axle-km | Every leg and consignment | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_activity | retail | space, labour, power and payment | Primary foreground record | site/component; occupied m2; start/end h; staff minutes; asset hours; meter kWh; typed authorization/capture/refund/failure IDs/counts; remote B/n; H_pay; V_terminal; component-driver-attributed B_e; n_e; V_remote; whole V_payment/H_pay; absolute zero-hour vectors; target_event_IDs; exact_target_component_vectors; all_beneficiary_drivers; complete_F; partial_D; Full; matched_covered_demand; remaining_d; zero_activity_owner; homogeneity_component_comparison; shared_uncertainty;| Operations owner logs all setup/idle/clearing/claims time and measured areas, with calibrated meter boundary readings. Payment owner obtains same-type event resource pools and counts; no fee substitution. Resolve component ownership before pool/c_services and retain positive absence evidence for conditional power/payment. Construct the whole payment source for exactly the same H_pay cohort as the card; include remote vectors once and retain absolute vectors when H_pay=0. Retain full component idle/setup resources and separate physical driver records before event aggregation.  Collect all actual target event component drivers and reconstruct V_remote under c_services; cell B_e/n_e remains diagnostic unless actual component homogeneity and target equality are evidenced. Provide matched covered-demand receipts for every partial direct component, retaining actual native activities separately.| m2*h; h; kWh | Every shift and event; meter at boundaries | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_packing | retail | merchant bag | Primary foreground record | bag material/lot; opening/received/used/discarded/closing; net tare kg; included source components | Stall owner weighs actual uncoated kraft bags by calibrated scale and reconciles stock and usage, including failed sales. Record actual material identity; other polymers/laminations require their own card. | kg | Every lot/shift and exception | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_waste | retail | waste generation and service-chain entry | Primary foreground record | waste/parent/child IDs; composition/state; generation J; first entry E; gross dispatch/receiver returns; stage acceptance/completion; W_open/W_close; kg; treatment B/D; external transferred-in I; transformation T_in/T_out; parent retirement vs child mass; directional M_in/M_out species/medium/method/bounds; net handoff N; final residual responsibility | Waste owner separately weighs complete shoe waste, removed paperboard and kraft paper on calibrated scale and reconciles receiver records and contract stage gates. Retire parent counted mass before separated child masses enter. Verified bounded composite shoes need no artificial splitting. Retain failed/partial treatment resources even at zero acceptance; execute c_waste. Weigh each actual transformation/inward transfer separately and reconcile the full c_waste equation, with no token retirement treated as physical mass disappearance. Use exact actual validated condition-specific external-exchange records under occurrence; unknown exchange blocks completion. Report net handoff output N separately from J and E. Require final fate or explicit residual-vector custody handoff; no unexplained closing stock. | kg | Every generation/dispatch/return/acceptance/completion | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. For an already-residual source reconstruct original B_k as R_k plus all original complete Full_ik and partial D_ik vectors, with their complete component coverage and matched demand receipts; R_k alone cannot certify full closure. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. For this PCR current retail-service component reconstruction, X_target=X_gross is the pre-stock-carry vector included in X_total; independently observe the complete same-scope current-period native A. goods_vector/c_vector alone transfer X_u with outgoing original stock once after assembling X_total. Do not subtract that stock vector in a component source factor and again in V_out. A source already reported net of the same outgoing-stock carry is admitted only with exact disjoint carried component IDs and X_u receipts that reconstruct gross X_total=net vector+that carried vector before applying the single goods_vector subtraction; missing carry status or reconstruction is incomplete. Upstream goods component allocation likewise retains its production vector until c_upstream_value separates actual dispatch and stock; do not apply a retail-stock carry at that stage. Raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the stock/resource carry belongs exclusively to goods_vector/c_vector on the assembled current-period vector, not component sources or both paths. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_output | retail_service | Q=sum 1 over fulfilled original entitlement IDs e, each linked to exactly one final accepted retained matching pair p of g; Q>0. Require the original eligible handover and resolved entitlement record under reference_gate. Replacement/free-compensation pair IDs remain physical G/R movements and keep all responsible goods/handling/waste burdens, but add no new e. A separate genuinely new purchase creates another e only when a different final pair fulfils it. No final pair fulfils two e; a refund alone changes neither physical R nor original fulfilment. Record all non-Q compensation outputs in the physical ledger. | entitlement_IDs; final_pair_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; shoe_waste | Maintain physical ledgers at the left/right shoe-child level. For each actual shoe ID, O_s+P_s+I_s+R_s=G_s+C_s+T_s+W_s; I_s is external transferred-in stock, G_s includes sale/replacement/free compensation, W_s only actual removal from goods custody into loss/waste/destruction, never rejection alone. A rejected-but-held shoe remains C_s with its actual state. A complete pair parent contains exactly two matching child IDs: parent-active O_p+P_p+I_p+R_p+formed_p=G_p+C_p+T_p+retired_p. Retired_p is only parent-token retirement; its children remain independently reconciled, and W_s is not counted again as a parent physical outflow. Formed/retired tokens cannot create Q or new manufacture. Closing/transfer complete-pair cards count only intact matching active parents; held damaged shoes, unmatched halves or components require state-specific cards, original vectors and native child/mass records before completeness, never a fictitious full pair. Keep separately measured shoe and packaging kg ledgers including actual material additions/removals and directional external mass exchanges. Unknown exchange or unmatched identity blocks reconciliation. | O_s; P_s; I_s; R_s; G_s; C_s; T_s; W_s; formed_p; retired_p; child_IDs; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_upstream_value | goods | For each upstream economic component k, declare its separation gate/period, gross B_k or evidenced already-residual R_k and disjoint complete/partial direct vectors. Reconstruct gross closure as original B_k=R_k+sum original complete Full_ik+sum original partial D_ik; R alone does not evidence full coverage. Retain F only for complete same-component attribution with evidence that no part of that beneficiary remains in R; X_i=Full_ik for F. All other actual useful residual beneficiaries form J, including partially direct outputs; direct D_j within J is added once, not another whole output exclusion. The common residual is fixed to every j in J at that gate: v_j=q_j*p_j, s_j=v_j/sum_J v, X_j=D_j+R_k*s_j. Sum_F Full+sum_J X must reconstruct original B. Monetary shares do not purport to measure physical demand already covered by D and cannot authorize physical-driver subtraction. q_j is independently measured qualifying production in that output native unit, including closing stock and useful output retained internally for an actual function; p_j is its matching undistorted average same-gate price per native unit over the preceding twelve complete months, common currency and price basis. Compute p_j as the total evidenced comparable same-gate value over the window divided by its corresponding sold native quantity, after common-currency/reference-price-basis conversion; use evidenced representative same-function gate transactions for an internally retained or unsold output. Retain actual monthly quantities/values, currency conversion and evidence for the whole window; verify representative production conditions and remove documented brand, related-party or supply-constraint price distortions with evidenced same-function market values, never a modeller preferred quote. If representative comparable twelve-month gate values cannot be established, keep the affected pool incomplete; do not invent prices or silently use retail exit prices for intermediate outputs. No price of disposed waste, disposal fee, negative burden, omitted zero/negative-valued useful output or zero value denominator is permitted; classify actual destination and establish a defensible positive value for every useful output before completion, otherwise block that pool. Products with the same essential function are grouped before valuation; a homogeneous group splits its vector by measured same-state output mass, not consumer brand premium. Include all groups in one denominator, and add only disjoint direct post-separation operations. Quantify sensitivity to documented actual gate-price variability and the supported physical alternative where one exists; do not invent a physical coefficient solely for sensitivity. These sensitivity results do not replace the fixed baseline. Twelve-month valuation is this PCR fixed convention, not a period prescribed by the source. Supplier/source owner signs component scope, physical-usability decision, output destinations, values and all-member closure. Reconcile opening inherited vectors plus current production/direct operation vectors with disjoint dispatch, closing-stock and other-transfer vectors by original lot. A homogeneous lot split carries its original production share, not a new share based on moisture-changed mass. Production losses and their treatment remain in useful outputs once; later stock loss retains original-cohort responsibility. Only actual dispatch V_dispatch divided by its matching measured dispatched complete-pair D is an admitted goods factor; never full-period X divided by dispatch while also carrying unsent stock. | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_vector | goods; opening; incoming; carry; transfer | V_service=V_opening+V_purchased+V_incoming+V_incurred-sum V_outgoing; outgoing is C union T once under goods_vector. V_incoming retains transferred original vectors; replacement and compensation goods stay in V_service without extra Q. V_incurred consists of the other owned input vectors and is not added again. Result=V_service/Q. Physical P/Q, O/Q and I/Q use their own source-specific vector factors and exact outgoing receipts; never charge the vector result a second time. | V_opening; V_purchased; V_incoming; V_incurred; V_outgoing; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | Collect native activities A_i independently (pairs, h, m2*h, kWh, tkm or kg); a_i=A_i/Q is the card activity. Let V_i denote the attributable resource vector after pool allocation. For an exact source with native D_i>0 and matching resource B_i, V_i=A_i*(B_i/D_i) only if B_i/D_i is already the exact applicable factor; otherwise allocate component vectors first and use V_i/A_i for A_i>0. Already-attributed V_i contributes V_i/Q directly and is never multiplied by B_i/D_i again. Retain responsible V_i/Q when A_i=0. Card native totals are P,O,I,C,T pairs; A_target tkm; A_storage,A_stall m2*h; H_handling,H_pay h; E_electricity kWh; K_bag kg; E_shoe,E_board,E_paper unique first-entry kg; N_shoe,N_board,N_paper net external waste handoff kg. Q is fulfilled original entitlements. Convert g/1000 to kg, minutes/60 to h, kg*km/1000 to tkm; any required pair-to-kg factor must use actual matched net kg and pair count, never a default weight. | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road_maintenance | freight | Road/source owner separates actual work components by engineering work records, pavement/structure condition and diagnosed distress cause, not an arbitrary burden percentage. Direct exclusive work is removed with its matching demand. For load-related remainder, retain the applicable original segment/pavement/vehicle/axle-type model and its native equation, coefficient source/version/hash, load/structure/terminal-condition applicability, calibration/validation and uncertainty. Where the applicable model uses load equivalency, calculate E_j=sum over actual passages and axle groups (n_axles*LEF_actual*segment_km); LEF is dimensionless relative to the declared reference axle, E has equivalent-axle-km. Use actual axle grouping, spacing and calibrated load records (vehicle plus payload) and matching pavement type/structure/serviceability; coefficients cannot be copied from an illustrative table or universal axle exponent. Apply the same method to ALL user classes in the same segment/lane/direction and period; V_load,j=R_load*E_remaining,j/sum_all_remaining E under pool. Do not multiply lane/direction proportions again after traffic has already been restricted. For separately evidenced non-load common-service work use V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km as this PCR usage-attribution convention; it is not a claim of equal pavement damage. Mixed load/non-load work requires an evidenced component inventory split, not the same entire vector under both drivers. Keep original resource B/Full/D/R closure and complete tour vehicle-use driver before cargo allocation; road V enters tour B once. Missing diagnosis, source equation/coefficients, traffic or calibration is actual evidence incompleteness; no newly invented test, coefficient or economic bypass. FHWA HCAS supports distinguishing capacity/load/distress responsibilities as cost guidance; the full-LCI vector split and non-load vehicle-km rule are authored candidate PCR policy. | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_road | freight | A_target=sum actual payload_kg*loaded_km/1000. Fix the closed tour and all beneficiaries before allocation. B is the vehicle/driver/fuel/maintenance/capital vector for every loaded/empty/idle leg; vehicle capital uses all-user vehicle-km under capital and enters B once. For each same-component pool apply pool/c_target_resources complete Full and partial D with matching covered load-distance; share R over all remaining same-component actual load-distance d, V_j=D_j+R*d_j/sum_J d. Native full A_target remains independent and unchanged, not the remaining allocation driver. With A_target>0 factor=V_target/A_target and resource contribution=factor*A_target/Q. Already-attributed vectors and responsible zero-loaded failed tours use V_target/Q directly; no full-B reallocation after direct subtraction. The card activity A_target/Q remains tkm, never a resource vector. Add the actual segment road construction and period-maintenance vectors specified by capital to this same tour B before direct/residual allocation, using actual target vehicle-km and contract-native equivalent-axle-km for every loaded/empty segment. These are infrastructure attribution drivers, distinct from cargo tkm A_target; never replace all-user road denominators with cargo tkm or apply a road vector twice. Record the exact road-included/road-excluded provider boundary; an already road-inclusive carriage source cannot receive another road charge. Unverified road source coverage or absent segment/traffic/method data blocks complete freight production. | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; component_ID; complete_F; partial_D; Full; matched_covered_load_distance; remaining_d; original_B_reconstruction; target_V;| A_target/Q and V_target/Q |  |
| c_services | storage; stall; handling; payment; electricity | A_storage and A_stall=sum occupied_m2*hours at separate gates; H_handling=sum person_hours; E_electricity is nonoverlapping attributable meter kWh; H_pay=sum occupied terminal hours for the exact target cohort. For each remote component first apply capital and pool using its own all-user driver. Retain every actual target authorization/capture/refund/failure event ID and its attributable component vectors under pool/c_target_resources; V_remote is their disjoint sum, excluding terminal/other-owned components. Keep all-user typed event-cell B_e and n_e for reconciliation. Only component-wise actual task/meter evidence proving complete per-event vector homogeneity including capital, idle/failed resources and shared uncertainty, with target component sum equal to target_count_e*(B_e/n_e), permits that identical expression of the already reconstructed V_remote; matching labels/provider/result alone do not admit an average factor. Do not add different physical drivers or duplicate component vectors when assembling B_e. V_payment=V_terminal+V_remote with disjoint ownership. For exact target H_pay>0 define the whole-payment factor f_payment=V_payment/H_pay; multiply f_payment*(H_pay/Q) once. This source factor includes both terminal and remote resources; do not append V_remote again. For H_pay=0 retain responsible V_payment/Q as an explicit absolute vector alongside zero native h; missing remote evidence is incomplete, not zero. Terminal lifetime and remote-component idle/setup remain fully assigned under capital. | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; actual_target_event_ids; target_component_vectors; all_beneficiary_component_drivers; component_homogeneity_proof; shared_uncertainty;| native_activities/Q and V_payment/Q |  |
| c_waste | shoe_waste; board_waste; paper_waste; shoe_chain; board_chain; paper_chain | For each physical stream s measure W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s. J is newly generated waste from goods, I is external transferred waste with inherited vectors, T_in/T_out are actual within-boundary transformation or separation transfers, and M_in/M_out are independently measured or exact-method bounded directional external mass exchanges with named species/medium and owner under occurrence; unknown terms are not zero. Parent retirement is a token event: if actual separation occurs, transfer parent mass once through T_out to nonoverlapping child T_in, never add child mass again to J. A verified complete shoe carrier needs no mechanical separation. Waste output cards are net external handoff N_s=gross_dispatch_s-receiver_returns_s, not generation J_s; returns never subtract from J. N includes actual repeated movements netted at the same handoff gate/period, whereas E_s is unique first chain-entry mass. The full-chain factor B/D applies once to E_s; redispatch/internal stages do not retrigger it. Additional failed/partial V_s/Q enters only with proof it is absent from the full-chain factor, even if accepted mass is zero. Record stage acceptance and final completion F with original IDs; closure requires reconciled final W_close=0 for responsible waste and evidenced final fate for each chain, or a documented custody transfer carrying exact residual vectors and outstanding responsibility. Missing fate or unassigned residual stock prevents complete production. Outputs carry physical N_s/Q only, never a second treatment vector. | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |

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
| v_reference | retail_service | Require Q>0, original eligible handover and entitlement closure, exactly one final matching pair per e and at most one e per final pair. Replacement/free compensation remains in physical ledger and responsible burdens without extra Q. Reconcile parent tokens and physical children separately; held rejects are not waste removal. |
| v_resources | all inventory rows | Require complete source gates, fixed stage allocation and lifetime drivers, one owner per component, counted original vectors, actual waste stages and once-only normalization. Parent and child masses cannot both count. Missing data makes production incomplete, not zero or passing. |
| v_identity | all inventory rows | Complete official direct-read binding and bilingual identity checks before asserting verified flow identity; unbound methodology does not authorize fabricated UUIDs or complete TIDAS validation. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive footwear market-stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Completed data production for exact g and admitted stall route |
| excluded_use | Bare retail margin; entire CPC leaf; footwear lifetime equivalence; uncollected default dataset |
| required_metadata | g and material/left-right configuration; supplier/lot/original pair IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; pair counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, cohort reconciliation and uncertainty; no publication approval |
| update_trigger | Configuration, route, provider, gate, method, occurrence or lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route inclusion; no quantitative factor |
| unsd-62434 | official_guidance | UNSD CPC 3.0, subclass 62434; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62434 | Footwear goods groups and narrower scope |
| romford-shoes | handbook | Romford Market, John’s Shoes stall; https://www.romford-market.co.uk/johnsshoes.html | Actual stall footwear range; case only, no measured inventory or material specifications |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | Supports actual useful delivered-energy content allocation as an alternative for process heat; return enthalpy and all useful outputs required, no default efficiencies imported. This PCR fixes that existing separated energy-pool alternative and applies its share to the complete corresponding LCI vector as authored policy. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical relationships that can be established and used, then other relationship such as economic value when unavailable; actual price representativeness. Knowing a physical mechanism is not evidence of a usable allocation relationship. Full-LCI application and fixed branch choice are authored PCR policy. |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA Traffic Monitoring Guide2022 AppendixF §§F.1–F.3: actual axle-group/load counts, applicable pavement-specific LEF, observed/forecast traffic and lane/direction matching. No illustrative coefficient or universal axle exponent adopted. |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA 1997 Federal Highway Cost Allocation Study, Executive Summary, Allocation of 2000 Federal Highway Program Costs. Cost responsibility source supports capacity/load/distress distinction, not a direct environmental-LCI allocation standard; candidate PCR operationalization explicit. |

