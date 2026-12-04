---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-photographic-optical-and-precision-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Goods-inclusive fair-stall retail of new passive handheld binoculars

## 1. Scope and Applicability

New complete passive handheld binoculars, with two optical paths, manual focusing or a declared fixed-focus configuration, across brands, prism layouts, glass/coatings, body materials, magnifications and objective diameters. One binocular is one complete paired optical instrument, not two tubes. Supplied case, strap, caps and original packaging belong to its actual supplied configuration g. The admitted route is staffed temporary fair/market-stall retail with physical handover; demonstrate only the actual manual optical operation. Each g preserves performance, supplied components and upstream route. No single brand, aperture, weight or magnification determines eligibility. This is a narrower class than photographic/optical/precision equipment.

Exclude electronically stabilized, digital, thermal, laser-ranging or night-vision instruments because their powered operating/charging and electronic waste routes differ; exclude monoculars, mounted astronomical systems, spectacles, used/refurbished goods, repair/manufacturing sold as services, permanent-store and online-order delivery routes. Retail custody repairs or replacement liabilities arising in this cohort remain included as responsibilities; a repaired instrument is not promoted to new qualified output. This PCR supplies no cross-configuration optical-performance equivalence or consumer-use lifetime.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-photographic-optical-and-precision-equipment |
| classification_refs | CPC 3.0 62452; narrower |
| covered_products | New complete passive handheld binoculars, with two optical paths, manual focusing or a declared fixed-focus configuration, across brands, prism layouts, glass/coatings, body materials, magnifications and objective diameters. One binocular is one complete paired optical instrument, not two tubes. Supplied case, strap, caps and original packaging belong to its actual supplied configuration g. The admitted route is staffed temporary fair/market-stall retail with physical handover; demonstrate only the actual manual optical operation. Each g preserves performance, supplied components and upstream route. No single brand, aperture, weight or magnification determines eligibility. This is a narrower class than photographic/optical/precision equipment. |
| excluded_products | Exclude electronically stabilized, digital, thermal, laser-ranging or night-vision instruments because their powered operating/charging and electronic waste routes differ; exclude monoculars, mounted astronomical systems, spectacles, used/refurbished goods, repair/manufacturing sold as services, permanent-store and online-order delivery routes. Retail custody repairs or replacement liabilities arising in this cohort remain included as responsibilities; a repaired instrument is not promoted to new qualified output. This PCR supplies no cross-configuration optical-performance equivalence or consumer-use lifetime. |
| representative_product | Complete passive binoculars across makers and optical configurations |
| production_route | Manufacture -> supplier dispatch -> road freight/storage -> temporary fair-stall handover -> return/claim and waste closure |
| market_state | New complete instrument with declared original supplied configuration g |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive staffed fair-stall retail delivery of passive binoculars |
| How much | One fulfilled original entitlement for one complete instrument of g |
| How well | Originally accepted new complete configuration retained after cohort closure; exact optical performance disclosed |
| How long or cycle | One declared dispatch-to-return/claim-horizon cohort; final responsible waste closure required |
| reference_flow_link | retained_delivery |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive fulfilled binocular retail delivery |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g; prism/optical/coating/body configuration; supplied components; manual/fixed focus; acceptance and original IDs; actual fair-stall/provider; geography/period; return/claim horizon; Q; source gates; ownership; unresolved identities and uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | One reference flow is one fulfilled original entitlement under c_output, not two optical tubes, kilograms, a sales price or a powered-equipment hour. |
| native_units | all inventory rows | Native measured property | Item(s); kg; h; m2*h; kWh; tkm | Keep native numerators; divide by Q once. 1000 kg = 1 t and 60 min = 1 h; measure mass, area and time separately. No density, nominal mass or optical-performance conversion is supplied. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New complete binoculars at supplier dispatch, with full upstream manufacture sources |
| starting_condition_role | goods_inclusive_retail_service |
| product_classification_scope | CPC 3.0 62452; narrower |
| recursive_input_rule | Never recursively substitute this retail service for original manufacturing; carry prior-custody vectors by original IDs once |
| upstream_dataset_requirement | Verified g-specific cradle-to-dispatch sources and disjoint exact service component factors |
| disclosure | Actual configuration, supplier gates, custody, treatment closure, missing identities/data and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | New complete passive handheld binoculars, with two optical paths, manual focusing or a declared fixed-focus configuration, across brands, prism layouts, glass/coatings, body materials, magnifications and objective diameters. One binocular is one complete paired optical instrument, not two tubes. Supplied case, strap, caps and original packaging belong to its actual supplied configuration g. The admitted route is staffed temporary fair/market-stall retail with physical handover; demonstrate only the actual manual optical operation. Each g preserves performance, supplied components and upstream route. No single brand, aperture, weight or magnification determines eligibility. This is a narrower class than photographic/optical/precision equipment. | unsd-624; unsd-62452; birdfair-exhibitors; eyebrook-2018 |
| gates | retail | Goods start at resource extraction and include glass melting/forming, grinding/polishing/coating, prism and lens assembly, housing/armour manufacture, seals and actual fill gas, final alignment/inspection, supplied components and packaging, losses, capital and freight through supplier dispatch. Retail starts there and includes all subsequent freight, off-stall storage, setup, display/demonstration, sale, payment, cleaning, returns and responsible waste through closure. Raw-material and component providers require compatible full upstream sources; no recursive retail input substitutes for missing manufacturing. Consumer travel, use and eventual consumer end-of-life lie outside this declared delivery service. |  |
| optics | retail | Record original product instructions by g, optical configuration, absence of powered functions, acceptance criteria, lens/body condition and humidity/shock exposure. Supplier instructions govern care for that configuration; Nikon precautions are a handling-risk example, not universal permission to apply alcohol or water to other coatings. Do not invent cleaning or testing occurrence. Every actual cleaning material, energy input and residue is covered exactly once by the verified handling service or a separately authored atomic card. Passive viewing needs no electric-power input to the binocular itself; this does not establish absence of stall/storage/payment electricity. Demo instruments stay stock until permanent asset dedication; at dedication transfer their inherited vector once into display capital and never also charge full goods manufacture. Their later used sale is outside this new-goods reference. | nikon-precautions |
| ownership | retail | Goods own the intact instrument and supplied components/packaging through supplier dispatch; never add lenses, glass constituents, fill gas or supplied case again as purchased inputs. Freight owns vehicle, driver, energy, road components and maintenance. Storage owns only off-stall facilities; stall-space owns pitch/shelter and included utilities/cleaning; handling owns staff, tools and demonstration capital absent from these sources. Payment owns disjoint terminal/network/provider resources. Electricity card covers only metered retail electricity excluded from every service source. Product/carrier waste cards describe physical handoff, not a second treatment factor. Each service contract lists included/excluded components and gates; simultaneous independent assets can coexist, but one component cannot have two owners. |  |
| occurrence | retail | For each actual site, period, g and service stage retain positive occurrence/absence evidence. Missing records never mean zero. The listed complete discarded binocular carrier and intact original transport-carton carrier require verified receiver acceptance of that precise state/material assembly. Separated optical fragments, cloth, desiccant, plastic film, liquid, solvent vapour or other exchanges need their own state/medium-specific atomic cards and protocols before completeness; neither generic waste nor the intact goods card can conceal them. For a direct environmental exchange, require exact species/direction/medium and an independently reviewed measurement or condition-matched cumulative-transfer source with native units, exposure boundaries, detection limit, uncertainty and hash. Sum nonoverlapping cumulative kg directly without another time multiplier; internal contained gas or net stock mass is not evidence of external release. No field experiment is presumed. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Goods-inclusive fair-stall retail of new passive handheld binoculars | required | Admitted physical fair-stall cohort | foreground | retained_delivery |

