---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-food-products-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Market-stall retail service for originally sealed dried durum-wheat pasta

## 1. Scope and Applicability

This PCR covers goods-inclusive market-stall retail of unfilled, uncooked dried pasta made from durum-wheat semolina and water, in the original sealed retail package. The reusable class includes different brands, shapes, fill quantities and packaging constructions; each actual recipe, forming/drying route, package construction and declared capacity is a separate configuration g. No cross-capacity or nutritional equivalence is claimed. Drying, no filling and sealed distribution define the ambient custody and no retail food-processing route; they are methodological boundaries, not an arbitrary SKU specification. Egg, milk, vegetable, enriched and gluten-free recipes require different ingredient inventories and are outside this version, as are fresh/frozen pasta, loose dispensing, retail repacking, cooking/tasting, shops and internet/mail-order routes. A market stall is included in CPC624. The cited manufacturer establishes that dried pasta is actually sold at market stalls; it is not an eligible-brand list or a measured foreground case. Product category evidence does not supply emission factors or authorize food compliance.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-food-products-n-e-c |
| classification_refs | CPC 3.0 62429; narrower: a defined part of group 237 goods, through the market-stall route only. |
| covered_products | This PCR covers goods-inclusive market-stall retail of unfilled, uncooked dried pasta made from durum-wheat semolina and water, in the original sealed retail package. The reusable class includes different brands, shapes, fill quantities and packaging constructions; each actual recipe, forming/drying route, package construction and declared capacity is a separate configuration g. No cross-capacity or nutritional equivalence is claimed. Drying, no filling and sealed distribution define the ambient custody and no retail food-processing route; they are methodological boundaries, not an arbitrary SKU specification. Egg, milk, vegetable, enriched and gluten-free recipes require different ingredient inventories and are outside this version, as are fresh/frozen pasta, loose dispensing, retail repacking, cooking/tasting, shops and internet/mail-order routes. A market stall is included in CPC624. The cited manufacturer establishes that dried pasta is actually sold at market stalls; it is not an eligible-brand list or a measured foreground case. Product category evidence does not supply emission factors or authorize food compliance. |
| excluded_products | Other recipes, filled/cooked/fresh/frozen pasta; loose/repacked products; other sales routes; consumer cooking and disposal. |
| representative_product | One actual originally sealed pack of dry semolina pasta accepted and finally retained under one original sales entitlement. No fixed brand, shape or fill size. |
| production_route | Wheat cultivation and milling, dough mixing/forming/drying, original packaging, supplier dispatch, road freight, ambient custody, stall display and handover; actual claims and waste resolved. |
| market_state | Unopened dry shelf-stable food in original sealed pack; actual labelled storage and acceptance conditions recorded per g. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply the declared g pack by a market-stall retail service including goods burdens. |
| How much | One finally retained qualified delivery entitlement for one original retail pack. |
| How well | Identity, unopened seal, original packaging, actual label, condition and agreed acceptance recorded; no assumed shelf-life or safety threshold. |
| How long or cycle | Closed cohort from first attributable supplier dispatch through final physical returns, replacements, stock transfer and waste fate closure. |
| reference_flow_link | qualified |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Market-stall retail service for originally sealed dried durum-wheat pasta |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | g; recipe and wheat origin; forming/drying route; original package BOM and actual capacity; supplier/source gates; market and period; original entitlement and package IDs; acceptance and claim closure; physical versus monetary events; Q; collection uncertainty; allocation and source ownership; outstanding identity/source gaps. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Q is the count of finally retained qualified entitlements for one actual g pack each; all rows use per reference flow. Pack capacity and current food wet mass are separately declared and cannot silently convert this count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Complete upstream goods from resource extraction; physical retail ledger starts at supplier dispatch. |
| starting_condition_role | goods-inclusive retail service |
| product_classification_scope | CPC3.0 62429 narrower market-stall dry-pasta class |
| recursive_input_rule | Do not use another same-scope retail output as zero-burden goods; resolve actual supplier goods and original-ID source gates. |
| upstream_dataset_requirement | Complete configuration-specific original packed-pasta inventory with transparent coproduct allocation. |
| disclosure | g, service gates, quantities, sources, ownership, exclusions and incomplete evidence. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_classification | retail | CPC624 includes market stalls and CPC62429 includes group237 pasta goods. This PCR covers goods-inclusive market-stall retail of unfilled, uncooked dried pasta made from durum-wheat semolina and water, in the original sealed retail package. The reusable class includes different brands, shapes, fill quantities and packaging constructions; each actual recipe, forming/drying route, package construction and declared capacity is a separate configuration g. No cross-capacity or nutritional equivalence is claimed. Drying, no filling and sealed distribution define the ambient custody and no retail food-processing route; they are methodological boundaries, not an arbitrary SKU specification. Egg, milk, vegetable, enriched and gluten-free recipes require different ingredient inventories and are outside this version, as are fresh/frozen pasta, loose dispensing, retail repacking, cooking/tasting, shops and internet/mail-order routes. A market stall is included in CPC624. The cited manufacturer establishes that dried pasta is actually sold at market stalls; it is not an eligible-brand list or a measured foreground case. Product category evidence does not supply emission factors or authorize food compliance. The dry-pasta standard describes a broader recipe class and the route source covers other recipes and shops too. | un-cpc-624; un-cpc-62429; us-macaroni-2025; pappardelle-market-route |
| b_gates | retail | Include resource extraction through wheat production, milling, pasta forming/drying and original packing in goods, then all attributable dispatch/return/redelivery freight, custody, stall operation, claims and waste through closure. Ordinary customer shopping travel, employee commuting, household cooking and post-retention household disposal are excluded and disclosed. A retained nonconforming delivery is not qualified. A refund alone does not establish physical return, failed acceptance or extinguished entitlement. |  |
| b_sources | retail | Every goods or bounded-service instance needs a named supplier or inspectable owned-operation model, exact object/contract and stages, original resource vector B, matching native denominator D, source hash, period and geography. Include source electricity/fuels/water/materials, actual emissions, capital manufacture/maintenance/end-of-life and waste. Missing provider content is incomplete, never zero. Maintain component-stage-location-interval ownership: an included component is not added a second time; concurrent distinct assets remain separate. A fee cannot stand for physical activity. |  |
| b_pack | retail | The original retail pack, all attached label/closure members and actual source transit wrapping belong to goods production once. Added uncoated kraft carry bags use kraft. Unused stock retains original burdens. A discarded original pasta composite carrier may remain one assembled waste object even if damaged, opened or partly emptied, provided its actual remaining food, packaging, headspace, contamination and state match the exact receiver contract and source. Damage does not require dismantling. Create separated pasta or material child carriers only when physical separation actually occurs; retain attachments with the measured parent. Apply c_waste parent retirement and output ownership before counting children. An incompatible unlisted material/state/receiver needs its own exact card before completion. Damaged customer returns are actual-state ledger events, never new intact-goods inputs. |  |
| b_services | retail | custody owns only the specified storage location including its energy and racks; space owns market land/building and organizer utilities after removal of separately metered stall electricity. table and canopy each own one exact asset and its maintenance; payment_* owns the terminal/network/data-centre resources and must exclude electricity recorded by electricity. cleaning owns surface cleaning after loose food/packaging is collected, including its agents, water, equipment, wastewater and residues. Each boundary is confirmed against the actual contract. Manual cash transactions do not create electronic payment events. |  |
| b_exchanges | retail | Do not infer zero directional water or gas exchange from stable pack mass. Use validated cumulative species transfer records for the exact package, seal, g, temperature/humidity and exposure history under cp_transfer; sum nonoverlapping histories once. Water vapour uptake and release are separate elementary rows. Other confirmed species/directions require exact added rows and media. Gross pasta losses never become assumed CO2. Original trapped gas, food and packaging moisture, and transferred carrier contents remain stocks until an actual external transfer; an observed gas release needs its own exact species/direction card. No routine experiment is asserted: existing validated source records may satisfy this gate; missing applicable records remain a disclosed completion gap. |  |
| b_waste | retail | Waste generation, initial service-chain entry, each dispatch/receiver return and individual completed stage have distinct IDs and measured masses. A complete-chain source is charged only once at first entry into its exact carrier/receiver contract; retries do not create another complete-chain charge. Additional retry/failed-stage resources absent from that source are attributed separately. Never add freight already inside a chain source. These treatment cards use whole-chain mode only. If no verified complete-chain source exists, define exact additional stage-specific cards before completion, with no shared stage charged twice. Waste-output rows are physical carrier transfers only, with no automatic second treatment link. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Market-stall retail service for originally sealed dried durum-wheat pasta | required | One actual g and closed cohort | foreground | qualified |

### Process: Market-stall retail service for originally sealed dried durum-wheat pasta (`retail`)

#### Inputs

##### Product flows

###### Originally sealed dried durum-wheat semolina pasta pack (`goods`)

One complete original pack of actual g at supplier dispatch; its source includes food, original packaging and upstream production. Original-ID ledger and c_goods determine the consumed count and carried burden vectors.

- Selected flow: Originally sealed dried durum-wheat semolina pasta pack
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_goods`
- Sources: 

###### Road freight service for the declared loaded consignment (`freight`)

Gross carried mass times actual loaded distance; all closed-tour empty, failed and reverse legs are in the provider resource vector. Waste-chain-contained transport is excluded here.

- Selected flow: Road freight service for the declared loaded consignment
- Flow property / unit: Goods transport (mass*distance) / tkm
- Amount rule: A_freight/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_freight`
- Sources: 

###### Ambient dry-pasta storage service at the declared facility (`custody`)

Measured external occupied volume integrated over custody time; includes the exact storage location resources and racks, excludes stall and freight.

