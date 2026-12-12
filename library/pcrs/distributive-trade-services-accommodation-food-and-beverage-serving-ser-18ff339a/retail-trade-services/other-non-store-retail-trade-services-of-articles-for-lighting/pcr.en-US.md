---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-for-lighting
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires

## 1. Scope and Applicability

Reusable class methodology; apply every projected gate and collection rule. No observed retail quantity, compliance threshold or product life is inferred from a source case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-for-lighting |
| classification_refs | CPC 3.0 62443; narrower |
| covered_products | New complete mains-powered decorative luminaires for indoor domestic lighting, including table, pendant and wall configurations, delivered disconnected as finished goods at a market stall. A configuration g declares luminaire function, mounting form, actual material composition, rated voltage/frequency, connection, light-source technology and whether the supplied source/driver/shade are integral or replaceable. Cross-brand, cross-model and cross-size eligibility is intentional; no merchant, origin, style, socket, wattage or arbitrary dimension fixes eligibility. Complete means all components promised for that sold configuration, not a requirement that an independently sold bulb be included. |
| excluded_products | Exclude loose bulbs, separate parts, battery/solar-powered lamps, non-electric lighting, industrial/street/special-performance lighting, used/refurbished goods, rental and on-stall fabrication/rewiring. These need distinct energy/storage, component, safety or processing methods. Installed-use lighting and customer installation/travel/use/disposal are outside this retail service; retailer demonstration and responsible returns/waste remain inside. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. A roofed market stall is eligible. |
| representative_product | Complete mains-powered decorative luminaire across brands and declared g |
| production_route | Raw materials/components -> complete luminaire assembly -> supplier dispatch -> freight/storage -> stall demonstration/sale -> retained handover and responsible return/waste closure |
| market_state | New complete mains-powered luminaire, disconnected at handover; actual supplied components declared by g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires |
| How much | One fulfilled original delivery entitlement for complete luminaire g |
| How well | Complete, originally accepted, declared electrical configuration with recorded original acceptance criteria |
| How long or cycle | Closed original cohort through original entitlement and responsible waste completion |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g and material/electrical/component configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | Number of items | Item(s) | One Item(s) is one original entitlement fulfilled by a final qualified complete luminaire; Q under c_output is not physical dispatch, luminaire, refund or order count. |
| m_units | all inventory rows |  |  | Use c_normalize once; independently collect all native activities and actual net/gross mass. No fixed mass per unit or material density is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Supplier-dispatch luminaires carrying full upstream vectors |
| starting_condition_role | Goods-inclusive retail handoff |
| product_classification_scope | CPC3.0 62443 narrower |
| recursive_input_rule | Internal returns preserve original IDs and vectors; no repeated retail recursion |
| upstream_dataset_requirement | Exact g/gate/hash and fixed upstream stage contract; exact reviewed measurement records only when mass adjustment applies |
| disclosure | g and material/electrical/component configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New complete mains-powered decorative luminaires for indoor domestic lighting, including table, pendant and wall configurations, delivered disconnected as finished goods at a market stall. A configuration g declares luminaire function, mounting form, actual material composition, rated voltage/frequency, connection, light-source technology and whether the supplied source/driver/shade are integral or replaceable. Cross-brand, cross-model and cross-size eligibility is intentional; no merchant, origin, style, socket, wattage or arbitrary dimension fixes eligibility. Complete means all components promised for that sold configuration, not a requirement that an independently sold bulb be included. Exclude loose bulbs, separate parts, battery/solar-powered lamps, non-electric lighting, industrial/street/special-performance lighting, used/refurbished goods, rental and on-stall fabrication/rewiring. These need distinct energy/storage, component, safety or processing methods. Installed-use lighting and customer installation/travel/use/disposal are outside this retail service; retailer demonstration and responsible returns/waste remain inside. Exclude store, Internet/mail-order, vending and door-to-door transactions from this stall route. A roofed market stall is eligible. UNSD supports goods group 465 and market stalls. The Bath market original documents lighting sold by a market trader, not the electrical specifications or measured inventory of this prospective class. | unsd-624; unsd-62443; bath-shops; bath-market |
| reference_gate | retail_service | One Item(s) means one fulfilled original commercial entitlement e to one complete luminaire g, linked to exactly one final originally accepted unit p retained after that entitlement closes. Replacements fulfil the same e; extra free compensation units carry physical burdens but do not add Q. A refund alone cancels neither original acceptance nor physical retention. A final unit cannot fulfil two e; close an earlier returned/rejected entitlement unfulfilled before resale under a new e. Rejects, lost, unresolved or destroyed units cannot fulfil e. Record original completeness, declared electrical configuration, condition and agreed acceptance; do not impose invented compliance thresholds. Different functions, light outputs, lifetimes and configurations are not functionally equivalent merely because each is counted. |  |
| lighting | goods; electricity; handling; luminaire_waste; luminaire_chain | Record actual declared supply voltage/frequency, light-source chemistry, supplied driver/shade/bulb configuration and acceptance evidence per g without inventing thresholds. Meter demonstration electricity at the actual retail circuit with time-linked readings and traceable calibration; include standby/failed demonstrations and separate circuit users under pool. Do not estimate kWh from rated watts or infer functional equivalence from lumen/watt labels. Record sample/demo-unit ownership and fate: a later sale retains its accumulated burden; a permanently retained demonstration asset uses all-user lifetime demonstration-hours and full retirement true-up under capital, rather than charging both a sold-unit factor and full asset again. Source-contained bulbs/driver and separately removed parts have exclusive identity and burden. For breakage, record actual intact/broken condition, composition and contained hazardous substances from exact supplier evidence; no assumed mercury-free status. An exact receiver contract may accept an entire broken luminaire as one composite carrier; removed bulbs, glass fragments, electronics or released substances need individual state/medium-specific cards and methods before completeness, and retire the counted parent mass. Never count mercury or another contained substance as a second elementary release merely because the carrier contains it; require actual directional release evidence under occurrence. When stock is permanently designated as a demonstration asset, record one T transfer of its original goods and accumulated vector out of the sale-stock pool into K_demo; do not also charge P/Q times that same original factor to the sale cohort. Handling owns K_demo and apportions it using target demonstration-hours over all-user lifetime demonstration-hours under capital. A temporarily demonstrated unit that remains sale stock instead keeps its original vector and actual demonstration resources until its retained sale/transfer; it receives no second manufacture capital charge. If an asset is later sold, transfer its documented residual unallocated vector only, close and true-up its former capital ledger, and record its used state outside this new-goods scope. |  |
| gates | all inventory rows | Goods begin at raw-material extraction/cultivation and include actual glass/metal/polymer/electronic processing, lamp/driver manufacture, assembly, finishing, original supplied components and packaging, capital and transport through supplier dispatch. Retail begins at that dispatch and includes freight, off-stall storage, setup/display/demo/sale, payment, returns and responsible waste. Boundaries meet without gaps or overlap. Opening and transferred stocks retain original goods and accumulated vectors. Closed-cohort customer returns are internal movements, never new upstream purchases. Consumer use energy is excluded; retailer demonstration energy is included. The responsible-waste end gate is evidenced final fate with completed downstream resources; interim custody transfer does not shorten this boundary. |  |
| source_gate | source-linked cards | Admit a bounded goods/service source only with actual provider or owned-operation contract, configuration, entry/end gates, native output D>0, matching period full resource vector B and hash. B includes all setup/idle/failed activity, personnel, space, equipment manufacture/lifetime/maintenance/end-of-life, energy, water, actual materials/emissions and waste. Retain all-beneficiary drivers. Invoice value is not an activity model. Missing provider resources blocks completeness. A commissioned test, if actually needed, requires method/configuration/run-specific native output and full staff/instrument/space/energy/water/reagent/courier/residue accounting; never invent routine laboratory occurrence. D>0 is required only for a native rate factor. A genuinely zero-output responsible source retains its original component IDs and exact absolute vector, outside every positive-output rate numerator and with its named original causal cohort; no division, invented output or silent omission. Unknown owner or original Q remains absolute/incomplete. |  |
| ownership | all inventory rows | Freight owns vehicle/driver/fuel and exact road components; storage owns off-stall space and included utilities; stall-space owns pitch/shelter and included lighting/cleaning; handling owns labour and demonstration/display tools absent from stall-space. Payment owns its disjoint terminal/remote components. A supplied bulb/driver/shade inside the goods source is never purchased again as a separate input. An actual extra demonstration bulb or protective packing needs its own material/state card if not included in a verified service source; do not presume its occurrence. Electricity card owns separately metered retail demonstration and other retail electricity only where excluded from every service source. Original packaging belongs to goods; subsequent waste treatment has a single documented owner. Same-time independent assets may coexist; same physical component has only one owner. |  |
| occurrence | retail | Before closure audit actual utilities, packaging, demonstration consumables, cleaning substances and releases by site, g, state and exposure history. Claim measured occurrence or a bounded absence only from an existing independently reviewed same-scope original measurement/method record: retain exact method/version, object/material/condition applicability, directional species/medium, native unit, time/exposure basis, instruments/calibration, sampling/conditioning, detection or quantification bounds and uncertainty. Adopt a cumulative bound once per matching nonoverlapping exposure; integrate a rate over its declared time basis once, with no repeated area/time factor. Unknown exchange is not zero. Stock/meter/ownership records can establish absence of a purchased activity but cannot establish absence of opposing material releases merely from unchanged net mass. No new experiment or routine laboratory occurrence is presumed. If these records are unavailable, condition-specific occurrence remains incomplete until an exact reviewed method is admitted. Actual extra material, waste, emission or damaged/incomplete/component movement requires its own state-specific atomic card and protocol before complete data production. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires | required | scope_gate | foreground | retail_service |