### Process: Goods-inclusive fair-stall retail of new passive handheld binoculars (`retail`)

#### Inputs

##### Product flows

###### New complete passive handheld binocular (`binocular_goods`)

Physical original instrument configuration g, including supplied case/strap/caps and packaging. c_goods defines consumed original IDs and the exact manufacture/earlier-custody factor. Repeat separately by g; no performance-equivalent pooling. Damaged internal returns remain ledger movements, not new intact goods.

- Selected flow: New complete passive handheld binocular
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

###### Off-stall binocular storage service (`storage`)

Exact storage room/locker and condition interval; actual building/rack capital, climate control/dehumidification, electricity, desiccant/cleaning and residues must be evidenced in X_storage. Scope follows actual product instructions; no default dry-storage zero energy. Separate from stall space.

- Selected flow: Off-stall binocular storage service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_storage/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Temporary fair-stall space service (`stall`)

Exact pitch/marquee contract with occupied geometry, full setup/idle/close intervals, shelter capital, included utilities and cleaning/waste resources in X_stall. Shared event-site resources allocate by all-user occupied area-time under pool.

- Selected flow: Temporary fair-stall space service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_stall/Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: cp_activity
- Sources: 

###### Staffed binocular handling and manual-demonstration service (`handling`)

Native staff person-hours for exact receipt/display/focusing/packing/claims operations. X_handling includes tools/display capital and actual cleaning materials, electricity, water and complete residue handling not owned by storage/stall/payment; any included compound has its exact ingredient/emission accounting in the verified service source. No routine laboratory test is asserted.

- Selected flow: Staffed binocular handling and manual-demonstration service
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

Only separately metered retail electricity excluded from all bounded-service factors, including actual lighting or powered retail equipment. Supplier generation/transmission losses belong to its compatible supply source; do not duplicate them. Absence is evidence-based, not inferred from passive binocular operation. Under c_services separately retain raw E_meter, attributed E_attr and disjoint C/T carried quantities E_C/E_T; this card is only E/Q kWh where E=E_attr-E_C-E_T with the exact same supplier/interval factor. Carried quantities and original supply vectors enter later inherited custody once, not another current purchase.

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

###### Complete discarded binocular treatment-chain service (`binocular_chain`)

Exact receiver contract accepting the whole discarded instrument carrier in its measured condition, including damaged instruments when accepted; c_waste fixes unique first entry and all downstream final treatment. No forced dismantling if the complete carrier source is verified; separate descendants before any additional treatment card.

- Selected flow: Complete discarded binocular treatment-chain service
- Flow property / unit: Mass / kg
- Amount rule: E_binocular/Q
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

###### Goods-inclusive fulfilled binocular retail delivery (`retained_delivery`)

One fulfilled original entitlement for one retained complete new instrument of g; Q and acceptance follow c_output. No equivalence across optical capacities, masses or prism/coating configurations is implied. This service output does not add a second manufactured binocular.

- Selected flow: Goods-inclusive fulfilled binocular retail delivery
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: cp_stock
- Sources: 

###### Customer-retained passive binocular carrier (`retained_carrier`)

Physical companion output by actual complete-original configuration and handover state, including retained compensation or nonconforming carriers. Repeat separately by state; neither damaged nor rejected states are described as intact new goods. H follows c_output; only original accepted fulfilment contributes Q. This physical output adds no second manufacture factor.

- Selected flow: Customer-retained passive binocular carrier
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

###### Discarded complete passive binocular carrier (`binocular_waste`)

Net actual handoff of the complete discarded instrument in receiver-accepted state, intact or damaged as specifically recorded. Mass includes attached components only; separated descendants leave this carrier before their own rows. Physical output only; treatment belongs to binocular_chain.

