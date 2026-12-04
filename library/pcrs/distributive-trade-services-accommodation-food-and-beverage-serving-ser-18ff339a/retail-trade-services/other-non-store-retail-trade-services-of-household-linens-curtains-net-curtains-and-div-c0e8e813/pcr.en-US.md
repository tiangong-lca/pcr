---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-div-c0e8e813
status: candidate
language: en-US
sync_with: pcr.zh-CN.md
---

# Market-stall retail of new cotton terry bath towels

## 1. Scope and Applicability

This goods-inclusive retail methodology covers new, ready-made cotton terry bath towels sold by person-to-person market-stall handover to final consumers. A towel is one complete hemmed article intended for drying the body after bathing; fibre composition is cotton in the towel body, with separately disclosed actual sewing thread, labels, decoration and finishing. Terry construction and cotton fibre define the upstream material/production class and the distinct moisture-sensitive mass ledger; no brand, colour, dimension, areal density or single model determines eligibility. Different sizes and constructions require separate configuration strata and cannot be compared as equal bathing performance merely because each counts as one towel.

Exclude hand/face/tea/beach towels, bathrobes, filled bedding, blended/synthetic towel bodies, second-hand goods, laundering or alteration at retail, rental, wholesale, permanent-shop and Internet/mail-order fulfillment. These functions/routes need different source or service accounting. Normal customer travel, use/washing and end-of-life after retained acceptance are outside this retail gate; failed delivery, accountable returns, replacement, damaged goods and waste remain inside. An actual additional material or intervention must receive its own atomic card, collection and resource ownership before the dataset can claim complete applicability.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-div-c0e8e813 |
| classification_refs | CPC 3.0 62432; narrower |
| covered_products | This goods-inclusive retail methodology covers new, ready-made cotton terry bath towels sold by person-to-person market-stall handover to final consumers. A towel is one complete hemmed article intended for drying the body after bathing; fibre composition is cotton in the towel body, with separately disclosed actual sewing thread, labels, decoration and finishing. Terry construction and cotton fibre define the upstream material/production class and the distinct moisture-sensitive mass ledger; no brand, colour, dimension, areal density or single model determines eligibility. Different sizes and constructions require separate configuration strata and cannot be compared as equal bathing performance merely because each counts as one towel. |
| excluded_products | Exclude hand/face/tea/beach towels, bathrobes, filled bedding, blended/synthetic towel bodies, second-hand goods, laundering or alteration at retail, rental, wholesale, permanent-shop and Internet/mail-order fulfillment. These functions/routes need different source or service accounting. Normal customer travel, use/washing and end-of-life after retained acceptance are outside this retail gate; failed delivery, accountable returns, replacement, damaged goods and waste remain inside. An actual additional material or intervention must receive its own atomic card, collection and resource ownership before the dataset can claim complete applicability. |
| representative_product | New cotton terry bath towel of actual measured dimensions and colour; manufacturer case is not a default specification. |
| production_route | Manufacturing dispatch followed by transport, storage, market-stall display and face-to-face handover, including closed returns and waste accounting. |
| market_state | Complete new finished article with recorded dry ambient condition; no retail laundering or alteration. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Market-stall retail of new cotton terry bath towels |
| How much | One original entitlement fulfilled by one complete conforming bath towel. |
| How well | Correct fibre, terry construction and actual configuration; no unresolved defect, finally retained by customer. |
| How long or cycle | Register a closed original-entitlement cohort with start, last included dispatch, stated claim deadline and final resolution date. Q counts distinct original entitlements finally fulfilled by one conforming complete bath towel retained by the customer; a replacement closes the same entitlement, never creates another Q. Sets are decomposed into individual towels with configuration IDs. Physical returns are evidenced by receipt, not a refund; a monetary refund alone does not cancel an otherwise retained conforming entitlement. If the customer retains a nonconforming or rejected towel, it is a separately documented nonqualified outlet, not Q. All failed attempts and associated resources remain. Q must be positive; open claims require a provisional incomplete result rather than fabricated final output. |
| reference_flow_link | service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail of new cotton terry bath towels |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Trader/site and dates; physical stall evidence; original entitlement and towel configuration IDs; cotton/terry construction, actual trims/finish/dimensions; net mass and humidity basis; Q and claim closure; original pack BOM; source geography/technology/time, complete source vectors and allocation; storage, transport, waste chains and uncertainty; unverified identities. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | service | Number of items | Item(s) | Register a closed original-entitlement cohort with start, last included dispatch, stated claim deadline and final resolution date. Q counts distinct original entitlements finally fulfilled by one conforming complete bath towel retained by the customer; a replacement closes the same entitlement, never creates another Q. Sets are decomposed into individual towels with configuration IDs. Physical returns are evidenced by receipt, not a refund; a monetary refund alone does not cancel an otherwise retained conforming entitlement. If the customer retains a nonconforming or rejected towel, it is a separately documented nonqualified outlet, not Q. All failed attempts and associated resources remain. Q must be positive; open claims require a provisional incomplete result rather than fabricated final output. |
| m_mass | goods | Mass | kg | Reference is entitlement count; kg is a goods numerator. Measure net mass using cp_mass, never nominal dimensions/GSM or default dry-basis conversion. Divide every resource by Q once. |
| m_units | all inventory rows | Native card property | Native card unit | Record native units and convert once: g/1000=kg, kg/1000=t, minutes/60=h, seconds/3600=h; 1 kWh=3.6 MJ. Freight uses actual gross tonnes and km; money or undefined item counts cannot determine service resources. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete allocated towel and original-pack source at manufacturing dispatch. |
| starting_condition_role | Goods-inclusive retail reference; local foreground begins with post-dispatch carriage. |
| product_classification_scope | CPC 3.0 62432; narrower |
| recursive_input_rule | Do not use a completed same-category retail service as virgin goods; stocks/transfers retain original vectors and disclose carried resources. |
| upstream_dataset_requirement | Start at the exact allocated towel manufacturing dispatch gate with original packaging included upstream. Require cotton cultivation/recycled cotton preparation as applicable, ginning, yarn, weaving/terry, wet processing/finishing, cutting/sewing, trims, losses, utilities, capital and pre-dispatch transport in the supplier vector. Foreground covers acquisition, inbound carriage after that gate, storage, setup/idle/display, sale, payment, all accountable returns and waste through the defined cohort closure. Upstream dataset gaps are not zero-burden cutoffs. |
| disclosure | Trader/site and dates; physical stall evidence; original entitlement and towel configuration IDs; cotton/terry construction, actual trims/finish/dimensions; net mass and humidity basis; Q and claim closure; original pack BOM; source geography/technology/time, complete source vectors and allocation; storage, transport, waste chains and uncertainty; unverified identities. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | retail | This goods-inclusive retail methodology covers new, ready-made cotton terry bath towels sold by person-to-person market-stall handover to final consumers. A towel is one complete hemmed article intended for drying the body after bathing; fibre composition is cotton in the towel body, with separately disclosed actual sewing thread, labels, decoration and finishing. Terry construction and cotton fibre define the upstream material/production class and the distinct moisture-sensitive mass ledger; no brand, colour, dimension, areal density or single model determines eligibility. Different sizes and constructions require separate configuration strata and cannot be compared as equal bathing performance merely because each counts as one towel. Exclude hand/face/tea/beach towels, bathrobes, filled bedding, blended/synthetic towel bodies, second-hand goods, laundering or alteration at retail, rental, wholesale, permanent-shop and Internet/mail-order fulfillment. These functions/routes need different source or service accounting. Normal customer travel, use/washing and end-of-life after retained acceptance are outside this retail gate; failed delivery, accountable returns, replacement, damaged goods and waste remain inside. An actual additional material or intervention must receive its own atomic card, collection and resource ownership before the dataset can claim complete applicability. | unsd-624; unsd-62432; romford-towels; ikea-towel |
| b_gates | retail | Start at the exact allocated towel manufacturing dispatch gate with original packaging included upstream. Require cotton cultivation/recycled cotton preparation as applicable, ginning, yarn, weaving/terry, wet processing/finishing, cutting/sewing, trims, losses, utilities, capital and pre-dispatch transport in the supplier vector. Foreground covers acquisition, inbound carriage after that gate, storage, setup/idle/display, sale, payment, all accountable returns and waste through the defined cohort closure. Upstream dataset gaps are not zero-burden cutoffs. |  |
| b_cohort | retail | Register a closed original-entitlement cohort with start, last included dispatch, stated claim deadline and final resolution date. Q counts distinct original entitlements finally fulfilled by one conforming complete bath towel retained by the customer; a replacement closes the same entitlement, never creates another Q. Sets are decomposed into individual towels with configuration IDs. Physical returns are evidenced by receipt, not a refund; a monetary refund alone does not cancel an otherwise retained conforming entitlement. If the customer retains a nonconforming or rejected towel, it is a separately documented nonqualified outlet, not Q. All failed attempts and associated resources remain. Q must be positive; open claims require a provisional incomplete result rather than fabricated final output. |  |
| b_boundary_exchange | retail | Goods and packaging inventories are separate physical ledgers. Gross outward customer handovers G and actual customer returns R are internal movements of this closed cohort; do not add a second upstream returned-towel input. Count damaged returns at their actual state, not as intact input goods. Distinguish original product count from reversible moisture mass: no nominal GSM times area substitutes for weighed actual mass, and humidity-related mass change is not unexplained towel loss, CO2 emission or product creation. No biological gas process is presumed for dry finished towels. Actual spills, laundering, combustion or measured emissions need specific ownership and cards; supplier/transport/pitch emissions belong to their verified service sources. |  |
| b_services | retail | Every bounded service requires actual provider/contract, configuration, native output denominator, stage gates, raw activity and a complete source vector. Inspect energy and fuels, water/cleaning, staff time, equipment lifetime, occupied space, maintenance, direct emissions, transport and waste; each component must be included or excluded with a named separate owner and evidence. Invoices or prices alone are not resources. Keep a component-stage-interval ownership matrix: coincident service time is not duplication if physical assets differ. A whole asset includes its original constituent parts; replacement parts enter once in maintenance. |  |
| b_waste | retail | For each actual material/state, opening waste+new generation+external inward waste+receiver returns+transformation-in = outward dispatch+closing+transformation-out/parent retirement+measured external releases minus separately measured external uptake. Keep original waste-parent/child links and actual partial stages. New generation, first chain entry, redispatch, stage acceptance and final treatment are distinct. Complete final inventory requires evidenced final fate and all actual stage resources for the charged waste, with no unresolved closing waste; include transport, sorting, failed stages and treatment once. A provisional prospective closing-chain scenario may be reported separately with expected source, uncertainty and explicit incomplete status; it cannot be called final complete inventory or silently replace observed fate. Whole-chain sources charge first-entry mass once, not every redispatch; zero-accepted-mass failed stages retain absolute resources/Q. No recycling avoided-product credit. |  |
| b_water | retail | An unchanged wet mass cannot establish zero opposing water uptake/release. For every actual article plus actual packaging and condition/history stratum, require validated cumulative external directional water U and E in kg per exact exposure episode from cp_water/c_water, with lower/upper bounds and evidence coverage. Article-to-pack transfer stays internal to the declared carrier; whole-carrier and separate-component profiles must not overlap. Sum nonoverlapping episode cumulative values once; they are already time-integrated and receive no further time/area multiplier. The water uptake and release cards are separate atmospheric elementary directions; never net them or call unmeasured transfer zero. No biological gases or routine test occurrence is presumed. If no valid configuration/condition profile exists, actual commissioning requires an exact reviewed method and full resource contract before source admission; until direction-resolved evidence or validated bounds exist the inventory remains incomplete. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Market-stall retail of new cotton terry bath towels | required | Actual market-stall cotton terry bath-towel cohort | Goods-inclusive retail foreground | service |

