---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-meat-poultry-and-game
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized meat-store counter retail of original sealed canned pork luncheon meat

## 1. Scope and Applicability

This narrower methodology covers thermally preserved pork-with-ham luncheon meat in original sealed metal cans through an attended specialized meat-store counter route. Each dataset fixes one actual homogeneous configuration g; brand and fill are parameters. Its reference is an incremental RETAIL service. All normative scope and completeness obligations are in the supported rule tables below.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-meat-poultry-and-game |
| classification_refs | CPC 3.0 62223; narrower; Specialized store retail trade services, of meat, poultry and game |
| covered_products | Specialized meat-store counter service for factory-sealed metal cans of thermally preserved shelf-stable pork luncheon meat with ham; brand, nominal fill and code are parameters |
| excluded_products | Live animals; raw/chilled/frozen meat; non-pork or mixed-species, non-luncheon or differently preserved recipes; nonmetal/opened/repacked goods; wholesale, delivery and other channels |
| representative_product | SPAM Classic 12 oz (340 g), code30074-13872 is a historical commercial/formulation case only; other manufacturers/sizes use their own conforming g and actual evidence |
| production_route | Supplier receiving; label/seal inspection; ambient dry shelf; attended counter; customer collection; controlled returns and residuals |
| market_state | Whole original unopened can, shelf-stable label verified; no dry-matter or constant-mass claim |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized meat-store counter retail of unopened pork luncheon meat cans |
| How much | One final-valid original-can retail service |
| How well | Matched SKU/lot, intact seal, declared acceptable label/storage/transaction conditions; no safety certification implied |
| How long or cycle | Prospectively fixed service pool through cutoff, with later revision of original records |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized meat-store counter retail service for one unopened pork luncheon meat can |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual SKU and region; lot and formula; original net fill and complete container BOM; shelf-stable label and seal; physical specialized-store counter channel; receiving and final acceptance gates; pool and cutoff; return and responsibility states; supporting source coverage; provider versions and unresolved identities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_can | Number of items | Item(s) | Keep original-can count distinct from measured contents kg and whole-waste kg; no 0.340 conversion of service or carrier. |
| normalization | all inventory rows |  |  | All final amounts use per reference flow, reference_flow, one final division by Q; raw ledgers are never predivided. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual unopened homogeneous original can at retail receiving gate |
| starting_condition_role | Custody origin; failed manufacture/inbound remains explicit |
| product_classification_scope | CPC 3.0 62223 narrower; group 211 |
| recursive_input_rule | Service is not recursive merchandise production; failed_can is an actual external Product input, not an excluded custody satellite |
| upstream_dataset_requirement | Verified homogeneous W_F/N_F manufacture at supplier dispatch plus independent F freight; successful S remains separate GOODS |
| disclosure | Named core and support inventory with fixed completion methods; all unverified identities, quantities, source packages and scientific review status disclosed |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | Require physical specialized meat-store attended counter purchase and customer collection of original unopened metal cans of thermally preserved, ambient shelf-stable pork luncheon meat containing ham. Verify actual regional lot label, pork species/ham identity, full recipe and production/release records, net fill and complete can body/ends/seam/lining/label and supplier secondary packaging. Nominal fill, brand and code are not eligibility gates. Exclude live animals, raw/chilled/frozen meat, other species or preservation/product routes, online delivery, wholesale, opening/sampling for sale, repacking and cooking. Independent destructive routine QA sends the unopened original to an independent lab under qa_support, becomes F once and leaves held stock once as sampled_exit_kg; the lab opens it within its complete service and owns measured sample/carrier treatment. It is not also intact_can_waste dispatch. | un-cpc-62223; hormel-classic; hormel-formulation; usda-canned |
| class_scope | all inventory rows | The reusable class is thermally preserved pork-with-ham luncheon meat in original sealed metal cans, sold unopened through physical specialist meat-store counters; recipe proportions/additives and fill are actual g values, not SPAM defaults. No whole-leaf or all-meat claim. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer or pack size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean bag/can or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-62223; hormel-classic; hormel-formulation; usda-canned |
| route | all inventory rows | Ambient dry shelf route requires full-period temperature/label and seal inspection, no product cold storage. Prove absence of all serving heating/cooling, purchased heat, stationary combustion and refrigerant plant in direct/shared/landlord/leased/temporary/standby served spaces during open/closed/idle/maintenance intervals. Electricity-driven lighting, retail IT and security support remain included. The admitted route uses digital source records/receipts and customer collection without retailer-added bags/labels; verify full-period absence of printed records, retail-added packaging, separate handling vehicles and separate carton-opening tools. Cartons are opened by hand and goods carried manually. Presence of those excluded route activities is inapplicable, not zero consumption. Unknown plant coverage blocks this route; do not invent zero refrigerant/fuel or generalize it to other meat counters. Leaks/opened/damaged-can material transfers or any added packaging need actual state-specific cards/protocols and aligned projection before completeness. Routine local balance_support and the actual physical temperature logger_support needed for the required measurements remain included; the existing no-serving-plant scope does not exclude these instruments. | hormel-classic; usda-canned |
| responsibility | failed_can; service_out | RETAIL is incremental receiving-gate-to-final-counter-service including failed original manufacture and its separate inbound freight, actual reverse movements, waste and all supporting modules. Each original_ID has current one-hot responsibility S successful valid service, F terminal retail failure or routine QA sacrifice, T evidenced transferred continuing owner, O open pending. W_i is whole original meat plus verified original packaging manufacture at supplier dispatch; I_i is separate dispatch-to-receiving freight. Homogeneous F originals use failed_can to expand sum(W_i for F) once; do not also insert W_F. S manufacture/inbound is excluded from RETAIL and may enter a separately named GOODS system once. T/O retains named source owner and open obligation. Revocation replaces the original S state even without return; financial-only refunds do not revoke acceptance. Source transfer is not a physical exchange. | ghg-product |
| custody_fate | failed_can; service_out | An externally retained original without final qualified acceptance is not service and not retailer waste. Record named recipient, physical state, custody and continuing W_i/I_i responsibility; supplier return requires actual recipient receipt and continuing owner. Retain actual physical events separately from S/F/T/O changes; internal transfer IDs cancel in rollup. Do not erase unaccepted external retention or allocate its background as fictitious retailer treatment. | ghg-product |
| modules | all inventory rows | RETAIL includes the core and the named support cards below. It requires building shell and fixed fittings, racks/counter, lighting and IT/security/payment/admin capital and operations, network/backend services, routine QA, actual inbound F freight, reverse and support freight, repairs and terminal assets. Apply capital_method, support_method, transport_method and complete_method with actual atomic source vectors and the fixed drivers below; absent modules require signed full-period evidence. Each support card fixes one actual measurable product or service and its native activity. Record every actual model/instance/provider separately under that identity; never add heterogeneous model vectors as one item. Unknown identities, quantities or package evidence remain explicit. A missing source or provider boundary cannot be replaced by money, zero or a generic expansion claim. | ghg-product |
| waste_gate | intact_can_waste; carton_waste | Only actual whole unopened condemned cans with known same-state receiver acceptance are intact_can_waste; this includes measured complete can and contained meat, never 0.340 kg assumed carrier or a pure metal flow. Direct dispatch net kg is D; independently weighed receiver intake kg is R. Source custody, returns and final completely treated mass U are distinct. Reject/partial treatment retains actual freight/handling/processing and requires actual changed-state rows before complete treatment. Whole-carrier treatment includes contained meat and metal once; no additional contained-substance emissions or metal credit. Separate carton_waste is dry original corrugated board at observed moisture with no cans or straps; source components dispatched in it cannot appear again elsewhere. | usda-canned |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Original-can counter service | required | scope and route | Service and failed manufacture | Q |
| cleaning | Contracted floor cleaning | required | Actual contracted full service package | Supporting cleaning | Q |
| waste | Residual carrier handoff | conditional | Actual carrier presence; signed absence if none; unknown incomplete | Whole-carrier treatment | Q |
| support | Required external support completion | required | Fixed module completion; no silent exclusion | Source-resolved atomic extensions | Q |

### Process: retail (`retail`)

#### Inputs

##### Product flows

###### Alternating-current electricity supplied at the store meter (`electricity_in`)

Measured electricity for receipt, seal/date inspection, dry storage, counter and admitted IT/security support; no nominal appliance wattage.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_h/Q MJ
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources:

###### Original unopened pork luncheon meat can at supplier dispatch, failed retail responsibility (`failed_can`)