- Selected flow: Ambient dry-pasta storage service at the declared facility
- Flow property / unit: Occupied volume-time / m3*h
- Amount rule: A_custody/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Market-stall space occupation service (`space`)

Reserved stall area integrated over setup, trading and removal time; organizer source owns land/building and assigned common utilities, excluding separately owned equipment, waste and electricity.

- Selected flow: Market-stall space occupation service
- Flow property / unit: Area-time / m2*h
- Amount rule: A_space/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Display-table availability service (`table`)

Reserved hours of one recorded complete display table; source includes its actual construction, transport not already in freight, maintenance and end-of-life.

- Selected flow: Display-table availability service
- Flow property / unit: Time / h
- Amount rule: A_table/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Market-stall canopy availability service (`canopy`)

Reserved hours of one specified complete canopy with attached frame; no second frame card. Conditional on actual use.

- Selected flow: Market-stall canopy availability service
- Flow property / unit: Time / h
- Amount rule: A_canopy/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Electricity supplied to stall equipment (`electricity`)

Independently metered attributable stall consumption; remove the same electricity from any enclosing service source. No assumed occurrence.

- Selected flow: Electricity supplied to stall equipment
- Flow property / unit: Energy / kWh
- Amount rule: A_electricity/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Post-collection stall-surface cleaning service (`cleaning`)

Actually cleaned area per recorded cleaning pass; source includes staff time, instruments, agents, water and complete residue treatment after collected food/packaging has been removed.

- Selected flow: Post-collection stall-surface cleaning service
- Flow property / unit: Area / m2
- Amount rule: A_cleaning/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Electronic payment authorization event (`payment_authorization`)

One actually recorded authorization event; retain exact provider/terminal/network/data-centre resource coverage and remove separately metered stall electricity. Event counts are independent of sales count and fees.

- Selected flow: Electronic payment authorization event
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment_authorization/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Electronic payment settlement event (`payment_settlement`)

One actually recorded settlement event; retain exact provider/terminal/network/data-centre resource coverage and remove separately metered stall electricity. Event counts are independent of sales count and fees.

- Selected flow: Electronic payment settlement event
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment_settlement/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Electronic payment reversal event (`payment_reversal`)

One actually recorded reversal event; retain exact provider/terminal/network/data-centre resource coverage and remove separately metered stall electricity. Event counts are independent of sales count and fees.

- Selected flow: Electronic payment reversal event
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_payment_reversal/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_services`
- Sources: 

###### Uncoated kraft-paper carry bag (`kraft`)

Net mass of new bags first consumed or causally discarded; actual fibre/additive construction source required. Reuse does not repeat manufacture.

- Selected flow: Uncoated kraft-paper carry bag
- Flow property / unit: Mass / kg
- Amount rule: A_kraft/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: 

###### Complete waste-management chain for the discarded original dried-pasta composite carrier (`treat_pack`)

Measured first-entry mass of this exact carrier into its named receiver contract, not every re-dispatch. Require stage ledger, actual transport and treatment resources, and final fate; use c_waste for uncompleted/failed stages.

- Selected flow: Complete waste-management chain for the discarded original dried-pasta composite carrier
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pack/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete waste-management chain for separated discarded dried semolina pasta (`treat_pasta`)

Measured first-entry mass of this exact carrier into its named receiver contract, not every re-dispatch. Require stage ledger, actual transport and treatment resources, and final fate; use c_waste for uncompleted/failed stages.

- Selected flow: Complete waste-management chain for separated discarded dried semolina pasta
- Flow property / unit: Mass / kg
- Amount rule: A_treat_pasta/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete waste-management chain for discarded uncoated kraft-paper bag (`treat_kraft`)

Measured first-entry mass of this exact carrier into its named receiver contract, not every re-dispatch. Require stage ledger, actual transport and treatment resources, and final fate; use c_waste for uncompleted/failed stages.

- Selected flow: Complete waste-management chain for discarded uncoated kraft-paper bag
- Flow property / unit: Mass / kg
- Amount rule: A_treat_kraft/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete waste-management chain for separated discarded corrugated paperboard (`treat_board`)

Measured first-entry mass of this exact carrier into its named receiver contract, not every re-dispatch. Require stage ledger, actual transport and treatment resources, and final fate; use c_waste for uncompleted/failed stages.

- Selected flow: Complete waste-management chain for separated discarded corrugated paperboard
- Flow property / unit: Mass / kg
- Amount rule: A_treat_board/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Complete waste-management chain for separated discarded ldpe film (`treat_ldpe`)

Measured first-entry mass of this exact carrier into its named receiver contract, not every re-dispatch. Require stage ledger, actual transport and treatment resources, and final fate; use c_waste for uncompleted/failed stages.

- Selected flow: Complete waste-management chain for separated discarded ldpe film
- Flow property / unit: Mass / kg
- Amount rule: A_treat_ldpe/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

###### Water vapour from ambient air (`vapour_in`)

Directional atmospheric uptake crossing the declared retail package/custody boundary, distinct from initial food/packaging moisture and purchased water.

- Selected flow: Water vapour from ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_in/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_transfer`
- Sources: 

#### Outputs

##### Product flows

###### Market-stall retail service for originally sealed dried durum-wheat pasta (`qualified`)

One finally retained qualified original entitlement for one declared g pack. Replacements fulfil the original entitlement once; monetary refund alone does not remove Q.

- Selected flow: Market-stall retail service for originally sealed dried durum-wheat pasta
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_goods`
- Sources: 

##### Waste flows

###### Discarded original dried-pasta composite carrier (`waste_pack`)

One actual carrier state in the disjoint net external output set W under c_waste. Retire and cancel a provisional parent only when real separation creates children; retain the whole residual composite when its actual state matches its receiver contract. Record gross generation, transformations, atmospheric species transfers, stocks and re-dispatch independently.

- Selected flow: Discarded original dried-pasta composite carrier
- Flow property / unit: Mass / kg
- Amount rule: A_waste_pack/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Separated discarded dried semolina pasta (`waste_pasta`)

One actual carrier state in the disjoint net external output set W under c_waste. Retire and cancel a provisional parent only when real separation creates children; retain the whole residual composite when its actual state matches its receiver contract. Record gross generation, transformations, atmospheric species transfers, stocks and re-dispatch independently.

- Selected flow: Separated discarded dried semolina pasta
- Flow property / unit: Mass / kg
- Amount rule: A_waste_pasta/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Discarded uncoated kraft-paper bag (`waste_kraft`)

One actual carrier state in the disjoint net external output set W under c_waste. Retire and cancel a provisional parent only when real separation creates children; retain the whole residual composite when its actual state matches its receiver contract. Record gross generation, transformations, atmospheric species transfers, stocks and re-dispatch independently.

- Selected flow: Discarded uncoated kraft-paper bag
- Flow property / unit: Mass / kg
- Amount rule: A_waste_kraft/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Separated discarded corrugated paperboard (`waste_board`)

One actual carrier state in the disjoint net external output set W under c_waste. Retire and cancel a provisional parent only when real separation creates children; retain the whole residual composite when its actual state matches its receiver contract. Record gross generation, transformations, atmospheric species transfers, stocks and re-dispatch independently.

- Selected flow: Separated discarded corrugated paperboard
- Flow property / unit: Mass / kg
- Amount rule: A_waste_board/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

###### Separated discarded LDPE film (`waste_ldpe`)

One actual carrier state in the disjoint net external output set W under c_waste. Retire and cancel a provisional parent only when real separation creates children; retain the whole residual composite when its actual state matches its receiver contract. Record gross generation, transformations, atmospheric species transfers, stocks and re-dispatch independently.

- Selected flow: Separated discarded LDPE film
- Flow property / unit: Mass / kg
- Amount rule: A_waste_ldpe/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste`
- Sources: 

##### Elementary flows

###### Water vapour to ambient air (`vapour_out`)

Directional external atmospheric release only; internal drying redistribution and transferred carrier moisture are not emissions.