### Process: Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires (`retail`)

#### Inputs

##### Product flows

###### New complete mains-powered decorative luminaire of g (`goods`)

Physical supplier receipts P/Q; one counted item is one complete luminaire with original packaging source included. Require actual g-specific upstream source under gates/upstream.

- Selected flow: New complete mains-powered decorative luminaire of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: P / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Carried-over complete luminaires stock of g (`opening`)

Opening stock O/Q with original accumulated vector receipts; no new production factor. Damaged stock uses its actual recorded state and lineage, not this intact-stock card.

- Selected flow: Carried-over complete luminaires stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: O / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Externally transferred-in complete luminaires stock of g (`incoming`)

Externally transferred complete luminaires I/Q carry each original-ID goods and accumulated vectors, not new manufacture and not within-cohort customer returns. Damaged or incomplete-unit incoming stock needs state-specific cards before completeness.

- Selected flow: Externally transferred-in complete luminaires stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: I / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Road freight carriage of luminaires consignments (`freight`)

Actual closed-tour payload activity A_target/Q under c_road, including returns; verified vector factor owns vehicle/driver/fuel and all empty/failed legs.

- Selected flow: Road freight carriage of luminaires consignments
- Flow property / unit: Transport performance / tkm
- Amount rule: A_target / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources: 

###### Off-stall luminaires storage space service (`storage`)

Actual occupied area-hours/Q at named storage gate, with bounded resource source, separate from stall.

- Selected flow: Off-stall luminaires storage space service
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

###### Luminaire demonstration and retail handling labour service (`handling`)

Responsible person-hours/Q for inspection, configuration verification, demonstration, display, sale and claims, with source-owned tools as specified by ownership.

- Selected flow: Luminaire demonstration and retail handling labour service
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

K_bag/Q is first-consumption original-ID net-mass equivalent under disjoint c_bag sets, including unused scrap/loss. Original stock retains original factors; reuse does not repeat manufacture. Physical mass changes and actual waste are separate; nonoccurrence needs evidence.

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

