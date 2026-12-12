---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-watches-clocks-and-jewellery
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive market-stall retail of new unstone-set sterling-silver finger rings

## 1. Scope and Applicability

New finished solid sterling-silver finger rings without stones, enamel, applied plating or lacquer, physically handed over at staffed market stalls. Solid means the body is silver alloy throughout, not silver-coated base metal; open and closed bands, cast and fabricated shapes, soldered construction and different sizes, widths, masses and makers are admitted. The class has one declared bulk precious-metal alloy system with actual solder separately characterized, allowing explicit metal provenance, assay and recovery accounting without gemstone or coating supply chains. Each configuration g declares alloy, solder, dimensions, finish, actual manufacturing route and original supplied packaging. No brand or individual SKU determines eligibility. A ring is one wearable object, not a gram of silver or an order basket.

Exclude stone-set, plated, lacquered, enamelled or mixed-body-metal rings, silver-coated base-metal goods, watches/clocks, other jewellery forms, used/refurbished goods, and permanent-shop or remote-order delivery. Their material, functional or channel boundaries need separate methodology. Retail resizing by cutting/soldering or manufacturing sold as a service is outside this unchanged finished-goods route; manual fitting of an adjustable ring is included. Actual cohort damage, claim, cleaning and waste liabilities remain counted, and repaired goods cannot become new qualified output. No equivalence across sizes/designs or consumer lifetime is claimed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-watches-clocks-and-jewellery |
| classification_refs | CPC 3.0 62454; narrower |
| covered_products | New finished solid sterling-silver finger rings without stones, enamel, applied plating or lacquer, physically handed over at staffed market stalls. Solid means the body is silver alloy throughout, not silver-coated base metal; open and closed bands, cast and fabricated shapes, soldered construction and different sizes, widths, masses and makers are admitted. The class has one declared bulk precious-metal alloy system with actual solder separately characterized, allowing explicit metal provenance, assay and recovery accounting without gemstone or coating supply chains. Each configuration g declares alloy, solder, dimensions, finish, actual manufacturing route and original supplied packaging. No brand or individual SKU determines eligibility. A ring is one wearable object, not a gram of silver or an order basket. |
| excluded_products | Exclude stone-set, plated, lacquered, enamelled or mixed-body-metal rings, silver-coated base-metal goods, watches/clocks, other jewellery forms, used/refurbished goods, and permanent-shop or remote-order delivery. Their material, functional or channel boundaries need separate methodology. Retail resizing by cutting/soldering or manufacturing sold as a service is outside this unchanged finished-goods route; manual fitting of an adjustable ring is included. Actual cohort damage, claim, cleaning and waste liabilities remain counted, and repaired goods cannot become new qualified output. No equivalence across sizes/designs or consumer lifetime is claimed. |
| representative_product | Complete sterling-silver rings across makers and alloy/design configurations |
| production_route | Manufacture -> supplier dispatch -> road freight/storage -> market-stall handover -> return/claim and waste closure |
| market_state | New complete ring with declared original supplied configuration g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive staffed market-stall retail delivery of sterling-silver rings |
| How much | One fulfilled original entitlement for one complete ring of g |
| How well | Originally accepted new complete configuration retained after cohort closure; exact size/design and alloy condition disclosed |
| How long or cycle | One declared dispatch-to-return/claim-horizon cohort; final responsible waste closure required |
| reference_flow_link | retained_delivery |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive fulfilled ring retail delivery |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g; alloy/solder/finish/body configuration; supplied packaging; size and dimensions; acceptance and original IDs; actual market-stall/provider; geography/period; return/claim horizon; Q; source gates; ownership; unresolved identities and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | One reference flow is one fulfilled original entitlement under c_output, not alloy kilograms, a sales price or a staff hour. |
| native_units | all inventory rows | Native measured property | Item(s); kg; h; m2*h; kWh; tkm | Keep native numerators; divide by Q once. 1000 kg = 1 t and 60 min = 1 h; measure mass, area and time separately. No density, nominal mass or size/design conversion is supplied. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New complete rings at supplier dispatch, with full upstream manufacture sources |
| starting_condition_role | goods_inclusive_retail_service |
| product_classification_scope | CPC 3.0 62454; narrower |
| recursive_input_rule | Never recursively substitute this retail service for original manufacturing; carry prior-custody vectors by original IDs once |
| upstream_dataset_requirement | Verified g-specific cradle-to-dispatch sources and disjoint exact service component factors |
| disclosure | Actual configuration, supplier gates, custody, treatment closure, missing identities/data and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New finished solid sterling-silver finger rings without stones, enamel, applied plating or lacquer, physically handed over at staffed market stalls. Solid means the body is silver alloy throughout, not silver-coated base metal; open and closed bands, cast and fabricated shapes, soldered construction and different sizes, widths, masses and makers are admitted. The class has one declared bulk precious-metal alloy system with actual solder separately characterized, allowing explicit metal provenance, assay and recovery accounting without gemstone or coating supply chains. Each configuration g declares alloy, solder, dimensions, finish, actual manufacturing route and original supplied packaging. No brand or individual SKU determines eligibility. A ring is one wearable object, not a gram of silver or an order basket. | unsd-624; unsd-62454; elements-stall; elements-ring; plated-contrast |
| gates | retail | Goods start at extraction or the declared recycled-feedstock collection gate and include ore processing/refining, actual alloying and solder inputs, casting or sheet/wire fabrication, joining, finishing/polishing, actual assay/hallmark operations, original packaging, losses, capital and transport through supplier dispatch. Recycled feedstock carries collection/sorting/reprocessing burdens with explicit prior-system cut-off; no avoided-primary credit. Retail covers all subsequent transport, off-stall secure storage, pitch/display, handling/fitting, cleaning, payment, returns and responsible final waste. Split upstream and current retail gates explicitly. Consumer travel, use and later consumer end-of-life are outside this delivery service. |  |
| alloy_and_care | retail | Verify each g by supplier composition and finish records, actual ring inspection and jurisdiction-specific assay/hallmark or applicable exemption evidence. Sterling/925 is a fineness designation, not evidence that the remainder is all copper or that actual silver fraction is exactly 0.925; assay/batch composition and solder masses govern the material inventory. A silver hallmark alone does not prove absence of plating: the official plated-silver guidance explicitly covers silver-hallmarked plated articles. Preserve this contrary evidence and require finish evidence separately. The retained seller-ring source lists the example as out of stock and supplies neither current sales quantities nor proof of absent coating for every article; actual instances need their own checks. Dry-storage/care statements are case instructions, not a zero-energy assumption or universal cleaning recipe. Include actual tarnish-prevention, cleaning and resulting residues in verified service sources; no routine laboratory occurrence is presumed. | hallmark; plated-contrast; elements-ring |
| ownership | retail | Goods own the ring, solder and original supplied packaging through supplier dispatch; never add contained silver, copper or solder again as purchased inputs. Freight owns vehicle/driver/energy/road and maintenance. Storage owns off-stall secure facilities, including actual safe/security systems; stall owns its pitch/shelter and included utilities; handling owns staff, tools, display and fitting equipment absent from those sources. Payment owns disjoint terminal/network resources. Direct electricity covers only measured retail electricity excluded from every service factor. Physical waste outputs add no second treatment factor. Each service contract fixes included components and gates; one component has one owner even when distinct assets operate simultaneously. |  |
| occurrence | retail | At every site/stage require signed occurrence or evidenced absence from reconciled material/equipment registers, inspection and supplier component records; missing records mean incomplete. No added retail bag is presumed. Actual added packaging requires its own atomic manufacture/first-use/reuse/stock protocol before completeness. The ring waste carrier excludes removed packaging and cleaning residues; the carton carrier is conditional on actual original corrugated cartons accepted with their characterized attached components. Recovered ring fragments may remain one measured silver-alloy carrier only under the same exact accepting contract; separately dispatched children retire the parent mass first and require separate atomic rows. Any actual chemical, cloth, protective film, metal-bearing liquid, polishing dust or environmental exchange requires exact state/species/direction/medium and a verified source component or separate card/protocol; no generic waste or intact-ring input conceals it. For direct external exchanges require a reviewed condition-specific measurement or cumulative-transfer method with units, exposure, blanks, bounds and uncertainty; sum disjoint cumulative kg without an extra time multiplier. If unavailable, mark the actual instance incomplete, never zero or inferred from net mass. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive market-stall retail of new unstone-set sterling-silver finger rings | required | Admitted physical market-stall cohort | foreground | retained_delivery |