### Process: Market-stall retail (`retail`)

#### Inputs

##### Product flows

###### Acquired cotton terry bath towel (`goods`)

A_goods/Q kg original acquisition-mass-equivalent under c_goods and a_goods; packaging mass excluded from this towel quantity, its original manufacture retained in V_j. cp_cohort determines I/O.

- Selected flow: Cotton terry bath towel, new finished article
- Flow property / unit: Mass / kg
- Amount rule: A_goods/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_mass
- Sources: ikea-towel

###### Road carriage (`freight`)

A_target/Q tkm under a_freight; exact closed-tour source boundary required.

- Selected flow: Road freight transport service
- Flow property / unit: Transport work / tkm
- Amount rule: A_target/Q tkm
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_freight
- Sources: 

###### Market pitch occupation (`pitch`)

Reserved pitch m2*h/Q under c_resource; include pitch fabric, shared utilities, setup, cleaning and maintenance resources in the exact source. Exclude independently owned storage, staff and payment components.

- Selected flow: Market-stall pitch provision service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_pitch/Q m2*h
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_resources
- Sources: 

###### Dry storage (`storage`)

Reserved storage m3*h/Q under c_resource, conditional on separate storage. Include exact warehouse capital, handling, utility and cleaning sources; no cooling/heating default or overlap with pitch.

- Selected flow: Dry ambient warehouse storage service
- Flow property / unit: Volume-time / m3*h
- Amount rule: A_storage/Q m3*h
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_resources
- Sources: 

###### Retail work (`labour`)

Measured retail person-hours/Q under c_resource, including setup, customer handling, rejected sales and accountable returns. No wage-to-resource conversion; source includes declared work support only and identifies assets/energy already owned by pitch or payment.

- Selected flow: Market-stall retail labour service
- Flow property / unit: Time / h
- Amount rule: A_labour/Q h
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_resources
- Sources: 

###### Independent electricity (`electricity`)

Independent metered kWh/Q under c_resource only for components excluded from all service sources; contract plus meter proves positive or absent occurrence. Retain grid/source mix and losses within declared gate.

- Selected flow: Electricity, low voltage
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q kWh
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_resources
- Sources: 

###### Added paper carry bag (`kraft`)