###### Treatment-chain service for discarded complete luminaires (`luminaire_chain`)

One verified exact composite luminaires chain per unique first-entry kg/Q; composition/configuration and receiver contract fixed. Preserve partial/failed resources under c_waste; do not mechanically split a verified complete luminaire carrier.

- Selected flow: Treatment-chain service for discarded complete luminaires
- Flow property / unit: Mass / kg
- Amount rule: E_luminaire / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Treatment-chain service for discarded paperboard (`board_chain`)

Removed luminaire-box paperboard unique first-entry kg/Q with exact receiver chain; separate from luminaire treatment.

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

###### Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires (`retail_service`)


One fulfilled original entitlement to one final accepted retained complete luminaire of g under reference_gate/c_output. Replacement and free compensation movements remain in G/R and all burdens without extra Q.

- Selected flow: Goods-inclusive market-stall retail of new complete mains-powered decorative luminaires
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Closing complete luminaires stock of g (`carry`)

C/Q with its exact original and accumulated vectors; closing stock is not Q and is disjoint from other transfers.

- Selected flow: Closing complete luminaires stock of g
- Flow property / unit: Number of items / Item(s)
- Amount rule: C / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: 

###### Transferred complete luminaires stock of g (`transfer`)

T/Q of other outgoing intact units, excluding closing C and customer G; retain original vectors. Actual damaged/component transfers require state-specific cards before completeness.

- Selected flow: Transferred complete luminaires stock of g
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

###### Discarded complete decorative luminaire (`luminaire_waste`)


N_luminaire is net external handoff of actual discarded complete luminaires (intact or damaged, actual state/composition recorded), measured gross dispatch minus same-gate receiver returns. Generation J_luminaire is separate, never reduced by returns. No treatment vector on the physical waste output.

- Selected flow: Discarded complete decorative luminaire
- Flow property / unit: Mass / kg
- Amount rule: N_luminaire / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded paperboard luminaire box (`board_waste`)


N_board is net external handoff of removed paperboard luminaire boxes, gross dispatch minus same-gate receiver returns. Retained customer packaging is outside this waste; parent/child masses are disjoint. Generation J_board is separately recorded.