### Process: Goods-inclusive market-stall retail of new unstone-set sterling-silver finger rings (`retail`)

#### Inputs

##### Product flows

###### New complete unstone-set sterling-silver finger ring (`ring_goods`)

Physical original ring configuration g, including original supplied packaging; no separately purchased alloy constituent. c_goods defines consumed original IDs and the exact manufacture/earlier-custody factor. Repeat separately by g; no performance-equivalent pooling. Damaged internal returns remain ledger movements, not new intact goods.

- Selected flow: New complete unstone-set sterling-silver finger ring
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

###### Off-stall ring storage service (`storage`)

Exact storage room/locker and condition interval; actual building/safe/rack/security capital, lighting, climate control, electricity, tarnish-prevention, cleaning and residues must be evidenced in X_storage. Scope follows actual product instructions; no default dry-storage zero energy. Separate from stall space.

- Selected flow: Off-stall ring storage service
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

###### Staffed ring handling and fitting service (`handling`)

Native staff person-hours for exact receipt/display/fitting/packing/claims operations. X_handling includes tools/display capital and actual cleaning materials, electricity, water and complete residue handling not owned by storage/stall/payment; any included compound has its exact ingredient/emission accounting in the verified service source. No routine laboratory test is asserted. Actual retail-stage verification is an exclusive component of this service under verification_resources, with its actual run resources and native service basis kept separate.

- Selected flow: Staffed ring handling and fitting service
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

Only separately metered retail electricity excluded from all bounded-service factors, including actual lighting or powered retail equipment. Supplier generation/transmission losses belong to its compatible supply source; do not duplicate them. Absence is evidence-based, not inferred from sterling-silver ring wear.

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

###### Complete discarded ring treatment-chain service (`ring_chain`)

Exact receiver contract accepting the whole discarded ring carrier in its measured condition, including damaged rings and recovered same-alloy fragments only when accepted under this exact same contract; c_waste fixes unique first entry and all downstream final treatment. No forced dismantling if the complete carrier source is verified; separate descendants before any additional treatment card.

- Selected flow: Complete discarded ring treatment-chain service
- Flow property / unit: Mass / kg
- Amount rule: E_ring/Q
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

###### Goods-inclusive fulfilled ring retail delivery (`retained_delivery`)

One fulfilled original entitlement for one retained complete new ring of g; Q and acceptance follow c_output. No equivalence across sizes/designs, masses or alloy/solder configurations is implied. This service output does not add a second manufactured ring.

- Selected flow: Goods-inclusive fulfilled ring retail delivery
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: cp_stock
- Sources: 

###### Customer-retained sterling-silver ring carrier (`retained_carrier`)

Physical companion output by actual complete-original configuration and handover state, including retained compensation or nonconforming carriers. Repeat separately by state; neither damaged nor rejected states are described as intact new goods. H follows c_output; only original accepted fulfilment contributes Q. This physical output adds no second manufacture factor.