Consumed new kraft bag kg/Q under c_resource; includes its source manufacture, excludes original supplier packaging and reused bag manufacture already charged.

- Selected flow: Kraft paper carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_pack
- Sources: 

###### Electronic payment (`payment`)

Matching active processing seconds/Q under c_payment, only when electronic events occur; exact type/configuration strata and complete source required.

- Selected flow: Electronic payment processing service
- Flow property / unit: Time / s
- Amount rule: A_payment/Q s
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_payment
- Sources: 

##### Elementary flows

###### Atmospheric water uptake (`water_uptake`)

U/Q kg cumulative directional external water entering the actual carrier under c_water; actual ambient-air compartment; no netting against release and no additional duration/area factor. Conditional on profile evidence, not presumed zero.

- Selected flow: Water vapour, from air
- Flow property / unit: Mass / kg
- Amount rule: U/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_water
- Sources: 

#### Outputs

##### Product flows

###### Qualified retail service (`service`)

1 Item(s) per reference flow, representing one original entitlement finally fulfilled by one retained conforming complete bath towel under c_output; the goods burden remains included.

- Selected flow: Market-stall retail of new cotton terry bath towels
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_cohort
- Sources: 

##### Waste flows

###### Rejected towel waste (`waste_towel`)

Newly discarded whole towel kg/Q under c_waste, measured in actual damaged/wet/soiled state with trims disclosed; not qualified output or a second goods input. Exact downstream chain required.

- Selected flow: Discarded cotton terry bath towel
- Flow property / unit: Mass / kg
- Amount rule: A_waste_towel/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

###### Corrugated waste (`waste_cardboard`)

New waste corrugated cardboard kg/Q under c_waste, conditional on verified original corrugated packaging; do not infer composition from invoice description.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: A_waste_cardboard/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

###### Kraft bag waste (`waste_kraft`)

New discarded kraft bag kg/Q under c_waste; customer-retained bag is an accompanying delivery, not retail waste.

- Selected flow: Waste kraft paper bag
- Flow property / unit: Mass / kg
- Amount rule: A_waste_kraft/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

###### Film waste (`waste_ldpe`)

New LDPE film waste kg/Q under c_waste, conditional on independently verified original-pack film identity; other polymer/composite needs its own atomic card and source.

- Selected flow: Waste low-density polyethylene packaging film
- Flow property / unit: Mass / kg
- Amount rule: A_waste_ldpe/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_waste
- Sources: 

##### Elementary flows

###### Atmospheric water release (`water_release`)

