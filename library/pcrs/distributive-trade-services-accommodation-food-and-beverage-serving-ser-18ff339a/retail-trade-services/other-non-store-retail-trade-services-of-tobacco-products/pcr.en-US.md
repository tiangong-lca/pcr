---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-tobacco-products
status: candidate
content_maturity: authored_methodology
language: en-US
sync_with: pcr.zh-CN.md
---

# Goods-inclusive vending retail of factory-sealed cigarette packs

## 1. Scope and Applicability

Factory-manufactured combustible tobacco cigarettes supplied in intact original sealed consumer packs by automated vending to final consumers. This reusable class spans brands, cigarette lengths, filtered/unfiltered construction, blend recipes, pack counts and pack materials. Configuration g fixes actual cigarette recipe/construction, cigarettes per pack, complete pack BOM including closures/films, lot, supplier, declared storage conditions and vending channel compatibility. Publish g separately; one pack is a service occurrence, not equal tobacco mass, smoking function or health/environmental equivalence across configurations. Sealed consumer packs define the counted delivery and preserve original upstream vectors; vending defines standby energy, machine availability, restocking and age-control boundaries. No arbitrary count, size, material or brand establishes eligibility.

Exclude loose tobacco, cigars, heated-tobacco sticks, e-liquids, nicotine pouches, herbal cigarettes, retailer manufacture/repacking, Internet/mail-order delivery and shop-counter sales. Exclude consumer travel, smoking, smoke exposure and consumer disposal of retained packs; report this downstream exclusion prominently. Retailer-responsible damaged/recalled stock and returned goods remain inside. Admission requires evidence that this vending route and the actual age-control method are lawful and functioning at the study place/time; this PCR grants no retail authorization. US FDA guidance illustrates jurisdiction-specific adult-only facility restrictions, not a global age or pack-size default. taspo is unavailable after March 2026; historical system evidence cannot verify a later transaction.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-tobacco-products |
| classification_refs | CPC 3.0 62428; narrower |
| covered_products | Factory-manufactured combustible tobacco cigarettes supplied in intact original sealed consumer packs by automated vending to final consumers. This reusable class spans brands, cigarette lengths, filtered/unfiltered construction, blend recipes, pack counts and pack materials. Configuration g fixes actual cigarette recipe/construction, cigarettes per pack, complete pack BOM including closures/films, lot, supplier, declared storage conditions and vending channel compatibility. Publish g separately; one pack is a service occurrence, not equal tobacco mass, smoking function or health/environmental equivalence across configurations. Sealed consumer packs define the counted delivery and preserve original upstream vectors; vending defines standby energy, machine availability, restocking and age-control boundaries. No arbitrary count, size, material or brand establishes eligibility. |
| excluded_products | Exclude loose tobacco, cigars, heated-tobacco sticks, e-liquids, nicotine pouches, herbal cigarettes, retailer manufacture/repacking, Internet/mail-order delivery and shop-counter sales. Exclude consumer travel, smoking, smoke exposure and consumer disposal of retained packs; report this downstream exclusion prominently. Retailer-responsible damaged/recalled stock and returned goods remain inside. Admission requires evidence that this vending route and the actual age-control method are lawful and functioning at the study place/time; this PCR grants no retail authorization. US FDA guidance illustrates jurisdiction-specific adult-only facility restrictions, not a global age or pack-size default. taspo is unavailable after March 2026; historical system evidence cannot verify a later transaction. |
| representative_product | An original sealed consumer pack of actual g; no fixed brand/count |
| production_route | Receipt/storage/restocking/automated vending/claims and fate closure |
| market_state | Unopened complete combustible cigarette consumer pack |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Goods-inclusive vending retail of factory-sealed cigarette packs |
| How much | 1 Item(s) |
| How well | One conforming original entitlement physically retained, c_q; no health benefit or equal smoking function asserted |
| How long or cycle | Declared complete cohort through claim and fate closure |
| reference_flow_link | retail |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Retained sealed cigarette-pack vending delivery service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g; actual cigarettes per pack, recipe/construction/BOM; lot/supplier; original sealed state; storage history; machine/channel and age/payment method; place/period/current route authorization; cohort/claim window; Q; original vectors; all source gates/native D; transport and capital drivers; waste fate; downstream smoking/disposal exclusion; identity/data/bounds uncertainty |


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail | Number of items | Item(s) | One retained complete-pack delivery entitlement, c_q. Count does not convert to tobacco kg or establish equivalence across g. |
| m_native | all inventory rows |  |  | Preserve native quantities; normalize once per reference flow. 1000 kg=1 t; 3600 s=1 h; 8760 h=1 reporting a. kg tobacco, cigarette kg and complete-pack gross kg are distinct measured fields; use actual water mass fraction for wet/dry conversion only. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Goods cradle-to-supplier-dispatch plus accountable vending |
| starting_condition_role | Goods-inclusive retail service |
| product_classification_scope | CPC3.0 62428; narrower |
| recursive_input_rule | No recursive finished-retail input; transfers carry original source vectors |
| upstream_dataset_requirement | Exact configuration and source B/D with a_upstream |
| disclosure | All reference qualifiers, gaps and downstream exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | vend | Factory-manufactured combustible tobacco cigarettes supplied in intact original sealed consumer packs by automated vending to final consumers. This reusable class spans brands, cigarette lengths, filtered/unfiltered construction, blend recipes, pack counts and pack materials. Configuration g fixes actual cigarette recipe/construction, cigarettes per pack, complete pack BOM including closures/films, lot, supplier, declared storage conditions and vending channel compatibility. Publish g separately; one pack is a service occurrence, not equal tobacco mass, smoking function or health/environmental equivalence across configurations. Sealed consumer packs define the counted delivery and preserve original upstream vectors; vending defines standby energy, machine availability, restocking and age-control boundaries. No arbitrary count, size, material or brand establishes eligibility. Exclude loose tobacco, cigars, heated-tobacco sticks, e-liquids, nicotine pouches, herbal cigarettes, retailer manufacture/repacking, Internet/mail-order delivery and shop-counter sales. Exclude consumer travel, smoking, smoke exposure and consumer disposal of retained packs; report this downstream exclusion prominently. Retailer-responsible damaged/recalled stock and returned goods remain inside. Admission requires evidence that this vending route and the actual age-control method are lawful and functioning at the study place/time; this PCR grants no retail authorization. US FDA guidance illustrates jurisdiction-specific adult-only facility restrictions, not a global age or pack-size default. taspo is unavailable after March 2026; historical system evidence cannot verify a later transaction. | un624; fda-retail; taspo-end; jofemar-vending |
| b_gate | vend | Begin at upstream raw-material provision for the original complete pack and supplier dispatch into merchant custody; separate supplier-contained freight from post-dispatch merchant transport. Follow receipt, storage, restocking, standby, vending, failed attempts, claims and final reconciliation. End after the declared claim window and all cohort claims/stock transfers/waste chains close. Receipt and dispatch acceptance require recorded lot identity, actual package integrity, authenticity/recall/expiry status where applicable, channel compatibility and supplier storage requirements. Rejected, opened, damaged, unverified or unlawfully delivered packs do not qualify. Documentary product records and inspections are normal; no routine chemical or smoking laboratory experiment is imposed. Missing necessary verification remains incomplete until an explicit method with all test resources and destroyed specimens is added. |  |
| b_goods | goods | Use cradle-to-supplier-dispatch complete-pack source with the exact tobacco cultivation/curing/blending, actual additives, cigarette paper, optional filter/tipping materials, rod formation, packing, primary/secondary packaging, process utilities, direct emissions, transport, waste and attributable capital. PMI describes a manufacturer example, not a universal recipe or filter requirement. Native source D_g is conforming complete packs of g. Do not add contained tobacco, paper, filter or original packaging as another purchased input. Tobacco moisture, nicotine fraction and pack mass are actual documented fields, never inferred from brand or count. Upstream shared processes obey a_upstream. | pmi-cigarette |
| b_source | all source instances | Every source instance fixes physical object/service method, configuration/state, owner, gate, place, time, native activity A, matching all-beneficiary output D and resource vector B. Include actual materials, energy, water, equipment lifetime, space, staffing support, service transport, direct exchanges and residue treatment within its gate. Record included/excluded component-stage-time-location ownership. Own operation needs the same complete reconstruction as a purchased service. Included hardware/parts, local power and transport cannot be purchased again. Distinct assets or spaces used simultaneously are not duplicates merely because clocks overlap. Prices, fees and sales value are never physical activities. Unknown provider composition/coverage stays incomplete. |  |
| b_air | goods; stock; waste | Unopened packs are counted, not assumed hermetic. Complete directional-exchange screening for the actual pack construction, storage history and damaged-stock exposure using supplier-validated package/condition-specific cumulative kg-species per pack bounds; these are already time-integrated. Sum nonoverlapping exposure cells n*c_species_direction and propagate common-source uncertainty coherently, without a second time/area factor. Record inward and outward water and any identified organic species separately, medium and fossil/biogenic origin as relevant. No observed damage, stable gross mass or opposing-transfer net zero proves absence. A validated negligible bound requires disclosed criterion, total bound and sensitivity, not a literal measured zero. If coverage/speciation/bounds fail, the dataset is incomplete; add exact atomic directional rows and a fully specified measurement/resource method before completing any non-negligible exchange. No routine experiment is presumed by this screening rule. |  |
| b_waste | waste rows; treatment rows | Whole rejected sealed packs and separated children have different states. Weigh the original carrier only while complete. Before-entry dismantling closes that parent and records disjoint actual cigarette sticks, loose tobacco and empty-pack children; never count the contained material again under the intact carrier. Unknown debris composition/contamination requires an exact state-specific card. For each custody location/state use the physical equation in c_waste with gross outward H and actual inward returns R. Unique first chain entry E is a separate chain-charge identity set, not a substitute for H in a stock balance. Each waste card is a carrier/first-entry ledger only, with zero added upstream treatment resource vector: the paired treat_* input alone owns the complete downstream chain B. Do not attach another waste-provider treatment vector to the waste output. Complete-chain B includes all rejection/redelivery, partial/failed work, transport and final child-residue treatment once. Alternatively reconstruct the chain stages with disjoint component ownership under the same treat_* source, never add them to a complete-chain factor. Returned waste retains its chain ID, original burdens and unresolved treatment obligation; it does not create a second E or another complete-chain charge. Stored waste and unresolved fate prevent completion. |  |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| vend | Goods-inclusive vending retail of factory-sealed cigarette packs | required | Actual b_scope; conditional activities require occurrence/absence evidence | foreground | retail |