One whole original manufacture background per F original, including verified complete original packaging. Inbound freight is independent. Not the service, current waste kg or a pure pork ingredient.

- Selected flow: Original unopened pork luncheon meat can at supplier dispatch, failed retail responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: hormel-classic; hormel-formulation

#### Outputs

##### Product flows

###### Specialized meat-store counter retail service for one unopened pork luncheon meat can (`service_out`)

Final-valid qualified original-can service; no claim to meat production, nutritional function or dry mass.

- Selected flow: Specialized meat-store counter retail service for one unopened pork luncheon meat can
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: un-cpc-62223

### Process: cleaning (`cleaning`)

#### Inputs

##### Product flows

###### Contract-reserved dry-shelf retail floor-cleaning service (`cleaning_in`)

The actual original floor-cleaning contract reservation, measured in prospectively frozen positive floor m2. clean_method retains all actual booking/travel/setup/failed/cancelled/unused stages even when no area is worked or completed; those outcome areas are independent QA, not the denominator. This is not monetary spend or a selector of chemicals.

- Selected flow: Contract-reserved dry-shelf retail floor-cleaning service
- Flow property / unit: Area / m2
- Amount rule: R_clean_h_m2/Q m2
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clean`
- Sources: ghg-product

### Process: waste (`waste`)

#### Outputs

##### Waste flows

###### Condemned unopened pork luncheon-meat can with contained meat, whole carrier (`intact_can_waste`)

Actual unopened sealed whole-can waste at dispatch, segregated from cartons. Receiver-confirmed whole-carrier treatment, actual state and quantities required.

- Selected flow: Condemned unopened pork luncheon-meat can with contained meat, whole carrier
- Flow property / unit: Mass / kg
- Amount rule: sum(D_can_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: usda-canned

###### Discarded dry corrugated-board original transport carton (`carton_waste`)

Measured corrugated board only at observed moisture; actual metal straps, stretch film or other components need their own cards, not this identity.

- Selected flow: Discarded dry corrugated-board original transport carton
- Flow property / unit: Mass / kg
- Amount rule: sum(D_carton_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources:

### Process: Required external support completion (`support`)

#### Inputs

##### Product flows

###### Complete retail building-shell and fixed-fitting lifecycle service (`building_support`)

One actual complete retail building-shell and fixed-fitting lifecycle service for one declared asset_ID/model/BOM, measured in m2; original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item.

- Selected flow: Complete retail building-shell and fixed-fitting lifecycle service
- Flow property / unit: Area / m2
- Amount rule: D_a*f_a_h/Q m2
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete dry-goods retail shelf lifecycle service (`shelf_support`)

One actual complete dry-goods retail shelf lifecycle service for one declared asset_ID/model/BOM, measured in Item(s); original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item.

- Selected flow: Complete dry-goods retail shelf lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete attended sales counter lifecycle service (`counter_support`)

One actual complete attended sales counter lifecycle service for one declared asset_ID/model/BOM, measured in Item(s); original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item.

- Selected flow: Complete attended sales counter lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete electric retail lighting fixture lifecycle service (`lighting_support`)

One actual complete electric retail lighting fixture lifecycle service for one declared asset_ID/model/BOM, measured in Item(s); original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item.

- Selected flow: Complete electric retail lighting fixture lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete retail checkout terminal lifecycle service (`checkout_support`)

One actual complete retail checkout terminal lifecycle service for one declared asset_ID/model/BOM, measured in Item(s); original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item. Exclude separate local router/modem/CPE lifecycle owned by network_support and separate recorder/NVR/storage-media lifecycle owned by storage_support; verify actual BOM/source IDs instead of assuming inclusion.

- Selected flow: Complete retail checkout terminal lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete retail security camera lifecycle service (`camera_support`)

One actual complete retail security camera lifecycle service for one declared asset_ID/model/BOM, measured in Item(s); original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item. Exclude separate local router/modem/CPE lifecycle owned by network_support and separate recorder/NVR/storage-media lifecycle owned by storage_support; verify actual BOM/source IDs instead of assuming inclusion.

- Selected flow: Complete retail security camera lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete retail administrative computer lifecycle service (`admin_device_support`)

One actual complete retail administrative computer lifecycle service for one declared asset_ID/model/BOM, measured in Item(s); original D_a and lifecycle provider unit agree. capital_method fixes complete manufacture/installation, real maintenance/replacements, asset freight and end-of-life; operation is separately metered. Actual distinct models remain separate source/exchange records, never a sum of heterogeneous packages as one item.

- Selected flow: Complete retail administrative computer lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Retail internet endpoint-connection service (`network_support`)

Actual retail internet endpoint-connection service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Retail internet endpoint-connection service
- Flow property / unit: Time / h
- Amount rule: network_h_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: ghg-product

###### Retail payment authorization processing service (`payment_support`)

Actual retail payment authorization processing service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Retail payment authorization processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: payment_n_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: ghg-product

###### Retail back-office administrative processing service (`admin_support`)

Actual retail back-office administrative processing service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Retail back-office administrative processing service
- Flow property / unit: Time / h
- Amount rule: admin_h_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: ghg-product

###### Retail security image-frame processing service (`capture_support`)

Actual retail security image-frame processing service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified. One Item(s) is one actual distinct processed image frame identified by frame_ID, never a capture job, clip or second; original capture_n and capture_provider_D are frame counts in the same Item(s) unit.

- Selected flow: Retail security image-frame processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: capture_n_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: ghg-product

###### Retail security image storage service (`storage_support`)

Actual retail security image storage service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Retail security image storage service
- Flow property / unit: Data storage time / GB*h
- Amount rule: storage_GBh_h/Q GB*h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: ghg-product

###### Independent routine retail canned-food laboratory inspection service (`qa_support`)

Actual independent routine retail canned-food laboratory inspection service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified. One Item(s) is one unique originally submitted whole-can inspection contract job qa_job_ID, including jobs with no valid result or aborted execution. Repeat attempts belong to that same job and its actual stage vector, not another successful-inspection factor. support_activity fixes their full resource attribution.

- Selected flow: Independent routine retail canned-food laboratory inspection service
- Flow property / unit: Number of items / Item(s)
- Amount rule: qa_n_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: ghg-product

###### Road freight service for observed loaded carriage (`loaded_transport`)

Actual road freight service for observed loaded carriage in its fixed activity unit; transport_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Road freight service for observed loaded carriage
- Flow property / unit: Transport performance / t*km
- Amount rule: loaded_tkm_h/Q t*km
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: ghg-product

###### Road goods-vehicle empty repositioning service (`empty_transport`)

Actual road goods-vehicle empty repositioning service in its fixed activity unit; transport_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Road goods-vehicle empty repositioning service
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: empty_vkm_h/Q vehicle*km
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: ghg-product

###### Road goods-vehicle powered stationary-idle service (`idle_transport`)

Actual road goods-vehicle powered stationary-idle service in its fixed activity unit; transport_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified.

- Selected flow: Road goods-vehicle powered stationary-idle service
- Flow property / unit: Vehicle time / vehicle*h
- Amount rule: idle_vh_h/Q vehicle*h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: ghg-product

###### Complete routine retail weighing balance lifecycle service (`balance_support`)

One actual physical_device_ID/model/BOM, including the complete sensor/body/display or probe and actual battery, with native complete-object reference D_a. device_method fixes all-beneficiary physical-hour lifetime allocation, full manufacture/calibration-maintenance/freight/terminal stages and once-only store-operation electricity/source-stage deduplication. It is a routine local retail instrument, not the independent laboratory service.

- Selected flow: Complete routine retail weighing balance lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Sources: ghg-product

###### Complete local retail temperature logger lifecycle service (`logger_support`)

One actual physical_device_ID/model/BOM, including the complete sensor/body/display or probe and actual battery, with native complete-object reference D_a. device_method fixes all-beneficiary physical-hour lifetime allocation, full manufacture/calibration-maintenance/freight/terminal stages and once-only store-operation electricity/source-stage deduplication. It is a routine local retail instrument, not the independent laboratory service.

- Selected flow: Complete local retail temperature logger lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Sources: ghg-product

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | Declare pool_ID and same-SKU/route/site configuration and cutoff prospectively. Include open, closed, idle, refused, quarantined, failed and zero-sale cohorts. Q=count(distinct original_ID with final valid qualified handover); repeated resales do not add another valid original. Q=0 remains unnormalizable. Late acceptance changes replace original pool/version numerator, denominator and fates, never charge another pool. No co-product credit or price allocation. | ghg-product |
| shared_method | electricity_in; cleaning_in | Use measured direct subdivision first: q_h=q_direct_h+q_shared*a_h. For electricity split disjoint actual lighting/facility fixed source by served-area*time and IT/counter active/idle source by reserved-device-seconds across all beneficiaries including failures and unused reservations. For each lighting/fixed source d_h=served_m2_h*served_h_h; for each IT/counter source d_h=reserved_device_seconds_h; a_h=d_h/all_driver with all_driver=sum_all(d_h)>0 known. Keep source units separate and reconcile complete subpools to parent. Subtract a submeter only from a parent that includes it. Cleaning uses only the original frozen contract-reserved floor-area map and direct/positive-shared branches in clean_method; worked/completed floor area is independent QA only, never a driver or denominator. Known fractions are not renormalized around unknown beneficiaries. | ghg-product |
| capital_method | all inventory rows | For each asset a and one actual model/BOM, D_a is actual complete installed reference area m2 for building shell or actual complete device count Item(s) for other asset cards, not an exposure. Provider B_a_x per D_provider_a gives V_a_x=(D_a/D_provider_a)*B_a_x with identical native reference unit; if provider already supplies this complete actual instance raw V_a_x, retain V_a_x. Record D_provider_a separately from D_a. f_a_h=e_a_h/L_a with measured reserved m2*h for shell/shelf/counter and reserved device*h for lighting/checkout/camera/admin device, across every beneficiary and period including idle. Positive shared exposure denominator must be complete known finite and same-unit. The inventory card activity is D_a*f_a_h/Q and provider unit vector is V_a_x/D_a, so expansion is f_a_h*V_a_x/Q once, never D_a twice. Each lifecycle service contains the actual complete object manufacture/installation, its real maintenance/replacements, asset freight and terminal collection/treatment; all original constituent models/stages, original units/denominators and signed complete-package evidence are mandatory. Exclude store electricity, network/payment/admin/capture/storage operations, floor-cleaning package and merchandise/waste carriers. If evidence is not yet complete do not assert the lifecycle provider exists or set missing stages zero: retain named card unverified and assemble its disjoint actual source vectors with complete_method. At retirement f_final_a_h=e_actual_a_h/all_history_e where all_history_e=sum every historical beneficiary measured exposure. Every lifetime/vector revision replaces EVERY old record: delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a. Preserve unexplained residual as incomplete, never retirement-period allocation. Fix exposure_area_basis_ID separately per asset: building_support uses actual serviced interior horizontal floor within inner wall faces, excluding structural-column/void/stairwell polygons but including floor under racks/counter; shelf_support uses the sum of actual usable horizontal shelf surfaces over individually identified physical levels, excluding upright/void portions, never floor footprint or vertical front; counter_support uses actual horizontal service working surfaces, excluding vertical fascia, floor and voids, with every eligible separate worktop identified. Survey each actual surface polygon in metres using a calibrated distance instrument, record surface_ID/level_ID, vertices, excluded voids, date and uncertainty; surface_area_m2 is outer polygon area minus measured excluded polygon areas. Sum actual surfaces rather than multiplying an unverified nominal level count. Measured e_a_h=sum(reserved_area_m2_h*reserved_interval_h) from the evidenced time-stamped surface-cell reservation ledger for every original beneficiary, including unused/idle reservations; cell/time partitions may not overlap, and unexplained shared/unassigned coverage is incomplete, never assigned by an arbitrary front/floor/level choice. Expected L_a is the same asset-specific geometric basis integrated over the evidenced complete expected lifetime all-beneficiary reservation history; final all_history_e integrates the same basis over every actual historical beneficiary/interval. Keep geometry revisions and replace all affected lifetime records with capital_method. Exposure area is distinct from provider-reference D_a, and never supplies an additional D_a multiplier. | ghg-product |
| support_method | all inventory rows | For actual shared payment/admin event use measured line-processing seconds/total all-line seconds; failures remain in source. Network unique connection intervals allocate actual source-hours by reserved endpoint-connection-seconds across all beneficiaries. Separate security capture uses actual provider-unit activity n and per-original vector B/D with frozen disjoint field-of-view m2*time map including empty reserved zones. Subsequent storage uses measured byte*time across all retained packets, preserving each original capture map; never reallocate capture manufacture from later storage. Use bytes and seconds with explicit decimal GB=10^9 bytes or GiB=2^30 bytes. Routine QA resources follow measured direct source amounts or same-event measured processing time; scientific method-development research must be prospectively separate. Any incompatible provider stage or missing actual n/D/map is incomplete, not a modeller-selected alternative driver. | ghg-product |
| device_method | balance_support; logger_support | balance_support is one complete actual local routine weighing balance, including body/sensor/display and actual battery, for receiving/dispatch/held-stock/retained-portion measurements. logger_support is one complete actual local temperature logger with its actual probe/battery, not an independent lab inspection or two devices for multiple data channels. Record actual physical_device_ID/model/BOM and complete manufacture/installation, calibration/maintenance/replacements, asset freight and terminal object stages under capital_method with original D_a/D_provider_a, native B_a_x and stage exclusions; no pure principal-material proxy. Their operation electricity already in electricity_in is excluded once, while their actual battery/object lifecycle remains included. Each physical device interval has measured device_interval_h and disjoint direct/shared reservations covering every beneficiary, including idle/failed/unused periods. For balance_support, e_a_h=sum(direct_device_h_h+shared_device_h*reserved_device_h_h/all_reserved_device_h), where all_reserved_device_h is complete known finite positive same-device/interval all-beneficiary reserved hours only when shared_device_h>0. For logger_support, e_a_h=sum(direct_device_h_h+shared_device_h*served_union_m2_seconds_h/all_served_union_m2_seconds); the map is the disjoint union of actual simultaneously represented interior horizontal floor zones/time for that physical logger, validated by sensor location/spatial-coverage evidence, never summed again for channels or overlapping beneficiary claims. All served beneficiary reservations, failed/idle/unused zones remain represented. For either direct-only source shared_device_h=0 with evidence, retain actual direct_device_h_h without evaluating a shared ratio. Reconcile all beneficiary allocated physical hours to device_interval_h; unexplained/unassigned coverage is incomplete, never zero. L_a and final all_history_e are respectively evidenced expected and actual all-history PHYSICAL-device hours on the same basis; apply capital_method complete-vector fraction f and every historical replacement delta once, never retire-period residual allocation. Local routine instruments cannot be assumed inside qa_support's external lab or a cleaning contract. Deduplicate only actual identical physical object/source/stage proved included in a named complete package, retaining unique owner and source history; dedicated incremental method-research instruments require separately evidenced prospective purpose and cannot absorb routine retail measurements. Compute device_interval_h from actual synchronized interval_end_UTC minus interval_start_UTC in seconds divided by3600; reconcile device_interval_h=sum_all_h(direct_device_h_h)+shared_device_h for every disjoint physical interval. Allocation produces physical hours, never served-area*time as the lifetime unit. | ghg-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_can; service_out | Measured source ledger | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID; temperature_record_ID; physical_device_ID; sensor_location_ID; deployment_ID; raw_temperature_C; temperature_C; calibration_correction_C; temperature_value_mode; timestamp_raw; time_zone; clock_offset_s; timestamp_UTC; clock_sync_ID; temperature_calibration_ID; calibration_validity; declared_interval_s; observed_interval_s; cadence_validation_ID; gap_start_UTC; gap_end_UTC; gap_reason; gap_resolution; spatial_coverage_map_ID; label_condition_record_ID; label_condition_source; observed_label_text; label_temperature_condition; label_condition_unit; label_storage_instruction; pool_start_UTC; pool_end_UTC; seal_inspection_ID; seal_status; label_photo_ID; inspection_time_UTC | Trace each original and every real custody event at receiving/counter/supplier/internal gates; inspect label, batch, seal, dates and actual recipient, retain gross physical counts and acceptance status separately. Calibrated original net-fill/whole-carrier measurements and supplier BOM/vector evidence are independent; 340 g label is not observed contents or carrier mass. Quarantined remains stock; routine destructive QA original becomes F once with measured sample fate. Record positive, proved-zero or unknown N_F_status from the complete original-ID/current-responsibility ledger at the same pool/cutoff/version; link the actual exhaustive zero-failure proof by zero_failure_evidence_ID. A missing record or unresolved responsibility never proves zero. Read the actual full-period logger records, label-condition original, calibration/clock/cadence/gap/spatial evidence under temperature_method; transaction snapshots are insufficient. The local instrument lifecycle is recorded once in cp_devices, independent of qa_support. | count; kg; ratio; °C; s; UTC timestamps | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_power | retail | electricity_in | Measured source ledger | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version | Measure all open/closed/idle intervals at actual meter boundary, calibrate clocks/meters and integrate one mode; map nonoverlapping active/idle/fixed sources and all beneficiaries under shared_method. Signed circuits and full-period absence evidence cover route. | kWh; W; s; m2; h; ratio; MJ | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_clean | cleaning | cleaning_in | Measured source ledger | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; q_clean_job_h; R_clean_h_m2; D_clean_job_m2; B_clean_total_job_x; B_clean_job_x; clean_stage_raw_x; clean_stage_n; clean_stage_n_unit; clean_stage_D; clean_stage_D_unit; clean_stage_B_x; clean_stage_B_exchange_units; clean_stage_attribution_level; clean_stage_assigned_scope; clean_stage_assigned_n; clean_stage_assigned_proof_ID; B_clean_exact_h_x; V_clean_job_h_x; cleaning_attempt_ID; executed_stage; job_status; worked_surface_m2; completed_surface_m2; provider_ID; scope; overlap_stage; clean_mode; assigned_scope; assigned_layer_proof_ID; clean_vector_exchange_units; owner_ID; pool_ID; version; Q | At actual booking survey the original contract horizontal floor polygons in metres, calculate actual reserved m2, and freeze the positive R_clean_job_m2, original job/contract and complete disjoint ALL-beneficiary direct/shared map with signoff and area reconciliation. D_clean_job_m2=R_clean_job_m2 is independent of worked_surface_m2/completed_surface_m2. Record every cleaning_attempt_ID/executed_stage/job_status and actual resource n/native provider B/D/exchange unit for booking/travel/setup/operation/failure/cancellation/unused reservations, retaining even zero-work aborts. Independently measure worked/completed area as QA only. Preserve actual exact-assigned source quantity/scope/proof without a second area share; keep preassigned source vectors out of the unassigned whole-job B. Obtain the actual complete floor-cleaning package and its original source-stage evidence, including cleaning-origin effluent/waste treatment and provider equipment lifecycle; exclude only identical listed store-source stages and merchandise can/carton treatment. Unknown contract area or source coverage remains incomplete, not zero. | reserved/worked/completed floor area: m2, independent quantities; geometry: m; stage duration: h/s; allocation shares: ratio; IDs: identifiers; clean_stage_n_unit=clean_stage_D_unit: actual native resource/service reference unit; clean_stage_B_exchange_units and clean_vector_exchange_units: every original exchange property/unit, kept separate from reservation m2 | Every original booking and actual attempt/stage/abort/cancellation/revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_waste | waste | intact_can_waste; carton_waste | Measured source ledger | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_can_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; stage_ID; portion_ID; interval_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; weighing_record_ID; physical_device_ID; weighing_time_UTC; weighing_calibration_ID; weighing_capacity_range_record_ID; zero_check_ID; dispatch_event_ID; receiver_weighing_record_ID; receiver_scale_ID; receiver_time_UTC; receiver_gross_kg; receiver_tare_kg; retained_portion_ID; endpoint_state; endpoint_start_record_ID; endpoint_end_record_ID; endpoint_start_time_UTC; endpoint_end_time_UTC; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_net_kg; endpoint_end_net_kg; event_free_proof_ID; independent_close_weighing_record_ID; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_start_calibration_ID; endpoint_end_calibration_ID; endpoint_start_zero_check_ID; endpoint_end_zero_check_ID; endpoint_start_tare_record_ID; endpoint_end_tare_record_ID; D_dispatch_net_kg; R_receiver_net_kg; tare_object_ID; tare_object_BOM_owner; endpoint_start_tare_object_ID; endpoint_end_tare_object_ID; carrier_component_exclusion_check_ID | Calibrated dispatch gross/tare per consignment, independent pre-treatment receiver net intake and final completed-treatment evidence; preserve all real dispatch/return movements and same-state unique U separately. Independently weigh opening/closing, same retained portions for event-free state changes, real sample exits and recipient fates. No closure-derived mass adjustment. Retain unique original pre-treatment portion intake masses and completion proofs for full-mode U-origin kg at source/consignment/carrier/owner layers; separately measure time-weighted actual portion mass and residence seconds for every partial/handling stage interval at those same layers. D/R/U, original portion-owner maps, actual native n/B/D, complete same-mode child denominators and assigned-layer proofs remain independent; do not use all received R as full-treatment beta or mass-only partial beta. Use weighing_method for identified actual local balance/calibration/range/zero, independent receiver gross/tare and time, same-portion event-free paired gross/tare endpoints, and a separately weighed closing stock. No independent physical instrument is assumed inside the lab or cleaning contract. | D/R/U and portion/stock masses: kg; actual stage residence: s; full-treatment driver: unique U-origin kg; partial/handling driver: kg*s; shares: ratio; IDs: identifiers without a physical unit; n_j_unit=D_j_unit: actual original resource/service reference unit of source n_j and provider denominator D_j, retained for each real source; B_j_exchange_units: the actual property/unit of every original B_j exchange, retained separately from n_j/D_j and from driver kg or kg*s | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support | Measured source ledger | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | Record actual installed complete instance, original area/count, original provider reference D_provider_a and complete source vector units; measure every beneficiary exposure and retain all historical versions. Read signed full lifecycle scope/BOM, original maintenance/replacement/freight/terminal records and package exclusions; no catalogue material proxy. Survey actual shell floor, individual shelf-level horizontal surfaces and counter working surfaces in metres with calibrated geometry; retain nonoverlapping cell/time reservations and same-basis expected/actual lifetime histories. | m2; Item(s); m2*h; device*h; ratio; m | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | Measured source ledger | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | Measure real unique network intervals, basket/admin event line seconds, image frames, frozen FOV map, bytes*time and independent routine inspection events. Retain direct/shared mode, all beneficiaries, original n/B/D and source-stage exclusions. Count unique originally submitted whole-can qa_job_ID jobs, not completed valid-result tests. Retain qa_attempt_ID, every actual executed stage, cancellation/failed/no-result status, original one-hot job owner, actual stage activities/units and complete job reference vector. Measure whole-can sample handoff and all actual lab specimen/carrier fates. Actual lab resources, specimen handling, laboratory capital, freight and sample treatment remain in the observed job vector; original sacrificed can W/I remains failed_can and F freight, not repeated in the lab vector. Record capture_n/capture_provider_D as same-unit actual frames and verify separate CPE/router and NVR/media contract/BOM ownership, retaining remote-provider capital/energy coverage. No site safety or standard-conformity claim. | h; s; Item(s); bytes; GB*h; m2*s; ratio | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | Measured source ledger | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | Measure actual source/consignment/event/owner payload*loaded-distance, predeparture frozen causal capacity*empty-distance, and causal capacity*powered-idle-duration at all three layers. Record mode, actual binding kg/m3 evidence, complete mutually exclusive child partitions, original reservations and native provider n/B/D separately. Preserve actual assigned quantities, exact assigned scope and proof for every skipped layer; retain unknown/failed/unused records without renormalization. | payload/reserved capacity: kg or evidenced binding m3; distance: km; idle duration: h; loaded/empty drivers: kg*km or m3*km; powered-idle drivers: kg*h or m3*h; shares: ratio; n_s_unit=D_s_unit: actual provider native activity/reference unit (t*km, vehicle*km or vehicle*h for the corresponding named service); B_s_exchange_units: each original vector exchange property/unit, preserved individually, never substituted by driver units | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_devices | support | balance_support; logger_support | Measured device ledger | source_ID; asset_ID; physical_device_ID; device_model; device_BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; device_interval_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_h_h; all_reserved_device_h; served_union_map_ID; sensor_location_ID; served_polygon_vertices_m; served_union_m2_seconds_h; all_served_union_m2_seconds; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; calibration_service_ID; battery_model; included_stage_ID; excluded_same_source_stage_ID; allocation_mode; owner_ID; pool_ID; version; Q | Record actual complete local instrument model/BOM/native provider D/B and every physical interval. Measure device-hour reservations for the balance and validated nonoverlapping served-floor area/time union for the logger; direct/shared sets cover all beneficiaries and idle/failed/unused periods. Preserve calibration/battery/maintenance/freight/terminal source stages, operation-meter exclusions and all historical lifetime revisions; read linked temperature and weighing record IDs without repeating measurements. | Item(s); physical device h; reserved h; served union m2*s; geometry m; ratio; native D/B exchange units | Every deployment/physical interval and source/lifetime revision | All original device history and full retail pool | Actual local instruments and all beneficiaries | per reference flow | Actual model/BOM; calibration/clock; complete reservation union; unique source-stage history |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID); output=Q/Q=1 Item(s), with SKU/quality gates satisfied. Do not subtract revoked acceptance again. | original_ID; final_valid; pool_ID; version; Q | 1 Item(s); service_out |  |
| goods_method | failed_can | N_F=count(distinct original_ID whose current responsibility is F); failed_can=N_F/Q. Only when N_F>0 construct the homogeneous per-original manufacture background W_F/N_F using actual supplier original counts/BOM/reference vector, then expand once. If complete original-ID and current-responsibility evidence proves N_F=0, failed_can does not occur and W_F/N_F is not evaluated; retain N_F_status, zero_failure_evidence_ID and the complete original-ID/responsibility ledger for that pool/cutoff/version. Unknown or incomplete failure status is not zero and blocks this absence branch. F inbound I_F is independently restored by transport_method. Preserve physical goods-only count balance predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing. gross_customer_handovers counts unique(original_ID,event_ID), accepted or never accepted. residual=observed_close-predicted_close: positive is unexplained excess and negative unexplained shortage; do not add residual to observed close. Quarantine is still goods. Condemnation moves goods into held waste once; later dispatch never subtracts goods again. | original_ID; event_ID; responsibility; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID | N_F/Q; independent goods count residual | ghg-product |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h); electricity_in=3.6*E_h/Q MJ where raw q is kWh. Power-logger mode q=sum(mean_W*delta_seconds)/3600000 kWh; interval kWh meter mode uses calibrated closing-opening, never both. Do not integrate an already integrated interval again. | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | Each original actual floor-cleaning contract clean_job_ID/pass_ID fixes D_clean_job_m2=R_clean_job_m2>0: the actual reserved horizontal floor area surveyed and frozen at booking under original_contract_ID/reservation_freeze_ID/reserved_surface_map_ID, with its original pool/version. This is the dry-shelf store floor, not shelf area, cabinet frontage or an invented minimum; absent original positive reservation evidence remains incomplete and never deletes already incurred resources. Retain every actual booking/travel/setup/operation/failure/cancellation/unused-reservation stage and repeat cleaning_attempt_ID, including abort before any work with worked_surface_m2=completed_surface_m2=0. These two measured outcome areas are independent QA only, never denominators, allocation drivers or success factors. For each actual stage preserve clean_stage_n and its native clean_stage_D in the same reference unit, with clean_stage_B_x in individually recorded exchange units; expand the actual assigned native activity times clean_stage_B_x/clean_stage_D once to form clean_stage_raw_x. Build original native raw resource vectors before any Q normalization, retaining failed/cancelled/unused resources and full stage coverage; contract price or a forecast successful-job vector is not LCI. The actual original reservation map gives directly assigned R_clean_direct_h_m2 priority. If there is no shared reservation amount, q_clean_job_h=R_clean_direct_h_m2 and no absent shared ratio is evaluated. If R_clean_shared_m2>0, use q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2, where R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2 is the complete disjoint known finite positive same-job reserved-area map for ALL beneficiaries, including failed/cancelled/unused reservations. Direct and shared sets are disjoint; R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2, and sum_all_h(q_clean_job_h)=R_clean_job_m2. Preserve actual exact-target/original-pool/version assigned reservation quantities and evidence, never the whole job with a factor omitted; unknown reservation coverage or zero-area/nonzero-resource ownership is incomplete, never zero or an arbitrary new driver. Count each original job reservation once even when many stage records use it. For stages not yet assigned to the final retail beneficiary, B_clean_job_x is their disjoint whole-job raw vector; for stages already assigned to exact h/original-pool/version, retain their ACTUAL clean_stage_assigned_n and clean_stage_assigned_scope/proof, then B_clean_exact_h_x=sum of those actual assigned native stage vectors without another area share. A consignment-only/job-only assignment skips only proved earlier layers, not the still-required final beneficiary map. Reconcile B_clean_total_job_x=B_clean_job_x+sum_all_h(B_clean_exact_h_x) to the actual complete original job, with exact source/event/stage deduplication. For each matching exchange/property/unit x, V_clean_job_h_x=q_clean_job_h*B_clean_job_x/D_clean_job_m2+B_clean_exact_h_x; with no preassigned stages this is the ordinary original provider B_clean_job_x/D_clean_job_m2 expansion. R_clean_h_m2=sum_job(q_clean_job_h); cleaning_in=R_clean_h_m2/Q m2, and the actual h-specific original-job provider vector is V_clean_job_h_x/q_clean_job_h for a positive assigned reservation, so q_clean_job_h*(V_clean_job_h_x/q_clean_job_h)/Q=V_clean_job_h_x/Q once. Never reinsert already target-assigned stages into whole-job B_clean_job_x and allocate them again. The actual complete floor-cleaning service contains its real formulation/water/tools/laundry, cleaning-origin waste/effluent, staff/equipment freight, cleaning equipment capital/maintenance and terminal stages, including every actual failed/cancelled/repeated stage. Contained transport/treatment/capital first forms its actual original-job source with the fixed typed source/layer/lifetime equations in transport_activity/treatment_activity/capital_method; actual exact-final-owner stages then follow the preassigned branch above, while unassigned job stages follow the original reserved-area map once. This does not create additional foreground carrier outputs. Exclude only identical source/object/stages already in electricity_in or the named local building_support/shelf_support/counter_support/lighting_support/checkout_support/camera_support/admin_device_support/balance_support/logger_support, with actual source/BOM proof; the cleaning provider's own necessary equipment/energy remains included. Merchandise condemned-can and carton residual treatment belongs only to intact_can_waste/carton_waste under cp_waste, not also the cleaning package. This ordinary floor-cleaning contract does not admit on-site opened/leaking meat, repacking or new merchandise-waste identities excluded by scope/route. Do not duplicate proved package-contained water/chemicals/cleaning effluent outside it. | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; q_clean_job_h; R_clean_h_m2; D_clean_job_m2; B_clean_total_job_x; B_clean_job_x; clean_stage_raw_x; clean_stage_n; clean_stage_n_unit; clean_stage_D; clean_stage_D_unit; clean_stage_B_x; clean_stage_B_exchange_units; clean_stage_attribution_level; clean_stage_assigned_scope; clean_stage_assigned_n; clean_stage_assigned_proof_ID; B_clean_exact_h_x; V_clean_job_h_x; cleaning_attempt_ID; executed_stage; job_status; worked_surface_m2; completed_surface_m2; provider_ID; scope; overlap_stage; clean_mode; assigned_scope; assigned_layer_proof_ID; clean_vector_exchange_units; owner_ID; pool_ID; version; Q | R_clean_h_m2/Q m2; V_clean_job_h_x/Q (typed native raw vector) | ghg-product |
| waste_method | intact_can_waste; carton_waste | For each disjoint carrier state g, D_g_target is the actual measured target-only dispatch net kg, or D_g_consignment*m_g_target/all_m_g with independently measured complete same-state source masses all_m_g=sum_all(m_g_source)>0; an already target/pool/version-attributed provider amount is its actual assigned D_g_target, never the whole consignment. No repeated source factor. Set g=can for D_can_target and g=carton for D_carton_target. output=sum(D_g_target)/Q kg; retain independently measured receiver R_g and its current same-state source map separately, never infer R from D. Held predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg; residual=observed_close_held-predicted_close, positive excess/negative shortage. Never derive state change from residual or infer emissions from wet mass loss. U_g is unique same-state receiver intake net kg finally completely treated, traced to consignment/attempt/return/source, never D by assumption. Use provider U_g/D_provider vector for complete treatment once; actual rejected/partial treatment has actual activity/vector with no full treatment claim. No-movement status edits replace records. | D_g_target; D_can_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | dispatch kg/Q; independent receiver and held-stock QA |  |
| transport_method | all inventory rows | Use transport_activity as the sole controlling source/consignment/event/owner equations, mode-specific drivers, complete child denominators and proved assigned-scope layer skips; its actual layered Inputs apply here without a second allocation rule or separately selected o_c_h. Retain actual native provider n_s/B_s/D_s and their units independently from allocation drivers. F inbound selects only original F portions; supplier/customer/waste returns retain all real attempts. Verify exact loaded/empty/powered-idle provider coverage; uncovered stages use the already named disjoint loaded_transport/empty_transport/idle_transport activities. Asset freight enters V_a before one lifetime fraction, with covered stages excluded from duplicate modules. | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | typed raw transport numerator | ghg-product |
| complete_method | all inventory rows | For each matching exchange identity/property/unit x restore external normalized z_m_x to original raw numerator z_m_x*D_m; actual raw numerator stays raw. Attribute each actual source once under shared_method/capital_method/support_method/transport_method. RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q. Core raw includes F manufacturing expansion and electricity already present; do not lose or add them twice. Deduplicate by original source/event/asset/time/lifecycle stage, not provider ID only. Never sum kg with MJ or add normalized values to raw. Use each named support card with its actual identity and original denominator; all present model/provider records must be complete. GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q is optional separately named system; S is not required for completing RETAIL. | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x; optional GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support | D_a is original actual installed area/count; V_a_x=(D_a/D_provider_a)*B_a_x or actual already-complete raw V_a_x, mutually exclusive. f_a_h=e_a_h/L_a; at final retirement f_a_h=e_actual_a_h/all_history_e. activity_a_h=D_a*f_a_h/Q in original D_a_unit; provider unit vector=V_a_x/D_a; expansion=f_a_h*V_a_x/Q once. Apply capital_method for complete stage package and every historical replacement delta, never a second D_a or retirement residual shortcut. | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| direct_branch | all inventory rows | Direct-only source records use attributed_n=direct_n_h and never evaluate an absent shared denominator. With shared_n>0, attributed_n=direct_n_h+shared_n*d_h/all_driver; all_driver=sum of every actual beneficiary same-unit d_h must be complete, known, finite and positive, including idle/failed/unused reservations. Unknown driver coverage is incomplete; never renormalize known portions. Source quantities direct_n_h/shared_n are typed aliases of q_direct_h/q_shared for electricity and R_clean_direct_h_m2/R_clean_shared_m2 for cleaning, not duplicate measurements. For transport and treatment each direct map retains its actual assigned quantity. This branch does not remove the mandatory positive lifetime L_a or all_history_e in capital_method. Apply this branch to actual shared utility, cleaning, network/admin/payment/security/QA and transport maps. | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | For each actual source retain provider_B_x/provider_D and actual_n in the same original unit; expand attributed_n/provider_D*provider_B_x once. network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds (network source actual hours); payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds (unique original authorization attempts); admin_h_h uses the same line-time event map for actual processing hours. capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds with a disjoint frozen full-FOV map including empty reservations. storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600); bytes_per_GB=10^9 for GB, not GiB. Preserve original capture map for each stored packet; storage does not reassign capture. qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID). One original whole-can contract job has a frozen evidenced one-hot original-purpose owner/pool; qa_job_owner_h is 1 for that owner and 0 for other proved owners, never inferred from later acceptance or S/F/T/O changes. Count aborted/no-valid-result jobs as submitted jobs; a status edit or repeated qa_attempt_ID under the same job does not add another job. Each job has qa_job_D=1 Item(s) and actual qa_job_V_x=sum of its uniquely identified executed-stage resource vectors over ALL attempts, including setup, reservation/idle, failures, cancellation handling, actual lab transport and specimen/carrier fates. For shared stage resources use attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds, with direct_branch and complete same-unit measured reserved processing seconds across all job beneficiaries, including unused/failed reservations; then expand attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x once. Bind each original job to its own observed stage-composition provider vector qa_job_V_x/qa_job_D; retain separate job/state provider records before compatible raw sums. No valid result or zero completed tests never deletes actual stage resources and never permits a full successful-inspection factor. A separately ordered inspection contract has a new qa_job_ID but retains the actual qa_original_ID if the same unopened original is physically resubmitted; an actual new can alone has a new original_ID. All repeat attempts, real dispatch/return event IDs and specimen processing retain original manufacture responsibility without a second F original; sampled_exit_kg and actual_returned_kg record each actual distinct movement once, never a status edit. Only when shared source is present evaluate its complete positive denominator under direct_branch. Network excludes the separately recorded payment/admin/security backend stages. Capital/local-power exclusions apply ONLY to the exact original local-store source/asset/stage already in building_support, shelf_support, counter_support, lighting_support, checkout_support, camera_support, admin_device_support or electricity_in; record those excluded source IDs and stages. Each remote network/bank/backend/capture/storage/lab provider retains its own necessary building, equipment, energy, maintenance, freight and end-of-life inside the actual complete service background. A different provider ID alone does not establish disjointness. Local router/modem/CPE lifecycle belongs exclusively to the actual network_support endpoint-connection contract, with its complete real object/model/BOM, manufacture/installation, maintenance/replacements, asset freight and terminal treatment; local recorder/NVR/storage media lifecycle belongs exclusively to the actual storage_support GB*h contract under the same complete-object requirements. Record local_hardware_ID, hardware_owning_row, hardware_contract_ID and exact original hardware_stage; camera_support and checkout_support expressly exclude those separate hardware objects, and network/storage exclude the already metered store electricity. The complete service vectors must evidence hardware lifetime allocation with capital_method, original denominators and all-history corrections; source-interval-to-SKU attribution occurs once and already final-owner-assigned source quantities retain their actual assigned amount. Missing contract/BOM/stage coverage remains unverified, never zero or an assumption that a camera/checkout contains it. Capture is one actual processed frame Item(s): capture_n_unit=capture_provider_D_unit=Item(s), and capture_provider_D counts actual frames, not jobs or seconds; use the actual capture provider_B_x/capture_provider_D vector, with actual distinct frame_ID counts. The direct frame_ID set and raw shared-source capture_n frame_ID set are disjoint and together reconcile to the original source frame ledger; capture_n is the measured shared set, not a whole-source count repeated after direct subdivision. For a direct-only frame source do not evaluate the shared-FOV denominator. qa_original_ID is the same original_ID in cp_goods, not a new can identity. Storage remains actual retention in decimal GB*h as defined above; do not infer provider vectors from frame counts or storage charges. Merchandise manufacture is excluded from these services, with F original manufacture separately in failed_can. | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | Map source s -> consignment c -> original event e -> original owner h with persistent source/segment/mode/pool/version records. Fix capacity_basis=kg, or m3 only with actual binding-volume capacity_binding_evidence_ID; never mix kg and m3 in a parent denominator. Preserve the SAME source_mode at all three layers. Loaded mode: d_s_c=payload_s_c*loaded_km_s_c; d_c_e=payload_c_e*loaded_km_c_e; d_e_h=payload_e_h*loaded_km_e_h, with actual carried payload and actual segment distance for each child. Empty mode: d_s_c=causal_reserved_capacity_s_c*empty_km_s_c; d_c_e=causal_reserved_capacity_c_e*empty_km_c_e; d_e_h=causal_reserved_capacity_e_h*empty_km_e_h; every capacity is the causally bound reservation frozen before that departure under reservation_freeze_ID, including failed/unused reservations. Powered stationary-idle mode: d_s_c=reserved_capacity_s_c*idle_h_s_c; d_c_e=reserved_capacity_c_e*idle_h_c_e; d_e_h=reserved_capacity_e_h*idle_h_e_h, using measured idle duration and actual causal reserved capacity for that interval, including failed/unused reservations. No empty leg reuses loaded payload shares, and no idle layer uses distance0 or time alone. At each exact parent all_d_s=sum_all_c(d_s_c), all_d_c=sum_all_e(d_c_e), all_d_e=sum_all_h(d_e_h); alpha_s_c=d_s_c/all_d_s, beta_c_e=d_c_e/all_d_c, gamma_e_h=d_e_h/all_d_e, and o_c_h=sum_e(beta_c_e*gamma_e_h). Within each exact physical scope reconcile all_d_c=d_s_c and all_d_e=d_c_e; gaps or overlaps remain incomplete, never forced to close. Child records form a complete disjoint partition of that parent's actual same-mode scope; shared denominators must be known, finite, positive and same-unit. Do not renormalize around unknown children. If complete zero_child_evidence_ID proves a child driver and assigned quantity are zero, no exchange occurs for that child and its zero-denominator descendant ratios are not evaluated; any actual positive activity or unknown child remains recorded and incomplete unless a proved direct assignment applies. A proved direct-only layer retains its actual assigned activity under direct_branch without evaluating a zero/absent shared ratio. SOURCE mode starts actual whole n_s: q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h). CONSIGNMENT mode starts actual assigned q_s_c for the exact source/segment/mode/consignment and skips only a proved included alpha: q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h). FINAL_OWNER mode retains actual assigned q_s_h only for its exact source/segment/mode/event/owner/pool/version. assigned_scope, included_layers and assigned_layer_proof_ID must prove each skipped layer and actual assigned quantity; a broader source or consignment amount never becomes a target quantity merely by omitting its factor. Every unproved downstream layer still uses its mode-matched ratio once. Freeze support/reverse event ownership when activity occurs; later goods S/F/T/O changes select original merchandise inbound I_F only and do not rewrite performed support/reverse activity ownership. Native actual activities n_s/q and provider B_s/D_s remain separate; expand q_s_h*B_s/D_s once. loaded_tkm_h=q_s_h for a t*km provider (actual kg*km/1000 only when the original native activity is kg*km); empty_vkm_h=q_s_h for vehicle*km; idle_vh_h=q_s_h for vehicle*h. Exact complete providers need source-bound loaded/empty/idle activity and original denominator evidence; covered stages are not added again. Record n_s_unit=D_s_unit as the actual provider-reference activity unit and B_s_exchange_units for every original vector exchange; allocation-driver kg*km/m3*km/kg*h/m3*h never replaces these native units. | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; mode-matched alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | intact_can_waste; carton_waste | Keep dispatch D_g_target, independently weighed pre-treatment receiver R_g and unique proven-completed original-intake U_g independent. Use portion_ID and completion_proof_ID to identify each original same-state PRE-treatment intake portion p: U_p is its independently measured intake net kg only when that exact portion is subsequently proved fully treated, never post-treatment ash, dispatch D, all received R or a second return/attempt/status record. No proved completion means no full-treatment allocation; actual failed/unknown activities remain recorded and unknown completion is incomplete. For full source j use U-origin kg at EVERY layer: u_j_c=sum_p_in_j_c(U_p); u_c_g=sum_p_in_c_g(U_p); u_g_h=sum_p_in_g_h(U_p). The p_in_j_c, p_in_c_g and p_in_g_h sets are disjoint partitions of only those completed original intake portions in the same source j/stage and exact parent consignment/carrier/owner scope. U_j_all=sum_all_c(u_j_c), U_c_all=sum_all_g(u_c_g), U_g_all=sum_all_h(u_g_h); alpha_j_c=u_j_c/U_j_all, beta_c_g=u_c_g/U_c_all, gamma_g_h=u_g_h/U_g_all. Rejected, incomplete and merely received portions never enter these completed-U denominators, including at the carrier or owner layer. Original event-owner provenance comes from the frozen complete portion_owner_map_ID at condemnation/discard, not later sales or an arbitrary new owner; unknown portion provenance is not filled by renormalizing known portions. For rejection/handling/partial-stage resource source j, fix the actual stage_ID and actual physical portion interval: k_j_c=sum_p_interval_in_j_c(stage_mean_portion_kg*stage_portion_residence_s); k_c_g sums the SAME actual-stage kg*s records for that consignment/carrier; k_g_h sums the SAME actual-stage kg*s records for that carrier/original event-owner. stage_mean_portion_kg is the independently observed time-weighted mean actual portion mass during its measured stage_portion_residence_s, not old receipt kg or a closure-derived mass. Preserve actual stage/state/time observations and changes; unresolvable interval mass/provenance remains incomplete. K_j_all=sum_all_c(k_j_c), K_c_all=sum_all_g(k_c_g), K_g_all=sum_all_h(k_g_h); alpha_j_c=k_j_c/K_j_all, beta_c_g=k_c_g/K_c_all, gamma_g_h=k_g_h/K_g_all. For the same exact parent scope reconcile U_c_all=u_j_c and U_g_all=u_c_g in full mode, and K_c_all=k_j_c and K_g_all=k_c_g in partial mode; gaps/overlaps are incomplete, not a forced correction. A partial/handling layer never switches to receipt-kg-only or owner-reference-kg-only shares. Complete and partial source pools must be physically disjoint measured stage/resource records, reconcile to their original source totals and never duplicate the same resource in both modes; an unsplit all-receipts provider vector cannot be relabelled as a completed-U-only source. Every shared denominator covers ALL actual children of that parent, is known finite positive and mode-consistent (kg for full, kg*s for partial); retain rejected/failed/unused causal records without hiding unexplained source resources. A proved-zero child with zero_child_evidence_ID has zero full/partial assigned quantity and no descendant ratio is evaluated for that absent allocation; reject/handling/partial real resources remain in their own actual source records, and unknown is never zero. Direct-only layers use actual proved assigned quantity under direct_branch without 0/0, not a new optional modeller-selected driver. Keep actual n_j and native provider B_j/D_j independent of these drivers. SOURCE: q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h). CONSIGNMENT: start actual assigned q_j_c and skip only proved alpha, retaining beta/gamma. CARRIER: start actual assigned q_j_g and skip only proved alpha/beta, retaining gamma. FINAL_OWNER: retain actual assigned q_j_h only for exact source/stage/mode/portion/event/owner/pool/version. assigned_scope, included_layers and assigned_layer_proof_ID must prove each included layer and actual assigned quantity; unproved downstream layers apply once, and whole-source quantities never substitute for assigned quantities. Expand actual attributed raw numerator q_j_h*B_j/D_j once. For the waste-output provider restore these disjoint full/partial vectors to raw totals, add only matching identity/property/unit, then divide by original dispatch D_g_target once; output D_g_target/Q expands to treatment numerator/Q. Use an original historical dispatch denominator and original owner/pool/version for late treatment corrections; current period dispatch0 is not a new denominator. Never apply a universal full-treatment factor to D or R, infer U from them, or add a duplicate Product treatment input beside this Waste output. Record n_j_unit=D_j_unit as that actual source resource/service reference unit, and B_j_exchange_units as each original vector exchange property/unit; full kg and partial kg*s are allocation drivers only, not replacements for native source or vector units. | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units | q_j_h; q_j_h*B_j/D_j; full U-origin kg or partial-stage kg*s layer-attributed treatment vectors | ghg-product |
| device_activity | balance_support; logger_support | Apply device_method for the fixed actual balance/logger exposure drivers; retain e_a_h in physical device hours and original native D_a/B_a_x. f_a_h=e_a_h/L_a until final all-history replacement f_a_h=e_actual_a_h/all_history_e. activity=D_a*f_a_h/Q Item(s); expansion=f_a_h*V_a_x/Q once under capital_method, preserving every old-record delta and exact package exclusion. | source_ID; asset_ID; physical_device_ID; device_model; device_BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; device_interval_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_h_h; all_reserved_device_h; served_union_map_ID; sensor_location_ID; served_polygon_vertices_m; served_union_m2_seconds_h; all_served_union_m2_seconds; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; calibration_service_ID; battery_model; included_stage_ID; excluded_same_source_stage_ID; allocation_mode; owner_ID; pool_ID; version; Q | D_a*f_a_h/Q Item(s); f_a_h*V_a_x/Q | ghg-product |
| temperature_method | failed_can; service_out | For the existing ambient unopened-can route collect full-period actual temperature/label/seal evidence across every admitted direct/shared/landlord/standby storage and counter interval, open/closed/idle, using the actual local logger_support physical device and spatial_coverage_map_ID. Retain raw timestamp/time zone, actual clock correction and synchronized UTC once, calibration ID/validity, raw_temperature_C and correction; temperature_value_mode is raw plus temperature_C=raw_temperature_C+calibration_correction_C, or already-corrected temperature_C retained without another correction. Freeze declared_interval_s prospectively with cadence_validation_ID showing that the actual spatial placement, cadence and uncertainty can test the actual label storage instruction; retain observed_interval_s, actual start/end coverage and every gap with its reason/resolution, never interpolate an undocumented gap or infer a full period from a transaction snapshot. Match label_condition_record_ID/source and observed exact regional lot label/storage text; preserve qualitative conditions and units, without inventing numeric limits if the label supplies none. Unknown label applicability, clock/calibration/cadence/spatial coverage or unresolved gaps makes this required route evidence incomplete, never acceptable by default; no food-safety certification is inferred. The same logger records are read by cp_goods for goods/service QA; cp_devices allocates that actual physical instrument once, not another temperature measurement or device count. Preserve seal_inspection_ID/status, exact label photo/source and actual inspection_time_UTC with the original can/lot event, not a full-period temperature proxy. | temperature_record_ID; physical_device_ID; sensor_location_ID; deployment_ID; raw_temperature_C; temperature_C; calibration_correction_C; temperature_value_mode; timestamp_raw; time_zone; clock_offset_s; timestamp_UTC; clock_sync_ID; temperature_calibration_ID; calibration_validity; declared_interval_s; observed_interval_s; cadence_validation_ID; gap_start_UTC; gap_end_UTC; gap_reason; gap_resolution; spatial_coverage_map_ID; label_condition_record_ID; label_condition_source; observed_label_text; label_temperature_condition; label_condition_unit; label_storage_instruction; pool_start_UTC; pool_end_UTC; pool_ID; version; seal_inspection_ID; seal_status; label_photo_ID; inspection_time_UTC | temperature_C; full-period label/temperature/seal coverage and gap QA | hormel-classic; usda-canned |
| weighing_method | intact_can_waste; carton_waste | At the actual dispatch gate use the identified local balance_support within its evidenced capacity/range/calibration and contemporaneous zero check: D_dispatch_net_kg=gross_kg-tare_kg is the independently observed whole physical dispatch at weighing_time_UTC linked to weighing_record_ID/dispatch_event_ID. R_receiver_net_kg=receiver_gross_kg-receiver_tare_kg uses the actual receiver_scale_ID/time/record, independently from dispatch. Target/source portions D_g_target and R_g follow their existing actual source maps; do not call a whole shared consignment the assigned target quantity. For a retained same-state identified retained_portion_ID, independently weigh start and end complete portion+container gross and the actual matching container tare at each endpoint: endpoint_start_net_kg=endpoint_start_gross_kg-endpoint_start_tare_kg; endpoint_end_net_kg=endpoint_end_gross_kg-endpoint_end_tare_kg. Record actual endpoint times, states, raw records and calibration. event_free_proof_ID must show no receipt/removal/transfer/sample/export between those paired endpoints; affected intervals are split at actual events and only actual matched event-free retained portions enter the state-change check. independently_measured_state_change_kg=sum(endpoint_end_net_kg-endpoint_start_net_kg) over those disjoint retained portions; do not derive it from stock closure. The closing held-stock aggregate is a separately measured independent_close_weighing_record_ID, not the sum manufactured from these differences. All real sample exits/returns and dispatches retain their separate event IDs once; no tare or event is subtracted twice. A net change is mass QA only, never an inferred gas/water emission, dry factor or new manufacturing input. Unknown portion identity/tare/time/event-free evidence/calibration remains incomplete. Each endpoint separately identifies its actual balance, valid calibration, contemporaneous zero check and matching tare record; do not infer the second endpoint from the first or from the closing balance. Tare is only the actual external measurement holder, never the original can body/closure or corrugated-board waste carrier itself: all those carrier components stay in net waste mass. Record tare_object_ID and its actual lifecycle BOM/source owner (an actual integral balance pan belongs to the complete balance); no holder means only an evidenced zero tare, not a default. Each endpoint identifies its matching tare object; unresolved separate holder lifecycle stays explicit rather than assumed inside the lab. | weighing_record_ID; physical_device_ID; weighing_time_UTC; weighing_calibration_ID; weighing_capacity_range_record_ID; zero_check_ID; dispatch_event_ID; receiver_weighing_record_ID; receiver_scale_ID; receiver_time_UTC; receiver_gross_kg; receiver_tare_kg; retained_portion_ID; endpoint_state; endpoint_start_record_ID; endpoint_end_record_ID; endpoint_start_time_UTC; endpoint_end_time_UTC; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_net_kg; endpoint_end_net_kg; event_free_proof_ID; independent_close_weighing_record_ID; independently_measured_state_change_kg; gross_kg; tare_kg; D_g_target; R_g; observed_close_held; pool_ID; version; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_start_calibration_ID; endpoint_end_calibration_ID; endpoint_start_zero_check_ID; endpoint_end_zero_check_ID; endpoint_start_tare_record_ID; endpoint_end_tare_record_ID; D_dispatch_net_kg; R_receiver_net_kg; tare_object_ID; tare_object_BOM_owner; endpoint_start_tare_object_ID; endpoint_end_tare_object_ID; carrier_component_exclusion_check_ID | endpoint_start_net_kg; endpoint_end_net_kg; independently_measured_state_change_kg; independent dispatch/receiver/closing QA |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | Each row needs exact actual identity/type/state/property/unit and official original direct-read UUID evidence before binding; no UUID is inferred. Unbound candidate rows need matching quantity and provider boundary completion. | Row-specific original and receipt; actual provider vector |
| coverage_gate | all inventory rows | Known absence needs full-period direct/shared/landlord evidence. Unknown is incomplete. Physical gross movements, final-valid acceptance and S/F/T/O ownership are independent. Match all protocol flow_role rows to their own process and reuse ledger IDs without duplicate normalization. | Signed complete ledgers; protocol audit; revision history |
| carton_stock | carton_waste | Track original carton_ID and independent as-received carton net kg at receiving, excluding straps/film/cans and retaining actual moisture state; dry means ambient dry storage, never an oven-dry correction. carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change; carton_residual=carton_observed_close-carton_predicted_close, positive excess/negative shortage. Breaking down a carton or condemnation is internal goods-to-held state only, not another exit. Measure state change from event-free paired weights of the same retained identified portions; never solve it from closure. Manufacturing remains once inside the verified original W_i vector; current carton wet kg is not a new manufacturing input. | Calibrated source receipts and all transfer paths; matched carton/consignment IDs; independent endpoint weights |
| support_gate | all inventory rows | No complete RETAIL claim until capital, operation, IT/security/payment/admin, cleaning, routine QA, freight and real waste source rows satisfy complete_method and scientific review remains pending until independent review. | Named atomic support records; vector-stage deduplication; review record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | Enforce scope and route; do not confuse CPC211 processed meat with live animal or commercial-stability label with universal canned-food safety. | un-cpc-62223; usda-canned |
| validate_ledgers | all inventory rows | Reconcile independent original count and held-waste mass, investigate signed residuals and confirmed missing separately, cancel matched internal transfer IDs in rollup, retain zero-output pools. Require receiver gate R and unique treated U, not dispatch D substitution. |  |
| validate_complete | all inventory rows | Require exact compatible raw source sums then one Q; all stage ownership, provider denominators, asset historical replacements, no double allocation, and bilateral row/rule/protocol/input alignment. Incomplete modules/identity/unknown observations remain explicit, never passing by default. | ghg-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched narrower can-counter RETAIL only after fixed completion and identities; optionally separately named GOODS |
| excluded_use | Whole-leaf meat retail; live animals; cold-chain route; product manufacture alone; complete claim with unverified records |
| required_metadata | SKU/region/lot/BOM; gates; Q/pool/version; all sources/providers/denominators; S/F/T/O; route evidence |
| required_quality_disclosure | Unbound identities; unverified named support records; unresolved observed residuals; scientific review pending |
| update_trigger | SKU/formula/can/provider/boundary/lifetime change; late returns or acceptance; source correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62223 | official_guidance | UNSD CPC Version 3.0 62223, explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62223; retrieved 2026-11-01 | Group211 meat-products classification only; narrower service boundary |
| hormel-classic | standard | Hormel Foods, SPAM Classic manufacturer product specification, https://www.spam.com/varieties/spam-classic; retrieved 2026-11-01 | Actual named variety and ingredient description; page warns actual shelf packaging governs. Not LCI, current batch or store evidence. |
| hormel-formulation | standard | Hormel Foods signed Product Formulation Statement, SPAM CLASSIC 12OZ (340g), code30074-13872, signature dated2023-01-10, PDF page2, retained publisher-authored sheet mirrored at https://www.daycareresources.org/uploads/training/PFS-%20Retail/Spam/Spam%20Classic%2030074-13872%2001-10-24%20v2.pdf; retrieved2026-11-01 | Historical product code/size and pork identity only; mirror filename date differs from signed date. No use of meal-credit yield as manufacturing yield or 340g as field measurement. |
| usda-canned | official_guidance | USDA FSIS, Shelf-Stable Food Safety, PDF pages1-4, https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo38739/pdf/GOVPUB-A110-PURL-gpo38739.pdf; retrieved2026-11-01 | Shelf-stable versus keep-refrigerated distinction, intact-package inspection and traceable codes. Not site approval, universal expiry or prescribed LCI factor. |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision/physical relationship principles only; this PCR fixes actual drivers and service scope through foreground protocols, without whole-standard conformity claim. |