- Selected flow: Discarded paperboard luminaire box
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
| goods_vector | goods; opening; incoming; carry; transfer | Use original luminaire and actual component IDs with source-specific vectors. V_service=V_opening+V_purchased+V_incoming+V_incurred-sum V_outgoing. External incoming transfers retain inherited goods/accumulated vectors; internal customer returns do not create V_incoming. Outgoing is one disjoint union C union T ONLY of recoverable identified sale stock/assets or components with matched receiver acceptance and exact vector receipts, including retained closing stock; customer fulfilment/free compensation, irrecoverable losses, rejects and destructive samples are not outgoing burden credits. V_outgoing contains each original manufacture vector, inherited historical resource vector and its actually attributable current resource vector once; current service components are assembled before this single removal. A source already net of these exact C/T vectors must retain its carry receipts unchanged, or reconstruct its pre-export source before subtracting once; never deduct a carry on both component and assembled vectors. Compensation and failed-sale consumption remain service burdens. Separating a luminaire retires the parent token, not its physical material or burden. Trace each child to its original constituent manufacture/inherited vector; component BOM mass alone is not its resource burden. Remaining common original-parent vectors use this PCR upstream/physical_source_basis/economic_source_pool branch only when actually applicable to that original stage and supported by original-period evidence; no later invented component-allocation contract. Assign newly incurred separation work directly, or use pool on measured same-component separation work. Preserve sum_child V plus any explicitly retained parent responsibility equal to the original parent vector plus actual new resources, never parent-plus-child copies. Where original allocation evidence is missing, retain named parent-lineage responsibility and joint uncertainty; a whole parent vector may move once only with the genuine same-parent child group received jointly under one matched receipt. Do not invent joint reception, copy the entire vector to each child, assume receiver burden zero or deduct an unsupported donor credit. An unresolved split/transfer instance remains incomplete, not a new PCR research requirement. V_incurred is exactly the other owned inputs, not an additional exchange. No avoided-production/recycling credit. | ghg-product-2011 |
| upstream | goods | Directly subdivide actual material/electronic manufacturing and assembly stages by metered inputs first. Choose the fixed key separately by actual resource component. Useful complete-unit count among identical completed g units is admitted only where the actual component demand is independently shown proportional to those equal-function units at the same state/process gate. Actual processing-machine minutes across configurations are a capacity/occupancy key, and may represent a particular operating component only with independent mechanistic/controlled evidence of usable causal intensity for the actual configurations/cycles. Neither the same g label nor occupied time proves equal electrical, thermal, material or other component demand. Directly meter/subdivide unequal-intensity components first; otherwise use uniquely usable actual physical demand under physical_source_basis, with actual material/loading/state/temperature/cycle, complete base/idle/loss/storage coverage and independent validation. For heat/energy include actual sensible/latent/phase needs where applicable, never an assumed equal heat per machine-minute. A same-state/common-gate useful-output mass key requires comparable same material functions and a component actually governed by conserved common-material throughput or independently evidenced equal component intensity; same material alone is insufficient. Exclude separately owned water/solvent from that material denominator. Nonqualifying components use physical_source_basis or only intrinsically unusable whole-pool economic_source_pool; obtainable missing component evidence stays missing_field_evidence. Every admitted branch includes useful finished stock and retains setup/idle/failure responsibility. These are bounded candidate stage conventions, not a claim that arbitrary unlike outputs have equal causality. undefined R=B-sum_all Direct_j; X_j=Direct_j+R*d_j/sum_all useful d_j using that fixed count/time/mass key. Product-specific direct work outside the joint mechanism does not remove its product from the joint denominator. R=0 needs no division; positive R with missing/zero valid denominator remains absolute/incomplete. Waste gets no denominator share and its generating stage owns treatment. For mining/metallurgical, chemical, different-material, heat/power and other unlike-function residual outputs use physical_source_basis only with usable uniquely identified actual physical contributions; do not sum unlike native units or treat a total process law alone as output contributions. If those physical relationships intrinsically cannot be established OR USED for the whole residual pool, use the already fixed whole-pool economic_source_pool. Obtainable missing measurement/output/stock/price/validation evidence is a field-evidence gap, never an economic switch; the unresolved branch is allocation_basis_unresolved with exact evidence. Source mass dry/composition adjustment requires existing independently reviewed exact material/state selective-analyte method/version, sampling estimator, conditioning, native basis, calibration and uncertainty, without inventing a test/default. All branches carry original WIP/opening vectors and reconcile actual useful production, actual dispatch, finished closing stock, other transfers and responsible losses by original lot/component. Only V_actual_dispatch divides matching actual native D_dispatch at the same gate; never full production/smaller dispatch, inherited-stock reallocation or loss export credit. Raw B is complete owned source before direct subtraction; an evidenced already-residual R keeps original subtraction/beneficiary receipts unchanged, or reconstruct B before one subtraction. An exact complete already-allocated output vector retains original scope/version/stock lineage with no new share. | ghg-product-2011 |
| capital | freight; storage; stall; handling; payment | For each physically distinct component c allocate its full manufacture/end-of-life vector K_c over total actual all-beneficiary lifetime use L_c, not available capacity. Before end of life use a documented evidence-based total-lifetime estimate including observed and forecast remaining use; record uncertainty, update each period and true-up cumulative shares at retirement so sum_j allocated K_cj=K_c. Do not amortize unused capacity away: full K_c and all idle/setup operating resources are distributed among actual beneficiaries by the fixed driver. Zero lifetime use assigns the full vector directly to the responsible service cohort. Drivers: vehicle lifetime all-user vehicle-km including empty km (freight alone owns vehicle capital, driver, fuel and maintenance); building/shelter/floor lifetime all-user occupied m2*h; each demonstration stand/table/rack/terminal lifetime all-user occupied asset-h. A whole server including its internal parts uses measured all-user active CPU core-h; each distinct network router/switch uses measured all-user transmitted bytes; a distinct storage appliance uses measured all-user stored byte-h; a separately owned rack/facility uses occupied rack-position-h. These are separate component denominators, never summed across unlike units; whole-server and its included parts cannot both enter. For each component period use the same component-specific all-beneficiary driver to allocate full operating, idle/setup and maintenance vectors after direct assignments under pool. Link actual target event/processing intervals to each component driver before homogeneous event-pool aggregation; unexplained or unavailable drivers block source admission. Road infrastructure is a distinct freight-owned component for each actual travelled segment and lane allocation, including loaded and empty travel. Require a segment-specific original source contract with construction/end-of-life vector K_road, actual segment length and included layers/structures, service life and all-user lifetime vehicle-km L_road (all vehicle classes, not target-only traffic). Here target_vehicle_km and target equivalent-axle-km mean the complete tour vehicle use on the segment before any consignment allocation, not cargo tkm or a preallocated consignment share. Allocate K_road*target_vehicle_km/L_road, using observed traffic plus documented remaining-life forecasts and retirement true-up under this capital rule, with full unused capacity retained. Period maintenance/rehabilitation follows road_components with actual engineering component/cause separation and applicable load-response or nonload service drivers, not an unspecified future method contract. Road vectors enter the closed tour once before cargo allocation; missing original road inventory, actual component/load data or all-user coverage remains incomplete. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| road_components | freight | Keep actual segment construction/end-of-life capital, matching full service-life all-user vehicle-km and target segment vehicle-km as the existing candidate common-road-service allocation convention, with justified remaining-life forecasts/uncertainty/true-up; this is not a universal axle-damage law. Bridges/tunnels actually used and excluded elsewhere remain in the owned numerator. For period maintenance/rehabilitation first separate actual engineering work/cause/component inventories and directly attributable work. Load-related pavement/structural components use the independently evidenced applicable segment pavement/distress/structural load-response or axle-equivalence model, calibrated actual vehicle-plus-payload axle loads/groups and passes, the same segment/lane/direction/period and full all-user class/load spectrum. For an admitted ESAL model the driver is sum_axle_groups(actual passes*applicable LEF*travelled segment km); each LEF must match actual axle group, pavement type/thickness or structural number and terminal serviceability/validity domain, never a universal exponent/example factor. Non-load/weather/common-service maintenance uses all-user actual same-segment vehicle-km as a declared candidate service convention. The actual load/nonload inventory separation must come from engineering work/cause records or an independently supported physical component model, not a modeller-selected percentage of total cost/resource B. Reconcile separate component vectors to complete road responsibility, then target vehicle resources join the closed tour once before consignment pool/c_road attribution. Unknown component split, load model/data, user coverage or original gates remains incomplete with named absolute responsibility; do not omit road or reclassify an unknown load component as nonload. FHWA HCAS supports the load/capacity/distress distinction and TMG supports actual axle/LEF observations; neither establishes this full-LCI convention or validates an actual road model. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | stock and accepted output | Primary foreground record | original luminaire/component IDs; g/material/light-source/driver/rated voltage-frequency/connection/lot; O/P/I/G/R/C/T/retired; count and net/gross kg; original entitlement e/unit p/acceptance/closure; replacement/compensation; refunds versus physical returns; original vectors; state/location; actual component separation/movement; directional material exchanges; inherited_original_and_historical_vectors; current_component_vectors; matched_C_T_receipts; carry_applied_status; child_constituent_lineage; parent_remaining_responsibility; actual_joint_reception | Stock keeper scans each original ID and verifies declared complete configuration, condition and original acceptance evidence, weighing unpacked luminaires and gross consignments independently on calibrated scales. Link signed handover/physical return to e and original ID; record refunds separately. Apply c_output/c_stock/c_vector at each event without duplicating parent/component burdens. Held rejects remain stock in actual state. External incoming requires original-vector custody receipt. Verify goods_vector lineage, one current carry and actual component receiver scope. | Item(s); kg | Every receipt/dispatch/return/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_sources | retail | source boundaries and capital | Primary foreground record | provider/contract/g/gates/hash; B/D/unit; direct/residual drivers; all beneficiaries; component IDs; actual/forecast lifetime use/maintenance/retirement true-up; fixed stage allocation contract; remote component event-driver links; exact mass/composition method/review/hash when applicable; source_mode; complete_Full_all; partial_direct_vectors; independently_measured_same_component_total_covered_remaining_demand; all_beneficiary_IDs; target_membership; actual_target_X; carry_applied_status; preexport_or_alreadynet_receipts; original_period_versions; child_original_constituent_vectors; common_parent_remaining_vectors; actual_separation_work; actual_joint_group_receiver_receipt; actual_resource_component_ID; equal_function_count_causality; capacity_vs_energy_function; actual_material_loading_state_temperature_cycle; independent_component_demand_or_equal_intensity; sensible_latent_phase_storage_loss_base_terms; comparable_material_functions; conserved_common_material_throughput; matched_covered_remaining_physical_demand | Model owner verifies original supplier resource numerator/native denominator and every component gate under source_gate, upstream and capital; checks all-user lifetime, full capital conservation and unused-capacity allocation. Mass adjustment uses only the original reviewed records required by upstream; no presumed testing activity. Execute pool/goods_vector and fixed upstream branches with original evidence; do not commission a new allocation contract for missing instance records. Audit upstream component applicability before count/time/mass sharing; labels/occupancy alone do not establish energy or material causality and missing actual evidence does not select economics. | native source units | Every provider/configuration/source-period change | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_upstream | retail | goods | Upstream source branch/stock originals | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | Source engineer and custodian record every actual common stage, useful-output function/state, original vector, fixed upstream branch and primary physical evidence or intrinsic unusability; measure all actual useful output counts, processing time or same-material mass as applicable and applicable moisture and same-year gate values for economic_source_pool, all direct components and original WIP/finished/actual dispatch vectors. Reconcile all output resources and supplier/receiver receipts; missing usable inputs remain field gaps, not future method selection. | actual output/component native units; kg; kg dry matter; currency/native output | Each source/stage change and period/stock closure | Complete original production cohorts and stocks | Actual supplier stages and all useful recipients | per reference flow | Primary equations/calibration, full-output/vector/stock and quantity/value closure |
| cp_freight | retail | road carriage | Primary foreground record | tour/vehicle/consignment/leg IDs; start/end; gross payload kg; loaded/empty km; fuel/resources; direct allocations; all beneficiary tkm; road segment/lane IDs and actual vehicle-km including empty travel; road construction source/hash/included components/lifetime; all-class lifetime traffic and remaining-use forecast; maintenance work/period vector; reviewed axle-equivalence method/units/coefficients; measured axle loads and target/all-user equivalent-axle-km; road ownership and inclusion flags; source_mode; complete_Full_all; partial_direct_vectors; matching_covered_remaining_tkm; engineering_work_cause_component_vectors; load_nonload_separation_evidence; actual_alluser_axle_group_load_passes; LEF_domain_and_validation | Logistics owner matches calibrated gross weighing to signed consignment, GPS/odometer and source B. Define closed tour before allocation and retain every return/failed/empty leg. Execute c_road; freight mass includes carried packaging, unlike luminaire net mass. Logistics owner links GPS/odometer segment passage to actual road-provider original inventory and all-user traffic records. Verify lifetime driver/forecast and period maintenance method before road-source admission; retain calibrated axle-weight records or exact validated original load records, same-method all-user denominator and full uncertainty. Reconcile road component IDs against the carriage/vehicle source boundary; add each excluded road vector to tour B once, preserve already included vectors, and mark missing road evidence incomplete rather than zero. Apply road_components and pool before target normalization; do not derive road resource fractions from cost shares. | kg; km; tkm; vehicle-km; equivalent-axle-km | Every leg and consignment | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_activity | retail | space, labour, power and payment | Primary foreground record | site/component; occupied m2; start/end h; staff minutes; asset hours; meter kWh; typed authorization/capture/refund/failure IDs/counts; remote B/n; H_pay; V_terminal; component-driver-attributed B_e; n_e; V_remote; whole V_payment/H_pay; absolute zero-hour vectors ; demo-unit ID/asset-or-stock owner/fate; demo circuit/standby/failure/other users; calibrated boundary meter timestamps; all_component_beneficiary_IDs; target_membership; exact_target_X; matched_covered_remaining_component_demand; source_mode; preexport_or_alreadynet_receipts; zero_activity_owner; original_cohort_Q | Operations owner logs all setup/idle/clearing/claims time and measured areas, with calibrated meter boundary readings. Payment owner obtains same-type event resource pools and counts; no fee substitution. Resolve component ownership before pool/c_services and retain positive absence evidence for conditional power/payment. Construct the whole payment source for exactly the same H_pay cohort as the card; include remote vectors once and retain absolute vectors when H_pay=0. Retain full component idle/setup resources and separate physical driver records before event aggregation. Apply lighting to measured demonstration energy without nameplate substitution; reconcile exclusive demo-asset lifetime versus later sale attribution. Payment uses actual target components under c_services; B_e/n_e is diagnostic only. | m2*h; h; kWh | Every shift and event; meter at boundaries | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_packing | retail | merchant bag | Primary foreground record | bag ID/material/lot/source/condition; original unused measured gross kg/tare kg/net k_j; O_unused/P_new/I_unused/C_unused/T_unused original-ID sets and mass equivalents; earliest U/F/S event/time; reuse/physical return/actual scrap IDs; consumer-retained IDs; original inherited vectors; current physical mass and directional additions/losses; calibrated scale/container ID | Stall stock owner weighs each identified kraft bag on a calibrated scale at its first entry into unused stock, retaining that original net mass k_j; before first withdrawal independently verify current mass and condition without overwriting original k_j: gross is bag plus weighing container; tare is the separately weighed empty same container at matching condition; k_j=gross-tare. A direct bag weighing with a zeroed pan records tare=0 explicitly; never call the bag itself tare. Record actual conditioning/state, resolution and uncertainty without default dry-mass correction. Scan every receipt, first use, reuse, scrap/loss, transfer and closure; reconcile the disjoint c_bag ID sets and original vectors, plus separate actual physical-mass/waste records. Later discard after use creates waste, not another K_bag. Verify exact uncoated kraft identity; other materials require their own card. Opening and externally incoming unused stocks must carry original weighing/state/vector receipts; missing originals remain incomplete, and current reweighing cannot fabricate the original manufacturing basis. | kg | At each bag first unused-stock entry and before first withdrawal; every receipt/use/reuse/return/scrap/transfer/closure | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |
| cp_waste | retail | waste generation and service-chain entry | Primary foreground record | waste/parent/child IDs; composition/state; generation J; first entry E; gross dispatch/receiver returns; stage acceptance/completion; W_open/W_close; kg; treatment B/D; external transferred-in I; transformation T_in/T_out; parent retirement vs child mass; directional M_in/M_out species/medium/method/bounds; net handoff N; final residual responsibility ; light-source/driver/shade composition and contained-substance evidence; complete broken-carrier acceptance; removed components/fragments/actual releases | Waste owner separately weighs complete luminaire waste, removed paperboard and kraft paper on calibrated scale and reconciles receiver records and contract stage gates. Retire parent counted mass before separated child masses enter. Verified bounded composite luminaires need no artificial splitting. Retain failed/partial treatment resources even at zero acceptance; execute c_waste. Weigh each actual transformation/inward transfer separately and reconcile the full c_waste equation, with no token retirement treated as physical mass disappearance. Use exact existing reviewed condition-specific external-exchange records under occurrence; unknown exchange blocks completion. Report net handoff output N separately from J and E. Custody transfer closes only the interim physical ledger and preserves residual vectors/responsibility; complete the chain and result only with all final-fate and downstream-resource evidence. No unexplained closing stock. Apply lighting to exclusive composite-luminaire versus removed bulb/glass/electronics mass and actual releases; do not infer emissions from contained substance mass. | kg | Every generation/dispatch/return/acceptance/completion | Entire original cohort, claims and responsible waste closure | Named actual sites/providers and g | per reference flow | Named owner; signed/calibrated raw records and source hashes; independent reconciliation, uncertainty and occurrence/absence evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q=sum 1 over fulfilled original entitlement IDs e linked to one finally accepted retained complete luminaire p; Q>0. Replacements and free compensation retain all burdens and gross movement IDs without extra e. A genuinely separate new purchase requires a distinct final unit; refund alone changes neither physical R nor fulfilment. Record non-Q compensation outputs in the physical ledger. Qualified Q comes from cp_stock; the reference card is fixed at1 Item(s) using collected Q/Q=1 for Q>0, while other card amounts are calculated from collected totals. | entitlement_IDs; final_luminaire_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; luminaire_waste | For each complete-unit parent ID reconcile O+P+I+R=G+C+T+retired; I is external stock, G/R are gross customer movements including replacements/compensation. A held reject remains C in actual state, not automatic loss. Retirement marks actual removal to waste/loss or separation, with destination evidence; it is not another physical outflow after the child transfer. When separated, reconcile each actual component count and measured mass independently, recording T_in/T_out and external material additions/releases; the same physical material cannot remain on the parent ledger. Complete-stock cards admit only intact complete declared g; damaged/incomplete stock, separate components require actual state-specific cards and original vector lineage before completeness. Retiring a token creates neither goods manufacture nor Q; on-stall reassembly/manufacture is excluded by scope_gate. Reconcile net luminaire mass separately from packaging and freight gross mass; unknown movements or external exchanges remain incomplete. | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_vector | goods; opening; incoming; carry; transfer | V_service=V_opening+V_purchased+V_incoming+V_incurred-sum V_outgoing; outgoing is C union T once under goods_vector. V_incoming retains transferred original vectors; replacement and compensation goods stay in V_service without extra Q. V_incurred consists of the other owned input vectors and is not added again. Result=V_service/Q. Physical P/Q, O/Q and I/Q use their own source-specific vector factors and exact outgoing receipts; never charge the vector result a second time. | V_opening; V_purchased; V_incoming; V_incurred; V_outgoing; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | Collect native activities A_i independently (units, h, m2*h, kWh, tkm or kg); a_i=A_i/Q is the card activity. Let V_i denote the attributable resource vector after pool allocation. For an exact source with native D_i>0 and matching resource B_i, V_i=A_i*(B_i/D_i) only if B_i/D_i is already the exact applicable factor; otherwise allocate component vectors first and use V_i/A_i for A_i>0. Already-attributed V_i contributes V_i/Q directly and is never multiplied by B_i/D_i again. Retain responsible V_i/Q when A_i=0. Card native totals are P,O,I,C,T units; A_target tkm; A_storage,A_stall m2*h; H_handling,H_pay h; E_electricity kWh; K_bag kg; E_luminaire,E_board,E_paper unique first-entry kg; N_luminaire,N_board,N_paper net external waste handoff kg. Q is fulfilled original entitlements. Convert g/1000 to kg, minutes/60 to h, kg*km/1000 to tkm; any required unit-to-kg factor must use actual matched net kg and unit count, never a default weight. | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum actual payload_kg*loaded_km/1000. Fix the closed tour and all beneficiaries before attribution. Add each actual road_components construction/maintenance vector to the complete vehicle/driver/fuel/capital B once, including all loaded/empty/idle/failed legs. Apply pool separately to each exact component, pairing complete/partial direct vectors with the actual same-component covered and remaining cargo tkm demand; no full-demand residual share after direct subtraction. Direct work in another component removes no tkm here. The card A_target remains the independently measured full native cargo tkm, never the remaining driver or a resource vector. For A_target>0 use exact V_target/A_target times A_target/Q once; retain responsible positive zero-activity vectors absolutely. Already-residual/already-target sources preserve their original receipts without another subtraction/share. Road drivers use whole-vehicle segment km or applicable load drivers before consignment allocation, never cargo tkm denominators at the road gate; road-inclusive sources get no second road charge. Missing component/road/user evidence remains incomplete. | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; complete_Full_all; partial_direct_vectors; matching_covered_remaining_tkm; road_component_cause_models | A_target/Q and V_target/Q | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_services | storage; stall; handling; payment; electricity | A_storage and A_stall=sum occupied_m2*hours at separate gates; H_handling=sum person_hours; E_electricity is nonoverlapping attributable meter kWh; H_pay=sum occupied terminal hours for the exact target cohort. For each disjoint terminal/remote component retain the exact source/version/gate/period, all actual beneficiary event/run IDs and target membership. Apply capital then pool using each component fixed physical driver and matching complete/partial covered demand; assemble V_remote from the actual target X_j only, never target_count_e*(B_e/n_e). Provider event means B_e/n_e and counts are reconciliation diagnostics, including apparently homogeneous event labels, not target resource factors. Different physical drivers are never added; each component appears once. V_payment=V_terminal+V_remote. Apply goods_vector current-resource carry once after assembling target components, with exact pre-export versus already-net receipts. For exact target H_pay>0 use f_payment=V_payment/H_pay, then f_payment*(H_pay/Q)=V_payment/Q once; an absolute vector is an exclusive equivalent, never an addition. H_pay=0 retains responsible V_payment/Q with original causal cohort and no invented hours; unknown owner/Q or missing component evidence remains absolute/incomplete. Full component idle/setup/failure and lifetime resources remain assigned. | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; all_component_beneficiary_IDs; target_membership; actual_target_X; matching_covered_remaining_demand; carry_applied_status; exact_outgoing_vectors; original_cohort_Q; exclusive_path | native_activities/Q and V_payment/Q |  |
| c_waste | luminaire_waste; board_waste; paper_waste; luminaire_chain; board_chain; paper_chain | For each physical stream s measure W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s. J is newly generated waste from goods, I is external transferred waste with inherited vectors, T_in/T_out are actual within-boundary transformation or separation transfers, and M_in/M_out are independently measured or exact-method bounded directional external mass exchanges with named species/medium and owner under occurrence; unknown terms are not zero. Parent retirement is a token event: if actual separation occurs, transfer parent mass once through T_out to nonoverlapping child T_in, never add child mass again to J. A verified complete luminaire carrier needs no mechanical separation. Waste output cards are net external handoff N_s=gross_dispatch_s-receiver_returns_s, not generation J_s; returns never subtract from J. N includes actual repeated movements netted at the same handoff gate/period, whereas E_s is unique first chain-entry mass. The full-chain factor B/D applies once to E_s; redispatch/internal stages do not retrigger it. Additional failed/partial V_s/Q enters only with proof it is absent from the full-chain factor, even if accepted mass is zero. Record stage acceptance and final completion F with original IDs. Interim physical custody or stock closure may use a documented transfer carrying exact residual vectors and outstanding responsibility; that transfer never establishes completion of the whole treatment chain or the full retail result. Final result completion requires evidenced final fate and all downstream resource vectors for every responsible chain, reconciled final responsible W_close=0 and no outstanding unassigned responsibility. Preserve linked provider stages and charge each component once; missing final-fate evidence/resources remains explicit candidate incompleteness even after physical custody passes. Outputs carry physical N_s/Q only, never a second treatment vector. | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |
| c_bag | bag; paper_waste; paper_chain | For each original never-used bag ID j record its original unused net mass k_j in kg and its original supplier/lot burden vector. Use mutually exclusive first-consumption IDs: first customer-retained use U, first service use F (including failed-sale/display use), and unused scrap/loss S; a bag appears in only its earliest qualifying set. K_bag=sum_j k_j over U union F union S. Equivalently K_bag=O_unused+P_new+I_unused-C_unused-T_unused, all terms in those original-ID net-mass equivalents; O is never-used opening stock, P new receipts, I externally transferred never-used stock, C still-unused closing stock and T unused outward transfers. Incoming O/P/I ID sets are mutually exclusive within the incoming side; outgoing C/T ID sets are mutually exclusive within the outgoing side. The same original ID may legitimately occur on both sides. Record actual custody movements separately: first use followed by scrap is F only for K_bag and later waste J once, never both F and S. A reused/returned bag preserves its original first-consumption ID and does not enter P_new/I_unused or trigger another manufacture charge. Previously used outside bags with unresolved inherited burdens require actual state-specific custody/source records and a separate card before completeness, never a new-bag factor. Original unused opening/incoming bags use their original source vectors, not a second new-production event. Sum source-specific consumed vectors over the same original IDs, divide by Q once, and never multiply a blended mass by a mismatched new-bag factor. Record changing physical bag mass separately from original-mass-equivalent K_bag: moisture, contamination or damage cannot create a second bag or silently revise its original manufacture burden. Measure actual waste handoff kg separately under c_waste. Supplier-original product packing stays in goods; this card concerns only merchant-added kraft bags. Consumer-retained bags are outside retail waste until actually returned into responsible waste custody. | original_bag_IDs; k_j; O_unused; P_new; I_unused; C_unused; T_unused; U; F; S; source_vectors; Q; cp_packing | K_bag and consumed_bag_vectors/Q |  |
| economic_source_pool | All physically inseparable residual useful source outputs | Use only upstream physical_allocation_unusable, never an obtainable missing record. Fix the common actual production gate/period, all useful outputs, functions/native units, direct components and beneficiaries before outcomes. R_k=B_k-sum_all D_ik; each product i value v_i=sum_l q_il*p_il, with measured same-gate useful lot quantities including useful stocks and evidenced nonnegative comparable net gate prices in common currency/base date, quantity-weighted over the matched complete production year. Derive gate values from actual independent contracts or comparable same-product/condition markets after measured downstream cost removal; reject arbitrary related-party/brand effects or retail luminaire prices for material/energy coproducts. Apply the same valuation to sold/transferred/unsold useful outputs. X_ik=D_ik+R_k*v_i/sum_all v, all useful products participate in the entire residual pool. No mixed physical/economic recipient weights, disposal-fee value, useful output relabelled waste, zero-value default or substitution credit. R=0 needs no division; positive R with missing/nonpositive sum value is absolute/incomplete, negative quantities/residual require correction. Direct post-separation work keeps its product in the joint denominator. Require sum_all X=B, exact native quantities, same-gate values and original-stock/actual-dispatch closure under upstream; original-period quantity/price/resource corrections update all same-original sold/held beneficiaries. Report actual annual gate-price min/max sensitivity for the same complete useful-output set; sensitivity cannot select another lower base method. This full-vector policy implements GHG physical-then-economic reasoning, not universal causal proof. An independently evidenced true zero gate value useful output remains explicitly in the full output set with v_i=0 and weight zero when the overall denominator is positive; never invent a positive price or delete the output. Missing/unreliable value is not true zero. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | goods upstream source pools | After the fixed upstream count/time/same-material mass branches and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use pool complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | No concrete flow UUID is claimed. Reference Number of items and Units of items support are verified from retained official direct records; historical state100 is not a fresh remote-state claim. Before binding each actual flow obtain official direct response plus hash-bound receipt; verify exact object/state/configuration, direction/type, reference property/unit and elementary compartment if any. Match official Chinese names where supplied. Search hits or historical approvals do not bind identity. Until completed, all concrete card and reference-product flow identities remain explicitly unverified. | Official raw response and receipt, or unverified per-instance completion list |
| q_measure | all protocols | Retain named accountable recorder, calibrated instrument range/resolution, raw records, repeats and independent reconciliation. Propagate count/mass/time/source uncertainty and correlated allocation denominators to result; no invented tolerance. Reconcile discrepancies against actual measurement uncertainty, never force residuals to zero. | Signed logs, calibration, uncertainty and reconciliation records |
| q_complete | all sources | Cover full original cohort and responsible claims/waste closure, including setup/idle/failures. Record site/time/configuration fit, source hashes, allocation method contract and positive occurrence/absence evidence. Missing resources, upstream allocation, identity or actual releases stay explicit; candidate methodology is not a complete measured dataset. Physical custody handoff is interim progress evidence only; it cannot replace final fate and downstream resources for every responsible chain. Missing evidence keeps the result incomplete. | Source and component ownership matrix; completeness register |