### Process: Goods-inclusive vending retail of factory-sealed cigarette packs (`vend`)

#### Inputs

##### Product flows

###### Factory-sealed complete cigarette pack (`goods`)

One original complete consumer pack of g including actual constituents and original packaging; original-ID burden ledger c_goods determines A_goods. Customer dispatch/return within this closed cohort is an internal movement, not a second externally purchased goods input. Damaged returns retain original vector but are recorded in their actual damaged state.

- Selected flow: Factory-sealed complete cigarette pack
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_stock`
- Sources: pmi-cigarette

###### Low-voltage electricity at vending supply meter (`electricity`)

A_electricity is measured attributable mains electricity including operating, standby, offline age-reader, lighting and setup states; apply a_driver. Included local device electricity is excluded from remote service sources. Record voltage, geography, period and meter ownership.

- Selected flow: Low-voltage electricity at vending supply meter
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: 

###### Cigarette vending machine capital availability (`asset`)

A_asset,e=S_g,e/C_e is target equivalent whole-machine assigned availability h in fixed-capacity epoch e; C_e counts actual usable consumer-pack slots, never cigarettes per pack. a_driver prescribes full-lifetime B, all-beneficiary assigned slot-hours, retained unassigned idle U and matching epoch B_e/D_e_h; each epoch remains a separate source instance. Include the whole declared machine and local age/payment modules, installation and end-of-life; exclude operational electricity, separately counted maintenance, space and remote services. Never separately purchase included modules.

- Selected flow: Cigarette vending machine capital availability
- Flow property / unit: Time / h
- Amount rule: A_asset/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: jofemar-vending

###### Indoor vending and storage space occupancy (`space`)

A_space is attributable floor area m2 times actual occupied hours/8760; 8760 defines reporting year conversion, not an assumed operating duration. Source explicitly includes building manufacture/maintenance/end-of-life and attributable room utilities excluding metered machine electricity. Separate location/configuration source instances.

- Selected flow: Indoor vending and storage space occupancy
- Flow property / unit: Area*time / m2*a
- Amount rule: A_space/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: 

###### Road transport of packed cigarette consignments (`freight`)

A_freight is actual loaded gross tonne-km on the closed tour under a_transport, including merchant restocking and physical-return consignments. Retain all empty legs in source vector. No net-tobacco or retained-output proxy.

- Selected flow: Road transport of packed cigarette consignments
- Flow property / unit: Mass*distance / t*km
- Amount rule: A_freight/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_transport`
- Sources: 

###### Vending stock handling labour service (`labour`)

A_labour is person-hours for identified receipt/restocking/inspection/cash handling/claim task, including attributable support under a_driver; source covers employer-provided task resources and documented work-related travel, excludes separately counted machine/room/transport components. Salary is not activity; no speculative human metabolic inventory.

- Selected flow: Vending stock handling labour service
- Flow property / unit: Time / h
- Amount rule: A_labour/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: 

###### Cigarette vending machine technical maintenance (`maintenance`)

A_maintenance is logged technician-hours for exact machine/task/result including actual cleaning, jam clearance and repair when performed. Source B,D cover all matching task-hours with tools/lifetime, staff, exact replaced parts, actual cleaning substances/water, travel, electricity and residues to final fate. No routine chemical or spare part is presumed; source composition must resolve each used atomic substance and waste. Source excludes assets already supplied by asset/space; included parts and treatment must not recur as foreground inputs.

- Selected flow: Cigarette vending machine technical maintenance
- Flow property / unit: Time / h
- Amount rule: A_maintenance/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: 

###### Remote vending age-verification request service (`age_remote`)

One Item(s) is one logged remote request of a fixed endpoint/protocol/version/outcome with one resolved response or documented timeout; A_age_remote counts actual requests including denials/retries. The source includes matching server/network energy, hardware lifetime, space and support; excludes local reader hardware/electricity already counted. Local-only checking has no remote request, proven by configuration and logs; authorization validity still required.

- Selected flow: Remote vending age-verification request service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_age_remote/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_events`
- Sources: taspo-end; fda-retail

###### Remote vending payment authorization service (`payment_remote`)

One Item(s) is one logged payment API event of a fixed provider/method/event-type/outcome cell; use separate source instances for authorization, reversal and settlement if performed. Count actual retries/failures and support resources, never sales money or pack count. Local terminal belongs to asset/electricity. Cash-only operation requires absent-network evidence; coin handling remains labour/maintenance and actual tour resources.

- Selected flow: Remote vending payment authorization service
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment_remote/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_events`
- Sources: 

###### Complete treatment chain for rejected complete sealed cigarette pack (`treat_sealed`)