- Selected flow: Water vapour to ambient air
- Flow property / unit: Mass / kg
- Amount rule: A_vapour_out/Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_transfer`
- Sources: 

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_shared | retail | For each exact component k fix original source/version/gate/period, all beneficiaries I, target membership and actual native driver under a_drivers/c_freight before allocation. F contains only beneficiaries whose complete directly observed vector Full and matching complete physical demand are removed together; J=I minus F retains partial-direct beneficiaries. Their disjoint partial direct vectors are T_j. Gross mode R=B-sum_F Full-sum_J T; already-residual mode uses the evidenced same R with original subtraction and demand-removal receipts unchanged; do not subtract again. For j in J independently measure d_remaining,j=d_total,j-d_covered,j in the SAME component/covered interval, then X_j=T_j+R*d_remaining,j/sum_J d_remaining. Full beneficiaries receive only Full. Direct work in a different component removes none of this demand; resource-value ratios cannot infer covered demand. Already-attributed exact target X is used unchanged, with no extra direct addition/share. Require nonnegative quantities, complete all-user/idle coverage and sum_all X=B. R=0 needs no division; positive R with zero/unknown remaining demand retains named causal absolute responsibility and incomplete attribution. Native full service A remains independently observed, not d_remaining; target factor=X/A with A/Q yields X/Q once, and positive zero-A X is absolute X/Q without invented activity. Preserve source versions and original-cohort corrections; no unrelated later cohort charge. | ghg-product-2011 |
| a_drivers | retail | Keep the service delivery denominator separate from component resource and capital drivers. Custody service remains occupied m3*h; space remains reserved m2*h; table/canopy remain reserved asset h; cleaning remains actually cleaned m2; payment remains separately counted authorization/settlement/reversal events. For every original component pool, apply a_shared only with its own all-user native driver: storage building capital uses reserved floor-area-hours, rack capital uses reserved storage-volume-hours, and conditioning-equipment capital uses measured equipment-operating hours; directly meter conditioning energy and allocate only its common residual by actual occupied volume-hours; table/canopy capital uses reserved asset hours; vehicle capital uses tour-reserved vehicle hours; cleaning-tool capital uses its measured operating hours, never cleaned m2. Cleaning energy/material/water are direct metered/consumed quantities; only unresolved shared cleaning operating resources use measured tool-operating hours. Payment terminal active resources use terminal-active seconds, network resources use attributable transferred bytes, computing resources use measured CPU-seconds, and storage resources use byte-hours; these denominators cover every benefiting user and event type at the corresponding component gate. Do not apply one event processing-time proxy to all components. Original capital manufacture and final disposal use that component’s full documented actual/forecast lifetime driver, all users and maintenance intervals; do not count a whole asset each cohort. Record every setup, standby and idle interval. Reserved idle belongs to its reserving user/session; unreserved idle enters the same component’s common residual pool and is allocated over all active beneficiaries in the declared complete period. A zero-active period is carried into a documented next active period within the same lifetime; an entirely unused lifetime is charged to its documented procuring owner’s causal order cohort through X/Q. No beneficiary, zero denominator or missing lifetime/causal-owner evidence means incomplete, never a dropped interval. Forecast lifetime and carry-over changes retain uncertainty. |  |
| a_goods | retail | Keep goods burdens by original pack ID and g, including causal rejects, samples and replacement packs once. The included set U comprises opening and first acquired/imported originals attributable to this cohort; the single outgoing set V comprises disjoint unspent closing stock and transferred originals. Preserve original per-ID burden vectors, using sum(U vectors)-sum(V vectors), never a wet-mass proxy. Internal handover/return cycles are not new acquisitions.  V includes ONLY intact/recoverable unused originals whose exact inherited vectors are accepted by named stock/transfer receivers, never final customer fulfilment, rejected/damaged goods, losses or destructive specimens; those causal originals remain in U minus V once. Upstream wheat/cultivation, semolina milling, pasta forming/drying, packaging and any actual CHP use a_upstream/physical_source_basis/economic_source_pool and the applicable fixed thermal rules; no later separately accepted stage-method contract substitutes for this PCR. No coproduct avoided credit. | ghg-product-2011; fao-feeds-2016 |
| a_upstream | goods | Subdivide independently reconciled product-specific ingredient/milling/forming/drying/packing/utility operations first; retain their actual direct vectors and all inherited stocks once. Identify every actual useful output, function, state, native quantity, destination and common production gate/period. The dry-mass branch is admitted ONLY for a same-stage pool of evidenced comparable material functions/composition/state where independently measured water-free output masses represent the actual common material-throughput relationship. Record the source mechanism and driver applicability, actual moisture and all useful outputs including assigned finished stock; exclude free/retained water, waste and internal circulation from that dry denominator. It is not automatically applicable to unlike food semolina/feed bran/germ/straw/energy or chemical-function coproducts or a mixed material/energy pool. Other outputs first use a uniquely usable source-specific physical basis under physical_source_basis; knowledge of a total joint process alone does not identify individual contributions. If physical allocation intrinsically cannot be established OR USED, apply economic_source_pool to ALL useful outputs of that entire residual pool, not a physical target share plus economic other-output share. Missing obtainable meters/output/stock/composition/coefficients or model-validation records for an otherwise usable basis remain missing_field_evidence, never permission to switch economics; if the gate itself cannot yet be distinguished record allocation_basis_unresolved with the exact engineer/source-custodian evidence needed. For a valid dry-mass pool set w_j=m_dry,j/sum_all useful m_dry and X_j=D_j+R*w_j after disjoint direct subdivision, R=B-sum_all D_j. Direct product-specific post-separation work does not remove that product from remaining joint-production beneficiaries. R=0 needs no division; positive R with zero/unknown denominator stays absolute/incomplete. Already attributed source vectors are not re-shared. CHP sources use the fixed functional and state hierarchy in chp_source/unsupported_source_extension, never the dry-mass rule or a freely chosen method: process-heat uses energy content, sole-work uses work potential when defined, and the declared mixed-function case uses one consistent whole-pool energy-content policy as specified there. For all production allocations retain original-ID component vectors and V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close, including WIP and finished stocks. Allocate complete useful production first, then carry directly traced accepted dispatch originals or independently measured homogeneous original-output split shares; only B_dispatch=V_actual_dispatch divides matching D_dispatch at that same native gate. Other dispatches/recoverable transfers/closing stocks keep their original vectors, never full production divided by a smaller dispatch or fresh allocation of inherited stock. Already dispatch-specific sources bypass another stock subtraction. Responsible production losses/treatment stay embedded once; later stock loss retains its original accountable cohort. For actual wheat-grain/straw and semolina/bran/germ joint stages, do not assume dry mass merely because all contain plant matter: food/feed/material/energy functions differ. FAO feed guidance supports same-function grouping and fixed physical-then-economic reasoning; this PCR extends that reasoning to its goods-inclusive pasta source, not a claim that the feed guideline validates pasta. Comparable semolina grades may use dry mass only under the above same-function/throughput admission. If no usable output-specific physical model exists for the unlike-function pool, apply whole-pool economics using quantity-weighted common-gate values over the five complete years ending with the source year, with all outputs and mass/energy sensitivity; never adopt FAO example fractions, low-value cut-offs or avoided-product credits. Missing obtainable records is still a field gap. | ghg-product-2011; ghg-chp-work; fao-feeds-2016 |
| physical_source_basis | goods upstream source pools | After the fixed same-function dry-mass branch and independent subdivision, admit a physical source basis only when primary mechanistic equations or independent controlled evidence uniquely determine each actual output j nonnegative same-component native demand d_total,kj at its measured operating state. An additive d_total,kj=a_kj*q_j is one admissible form, with a units component-native resource/output-native unit; nonlinear equations are also admitted only if they determine output contributions without a modeller-chosen interaction/base split. Fixed-ratio outputs or a total nonlinear process law alone do not identify those demands. Independent U_k must reconcile to sum_all d_total,kj within predeclared metering/model uncertainty, with all useful outputs, stocks, failures and base/idle components represented. Coefficients/functions need primary equation locators, units, actual validity range and independent validation; observational fit alone is insufficient. If not uniquely fixed by conservation, controlled independent variation must identify the coefficients, never invented independent observations. For physical service components use a_shared complete/partial direct coverage and matched remaining same-component native demand; do not treat a burden-vector fraction as covered physical work. Then use X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj for remaining J, complete directly covered recipients receive their Full only, and require nonnegative quantities/residual and sum_all X_kj=B_k. Keep distinct components/units, R=0 without division and positive R with missing/zero demand absolute/incomplete. Direct product-specific operations on a joint production pool do not remove the product from its still-joint mechanism. Use the applicable CHP fixed branches first. Supplier process engineer records actual mechanism, constraints and independence evidence; source custodian supplies raw outputs/meters/stocks/values; dataset author records physical_basis_usable, physical_allocation_unusable or allocation_basis_unresolved with exact source hashes. Intrinsic joint interaction or constrained coproduction making output-specific physical contribution unusable triggers the already fixed whole-pool economic_source_pool; ordinary missing usable measurements remain field-evidence gaps. A supplier signature, lack of a convenient meter or a preferred result cannot select the branch. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; qualified | Original traceable measurement and source record | g; recipe; source_gate; supplier; source_B_D_hash; pack_id; entitlement_id; gross_dispatch; physical_return; refund; replacement; acceptance; closure; U; V; vector_transfer; upstream_stage_id; joint_output_gate; fixed_branch_status_reason; method_inputs_denominator; source_implementation; retired_unqualified_originals; exact_recoverable_V_receipts | Retail custodian scans original pack and entitlement IDs at each receipt/dispatch/return; records label, recipe, seal and acceptance with timestamps and photographs. Supplier provides complete g-specific per-pack production/packing source and common-gate coproduct dry masses. Close original entitlement and physical stock ledgers independently; preserve monetary refunds separately.  Apply fixed cp_upstream/a_upstream branch and original production/WIP/stock/dispatch-vector closure at every actual supplier stage. V requires named receiver acceptance of the same recoverable original and vector; final customer dispatch, damaged/lost originals and test withdrawals are not V. Retain retired-unqualified IDs separately from physical destruction. | Item(s) | Every actual event/interval and configuration change | Complete cohort and attributable source/lifetime periods | Actual supplier, custodian, stall, carrier and receivers | per reference flow | Original receipts, configuration BOM, scan/acceptance records, source inventories, co-product method and closure signoff. |
| cp_upstream | retail | goods | Upstream allocation/state/stock originals | source_process_ID; all_useful_output_ID_function_state_destination; branch_status_reason; primary_equation_locator; coefficient_native_units; independent_identifiability_validation; total_covered_remaining_native_demand; all_output_dry_mass_moisture_function; all_gate_output_quantity_value; original_WIP_finished_dispatch_vectors; source_ID; geography; period; g; gate; net_source_kWh; plant_outputs; useful_heat; heat_out_return_mass; enthalpy_h; entropy_s; T0; P0; reference_h0_s0; phase; property_equation_version; carrier_composition_concentration; meter_supply_return_flow_positions; q_m_kg_s; q_v_m3_s; rho_kg_m3_at_flowmeter; liquid_property_domain; heat_meter_calibration_response; integrated_heat_MJ; method_validation_status; saturation_P_T; calorimeter_initial_final_M_U; condensate_dm_h; Q_removed; W_in; KPE; x_and_joint_uncertainty; common_all_purchaser_method_receipt; useful_supply_batch_IDs; corresponding_return_IDs; matched_replacement_feed_IDs; dm_supply_return_makeup_kg; h_supply_return_makeup; opening_closing_water_mass_energy_stocks; blowdown_other_outlet_feed_links; fuel; composition; own_use; standby; network_input; segment_outputs; other_exports; losses; gaps; controls_aux; atomic_B; direct; d; generation_asset_period_hours; lifetime_equipment_service_hours; all_periods; lifetime; component_coverage; source_hash; branch_reason_and_access_evidence; secondary_E_Qloss_deltaU_Win; eta_H_eta_P_separate_production_boundary; useful_output_lot_q_native_unit; gate_unit_value_currency_date; contract_market_downstream_cost_evidence; B_k_D_ik_R_k; whole_pool_weights; original_stock_value_source_correction_versions; B_h_jv; C_gate_jv; L_nonuseful_primary_jv; deltaS_unreleased_primary_jv; auxiliary_owned_loss_component_IDs; auxiliary_owned_storage_component_IDs; primary_auxiliary_component_attribution_receipts; grain_milling_five_complete_year_gate_price_quantity_currency; all_useful_output_measured_dry_matter_gross_energy_MJ_per_kg; gross_energy_calorimetry_method_uncertainty | The upstream source owner and process engineer collect each actual stage pool, all useful-output functions/quantities/state/recipients and complete original resource/stock vectors. Establish a_upstream dry-mass comparability/driver admission or the primary physical_source_basis mechanism and independent evidence; record intrinsic unusability separately from obtainable missing records before fixed economics. For CHP, record useful-use contracts before outcomes and collect only its applicable chp_source/steam_state/liquid_heat_meter/heat_return_matching/unsupported_source_extension/source_efficiency/economic_source_pool originals: synchronized flow/mass/T/absoluteP/composition, required h and only physically applicable s/reference, actual return/makeup/stock and isolated-secondary loss/work/gate/source-vintage mappings; never invent primary entropy or change gates. Supplier/recipient owners reconcile physical mass/energy and all useful beneficiaries, all direct/residual atomic components and actual dispatch versions. Collect actual native output quantities and same-period common-gate comparable net values for the fixed economic branch, with independent contract/market/downstream-cost evidence and uncertainty. Preserve each calibration/source hash, shared covariance, failed/idle/zero-output responsibility and original-version corrections. Actual apparatus/assay validation is required for data admission; property equations or this candidate protocol do not prove an instrument exists. Missing branch/state/output/ownership/value records block dependent results, not an invitation for arbitrary source factors. For actual grain/milling economics retain five complete matched years of gate quantities/values; sensitivity uses the same complete output set and measured dry matter and gross calorific energy MJ/kg dry matter with method/calibration/uncertainty, not literature example fractions. Do not replace the fixed base branch by the sensitivity result. | actual component/output native units; kg; kg dry matter; kWh; MJ; K; Pa or MPa absolute; MJ/kg; MJ/(kg*K); kg/s; m3/s; kg/m3; s; dimensionless x/eta; declared currency/native output; MJ/kg dry matter | Every source/output/condition change and period/stock closure | Complete original source cohorts, all transfers/stocks and applicable asset lifetimes | Actual upstream material/CHP producer and all recipients | per reference flow | Original equations, calibrations, all-output/vector/stock closure, contracts/value evidence and uncertainty |
| cp_freight | retail | freight | Original traceable measurement and source record | tour_id; leg_id; carrier; route; km; gross_kg_by_beneficiary; empty_leg; failed_leg; vehicle_energy; reserved_vehicle_h; lifetime_vehicle_h; source_B; T_j; all_beneficiaries; source_exclusions; component_ID; source_mode; Full_all; partial_T_all; matched_total_covered_remaining_native_demand; original_native_A; target_membership; all_component_closure; zero_activity_owner; original_source_version | Carrier retains dispatch and receiver receipts, calibrated load weights and GPS/odometer distance for every leg in each closed tour, including backhaul/empty failures; collect all beneficiary load-distance and directly metered resources, reconcile trip fuel/energy and provider capital sources with vehicle reserved/lifetime hours and all users. Collect complete/partial direct vectors and independently observed matching total/covered/remaining same-component demand under a_shared, with exact task/leg/time receipts, all-user closure and original native A retained separately. Resource shares cannot stand for physical demand. | native unit per row; actual component-driver and resource units | Every actual event/interval and configuration change | Complete cohort and attributable source/lifetime periods | Actual supplier, custodian, stall, carrier and receivers | per reference flow | Trip log, calibrated weighings, energy reconciliation, exact transport source boundary and all-beneficiary ledger. |
| cp_services | retail | custody; space; table; canopy; electricity; cleaning; payment_authorization; payment_settlement; payment_reversal | Original traceable measurement and source record | contract_id; component_stage_interval; provider; source_B_D_hash; timestamps; dimensions; reservations; meter_readings; staff_h; asset_BOM; lifetime_driver; all_beneficiaries; direct_T; cleaned_m2; event_id; event_type; processing_seconds; reserved_session_seconds; all_provider_users; component_id; native_driver; tool_operating_h; terminal_active_seconds; network_bytes; CPU_seconds; storage_byte_hours; full_lifetime_driver; all_user_driver; reserved_idle; unreserved_idle; carryover_period; causal_owner; component_ID; source_mode; Full_all; partial_T_all; matched_total_covered_remaining_native_demand; original_native_A; target_membership; all_component_closure; zero_activity_owner; original_source_version | Named storage/site/equipment/cleaning/payment owners log each interval and event. Measure occupied dimensions and time; retain reservation/idle/setup hours, meter start/end readings, actual cleaning passes and typed payment receipts. Obtain full source resource and lifetime records including separate staff hours and prove component nonoverlap. Review each changed contract and asset. Each component owner independently records its actual native driver, complete lifetime/all-user denominator and every reserved/unreserved idle interval under a_drivers; reconcile component pools before service aggregation, retain carry-over and zero-activity causal-owner records. Collect complete/partial direct vectors and independently observed matching total/covered/remaining same-component demand under a_shared, with exact task/leg/time receipts, all-user closure and original native A retained separately. Resource shares cannot stand for physical demand. | native unit per row; actual component-driver and resource units | Every actual event/interval and configuration change | Complete cohort and attributable source/lifetime periods | Actual supplier, custodian, stall, carrier and receivers | per reference flow | Signed contracts, dimension/meter calibration, time logs, full provider inventory, maintenance/lifetime records, type-specific payment coverage and ownership matrix. |
| cp_material | retail | kraft | Original traceable measurement and source record | material_id; composition; opening_kg; receipts_kg; first_use_kg; causal_discard_kg; reuse; closing_kg; source_B_D_hash | Packing custodian weighs actual new kraft bag batches and reconciles first use/discard against stock movements each shift; actual construction and supplier source include additives. Record reusable versus new states independently. | kg | Every actual event/interval and configuration change | Complete cohort and attributable source/lifetime periods | Actual supplier, custodian, stall, carrier and receivers | per reference flow | Calibrated scale, original supplier BOM/source and material stock reconciliation. |
| cp_waste | retail | treat_pack; treat_pasta; treat_kraft; treat_board; treat_ldpe; waste_pack; waste_pasta; waste_kraft; waste_board; waste_ldpe | Original traceable measurement and source record | carrier_id; parent_id; composition; state; wet_kg; tare; moisture; chain_id; stage_id; generated; first_entry; dispatch; receiver_return; accepted; rejected; closing; final_fate; source_B_D_hash; failed_resources; residual_child_id; retired_parent; cancelled_output; gross_generation_G; first_crossing_W; measurement_time; transform_in; transform_out; species_in; species_out; actual_receiver_state | Waste custodian and each receiver independently weigh actual carriers at generation, real transformation, first external crossing, first chain entry, return and stage acceptance, with measurement times and states. Damage alone does not create a separation event. Record whole composite acceptance against the exact receiver contract or link physically separated children/residuals to a retired parent and cancel its provisional output. Preserve gross generation and first-crossing ownership separately; use calibrated directional species measurements or the applicable cumulative evidence in cp_transfer in custody/transform balances. Receiver-stage children already inside a complete-chain source are not new retail outputs. Collect exact whole-chain exclusions and actual failed/repeated resources, composition, attachment and final-fate evidence. | kg | Every actual event/interval and configuration change | Complete cohort and attributable source/lifetime periods | Actual supplier, custodian, stall, carrier and receivers | per reference flow | Calibrated weigh tickets, composition/attachment photos, unique stage and carrier logs, receiver contract and final-fate evidence. |
| cp_transfer | retail | vapour_in; vapour_out | Original traceable measurement and source record | package_id; g; seal; initial_contents; exposure_start_end; temperature; humidity; species; direction; cumulative_kg; detection_bound; source_method; uncertainty; covered_conditions | Custodian logs actual package exposure and seal history; supplier/verified method owner supplies directional cumulative species-transfer results for matching full-package conditions with method, validation and bounds. Match all intervals and propagate uncertainty under c_transfer. Reuse existing validated data; do not assert an experiment occurred. Record absent species only with applicable bounds; missing coverage prevents a complete claim. | kg | Every actual event/interval and configuration change | Complete cohort and attributable source/lifetime periods | Actual supplier, custodian, stall, carrier and receivers | per reference flow | Actual condition logger calibration, original package-condition validation, species/direction detection bounds and uncertainty. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_q | retail | Q counts unique original entitlements whose final g delivery is retained and qualified at closure. Replacement chains count once; canceled/unfulfilled/retained-nonconforming entitlements and destroyed samples do not count. Link gross dispatch G and actual physical return R to original IDs in a separate ledger; never subtract refunds without a physical/acceptance/entitlement event. Require Q>0 for normalization. | entitlement_id; pack_id; g; acceptance; physical_return; replacement_link; closure | Q |  |
| c_goods | retail | A_goods=count(U)-count(V) within the same g and original source stratum; source burden contribution is [sum(U vectors)-sum(V vectors)]/Q, with original source per-pack B/D. U and V are the a_goods sets; never subtract closing stock again as transfer. Pack count: opening+new_receipts+incoming_transfers+customer_returns=gross_customer_dispatch+retired_unqualified_originals+outgoing_transfers+closing. G/R are internal to this cohort and are not separate returned-product inputs. Retire a discarded or no-longer-qualified original from the saleable-pack count once; this count withdrawal does not assert physical destruction or dismantling. Track its continuing composite and any actually separated children in the c_waste mass/ownership ledger. | U; V; original_vectors; source_B; source_D; opening; receipts; G; R; retired_unqualified_originals; transfers; closing; Q | A_goods; goods_burden_per_reference |  |
| c_native | retail | For each independently measured material, service or elementary amount A_i, row amount=A_i/Q. Use the same native unit as its source; never divide already normalized data again. Kraft A is first consumption plus causal discard, verified by stock balance. For shared services use X_g/A_g with A_g/Q, or X_g/Q directly when zero activity prevents a meaningful factor. 1 kWh=3.6 MJ; kg to tonnes divides by 1000 exactly once. | A_i; Q; X_g; source_unit; source_D; stock_ledger | normalized_native_amounts |  |
| c_freight | retail | For every beneficiary independently measure full closed-tour native A_j=sum_loaded_legs(gross_tonnes_j*actual_km), retaining all actual loaded returns. Complete B covers every loaded/empty/failed/return leg and vehicle/driver/capital/maintenance/energy/emissions. Apply a_shared separately to each exact freight component: complete Full and full covered load-distance leave together; partial T requires independently matched covered leg/load-distance evidence and d_remaining=A_original-d_covered for that component. A directly served consignment still participates when it uses other residual components. Allocate residual R only by all remaining gross load-distance, not the full original A, then add direct vectors once as target X. Whole-tour/other-cargo/empty/setup resources stay in their responsible component pools. Vehicle capital retains the distinct tour-reserved vehicle/lifetime-hour driver under a_drivers, with its own matched remaining demand, not cargo tkm. Native target A_freight remains the independently measured full target tkm; factor=X/A_freight and A_freight/Q is the exclusive representation of X/Q. Already attributed X gets no second share. Zero loaded activity with positive resources stays absolute with its documented causal order cohort. R=0 has no division; positive R with zero/unknown matching demand is absolute/incomplete. Missing demand pairing/other-user scope prevents attribution; never infer covered distance from T/B. Whole-chain waste and freight cannot own the same leg. | tour_id; leg_id; gross_tonnes; km; all_beneficiaries; B; T_j; Q; component_ID; source_mode; Full_all; matched_total_covered_remaining_native_demand; original_native_A; all_component_closure | A_freight; X_g; freight_factor | ghg-product-2011 |
| c_service | retail | Integrate measured custody m3*h, reserved space m2*h, separate asset h and cleaned m2; count payment events by type. Apply a_shared/a_drivers once to each original pool with all-beneficiary denominators. Independently retain staff person-hours in service sources without inventing an environmental wage or human-metabolism factor. Source B/D and X_g/A_g are alternative factors for unallocated and attributed sources, not multipliers used together. The delivery amounts A_i are not component capital proxies. Build each native component X using a_drivers, all-user lifetime and explicit reserved/unreserved idle ownership; aggregate those nonoverlapping X vectors into the delivered service only afterwards. | space_dimensions; reservations; timestamps; asset_id; lifetime; cleaning_pass; payment_type; events; B; T_j; all_drivers; component_id; component_gate; native_driver; tool_operating_h; terminal_active_seconds; network_bytes; CPU_seconds; storage_byte_hours; full_lifetime_driver; all_user_driver; reserved_idle; unreserved_idle; carryover_period; causal_owner; component_ID; source_mode; Full_all; partial_T_all; matched_total_covered_remaining_native_demand; original_native_A; target_membership; all_component_closure; zero_activity_owner; original_source_version | A_custody; A_space; A_table; A_canopy; A_electricity; A_cleaning; A_payment_authorization; A_payment_settlement; A_payment_reversal; X_services |  |
| c_waste | retail | Keep gross waste-generation events G separate from the disjoint net external output set W. G denotes newly converted non-waste material only; child formation is transform_in, never new G. At actual retailer-side separation, retire the parent ID, cancel its provisional output contribution, and create only the physically separated children with measured current states; any attached residual composite remains a distinct measured residual child with a matching receiver contract. Reconcile parent mass at transformation plus directional external species input = children masses plus directional external species output, including actual spill carriers. No separation means no children. W contains only non-retired carrier portions first crossing the retail-to-treatment boundary; a receiver return/re-dispatch preserves the original ID and first-crossing credit, never creates a second W. Receiver-side sorting inside an already charged complete-chain source creates no additional retail waste output. For each carrier custody interval record opening+gross_new_generation+actual_transform_in+receiver_returns+external_species_in=dispatch+actual_transform_out+external_species_out+closing, with transformation and dispatch kept distinct and no netting of opposing species. Transformation balances and all input/output masses use their actual measurement times and states. W_i determines A_waste_i; E_i, the measured first chain-entry mass, determines A_treat_i; W and E need not equal where stocks or actual species transfers intervene. Stage acceptance, rejection, re-dispatch and final-treatment masses remain separate. Whole-chain B/D multiplies E/Q once; retain only source-excluded retry/partial/failed-stage resources as X_retry/Q, including zero accepted mass. Do not multiply a route-specific source by a fate share again. Unfinished fate, unresolved transformation/species balance or missing actual retry resources blocks completion. | carrier_id; parent_id; residual_child_id; retired_parent; cancelled_output; gross_generation_G; first_crossing_W; chain_entry_E; measurement_time; current_state; transform_in; transform_out; species_in; species_out; opening; dispatch; returns; closing; chain_id; stage_id; accepted_mass; rejected_mass; source_B; source_D; X_retry; Q | A_waste_pack; A_waste_pasta; A_waste_kraft; A_waste_board; A_waste_ldpe; A_treat_pack; A_treat_pasta; A_treat_kraft; A_treat_board; A_treat_ldpe; stage_activities; waste_burdens_per_reference |  |
| c_transfer | retail | For each species and direction sum validated cumulative transfer kg for nonoverlapping exact-package exposure histories; cumulative data already integrate time/area and get no extra multiplier. Propagate reported bounds and package sample uncertainty; match seal/temperature/humidity/history coverage. Net mass stability cannot bound opposing transfers. Rate or permeance-only sources are not admitted by this calculation; obtain validated cumulative full-package transfer for each actual exposure history. Inventory changes in original gas/water contents and transfers are separate. No unsupported stoichiometric loss-to-gas conversion. | package_id; species; direction; cumulative_kg; bounds; exposure_history; source_coverage | A_vapour_in; A_vapour_out; species_completeness |  |
| c_mass | retail | Pack service counts are not food kg. For actual transported/waste masses weigh gross and matched tare directly using calibrated scales; retain wet state and moisture separately. Where upstream dry-mass coproduct allocation is needed, use actual documented paired wet/dry laboratory records and m_dry=m_wet*(1-w), w=(m_wet-m_dry)/m_wet with method, endpoint, calibration and uncertainty. No label fill, density or composition default converts Q. Existing upstream laboratory burdens remain in its goods source; any actually commissioned retailer test must have a separate bounded resource model before completion and its destroyed samples leave Q. | gross_kg; tare_kg; wet_kg; dry_kg; method; calibration; uncertainty | net_kg; w; dry_mass_shares |  |
| chp_source | upstream CHP source common pool | First subdivide independently reconciled production stages and product-specific operations, retain R_k=B_k-sum_all D_ik and all useful joint beneficiaries. Direct post-separation operations do not remove that product from the remaining joint pool. CHP allocation follows the fixed unsupported_source_extension hierarchy: verified actual useful-output functions and one common producer/all-purchaser accounting gate and period select the applicable branch, never supplier preference. If all useful heat is for process heating/hot-water heating, use the GHG2006 AppendixII energy-content method: B_el=3.6*net_el_kWh MJ; For each useful recipient stream j use heat_return_matching: B_h_j=sum_supply_j(dm*h_supply)-sum_return_j(dm*h_return)-sum_matched_makeup_j(dm*h_makeup) MJ. Every actual return and the separately matched replacement carrier make-up for only its nonreturned portion retain their own measured state; one return-enthalpy h0 cannot represent different make-up water. If all exported useful steam is for producing mechanical work and a valid thermodynamic state/reference is physically defined, use AppendixI work potential: B_h=sum_out(m*((h-h0)-T0*(s-s0)))-sum_return(m*((h-h0)-T0*(s-s0))) MJ; B_el remains measured net electrical MJ. The work-potential case is not admitted for process heat or hot-water heating: the primary guide warns it undercounts that heat function. For a verified mixture of process heating/hot-water and mechanical-work steam uses from the same producer, keep all actual useful outputs and use one energy-content basis for the whole common-gate period, including its work-use steam; never add work-potential MJ to enthalpy MJ. This is a predeclared candidate physical-allocation policy using AppendixII energy output, not an assertion that mechanical and process heat have equal utility. It requires producer and all purchaser source accounting on this same basis, agreed before allocation outcomes with exact gate/return/carrier-make-up states; incompatible opaque factors must be replaced by raw common-pool records, not silently converted. The solely mechanical-work case retains AppendixI when physically applicable; intrinsically undefined work-potential states use source_efficiency before the conditional economic_source_pool branch. Use liquid_heat_meter for chemically stable single-phase closed-loop nonwater process heat on the same fixed energy-content pool. Unknown useful-use/output ownership remains missing field evidence. Non-equilibrium/complex carriers follow the fixed isolated secondary-liquid heat measurement in unsupported_source_extension; physical-relationship inapplicability follows source_efficiency/economic_source_pool as specified, without assigning an output zero weight. For either admitted energy-content/work-potential case X_el=direct_el+R*B_el/(B_el+sum_all(B_h)); each heat output likewise uses X_heat_j=direct_heat_j+R*B_h_j/(B_el+sum_all(B_h)); all heat recipients and electricity outputs use the same fixed method and full denominator, with source contracts/records confirming consistency. Collect m as calibrated mass-flow integration in kg at every common-gate supply/return, actual temperature K/absolute pressure/phase/composition, and h MJ/kg plus s MJ/(kg*K) where work-potential allocation requires it. Water/steam properties follow steam_state; admitted nonwater liquid heat follows its actual composition-specific liquid_heat_meter properties, never IF97 water coefficients. Use steam_state for liquid, demonstrably single-phase/superheated and wet equilibrium steam. Unresolved wet-steam quality is a missing independent state measurement, not assumed dry and not resolved by saturation P/T alone. For work-potential environmental reference, predeclare the sensor location and allocation period before outcomes: T0 K and P0 are time-weighted means of independently calibrated ambient dry-bulb/absolute-pressure logs over that same plant period; derive same-composition h0/s0 at those recorded reference conditions using the same valid property method, with sensitivity and uncertainty. No default temperature, pressure, Carnot factor or efficiency is adopted. A state/reference intrinsically outside the valid work-potential domain follows unsupported_source_extension/source_efficiency/economic_source_pool; missing actual heat/state/work/chemical-responsibility evidence remains instance-incomplete, never an assumed property or ignored term. Calibrated plant net export defines B_el; generated gross, self-generation used internally, purchased auxiliaries, internal heat recirculation and all unused/rejected heat are separately measured, not additional useful outputs. Retain all fuel/own-use/idle/retry/curtailment resources and direct releases in their owned numerator; exergy destruction and rejected heat receive no output allocation or avoided credit. Negative/unknown heat balances are investigated, not clamped to zero. A unit with no positive total admitted useful output has no normalized factor: its separately identified absolute responsibility stays in a predeclared contractual fleet/service pool over all actual same-gate qualified outputs, excluded from every already-charged unit numerator. An all-zero pool remains absolute/incomplete. | cp_upstream; actual_output_functions; common_gate_period; B_k; D_ik; R_k; B_el; B_h_j; supply_return_makeup_state; source_original_stocks; all_useful_recipients; property_domain; uncertainty | method_branch; X_el; X_heat_j; common_pool_closure; source_completeness | ghg-product-2011; ghg-chp-work |
| liquid_heat_meter | Nonwater single-phase process-heat source | Fixed heat-quantity method: retain the original process-heat/all-process or predeclared mixed-function energy-content applications and use the same validated integral for the isolated secondary useful-heat quantity in unsupported_source_extension. Admit a chemically stable, fully single-phase heat-conveying liquid of measured actual composition in a closed matched flow/return circuit; metering alone does not select its burden-allocation branch. This extends heat-source measurement, not the canned-drink retail product class. Follow the OIML R75-1 section8 enthalpy-difference integral using the actual liquid-specific property/calibration data; its conventional water test coefficients/pressure are not foreground defaults. Locate and identify paired supply/return temperature and absolute-pressure sensors and the flow sensor at the declared common producer/all-purchaser useful-output accounting gate, with original pipe/circuit IDs, sensor insertion/position, clock alignment, direction, thermal insulation, response lag and calibration records. A meter at another gate needs measured intervening loss/storage and owned source coverage; it cannot silently change the allocation gate. Sample and record composition, concentration and contamination of that exact circulating fluid and every change; h(T,P,composition), density and meter response must have documented valid temperature/pressure/composition ranges and uncertainty for the actual fluid. For calibrated mass flow q_m kg/s, B_h_j=integral(q_m*(h_flow-h_return))dt in MJ with h MJ/kg. For measured volume q_v m3/s, first q_m=q_v*rho(T_flowmeter,P_flowmeter,composition) using independently verified kg/m3 density at the actual flowmeter location; integrate the same mass/enthalpy expression once. Never use water density, constant cp, manufacturer nameplate heat or an unverified glycol/oil coefficient for a different mixture. Require actual flow/return matched mass and clock/transport-lag closure. If storage or unequal streams matter, use the separately measured stream enthalpy/stock balance and original-ID matching in heat_return_matching instead of a fictitious equal-flow integral; absent measured state/stock correction blocks use. Only admitted actual same-gate useful heat B_h_j and net electrical MJ, covering every actual useful-output recipient, enter the common energy-content denominator. Exclude independently measured nonuseful transport and meter-equipment heat loss from a measured enthalpy difference before declaring it useful B_h_j; an unknown correction blocks useful-output qualification. Physical transport/instrument heat losses, rejected heat, leaks, circulation auxiliaries and treatment resources remain in their responsible source numerator and receive no useful-output allocation share or credit. Instrument recovery corrections and metrological uncertainty only correct or bound the measured B_h_j; they are never extra product energy, beneficiaries or denominator terms. The heat-meter integral is already energy, so no second time factor; this thermal measurement does not divide by retail Q. Form only the actual source-native factor at its own gate; carry its actual used quantity and original vector into the upstream can source, with the final retail Q division only under c_goods/c_native once. This method does not supply entropy or work potential. It does not infer sole-work exergy or primary complex-carrier state from heat alone. A complex primary carrier may use this same validated single-phase method only on the isolated nonreacting secondary circuit fixed in unsupported_source_extension; output burden allocation then follows its fixed hierarchy. No actual instrument qualification or field test for a named source is asserted. | cp_upstream; carrier_composition; sensor_positions; q_m; q_v; rho_at_meter; h_flow; h_return; time; property_domain; matched_mass_stocks; uncertainty | B_h_j; liquid_method_coverage | oiml-heat-meter-2002 |
| unsupported_source_extension | Source method selection and measured complex-carrier heat | This is a fixed source-admission hierarchy, not an obligation to invent a new entropy or reaction model. First isolate independently measurable production stages and directly attributable resource components. For the remaining common pool apply the existing chp_source energy-content branch for process heat or the declared mixed process/work case, or its work-potential branch for solely mechanical-work steam when a valid state/reference exists. Missing obtainable P/T/quality/entropy/return records within a valid method is missing_field_data, not an economic-method trigger. For a complex non-equilibrium, multiphase or reacting primary carrier, fix useful-heat measurement at an actually isolated nonreacting secondary circuit containing a known chemically stable single-phase liquid: apply liquid_heat_meter to measured mass flow and composition-specific enthalpy gain, E_secondary=integral(q_m*(h_hot-h_cold))dt MJ. E_secondary is the raw measured secondary enthalpy gain, including auxiliary-work energy deposited in that stream; do not pre-subtract that energy. Calibrate the same paired temperatures, pressure, mass/volume-density path, composition and time/response domain. Fix the heat-exchanger control volume and primary/secondary/common-source accounting gates before outcomes. Independently measure ambient/nonuseful heat loss Q_loss, initial/final stored energy deltaU and signed auxiliary work W_in into that volume; reconcile Q_primary=E_secondary+Q_loss+deltaU-W_in+KPE_out_minus_in, with all terms in MJ; independently measure or bound actual flow kinetic/potential changes within the joint uncertainty, never omit an unresolved material term. Use that same raw E_secondary in Q_primary: the signed W_in term removes auxiliary work once in this control-volume reconstruction, never first from E_secondary and again as W_in. Q_primary is reconstructed primary thermal transfer, not automatically the allocation quantity. At the unchanged original common useful-output gate, for each original source vintage v fix B_h_jv=Q_primary_jv+C_gate_jv-L_nonuseful_primary_jv-deltaS_unreleased_primary_jv. C_gate is only the signed independently measured transfer needed to reconcile the control volume with that original gate; it never changes the gate. L_nonuseful_primary contains only the primary-source-owned nonuseful losses excluded from useful delivery, not auxiliary-owned losses already removed through W_in. deltaS_unreleased_primary is closing minus opening not-yet-usefully-delivered primary heat on that original vintage; its later negative release corrects the same original source. Auxiliary-owned loss/storage and every gate correction require separate measured source attribution; an unknown split remains incomplete. The mapping records each loss/stock/correction component once, excludes any component already represented in another term, and retains auxiliary-work removal solely in Q_primary. B_h_j=sum_v B_h_jv is the useful matched quantity entering the selected allocation branch, with no second auxiliary/loss deduction in its weights. Preserve measured source-vintage storage/return mappings and corrections until actual useful delivery; reconcile primary constituent/phase custody and any process reactions in their actual owned resource/emission inventory, without deriving primary entropy, chemical potential or reaction heat from the secondary meter. If the original source gate differs, measured intervening loss/storage and exact owned components must reconcile the gates for producer and every purchaser; no hidden gate substitution or fitted missing correction. A nonisolated/reacting/phase-changing secondary circuit, unknown useful heat, unmeasured loss/storage/work or unmatched original return remains missing_field_data/nonidentifiable for that instance. For solely work-use streams whose thermodynamic state intrinsically cannot define a valid entropy/reference, apply source_efficiency before economic_source_pool when its source-specific separate-production relationship is established. If no common physical allocation relationship is applicable or can be established for the actual remaining outputs, including material/mechanical coproduct combinations or documented unavailable relationship data, apply economic_source_pool to that entire remaining pool. Record the technical/function evidence and documented data-access limitation distinguishing this condition from uncollected obtainable field records; lack of a convenient meter, willingness to measure or preference for a lower factor never qualifies. No source is forced to define nonexistent equilibrium entropy. Economic allocation cannot invent missing physical outputs, useful-heat quantities, states, resource coverage or custody. If these are missing the instance remains incomplete under an already defined PCR method; it is not an automatic request for indefinite PCR research. | cp_upstream; source_functions; branch_reason; actual_primary_secondary_gates; E_secondary; Q_loss; deltaU; W_in; composition_state_domain; source_vintage_stocks_returns; actual_method_access_evidence; B_h_jv; C_gate_jv; L_nonuseful_primary_jv; deltaS_unreleased_primary_jv; auxiliary_owned_loss_component_IDs; auxiliary_owned_storage_component_IDs; primary_auxiliary_component_attribution_receipts | method_branch; measured_useful_heat_MJ; source_completeness | ghg-product-2011; ghg-chp-work; doe-thermodynamics-1992; oiml-heat-meter-2002 |
| source_efficiency | Fixed physical fallback for intrinsically undefined work-potential states | Only after unsupported_source_extension establishes that the solely work-use energy streams have no physically valid entropy/reference state, use the CHP2006 sectionIII separate-production-efficiency method if source-specific efficiencies can be established. H=sum_all useful_heat_MJ and P=3.6*net_electricity_kWh over the same source gate/period; eta_H and eta_P are dimensionless useful-heat and net-power outputs divided by the corresponding independently evidenced separate-production fuel-energy inputs, on one recorded heating-value basis and matched actual output conditions/technology. Source-specific original measurement or validated source-specific engineering evidence must define its boundary, operating range, all included heat states, auxiliaries, fuel basis and uncertainty; do not infer both efficiencies from the joint CHP fuel input, tune them to an allocation result, use defaults or freely choose a reference technology. Require positive finite efficiencies within their demonstrated domain and physical energy closure of their own separate-production evidence. Weights w_el=(P/eta_P)/(P/eta_P+H/eta_H), w_h_j=(H/eta_H)/(P/eta_P+H/eta_H)*B_h_j/H, for H>0 and positive total denominator. For every residual component k, X_ik=D_ik+R_k*w_i; all weights sum to1 and all heat recipients use the same heat-group factor. This is an explicit candidate fuel-input proxy supported by the primary guide, not an entropy measurement or a statement of equal utility. Measured useful-heat quantities, original returns/storage, full resource ownership and all-purchaser source-version consistency remain mandatory. If the relationship itself cannot be established from source-specific evidence, document that reason and apply economic_source_pool only when its entry conditions hold; temporarily absent obtainable efficiency records remain missing_field_data. | cp_upstream; P; H; B_h_j; eta_H; eta_P; separate_production_originals; fuel_basis; domain_uncertainty; R_k; D_ik | w_i; X_ik; efficiency_relationship_status | ghg-chp-work; ghg-product-2011 |
| economic_source_pool | Fixed fallback for the entire physically inseparable residual source pool | For material source pools use only the physical_allocation_unusable entry fixed in a_upstream/physical_source_basis; for CHP use only unsupported_source_extension after subdivision/direct attribution and applicable fixed physical methods have been assessed in order. Obtainable missing records remain field gaps in either case; a supplier refusal, missing ordinary data or an opaque factor alone cannot establish intrinsic physical unusability. Before allocation results, the source owner fixes one common production boundary/period, every useful output i and recipient, branch reason, original quantities/stock gates, valuation strata and original evidence; producer and all purchasers apply the same method/version to every output of this residual pool. For each atomic resource/emission component k retain complete B_k, mutually exclusive direct D_ik and R_k=B_k-sum_all_i D_ik. For each actual useful output lot l measure native accepted quantity q_il at that same common output gate, including unsold/transferred useful output stocks once; retain rejected/waste and internal recirculation separately. Establish evidenced nonnegative finite comparable net gate unit value p_il from same-period arm's-length actual contracts/settlements for that product/state/quality. Where a direct gate price cannot be evaluated, use documented same-product/condition market evidence with measured downstream processing/transport costs removed and recorded currency/date conversion; no retail token price, unrelated tariff, willingness-to-pay estimate, brand premium, hypothetical product or substitution credit. Apply the predeclared same-period quantity-weighted product/quality valuation consistently to sold, internally transferred and unsold useful quantities; changing sales timing cannot erase a useful output. V_i=sum_l(q_il*p_il), w_i=V_i/sum_all_i V_i, X_ik=D_ik+R_k*w_i. Native quantities may have different units but every V_i has the same declared currency/price basis; never add kg, MJ and kWh directly. Require complete useful-output/value coverage, positive denominator and sum_i w_i=1, sum_i X_ik=B_k within original uncertainty. Do not mix physical weights for one recipient with economic weights for another in the same residual pool or allocate the full pool again after direct attribution. Actual waste/rejected heat has no product allocation share or avoided credit; useful outputs cannot be relabeled waste or assigned arbitrary zero/negative price to reduce their share. Unreliable or distorted/related-party values require documented comparable gate-value correction and sensitivity; missing credible value evidence remains incomplete, not another freely chosen method. Economic weights allocate burdens only: separately retain actual calibrated electrical/thermal quantities, supply/return/make-up/state and original useful-output stocks; the economic denominator never substitutes for heat, entropy or measured kWh. For each actual target output retain its allocated production vector and original stock/dispatch lineage under a_upstream; form a native factor only from its actual dispatch-carried vector divided by the matching actual same-gate native dispatch quantity (net electrical kWh for electricity, the evidenced native unit for material outputs). Carry the matching vector through c_goods and normalize by Q once. Later quantity, value or resource corrections revise the same original source period and all affected sold/held/consumed beneficiaries and original result versions once; do not charge unrelated later output. Disclose rationale and valuation/physical uncertainty. This authored policy uses the GHG physical-then-economic hierarchy and CHP consistency requirement; it is not supplier discretion or scientific approval. A separately verified genuinely zero gate-value useful output remains in the full useful-output set with V_i=0 and zero economic weight when the overall value denominator is positive. Never drop it, invent a positive price or treat missing/unreliable price as zero. | cp_upstream; branch_reason; useful_output_lot_IDs; q_il; native_units; p_il; comparable_gate_value_evidence; currency_date; downstream_cost_corrections; source_original_stock_versions; B_k; D_ik; R_k | V_i; w_i; X_ik; economic_pool_closure; original_version_corrections | ghg-product-2011; ghg-chp-work |
| heat_return_matching | Energy-content CHP useful heat-carrier streams | For each actual useful-heat recipient j and source batch/period fix its supply IDs, corresponding actual return IDs (condensate for water/steam) and actual carrier make-up IDs (feed-water only for the water branch) and common accounting gates before allocation outcomes. Use actual synchronized increments dm in kg and measured h in MJ/kg with one consistent property reference zero: water/steam uses steam_state and its valid water-property path; the admitted stable single-phase nonwater carrier uses liquid_heat_meter and the actual composition-specific validated h(T,P,composition) path, never IF97 water properties. Close the useful-stream matching mass equation m_supply_j=m_return_j+m_makeup_match_j. B_h_j=sum_supply_j(dm*h_supply)-sum_return_j(dm*h_return)-sum_matched_makeup_j(dm*h_makeup) MJ. m_makeup_match_j is only the measured carrier make-up mass replacing this recipient's nonreturned supply, supported by original batch and producer carrier-mass-balance records; it is not all producer carrier input or a guessed return fraction. Multiple return or carrier make-up states are summed separately, not replaced by the return temperature or an unmatched period average. With full equal-mass return the make-up term is zero and B_h_j=H_supply_j-H_return_j; with no return the return term is zero and B_h_j=H_supply_j-H_matched_feed_j. Partial return includes both measured terms. Equal total input/output carrier mass makes the result independent of a common arbitrary enthalpy reference. Retain actual opening/closing carrier mass and energy stocks on original supply/return/make-up IDs, including stored replacement carrier make-up from an earlier source vintage. Matching must close over the original common-gate source batch before its complete normalized factor is finalized. An unmatched portion, uncertain stock state or unknown eventual return remains owned absolute/incomplete, not assumed zero, borrowed future return or unrelated carrier make-up. Later return/state corrections revise that original source and its original beneficiaries once. Separately reconcile the complete producer carrier-mass balance feed+returns=supply+blowdown+other_outlets+stock_change and its energy balance. Match carrier make-up for plant blowdown, leaks, own-use and stock increase to those actual producer responsibilities, not to useful exported heat; producer blowdown or internal recirculation is no useful output and receives no output allocation or credit. Its actual resources and treatment stay in the owned source numerator. Actual useful returned condensate may not be relabeled waste or ignored to obtain a preferred factor. Negative/unknown B_h_j is investigated without clamping; no positive total admitted output leaves source quantities absolute/incomplete. This is a candidate explicit carrier mass/enthalpy matching implementation of the declared energy-content policy, not a numeric heat factor or evidence of collected returns.  For nonwater carriers apply this balance only to the admitted stable single-phase loop and original composition; unlike/reacting primary constituents follow the isolated secondary measurement and fixed allocation hierarchy in unsupported_source_extension, not an assumed common enthalpy zero. | cp_upstream; supply_batch_IDs; corresponding_return_IDs; matched_replacement_feed_IDs; dm_supply_return_makeup_kg; h_supply_return_makeup; original_mass_energy_stocks; producer_blowdown_other_outlets; uncertainty | B_h_j; carrier_mass_closure; source_responsibility | ghg-chp-work; doe-thermodynamics-1992 |
| steam_state | electricity source water/steam streams | Apply this fixed state protocol to every actual water/steam supply, return and make-up stream before either CHP allocation; liquid_heat_meter governs the separately admitted single-phase nonwater process-heat circuit. Use synchronized time bins small enough for documented mass-weighted state integration; pressure is absolute Pa or MPa with recorded conversion, temperature is K, mass kg. Ordinary-water equilibrium properties use IAPWS-IF97 R7-97(2012), its correct region/saturation equation and stated validity/uncertainty, not a software name alone. Measured P and T identify a demonstrably single-phase state only; saturation P and T are dependent and do not determine wet-steam quality x. For wet saturated water/steam require actual equilibrium and ordinary-water composition at the sampling gate, and independent mass-specific enthalpy evidence. The fixed candidate method is a closed total-condensation calorimetric control volume: pass all stream phases, or a sample whose actual mass/phase representativeness is independently validated, into a calibrated complete condenser. Collect initial/final contained mass M0/M1 and internal energy U0/U1, every measured condensate outlet increment dm and its measured liquid h(P,T), signed measured heat Q_removed to coolant plus ambient (positive outward), electrical/shaft W_in (positive inward), and signed outgoing-minus-incoming flow kinetic/potential energy KPE in MJ. Apparatus-only blank/leak/heat recovery and phase-capture controls must be actual and same-condition; without substituting unrelated apparatus blanks or assuming negligible heat leak/storage. Require m_in=sum(dm)+M1-M0 with no unknown outlet/leak, m_in>0, and h_in=(sum(dm*h_cond)+Q_removed-W_in+(U1-U0)+KPE)/m_in in MJ/kg. M0/M1 contain fluid mass only and exclude apparatus mass. U0/U1 contain the internal energy of that fluid plus the apparatus, so U1-U0 includes the actual apparatus stored-energy change. With actual upstream saturation pressure, hf/hg and sf/sg from IF97, x=(h_in-hf)/(hg-hf), h=hf+x*(hg-hf), s=sf+x*(sg-sf). Confirm measured upstream T agrees with Tsat(P) within propagated calibration uncertainty, hfg>0 is adequately resolved and the joint feasible x lies in [0,1]; do not clip a negative x, force x=1 or infer dryness from pressure/temperature. Near-critical ill-conditioning, nonequilibrium, unknown contaminants, unrepresentative sampling, incomplete condensation or unknown heat/stock balance leaves that stream instance-incomplete. Retain raw sample/gate IDs, traceable mass/heat/P/T calibrations, time resolution, all-phase recovery and correlated uncertainty. Property equations are not evidence that a calorimeter or quality measurement exists. Both energy-content and work-potential branches use actual same-stream h, return/make-up state and mass; s is required only for the applicable work-potential branch. Never substitute feed state for an existing unmeasured condensate return. This equilibrium property protocol does not invent entropy for a non-equilibrium state; unsupported_source_extension fixes the alternative branch selection while preserving actual heat measurement. At the producer boundary reconcile feed+returns=supply+blowdown+other outlets+stock change separately from fuel/electrical/heat/stock energy closure; a residual is investigated, not allocated away. Already integrated MJ receives no extra time factor, and form the source-native factor only at its own measured delivery gate (net kWh for an electrical output), carry actual used quantities and original vectors into the can source, and divide by retail Q only under c_goods/c_native once. | cp_upstream; P_abs; T_K; M0; M1; U0; U1; dm; h_cond; Q_removed; W_in; KPE; h_in; hf; hg; sf; sg; state_domain; phase_capture; uncertainty | x; h; s; mass_energy_closure; state_completeness | iapws-if97-2012; doe-thermodynamics-1992 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | All concrete flow UUIDs remain unbound until an official direct response proves the exact object, direction, product/waste/elementary type, state, medium and property/unit. Count property/unit bindings are verified historical official support records, not proof of any concrete flow or present availability. No near-name substitution. | Original records, calibrated data, source ownership and bilingual readback |
| q_complete | retail | Record positive occurrence or evidence-supported absence for every card, interval and source component; unknown is not zero. Missing quantities, species coverage, provider source, identity or final waste fate remains incomplete. Data do not claim scientific approval. No fixed factor, composition, pack weight, shelf-life, loss rate or assumed laboratory occurrence is supplied. | Original records, calibrated data, source ownership and bilingual readback |
| q_uncertainty | retail | Retain raw native measurements, instrument calibration, owner, period, sample and source uncertainty. Quantitative source denominators must match actual object/configuration, stage and unit. Label quantity is an identifier, not measured transport or waste mass. Every actually commissioned test must disclose result-specific method, complete all-run numerator and matching run denominator, staff/instrument/space, energy/water/reagents, courier and altered-residue treatment, with specimen goods counted once and removed from qualified Q. | Original records, calibrated data, source ownership and bilingual readback |
| q_upstream_method | goods upstream sources | Completion requires a_upstream/physical_source_basis/cp_upstream evidence for every actual source pool, all output functions/states/quantities and original vectors. Dry mass is admitted only with evidenced comparability and driver applicability; other sources follow the fixed usable-physical then intrinsically-unusable whole-pool-economic hierarchy. Obtainable missing data never authorizes an economic switch. CHP must follow actual uses, common gate, states/returns and fixed fallback branches with consistent producer/all-recipient accounting. Actual dispatch vectors/native quantities and stocks must close; missing inputs/value/ownership block dependent results without erasing absolute resources. | cp_upstream; primary equations/independent validation; all-output/component/stock records; common-gate/use contracts; branch decision and original hashes |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | Require the declared g, actual market-stall route, original seal and contract acceptance. Separate all other product/recipe/capacity/routes. Check Q and original stock movement balances independently. |  |
| v_sources | retail | Before a complete dataset claim, satisfy every card source/identity and all source exclusions, original vector transfers, all-beneficiary allocation, actual native units, water/species coverage and finished waste-stage reconciliation. Failed/idle resources cannot disappear. A passing structural projection is not empirical completeness or approval. Enforce q_upstream_method and a_shared exact branch/demand/vector requirements, including all original production/stock/dispatch gates. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground retail-service inventory |
| downstream_use | secondary_dataset; background_dataset after full source and identity completion |
| allowed_use | Declared g and market-stall service with transparent goods-inclusive boundaries |
| excluded_use | Whole CPC leaf, cross-capacity equivalence, other sales routes, food safety certification or incomplete-source claims |
| required_metadata | g; reference count; native activities; gates; sources; ownership; period/geography; original IDs |
| required_quality_disclosure | Identity/source gaps, bounds, measurements, allocations, omitted downstream phases and forecast lifetimes |
| update_trigger | Recipe, packaging, source, route, acceptance, allocation driver or material activity change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-624 | official_guidance | UNSD CPC 3.0 624 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | Market stalls are included in this non-store group; not an inventory factor. |
| un-cpc-62429 | official_guidance | UNSD CPC 3.0 62429 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62429 | Group 237 goods inclusion; selected pasta scope is narrower. |
| us-macaroni-2025 | standard | 21 CFR 139.110, 2025 edition — https://www.govinfo.gov/content/pkg/CFR-2025-title21-vol2/xhtml/CFR-2025-title21-vol2-part139.html | Dry formed wheat pasta class and distinction from other recipes. This PCR uses the plain semolina-and-water subset; no regulatory solids or dimension threshold is imported as a global LCA default. |
| pappardelle-market-route | handbook | Pappardelle’s Pasta, Want to Sell Our Pasta? — https://pappardellespasta.com/pages/want-to-sell-our-pasta | First-party evidence for real dried-pasta market-stall retail route, including plain pasta history; source also sells other recipes and shops which this PCR does not automatically admit. No brand or numeric factor imported. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters8–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Direct monitoring/mass balance and allocation/subdivision/sensitivity hierarchy; bounded comparable-material/CHP-function/economic hierarchy and full-inventory implementation are candidate PCR policy, not universal physical causality, GHG endorsement or pasta-package apparatus validation. |
| ghg-chp-work | method_factor | https://ghgprotocol.org/sites/default/files/CHP_guidance_v1.0.pdf | WRI/WBCSD2006 pp4–7 economic-method possibility, producer/all-purchaser consistency and source-specific separate-production efficiency method; AppendixI pp12–13 work potential/process-heat warning and AppendixII pp14–15 energy content. No default efficiency/reference state, invented entropy or example quantity adopted. |
| iapws-if97-2012 | official_guidance | https://iapws.org/technical-guidance/release/IF97-Rev | IF97 water/steam region/saturation properties and uncertainty only; calorimetric state identification here is a candidate first-law protocol requiring actual validated phase capture and heat/mass/stock evidence, not assumed quality. |
| doe-thermodynamics-1992 | handbook | https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1012-92_VOL1.pdf | DOE-HDBK-1012/1-92, June1992, HT-01 pp48-52 equilibrium quality/mixture h/s; pp53-59 first-law and flow-energy balances. No numeric examples/default quality adopted. |
| oiml-heat-meter-2002 | official_guidance | https://www.oiml.org/en/files/pdf_r/r075-1-e02.pdf | OIML R75-1:2002, scope p5, section8 p11 and liquid/instrument specifications pp13-15: measured heat from mass/enthalpy difference or declared liquid-specific volume coefficient. Historical measurement method, no current-law claim or default water coefficient/pressure/density; applies to single-phase liquid heat transfer only. |
| fao-feeds-2016 | official_guidance | FAO LEAP (2016), Environmental performance of animal feeds supply chains: Guidelines for assessment, §§9.1–9.2.2,11.2.5 — https://www.fao.org/4/i6433e/i6433e.pdf | Actual function grouping, physically usable versus economic allocation, five-year values and dry-matter sensitivity in crop/milling sources; feed scope, candidate full-vector pasta-source adaptation explicit. No example/default fractions or low-value cut-off adopted. |