## 9. Validation Rules

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | Require actual stall transactions and g in scope_gate. Source case is evidence of an admitted route only. |
| v_reference | retail_service | Require Q>0, original eligible handover and entitlement closure, exactly one final complete luminaire per e and at most one e per final unit. Replacement/free compensation remains in physical ledger and responsible burdens without extra Q. Reconcile parent tokens and physical children separately; held rejects are not waste removal. |
| v_resources | all inventory rows | Require complete source gates, fixed stage allocation and lifetime drivers, one owner per component, counted original vectors, actual waste stages and once-only normalization. Parent and child masses cannot both count. Missing data makes production incomplete, not zero or passing. |
| v_identity | all inventory rows | Complete official direct-read binding and bilingual identity checks before asserting verified flow identity; unbound methodology does not authorize fabricated UUIDs or complete TIDAS validation. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive luminaires market-stall retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Completed data production for exact g and admitted stall route |
| excluded_use | Bare retail margin; entire CPC leaf; luminaires lifetime equivalence; uncollected default dataset |
| required_metadata | g and material/electrical/component configuration; supplier/lot/original unit IDs; actual market-stall route, sites, owners and cohort period; acceptance and original entitlement closure; gross dispatch/physical returns/refunds separately; unit counts and measured net/gross masses; upstream gates and fixed stage allocation; all component owners and lifetime drivers; source contracts/hashes; actual waste chain stages; identity and uncertainty |
| required_quality_disclosure | Unbound identities, incomplete sources, cohort reconciliation and uncertainty; no publication approval |
| update_trigger | Configuration, route, provider, gate, method, occurrence or lifetime evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market-stall route inclusion; no quantitative factor |
| unsd-62443 | official_guidance | UNSD CPC 3.0, subclass 62443; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62443 | Goods group 465 and narrower luminaire class; no quantity factor |
| bath-shops | handbook | Bath Guildhall Market, trader directory; https://www.bathguildhallmarket.co.uk/shops.html | Original case of lighting sold by market trader; no electrical specification or measured quantities for this class |
| bath-market | handbook | Bath Guildhall Market; https://www.bathguildhallmarket.co.uk/ | Original identifies market stallholders; no measured factor |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Allocation/subdivision/usable-physical then economic hierarchy; fixed count/time/same-material conventions and whole-inventory implementation are candidate PCR policy, not universal physical causality, GHG endorsement or actual source validation. |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | Base capacity versus load increments and maintenance/rehabilitation distress contribution; primary cost-responsibility guidance, not a full-LCI standard. Actual component engineering separation and nonload vehicle-km full-inventory policy are explicit candidate requirements here, no cost-share-to-resource conversion. |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | Actual axle groups/load spectra/WIM and domain-matched ESAL/LEF inputs; load contains vehicle and cargo, same lane/direction coverage. No table example, universal power exponent or unvalidated pavement model adopted. |