- Selected flow: Customer-retained sterling-silver ring carrier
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

###### Discarded complete sterling-silver ring carrier (`ring_waste`)

Net actual handoff of the complete discarded ring in receiver-accepted state, intact, damaged or same-contract recovered fragments as specifically recorded. Removed packaging/residues are excluded. Mass includes attached components only; separated descendants leave this carrier before their own rows. Physical output only; treatment belongs to ring_chain.

- Selected flow: Discarded complete sterling-silver ring carrier
- Flow property / unit: Mass / kg
- Amount rule: N_ring/Q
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
| pool | retail | For each resource component B use three exclusive paths: already-attributed target vector X is retained once; directly observed target quantities are retained once; for a gross shared pool first subtract every beneficiary direct vector, R=B-sum_all_direct, then X_target=direct_target+R*d_target/sum_all_d. Preserve setup, idle, failed and zero-output resources in the responsible pool. Negative residuals or zero driver denominators block closure. If native activity A_target>0 construct exact source factor X_target/A_target and apply A_target/Q; if A_target=0 retain X_target/Q as an explicitly attributed resource vector, never divide by zero or drop it. Do not reallocate already-attributed X or apply a second B/D. For actual verification components only, verification_resources governs the full/partial/already-attributed paths and takes precedence over this generic expression. Here the generic B scope is after receipt-proven F_c complete-component resources and their matched full demand have been removed together. sum_all_direct contains only the J_c partial direct D vectors, never Full again because Full has already been removed from this generic B. direct_target is the target J_c partial direct contribution; every d/sum_all_d uses only measured remaining d_res demand of J_c in that same component/interval. The generic target expression is the J_c contribution only; target Full contributions are added once outside it under verification_resources. An already-residual or complete-target source never undergoes another gross-pool subtraction/allocation. This clarification does not change other service drivers or routes.  The complete/partial same-component coverage and remaining-demand definitions apply to ALL shared retail components; verification_resources adds run-specific collection only where verification actually occurs. Complete Full resources and their matching whole demand leave together, partial D removes only its measured covered same-component demand, and residual shares use remaining J demand only; never infer demand removal from D/B or another component direct coverage. Reconstruct an already-residual source original B=R+sum original Full+sum original D with full coverage receipts; R alone is not proof of full closure. R=0 uses direct vectors without dividing by zero.|
| verification_resources | retail | Apply only to actual verification runs; no routine test is presumed. Before outcomes the quality/performing-laboratory owner fixes request/run/specimen/original-g/lot/cohort IDs, actual method/configuration, performing stage, component/source version, interval start/end and all served runs/users including other lots, failures, setup and idle owners. At each run/interval and batch close retain signed original instrument/work/reservation/space logs and calibrated meter/scale/clock records with range, resolution, synchronization, drift checks and uncertainty; a method/configuration/result label is not equal resource demand. For each physical component c use its complete all-beneficiary scope I_c. F_c contains only runs/users with receipt-proven COMPLETE component vectors Full_rc; remove their vectors and exactly matching covered physical demand together. J_c=I_c minus F_c retains partially direct and unassigned runs. For each r in J_c retain partial direct resource D_rc and measured remaining demand d_res_rc, excluding only that same component's direct-covered demand slices; unrelated shared/background benefit remains. For a gross source R_c=B_c-sum_Fc(Full_rc)-sum_Jc(D_rc); an already-residual source uses its reconciled R_c without deducting the same covered resources again. For positive remaining demand, X_target,c=sum_target_Fc(Full_rc)+sum_target_Jc(D_rc)+R_c*sum_target_Jc(d_res_rc)/sum_all_Jc(d_res_rc). Already-attributed complete target X is an exclusive alternative that bypasses this reconstruction and every charged shared numerator. Source mode, full/partial coverage, matched removed/remaining demand and all beneficiaries must be auditable. Instrument running resources use actual component-meter/load-trace attribution; time ratios are allowed only within validated same operating-state strata with measured equal resource per instrument-hour, otherwise attributable measured energy/resources are required. Instrument original capital uses assigned exclusive operating plus committed-idle instrument-hours over that asset's all-user evidenced lifetime hours under capital; an already lifetime-attributed component is not charged again. Staff uses actual task person-hours; space uses measured occupied m2*h; each water/reagent/material uses its own measured native run quantity; shared-process quantities require calibrated flow/mass traces integrated over exclusive recorded run work intervals. Simultaneous inseparable use requires actual per-run attributable native quantities; a whole-process trace alone is insufficient and missing attribution stays incomplete, never run-count allocation. Courier and residue treatment keep actual consignment/state/route and final-stage resource records with their matching all-beneficiary physical drivers and exclusive source ownership; missing causal driver/coverage stays incomplete. Preserve all setup/idle/failed resources. If R_c=0 retain Full/D only without division; nonzero R_c with zero remaining driver stays an absolute named original-stage/cohort owner vector and incomplete allocation, never a fabricated rate or transfer to later sales. Missing actual run records is not evidence of absence. Sum actual target components into V_verify_target once; all-run totals/counts are diagnostic only, never a target factor or a multiplier on actual target vectors. Upstream verification remains solely in its already-covered supplier source; retail verification is a disjoint current component of handling. Specimen original manufacture already in goods is not another run input; preserve actual sample retirement/parent-child quantities and actual residues once under the existing original-ID stage ledger. Never multiply actual run/specimen resources by estimated nonsampled population or repeat them in emission extrapolation. Assemble the complete current service vector before one exact C/T carry of independently evidenced original-ID shares; already-carried shares are not deducted twice. A_handling remains actual measured person-hours of the declared handling contract. Include test staff time once only when that contract owns the measured person-hours; a purchased run or resource vector never invents staff hours. Add the exclusive actual verification vector to the complete handling source under c_services; positive A_handling uses final net X_handling/A_handling with A_handling/Q, or the exclusive absolute component path at zero A_handling. Q=0 retains original-cohort absolute resources and incomplete normalization. |
| capital | retail | Allocate each actual asset manufacture and terminal disposal vector by target/all-user lifetime service drivers: ring/tool operating hours, shelter/storage area-hours, vehicle kilometres. Include idle/setup within the same lifetime accounting. Actual replacement parts and maintenance are disjoint from whole-asset manufacture. Road capital uses target vehicle-km/all-user vehicle-km across the same road segment lifetime; actual load-related and non-load common-service maintenance components follow c_road_maintenance with original applicable equation/domain/calibration, axle/LEF and all-user traffic; no extra named PCR-method approval or universal exponent. Update measured and estimated all-user lifetime drivers at each reporting period. At retirement/replacement recompute every affected beneficiary allocation from actual all-life drivers, including prior cohorts; retain original records but issue versioned correction receipts for each changed beneficiary vector and its downstream carry-forward. Reconcile corrected shares to one without assigning forecast error or the remaining correction to the final cohort. A zero-use asset retains its responsible absolute resources and incomplete allocation status until its causal owner and driver basis are resolved. Unknown lifetime totals require declared uncertainty and reviewed estimation evidence, not a default useful life. |
| upstream | retail | Subdivide refining, alloying, forming, finishing and assay stages using direct resource records. Shared same-alloy melt/forming batches allocate residual resources by actual mass of all useful same-gate output after direct attribution; casting gates/sprues and internal scrap remain internal recirculation, with every remelt counted and no repeated external metal purchase. Before observing results, define the causal common-gate campaign: same declared alloy/process specification, identified production order, fixed start/end dates or predeclared order-completion gate, and traceably linked repair/remelt/retry batches for that order. Failed/rejected batches remain in that campaign. Fix its allocation denominator in advance as all qualified useful output mass at that common gate for all beneficiaries after direct attribution; no selected successful batch or charged-feed denominator. A successor is admitted only through the predeclared same-order retry/remelt link, never chosen after seeing yield to absorb losses. If the complete campaign has no positive qualified output, retain its absolute resources with the campaign owner and mark allocation incomplete; do not divide or transfer the burden to an unrelated later campaign. Machining uses metered machine time and hand finishing person-time. For joint recovered metals or mine products without a demonstrable physical causal subdivision, fix economic allocation at the same joint-output gate: residual B times m_k*p_k/sum_all(m_j*p_j), using all useful products, measured payable dry mass and documented same-period gate prices on one currency/date basis; no retail ring prices, waste revenue or assumed price ratio. Apply once after direct subtraction; preserve original provider allocation evidence and sensitivity. Recycled metal uses the declared cut-off with actual recovery resources, no avoided virgin credit. Retail rejects are waste until independently documented end-of-waste recovery; the retail generator retains final-fate evidence responsibility with recycling component charges fixed by recovery_boundary, and takes no speculative metal-value credit. |
| cohort | retail | Allocate resource vectors to original physical IDs with direct traces first; shared storage/stall uses actual occupied area-time, handling uses logged person-time, and freight follows c_freight. Failed-sale resources remain with the responsible offered g cohort. Carry the actual vectors of unsold/externally transferred IDs forward, including current retail vectors; do not charge them now and again at later sale. A permanent display/fitting-asset transfer is an outgoing transfer with a receipt. Q=0 cohorts carry their absolute vectors and cannot issue a normalized dataset. Never allocate by price or presume a return rate. |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | cp_stock | foreground_records | Original ring IDs; g; alloy/solder/finish/body state; composition; hallmark/exemption; supplied components; e; acceptance; O/P/I/G/R/C/T/J/L; net and gross kg; condition; vectors | Stock owner checks configuration and original acceptance at receipt/handover/return; scans each ID and weighs net ring and gross consignment independently on calibrated scales. Distinguish financial refund, physical return, replacement and retained fulfilment; damaged states remain explicit. Apply c_output/c_stock/c_goods; keep g-specific count and independent mass balance, then native amount per reference flow | Item(s); kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_metal | retail | cp_metal | foreground_records | g; body/solder component IDs; gross ring mass; actual container tare; dry condition; measured or supplier-separated solder mass; assay/batch fractions and uncertainty; finish declaration; hallmark/exemption; original methods and calibration; actual verification request/run/specimen/original cohort and performing-stage owner; exact component/source/configuration/interval and every run/user; gross/residual/already-attributed source mode; B_c/F_c/Full_rc/J_c/D_rc; paired covered/remaining physical d_res_rc and removal receipts; calibrated operating/reserved instrument h, task person*h, occupied m2*h, metered energy/water/each reagent/material, actual courier/residue/final stage; all-user lifetime/correction receipts; X_target,c/V_verify_target; exact service/native and C/T continuation; zero-driver owner/unknowns | Quality owner obtains actual batch composition and separate solder process records, inspects finish and records calibrated gross-minus-container-tare ring mass at receipt by configuration/lot. Verify assay method/sample basis and uncertainty, never infer exact composition from a stamp. No destructive assay is mandated; if one actually occurs its exact method/configuration/result-specific run records fix sample IDs, staff time, instrument operating/lifetime time, space area-time, energy, water, each reagent, courier and final residues. Executing quality/laboratory and source owners collect the actual run/component records, calibration and all-beneficiary physical attribution under verification_resources; directly sum the complete actual target run vectors without an all-run count mean. All these resources and specimen loss belong once to the performing upstream or retail stage. Destroyed specimens cannot enter Q. Missing composition or finish proof prevents complete instances. Apply c_metal; reconcile body plus solder against independently measured ring net mass and preserve original composition uncertainty | kg; mass fraction; actual verification component units: instrument h; person*h; m2*h; kWh; measured reagent/water/material native units; resource vectors separate | Every event and opening/closing reconciliation; each actual verification run/interval and batch closure | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_sources | retail | cp_sources | foreground_records | Supplier; stage gates; raw component vector B; direct/all-user drivers; manufacture and earlier-custody vectors; source native denominator; capital lifetime/maintenance; actual all-life drivers and original/corrected beneficiary receipts; predefined common-gate campaign/order/retry links and all-qualified denominator; whole-hardware BOM inclusion/exclusion and asset IDs; included utilities; waste completion; all_component_I_F_J; complete_Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; all_useful_gate_outputs; payable_assay_fraction; comparable_gate_price_transactions; source_period_currency_date; production_dispatch_closing_vectors; donor_receiver_gate_and_collection_owner; actual_recovery_reject_receipts | Source owner obtains original supplier resource records and gate/component contracts for each exact g and bounded service; verify source hashes, upstream common-gate allocation and pool/capital ownership. Obtain the campaign definition before yield is known and reconcile every linked failed/retry batch to its fixed common gate and all-qualified denominator. At asset retirement obtain actual all-life totals, recompute all affected prior beneficiary vectors, and issue versioned correction receipts while retaining originals; never load the final cohort with forecast error. Verify whole-hardware BOM against distinct storage/network asset records so included components cannot acquire another owner. Reject unidentified quantitative components; do not derive manufacturing from a retail invoice. Construct verified exact X/A factors only after pool and outgoing-vector accounting; per reference flow through linked cards. For actual verification components, audit verification_resources complete/partial coverage, matched J_c remaining demand and source mode before using pool or a native service factor. Preserve already-residual/target vectors without another deduction; no all-event/all-run count mean may replace the actual target vector.  For every actual shared service, collect complete/partial direct resources and matched same-component removed/remaining demand, not verification only. Source owner supplies economic_source actual all-output payable-mass/value/period/stock records and recovery_boundary exclusive donor/receiver collection/reprocessing inventories; no default coefficients or optional method choice.| native component units; currency; currency/payable dry kg; kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_activity | retail | cp_activity | foreground_records | Site/component; occupied m2; interval start/end; person-minutes; lifetime hours; metered kWh; circuits; terminal hours; typed payment event IDs/counts, processing seconds, network bytes, storage byte-hours, B_h, direct D_h,e, residual-only matching R_h,t, complete matching event counts and all-user drivers, hardware configuration/BOM and distinct asset ownership, remote lifetime totals and original/corrected beneficiary allocations; cleaning resource/residue IDs; component_I_F_J; complete_Full_h_e; partial_D_h_e; matched_covered_demand; d_res_h_e; remaining_matching_event_population; homogeneous_residual_state_proof; original_B_reconstruction | Operations owner logs setup/idle/display/manual fitting/handling/closure intervals and measured areas; electricity owner retains calibrated meter interval readings and circuit ownership. Payment owner reconciles authorization/capture/refund/failure against exact hardware-period B_h, all direct D_h,e, residual-only matching pools and the same complete event denominators, including failures. Verify all-user same-hardware physical drivers and exclude hardware BOM overlap; retain already-attributed vectors only on the exclusive alternative path. Reconcile terminal plus remote vectors before one C/T deduction. Record actual cleaning and independent absence evidence; no inferred zero from no sales. Apply c_services/pool/capital and carry C/T vectors; normalize native activities per reference flow once. Verify that all residual hardware drivers/counts use J_h remaining demand after paired direct coverage; retain actual homogeneous remaining-event intensity evidence for the existing optional algebraic mean representation, not matching labels.| m2*h; h; kWh | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_freight | retail | cp_freight | foreground_records | Tour and base ID; each leg; actual km; calibrated gross consignment kg; all beneficiaries; loaded/empty; energy/driver/vehicle/road components; direct attribution; C/T vectors; component_Full_partial_D; matched_covered_load_distance; remaining_d_res; original_B; road_work_cause; original_model_domain_calibration; actual_axle_LEF; all_user_segment_period_traffic | Transport owner pairs signed consignments with calibrated weights and odometer/GPS road distance, defines full closed tours including empty returns, obtains vehicle/road source resources and all-beneficiary drivers before c_freight. Retain failed delivery and collection journeys. Use c_freight to obtain exact attributed source and native tkm per reference flow. Retain exact component direct-demand pairing and original B reconstruction. Road engineering owner supplies actual c_road_maintenance cause/work and original model/coefficient/domain/calibration/all-user records; normal missing physical data cannot select economics.| kg; km; tkm | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_waste | retail | cp_waste | foreground_records | Parent/child/carrier ID; exact state/material; generation; open/close stock; gross dispatch/physical return; first chain entry E_s; stage and contract IDs; acceptance/completion; kg; directional transfers; final fate and responsibility | Waste owner independently weighs carriers with calibrated gross-minus-container-tare records at each generation/handoff/return and checks receiver material acceptance. Log state changes and retired parents without losing mass. Obtain final-treatment completion and every failed stage resource; custody alone is insufficient. If external transfer occurs apply the exact reviewed occurrence method, not stock-loss inference. Reconcile c_waste; E_s/Q for complete-chain native kg, N_s/Q for net waste handoff per reference flow | kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_occurrence | retail | cp_occurrence | foreground_records | Site/period/stage; inspection and component list; occurrence/absence; exact species/direction/medium; original method and units; exposure history; cumulative kg; detection bounds; uncertainty; incomplete components | Responsible operator reconciles site inspections, actual material/equipment logs and supplier contracts; environmental specialist independently verifies original condition-specific transfer evidence and method before any exchange estimate. Missing identity or method is unresolved, not zero. Match each occurrence to one owner/card or record incomplete scope; sum compatible nonoverlapping kg and normalize per reference flow | native method units | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail | Q=sum_e q_e. q_e=1 only where one original entitlement e is finally fulfilled by one originally accepted, complete new ring p of declared g retained by the customer after the declared return/claim horizon. Each retained p belongs to one e; exactly one originally accepted p is designated to fulfil e. H counts all finally customer-retained original carriers by actual handover state, including additional compensation; these extra carriers never create additional Q. H=sum original-ID gross dispatch minus physical returns after closure, with G/R movements paired before counting unique retained IDs. Replacements under e do not create extra e; rejected, destroyed, cancelled-without-retention and internal transfers give no new Q. A financial refund alone neither proves physical return nor cancels a fulfilled retained original entitlement; record financial and physical events separately. | e; p; g; acceptance; retention; cp_stock | Q; H |  |
| c_stock | retail | For each original-ID cohort: O+P+I+R=G+C+T+J+L. O is opening stock, P newly externally acquired stock and I external prior-custody stock; these incoming sets are mutually disjoint. G gross customer dispatch, R actual physical return, C closing stock, T other outward stock transfer, J retired-to-measured-waste original rings and L separately retired irrecoverably lost original IDs; C/T are mutually disjoint, and an outgoing ID may originate in O/P/I. Repeated internal movements stay in G/R, never become new P/I. Track damaged returns by actual state in the ledger, not as a new intact-product input. J counts original IDs once; fragment descendants never become extra original rings. Unknown-location loss L is not measured J or a measured environmental release. Record last custody/condition, searches, estimated missing original mass and uncertainty without fabricated treatment. Loss liability and unresolved exchanges remain explicit. Count and independently measured mass ledgers are distinct. | O; P; I; R; G; C; T; J; L; cp_stock | reconciled original-ID stock |  |
| economic_source | retail | For the existing upstream economic joint-metal/mine branch, lock the component gate and source assessment period before calculation. List every useful output and actual destination, including production retained in closing stock, and all disjoint Full/partial direct vectors; denominator includes every remaining residual beneficiary after complete-component F removal. m_j and p_j must use the same payable dry-kg basis; record actual assay/payable fraction and price-unit conversion, not a nominal metal price applied to gross concentrate. Use the same source period, currency/date and undistorted gate values for every output; document quantity-weighted comparable transactions and brand/related-party/supply-constraint distortions, never a chosen favourable quote. Missing, zero or negative useful-product values, unknown destination or zero sum(m*p) prevent that pool factor; do not omit useful output, count disposal fees as revenue or invent prices. Add disjoint direct resources once and reconcile original full B from residual and all original direct vectors. Retain actual gate-value sensitivity. Stock vectors follow original opening plus production equals disjoint dispatch, closing and other transfers; losses and responsible treatment remain once. Only actual dispatch vector over matching independently measured actual dispatched output is an admitted source factor, never full-period production over dispatch. Existing usable physical methods cannot be changed because normal data are missing. | source_gate_period; all_useful_outputs; destinations; original_B_Full_D_R; payable_mass; assay_payable_fraction; gate_price_unit_conversion; same_period_gate_transactions; currency_date; value_distortions; source_opening_production_dispatch_closing_other_vectors; actual_dispatch_D; sensitivity | economic_output_vectors; actual_dispatch_factor | ghg-product-2011 |
| c_goods | retail | N_g=count((O union P union I) minus (C union T)) for each g, including consumed original IDs that were later lost/rejected/wasted and retained sale rings. V_goods=sum incoming original manufacture plus inherited earlier-custody vectors minus the exact corresponding vectors carried by C/T. Goods factor for g is V_goods_g/N_g and its card activity N_g/Q; do not pool different configurations as performance equivalents. Current retail vectors are excluded from V_goods. Independently reconcile inherited vectors; no proxy by changed current wet/gross mass. If N_g=0 with a responsible nonzero vector, retain that absolute vector/Q explicitly. | O; P; I; C; T; original vectors; cp_stock; cp_sources | N_g; V_goods_g |  |
| recovery_boundary | retail | Keep the existing recycled-content/cut-off method: donor original manufacture/use is not transferred or credited; the receiver owns actual recovery/preprocessing and responsible process rejects. Source records fix the actual recovery take-over gate: dedicated recovered-stream collection starts that receiver source; mixed-waste collection before take-over remains donor waste collection. Each actual leg/equipment/work component has one owner; split combined original records before admitting both sources. Classification as waste until evidenced recovery does not permit duplicate resource ownership. Retail generator retains final-fate evidence responsibility under c_waste, while recycling resource charges use this allocation boundary. For each virgin/recycled source s reconcile actual production/opening/dispatch/closing vectors under economic_source stock clause irrespective of allocation basis; f_s=V_dispatch,s/D_dispatch,s uses matching actual useful metal dispatched on its measured assay/mass basis. Actual input vector=sum_s(m_s*f_s), with actual source-matched m_s, not total virgin+recycled vector over a recycled-only denominator. Internal sprue/scrap/remelt never restarts external manufacture or cuts off already owned resources. Recovery/mine useful co-metals follow the existing upstream method and economic_source full-output conditions. Final receiver recovery/reject-treatment receipts remain required; transfer custody alone is not final completion. This full-LCI implementation is candidate PCR policy informed by GHG Product9.3.6, not source endorsement. | donor_receiver_component_ids; take_over_gate; collection_leg_owner; recovery_preprocessing_reject_resources; source_m_s; dispatch_vectors_D; assay_mass_basis; final_recovery_reject_receipts | source_factors; input_vector; exclusive_recovery_ownership | ghg-product-2011 |
| c_metal | retail | For each g and physical part b (body and actual solder), independently measured net dry mass m_b in kg and verified mass fractions w_bk give contained metal m_k=sum_b(m_b*w_bk). Require sum_k w_bk=1 within analytical uncertainty, retaining uncharacterized remainder explicitly. Kilogram conversion is measured grams/1000; no ring-size, density or 925-stamp substitution. This is contained-material reconciliation, never an extra purchased silver input or a new retail reference. | m_b; w_bk; cp_metal | m_k; composition closure |  |
| c_services | retail | A_storage=sum occupied m2*h; A_stall=sum occupied m2*h on the separate stall boundary; A_handling=sum staff minutes/60; A_payment=terminal active/setup/idle hours attributable to this retail cohort. For each j collect raw activity, apply pool to resources with its physical driver, then carry C/T current vectors forward: X_j=attributed current resources minus current resources carried by C/T. For A_j>0 use X_j/A_j as the exact service source and A_j/Q as native card activity. Retain attributable X_j/Q at zero A_j. Electricity E_gross is independently metered kWh attributed by calibrated circuit/interval records after all other users and service-owned electricity are removed. For each identical supply/time stratum carry the exact C/T kWh and associated supply vectors forward, E=E_gross-E_C-E_T; use E/Q once. Never remove observed readings or current retail resources twice. Payment first assembles terminal and remote component vectors, then performs the C/T carry-forward deduction exactly once on that complete vector. For every exact hardware/component h and period, remote compute uses measured busy core-seconds across all allocated cores on the same hardware configuration, network uses transferred bytes and separately owned storage uses retained byte-hours, covering all users and typed authorization/capture/refund/failure events. Let I_h cover every beneficiary of the same component/period. F_h has receipt-proven complete vectors Full_h,e and their matching whole demand removed together; J_h=I_h minus F_h retains all partially direct events. D_h,e is only disjoint partial direct resource within J_h; R_h=B_h-sum_F Full_h,e-sum_J D_h,e, retaining failed/setup/idle resources. Measure remaining d_res,h,e after exactly that component direct-covered demand removal; another component direct resource never removes this demand. Every following d sum uses J_h remaining demand only. For predefined matching type t, R_h,t=R_h*sum_matching_J d_res/sum_all_J d_res. Preserve the existing homogeneous branch only with measured equal residual resource per remaining matching event within its validated hardware/state stratum: target residual=(R_h,t/n_matching_J)*n_target_matching_J, with that identical complete remaining matching population including failures. Matching labels alone are insufficient. Otherwise target residual=R_h*sum_target_J d_res/sum_all_J d_res. X_target,h=sum_target_F Full_h,e+sum_target_J D_h,e+target residual. Do not average direct vectors or add them again. R_h=0 uses Full/D only without division; nonzero R_h with zero/unknown remaining demand retains absolute named responsibility and incomplete allocation. Already-residual R_h is not deducted again; reconstruct original B_h=R_h+all original Full/D with full receipts before claiming coverage. An already-attributed complete X_target,h is an exclusive alternative that bypasses both direct reconstruction and residual allocation. Whole-server manufacture/disposal and its included processors, memory, disks, network interface and other BOM components have one owner; do not add their separate manufacture again. A separate storage or network hardware factor is admitted only for a demonstrably distinct asset excluded from the whole-server source; assign each component/source gate explicitly. Whole-server resources use the matched same-hardware compute driver and all its users, while distinct storage/network assets use their own declared physical drivers. Remote capital uses the corresponding all-user lifetime driver and the capital rule: retirement revisions correct all affected prior beneficiaries through versioned receipts, not a remainder charged to the last cohort. Zero-use periods retain responsible absolute vectors and incomplete allocation status; unknown remote totals mean incomplete, not fee-based estimates. Assemble these exact remote vectors with terminal vectors before the single C/T deduction already specified. | area; time; staff minutes; meter kWh; typed events; component resources; C; T; cp_activity; cp_sources; component_I_F_J; Full_h_e; partial_D_h_e; matched_covered_demand; d_res_h_e; remaining_matching_population; homogeneous_state_evidence; original_B_reconstruction | A_storage; A_stall; A_handling; A_payment; E_gross; E; X_j |  |
| c_road_maintenance | freight | Road/source owner separates actual work components by engineering work records, pavement/structure condition and diagnosed distress cause, not an arbitrary burden percentage. Direct exclusive work is removed with its matching demand. For load-related remainder, retain the applicable original segment/pavement/vehicle/axle-type model and its native equation, coefficient source/version/hash, load/structure/terminal-condition applicability, calibration/validation and uncertainty. Where the applicable model uses load equivalency, calculate E_j=sum over actual passages and axle groups (n_axles*LEF_actual*segment_km); LEF is dimensionless relative to the declared reference axle, E has equivalent-axle-km. Use actual axle grouping, spacing and calibrated load records (vehicle plus payload) and matching pavement type/structure/serviceability; coefficients cannot be copied from an illustrative table or universal axle exponent. Apply the same method to ALL user classes in the same segment/lane/direction and period; V_load,j=R_load*E_remaining,j/sum_all_remaining E under pool. Do not multiply lane/direction proportions again after traffic has already been restricted. For separately evidenced non-load common-service work use V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km as this PCR usage-attribution convention; it is not a claim of equal pavement damage. Mixed load/non-load work requires an evidenced component inventory split, not the same entire vector under both drivers. Keep original resource B/Full/D/R closure and complete tour vehicle-use driver before cargo allocation; road V enters tour B once. Missing diagnosis, source equation/coefficients, traffic or calibration is actual evidence incompleteness; no newly invented test, coefficient or economic bypass. FHWA HCAS supports distinguishing capacity/load/distress responsibilities as cost guidance; the full-LCI vector split and non-load vehicle-km rule are authored candidate PCR policy. | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_freight | retail | A_freight=sum_leg actual consignment gross kg*actual road km/1000 in tkm, with independent consignment weights. Define a closed tour from departure to return to the dispatch base and all beneficiary consignments before allocating empty legs. For each vehicle/driver/energy component remove complete F vector Full and matching whole demand together; retain partially direct beneficiaries in J. R=B-sum_F Full-sum_J D; for j in J use X_j=D_j+R*d_res,j/sum_J d_res, adding target Full once. d_res is actual remaining same-component loaded kg-km after exactly measured direct-covered load-distance removal; full independently observed A_freight remains unchanged. Keep complete empty-return resources in B, never infer demand from D/B. Then subtract actual current vectors carried by C/T once. Source factor X_target/A_freight, card A_freight/Q. Already-attributed transport X is used once without another allocation. Zero-loaded-activity failed tours retain responsible X/Q. Road capital and wear follow capital independently; no distance-only fuel or rated-power fallback. | gross kg; road km; closed tour; all beneficiaries; B; direct vectors; C; T; cp_freight; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_load_distance; d_res; original_B_reconstruction | A_freight; X_freight |  |
| c_waste | retail | For each physical carrier state s in kg: W_open+J_s+I_s+R_s+T_in+M_in=D_s+W_close+T_out+M_out. J_s is measured generation, I external incoming, D gross outward dispatch, R receiver physical return, T state transformation and M measured/bounded external material exchange. Net physical handoff N_s=D_s-R_s; N_s is not generation or chain entry. E_s is unique first entry into the verified complete-chain contract; charge its exact complete-chain source once as E_s/Q kg. Re-dispatch, rejection and internal stages do not create new E_s; complete-chain B retains every actual partial/failed stage, even at zero accepted mass, using attributable X/Q when E_s=0. Retire parent measured mass before children enter, retaining lineage and resources. Every carrier needs final treatment completion evidence, all stage IDs and discharged responsibility. Interim custody receipts reconcile stock but never prove final treatment; outstanding W_close/responsibility blocks complete closure even after custody transfer. | W_open; J_s; I_s; R_s; T_in; M_in; D_s; W_close; T_out; M_out; E_s; cp_waste | N_s; E_s; waste closure |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | retail | All concrete flow identities are unverified. Before use obtain direct official response and hash-bound receipt for exact product/service/waste state, flow type, property/unit and compartment where applicable; verify official EN/ZH names and dataset status. Count support alone does not bind rings or service identity. | Original responses; receipt hashes; applicability decision |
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
| allowed_use | Exact declared new sterling-silver ring g and physical market-stall delivery boundary after complete evidence |
| excluded_use | Exclude stone-set, plated, lacquered, enamelled or mixed-body-metal rings, silver-coated base-metal goods, watches/clocks, other jewellery forms, used/refurbished goods, and permanent-shop or remote-order delivery. Their material, functional or channel boundaries need separate methodology. Retail resizing by cutting/soldering or manufacturing sold as a service is outside this unchanged finished-goods route; manual fitting of an adjustable ring is included. Actual cohort damage, claim, cleaning and waste liabilities remain counted, and repaired goods cannot become new qualified output. No equivalence across sizes/designs or consumer lifetime is claimed. |
| required_metadata | All required qualifiers, raw-to-normalized lineage, service contracts, native units, original-ID/entitlement mapping and source hashes |
| required_quality_disclosure | Identity status, missingness, uncertainty, all conditional exchanges, final treatment and qualification status |
| update_trigger | Configuration, gate, supplier, site, method, custody, treatment or identity evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC Version 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market stalls are admitted; no inventory factors |
| unsd-62454 | official_guidance | UNSD CPC Version 3.0 subclass 62454; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62454 | Jewellery group 382 and clocks/watches group 484; supports the narrower class mapping |
| elements-stall | handbook | Elements by Nature, Spitalfields stall; https://elementsbynature.co.uk/stores/spitalfields/ | Primary seller explicitly identifies a table stall; brand/location is a case only |
| elements-ring | handbook | Elements by Nature, Plain Adjustable Ring; https://elementsbynature.co.uk/product/plain-adjustable-silver/ | Sterling ring class offered through Spitalfields, out of stock; care case; no measured sales, mass, absent-finish guarantee or default factor |
| hallmark | official_guidance | GOV.UK, Hallmarking: practical guidance - summary; https://www.gov.uk/government/publications/hallmarking-guidance-notes/hallmarking-is-the-law-guidance-summary | Independent fineness identification; actual jurisdiction evidence required, no assay composition or universal legal claim |
| plated-contrast | official_guidance | British Hallmarking Council, Permitted descriptions for gold plated silver articles in the UK; https://www.gov.uk/government/publications/gold-plated-silver-articles-guidance-on-description/permitted-descriptions-for-gold-plated-silver-articles-in-the-uk | Contrary evidence: silver hallmark may accompany plating; separate finish evidence is mandatory; numeric coating limits are not adopted |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70,73–74,77; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical relationships that can be established and used, then other relationship such as economic value when unavailable; actual price representativeness. Knowing a physical mechanism is not evidence of a usable allocation relationship. Full-LCI application and fixed branch choice are authored PCR policy. |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA 1997 Federal Highway Cost Allocation Study, Executive Summary, Allocation of 2000 Federal Highway Program Costs. Cost responsibility source supports capacity/load/distress distinction, not a direct environmental-LCI allocation standard; candidate PCR operationalization explicit. |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA Traffic Monitoring Guide2022 AppendixF §§F.1–F.3: actual axle-group/load counts, applicable pavement-specific LEF, observed/forecast traffic and lane/direction matching. No illustrative coefficient or universal axle exponent adopted. |