- Selected flow: Discarded complete passive binocular carrier
- Flow property / unit: Mass / kg
- Amount rule: N_binocular/Q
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

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | retail | For each exact component k fix original source/version/gate/period, all beneficiaries I, target membership and actual native driver under capital/c_freight before allocation. F contains only beneficiaries whose complete directly observed vector Full and matching complete physical demand are removed together; J=I minus F retains partial-direct beneficiaries. Their disjoint partial direct vectors are T_j. Gross mode R=B-sum_F Full-sum_J T; already-residual mode uses the evidenced same R with original subtraction and demand-removal receipts unchanged; do not subtract again. For j in J independently measure d_remaining,j=d_total,j-d_covered,j in the SAME component/covered interval, then X_j=T_j+R*d_remaining,j/sum_J d_remaining. Full beneficiaries receive only Full. Direct work in a different component removes none of this demand; resource-value ratios cannot infer covered demand. Already-attributed exact target X is used unchanged, with no extra direct addition/share. Require nonnegative quantities, complete all-user/idle coverage and sum_all X=B. R=0 needs no division; positive R with zero/unknown remaining demand retains named causal absolute responsibility and incomplete attribution. Native full service A remains independently observed, not d_remaining; target factor=V_target/A with A/Q yields V_target/Q once, and positive zero-A X is absolute V_target/Q without invented activity. Preserve source versions and original-cohort corrections; no unrelated later cohort charge. Shared labour uses actual person-hours, space occupied area-hours and equipment occupied asset-hours, with component lifetime drivers under capital. Payment keeps c_services as the authoritative exact implementation; this rule does not restore provider averages. Assemble current target vectors before c_services carry; retain inherited component vectors separately, with exact already-net carry receipts or pre-export reconstruction, never a second C/T deduction. V_target is the sum of the actual target X_j component vectors; it is not an additional resource or another allocation. Where the fixed capital/component rule admits reserved-capacity-time when remaining actual use is zero, use independently evidenced reservations for that exact remaining component/interval with the same covered-demand exclusions and every reservation beneficiary; missing or zero use AND reservations with positive R remains absolute/incomplete. This rule preserves the more detailed payment implementation in c_services, including its source modes and zero-R branch. | ghg-product-2011 |
| capital | retail | Allocate each actual asset manufacture and terminal disposal vector by target/all-user lifetime service drivers: instrument/tool and payment-terminal operating/reserved hours, shelter/storage area-hours, vehicle kilometres; remote whole compute-server CPU-core-seconds, separate storage occupied byte-hours, network transferred bytes, and separately owned facility rack-footprint area-hours. The exact component and all users share the same physical driver and lifetime boundary. Include idle/setup and apply the c_services reserved-capacity-time rule when use is zero. Whole devices include their BOM components; extra parts are admitted only with proof they were excluded from the original source. Actual replacement parts and maintenance are disjoint from whole-asset manufacture. Asset owner records installation, actual accumulated total drivers, an evidence-based remaining-lifetime driver forecast, uncertainty and responsible users; allocate against actual-to-date plus forecast remaining all-user totals. Update the forecast at each reporting close and material use/lifetime change, reconcile already assigned vectors and issue traceable correction receipts. At retirement replace forecasts with actual total-life resources/drivers, true up all prior beneficiaries in proportion to their actual full-life drivers and reconcile cumulative allocations exactly to the actual asset vector; do not charge prior-user corrections entirely to the final cohort. If lifetime use is zero, allocate by evidenced lifetime reserved capacity-time; absent both, preserve the absolute owner liability as unresolved and do not claim complete zero burden. Road capital uses target vehicle-km/all-user vehicle-km across the same road segment lifetime; actual period maintenance/rehabilitation follows road_components, separating engineering cause/component inventories before applying an independently supported applicable load-response or explicit nonload service driver; no unspecified future vehicle/load contract or universal axle exponent. Unknown lifetime totals require declared uncertainty and reviewed estimation evidence, not a default useful life. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| upstream | retail | Subdivide glass, coating, machining and assembly by measured process resources first. Define each actual production campaign before observing its outcomes by supplier, equipment/process conditions, stage, start/end and common acceptance gate; do not choose a favourable period afterwards. Within a batch use pool for direct and residual resources, separately by resource component. Measured occupied fixture-volume times exposure time for all loaded heating/coating work and machine-minutes for machining are fixed capacity/occupancy drivers, not automatic energy/heat demand; manual labour uses actual person-time. Admit those occupied units for a particular operating component only with independent mechanism/controlled evidence of usable causal intensity at the actual material/state/cycle. Directly meter/subdivide heating, evaporation, electrical/shaft energy and other unequal-intensity components first; otherwise use uniquely usable actual physical demand under physical_source_basis with actual material/coating/loading, temperature/phase/cycle histories, sensible/latent/storage/loss/base-demand coverage and independent validation. No equal heat per fixture-volume-hour or equal electricity per machine-minute is presumed. Intrinsic unusability uses existing whole-pool economic_source_pool; obtainable missing component meters/state/validation stays missing_field_evidence. Preserve rejected-component, empty/failed-batch and rework vectors. At the campaign common gate pool those nonqualified vectors and allocate them to ALL qualified outputs of that same stage/campaign undefined in numerator and sum over qualified-output denominator. Combine each qualified output own direct/loaded-resource vector plus its nonqualified share before deriving the supplier native-output factor. The qualified set includes all beneficiary products at that gate, not only this PCR g; no output passes an earlier incomplete gate merely to enlarge the denominator. If a campaign has no qualified output or its qualified driver sum is zero, retain its absolute vector with named campaign responsibility and no normalized factor; carry only by documented causal continuation/repair to a linked later qualified campaign, reconcile once, or remain incomplete. The same-state/period useful-output mass key after subdivision requires physically comparable outputs providing the same material function and a source component causally governed by conserved common-material throughput or independently demonstrated equal component intensity; same material alone does not establish equal optical processing, coating or thermal demand. Nonqualifying components follow physical_source_basis or intrinsic-unusable economic_source_pool, not automatic mass allocation; waste receives no useful coproduct credit and its generator retains treatment. Mineral, chemical, energy and other unlike-function residual outputs use physical_source_basis only with uniquely identified usable actual output contributions. If underlying physical relationships intrinsically cannot be established OR USED for the whole residual pool, apply fixed whole-pool economic_source_pool. Obtainable missing meters/outputs/coefficients/validation/values remain missing_field_evidence, never an economic switch or new supplier-method contract. Unresolved branch is allocation_basis_unresolved with original engineer/custodian evidence. No generic glass yield, coating thickness, fill-gas mass, composition or waste credit is supplied. undefined, with complete/partial directly covered physical work removed together before residual sharing. Only after the comparable-function/causal-throughput gate above passes, the bounded mass production convention is R=B-sum_all Direct_j; X_j=Direct_j+R*m_j/sum_all useful m, with every useful finished stock output in the same state/gate/period and independently supported composition/moisture basis. Product-specific post-separation work does not remove its product from a still-joint mechanism. R=0 needs no division; positive R with missing/nonpositive valid denominator remains absolute/incomplete. All production branches retain original WIP/opening vectors and reconcile actual useful production to actual dispatch, finished stock, other transfers and responsible losses by original lot/component. Only V_actual_dispatch divides matching native D_dispatch at the source gate; no full production/smaller dispatch, inherited-stock reallocation or loss credit. Raw B is complete owned source; an evidenced already-residual R preserves original subtraction/demand receipts unchanged or reconstruct B before one subtraction. Exact complete already-allocated output vectors retain scope/version/stock lineage without a new share. | ghg-product-2011 |
| cohort | retail | Allocate resource vectors to original physical IDs with direct traces first; shared storage/stall uses actual occupied area-time, handling uses logged person-time, and freight follows c_freight. Failed-sale resources remain with the responsible offered g cohort. Carry the actual vectors of unsold/externally transferred IDs forward, including current retail vectors; do not charge them now and again at later sale. A permanent demonstration-asset transfer is an outgoing transfer with a receipt. Q=0 cohorts carry their absolute vectors and cannot issue a normalized dataset. Never allocate by price or presume a return rate. |  |
| component_lineage | retail | For actual separated children required by occurrence, trace each child original manufacture/earlier-custody vector; BOM mass alone is not that burden. Any remaining original common vector uses the fixed upstream/physical_source_basis/economic_source_pool branch only when actually applicable to its ORIGINAL stage with original-period evidence. Newly incurred separation resources are direct or pool-allocated by actual same-component work, separate from original vectors. Require sum_child vectors plus explicitly retained parent responsibility equal the original parent vector plus new resources; no parent-plus-child copies. Missing original evidence retains named parent-lineage responsibility/joint uncertainty; the whole vector moves once only with a genuinely jointly received same-parent child group under one matched receipt. Never invent joint reception, duplicate the whole vector to each child, assume receiver zero or claim unsupported donor credit. Complete-original N_g/C/T count rules are unchanged: a partial component movement is not a whole-original C/T count or whole-parent credit. Before completing a real recoverable component-transfer instance, add its actual state-specific card and matched child vector receipt, reconcile retained plus truly transferred original/history/current components once, and include only the evidenced actually transferred component vector in source/carry reconciliation without hiding it in an intact-instrument flow. If that receipt or original split is unresolved, retain parent responsibility and mark that instance incomplete; no future method contract or new PCR research is required. Irrecoverable waste children remain consumed original-goods responsibilities, not avoided-manufacture credits. | ghg-product-2011 |
| road_components | freight | Keep actual segment construction/end-of-life capital, matching full service-life all-user vehicle-km and target segment vehicle-km as the existing candidate common-road-service allocation convention, with justified remaining-life forecasts/uncertainty/true-up; this is not a universal axle-damage law. Bridges/tunnels actually used and excluded elsewhere remain in the owned numerator. For period maintenance/rehabilitation first separate actual engineering work/cause/component inventories and directly attributable work. Load-related pavement/structural components use the independently evidenced applicable segment pavement/distress/structural load-response or axle-equivalence model, calibrated actual vehicle-plus-payload axle loads/groups and passes, the same segment/lane/direction/period and full all-user class/load spectrum. For an admitted ESAL model the driver is sum_axle_groups(actual passes*applicable LEF*travelled segment km); each LEF must match actual axle group, pavement type/thickness or structural number and terminal serviceability/validity domain, never a universal exponent/example factor. Non-load/weather/common-service maintenance uses all-user actual same-segment vehicle-km as a declared candidate service convention. The actual load/nonload inventory separation must come from engineering work/cause records or an independently supported physical component model, not a modeller-selected percentage of total cost/resource B. Reconcile separate component vectors to complete road responsibility, then target vehicle resources join the closed tour once before consignment pool/c_freight attribution. Unknown component split, load model/data, user coverage or original gates remains incomplete with named absolute responsibility; do not omit road or reclassify an unknown load component as nonload. FHWA HCAS supports the load/capacity/distress distinction and TMG supports actual axle/LEF observations; neither establishes this full-LCI convention or validates an actual road model. | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | cp_stock | foreground_records | Original instrument IDs; g; optical path/prism/coating/body/fill state; supplied components; e; acceptance; O/P/I/G/R/C/T/J/L; net and gross kg; condition; vectors ; disjoint J/L disposition; loss location/fate status; recovery reversal and responsibility; child_original_constituent_vectors; original_parent_common_vectors; actual_separation_work; real_joint_group_receiver_receipt; retained_parent_responsibility; actual_component_transfer_receipt | Stock owner checks configuration and original acceptance at receipt/handover/return; scans each ID and weighs net instrument and gross consignment independently on calibrated scales. Distinguish financial refund, physical return, replacement and retained fulfilment; damaged states remain explicit. Apply c_output/c_stock/c_goods; keep g-specific count and independent mass balance, then native amount per reference flow Verify fixed upstream/component_lineage/road_components and exact source mode; missing original records are instance evidence gaps, not new allocation method selection. | Item(s); kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_sources | retail | cp_sources | foreground_records | Supplier; stage gates; raw component vector B; direct/all-user drivers; manufacture and earlier-custody vectors; source native denominator; capital lifetime/maintenance; included utilities; waste completion ; whole-device BOM/excluded parts; installation/actual accumulated all-user lifetime driver/remaining forecast/update/retirement true-up/correction receipts; predefined campaign/common qualified gate/all qualified outputs and corresponding physical drivers/rejected empty failed rework vectors/zero-qualified responsibility and causal continuation; source_mode; complete_Full_all; partial_direct_vectors; matched_same_component_total_covered_remaining_demand; source_branch_status; original_output_functions_quantities_states; primary_equations_units_validity_independent_validation; alluseful_gate_values_quantities_currency_dates; WIP_finished_actual_dispatch_vectors; carry_applied_status; exact_preexport_or_alreadynet_receipts; actual_resource_component_ID; capacity_vs_energy_function; material_coating_loading_temperature_phase_cycle_history; independently_observed_physical_thermal_energy_demand; sensible_latent_storage_loss_base_terms; equal_intensity_or_conserved_throughput_evidence; comparable_output_functions; matched_covered_remaining_thermal_demand | Source owner obtains original supplier resource records and gate/component contracts for each exact g and bounded service; verify source hashes, upstream common-gate allocation and pool/capital ownership. Reject unidentified quantitative components; do not derive manufacturing from a retail invoice. Construct verified exact X/A factors only after pool and outgoing-vector accounting; per reference flow through linked cards Verify disjoint whole devices, all-user lifetime drivers, forecast updates and retirement cumulative true-up under capital; verify upstream fixed common-gate all-qualified driver denominator and zero-qualified absolute-vector responsibility. Unknown or zero denominators never mean zero burden. For payment components, audit c_services complete/partial coverage, matched J_c remaining demand and source mode before using pool or a native service factor. Preserve already-residual/target vectors without another deduction; no all-event/all-run count mean may replace the actual target vector. Verify fixed upstream/component_lineage/road_components and exact source mode; missing original records are instance evidence gaps, not new allocation method selection. Audit upstream capacity/energy and comparable-function/mass applicability before sharing actual production or nonqualified campaign resources; no energy share from occupation alone. | native component units | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_upstream | retail | binocular_goods | Upstream source branch/stock originals | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | Source engineer and custodian record every actual common stage, useful-output function/state, original vector, fixed upstream branch and primary physical evidence or intrinsic unusability; measure all actual useful output quantities, fixture-volume-time/machine/person-time and same-material mass as applicable and applicable moisture and same-year gate values for economic_source_pool, all direct components and original WIP/finished/actual dispatch vectors. Reconcile all output resources and supplier/receiver receipts; missing usable inputs remain field gaps, not future method selection. | actual output/component native units; kg; kg dry matter; currency/native output | Each source/stage change and period/stock closure | Complete original production cohorts and stocks | Actual supplier stages and all useful recipients | per reference flow | Primary equations/calibration, full-output/vector/stock and quantity/value closure |
| cp_activity | retail | cp_activity | foreground_records | Site/component; occupied m2; interval start/end; person-minutes; lifetime hours; metered kWh; circuits; terminal hours; typed payment event IDs and actual per-event resources; cleaning resource/residue IDs ; E_meter/E_attr/E_C/E_T by supplier/circuit/interval; C/T original IDs and vector receipts; CPU-core-seconds/occupied byte-hours/transferred bytes/rack-area-hours; all users and reserved capacity-time; all actual event vectors; counts diagnostic only; V_payment_terminal/V_payment_remote/V_payment; single C/T deduction; component c/I_c/target membership and event or non-event owner; gross B_c and source gross/residual/already-attributed mode; F_c/Full_ic/full covered demand; J_c/D_ic/matched direct-covered and remaining d_res_ic; component/interval resource-demand removal receipts; all-user work/reservation raw traces and clock/meter calibration; R_c/X_target,c and sum target vectors; zero-driver original owner; diagnostic event counts only; source_mode; complete_Full_all; partial_direct_vectors; matched_same_component_total_covered_remaining_demand; source_branch_status; original_output_functions_quantities_states; primary_equations_units_validity_independent_validation; alluseful_gate_values_quantities_currency_dates; WIP_finished_actual_dispatch_vectors; carry_applied_status; exact_preexport_or_alreadynet_receipts | Operations owner logs setup/idle/display/manual demonstration/handling/closure intervals and measured areas; electricity owner retains calibrated meter interval readings and circuit ownership. Payment owner reconciles authorization/capture/refund/failure and provider resources. Record actual cleaning and independent absence evidence; no inferred zero from no sales. Apply c_services/pool/capital and carry C/T vectors; normalize native activities per reference flow once. Verify each component native physical driver, all users and original meter/reservation records; assemble complete terminal and remote V before one C/T deduction under c_services. Preserve E_meter/E_attr and transfer E_C/E_T with their supply vectors to receiving stock; net allocation never rewrites raw meters. Zero use follows reservation rules; zero use and zero reservations retain unresolved responsibility. Payment/provider owner obtains each complete component interval and reconciles Full/D resource and covered/residual demand slices for all users under c_services before directly summing actual target remote vectors; no event mean. Already-residual/attributed modes bypass repeated subtraction/allocation. Verify fixed upstream/component_lineage/road_components and exact source mode; missing original records are instance evidence gaps, not new allocation method selection. | m2*h; h; kWh; CPU-core*s; byte*h; byte; person-min; component reserved-capacity*h (cores, bytes or port bandwidth as actually recorded) | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_freight | retail | cp_freight | foreground_records | Tour and base ID; each leg; actual km; calibrated gross consignment kg; all beneficiaries; loaded/empty; energy/driver/vehicle/road components; direct attribution; C/T vectors; source_mode; complete_Full_all; partial_direct_vectors; matching_same_component_total_covered_remaining_tkm; engineering_work_cause_component_vectors; load_nonload_separation_evidence; alluser_axle_group_load_passes; LEF_domain_validation; carry_applied_status; exact_preexport_or_alreadynet_receipts | Transport owner pairs signed consignments with calibrated weights and odometer/GPS road distance, defines full closed tours including empty returns, obtains vehicle/road source resources and all-beneficiary drivers before c_freight. Retain failed delivery and collection journeys. Use c_freight to obtain exact attributed source and native tkm per reference flow Verify fixed upstream/component_lineage/road_components and exact source mode; missing original records are instance evidence gaps, not new allocation method selection. | kg; km; tkm | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_waste | retail | cp_waste | foreground_records | Parent/child/carrier ID; exact state/material; generation; open/close stock; gross dispatch/physical return; first chain entry E_s; stage and contract IDs; acceptance/completion; kg; directional transfers; final fate and responsibility | Waste owner independently weighs carriers with calibrated gross-minus-container-tare records at each generation/handoff/return and checks receiver material acceptance. Log state changes and retired parents without losing mass. Obtain final-treatment completion and every failed stage resource; custody alone is insufficient. If external transfer occurs apply the exact reviewed occurrence method, not stock-loss inference. Reconcile c_waste; E_s/Q for complete-chain native kg, N_s/Q for net waste handoff per reference flow | kg | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |
| cp_occurrence | retail | cp_occurrence | foreground_records | Site/period/stage; inspection and component list; occurrence/absence; exact species/direction/medium; original method and units; exposure history; cumulative kg; detection bounds; uncertainty; incomplete components | Responsible operator reconciles site inspections, actual material/equipment logs and supplier contracts; environmental specialist independently verifies original condition-specific transfer evidence and method before any exchange estimate. Missing identity or method is unresolved, not zero. Match each occurrence to one owner/card or record incomplete scope; sum compatible nonoverlapping kg and normalize per reference flow | native method units | Every event and opening/closing reconciliation | Full declared cohort through return/claim and final waste closure | All actual supplier, retail and responsible service sites | per reference flow | Owner-signed original records, calibration, timestamps, source hashes, coverage/missingness and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail | Q=sum_e q_e. q_e=1 only where one original entitlement e is finally fulfilled by one originally accepted, complete new instrument p of declared g retained by the customer after the declared return/claim horizon. Each retained p belongs to one e; exactly one originally accepted p is designated to fulfil e. H counts all finally customer-retained original carriers by actual handover state, including additional compensation; these extra carriers never create additional Q. H=sum original-ID gross dispatch minus physical returns after closure, with G/R movements paired before counting unique retained IDs. Replacements under e do not create extra e; rejected, destroyed, cancelled-without-retention and internal transfers give no new Q. A financial refund alone neither proves physical return nor cancels a fulfilled retained original entitlement; record financial and physical events separately. | e; p; g; acceptance; retention; cp_stock | Q; H |  |
| c_stock | retail | For each original-ID cohort: O+P+I+R=G+C+T+J+L. O is opening stock, P newly externally acquired stock and I external prior-custody stock; these incoming sets are mutually disjoint. G gross customer dispatch, R actual physical return, C closing stock, T other outward stock transfer, J measured/identified retired-to-waste original instruments, L lost original instruments removed from known custody with location/fate unresolved or separately evidenced. J and L are mutually exclusive dispositions; C/T are mutually disjoint, and an outgoing ID may originate in O/P/I. Repeated internal movements stay in G/R, never become new P/I. Track damaged returns by actual state in the ledger, not as a new intact-product input. J/L each count original IDs once; fragment descendants never become extra original instruments. L preserves original and accumulated burdens under c_goods/cohort, but is neither measured waste generation nor proof of environmental release or final fate. Later recovery reverses the same L entry before reclassification, without new manufacture. Unknown loss fate remains an explicit unresolved responsibility and prevents complete closure. Count and independently measured mass ledgers are distinct. | O; P; I; R; G; C; T; J; L; cp_stock | reconciled original-ID stock |  |
| c_goods | retail | N_g=count((O union P union I) minus (C union T)) for each g, including consumed original IDs that were later lost/rejected/wasted and retained sale instruments. V_goods=sum incoming original manufacture plus inherited earlier-custody vectors minus the exact corresponding vectors carried by C/T. Goods factor for g is V_goods_g/N_g and its card activity N_g/Q; do not pool different configurations as performance equivalents. Current retail vectors are excluded from V_goods. Independently reconcile inherited vectors; no proxy by changed current wet/gross mass. If N_g=0 with a responsible nonzero vector, retain that absolute vector/Q explicitly. Lost original IDs in L cannot enter the C/T deduction or be replaced by unevidenced waste quantities; retain manufacture/inherited burdens and separately unresolved fate. | O; P; I; C; T; original vectors; cp_stock; cp_sources | N_g; V_goods_g |  |
| c_services | retail | A_storage=sum occupied m2*h; A_stall=sum occupied m2*h on the separate stall boundary; A_handling=sum staff minutes/60; A_payment=terminal active/setup/idle hours attributable to this retail cohort. These A_j are observed native activities, not resource vectors. First collect raw activity and construct the full attributed current vector V_j using pool/capital; then once only subtract the exact current vectors of disjoint C/T original IDs: X_j=V_j-V_C,j-V_T,j. For A_j>0 the exact adjusted service factor is X_j/A_j and the card activity A_j/Q; preserve V_j and C/T receipts separately. At A_j=0 retain responsible X_j/Q without invented activity. For electricity separately by supplier/circuit/interval, retain raw calibrated E_meter kWh, derive E_attr after other users and service-owned electricity are removed under pool, allocate E_C and E_T to the actual C/T IDs using the same direct/residual physical driver, and set E=E_attr-E_C-E_T. The electricity card is E/Q kWh with that interval supply factor; E_C/E_T and their exact source vectors transfer once into later inherited custody, never disappear or recur as new consumption. Negative net values block reconciliation. For payment, construct V_payment_terminal and V_payment_remote completely BEFORE the single C/T subtraction. Remote resource pools are disjoint whole compute servers (CPU-core-seconds driver), separate storage devices (occupied byte-hours) and network devices (transferred bytes), plus separately owned facility space (rack-footprint area-hours); whole devices include their parts, so included memory/disks/chassis are not charged again. Actual component interval meters measure operational energy/ancillaries; manufacture/retirement follows capital with the matching all-user lifetime driver. For each component c, the payment/provider resource owner records its exact hardware/configuration, site, gate, source version, interval start/end, gross resource vector B_c, every event and non-event beneficiary I_c, target membership, actual native physical demand and calibration/time-alignment uncertainty. Provider capacity/work logs and calibrated meter readings cover the same complete interval, including setup, idle and failures. An unverified type/configuration/result label never substitutes for physical work. F_c contains only beneficiaries whose COMPLETE component vector Full_ic is evidenced as already attributed; remove each Full_ic and exactly its matched full physical-demand scope together. J_c=I_c minus F_c contains the remaining beneficiaries. For each i in J_c retain its measured partial direct vector D_ic and residual demand d_res_ic: remove only the demand slices physically covered by that same component direct vector, not unrelated shared/background demand. Partial direct work never by itself removes the whole event. Keep matched resource/demand removal receipts, covered and remaining intervals/CPU-core-seconds/byte-hours/bytes/area-hours, and all J_c members. For a gross source R_c=B_c-sum_Fc(Full_ic)-sum_Jc(D_ic). For an evidenced already-residual source use its recorded residual R_c without subtracting those same Full/D vectors again; retain the complete gross-to-residual reconciliation and their exclusive owners. With positive sum_Jc(d_res_ic), X_target,c=sum_target_Fc(Full_ic)+sum_target_Jc(D_ic)+R_c*sum_target_Jc(d_res_ic)/sum_all_Jc(d_res_ic). An already-attributed complete target component vector is the exclusive alternative: retain it once, outside this reconstruction and every charged residual numerator. A remaining component whose use driver is zero uses actual reserved capacity-time for that same remaining scope and interval, with the same matched direct-demand exclusions and every reservation beneficiary; never reuse an unadjusted all-event denominator. If remaining use and reservations are both zero while R_c is nonzero, retain the named provider/original-period absolute vector and incomplete allocation, with no free service or count factor. If R_c=0 retain only the evidenced Full/D contributions without division. Missing membership, physical demands, coverage receipts or negative residuals makes the source incomplete. After this actual physical allocation, V_payment_remote=sum_c(X_target,c): directly sum the target events' complete component vectors. Event-type totals/counts may be retained only as diagnostics; neither B_type/n_type nor a count-weighted reaverage may replace the target vectors, even for the same authorization/capture/refund/failure type, configuration and result. Sum each target contribution once, assemble V_payment=V_payment_terminal+V_payment_remote, then compute X_payment=V_payment-V_C,payment-V_T,payment once using exact original-ID current vectors. Raw terminal A_payment remains independently measured hours; positive A_payment uses X_payment/A_payment with A_payment/Q, and zero A_payment retains actual X_payment/Q on the exclusive absolute path. No component already carried or attributed is deducted, averaged or allocated again. Fees are not physical activity. For each exact C/T current-component receipt, declare whether the supplied V_j/V_payment or electricity E_attr has already had that same carry removed. Preserve an evidenced already-net source unchanged, or reconstruct its pre-export gross source before the single deduction above. Never subtract C/T again from an already-net source or on both component and assembled vectors; raw native meters/activities remain unchanged. | area; time; staff minutes; E_meter; E_attr; E_C; E_T; typed events; component physical drivers; reservations; full terminal and remote vectors; C; T; cp_activity; cp_sources; component_id; I_c; target_membership; source_mode; B_c; F_c; Full_ic; J_c; D_ic; covered_physical_demand; d_res_ic; removal_receipts; all_user_work_reservation_records; calibration; R_c; target_component_vectors; zero_driver_owner; diagnostic_event_counts; carry_applied_status; exact_preexport_or_alreadynet_receipts | A_storage; A_stall; A_handling; A_payment; E; V_j; X_j |  |
| c_freight | retail | A_freight=sum_leg independently weighed consignment gross kg*actual road km/1000 in tkm. Fix the closed departure-to-base-return tour and all beneficiaries before attribution, including empty/failed/return legs. B is the complete disjoint vehicle/driver/energy/capital/road vector, with road_components added once. For EACH component use pool Full/partial direct paths and independently matched total/covered/remaining cargo tkm demand, never subtract direct vectors then split R by the original full demand. Complete direct recipients receive Full only; partial recipients receive their D plus remaining-demand residual share; direct work in another component removes no demand here. The card A_freight is independently observed full native cargo tkm, not the residual demand or a resource vector. Assemble actual target V, then remove its exact current C/T vectors once under cohort/c_services with preexport/alreadynet receipts to obtain X_freight. Positive A_freight uses X_freight/A_freight times A_freight/Q once; zero-native responsible resources remain original-cohort absolute X/Q. Already-residual or complete-target sources retain their original receipts without another subtraction/share. R=0 requires no residual division; positive R with unknown/zero valid remaining demand stays absolute/incomplete under pool. Road native drivers are whole-vehicle segment use before cargo attribution, all-road-user denominators, never cargo tkm at the road gate or a second road charge. | gross kg; road km; closed tour; all beneficiaries; B; direct vectors; C; T; cp_freight; source_mode; complete_Full_all; partial_direct_vectors; matching_same_component_total_covered_remaining_tkm; road_component_cause_models; carry_applied_status; exact_preexport_or_alreadynet_receipts | A_freight; X_freight | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_waste | retail | For each physical carrier state s in kg: W_open+J_s+I_s+R_s+T_in+M_in=D_s+W_close+T_out+M_out. J_s is measured generation, I external incoming, D gross outward dispatch, R receiver physical return, T state transformation and M measured/bounded external material exchange. Net physical handoff N_s=D_s-R_s; N_s is not generation or chain entry. E_s is unique first entry into the verified complete-chain contract; charge its exact complete-chain source once as E_s/Q kg. Re-dispatch, rejection and internal stages do not create new E_s; complete-chain B retains every actual partial/failed stage, even at zero accepted mass, using attributable X/Q when E_s=0. Retire parent measured mass before children enter, retaining lineage and resources. Every carrier needs final treatment completion evidence, all stage IDs and discharged responsibility. Interim custody receipts reconcile stock but never prove final treatment; outstanding W_close/responsibility blocks complete closure even after custody transfer. | W_open; J_s; I_s; R_s; T_in; M_in; D_s; W_close; T_out; M_out; E_s; cp_waste | N_s; E_s; waste closure |  |
| economic_source_pool | All physically inseparable residual useful source outputs | Use only upstream physical_allocation_unusable, never an obtainable missing record. Fix the common actual production gate/period, all useful outputs, functions/native units, direct components and beneficiaries before outcomes. R_k=B_k-sum_all D_ik; each product i value v_i=sum_l q_il*p_il, with measured same-gate useful lot quantities including useful stocks and evidenced nonnegative comparable net gate prices in common currency/base date, quantity-weighted over the matched complete production year. Derive gate values from actual independent contracts or comparable same-product/condition markets after measured downstream cost removal; reject arbitrary related-party/brand effects or retail binocular prices for material/energy coproducts. Apply the same valuation to sold/transferred/unsold useful outputs. X_ik=D_ik+R_k*v_i/sum_all v, all useful products participate in the entire residual pool. No mixed physical/economic recipient weights, disposal-fee value, useful output relabelled waste, zero-value default or substitution credit. R=0 needs no division; positive R with missing/nonpositive sum value is absolute/incomplete, negative quantities/residual require correction. Direct post-separation work keeps its product in the joint denominator. Require sum_all X=B, exact native quantities, same-gate values and original-stock/actual-dispatch closure under upstream; original-period quantity/price/resource corrections update all same-original sold/held beneficiaries. Report actual annual gate-price min/max sensitivity for the same complete useful-output set; sensitivity cannot select another lower base method. This full-vector policy implements GHG physical-then-economic reasoning, not universal causal proof. An independently evidenced true zero gate value useful output remains explicitly in the full output set with v_i=0 and weight zero when the overall denominator is positive; never invent a positive price or delete the output. Missing/unreliable value is not true zero. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | goods upstream source pools | After the fixed upstream count/time/same-material mass branches and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use pool complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | retail | All concrete flow identities are unverified. Before use obtain direct official response and hash-bound receipt for exact product/service/waste state, flow type, property/unit and compartment where applicable; verify official EN/ZH names and dataset status. Count support alone does not bind binoculars or service identity. | Original responses; receipt hashes; applicability decision |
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
| allowed_use | Exact declared new passive binocular g and physical fair-stall delivery boundary after complete evidence |
| excluded_use | Exclude electronically stabilized, digital, thermal, laser-ranging or night-vision instruments because their powered operating/charging and electronic waste routes differ; exclude monoculars, mounted astronomical systems, spectacles, used/refurbished goods, repair/manufacturing sold as services, permanent-store and online-order delivery routes. Retail custody repairs or replacement liabilities arising in this cohort remain included as responsibilities; a repaired instrument is not promoted to new qualified output. This PCR supplies no cross-configuration optical-performance equivalence or consumer-use lifetime. |
| required_metadata | All required qualifiers, raw-to-normalized lineage, service contracts, native units, original-ID/entitlement mapping and source hashes |
| required_quality_disclosure | Identity status, missingness, uncertainty, all conditional exchanges, final treatment and qualification status |
| update_trigger | Configuration, gate, supplier, site, method, custody, treatment or identity evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| eyebrook-2018 | handbook | Eyebrook Wild Bird Feeds, August 2018 Newsletter, page 1; https://www.eyebrookwildbirdfeeds.co.uk/wp-content/uploads/2021/10/2018-Summer.pdf | Historical exhibitor primary report of fair stands selling binoculars; actual route example, not sales volumes or every stand eligibility |
| unsd-624 | official_guidance | UNSD CPC Version 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Admits market stalls; no inventory factor |
| unsd-62452 | official_guidance | UNSD CPC Version 3.0 subclass 62452; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62452 | Optical group483 scope and narrower binocular class; accepted mapping is governed separately, no inventory factor |
| birdfair-exhibitors | handbook | Global Birdfair, List of Exhibitors; https://globalbirdfair.org/list-of-exhibitors | Actual temporary fair optics exhibitors across brands; no measured sales/energy or assumption every stand sells |
| nikon-precautions | handbook | Nikon, Precautions, How to Use Binoculars; https://imaging.nikon.com/sport-optics/guide/binoculars/using/using_04/ | Example care/storage risks; exact g instructions govern; no universal solvent rule or consumption factor |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision/usable-physical then economic hierarchy; bounded optical campaign/component/same-material and full-inventory conventions are candidate PCR policy, not universal physical causality or actual source/model validation. |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | Base capacity versus load increments and maintenance/rehabilitation distress contribution; primary cost-responsibility guidance, not a full-LCI standard. Actual component engineering separation and nonload vehicle-km full-inventory policy are explicit candidate requirements here, no cost-share-to-resource conversion. |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | Actual axle groups/load spectra/WIM and domain-matched ESAL/LEF inputs; load contains vehicle and cargo, same lane/direction coverage. No table example, universal power exponent or unvalidated pavement model adopted. |