A_treat_sealed equals first-entry E of that exact waste state and named chain. Source starts at handover, includes actual collection/transport, rejection/re-delivery, sorting and final treatment of all child residues with gate reconciliation. Full-chain and staged reconstruction are mutually exclusive; no avoided-product credit. This source exclusively owns downstream chain resources; the waste carrier output must not add another treatment-provider burden.

- Selected flow: Complete treatment chain for rejected complete sealed cigarette pack
- Flow property / unit: Mass / kg
- Amount rule: A_treat_sealed/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete treatment chain for discarded unburned manufactured cigarette (`treat_sticks`)

A_treat_sticks equals first-entry E of that exact waste state and named chain. Source starts at handover, includes actual collection/transport, rejection/re-delivery, sorting and final treatment of all child residues with gate reconciliation. Full-chain and staged reconstruction are mutually exclusive; no avoided-product credit. This source exclusively owns downstream chain resources; the waste carrier output must not add another treatment-provider burden.

- Selected flow: Complete treatment chain for discarded unburned manufactured cigarette
- Flow property / unit: Mass / kg
- Amount rule: A_treat_sticks/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete treatment chain for discarded loose cigarette tobacco (`treat_tobacco`)

A_treat_tobacco equals first-entry E of that exact waste state and named chain. Source starts at handover, includes actual collection/transport, rejection/re-delivery, sorting and final treatment of all child residues with gate reconciliation. Full-chain and staged reconstruction are mutually exclusive; no avoided-product credit. This source exclusively owns downstream chain resources; the waste carrier output must not add another treatment-provider burden.

- Selected flow: Complete treatment chain for discarded loose cigarette tobacco
- Flow property / unit: Mass / kg
- Amount rule: A_treat_tobacco/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete treatment chain for discarded empty composite cigarette consumer pack (`treat_pack`)

A_treat_pack equals first-entry E of that exact waste state and named chain. Source starts at handover, includes actual collection/transport, rejection/re-delivery, sorting and final treatment of all child residues with gate reconciliation. Full-chain and staged reconstruction are mutually exclusive; no avoided-product credit. This source exclusively owns downstream chain resources; the waste carrier output must not add another treatment-provider burden.

- Selected flow: Complete treatment chain for discarded empty composite cigarette consumer pack
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pack/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete treatment chain for discarded corrugated cardboard shipping carton (`treat_cardboard`)

A_treat_cardboard equals first-entry E of that exact waste state and named chain. Source starts at handover, includes actual collection/transport, rejection/re-delivery, sorting and final treatment of all child residues with gate reconciliation. Full-chain and staged reconstruction are mutually exclusive; no avoided-product credit. This source exclusively owns downstream chain resources; the waste carrier output must not add another treatment-provider burden.

- Selected flow: Complete treatment chain for discarded corrugated cardboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: A_treat_cardboard/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete treatment chain for discarded polypropylene cigarette overwrap film (`treat_film`)

A_treat_film equals first-entry E of that exact waste state and named chain. Source starts at handover, includes actual collection/transport, rejection/re-delivery, sorting and final treatment of all child residues with gate reconciliation. Full-chain and staged reconstruction are mutually exclusive; no avoided-product credit. This source exclusively owns downstream chain resources; the waste carrier output must not add another treatment-provider burden.

- Selected flow: Complete treatment chain for discarded polypropylene cigarette overwrap film
- Flow property / unit: Mass / kg
- Amount rule: A_treat_film/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Retained sealed cigarette-pack vending delivery service (`retail`)

1 Item(s) per reference flow; Q is the finally retained conforming original delivery entitlement of g under c_q. A payment, failed drop, refund or repeated delivery is not automatically another qualified service.