E/Q kg cumulative directional external water leaving the actual carrier under c_water to actual ambient air; keep separate from uptake and test-source exchanges.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: E/Q kg
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_water
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resource | retail | For each exact component k fix original source/version/gate/period, all beneficiaries I, target membership and actual native driver under a_drivers/a_freight before allocation. F contains only beneficiaries whose complete directly observed vector Full and matching complete physical demand are removed together; J=I minus F retains partial-direct beneficiaries. Their disjoint partial direct vectors are T_j. Gross mode R=B-sum_F Full-sum_J T; already-residual mode uses the evidenced same R with original subtraction and demand-removal receipts unchanged; do not subtract again. For j in J independently measure d_remaining,j=d_total,j-d_covered,j in the SAME component/covered interval, then X_j=T_j+R*d_remaining,j/sum_J d_remaining. Full beneficiaries receive only Full. Direct work in a different component removes none of this demand; resource-value ratios cannot infer covered demand. Already-attributed exact target X is used unchanged, with no extra direct addition/share. Require nonnegative quantities, complete all-user/idle coverage and sum_all X=B. R=0 needs no division; positive R with zero/unknown remaining demand retains named causal absolute responsibility and incomplete attribution. Native full service A remains independently observed, not d_remaining; target factor=X/A with A/Q yields X/Q once, and positive zero-A X is absolute X/Q without invented activity. Preserve source versions and original-cohort corrections; no unrelated later cohort charge. Every X in this allocation rule is pre-current-cohort-export; apply c_carry_vectors only after target component assembly. | ghg-product-2011 |
| a_drivers | retail | Subdivide operating resources by actual separate meters/tasks/assets first. Residual retail labour uses measured person-task seconds; electronic resources use c_payment component pools. Pitch operating/cleaning resources use reserved m2*h; warehouse operating resources use reserved m3*h including unused reserved volume; configuration display uses reserved face-area*time. For each actual capital component C, allocate its complete manufacture plus final-treatment vector over the sum L_C of actual beneficiary-reserved lifetime driver, not available capacity: pitch/building fabric uses all-beneficiary reserved m2*h; storage fabric reserved m3*h; display racks reserved rack-hours; handling/cleaning tools all-beneficiary operating hours. X_C,target=B_C*d_C,target/L_C; all beneficiary shares must sum to one. Unreserved vacancy, idle and setup capital burden stays in B_C and is redistributed over these actual lifetime beneficiaries; do not apply a utilization reduction. If lifetime is unfinished, use an explicit measured-to-date plus justified remaining-reservation estimate for L_C, uncertainty and later true-up; zero beneficiaries does not permit zero burden. Operating idle/setup remains in its complete interval pool; maintenance uses actual component operating hours across all users in the maintenance interval. Do not use cleaned area as tool lifetime, or revenue/assumed towel weight as drivers. |  |
| a_freight | retail | Use one documented closed tour including loaded, return, empty, stop and positioning legs. Record actual gross cargo tonnes and loaded km for every consignment, including towel returns and other clients. Build tour B component by component. Vehicle chassis/cab/trailer capital each uses complete lifetime manufacture/end-of-life vector divided by that component actual all-user lifetime vehicle-km; multiply by all tour vehicle-km, including empty/positioning. Vehicle maintenance uses all vehicle-km within its actual maintenance coverage interval. Road capital/maintenance uses an exact road-segment contract with full segment resource vector over all users measured axle-load-equivalent vehicle-km for its service life/maintenance interval; target vehicle axle configuration/load determines the same driver for each actual segment. Source contract must state measured axle classes, equivalence function and every-user denominator; absent road contract means incomplete source, not omission. Lifetime unfinished uses explicit remaining-activity estimates, uncertainty and true-up; idle/unused capacity remains in full capital B, never a utilization cutoff. A_target=sum_leg(gross_target_t*loaded_km); d_k is each beneficiary consignment loaded tkm on that tour. Apply a_resource to each exact tour component with complete Full and partial direct D paired to matching independently observed covered consignment-leg load-distance; d_remaining=d_original-d_covered for that same component/interval. Complete coverage removes vector and full demand together; partially covered cargo remains with its uncovered demand. Allocate only R by remaining all-beneficiary load-distance, add direct vectors once, and reconcile sum_all X=B. Direct work in another component removes none of this component demand; never infer distance from D/B. Native A_target remains full independently observed target tkm, factor=X_target/A_target and A_target/Q is the exclusive representation of pre-export X_target/Q. Zero native A with positive causal resources stays absolute; R=0 needs no division, positive R with unknown/zero remaining demand stays absolute/incomplete. c_carry_vectors then transfers current resources by original ID once. Already exact-target mode gets no extra share; a source already net of exports follows the evidenced exclusive net path, never another export deduction. Do not duplicate pre-dispatch freight or waste-chain movement. | ghg-product-2011 |
| a_goods | retail | For each original towel ID j maintain its acquired net kg m_acq_j, original measured dispatch m0_j and independently derived original pack/source vector V_j under c_goods/c_basis, never recompute upstream burden from humidified return mass. Define I as all original IDs entering target custody (opening plus receipts and external transfers in), and O as the disjoint union of closing carried-forward IDs and all noncustomer transfers out, with neither group repeated. Goods charge is sum_(I)(V_j+H_j) - sum_(O)(V_j+H_j); sold, damaged, discarded and nonqualified customer-retained goods stay charged. Carry stock and transfers with their original vector and recorded accumulated custody resources; distinguish resources already carried from current-cohort X. Customer G/R do not alter I/O. Source product mass denominator is its declared as-dispatched net towel mass excluding original packaging; reconcile actual moisture basis rather than applying a default cotton regain.  O admits only recoverable originals with exact named receiver acceptance and vector receipts, not samples, destruction, losses or final customer handovers. Split original manufacture/packaging V_j, inherited earlier retail H_j and current-cohort service X by c_carry_vectors; goods carry V_j+H_j, never current X a second time. Apply the fixed a_upstream/physical_source_basis/economic_source_pool hierarchy to actual supplier joint stages; a future reviewed stage contract cannot replace this PCR method. No zero-burden coproduct or arbitrary retail revenue share. | ghg-product-2011 |
| a_upstream | goods upstream sources | Subdivide actual crop/ginning/yarn/terry/wet-finish/cutting/trim/pack stages and independently attributable operations first. Dry textile mass applies only to same-gate comparable cotton-textile functions/composition/state where measured water-free throughput represents that common stage; never automatically mix textile lint with seed/feed/oil/energy or unlike chemicals. With all useful completed output including finished stock, R=B-sum_all D_j; X_j=D_j+R*m_dry_j/sum_all m_dry. Direct post-separation work does not remove that product from still-joint production beneficiaries. For unlike functions, first apply physical_source_basis when usable; cotton lint/seed retains the existing economic approach under economic_source_pool when no usable output-specific physical relationship can be established or used. This is an explicit candidate allocation policy, not a claim that common mass always determines causality. Ordinary obtainable meters/coefficients/validation/stocks missing remain missing_field_evidence, never permission to switch economics. Record physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved and exact engineer/source-custodian evidence. All branches preserve original WIP/opening/production vectors, actual release/dispatch, closing stocks and other transfers; only actual V_dispatch divides matching same-gate native D_dispatch. Inherited stock is not reallocated; losses/treatment stay once with responsible outputs/cohort, not an export credit. For dry-mass allocation R=0 uses direct vectors without division; positive R with unknown/nonpositive total valid dry mass retains absolute responsibility and incomplete results, never equal shares or a zero cutoff. Negative quantity/residual requires reconciliation. | ghg-product-2011 |
| physical_source_basis | goods upstream source pools | After the fixed same-function dry-mass branch and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use a_resource complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cohort | retail | service; goods | entitlement; original towel; stock ledger | entitlement_ID; original_ID; configuration; dispatch/return/replacement/retention dates; acceptance; claim deadline; final resolution; opening/receipts/transfers/G/R/reject/closing counts; original_manufacture_V_j; inherited_retail_H_j; current_service_X_by_original_ID; recoverable_O_receiver_vector_receipts; source_pre_export_or_exact_net_state | Trader records each physical event and separately each money event, joins original entitlement through replacements, checks final customer receipt/claim status and stock count. Owner: merchant stock and claims controller. Count every original ID once; reconcile before closing. | Item(s) | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Signed delivery/return/claim records and independently counted stock |
| cp_mass | retail | goods | net towel mass and source basis | original_ID; lot/configuration; fibre/BOM/trims; original dispatch m0_j; source factor and basis; m_acq_j; calibrated scale; tare; time; temperature/RH; water content source; dry_solid_d0_j; raw moisture tests and recovery/blank; source/receipt/hash; V_j; F_j; matrix_finish_trim_validation; vial_oven_temperature; sequence_blank_standard_fresh_medium_logs; residual_water_orthogonal_assay; population_sample_sizes; predeclared_uncertainty_acceptance; sample_blank_titrant_mL; calibrated_water_titer_mg_per_mL; actual_response_calibration; recorded_recovery_correction_once | Receiving operator weighs each unpacked complete towel on calibrated balance; exclude detachable wrapping and declare permanently attached components. Retain actual original dispatch weight and independently trace V_j under c_goods, never infer dispatch weight from acquisition humidity. For a dry-source factor use existing original per-ID same-scope dry-mass records if fully supported; otherwise use the conditional c_basis water-specific matched record method, with an exact reviewed laboratory protocol and complete resource contract before any actual commissioning. Repeated wet mass/temperature/RH alone measures neither dry mass nor opposite water flux; c_water governs directional exchanges. Missing matching basis keeps source admission incomplete. Collect the actual c_basis qualification/control and orthogonal/residual-water evidence, not only a laboratory approval. | kg; kg water; K or degC; s; mL; mg/mL; dimensionless recovery; sample counts | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Calibrated raw weights, original source records, water-specific blank/recovery evidence and independent V_j trace |
| cp_upstream | retail | goods | Upstream source branch/stock originals | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | Source engineer and custodian record every actual common stage, useful-output function/state, original vector, fixed a_upstream branch and primary physical evidence or intrinsic unusability; measure all outputs/moisture and same-year gate values for economic_source_pool, all direct components and original WIP/finished/actual dispatch vectors. Reconcile all output resources and supplier/receiver receipts; missing usable inputs remain field gaps, not future method selection. | actual output/component native units; kg; kg dry matter; currency/native output | Each source/stage change and period/stock closure | Complete original production cohorts and stocks | Actual supplier stages and all useful recipients | per reference flow | Primary equations/calibration, full-output/vector/stock and quantity/value closure |
| cp_resources | retail | freight; pitch; storage; labour; electricity | bounded source resources | contract; provider; source_version/hash; gates; B; D; direct/residual/allocated; component_stage_interval; all_beneficiaries; task_seconds; m2*h; m3*h; kWh; capital_mass; component_BOM; lifetime_all_actual_reserved_m2h_m3h_rackh_toolh; vacancy_idle_redistribution; maintenance_interval_all_users; maintenance; emissions; uncertainty; component_ID; source_mode; full_direct_vectors; partial_direct_vectors; independently_observed_total_covered_remaining_native_demand; target_membership; pre_export_X; zero_activity_owner; all_component_closure; source_version; original_ID_export_current_X; exact_net_carry_receipts | Operator obtains actual full supplier inventory and reads dedicated meters start/end per event; time active tasks and log occupied/reserved geometry continuously or whenever it changes. Include setup/idle and all other users for pool denominators; inspect source ownership and a_drivers. Owner: source operator plus merchant verifier. Record documented absence using full-period inspection and provider declaration, not blank data. Record complete/partial direct vectors paired to independently observed same-component total/covered/remaining physical demand and exact task/leg/interval receipts under a_resource; reconcile all-user component X=B while preserving full native A. Preserve pre-export versus already-net source state and original-ID current-X export receipts under c_carry_vectors. | h; m2*h; m3*h; kWh; actual native physical-driver/resource units | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Calibrated meters, timing/geometry logs, full contracts and lifetime/all-user evidence |
| cp_freight | retail | freight | closed road tour | tour_ID; gates; segment; load/unload_ID; gross_kg; km; loaded/empty/positioning; stops; vehicle_component_ID; component_lifetime_all_user_vehicle_km; maintenance_interval_km; road_segment_ID; road_axle_class_equivalence_function; lifetime_or_interval_all_user_axle_equivalent_vehicle_km; forecast_trueup; D; B; every_customer_driver; component_ID; source_mode; full_direct_vectors; partial_direct_vectors; independently_observed_total_covered_remaining_native_demand; target_membership; pre_export_X; zero_activity_owner; all_component_closure; source_version; original_ID_export_current_X; exact_net_carry_receipts | Carrier measures each consignment gross load and GPS/odometer segment length, joins returns and positioning to the same closed tour, and provides full vehicle/fuel/driver/capital/maintenance/road/direct-emission vector. Merchant checks no pre-gate or waste-chain overlap; apply a_freight. Record complete/partial direct vectors paired to independently observed same-component total/covered/remaining physical demand and exact task/leg/interval receipts under a_resource; reconcile all-user component X=B while preserving full native A. Preserve pre-export versus already-net source state and original-ID current-X export receipts under c_carry_vectors. | kg; km; tkm; actual native physical-driver/resource units | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Calibrated weighing, GPS, manifests, closed-tour and source reconciliation |
| cp_pack | retail | kraft; cardboard; ldpe | separate packaging materials | material; construction; original_pack_vs_added; ID; opening; receipt; tare; issued; reused; returned; closing; customer_handover; waste | Packing operator weighs each separate actual material with calibrated scale; reconcile stock, reuse loops, customer handover and waste. Added kraft bags are charged once per consumed new mass; original corrugated and LDPE packaging manufacture is included only in towel V_j. New replacement packaging requires a separate input source and card. No default packaging share or generic mixed-packaging flow. | kg | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Weighing sheets, material declarations and pack ownership ledger |
| cp_payment | retail | payment | electronic payment processing | event_ID; entitlement_ID; event_type; result; configuration; terminal_seconds; provider_active_seconds; component_BOM_partition; terminal_lifetime_hours; network_lifetime_and_period_bytes; CPU_lifetime_core_seconds; RAM_lifetime_GB_seconds; other_hardware_lifetime_server_hours; power_cooling_period_server_hours; all_user_denominators; vacancy_idle_redistribution; B; D; all_matching_events; source_components; component_ID; source_mode; full_direct_vectors; partial_direct_vectors; independently_observed_total_covered_remaining_native_demand; target_membership; pre_export_X; zero_activity_owner; all_component_closure; source_version; original_ID_export_current_X; exact_net_carry_receipts | Merchant and provider export typed time-stamped event logs including failure/reversal; provider supplies resource vectors and all-matching-event seconds under c_payment. Reconcile with transactions without deriving resources from price. Terminal resources included here cannot also appear in electricity/pitch sources. Cash-only absence requires a reconciled payment ledger; cash handling resources remain in labour/pitch. Record complete/partial direct vectors paired to independently observed same-component total/covered/remaining physical demand and exact task/leg/interval receipts under a_resource; reconcile all-user component X=B while preserving full native A. Preserve pre-export versus already-net source state and original-ID current-X export receipts under c_carry_vectors. | s; actual native physical-driver/resource units | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Event audit and provider component/denominator evidence |
| cp_waste | retail | waste_towel; waste_cardboard; waste_kraft; waste_ldpe | material-specific waste chain | waste_ID; original_parent_ID; material; state; generation; tare/net_kg; chain_entry_ID; each_dispatch; receiver_return; stage_acceptance; external_inward_waste; transformation_in_out; parent_retirement; closing; actual_final_fate; prospective_scenario_separate; stage_resources | Waste owner weighs each material at generation and every handoff with calibrated scale and carrier/receiver tickets, reconciles b_waste stock and physical redispatches, obtains full exact chain inventories and confirms final fate. Whole towel waste includes permanently attached components; separated labels/packaging become children with new unique owners, retire the parent at separation and link its original vector to measured children without adding parent generation again. A verified intact whole-carrier chain need not be split; never count both whole-carrier and child masses. No routine chemical release is inferred from a damaged textile. | kg | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Signed weights, parent/child graph, treatment tickets and complete source vectors |
| cp_water | retail | water_uptake; water_release | directional atmospheric water | episode_ID; original_ID; exact carrier/package BOM; initial/final state; actual temperature/RH/time history; reviewed source method/protocol/version/hash; validation envelope; cumulative U_e/E_e kg; lower/upper bounds; covariance; n_e; provider/test ownership | Merchant records each actual carrier exposure/condition change and assigns nonoverlapping complete histories to exact existing validated directional sources under c_water. Source custodian supplies original independent-direction evidence, native cumulative kg outputs, boundaries, calibration/validation, limits and covariance. Merchant verifier checks exact material/state/history coverage and rejects net-mass-only, unsupported interpolation or duplicate provider ownership. Absence of valid source is incomplete, not absent exchange. Actual commissioning requires the pre-existing reviewed method and complete resource contract described in c_water before source admission. | kg | Every event, meter interval and configuration change | Complete closed cohort and all associated source intervals | Supplier, merchant, carrier, market and treatment sites | per reference flow | Original validated directional-source records, full episode assignment, coverage/uncertainty and ownership evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | service | Register a closed original-entitlement cohort with start, last included dispatch, stated claim deadline and final resolution date. Q counts distinct original entitlements finally fulfilled by one conforming complete bath towel retained by the customer; a replacement closes the same entitlement, never creates another Q. Sets are decomposed into individual towels with configuration IDs. Physical returns are evidenced by receipt, not a refund; a monetary refund alone does not cancel an otherwise retained conforming entitlement. If the customer retains a nonconforming or rejected towel, it is a separately documented nonqualified outlet, not Q. All failed attempts and associated resources remain. Q must be positive; open claims require a provisional incomplete result rather than fabricated final output. | original_entitlement_ID; final_conformity; retained_towel_ID; replacement_link; physical_return; claim_closure | Q |  |
| c_goods | goods | A_goods=sum_(I)m_acq_j-sum_(O)m_acq_j; I/O follow a_goods and retain each original ID acquisition net mass m_acq_j unchanged through returns. Independently construct V_j from the exact original manufacturing dispatch quantity and same-basis source: V_j=f_dispatch,j*m0_j, where m0_j is original measured dispatch net towel kg and f_dispatch,j its exact allocated vector/kg including original packaging manufacture. If the source uses dry mass, use c_basis d0_j and its exact dry-scope source factor plus any explicitly excluded trim/pack vectors once. V_j is never f_dispatch,j*m_acq_j unless original records prove identical basis. Define F_j=(V_j+H_j)/m_acq_j only as acquisition-mass-equivalent representation; charge sum_I(V_j+H_j)-sum_O(V_j+H_j) directly, or the equivalent F_j*m_acq_j, not both and no additional source fraction. For aggregate card A_goods/Q, factor=(sum_I(V_j+H_j)-sum_O(V_j+H_j))/A_goods for that exact cohort, with no further allocation. Each carried-forward V_j and accumulated custody vector remains independently traceable. Count, textile water/solids, trims and packaging reconcile separately. Historical inherited retail H_j is attached separately to original V_j; c_carry_vectors retains sum_I H_j-sum_O H_j exactly once with the goods source. Current X never enters H until its actual transfer; no guessed humid-mass historical factor. | I; O; m_acq_j; m0_j; f_dispatch_j; d0_j; dry_factor; trim_pack_vectors; V_j; inherited_retail_H_j; recoverable_O_receiver_vector_receipts | A_goods; V_j; F_j; attributed_goods_vector |  |
| c_resource | goods; freight; pitch; storage; labour; electricity; kraft; payment; water_uptake; water_release; waste_towel; waste_cardboard; waste_kraft; waste_ldpe | Compute native A_i from cp_resources, cp_pack, cp_freight and cp_payment; apply a_resource/a_drivers to each resource pool, or a_freight for transport. Every nonreference resource row is A_i/Q in its stated native unit per reference flow. Directional elementary water is instead the direct cumulative U/Q or E/Q under c_water, without applying a shared-resource fraction. Source factor vector B/D must have precisely that same native unit and configuration; use already attributed X_i/Q instead when documented. Never divide a resource vector by Q twice. All current service component X are assembled pre-export, then c_carry_vectors transfers only current original-ID X to O once; normalize the retained vector once. Raw native activities and card amounts remain unchanged. Already-net sources must carry exact state/receipts and take the exclusive net path, never an additional deduction. | native_meter_activity; B; D; all_beneficiary_d; Q; c_carry_vectors; pre_export_X; exact_net_carry_receipts | A_i/Q; X_i/Q |  |
| c_carry_vectors | goods; freight; pitch; storage; labour; electricity; payment | Keep three disjoint original-ID/component ledgers: V_j original manufacturing/packaging only; H_j actual retail/service resources inherited from earlier custody; X_current complete current-cohort pre-export service resources assembled under a_resource/c_payment. Goods retained vector=sum_I(V_j+H_j)-sum_O(V_j+H_j). For each service component X_retained=X_current-sum_O X_current_carried_j, only exact recoverable original receiver-accepted O with current component/date/source-version receipts; customer fulfilment, loss, test and destruction are not O. The same current component cannot be deducted in goods and services. Receiver records V_j unchanged and H_new_j=H_j+X_current_carried_j; no humidified-mass or revenue proxy replaces these vectors. Native A_i remain independently observed full original activities; use retained X/A_i as the exclusive final source factor when A_i>0, or retained positive absolute X when A_i=0, then /Q once. Source marked pre_export is assembled before this one deduction. A source already net of the same O requires exact original-ID carry state and vectors to reconstruct pre-export then deduct once, OR use its evidenced complete net X_retained unchanged through an exclusive net path; never combine net X with another deduction, or net and gross representations. Reconcile by component sum retained+all receiver exports=all inherited+current sources, with manufacturing V, historical H and current X distinct. Missing carry receipts, source state or owner is incomplete, not an invented credit. H_j=0 requires original factory-to-first-custody and no-prior-service evidence; absent history never sets H to zero. | V_j; H_j; X_current; original_ID; recoverable_O; current_component_carry_receipts; source_pre_export_or_exact_net_state; Q | retained_goods_and_service_vectors; receiver_H_new; vector_closure | ghg-product-2011 |
| c_balance | goods; waste_towel; waste_cardboard; waste_kraft; waste_ldpe | For each configuration the physical merchant-stock count ledger is opening+original_receipts+physical_transfers_in+customer_R = gross_customer_G+physical_noncust_transfer_out+physical_to_waste+physical_to_test+closing. These outgoing bins are mutually exclusive by original ID and event; closing includes rejected/quarantined items still held. Rejection/nonconformity/refund is a status flag, not a physical disappearance. Resale/replacement retains original IDs; acquire a new upstream towel only on a genuine new original receipt. At full-cohort level customer G/R are internal and cancel; Q is separately derived from c_output. The parallel actual-state mass ledger contains the same physical moves plus measured directional external water uptake/release from c_water, each side separately; never use moisture-adjusted mass to change V_j. Samples exported to testing leave once, never enter Q if destroyed, and subsequent test exchanges/residues are owned only by the test source. Waste material ledgers include inward accepted waste, new generation, receiver returns, and transformation-in children; outputs include onward physical dispatch, closing, transformation-out/parent retirement and measured external transfers. Each parent is retired once on separation and children inherit its original burden vector with measured conservation; an internal separation is not another whole-carrier waste generation. An intact verified carrier chain need not be split. | opening; receipts; physical_transfers; G; R; to_waste; to_test; closing; rejection_flag; U; E; transformation_in; transformation_out; parent_retirement | reconciled_count_water_mass_and_waste_ledgers |  |
| c_payment | payment | Record sale authorization, capture, reversal and failed events as separate homogeneous configuration strata. Build complete event-profile B from disjoint physical component pools before division by service seconds. Terminal capital uses complete lifetime vector/all actual all-user powered-terminal hours, retaining idle burden and redistributing unreserved time over actual users; terminal operating energy uses metered period kWh and active/reserved terminal seconds with a_resource. Network equipment capital uses each complete equipment lifetime vector/all measured all-user lifetime transmitted bytes; network period energy and support use separately metered component pools/all corresponding period bytes. Server capital is partitioned by physically evidenced BOM into CPU, RAM and other hardware subcomponents once: CPU capital/lifetime all-user core-seconds, RAM capital/lifetime all-user reserved GB-seconds; other hardware capital uses all-user lifetime reserved server-hours. Never add core-seconds to GB-seconds or charge a whole server again after its subcomponents. Server operating electricity is subdivided by component submeters; an inseparable residual power/cooling pool uses all-user measured server-hours within its actual metering interval under a_resource, not both CPU and memory drivers. Every denominator includes all beneficiaries, setup and idle redistribution, and every unfinished lifetime has documented forecast/uncertainty/true-up. Missing partition/meter/source data makes the corresponding profile incomplete, not zero.  For every actual event/task ID first apply a_resource to all actual users of each physical component, including other event types/nonpayment tasks and idle owners; sum only actual target event components as pre-export X_payment. Component resource/demand pairing remains independent of the final active-second service quantity. Native A_payment is independently summed actual target active processing seconds in its recorded event/type/configuration stratum, including failed work; do not replace it by component demand or fabricate seconds for positive zero-A resources. At A_payment>0 F_payment=X_payment/A_payment; A_payment*F_payment=X_payment before c_carry_vectors and final /Q once. Whole-provider/matching-profile B/D is diagnostic, never a target factor merely because type/configuration match: target terminal, bytes, CPU/RAM/server histories can differ. Use only actual target X or its exclusive X/A representation. At zero A preserve positive actual owned vector absolute, with causal original entitlement, outside rate numerators. Late/reversed tasks correct their original event/cohort and carry recipients, not unrelated later sales. No amount/fee conversion and each terminal/network/provider component has one owner. | event_ID; event_type; configuration; component_BOM; component_lifetime_driver; all_user_period_driver; meters; B; D; A; Q; component_ID; source_mode; full_direct_vectors; partial_direct_vectors; independently_observed_total_covered_remaining_native_demand; target_membership; pre_export_X; zero_activity_owner; all_component_closure; source_version; original_ID_export_current_X; exact_net_carry_receipts; X_payment; independently_observed_A_payment | payment_seconds/Q; payment_resource_vector/Q | ghg-product-2011 |
| c_waste | waste_towel; waste_cardboard; waste_kraft; waste_ldpe | Each material output card records first new generation kg/Q, with parent retirement/transformation and inward-transfer terms in c_balance; downstream chain quantity E_chain is first-entry kg, not repeated physical dispatch. Sum exact complete-chain resource factor*E_chain/Q only when it covers all actual stages; otherwise sum disjoint observed stage vectors/Q, preserving failed-stage resources. Closing stock with unknown final fate remains incomplete. A labelled prospective scenario is separate from final measured accounting and cannot satisfy v_complete; no completed treatment claim until actual final-fate evidence exists. Test-source wastes/exchanges stay in their source and are not repeated here. | first_generation_kg; chain_entry_ID; E_chain; parent_retirement; transformation_in_out; inward_waste; stage_vectors; closing; final_fate; Q | new_waste_kg/Q; actual_chain_vector/Q; separate_incomplete_prospective_scenario |  |
| economic_source_pool | All physically inseparable residual useful source outputs | Use only a_upstream physical_allocation_unusable, never an obtainable missing record. Fix the common actual production gate/period, all useful outputs, functions/native units, direct components and beneficiaries before outcomes. R_k=B_k-sum_all D_ik; each product i value v_i=sum_l q_il*p_il, with measured same-gate useful lot quantities including useful stocks and evidenced nonnegative comparable net gate prices in common currency/base date, quantity-weighted over the matched complete production year. Derive gate values from actual independent contracts or comparable same-product/condition markets after measured downstream cost removal; reject arbitrary related-party/brand effects or retail towel prices for seed. Apply the same valuation to sold/transferred/unsold useful outputs. X_ik=D_ik+R_k*v_i/sum_all v, all useful products participate in the entire residual pool. No mixed physical/economic recipient weights, disposal-fee value, useful output relabelled waste, zero-value default or substitution credit. R=0 needs no division; positive R with missing/nonpositive sum value is absolute/incomplete, negative quantities/residual require correction. Direct post-separation work keeps its product in the joint denominator. Require sum_all X=B, exact native quantities, same-gate values and original-stock/actual-dispatch closure under a_upstream; original-period quantity/price/resource corrections update all same-original sold/held beneficiaries. Report actual annual gate-price min/max and dry-mass sensitivity for the same complete useful-output set; sensitivity cannot select another lower base method. This full-vector policy implements GHG physical-then-economic reasoning, not universal causal proof. An independently evidenced true zero gate value useful output remains explicitly in the full output set with v_i=0 and weight zero when the overall denominator is positive; never invent a positive price or delete the output. Missing/unreliable value is not true zero. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| c_basis | goods | A dispatch-state wet source uses measured m0_j directly under c_goods. A dry-mass source requires exact same component scope: d0_j=m0_j-w0_j, with separately sourced excluded components added once. Existing original same-ID water/dry-solids records are preferred. If absent and dry-source adoption is needed, admit only existing reviewed oven Karl Fischer water-specific records from stratified random sacrificial sampling before dispatch for each lot/configuration/trim/conditioning stratum h, or require the exact independently reviewed operating protocol and complete resource contract before commissioning such records. This PCR is not a laboratory operating procedure. Measure each sample original net m0 and water w by water-selective oven Karl Fischer transfer with calibrated titration, blank correction, certified water standard recovery and validated temperature/time that quantitatively transfers water without matrix decomposition or nonwater interference; record actual calibration/recovery and coverage. Validation failure leaves source unavailable, never a default moisture factor. Use r_h=sum_sample w/sum_sample m0; estimated d0_j=m0_j*(1-r_h) for represented unsampled IDs, not a measured individual dry mass. Require at least two independent random samples and expand sampling until the predeclared dataset uncertainty requirement is met; retain finite-population design, ratio variance/covariance and propagation to d0/V_j. No universal numeric water fraction, drying temperature or shrinkage is specified. Sacrificed originals are excluded from Q; actual source/commissioning contract must bind goods, staff, instrument/lifetime, space, energy/water/reagents, courier and test-owned altered residues/exchanges once under b_services. A missing resource contract or atomic ownership prevents dataset use. Tests are conditional, not a claim they occurred. This PCR fixes volumetric oven-transfer KF as the conditional method, not an undefined future procedure. Independently qualify actual dye/finish/trim matrices, sample-size response, actual vial versus oven temperature, water extraction endpoint, residual water and nonaqueous cross-response. Validate sequential-run working-medium memory/drift with interleaved blank/certified-water checks and documented fresh-medium replacement; a single startup blank cannot establish later selectivity. Check residual water by an independent water-sensitive assay and compare a representative subset with an independently validated orthogonal water method. Calibration/blank/recovery limits and uncertainty are fixed before results from the required dataset uncertainty budget, not fitted to pass. The cited lint-cotton study supports these controls, not finished-towel validation or universal temperature/time/sample settings. Stratified samples are simple random without replacement; retain population/sample sizes, IDs and design-aware ratio uncertainty. Existing protocol documentation records actual implementation of these PCR controls; its signature is not a substitute for evidence. Retain raw sample/blank titrant mL, standard-calibrated water titer mg/mL and the validated response calibration yielding water kg, with any evidenced recovery correction applied exactly once; no assumed unit recovery or unvalidated matrix correction. | m0_j; same_scope_water_w0_j; stratum_sample_m0; sample_w; blank; recovery; ratio_variance_covariance; exact_dry_source_scope; matrix_finish_trim_validation; vial_oven_temperature; sequence_blank_standard_fresh_medium_logs; residual_water_orthogonal_assay; population_sample_sizes; predeclared_uncertainty_acceptance; sample_blank_titrant_mL; calibrated_water_titer_mg_per_mL; actual_response_calibration; recorded_recovery_correction_once | r_h; d0_j; dry_basis_uncertainty | cotton-water-kf-2011 |
| c_water | water_uptake; water_release | Use only a complete, already validated source whose native output is cumulative external water uptake U_e and release E_e, separately in kg per one exact article/package carrier for a complete exposure-history episode e. The source must identify actual material/finish/trim composition, construction, original moisture state, carrier/pack geometry and permeability state, temperature/RH sequence, duration and transitions, direction-resolving measurement or model method, raw evidence, calibration, method validation, boundaries and uncertainty/covariance. A net wet-mass change, absolute net change, stable sealed mass, unqualified permeance/rate or another product/condition is not a directional source. Record its reviewed method/protocol/version and precise envelope before admission; no new scientific procedure is specified here. The source must independently constrain both directions, including simultaneous exchange; bounds alone are admissible only as bounded estimates with their validated coverage and limitations, never as measured point values. Assign each actual original carrier to disjoint episodes with start/end states matching the source history; do not multiply one endpoint-conditioned profile by a duration ratio or assume additivity after resetting moisture state. If an entire actual history is not covered, obtain a reviewed profile for that history or leave the interval incomplete. For n_e actually equivalent carriers sharing the same evidenced exposure episode, U=sum_e n_e*U_e and E=sum_e n_e*E_e; otherwise assign each carrier independently (n_e=1). Sum validated cumulative lower/upper limits with matching coverage; retain shared-source covariance and repeated-source correlation for uncertainty, not independent-error cancellation. These are cumulative kg, so apply no additional time, area or thickness multiplier, then report U/Q and E/Q separately. Include all responsible physical states with applicable sources, including returns and held waste, but exclude exposures already owned by an exact provider/waste-chain source. Whole-carrier and separately modelled components cannot overlap. A missing directional source/valid bound makes the inventory incomplete, never zero. If actual commissioning is necessary, first require an exact independently reviewed method and complete native-run resource/source contract (staff, instrument/lifetime, space, energy/water/reagents, samples, transport and altered residue/gas/liquid treatment), with atomic inventory ownership completed before use; no commissioning or routine test is presumed. Actual test specimens and their exchanges belong once to that test source and cannot also enter extrapolated operational exposure or qualified Q. | episode_ID; original_carrier_ID; exact_configuration; initial_final_state; exposure_history; reviewed_source_method_hash; n_e; cumulative_U_e_E_e; validated_bounds; covariance; provider_ownership; Q | U; E; U/Q; E/Q; propagated_directional_bounds |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | Every concrete product/service/waste flow is unbound. Only reference Number of items and Units of items support is bound from hash-verified retained official originals; this is historical support, not fresh remote state. Before dataset use, verify actual object, material/state, type/direction, native property/unit and compartment for every realized row plus reference/property/unit-group through direct official response; retain immutable response, retrieval receipt, SHA256 and applicability. Reject approximate matches; retain unverified status until complete. | Original records, independent reconciliation and uncertainty register |
| q_evidence | retail | Use the complete cohort and all associated resource intervals, actual supplier geography/technology/date and per-configuration collection. Record instrument calibration/range/resolution, operator, raw units, uncertainty and reconciliation residuals. Missing quantity, identity, source vector, claim outcome or final fate is unknown, never zero. Positive occurrence and documented absence are separate records. Propagate measurement, source allocation, estimated lifetime and stock carryover uncertainty. | Original records, independent reconciliation and uncertainty register |
| q_scope | retail | Classification evidence establishes household-textile retail and stall admission. The market listing establishes bath towels at a real stall; the manufacturer page independently illustrates cotton terry construction. Neither proves that this manufacturer supplies that stall or provides retail measurements. Brand-specific dimensions, GSM, wash temperature and shrinkage are not category constants. Foreground protocols are prospective author-defined accounting methods, not measurements already made or regulatory performance requirements. | Original records, independent reconciliation and uncertainty register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | Require Q>0, all entitlements closed, configuration strata, count/mass ledgers, each native numerator and Q denominator, complete sources/resource ownership, actual final waste chain, validated cumulative directional water profiles/coverage and both water directions, unbound identities and missing-data assessment. Prospective waste scenarios and missing directional sources cannot satisfy final completeness. Incomplete items make the concrete dataset incomplete. Enforce fixed a_upstream/physical_source_basis/economic_source_pool and c_carry_vectors, matched direct demands and actual target payment resources; a supplier method signature or aggregate conservation alone is insufficient. |  |
| v_dedupe | retail | Check no repurchase of original-pack burden, no second upstream G/R, no whole-carrier/child duplication, mutually exclusive direct/residual/already-attributed paths, no freight/waste-chain overlap and one normalization. Verify by actual component, stage, interval and source hash. |  |
| v_projection | retail | EN/ZH reference, cards, units, conditions, negations, rules, formulas, protocols and sources must substantively align; inspect actual projected fields and links. Finite measurement passing is not scientific, translation or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive market-stall retail foreground dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Retail modelling for the same declared configuration, route, source boundary and period |
| excluded_use | Lifetime towel performance comparison, store/Internet sales, customer laundering or full CPC-leaf extrapolation |
| required_metadata | Trader/site and dates; physical stall evidence; original entitlement and towel configuration IDs; cotton/terry construction, actual trims/finish/dimensions; net mass and humidity basis; Q and claim closure; original pack BOM; source geography/technology/time, complete source vectors and allocation; storage, transport, waste chains and uncertainty; unverified identities. |
| required_quality_disclosure | Use the complete cohort and all associated resource intervals, actual supplier geography/technology/date and per-configuration collection. Record instrument calibration/range/resolution, operator, raw units, uncertainty and reconciliation residuals. Missing quantity, identity, source vector, claim outcome or final fate is unknown, never zero. Positive occurrence and documented absence are separate records. Propagate measurement, source allocation, estimated lifetime and stock carryover uncertainty. |
| update_trigger | Recollect and recalculate when material, configuration, route, supplier, pack, allocation driver, deadline or source resources change. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Explicit market-stall admission; no activity factor. |
| unsd-62432 | official_guidance | UNSD CPC 3.0 subclass 62432; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62432 | Household-textile retail leaf and made-up textile scope; this PCR is narrower. |
| romford-towels | handbook | Romford Market, Tony’s Towels and Bedding; https://www.romford-market.co.uk/tonystowelsandbedding.html | Direct market listing establishes a bath-towel stall case; not cotton composition or a particular supply chain. |
| ikea-towel | handbook | IKEA VÅGSJÖN bath towel product page; https://www.ikea.com.tw/en/products/bath-textiles/towels/vagsjon-art-40576255 | Cotton-terry finished-class illustration, not brand eligibility, nominal-mass default or proof of supply to the stall. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Direct monitoring/mass balance and allocation/subdivision/sensitivity hierarchy; bounded comparable-textile/physical/economic hierarchy and full-inventory implementation are candidate PCR policy, not universal physical causality, GHG endorsement or towel apparatus validation. |
| cotton-water-kf-2011 | method_factor | Montalvo, Von Hoven and Cheuk (2011), JCS15:189–205, USDA author record — https://www.ars.usda.gov/research/publications/publication/?seqNo115=259935 | Water-specific volumetric oven-KF, sample sequence/working-medium and residual-water/orthogonal validation controls; original lint study, not finished dyed/trimmed towel validation or directional exchange evidence. No numerical settings adopted. |