- Selected flow: Retained sealed cigarette-pack vending delivery service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_stock`
- Sources: 

##### Waste flows

###### Rejected complete sealed cigarette pack (`waste_sealed`)

Actual complete rejected carrier including cigarettes and all remaining pack constituents. A_waste_sealed is actual first-chain-entry mass E; generation G and repeated physical dispatch H remain separate reconciliation quantities under b_waste. This output is only the unique first-chain-entry carrier ledger; it carries no additional treatment vector. Paired treat_* owns the chain resources once; c_waste independently preserves every gross dispatch and return.

- Selected flow: Rejected complete sealed cigarette pack
- Flow property / unit: Mass / kg
- Amount rule: A_waste_sealed/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded unburned manufactured cigarette (`waste_sticks`)

Separated intact cigarette sticks including their actual paper and optional filter; no loose tobacco or empty pack is included in this carrier. A_waste_sticks is actual first-chain-entry mass E; generation G and repeated physical dispatch H remain separate reconciliation quantities under b_waste. This output is only the unique first-chain-entry carrier ledger; it carries no additional treatment vector. Paired treat_* owns the chain resources once; c_waste independently preserves every gross dispatch and return.

- Selected flow: Discarded unburned manufactured cigarette
- Flow property / unit: Mass / kg
- Amount rule: A_waste_sticks/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded loose cigarette tobacco (`waste_tobacco`)

Actual loose cut tobacco with documented water fraction and contamination state; not the tobacco still inside a counted stick or sealed pack. A_waste_tobacco is actual first-chain-entry mass E; generation G and repeated physical dispatch H remain separate reconciliation quantities under b_waste. This output is only the unique first-chain-entry carrier ledger; it carries no additional treatment vector. Paired treat_* owns the chain resources once; c_waste independently preserves every gross dispatch and return.

- Selected flow: Discarded loose cigarette tobacco
- Flow property / unit: Mass / kg
- Amount rule: A_waste_tobacco/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded empty composite cigarette consumer pack (`waste_pack`)

Actual empty assembled packaging of one declared BOM, with measured residual content; separated film/cardboard children are not also inside this card. A_waste_pack is actual first-chain-entry mass E; generation G and repeated physical dispatch H remain separate reconciliation quantities under b_waste. This output is only the unique first-chain-entry carrier ledger; it carries no additional treatment vector. Paired treat_* owns the chain resources once; c_waste independently preserves every gross dispatch and return.

- Selected flow: Discarded empty composite cigarette consumer pack
- Flow property / unit: Mass / kg
- Amount rule: A_waste_pack/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded corrugated cardboard shipping carton (`waste_cardboard`)

Actual separated secondary corrugated carton of recorded board/coating composition; primary pack cardboard belongs only to its actual carrier. A_waste_cardboard is actual first-chain-entry mass E; generation G and repeated physical dispatch H remain separate reconciliation quantities under b_waste. This output is only the unique first-chain-entry carrier ledger; it carries no additional treatment vector. Paired treat_* owns the chain resources once; c_waste independently preserves every gross dispatch and return.

- Selected flow: Discarded corrugated cardboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: A_waste_cardboard/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded polypropylene cigarette overwrap film (`waste_film`)

Actual separated polypropylene film, verified by packaging BOM; other polymer/laminate film requires a different exact card, not forced substitution. A_waste_film is actual first-chain-entry mass E; generation G and repeated physical dispatch H remain separate reconciliation quantities under b_waste. This output is only the unique first-chain-entry carrier ledger; it carries no additional treatment vector. Paired treat_* owns the chain resources once; c_waste independently preserves every gross dispatch and return.

- Selected flow: Discarded polypropylene cigarette overwrap film
- Flow property / unit: Mass / kg
- Amount rule: A_waste_film/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_ownership | all inventory rows | Use exactly one path per component: direct measured complete target X, reconstructed full component B with disjoint complete Full and partial D attribution under c_target_resources, evidenced already-residual R, or complete already-target-attributed X. Reconstruct original B=R+sum original Full+sum original D; R alone does not establish full component coverage. For the component residual use the named physical driver in a_driver/a_transport/c_events/c_waste, with all remaining beneficiaries and matched same-component direct-demand removal; a direct resource receipt is not a physical demand receipt and D/B cannot infer removed demand. Independent vend-cycle increments and the distinct standby/setup/idle component use their different prescribed a_driver ownership; direct cycle energy does not remove a beneficiary slot-hours from the independent standby pool. Likewise direct support task-hours are the driver for a distinct support pool, not its directly covered resource. Preserve the exact full-lifetime and epoch equations of a_driver, without a second share or utilization multiplier. Preserve idle, failed/setup and zero-native-activity absolute responsibility; unexplained negative or missing positive-resource denominator is incomplete. Normalize actual X/Q once; source A*f/Q is the same exclusive path only when f=X/A for that target scope. All-provider B/D remains diagnostic. If c_events proves component-wise target equivalence, the retained actual target factor X/A may be written as that identical B/D only as an algebraic representation, not as independent admission of a provider mean; labels alone do not suffice. The specifically prescribed upstream c_upstream_value economic branch applies only to its eligible component pool, not these fixed retail physical drivers. |  |
| a_driver | electricity; asset; space; labour; maintenance | Use usable consumer-pack slots, not cigarette counts or an unqualified channel count, as the single machine-capacity measure. A slot is one physical pack storage position under an evidenced channel layout and pack geometry. Partition changes into epochs e with fixed C_e usable slots; retain actual assigned S_j,e slot-hours for ALL beneficiaries, including assigned empty/setup/failure time, and unassigned U_e=C_e*H_e-sum_all S_j,e. H_e includes all calendar lifetime hours, even unassigned idle/outage. Reconcile S+U=C*H; no phantom removal of capacity or zero-slot denominator. For machine capital use FULL lifetime B_asset including manufacture/installation/end-of-life and unassigned downtime burdens, with D_slots=sum_all_j,e S_j,e>0. Its fixed allocation is X_asset,j=B_asset*sum_e S_j,e/D_slots; never scale B_asset down by utilization. Thus unassigned idle is borne by every lifetime beneficiary in its assigned-slot-hour share. Epoch source B_e=B_asset*sum_all_j S_j,e/D_slots and native D_e_h=sum_all_j S_j,e/C_e; target A_asset,e=S_g,e/C_e and A_asset,e*(B_e/D_e_h)=B_asset*S_g,e/D_slots. Keep separate epoch instances; do not pool differing C into a fictitious pack count. A zero-assignment epoch has its burdens in full lifetime B_asset and no standalone zero-denominator factor. Meter electricity per machine/circuit: directly assign observed vend-cycle increments, then allocate residual full-period standby/setup/idle electricity by all-beneficiary assigned slot-hours in that period. If the complete period has no assigned slots, allocate its full residual by the SAME asset-lifetime D_slots shares, preserving its period and zero-use condition. Positive B with no evidenced lifetime beneficiaries/denominator remains incomplete. Space uses measured occupied m2*h for all storage/machine/administrative beneficiaries; shared access/support area is assigned by exclusive occupied area-time. Building capital uses FULL lifetime manufacture/maintenance/end-of-life B divided by all-user lifetime occupied m2*h; all vacancy is in B, never excluded by a utilization multiplier. Room utility/support pools use all-user occupied area-time in the actual period, with all idle/vacant resource retained; a completely vacant period uses the same all-user lifetime occupied-area-time shares. Labour is actual task person-hours; residual support uses all-beneficiary recorded direct task-hours. Maintenance is actual technician-hours per exact task/machine/result; residual service pools use all matching serviced machine-hours and retain failed tasks. Maintenance tool capital uses full tool lifetime B divided by measured all-user lifetime active tool-hours including failed/setup use; stored idle is retained in full B. Tool/workshop space follows the occupied-area-time rule, actual task travel follows a_transport, and support follows direct task-hours. These source drivers are prescribed, not later provider choices. Unknown/zero positive-resource denominator blocks completion. Exclude components already owned by machine/space sources; simultaneous independent assets/space still retain separate ownership. |  |
| a_transport | freight | Each source is one closed road tour with declared depot start/end, vehicle, all loaded and empty legs and every beneficiary including other goods, returns and cash collection where present. Native A_g=sum loaded consignment gross tonnes*actual km, using original pack plus shipping carrier gross mass, not net tobacco or final Q. For each same-component tour pool follow c_target_resources: complete F removes both full vector and matching whole demand; partial D retains the beneficiary with only its measured covered load-distance removed. R=B-sum_F Full-sum_J D; for j in remaining J, X_j=D_j+R*d_j/sum_J d, where d_j is that component remaining actual gross-load-distance. Keep independently observed FULL native A_j separate; no D/B demand inference and no removal for another component direct resources. f_g=X_g/A_g only for A_g>0; report A_g*f_g/Q or already attributed X_g/Q exclusively. B includes empty legs, idling, vehicle/infrastructure share and failures, never a guessed extra empty-return percentage. An all-empty tour or positive resource with A_g=0 uses measured direct target X_g/Q or remains unresolved. Supplier-contained or waste-chain-contained haul is excluded from this source by exact leg ID. Vehicle capital/installation/end-of-life and non-tour-specific lifetime maintenance use full vehicle-lifetime resource B_v with D_v equal to ALL actual vehicle-km over that same life, including loaded/empty, failed, positioning and maintenance trips for every user. Tour share is B_v*km_tour/D_v; idle capital remains entirely in B_v and is never removed with a utilization factor. Direct tour maintenance/fuel is charged once and excluded from B_v if already direct. For each road segment, infrastructure manufacture/maintenance/end-of-life B_road is divided by ALL-user lifetime vehicle-km on that same segment; allocate by actual target vehicle-km, including empty movements. This is the prescribed attribution basis, not a claim of equal pavement damage. Keep segments and different lifetimes separate. Unknown/zero lifetime distance with positive B requires explicit directly attributable responsible-owner X or remains incomplete; no arbitrary lifetime km or economic depreciation proxy. |  |
| a_upstream | goods upstream | Subdivide actual cultivation/curing/manufacturing/material and energy operations using measured material/energy/task records; post-separation operations are direct to their outputs. For inseparable tobacco-processing outputs, dry-mass allocation applies ONLY where actual outputs share essential tobacco-material function and sufficiently similar properties, and process evidence establishes dry mass representative of the common component burden: dry kg=wet kg*(1-actual water fraction), denominator all useful same-gate outputs, not only purchased grade. Unlike functions cannot inherit that basis by being materials. For paper, filter materials, polymers, packaging or any actual other shared upstream component, use representative uniquely established usable component-native physical requirements under c_target_resources where available; otherwise where physical relationships cannot be established OR USED, the PCR fixes c_upstream_value whole-residual-component economics across all actual useful beneficiaries. The same fallback applies to tobacco outputs that fail the evidenced similar-function dry-mass gate. A plausible mechanism alone is not a usable unique allocation relationship; ordinary missing obtainable meters/parameters/validation for an established usable method remains a field gap, not a switch. No later modeller method choice or additional reviewer-created stage-method contract is required. Waste is not a useful-output denominator, internal recirculation is not new output; responsible treatment and losses remain once. Keep inherited allocated inputs unchanged and disjoint from current operations. Separately isolated cogeneration retains the prescribed actual net useful delivered-energy MJ method, all useful electricity/heat outputs, electricity kWh*3.6 and heat mass times delivered-minus-return enthalpy; conversion losses remain in the plant numerator, no substitution credit or example efficiencies. Missing actual output/fate/physical applicability/value/energy evidence blocks that source. | ghg-product-2011; ghg-chp-2006 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | vend | goods; retail; stock | Native actual records | original_id; custody_cycle; g; supplier; source_hash; BOM; pack_count; cigarette_count; lot; actual_condition; age_gate; receipt_dispatch_time; entitlement; claim_close; G; R; Out; In; opening; ending; refund_only; loss; replacement; storage_history; directional_bounds; upstream_stage_method_id; stage_gate_output_list; fixed_allocation_basis_formula; all_beneficiaries; accepted_source_version_hash; physical_usability_evidence; all_output_native_quantities; actual_output_destinations; same_gate_prices; twelve_month_price_records; currency_price_basis; value_distortion_check; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfers; actual_dispatch_D; loss_owner; sensitivity | Merchant inventory owner reconciles machine telemetry, physical slot counts and original-entitlement records at receipt, restocking and claim closure. Record true physical G/R separately from money. Inspect packs and validate current local authorization/age method; preserve denials and failed drops. Keep lot-specific source vectors and one Out set including closing transfers. Weigh gross consignments separately on calibrated scales; count does not imply mass. Record calibrated temperature/humidity histories where supplier conditions require them, package evidence and b_air cumulative bounds. No assumed shelf life or zero loss. Before upstream source admission, merchant/source owner obtains actual a_upstream physical-usability and fixed-basis evidence or the mandatory c_upstream_value complete twelve-month same-gate valuation, output/waste/destination list, all beneficiaries and original stock/dispatch vectors with source version/hash, calibration and sensitivity. Missing obtainable physical data or required valuation/stock evidence remains incomplete, not a free method choice. | Item(s); kg; h  currency; currency/output-native unit; output-native unit;| Every receipt, restock, dispense, return and claim; daily reconciliation | Complete cohort and matched source periods | All responsible sites/providers | per reference flow | Raw signed records; calibration; owner; source hashes; all-beneficiary reconciliation; propagated uncertainty |
| cp_resources | vend | electricity; asset; space; labour; maintenance | Native actual records | component_owner; meter_id; readings; multiplier; state_timestamps; installed_capacity; capacity_time_all; actual_floor_m2; occupied_h; task_person_h; machine_service_h; lifetime_available_h; BOM; repair_parts; cleaning_substances; resource_B; direct_T_all; beneficiary_driver_all; D; source_gate; uncertainty; physical_slot_definition; fixed_capacity_epochs; C_e; calendar_H_e; all_assigned_S_j_e; unassigned_U_e; lifetime_D_slots; lifetime_building_B_and_all_user_occupied_m2h; vacant_periods; tool_lifetime_B_and_all_user_active_h; all_period_support_task_h; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner;| Facility/maintenance owners retain calibrated submeter and time/area readings, machine capacity assignment, all-beneficiary direct/residual registers and evidenced lifetime assumptions with sensitivity. Measure actual person/task duration, exact replaced parts and cleaning inputs rather than inventing routine occurrence. Source ledger exposes native B,D and included equipment/space/transport/effluent; empty activity needs signed inspection, configuration and log absence evidence. Reconcile supplier invoices only as corroboration, not physical substitutes. Match resource periods, calibration validity and owners. Audit actual pack-slot layouts and capacity-change epochs, all assigned/empty/setup/failure hours and unassigned idle/outage U against C*H. Keep full lifetime B and all-user assigned-slot denominator; prove capital has not been scaled down by utilization. Retain all-user building occupied/vacant area-time, tool use/idle and period support records so a_driver lifetime/period shares can be reproduced; unknown lifetime future use is disclosed as a supported projection with uncertainty and cannot become a fabricated measured denominator.  For each actual shared component, responsible provider supplies all-beneficiary Full/D and matched covered-demand receipts, remaining fixed physical drivers, original B reconstruction and actual target X under a_ownership/c_target_resources; reconcile source coverage and exclusive native versus absolute zero-activity ownership. Distinct standby/support components retain their own prescribed driver, not another component removed demand.| kWh; h; m2*a; kg | Continuous energy/state logging; each task and asset change; reconcile each cohort and source period | Complete cohort and matched source periods | All responsible sites/providers | per reference flow | Raw signed records; calibration; owner; source hashes; all-beneficiary reconciliation; propagated uncertainty |
| cp_transport | vend | freight | Native actual records | tour_id; vehicle; depot_start_end; all_legs; timestamps; odometer_or_GPS_km; gross_kg_all_consignments; empty_state; fuel_or_traction_resource; infrastructure; direct_T_all; beneficiary_tkm_all; B; source_included_leg_ids; vehicle_lifetime_B_v; complete_lifetime_vehicle_km_D_v; vehicle_idle_and_maintenance_ownership; road_segment_lifetime_B_and_all_user_vehicle_km; target_segment_vehicle_km; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner;| Transport operator retains calibrated gross load weighings and GPS/odometer distances, load/unload and empty legs from depot departure through return for ALL customers. Reconstruct actual fuel/electricity, vehicle lifetime, driver support and road burdens in B; separately retain exclusive resources and residual drivers under a_transport. Reconcile actual customer returns and stock movement; never derive actual gross load from net tobacco or Q. Confirm excluded upstream/waste haul by exact leg IDs. Verify full vehicle lifetime distance and road-segment all-user lifetime vehicle-km, including empty/positioning/maintenance movements, from operator/asset and road-provider records. Preserve capital idle and separate direct maintenance from B_v. Lifetime assumptions require source evidence and sensitivity; missing denominators block the share rather than defaulting to a generic lifetime.  For each actual shared component, responsible provider supplies all-beneficiary Full/D and matched covered-demand receipts, remaining fixed physical drivers, original B reconstruction and actual target X under a_ownership/c_target_resources; reconcile source coverage and exclusive native versus absolute zero-activity ownership. Distinct standby/support components retain their own prescribed driver, not another component removed demand.| kg; t*km; km | Every closed tour and every leg/consignment | Complete cohort and matched source periods | All responsible sites/providers | per reference flow | Raw signed records; calibration; owner; source hashes; all-beneficiary reconciliation; propagated uncertainty |
| cp_events | vend | age_remote; payment_remote | Native actual records | provider; endpoint; protocol_version; request_id; event_type; outcome; local_remote_flag; request_response_time; retries; bytes; CPU_s; B_compute; B_network; direct_T_all; beneficiaries; D_cell; component_exclusions; current_authorization_evidence; host_lifetime_B_and_all_user_CPU_s; network_lifetime_B_and_all_user_interface_octets; interface_layer_boundary; all_user_period_CPU_octets; building_lifetime_B_and_all_user_occupied_m2h; vacant_idle_periods; direct_support_task_h_all; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner; representative_cell_component_comparison; shared_uncertainty;| IT/service owner deduplicates copied log IDs while preserving genuine retry IDs, separates methods/types/outcomes and matches each to provider resource and all-event D. Record actual server CPU time and bytes for separately owned compute/network pools. Verify present authorization and age-control configuration without retaining unnecessary personal identifiers. Distinguish local-only verification and cash handling. A fee statement or successful sale alone does not establish service activity or resource coverage. Preserve failed requests and actual backend work; missing provider coverage blocks completion. Require provider host/network all-user lifetime CPU/interface-octet denominators and full B, occupied/vacant building area-time and actual support task-hours; verify exact equipment boundaries and no duplicate log/transfer copying. Retain idle periods and their prescribed lifetime-share assignment, failed/setup workloads and all users. Reconcile these nested shares before the event-cell factor and prohibit reallocation of already attributed X.  For each actual shared component, responsible provider supplies all-beneficiary Full/D and matched covered-demand receipts, remaining fixed physical drivers, original B reconstruction and actual target X under a_ownership/c_target_resources; reconcile source coverage and exclusive native versus absolute zero-activity ownership. Distinct standby/support components retain their own prescribed driver, not another component removed demand. Any representative event-cell factor additionally needs c_events full component homogeneity comparison, not matching labels only.| Item(s); byte; s | Every event, including refusal, failure and timeout; source-period reconciliation | Complete cohort and matched source periods | All responsible sites/providers | per reference flow | Raw signed records; calibration; owner; source hashes; all-beneficiary reconciliation; propagated uncertainty |
| cp_waste | vend | waste rows; treatment rows | Native actual records | parent_id; child_id; exact_state; composition; wet_kg; tare; moisture; generation_G; chain_id; first_entry_E; dispatch_return_H; stage_acceptance_S; stage_result; stock; final_F; receiver; contract; actual_resources; failed_partial_work; owner; species_transfers; calibration; uncertainty; custody_location; W0; I_new_excluding_returns; every_actual_return_R; every_gross_outward_H; Wend; paired_state_transformation_V_in_V_out; evidenced_J_in_J_out; immutable_chain_first_entry_E_set; sole_treat_source_ownership; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner;| Waste owner weighs each actual carrier on calibrated scale with separate tare, state/composition and parent-child links at every handoff. Do not count material inside two carriers. Match chain contract to actual complete coverage; retain transfer notes, receiver refusal/return, stock, stage-specific treatment and final-fate receipts. Keep first E separate from every H and S. Treatment operator supplies actual stage resources, even failed/zero-accepted operations. Reconcile wet mass plus evidenced transformations and directional losses; weigh loose tobacco and empty packaging separately after actual separation. Unknown state/fate or unexplained residual prevents completion. Maintain two separate reconciled ledgers: physical location/state custody W0+G+I_new+R+V_in+J_in=H+Wend+V_out+J_out, and unique first-entry E by chain/carrier ID. Preserve every return/re-dispatch without creating another E. Check waste output is ledger-only and the treatment source exclusively owns the complete resource vector, or its disjoint stage reconstruction, once; preserve actual failed-stage resources even at zero stage acceptance.  For each actual shared component, responsible provider supplies all-beneficiary Full/D and matched covered-demand receipts, remaining fixed physical drivers, original B reconstruction and actual target X under a_ownership/c_target_resources; reconcile source coverage and exclusive native versus absolute zero-activity ownership. Distinct standby/support components retain their own prescribed driver, not another component removed demand.| kg; h; t*km | Every generation, disassembly, entry, dispatch/return, stage and final receipt | Complete cohort and matched source periods | All responsible sites/providers | per reference flow | Raw signed records; calibration; owner; source hashes; all-beneficiary reconciliation; propagated uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | For the named service rows, retain each exact component k, source version, physical period/gates, all beneficiary run/event IDs I_k and target membership before normalization. Keep raw native activity separate from resource vectors. For a gross component pool B_k, F_k contains only beneficiaries whose COMPLETE k-vector Full_ik and matching whole k-demand are already attributed and removed together; J_k=I_k minus F_k retains every partially direct beneficiary. D_ik is only the disjoint partial direct vector within J_k. R_k=B_k-sum_F Full_ik-sum_J D_ik; for i in J_k set X_ik=D_ik+R_k*d_ik/sum_J d_jk, and for i in F_k set X_ik=Full_ik. d_ik is measured remaining physical work/capacity demand of that same residual component after removing exactly the demand already covered by D_ik. Direct coverage of one resource does not remove a beneficiary from another component or from its unmetered work. Use the physical drivers fixed in the corresponding service rule, separately by component and unit; missing causal evidence or matched direct-demand removal is incomplete, never a chosen event average. If R_k=0 use the direct vectors without dividing by a zero residual driver. Positive R_k with zero/unknown remaining demand retains named absolute responsibility and incomplete allocation; never silently zero or redistribute it to unrelated later work. A documented already-residual R_k is used unchanged with its disjoint direct vectors; do not subtract direct parts again. For an already-residual source reconstruct original B_k as R_k plus all original complete Full_ik and partial D_ik vectors, with their complete component coverage and matched demand receipts; R_k alone cannot certify full closure. An evidenced complete already-target-attributed X_target bypasses this reconstruction without another direct addition or share. Require nonnegative component reconciliation and sum_all X_ik equal the same full owned component vector. Assemble the gross target X_gross from its actual beneficiary components once; full-device/BOM, energy, maintenance, shipment, staff and treatment coverage must be disjoint. Apply the record's applicable original-ID resource carry once to obtain net X_target before forming a target factor. If no carry applies, X_target=X_gross. An already-attributed source must declare whether that same carry is already applied and identify the carried component IDs; apply only outstanding carry, never subtract it twice. The independently observed A is the card's actual native activity for that same target scope under its existing activity-carry rule; raw provider totals remain separate. The all-provider B_cell/D_cell, B/D or B_e/n_e is a reconciliation diagnostic ONLY; it is not an admitted target source, including when labels match. No full-pool or residual event-count mean replaces measured target component attribution in this version. For independently observed positive target native activity A, use f_target=X_target/A, then (A/Q)*f_target=X_target/Q once; alternatively use the same absolute X_target/Q, never both. If A=0 with owned resources, exclude their exact IDs from every activity-source numerator and keep the actual absolute vector with its original causal cohort, divided by that original positive Q once. Unknown owner or Q=0 remains absolute/incomplete. Keep distinct native units, gates and original source/result vintages; the applicable stock/resource carry is performed once on the assembled vector before the final reference normalization, not on each part and again on the whole. | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_q | retail | For each original entitlement count 1 only when a conforming sealed pack of g is physically retained at claim close, acceptance and lawful age gate are evidenced, and no unresolved disqualifying claim remains. A replacement satisfies the same original entitlement once; failed/repeated drops do not increase Q. A refund alone changes neither physical retention nor product conformance and does not remove Q. Remove Q only for established physical return without retained replacement, documented nonconformance, or proved absence/cancellation of the original delivery entitlement. Keep financial events separate. Q must be positive. | original_entitlement_id; pack_original_id; g; accepted_physical_delivery; retained_at_claim_close; lawful_age_gate; nonconformance_status; replacement_links; physical_return_events; monetary_refund_events | Q; qualified_original_entitlement_set |  |
| c_upstream_value | goods | For each a_upstream economic component k, declare its separation gate/period, gross B_k or evidenced already-residual R_k and disjoint complete/partial direct vectors. Reconstruct gross closure as original B_k=R_k+sum original complete Full_ik+sum original partial D_ik; R alone does not evidence full coverage. Retain F only for complete same-component attribution with evidence that no part of that beneficiary remains in R; X_i=Full_ik for F. All other actual useful residual beneficiaries form J, including partially direct outputs; direct D_j within J is added once, not another whole output exclusion. The common residual is fixed to every j in J at that gate: v_j=q_j*p_j, s_j=v_j/sum_J v, X_j=D_j+R_k*s_j. Sum_F Full+sum_J X must reconstruct original B. Monetary shares do not purport to measure physical demand already covered by D and cannot authorize physical-driver subtraction. q_j is independently measured qualifying production in that output native unit, including closing stock and useful output retained internally for an actual function; p_j is its matching undistorted average same-gate price per native unit over the preceding twelve complete months, common currency and price basis. Compute p_j as the total evidenced comparable same-gate value over the window divided by its corresponding sold native quantity, after common-currency/reference-price-basis conversion; use evidenced representative same-function gate transactions for an internally retained or unsold output. Retain actual monthly quantities/values, currency conversion and evidence for the whole window; verify representative production conditions and remove documented brand, related-party or supply-constraint price distortions with evidenced same-function market values, never a modeller preferred quote. If representative comparable twelve-month gate values cannot be established, keep the affected pool incomplete; do not invent prices or silently use retail exit prices for intermediate outputs. No price of disposed waste, disposal fee, negative burden, omitted zero/negative-valued useful output or zero value denominator is permitted; classify actual destination and establish a defensible positive value for every useful output before completion, otherwise block that pool. Products with the same essential function are grouped before valuation; a homogeneous group splits its vector by measured same-state output mass, not consumer brand premium. Include all groups in one denominator, and add only disjoint direct post-separation operations. Quantify sensitivity to documented actual gate-price variability and the supported physical alternative where one exists; do not invent a physical coefficient solely for sensitivity. These sensitivity results do not replace the fixed baseline. Twelve-month valuation is this PCR fixed convention, not a period prescribed by the source. Supplier/source owner signs component scope, physical-usability decision, output destinations, values and all-member closure. Reconcile opening inherited vectors plus current production/direct operation vectors with disjoint dispatch, closing-stock and other-transfer vectors by original lot. A homogeneous lot split carries its original production share, not a new share based on moisture-changed mass. Production losses and their treatment remain in useful outputs once; later stock loss retains original-cohort responsibility. Only actual dispatch V_dispatch divided by its matching measured dispatched complete-pack D is an admitted goods factor; never full-period X divided by dispatch while also carrying unsent stock. | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_goods | goods | For each g, A_goods=count(opening)+count(new acquisitions)+count(actual external In)-count(Out). Out is ONE disjoint set of all transferred originals including closing stock; closing is a tag on that same event, not another subtraction. Actual re-entry after Out creates one linked In. Original source f_g=V_dispatch,g/D_g includes only its actual dispatch vector divided by matching conforming complete-pack dispatch count under a_upstream/c_upstream_value; reconcile inherited opening, current production, dispatch, closing and other-transfer vectors, with responsible losses once. Attach those unchanged original f_g vectors to this signed ledger to obtain X_goods. Within-cohort customer gross dispatch/return G/R are internal ledger movements, not In/Out purchases; rejected/lost/destroyed goods consumed by the cohort stay charged. Original burdens move with physically transferred stock, never current wet-mass reallocation. Goods burden is X_goods/Q once. | original_id; original_source_vector; opening_originals; acquisitions; linked_in_events; unique_Out_events_including_closing_stock; Q; source_opening_vector; production_vector; actual_dispatch_vector; closing_vector; other_transfer_vectors; actual_dispatch_D; loss_owner;| A_goods; X_goods; goods_burden_per_reference |  |
| c_stock | goods; retail; waste rows | Merchant physical count: opening+acquisitions+external_In+customer_R=ending_merchant_stock+customer_G+external_Out+loss_or_parent_disassembly. Customer G is gross physical outward movement, not final Q; retain all actual returns R even if damaged. Ending merchant stock and external_Out are disjoint at the count gate; closing transfer changes custody and removes that original from ending stock. Track final qualified retention, disqualified retained deliveries, loss and waste by original ID; count balance does not turn product loss into air emission. Disassembled parents close once, and measured children partition their actual material; no child also remains an intact parent. | opening_stock; acquisitions; external_In; customer_G; customer_R; external_Out; ending_merchant_stock; original_loss_and_waste_events; child_partition | stock_count_residual; original_fate_partition; internal_G_R_ledger |  |
| c_resources | electricity; asset; space; labour; maintenance | Apply a_driver and a_ownership per exact source cell. Meter kWh difference after calibrated multiplier. For every fixed-slot-capacity epoch, S_g,e is assigned target slot-hours, C_e is usable consumer-pack slots, U_e=C_e*H_e-sum_all S_j,e and D_slots=sum_all_j,e S_j,e. A_asset,e=S_g,e/C_e; B_e=B_asset*sum_all_j S_j,e/D_slots; D_e_h=sum_all_j S_j,e/C_e. Apply the epoch factor only for D_e_h>0; all zero-assignment-epoch idle remains in B_asset allocated across positive lifetime D_slots. A_asset is the sum of its separately sourced epoch A_asset,e, never one blended-capacity factor. A_space=sum target_m2*h/8760; A_labour and A_maintenance are prescribed attributed actual person-hours. Calculate building/tool lifetime shares and energy/support period shares exactly under a_driver before each matched native source B/D. Resource X uses direct/residual/already-attributed path once. Matching source A*B/D/Q and directly reconstructed target X/Q are alternatives. Preserve numerator/D units, lifetime/period all-beneficiary populations, idle reconciliation and uncertainty. | meters; state_logs; epoch_e; usable_pack_slots_C_e; calendar_lifetime_H_e; assigned_slot_hours_S_j_e_all; unassigned_U_e; full_B_asset; all_lifetime_D_slots; occupied_area_time_all_lifetime_and_period; full_building_B; actual_task_hours_all; tool_active_hours_all_lifetime; full_tool_B; full_period_B; direct_T_all; Q | A_electricity; A_asset_e; B_asset_e; D_asset_e_h; A_asset; assigned_unassigned_capacity_reconciliation; A_space; A_labour; A_maintenance; building_tool_lifetime_shares; idle_period_shares; X_resources; normalized_resource_burdens |  |
| c_transport | freight | A_freight=sum gross_kg/1000*loaded_km. Reconstruct each same-component closed-tour target X by a_transport/c_target_resources, using matched remaining load-distance for residual allocation, never full native A after partial direct coverage. Use X_g/Q once, or f_g=X_g/A_g then A_g*f_g/Q exclusively; apply the zero-activity and ownership conditions of a_transport. Reconstruct B capital as B_v*km_tour/D_v plus each B_road*target_segment_vehicle_km/D_road under a_transport; D_v and D_road include every lifetime user and empty movement. Reconcile directly counted maintenance versus lifetime B before the tour residual. | closed_tour_id; all_legs; gross_kg_by_consignment; actual_km; full_B; direct_T_all; all_A_j; Q; full_vehicle_lifetime_B_v; all_user_lifetime_vehicle_km_D_v; tour_vehicle_km; road_segment_lifetime_B_road; all_user_segment_lifetime_vehicle_km_D_road; target_segment_vehicle_km; direct_lifetime_maintenance_ownership; component_ID; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_load_distance; remaining_d; target_X; source_mode; original_B_reconstruction;| A_freight; residual_R; target_X_freight; transport_burden_per_reference; vehicle_lifetime_share; road_segment_lifetime_shares |  |
| c_events | age_remote; payment_remote | Count unique actual request IDs within each method/type/outcome cell, including retries as distinct actual IDs and excluding duplicate log copies. Source D counts ALL matching events in that same full B population. Attribute direct resources then residual by actual measured server CPU-seconds plus transferred bytes using separately metered compute/network pools; use all beneficiaries and same driver per pool. The actual target factor remains X/A. Its identical A*B/D/Q representation is permitted only after retaining actual target X and component-wise task/meter evidence that establishes the matching cell homogeneous in full attributed per-request vectors, including nested capital, energy, space/support and failures, and demonstrates target X=A*B/D within propagated measurement uncertainty. Same labels/provider/protocol/outcome alone are not evidence; retain target versus all-cell component comparison and common calibration uncertainty. This representation is not independent admission of an all-provider mean and does not relax c_target_resources target evidence. Otherwise bind only target f=X/A from c_target_resources or use the same actual X/Q, exclusively. Native A remains actual request count, not CPU or bytes. A failed or timed-out event retains observed work; missing backend resources are not zero. Server capital uses full host lifetime B divided by ALL-user measured lifetime workload CPU-seconds on that host, including failed/setup tasks; shared system/idle capital remains in full B and is distributed by the same all-user direct workload CPU-second shares. Network capital uses full equipment lifetime B divided by ALL-user interface octets sent+received on the owned equipment boundary; preserve the layer/boundary and count a physical interface transfer once per owned component. Do not count a copied endpoint record again. All idle/unassigned hardware burden remains in B. Server/network period energy first assigns measured direct work, then residual idle/support by ALL-user CPU-seconds or interface octets respectively; a completely idle period uses the same lifetime shares and keeps its period identity. Space uses actual occupied equipment m2*h for every user, common access by exclusive occupied area-time, full building lifetime capital divided by all-user lifetime occupied m2*h; vacancy remains in full B. Period room resources use the same all-user actual period area-time, or fixed lifetime shares only if the period is wholly vacant. Support uses actual direct person-task hours with residual support across ALL beneficiaries by direct task-hours in the matching period. If that complete period has no direct task-hours, retain unresolved support rather than silently choosing event counts. Positive-resource zero/unknown lifetime CPU, octet or area-time denominator is incomplete. These nested capital/period allocations precede event-cell B/D and are not applied again after X is target-attributed. | unique_request_id; endpoint; version; event_type; outcome; retries; all_matching_requests; full_B; direct_T_all; Q; host_lifetime_B; all_user_lifetime_CPU_s; network_lifetime_B; all_user_lifetime_interface_octets; measured_layer_boundary; all_user_period_CPU_and_octets; building_lifetime_B; all_user_lifetime_and_period_occupied_m2h; direct_support_task_h_all; idle_vacancy_ownership; component_ID; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; actual_target_X; representative_cell_component_comparison; shared_uncertainty; original_B_reconstruction;| A_age_remote; A_payment_remote; X_remote; remote_burden_per_reference; server_network_building_lifetime_shares; idle_energy_and_support_period_shares |  |
| c_waste | waste rows; treatment rows | For each location and exact carrier state, W0+G+I_new+R+V_in+J_in=H+Wend+V_out+J_out in actual kg. W0/Wend are opening/closing custody stocks; G is new waste generated from goods; I_new is an independently evidenced new inbound transfer excluding R; R is every actual receiver return; H is every gross outward dispatch, including re-dispatch and intersite transfer. V_in/V_out are paired material-state transformations or parent-child repartitions, never additional original waste generation; J_in/J_out are separately evidenced directional boundary material exchanges, never a balancing plug. Site-to-site transfers cancel only when aggregating the same closed boundary. Record their linked IDs, actual state and quantity. E is separately the sum of unique original/child carrier first-entry events into one declared treatment chain; an actual return and re-delivery changes R/H and custody stocks but never creates another E. For each state A_waste=A_treat=E, normalized once by Q; the waste output is only a carrier ledger and has no additional treatment factor, while treat_* owns X_chain. Complete-chain factor B_chain/E_chain uses ALL matching first-entry carriers and ALL actual chain resources including repeat transport and failed work. In stage reconstruction, use c_target_resources per stage component: complete direct coverage removes matching whole processed demand, partial direct coverage removes only measured covered demand, and residual uses all remaining actual processed incoming mass at that stage; keep each physical leg once and preserve partial/failed work with S=0 through attributable X_stage/Q rather than a zero-accepted-mass factor. Sum disjoint X_stage only instead of complete-chain B/E. Verify chain IDs, first-entry set, G/R/H/stocks, stage acceptance S and final fate F separately; unknown mass or fate cannot become air emission/disposal. No recycling substitution credit. | custody_location; state; parent_child_chain_ids; W0; generation_G; independent_new_inbound_I_new; actual_returns_R; gross_outward_H; Wend; paired_transformation_V_in_V_out; evidenced_directional_J_in_J_out; unique_first_entry_E_set; all_matching_chain_first_entries_E_chain; stage_acceptance_S; final_fate_F; stage_resources_all; carrier_contract; Q | physical_custody_residual_by_location_state; unique_chain_charge_E; A_waste_by_state; A_treat_by_state; exclusive_X_chain_or_sum_X_stage; waste_burden_per_reference |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows; reference | Only the reference count property and unit group are verified against retained official support; no product/service flow UUID is verified. Before binding a flow, obtain actual official direct response with receipt, byte hash, status, exact bilingual name, flow type, state/medium, reference property and unit group; resolve actual object applicability. Every instance has absent UUID plus unverified status until complete. A search hit, old pointer, similar product or another author conclusion is insufficient. Preserve cardinality for count, true time h, mass kg, area-time and transport units; do not substitute Item(s) for them. The verified official reference support names are exactly Number of items / 物品数量 (flow property) and Units of items / 数量 (unit group), with reference unit Item(s). Generic card/measurement terms such as 件数 describe counting only and are not asserted to be an official product-flow name. Every concrete product/service/waste flow remains unbound. | Original receipts, calibrated records, matching source and bilingual readback |
| q_completeness | all source instances | Candidate methodology is not a measured inventory or approved sale. Each positive occurrence requires raw evidence and actual complete source gate; each absence requires configuration/inspection/log evidence. Missing provider factors, lifetime, native D, directional bounds, current authorization, final fate or measurement remains unknown and blocks complete dataset claims; never replace with zero. Preserve source publication/version/time, applicability and contradictory evidence. | Original receipts, calibrated records, matching source and bilingual readback |
| q_uncertainty | all measurements and calculations | Retain instrument calibration, owner, timestamp, uncertainty and coverage; propagate original common calibration/source uncertainties together through ledger, allocation and Q. Repeated observations do not remove common bias. Keep measured, documented, estimated and bounded values distinct. Report source-specific sensitivity for lifetime, residual drivers, stock reconciliation and negligible exchanges; unexplained residuals are unresolved, not balancing emissions. | Original receipts, calibrated records, matching source and bilingual readback |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | all inventory rows | Require Q>0; unique original entitlements and Out events; complete stock and waste parent-child reconciliation; matched A/B/D native units; exclusive direct/residual/already-attributed paths; measured all-beneficiary drivers; complete age-route evidence; all conditional source occurrences or evidenced absences; current bilingual identity support and no unresolved source/gate/species/fate coverage before reporting complete inventory. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched g and actual vending route after complete source/collection gates |
| excluded_use | Whole-leaf average, pack equivalence, health claims, consumer smoking impacts or authorization |
| required_metadata | All reference qualifiers and ownership/native-unit ledger |
| required_quality_disclosure | Identity/source/data gaps, uncertainty and omitted downstream phases |
| update_trigger | Configuration, source, law/age system, channel, late claims, lifetime or waste-fate change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Non-store group includes vending; leaf 62428 tobacco coordinate verified against CPC3.0 source structure. |
| pmi-cigarette | handbook | https://www.pmi.com/faq-section/smoking-and-cigarettes/how-cigarettes-are-made | Manufacturer example of tobacco/other material and original pack boundaries; no recipe or numerical factor default. |
| jofemar-vending | handbook | https://www.jofemarusa.com/category_s/144.htm | Actual multiple-format vending, restocking, age restriction and telemetry example; not brand eligibility or consumption factor. |
| fda-retail | official_guidance | https://www.fda.gov/tobacco-products/retail-sales-tobacco-products/selling-tobacco-products-retail-stores | US-specific vending/age/pack rules; requires current local evidence, not global numerical defaults. |
| taspo-end | official_guidance | https://www.taspo.jp/TspEndNotice.html | Operator termination notice prevents treating taspo as active after March 2026. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical relationships that can be established and used, then other relationship such as economic value when unavailable; actual price representativeness. Knowing a physical mechanism is not evidence of a usable allocation relationship. Full-LCI application and fixed branch choice are authored PCR policy. |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | Supports actual useful delivered-energy content allocation as an alternative for process heat; return enthalpy and all useful outputs required, no default efficiencies imported. This PCR fixes that existing separated energy-pool alternative and applies its share to the complete corresponding LCI vector as authored policy. |
