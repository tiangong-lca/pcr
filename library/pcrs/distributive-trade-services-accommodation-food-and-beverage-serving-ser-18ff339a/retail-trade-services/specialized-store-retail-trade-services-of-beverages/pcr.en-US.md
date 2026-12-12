---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-beverages
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized beverage-store counter retail of original sealed PET natural spring-water bottles

## 1. Scope and Applicability

This narrower methodology covers attended specialized beverage-store counter retail of original sealed PET bottles of unflavoured noncarbonated nonalcoholic natural spring water. Each dataset retains its actual homogeneous manufacturer/source/lot/region/capacity configuration g. It is incremental RETAIL service; the separately declared GOODS system has its own scope. Product evidence does not prove a particular store, batch, complete packaging BOM or provider. All normative obligations enter the supported tables below.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-beverages |
| classification_refs | CPC 3.0 62226; narrower; Specialized store retail trade services, of beverages |
| covered_products | Specialized beverage-store counter service for original sealed PET bottles of noncarbonated nonalcoholic natural spring water; brand/region/capacity are actual g parameters |
| excluded_products | Alcoholic/carbonated/flavoured or treated drinking-water routes; malt; non-PET/opened/cup/repacked sales; wholesale; online/delivered retail; mixed-assortment general stores |
| representative_product | evian everyday-range US500mL PET presentation is a limited commercial example, not a brand/region/size gate, measured fill/BOM/recycled fraction or LCI default |
| production_route | Supplier receiving; actual label/seal inspection; ambient dry shelf; attended specialized-store counter; customer collection; controlled returns, capture and carrier handoff |
| market_state | Whole original unopened noncarbonated, nonalcoholic PET bottle; actual label/temperature and measured net contents; no dry-matter or constant-mass claim |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized beverage-store counter retail of unopened PET natural spring-water bottles |
| How much | One final-valid original-bottle retail service |
| How well | Matched SKU/lot, intact seal, declared acceptable label/storage/transaction conditions; no safety certification implied |
| How long or cycle | Prospectively fixed service pool through cutoff, with later revision of original records |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized beverage-store counter retail service for one unopened PET natural spring-water bottle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual SKU and region; lot and still nonalcoholic water identity; original measured net contents and actual nominal capacity; complete bottle cap tamper ring label adhesive BOM; actual secondary packaging; physical specialized beverage-store counter channel; receiving and final acceptance gates; pool and cutoff; return physical state and original responsibility; source coverage; provider versions and unresolved identities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_bottle | Number of items | Item(s) | Original-bottle service count, actual nominal capacity mL, measured net liquid kg, complete packaging kg and actual carrier kg are independent. Neither 0.500 kg nor nominal volume converts service or waste. |
| normalization | all inventory rows |  |  | All final amounts use per reference flow, reference_flow, one final division by Q; raw ledgers are never predivided. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual unopened homogeneous original bottle at retail receiving gate |
| starting_condition_role | Custody origin; failed manufacture/inbound remains explicit |
| product_classification_scope | CPC 3.0 62226 narrower; group 244 bottled water; does not cover groups 241/242/243 or all of 244 |
| recursive_input_rule | Service is not recursive merchandise production; failed_bottle is an actual external Product input, not an excluded custody satellite |
| upstream_dataset_requirement | Verified homogeneous W_F/N_F manufacture at supplier dispatch plus independent F freight; successful S remains separate GOODS |
| disclosure | Named core and support inventory with fixed completion methods; all unverified identities, quantities, source packages and scientific review status disclosed |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | Require physical specialized beverage-store attended-counter purchase and customer collection of original unopened PET bottles of noncarbonated, nonalcoholic, unflavoured natural spring water. Verify actual source identity, regional release/label, no carbonation/alcohol/additives, lot and complete PET body/cap/tamper-ring/label/adhesive and secondary pack BOM; brand, country and nominal capacity may vary under separate g. Manufacturer evian500mL and general international FAQ are case evidence only; historical recycled-content percentages are not actual resin-chain or whole-package factors. Exclude other water treatment/product routes, alcohol/carbonation/flavour, malt, non-PET/cup/decant/refill/dispenser/restaurant routes, wholesale, online/delivery and mixed-assortment general stores. Independent destructive routine QA submits an original under qa_support and becomes F once; the lab owns actual specimen/carrier resources and treatment, with no duplicate local-waste dispatch. | un-cpc-62226; evian-500; evian-faq |
| class_scope | all inventory rows | Reusable class: original sealed PET bottles of unflavoured noncarbonated nonalcoholic natural spring water, ambient specialist physical-counter retail. Source treatment/release must demonstrate natural spring-water identity; capacity and resin recycled fraction are actual per-g evidence, never evian defaults. Existing beverage_state density/temperature and sample-representativeness methods remain mandatory. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer or pack size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean bag/can or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-62226; evian-500; evian-faq |
| route | all inventory rows | Ambient dry shelf route requires actual label/date, seal and full-period temperature records, clean cool dry storage away from chemicals/sun; no product chilling. Prove absence of all serving heating/cooling including purchased/nonrefrigerant heat, stationary combustion and refrigerant plant in direct/shared/landlord/leased/temporary/standby served spaces during open/closed/idle/maintenance intervals. Lighting, retail IT/security and named necessary support remain included. Route uses digital records/receipts, manual carrying and hand opening of secondary packs, no retail-added bags/labels or separate handling vehicles/tools; full-period absence evidence is required, presence is inapplicable rather than zero. Retail sale remains sealed; returned opened bottles are not resold or served. Discarded breached/recapped complete bottles and captured water use the specific cards below; complete-component collection and no unmeasured environmental loss are applicability gates. Unknown or actual missing components, extra chemicals, mixed debris, uncontained discharge or added equipment require exact physical extensions and aligned protocols before completeness. No alcohol evaporation, CO2 degassing or biological respiration model is invented for this admitted still-water route. Collect those already required ambient records under ambient_observation_method/cp_ambient, and bind their actual physical instrument under ambient_logger_method; liquid-density readings are not ambient history. | evian-500; evian-faq |
| responsibility | failed_bottle; service_out | RETAIL is incremental receiving-gate-to-final-counter-service including failed original manufacture and its separate inbound freight, actual reverse movements, waste and all supporting modules. Each original_ID has current one-hot responsibility S successful valid service, F terminal retail failure or routine QA sacrifice, T evidenced transferred continuing owner, O open pending. W_i is whole original water plus verified original packaging manufacture at supplier dispatch; I_i is separate dispatch-to-receiving freight. Homogeneous F originals use failed_bottle to expand sum(W_i for F) once; do not also insert W_F. S manufacture/inbound is excluded from RETAIL and may enter a separately named GOODS system once. T/O retains named source owner and open obligation. Revocation replaces the original S state even without return; financial-only refunds do not revoke acceptance. Source transfer is not a physical exchange. | ghg-product |
| custody_fate | failed_bottle; service_out | An externally retained original without final qualified acceptance is not service and not retailer waste. Record named recipient, physical state, custody and continuing W_i/I_i responsibility; supplier return requires actual recipient receipt and continuing owner. Retain actual physical events separately from S/F/T/O changes; internal transfer IDs cancel in rollup. Do not erase unaccepted external retention or allocate its background as fictitious retailer treatment. | ghg-product |
| original_bundle | failed_bottle | For each original supplier source, use mutually exclusive actual single-bottle raw vector W_i_x or an evidenced complete homogeneous factory bundle vector V_bundle_x. Bundle mode requires all n_bundle>0 actual same-SKU/lot/configuration bottle original_IDs, equal bottle manufacture scope, complete common carton/film BOM and signed supplier source-stage/denominator evidence; W_i_x=V_bundle_x/n_bundle for each listed original once. This fixed same-unit original-count subdivision conserves sum_i(W_i_x)=V_bundle_x; it is not net water mass allocation. If actual bottle vectors differ or provider vector combines unrelated operations, require actual supplier disaggregation and retain unknown remainder incomplete, never apply this equal-count branch. Supplier bottle-only vectors and separately measured actual secondary-package vectors must be disjoint source/stages before compatible aggregation; never add them to an already complete bundle. Original carton/film source IDs follow these same original assigned portions for F manufacture; actual later removal/dispatch is only physical custody/service waste, not new manufacture. Actual F inbound uses the same original parcel map with independent observed transport and mode-specific drivers, not manufacturing V as activity. Later S/F/T/O replaces original merchandise responsibility only, not historical reverse/support event owners. | ghg-product; evian-500 |
| modules | all inventory rows | RETAIL includes the core and the named support cards below. It requires building shell and fixed fittings, racks/counter, lighting and IT/security/payment/admin capital and operations, network/backend services, routine QA, actual inbound F freight, reverse and support freight, repairs and terminal assets. Apply capital_method, support_method, transport_method and complete_method with actual atomic source vectors and the fixed drivers below; absent modules require signed full-period evidence. Each support card fixes one actual measurable product or service and its native activity. Record every actual model/instance/provider separately under that identity; never add heterogeneous model vectors as one item. Unknown identities, quantities or package evidence remain explicit. A missing source or provider boundary cannot be replaced by money, zero or a generic expansion claim. | ghg-product |
| instrument_purpose | capture_vessel_support; balance_support; temperature_probe_support; density_vessel_support | The actual reusable collection vessel belongs to retail whenever it performs actual retail spill capture/holding, and its manufacture/maintenance/washing/freight/end-of-life follows capture_vessel_support. The balance, temperature probe and density vessel cards occur only for actual routine retail operation/QA use, supported by original job purpose/order and dated operating records. Dedicated incremental tools acquired only for this LCA study or independent method research are separately disclosed study resources, excluded from RETAIL; record their prospectively fixed purpose/source IDs, not a burden-driven retrospective label. For shared routine/study instruments subdivide actual reserved device-hours by the predeclared purpose ledger and all-beneficiary e/L lifecycle method; include routine/retail share once and disclose the disjoint study share. A routine operation also supplying LCA observations remains routine. Unknown purpose/mixed-use coverage is incomplete, not zero. Existing supplier/lab-owned tools already in a proved complete qa_support source are not new local assets. | ghg-product |
| waste_gate | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | Each carrier has measured actual state and signed matching receiver acceptance. Intact-bottle waste includes complete original packaging and water, never nominal capacity or pure PET. Opened-bottle waste is the actual complete original package recapped with measured residual water, including actual empty state; missing components are not presumed present. Liquid waste is separately captured unadulterated leaked/decanted original water in a weighed collection carrier, excluding collection-container tare. Liquid already retained in a bottle or removed by the complete cleaning package is not this card. Carton and film are separately dispatched actual original corrugated board and actual homogeneous polyethylene secondary shrink film; composition requires lot/BOM evidence. Unknown laminate or other material is not polyethylene. Full same-state treatment includes all contained components once; no separate contained-water elementary emission, PET credit or second component treatment. D is dispatch net kg; independently weighed pre-treatment receiver R and unique fully treated U are distinct. Rejection/partial treatment retains actual resources under treatment_activity, never a full success vector. | evian-500; evian-faq |
| beverage_state | all inventory rows | Use bottle_state_method and cp_bottle_state. Original contents reference mass m0_i is measured independently of current residual liquid. Nominal label volume never establishes actual net-fill mass; cap/label/tamper-ring mass is not bottle-body PET. Gross-minus-complete-empty-package weighing is the primary contents measurement using independent representative sacrificial originals of the same SKU/lot; retain gross/packaging endpoints and sample representativeness/uncertainty. Only where direct volume measurement is actually used, liquid_kg=V_L*rho_T with independently calibrated known-volume gravimetric density at the same actual temperature and representative dissolved-mineral matrix; never a default 1 kg/L. No freezing, carbonation or alcohol mixture is admitted. Whole-carrier direct net kg is not converted again. The directly measured m0_i belongs only to its actual sacrificed original_ID/sample_ID. It is not copied as an actual weighing for every unopened sold original. Any sampled lot estimate requires a predeclared random original-ID sampling frame, independent replicate original bottles, calibrated same-lot endpoints, observed spread/coverage, supplier receiving net-fill records and disclosed sampling/representativeness uncertainty; unresolved batch identity/coverage stays incomplete. Original manufacture remains on the evidenced homogeneous count/BOM supplier basis and does not invent a net-fill factor. Verify original body PET grade and actual recycled fraction from signed batch/resin-chain supplier declarations and lot traceability; cap/ring/label/adhesive have their own actual material declarations and independently weighed same-lot component masses. Calibrate balance/tare, retain all components and observed state, require component sum versus independently weighed complete empty package closure. Neither visual inspection, webpage percentage nor body-only recycled fraction proves whole-package recycled content or LCI. Missing material/lot/recycled-content evidence remains unverified, without either regional webpage percentage as a default. | evian-500; evian-faq |
| return_states | failed_bottle; service_out; opened_bottle_waste; liquid_waste | Opening or customer return alone never proves discard or F. Retain independent actual acceptance validity, custody, quarantine, condemnation and waste-export events. An acceptance revocation removes S even without movement; financial-only change leaves valid S. Still-valid S consumer takeback is a separately declared takeback purpose with actual source owner/event map, not a new F original manufacture. Actual historical service/reverse/QA support owner maps are frozen by original purpose and never rewritten by later S/F/T/O. A condemned original becomes F once even if its water and package later travel in separate carriers; every descendant links the same original_ID and does not acquire another W_i/I_i. Supplier returns and external retention have actual recipient/state and continuing source owner rather than fictional local waste. | ghg-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Original-bottle counter service | required | scope and route | Service and failed manufacture | Q |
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

###### Original unopened PET natural spring-water bottle at supplier dispatch, failed retail responsibility (`failed_bottle`)

One whole original manufacture background per F original, including verified complete original packaging. Inbound freight is independent. Not the service, current waste kg or a pure water ingredient.

- Selected flow: Original unopened PET natural spring-water bottle at supplier dispatch, failed retail responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: evian-500; evian-faq

#### Outputs

##### Product flows

###### Specialized beverage-store counter retail service for one unopened PET natural spring-water bottle (`service_out`)

Final-valid qualified original-bottle service; no claim to bottled-water production, nutritional function or dry mass.

- Selected flow: Specialized beverage-store counter retail service for one unopened PET natural spring-water bottle
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: un-cpc-62226

### Process: cleaning (`cleaning`)

#### Inputs

##### Product flows

###### Contract-reserved dry-shelf retail floor-cleaning service (`cleaning_in`)

One actual original contract-reserved floor-cleaning service in measured reserved m2. clean_method fixes the positive original booking denominator and all actual executed/failed/cancelled/unused stage resources; zero worked/completed area does not remove booking/travel/setup or other actual resources. Each original job/target record retains its own source vector and exact assigned scope; the method does not assert an existing complete provider.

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

###### Condemned unopened PET natural spring-water bottle with contained water, whole carrier (`intact_bottle_waste`)

Actual unopened sealed whole-bottle waste at dispatch, segregated from cartons. Receiver-confirmed whole-carrier treatment, actual state and quantities required.

- Selected flow: Condemned unopened PET natural spring-water bottle with contained water, whole carrier
- Flow property / unit: Mass / kg
- Amount rule: sum(D_bottle_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: evian-faq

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

###### Discarded complete opened PET natural spring-water bottle with measured residual water (`opened_bottle_waste`)

Actual complete original package recapped for collection with independently measured current residual liquid; includes an actually empty whole package only when measured. Do not use pure PET or nominal contents.

- Selected flow: Discarded complete opened PET natural spring-water bottle with measured residual water
- Flow property / unit: Mass / kg
- Amount rule: sum(D_opened_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: evian-500; evian-faq

###### Separately captured unadulterated original natural spring water for treatment (`liquid_waste`)

Actual separated water carrier, net of collection container tare; no bottle-retained liquid or liquid already contained in contracted cleaning output.

- Selected flow: Separately captured unadulterated original natural spring water for treatment
- Flow property / unit: Mass / kg
- Amount rule: sum(D_liquid_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: evian-500; evian-faq

###### Discarded original polyethylene secondary shrink film (`film_waste`)

Actual homogeneous polyethylene film, lot/BOM verified, weighed at observed state and dispatched separately from carton and complete bottles. Unknown multilayer composition is incomplete.

- Selected flow: Discarded original polyethylene secondary shrink film
- Flow property / unit: Mass / kg
- Amount rule: sum(D_film_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: evian-500; evian-faq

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

###### Complete reusable liquid collection vessel lifecycle service (`capture_vessel_support`)

One actual complete physical model/BOM asset measured as Item(s), with actual D_a/D_provider_a and measured reserved-device-hours e_a_h across all beneficiary reservations, use, holding and idle intervals. Apply capital_method and capital_activity including real maintenance, calibration, washing/effluent, repairs, replacements, asset freight and terminal treatment. Actual liquid/container tare and captured liquid are distinct; container manufacture and final container treatment are not liquid_waste. Store operating electricity remains electricity_in; independent lab-owned instruments stay inside qa_support and are excluded from this local asset source. No claim that a lifecycle provider already exists: actual component/source stages and complete native vector evidence are required.

- Selected flow: Complete reusable liquid collection vessel lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete calibrated retail mass balance lifecycle service (`balance_support`)

Conditional actual routine retail/QA use under instrument_purpose; proved method-only study use is separately disclosed and not a RETAIL exchange. One actual complete physical model/BOM asset measured as Item(s), with actual D_a/D_provider_a and measured reserved-device-hours e_a_h across all beneficiary reservations, use, holding and idle intervals. Apply capital_method and capital_activity including real maintenance, calibration, washing/effluent, repairs, replacements, asset freight and terminal treatment. Actual liquid/container tare and captured liquid are distinct; container manufacture and final container treatment are not liquid_waste. Store operating electricity remains electricity_in; independent lab-owned instruments stay inside qa_support and are excluded from this local asset source. No claim that a lifecycle provider already exists: actual component/source stages and complete native vector evidence are required.

- Selected flow: Complete calibrated retail mass balance lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete ambient temperature logger lifecycle service (`ambient_logger_support`)

The actual complete physical ambient logger used for full-period route observation, with model/BOM/native count and all-purpose device-hour ownership under ambient_logger_method. Its liquid-probe role is never assumed; proved integrated hardware is charged as one object only. Actual routine and prospectively separate study purpose follow instrument_purpose. Complete original lifecycle source evidence is required; no existing provider is invented.

- Selected flow: Complete ambient temperature logger lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ambient_asset`
- Sources: ghg-product

###### Complete calibrated liquid-temperature probe lifecycle service (`temperature_probe_support`)

If this is the same proved complete physical ambient logger, ambient_logger_method owns the one object and its physical interval once under ambient_logger_support; this card covers only an actually separate liquid probe, not a duplicate device. Conditional actual routine retail/QA use under instrument_purpose; proved method-only study use is separately disclosed and not a RETAIL exchange. One actual complete physical model/BOM asset measured as Item(s), with actual D_a/D_provider_a and measured reserved-device-hours e_a_h across all beneficiary reservations, use, holding and idle intervals. Apply capital_method and capital_activity including real maintenance, calibration, washing/effluent, repairs, replacements, asset freight and terminal treatment. Actual liquid/container tare and captured liquid are distinct; container manufacture and final container treatment are not liquid_waste. Store operating electricity remains electricity_in; independent lab-owned instruments stay inside qa_support and are excluded from this local asset source. No claim that a lifecycle provider already exists: actual component/source stages and complete native vector evidence are required.

- Selected flow: Complete calibrated liquid-temperature probe lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete calibrated known-volume density vessel lifecycle service (`density_vessel_support`)

Conditional actual routine retail/QA use under instrument_purpose; proved method-only study use is separately disclosed and not a RETAIL exchange. One actual complete physical model/BOM asset measured as Item(s), with actual D_a/D_provider_a and measured reserved-device-hours e_a_h across all beneficiary reservations, use, holding and idle intervals. Apply capital_method and capital_activity including real maintenance, calibration, washing/effluent, repairs, replacements, asset freight and terminal treatment. Actual liquid/container tare and captured liquid are distinct; container manufacture and final container treatment are not liquid_waste. Store operating electricity remains electricity_in; independent lab-owned instruments stay inside qa_support and are excluded from this local asset source. No claim that a lifecycle provider already exists: actual component/source stages and complete native vector evidence are required.

- Selected flow: Complete calibrated known-volume density vessel lifecycle service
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

###### Independent routine retail bottled-water laboratory inspection service (`qa_support`)

Actual independent routine retail bottled-water laboratory inspection service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified. One Item(s) is one unique originally submitted whole-bottle inspection contract job qa_job_ID, including jobs with no valid result or aborted execution. Repeat attempts belong to that same job and its actual stage vector, not another successful-inspection factor. support_activity fixes their full resource attribution.

- Selected flow: Independent routine retail bottled-water laboratory inspection service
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

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | Declare pool_ID and same-SKU/route/site configuration and cutoff prospectively. Include open, closed, idle, refused, quarantined, failed and zero-sale cohorts. Q=count(distinct original_ID with final valid qualified handover); repeated resales do not add another valid original. Q=0 remains unnormalizable. Late acceptance changes replace original pool/version numerator, denominator and fates, never charge another pool. No co-product credit or price allocation. | ghg-product |
| shared_method | electricity_in; cleaning_in | Use measured direct subdivision first: q_h=q_direct_h+q_shared*a_h. For electricity split disjoint actual lighting/facility fixed source by served-area*time and IT/counter active/idle source by reserved-device-seconds across all beneficiaries including failures and unused reservations. For each lighting/fixed source d_h=served_m2_h*served_h_h; for each IT/counter source d_h=reserved_device_seconds_h; a_h=d_h/all_driver with all_driver=sum_all(d_h)>0 known. Keep source units separate and reconcile complete subpools to parent. Subtract a submeter only from a parent that includes it. For cleaning use only clean_method original frozen contract-reserved floor-area map and direct/positive-shared/exact-assigned branches; worked/completed area is independent outcome QA, never a share or denominator. Known fractions are not renormalized around unknown beneficiaries. | ghg-product |
| capital_method | all inventory rows | For each asset a and one actual model/BOM, D_a is actual complete installed reference area m2 for building shell or actual complete device count Item(s) for other asset cards, not an exposure. Provider B_a_x per D_provider_a gives V_a_x=(D_a/D_provider_a)*B_a_x with identical native reference unit; if provider already supplies this complete actual instance raw V_a_x, retain V_a_x. Record D_provider_a separately from D_a. f_a_h=e_a_h/L_a with measured reserved m2*h for shell/shelf/counter and reserved device*h for lighting/checkout/camera/admin device, across every beneficiary and period including idle. Positive shared exposure denominator must be complete known finite and same-unit. The inventory card activity is D_a*f_a_h/Q and provider unit vector is V_a_x/D_a, so expansion is f_a_h*V_a_x/Q once, never D_a twice. Each lifecycle service contains the actual complete object manufacture/installation, its real maintenance/replacements, asset freight and terminal collection/treatment; all original constituent models/stages, original units/denominators and signed complete-package evidence are mandatory. Exclude store electricity, network/payment/admin/capture/storage operations, floor-cleaning package and merchandise/waste carriers. If evidence is not yet complete do not assert the lifecycle provider exists or set missing stages zero: retain named card unverified and assemble its disjoint actual source vectors with complete_method. At retirement f_final_a_h=e_actual_a_h/all_history_e where all_history_e=sum every historical beneficiary measured exposure. Every lifetime/vector revision replaces EVERY old record: delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a. Preserve unexplained residual as incomplete, never retirement-period allocation. Fix exposure_area_basis_ID separately per asset: building_support uses actual serviced interior horizontal floor within inner wall faces, excluding structural-column/void/stairwell polygons but including floor under racks/counter; shelf_support uses the sum of actual usable horizontal shelf surfaces over individually identified physical levels, excluding upright/void portions, never floor footprint or vertical front; counter_support uses actual horizontal service working surfaces, excluding vertical fascia, floor and voids, with every eligible separate worktop identified. Survey each actual surface polygon in metres using a calibrated distance instrument, record surface_ID/level_ID, vertices, excluded voids, date and uncertainty; surface_area_m2 is outer polygon area minus measured excluded polygon areas. Sum actual surfaces rather than multiplying an unverified nominal level count. Measured e_a_h=sum(reserved_area_m2_h*reserved_interval_h) from the evidenced time-stamped surface-cell reservation ledger for every original beneficiary, including unused/idle reservations; cell/time partitions may not overlap, and unexplained shared/unassigned coverage is incomplete, never assigned by an arbitrary front/floor/level choice. Expected L_a is the same asset-specific geometric basis integrated over the evidenced complete expected lifetime all-beneficiary reservation history; final all_history_e integrates the same basis over every actual historical beneficiary/interval. Keep geometry revisions and replace all affected lifetime records with capital_method. Exposure area is distinct from provider-reference D_a, and never supplies an additional D_a multiplier. The four named local collection/measurement assets use e_a_h=reserved_instrument_h, actual device-hours from complete nonoverlapping instrument reservation histories including idle/holding; L_a and final all_history_e have that identical same-device-hour basis. Their full lifecycle source owns actual calibration, vessel washing/water/effluent, maintenance and terminal material fates, with original source-stage deduplication against cleaning_in and qa_support. Washing already inside this asset lifecycle is not added as another cleaning source. Scale/probe electrical operation is in the measured electricity source; its lifecycle manufacture/replacements are here. For a physical object also performing ambient observation, ambient_logger_method controls its unique physical device-time/channel/served-union exposure before this f and vector expansion; cp_capital and cp_ambient_asset read the same asset_ID/source records, never separate whole-object vectors or added generic instrument-hours. A proved integrated ambient/liquid object belongs to ambient_logger_support only; temperature_probe_support then has no second D_a activity for that object. | ghg-product |
| support_method | all inventory rows | For actual shared payment/admin event use measured line-processing seconds/total all-line seconds; failures remain in source. Network unique connection intervals allocate actual source-hours by reserved endpoint-connection-seconds across all beneficiaries. Separate security capture uses actual provider-unit activity n and per-original vector B/D with frozen disjoint field-of-view m2*time map including empty reserved zones. Subsequent storage uses measured byte*time across all retained packets, preserving each original capture map; never reallocate capture manufacture from later storage. Use bytes and seconds with explicit decimal GB=10^9 bytes or GiB=2^30 bytes. Routine QA resources follow measured direct source amounts or same-event measured processing time; scientific method-development research must be prospectively separate. Any incompatible provider stage or missing actual n/D/map is incomplete, not a modeller-selected alternative driver. | ghg-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_bottle; service_out | Measured source ledger | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; W_i; I_i; supplier_source_ID; bundle_ID; bundle_original_IDs; n_bundle; V_bundle_x; W_i_x; original_source_mode; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID | Trace each original and every real custody event at receiving/counter/supplier/internal gates; inspect label, batch, seal, dates and actual recipient, retain gross physical counts and acceptance status separately. Calibrated original net-fill/whole-carrier measurements and supplier BOM/vector evidence are independent; nominal capacity is not observed contents or carrier mass. Quarantined remains stock; routine destructive QA original becomes F once with measured sample fate. Record positive, proved-zero or unknown N_F_status from the complete original-ID/current-responsibility ledger at the same pool/cutoff/version; link the actual exhaustive zero-failure proof by zero_failure_evidence_ID. A missing record or unresolved responsibility never proves zero. | count; kg; ratio | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_bottle_state | retail | failed_bottle; service_out | Independent contents and packaging measurements | original_ID; sample_ID; SKU; region; lot; state; label_volume_mL; gross_original_kg; complete_empty_package_kg; m0_i; V_L; density_gross_kg; density_tare_kg; calibrated_volume_L; temperature_C; rho_T; liquid_kg; contents_mode; package_BOM; uncertainty; receiver_ID; pool_ID; version; sampling_frame_ID; sampled_original_IDs; replicate_sample_IDs; sample_spread; sample_coverage; supplier_net_fill_record_ID; sampling_uncertainty; component_ID; component_material; component_net_kg; supplier_batch_material_declaration_ID; resin_grade; actual_recycled_fraction; recycled_fraction_basis; supplier_chain_receipt_ID; component_sum_kg; independently_weighed_empty_package_kg | Independently weigh representative sacrificial same-lot originals, gross then complete emptied packaging including cap/ring/label; use separate actual samples and their QA fates. If actual volume mode is used, calibrate known vessel volume and balance, equilibrate measured temperature, weigh same-matrix aliquot gross/tare, retain repeats, cleaning/contamination blanks and traceability; rho_T=(density_gross_kg-density_tare_kg)/calibrated_volume_L. Do not infer density from nominal fill or reuse consumed sample. Obtain actual supplier batch/component declarations with resin-grade, recycled-fraction basis and chain records; independently separate and weigh complete same-lot bottle body, closure, tamper ring, label and adhesive when feasible under documented material recovery, without deleting irrecoverable residue. Reconcile component_sum_kg to independently_weighed_empty_package_kg; unresolved recovery/material evidence blocks complete BOM. | count; kg; L; mL; kg/L; degrees C; dimensionless ratio | Each lot/state and measurement event | Original receiving sample and all revisions | Same actual SKU/lot/state | per reference flow | Calibration; independent original endpoints; same-matrix density and uncertainty; original sample fate |
| cp_ambient | retail | service_out; failed_bottle | Full-period ambient observations | logger_ID; ambient_asset_ID; model; serial_ID; channel_ID; zone_ID; monitored_source_portion_IDs; interval_ID; timestamp_UTC; raw_clock_timestamp; clock_offset_s; clock_calibration_ID; temperature_C; sensor_calibration_ID; calibration_uncertainty_C; placement_validation_ID; configured_interval_s; observed_interval_s; cadence_qualification_ID; expected_timestamp; actual_timestamp; gap_start; gap_end; missing_record_ID; coverage_start; coverage_end; actual_label_condition_source_ID; actual_label_condition_text; lot; condition_assessment; excursion_ID; affected_original_IDs; pool_ID; version | Use cp_ambient for the already required full-period ambient temperature observations at actual receipt/storage/counter/held-carrier zones and every open/closed/idle/maintenance interval. Record original UTC/raw-clock timestamps, observed temperature, actual sensor/logger/channel/zone and original goods locations; retain clock offset and calibration uncertainty. Configure the actual native logging interval before the pool under cadence_qualification_ID using actual label/lot condition evidence and site thermal-response/placement validation, with recorded configured_interval_s, no invented numerical default or household-care phrase treated as a safety threshold. Compare every expected timestamp to actual timestamps over the entire coverage_start/coverage_end: record gaps and excursions with affected original_IDs; missing intervals or inadequate cadence/placement qualification are incomplete, never filled by nominal temperature, interpolation or zero. Compare actual observations plus uncertainty with the exact actual_label_condition_source_ID/text and retain unresolved applicability. Liquid-density temperature in cp_bottle_state is a separate liquid measurement, not an ambient observation. Link actual observation instruments to ambient_logger_method and instrument_purpose; an unspecified probe BOM or power-logger record does not prove environmental coverage. | degrees C; timestamp; s; dimensionless condition status | Each configured native observation and every gap/excursion/clock correction | Entire pool, all open/closed/idle/maintenance intervals and original locations | Every actual served receipt/storage/counter/held-carrier zone | per reference flow | Original logger files; zone/lot trace; actual condition source; calibrated clock/sensor; cadence/placement/gap reconciliation |
| cp_power | retail | electricity_in | Measured source ledger | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; reset_offset_kWh; replacement_meter_ID; interval_start; interval_end; mean_W; delta_seconds; q_direct_h; q_shared; a_h; d_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version | Read calibrated register initial/final values at actual boundary and every reset/replacement; q=closing_kWh-opening_kWh+reset_offset_kWh uses documented actual rollover/reset corrections and separate replacement-meter intervals. In logger mode record actual mean_W and interval_start/interval_end with delta_seconds and integrate once. Cover all open/closed/idle intervals; calibrate clocks/meters; map nonoverlapping active/idle/fixed sources and all beneficiaries under shared_method. Signed circuits and full-period absence evidence cover route. | kWh; W; s; m2; h; ratio; MJ | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_clean | cleaning | cleaning_in | Original contract and actual stage resource ledger | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; clean_unassigned_job_x; clean_exact_h_raw_x; B_clean_h_x; q_clean_job_h; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_quantity; assigned_unit; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; liquid_to_cleaning_kg; carrier_ID; capture_ID; original_ID; source_portion_ID | At actual booking survey original floor surface polygons in metres with calibrated geometry and freeze their measured positive reserved m2, clean_job_ID/pass_ID, original_contract_ID, reservation_freeze_ID and the independently signed complete disjoint all-beneficiary reserved_surface_map_ID. Reconcile all direct/shared reservations to R_clean_job_m2; include failed/cancelled/unused reservations. At every cleaning_attempt_ID/executed_stage record actual resource/source IDs, native measured activities, vector exchange units, original B/D, job_status and scope before one normalization; obtain actual register/weighing/source-provider records for formulation/water/tools/laundry and actual route/stage/lifetime evidence for freight/treatment/capital under their fixed methods. Keep booking/travel/setup/abort/cancellation resources even with no worked/completed area. Independently survey worked_surface_m2/completed_surface_m2 as outcome QA, never the native denominator. Inspect actual assigned quantity/unit/layer/owner/pool/version proof before skipping an applied layer; separate already-final-h raw sources from unassigned original-job sources and reconcile their sum to B_clean_job_x under clean_method. Inspect complete actual signed package and exact source-stage overlap against store power, the four named local instruments, independent laboratory sources and separately dispatched waste carriers. Link original liquid_to_cleaning_kg, carrier_ID/capture_ID/original_ID/source_portion_ID to cp_carrier_state without remeasuring or repeating the liquid dispatch. Invoice or completion certificate alone does not establish original resource-vector coverage. | reserved/worked/completed area m2 (independent quantities); geometry m; liquid kg; duration h/s; dimensionless shares; actual source activity/reference units and each vector exchange property/unit | Every original booking, reservation, actual attempt/stage, failure/abort/cancellation and revision | Whole original job and all beneficiary reservation/resource history plus late corrections | Actual store floor and complete original contracted cleaning-provider boundary | per reference flow | Calibrated geometry/source measurements; original signed job/reservation map; all-stage B/D and assigned-scope proof; vector conservation and exact overlap IDs |
| cp_waste | waste | intact_bottle_waste; carton_waste; opened_bottle_waste; liquid_waste; film_waste | Measured source ledger | intake_carrier_kg; actual_stage_residence_s; treatment_source_mode; n_j; B_j; D_j; measured_consignment_activity; all_source_consignment_activity; independent_same_state_receiver_intake_g; all_consignment_same_state_receiver_intake; original_owner_carrier_reference_kg; all_original_carrier_reference_kg; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; film_ID; film_opening; film_received; film_returned; film_internal_in; film_customer_handover; film_supplier_return; film_internal_out; film_dispatch; film_sample; film_confirmed_missing; film_state_change; film_observed_close; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_opened_target; D_liquid_target; D_film_target; D_bottle_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; carrier_stage_driver; all_consignment_carrier_stage_driver; owner_stage_driver; all_carrier_owner_stage_driver; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | Calibrated dispatch gross/tare per consignment, independent pre-treatment receiver net intake and final completed-treatment evidence; preserve all real dispatch/return movements and same-state unique U separately. Independently weigh opening/closing, same retained portions for event-free state changes, real sample exits and recipient fates. No closure-derived mass adjustment. Collect the same identified retained-portion independent gross/tare/net start/end kg, timestamps, event-free evidence and scale/clock calibration links under retained_state_change_method; cp_waste/cp_carrier_state are views of those same original pair IDs, not repeated measurements. | kg; s; kg*s; count; dimensionless ratio; provider original resource units for n_j and matching B_j/D_j exchange and reference units; timestamp; h | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_carrier_state | waste | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | Carrier-state mass ledger | carrier_ID; original_ID; event_ID; state_ID; source_portion_ID; capture_ID; liquid_opening_kg; liquid_captured_kg; liquid_returned_kg; liquid_internal_in_kg; liquid_dispatch_kg; liquid_to_cleaning_kg; liquid_internal_out_kg; liquid_sample_kg; liquid_confirmed_missing_kg; liquid_state_change_kg; liquid_observed_close_kg; bottle_liquid_retained_kg; bottle_package_kg; captured_net_kg; capture_gross_kg; capture_tare_kg; source_owner_ID; physical_custody_ID; owner_purpose; pool_ID; version; Q; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | Trace actual separate water capture and every same-original state/transfer; weigh capture gross/tare on calibrated balance, actual complete package/residual water separately and held liquid opening/closing. liquid_to_cleaning_kg enters only a verified complete cleaning source and is not liquid_waste dispatch. State change comes from event-free paired weighing of the same retained portions with actual additions/removals/samples excluded, not closure. All original owner and custody maps remain distinct; no uncaptured loss may be silently zeroed. Collect the same identified retained-portion independent gross/tare/net start/end kg, timestamps, event-free evidence and scale/clock calibration links under retained_state_change_method; cp_waste/cp_carrier_state are views of those same original pair IDs, not repeated measurements. | kg; count; ratio; timestamp; h; s | Every actual movement/state and cutoff revision | Whole original history | Actual custody and carrier gates | per reference flow | Raw paired endpoints; source map; signed receiver/stage scope |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; capture_vessel_support; balance_support; temperature_probe_support; density_vessel_support | Measured source ledger | mode; core_raw_x; z_m_x; D_m; external_raw_m_x; exchange_identity; exchange_property; exchange_unit; original_module_pool; original_module_version; overlap_stage; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; asset_class; reserved_instrument_h; instrument_reservation_ID; calibration_event_ID; maintenance_source_ID; prospectively_declared_purpose_ID; original_order_ID; purpose_declaration_date; routine_job_ID; study_source_ID; routine_reserved_h; study_reserved_h | Record actual installed complete instance, original area/count, original provider reference D_provider_a and complete source vector units; measure every beneficiary exposure and retain all historical versions. Read signed full lifecycle scope/BOM, original maintenance/replacement/freight/terminal records and package exclusions; no catalogue material proxy. Survey actual shell floor, individual shelf-level horizontal surfaces and counter working surfaces in metres with calibrated geometry; retain nonoverlapping cell/time reservations and same-basis expected/actual lifetime histories. For capture_vessel_support, balance_support, temperature_probe_support and density_vessel_support, measure actual instance reservation start/end clock records and reserve all holding/use/idle device-hours; instrument_reservation_ID partitions all beneficiaries once, reserved_instrument_h=e_a_h. Independently identify complete object/model/BOM and recorded maintenance/calibration/wash source stages, original units and provider denominator; a liquid-tare record is not lifecycle evidence. Inspect actual routine/study purpose and original dated order/job records under instrument_purpose before classifying instrument resources; routine_reserved_h and study_reserved_h are disjoint measured reservations across all purposes. | m2; Item(s); m2*h; device*h; ratio; m | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_ambient_asset | support | ambient_logger_support; temperature_probe_support | Physical ambient-instrument lifecycle ledger | asset_ID; ambient_asset_owning_row; model; serial_ID; BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; interval_ID; physical_interval_start; physical_interval_end; delta_device_h; channel_ID; purpose_ID; c_ambient_i; c_liquid_h_i; c_other_h_i; all_channel_capacity_i; channel_capacity_unit; channel_reservation_ID; channel_owner_ID; served_union_polygon_ID; beneficiary_polygon_ID; surveyed_polygon_vertices_m; union_area_h_i; all_union_area_i; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; integrated_device_proof_ID; stage_ID; overlap_source_ID; prospectively_declared_purpose_ID; purpose_declaration_date; owner_ID; pool_ID; version; Q | For each actual physical logger, use one complete actual object/model/BOM/native count D_a and capital_method manufacture/calibration/maintenance/replacement/freight/end-of-life vector, including actual sensors/memory/power components. Store operating electricity remains separately metered. A distinct liquid-density probe retains temperature_probe_support; the ambient logger is not presumed to be that probe. Only actual integrated_device_proof_ID with identical physical asset_ID/model/BOM, separate channel/observation records and complete coverage permits one object to serve both roles; then ambient_asset_owning_row=ambient_logger_support owns that ONE whole object vector and temperature_probe_support has no second whole-device acquisition. Use each unique physical interval delta_device_h=(physical_interval_end-physical_interval_start)/3600 once, including reserved idle intervals. Before beneficiary attribution partition actual same-unit reserved physical channel capacity: all_channel_capacity_i=c_ambient_i+sum_h(c_liquid_h_i+c_other_h_i)>0 over complete actual channel_ID/reservation/owner records, including unused/failed reservations; never infer capacity or renormalize missing roles. Within the ambient role survey the actual horizontal served-zone polygons in metres, form the geographic union once and partition it into complete disjoint beneficiary polygons including empty reservations: all_union_area_i=sum_all_h(union_area_h_i)>0. Overlapping sensor/temperature/RH zones and repeated channels never multiply this union. e_a_h=sum_i(delta_device_h*((c_ambient_i/all_channel_capacity_i)*(union_area_h_i/all_union_area_i)+(c_liquid_h_i+c_other_h_i)/all_channel_capacity_i)). Thus sum_all_h(e_interval_a_h)=delta_device_h, not one whole device-hour per channel. In an evidenced sole-owner interval assign that actual device interval directly and do not evaluate an absent shared-area ratio; with no ambient role omit its term before evaluation. Unknown shared role/area coverage is incomplete. L_a is expected TOTAL physical device-hours over the complete all-purpose lifetime using this same original device-time partition; final all_history_e=sum_all_h(e_actual_a_h) over all actual intervals and beneficiaries. Apply every capital_method f=e/L and final f=e_actual/all_history_e replacement to all old records, never restarting a lifecycle or adding a retirement residual. Apply prospective routine-versus-study purpose rules from instrument_purpose; a routine ambient device is included, a proved additional method-only study source is separately disclosed, never retrospectively relabelled. | Item(s); device*h; h; s; m; m2; actual reserved channel-capacity count; dimensionless ratio; native lifecycle vector exchange units | Every actual device/channel/zone reservation interval and lifecycle revision | Complete all-purpose expected and actual device lifetime | Actual complete physical instrument and every served beneficiary | per reference flow | BOM/identity/nativeD; calibrated interval/geometry/channel records; integrated-object proof; complete all-history replacement and no duplicate source stages |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | Measured source ledger | source_ID; d_h; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | Measure real unique network intervals, basket/admin event line seconds, image frames, frozen FOV map, bytes*time and independent routine inspection events. Retain direct/shared mode, all beneficiaries, original n/B/D and source-stage exclusions. Count unique originally submitted whole-bottle qa_job_ID jobs, not completed valid-result tests. Retain qa_attempt_ID, every actual executed stage, cancellation/failed/no-result status, original one-hot job owner, actual stage activities/units and complete job reference vector. Measure whole-bottle sample handoff and all actual lab specimen/carrier fates. Actual lab resources, specimen handling, laboratory capital, freight and sample treatment remain in the observed job vector; original sacrificed bottle W/I remains failed_bottle and F freight, not repeated in the lab vector. Record capture_n/capture_provider_D as same-unit actual frames and verify separate CPE/router and NVR/media contract/BOM ownership, retaining remote-provider capital/energy coverage. No site safety or standard-conformity claim. | h; s; Item(s); bytes; GB*h; m2*s; ratio | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | Measured source ledger | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; all_alpha_s_c; beta_c_e; gamma_e_h; o_c_h; event_mode_driver; all_consignment_event_mode_driver; owner_mode_driver; all_event_owner_mode_driver; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q | Measure actual complete loaded/empty/powered-idle stages and provider activity in native units; freeze consignment/event/owner maps before event service. Preserve actual assigned quantity in SOURCE, CONSIGNMENT and FINAL_OWNER modes with exact pool/version and skipped-layer evidence; original IDs and all denominator histories remain auditable. Collect actual route distances from segment logs/telematics, independent payload net mass or verified occupied-volume measurements, frozen dispatch reservation records and engine-on stationary start/end clocks; build the same mode-specific source/consignment/event/owner partitions in transport_activity, retaining every failed/unused reservation. | kg; m3; km; h; s; kg*km; m3*km; kg*h; m3*h; t*km; vehicle*km; vehicle*h; dimensionless ratio; provider original activity units for n_s and matching B_s/D_s exchange and reference units | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID); output=Q/Q=1 Item(s), with SKU/quality gates satisfied. Do not subtract revoked acceptance again. | original_ID; final_valid; pool_ID; version; Q | 1 Item(s); service_out |  |
| goods_method | failed_bottle | N_F=count(distinct original_ID whose current responsibility is F); failed_bottle=N_F/Q. Only when N_F>0 construct the homogeneous per-original manufacture background W_F/N_F using actual supplier original counts/BOM/reference vector, then expand once. If complete original-ID and current-responsibility evidence proves N_F=0, failed_bottle does not occur and W_F/N_F is not evaluated; retain N_F_status, zero_failure_evidence_ID and the complete original-ID/responsibility ledger for that pool/cutoff/version. Unknown or incomplete failure status is not zero and blocks this absence branch. F inbound I_F is independently restored by transport_method. Preserve physical goods-only count balance predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing. gross_customer_handovers counts unique(original_ID,event_ID), accepted or never accepted. residual=observed_close-predicted_close: positive is unexplained excess and negative unexplained shortage; do not add residual to observed close. Quarantine is still goods. Condemnation moves goods into held waste once; later dispatch never subtracts goods again. | original_ID; event_ID; responsibility; W_F; supplier_source_ID; bundle_ID; bundle_original_IDs; n_bundle; V_bundle_x; W_i_x; original_source_mode; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID | N_F/Q; independent goods count residual | ghg-product |
| bottle_state_method | failed_bottle; service_out | Direct contents mode m0_i=gross_original_kg-complete_empty_package_kg on independently sacrificed representative same-lot originals; retain distinct original_ID/sample_ID and actual QA fate. Alternative actual-volume mode liquid_kg=V_L*rho_T; rho_T=(density_gross_kg-density_tare_kg)/calibrated_volume_L at measured temperature_C and matching dissolved-mineral matrix, mutually exclusive for that quantity. Actual nominal label_volume_mL is descriptive, not measured V_L or m0_i. Complete original supplier manufacturing vector follows unique original count and actual full BOM, never net water kg as whole-package manufacturing. Current liquid/whole carrier states remain separately weighed QA and do not change original W_i. | original_ID; sample_ID; gross_original_kg; complete_empty_package_kg; m0_i; V_L; density_gross_kg; density_tare_kg; calibrated_volume_L; temperature_C; rho_T; liquid_kg; contents_mode; package_BOM; label_volume_mL; sampling_frame_ID; sampled_original_IDs; replicate_sample_IDs; sample_spread; sample_coverage; supplier_net_fill_record_ID; sampling_uncertainty | Independent original contents kg and actual same-state liquid kg; no service-count conversion | evian-500; evian-faq |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h); electricity_in=3.6*E_h/Q MJ where raw q is kWh. Power-logger mode q=sum(mean_W*delta_seconds)/3600000 kWh; interval kWh meter mode uses calibrated closing_kWh-opening_kWh+reset_offset_kWh with documented actual reset/replacement intervals, never both. Do not integrate an already integrated interval again. | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; reset_offset_kWh; replacement_meter_ID; interval_start; interval_end; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | Each actual original contract clean_job_ID/pass_ID fixes D_clean_job_m2=R_clean_job_m2>0, the actual measured original floor surface area frozen at booking, with original contract, surveyed surface polygons and complete disjoint beneficiary map. It is not successful worked/completed area. B_clean_job_x=sum(clean_stage_raw_x) retains every actual original job stage, including reservation/booking/travel/setup, operation, repeated/failed attempts, cancellation and unused reservation resources; an abort with worked_surface_m2=completed_surface_m2=0 never deletes an actual stage or uses a successful-job factor. Keep each original source activity, vector exchange unit and native provider denominator independent before compatible raw sums. The complete original job map obeys R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2 with direct/shared reservation sets disjoint. Actual exact h-assigned reserved area has priority; if no shared area is present q_clean_job_h=R_clean_direct_h_m2 and no nonexistent shared ratio is evaluated. Only with R_clean_shared_m2>0 require complete known finite positive R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2 for the same original job, including every failed/cancelled/unused reservation; then q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2. Exact assigned records start their ACTUAL assigned_quantity in the matching assigned_unit/source extent/original owner/pool/version, never the whole source with a factor omitted; preserve assigned_layer_proof_ID and unknown coverage as incomplete. For source stages not already assigned to final h, clean_unassigned_job_x is their compatible actual original-job raw sum. clean_exact_h_raw_x is the disjoint actual raw quantity already assigned to exact h/original-pool/version, retained without another reserved-area share. B_clean_job_x=clean_unassigned_job_x+sum_all_h(clean_exact_h_raw_x), and B_clean_h_x=(q_clean_job_h/D_clean_job_m2)*clean_unassigned_job_x+clean_exact_h_raw_x, conserving sum_all_h(B_clean_h_x)=B_clean_job_x. If no stage is already final-owner assigned this reduces to q_clean_job_h*B_clean_job_x/D_clean_job_m2. R_clean_h_m2=sum_job(q_clean_job_h); cleaning_in=R_clean_h_m2/Q m2. Retain original job/target provider records: for q_clean_job_h>0 its actual assembled vector per reserved m2 is B_clean_h_x/q_clean_job_h, so expansion is B_clean_h_x/Q once. A proved zero q with zero attributed resources omits that record without 0/0; zero q with actual attributed resources is an inconsistent map requiring repair, never resource deletion or invented area. Worked/completed area is independent outcome QA only. The evidenced actual complete cleaning package contains its real formulation, water, tools, laundry, cleaning-carrier waste/effluent, staff/equipment freight, capital and terminal stages; contract price is not LCI. Actual transport/treatment/capital first forms each original-job source under transport_activity/treatment_activity/capital_method, stopping at the original job before the cleaning beneficiary map; existing exact final-h assignments are preserved only in clean_exact_h_raw_x, never multiplied by a second target share. Exclude identical store electricity, capture-vessel/balance/temperature-probe/density-vessel lifecycle and their already-contained maintenance/washing, independent laboratory sources and separately recorded cp_waste carrier treatment by exact source/event/asset/stage. Original water explicitly transferred as liquid_to_cleaning_kg remains in its verified actual complete cleaning carrier and treatment, not another liquid_waste dispatch; contained formulation/water/effluent and all overlaps are counted once. Unknown package coverage or missing native B/D remains unverified, not a fabricated provider or zero. | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; clean_unassigned_job_x; clean_exact_h_raw_x; B_clean_h_x; q_clean_job_h; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_quantity; assigned_unit; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; liquid_to_cleaning_kg; carrier_ID; capture_ID; original_ID; source_portion_ID | R_clean_h_m2/Q m2; B_clean_h_x/Q | ghg-product |
| waste_method | intact_bottle_waste; carton_waste; opened_bottle_waste; liquid_waste; film_waste | For each disjoint carrier state g, D_g_target is the actual measured target-only dispatch net kg, or D_g_consignment*m_g_target/all_m_g with independently measured complete same-state source masses all_m_g=sum_all(m_g_source)>0; an already target/pool/version-attributed provider amount is its actual assigned D_g_target, never the whole consignment. No repeated source factor. Set g=bottle, carton, opened, liquid, film for D_bottle_target, D_carton_target, D_opened_target, D_liquid_target, D_film_target respectively. output=sum(D_g_target)/Q kg; retain independently measured receiver R_g and its current same-state source map separately, never infer R from D. Held predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg; residual=observed_close_held-predicted_close, positive excess/negative shortage. Never derive state change from residual or infer emissions from wet mass loss. U_g is unique same-state receiver intake net kg finally completely treated, traced to consignment/attempt/return/source, never D by assumption. Use provider U_g/D_provider vector for complete treatment once; actual rejected/partial treatment has actual activity/vector with no full treatment claim. No-movement status edits replace records. Derive only the matching measured state-change fields through retained_state_change_method, not residual closure. | D_g_target; D_opened_target; D_liquid_target; D_film_target; D_bottle_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | dispatch kg/Q; independent receiver and held-stock QA |  |
| carrier_state_method | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | captured_net_kg=capture_gross_kg-capture_tare_kg. For independently measured held separate water, liquid_predicted_close=liquid_opening_kg+liquid_captured_kg+liquid_returned_kg+liquid_internal_in_kg-liquid_dispatch_kg-liquid_to_cleaning_kg-liquid_internal_out_kg-liquid_sample_kg-liquid_confirmed_missing_kg+liquid_state_change_kg. liquid_residual=liquid_observed_close_kg-liquid_predicted_close; positive excess and negative shortage remain investigated. Actual liquid_dispatch_kg is measured dispatch, never predicted closing or nominal fill. Same original water is either bottle_liquid_retained_kg, separately captured stock/export, actual lab sample fate, actual external custody/consumer fate, verified cleaning-package carrier or independently confirmed missing state, never concurrent duplicate states. Intermediate opening/decant/capture changes state, not original manufacture responsibility. Count each original and physical event once; original W_i follows whole-source S/F/T/O once, not descendant liquid/package mass shares. Each actual original carrier is reconciled by independent observed endpoints, no stock closure creates an emission or supply. A missing component, uncontained liquid or unresolved residual blocks completeness. Derive only the matching measured state-change fields through retained_state_change_method, not residual closure. | carrier_ID; original_ID; event_ID; state_ID; source_portion_ID; capture_ID; liquid_opening_kg; liquid_captured_kg; liquid_returned_kg; liquid_internal_in_kg; liquid_dispatch_kg; liquid_to_cleaning_kg; liquid_internal_out_kg; liquid_sample_kg; liquid_confirmed_missing_kg; liquid_state_change_kg; liquid_observed_close_kg; bottle_liquid_retained_kg; bottle_package_kg; captured_net_kg; capture_gross_kg; capture_tare_kg; source_owner_ID; physical_custody_ID; owner_purpose; pool_ID; version; Q; cp_carrier_state; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | captured_net_kg; independent carrier stocks and signed residual |  |
| retained_state_change_method | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | Read the same paired source records through cp_waste and cp_carrier_state, without another measurement or inventory input. Before each event-free interval freeze paired_portion_set_ID/retained_portion_IDs and paired_carrier_class, linking original_ID/source_portion_ID/carrier_ID and exact physical state. Independently weigh start and end gross/tare/net on the identified calibrated balance; record both endpoint timestamps, scale and clock calibration links, and event_free_evidence_ID proving no additions/removals/returns/sampling/treatment during that interval. A destructively consumed sample cannot be its own retained endpoint. paired_start_net_kg=paired_start_gross_kg-paired_start_tare_kg; paired_end_net_kg=paired_end_gross_kg-paired_end_tare_kg; delta_retained_kg=paired_end_net_kg-paired_start_net_kg. Sum disjoint matching retained-portion intervals once into independently_measured_state_change_kg for the actual held-carrier view, liquid_state_change_kg for separate held water, carton_state_change or film_state_change for those source classes. These are named views of the same original paired record, never quantities to add again across nested QA balances. Actual transfers/samples are recorded in their event ledgers outside the event-free pair and are not subtracted from its measured delta again. Missing endpoints/identity/no-event proof is incomplete; never solve delta from stock residual, infer environmental water/emissions from it or alter frozen original manufacture reference quantities. | paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID; independently_measured_state_change_kg; liquid_state_change_kg; carton_state_change; film_state_change | delta_retained_kg; independently_measured_state_change_kg; liquid_state_change_kg; carton_state_change; film_state_change |  |
| ambient_observation_method | service_out; failed_bottle | Use cp_ambient for the already required full-period ambient temperature observations at actual receipt/storage/counter/held-carrier zones and every open/closed/idle/maintenance interval. Record original UTC/raw-clock timestamps, observed temperature, actual sensor/logger/channel/zone and original goods locations; retain clock offset and calibration uncertainty. Configure the actual native logging interval before the pool under cadence_qualification_ID using actual label/lot condition evidence and site thermal-response/placement validation, with recorded configured_interval_s, no invented numerical default or household-care phrase treated as a safety threshold. Compare every expected timestamp to actual timestamps over the entire coverage_start/coverage_end: record gaps and excursions with affected original_IDs; missing intervals or inadequate cadence/placement qualification are incomplete, never filled by nominal temperature, interpolation or zero. Compare actual observations plus uncertainty with the exact actual_label_condition_source_ID/text and retain unresolved applicability. Liquid-density temperature in cp_bottle_state is a separate liquid measurement, not an ambient observation. Link actual observation instruments to ambient_logger_method and instrument_purpose; an unspecified probe BOM or power-logger record does not prove environmental coverage. | logger_ID; ambient_asset_ID; model; serial_ID; channel_ID; zone_ID; monitored_source_portion_IDs; interval_ID; timestamp_UTC; raw_clock_timestamp; clock_offset_s; clock_calibration_ID; temperature_C; sensor_calibration_ID; calibration_uncertainty_C; placement_validation_ID; configured_interval_s; observed_interval_s; cadence_qualification_ID; expected_timestamp; actual_timestamp; gap_start; gap_end; missing_record_ID; coverage_start; coverage_end; actual_label_condition_source_ID; actual_label_condition_text; lot; condition_assessment; excursion_ID; affected_original_IDs; pool_ID; version | condition_assessment; excursion_ID; missing_record_ID | evian-500; evian-faq |
| ambient_logger_method | ambient_logger_support; temperature_probe_support | For each actual physical logger, use one complete actual object/model/BOM/native count D_a and capital_method manufacture/calibration/maintenance/replacement/freight/end-of-life vector, including actual sensors/memory/power components. Store operating electricity remains separately metered. A distinct liquid-density probe retains temperature_probe_support; the ambient logger is not presumed to be that probe. Only actual integrated_device_proof_ID with identical physical asset_ID/model/BOM, separate channel/observation records and complete coverage permits one object to serve both roles; then ambient_asset_owning_row=ambient_logger_support owns that ONE whole object vector and temperature_probe_support has no second whole-device acquisition. Use each unique physical interval delta_device_h=(physical_interval_end-physical_interval_start)/3600 once, including reserved idle intervals. Before beneficiary attribution partition actual same-unit reserved physical channel capacity: all_channel_capacity_i=c_ambient_i+sum_h(c_liquid_h_i+c_other_h_i)>0 over complete actual channel_ID/reservation/owner records, including unused/failed reservations; never infer capacity or renormalize missing roles. Within the ambient role survey the actual horizontal served-zone polygons in metres, form the geographic union once and partition it into complete disjoint beneficiary polygons including empty reservations: all_union_area_i=sum_all_h(union_area_h_i)>0. Overlapping sensor/temperature/RH zones and repeated channels never multiply this union. e_a_h=sum_i(delta_device_h*((c_ambient_i/all_channel_capacity_i)*(union_area_h_i/all_union_area_i)+(c_liquid_h_i+c_other_h_i)/all_channel_capacity_i)). Thus sum_all_h(e_interval_a_h)=delta_device_h, not one whole device-hour per channel. In an evidenced sole-owner interval assign that actual device interval directly and do not evaluate an absent shared-area ratio; with no ambient role omit its term before evaluation. Unknown shared role/area coverage is incomplete. L_a is expected TOTAL physical device-hours over the complete all-purpose lifetime using this same original device-time partition; final all_history_e=sum_all_h(e_actual_a_h) over all actual intervals and beneficiaries. Apply every capital_method f=e/L and final f=e_actual/all_history_e replacement to all old records, never restarting a lifecycle or adding a retirement residual. Apply prospective routine-versus-study purpose rules from instrument_purpose; a routine ambient device is included, a proved additional method-only study source is separately disclosed, never retrospectively relabelled. | asset_ID; ambient_asset_owning_row; model; serial_ID; BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; interval_ID; physical_interval_start; physical_interval_end; delta_device_h; channel_ID; purpose_ID; c_ambient_i; c_liquid_h_i; c_other_h_i; all_channel_capacity_i; channel_capacity_unit; channel_reservation_ID; channel_owner_ID; served_union_polygon_ID; beneficiary_polygon_ID; surveyed_polygon_vertices_m; union_area_h_i; all_union_area_i; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; integrated_device_proof_ID; stage_ID; overlap_source_ID; prospectively_declared_purpose_ID; purpose_declaration_date; owner_ID; pool_ID; version; Q | e_a_h; f_a_h; D_a*f_a_h/Q | ghg-product |
| transport_method | all inventory rows | Per segment/trip preserve actual provider activity n_s and same-unit reference vector B_s/D_s. Loaded source allocation uses actual binding-capacity payload kg*km (or m3*km only if volume binding is evidenced); empty source allocation uses frozen predeparture reserved binding-capacity*empty_km across all causal beneficiaries including unused reservations; powered stationary idle uses reserved capacity*idle_h, not distance0. source_mode a_s_c=d_s_c/sum_all(d_s). q_s_c=n_s*a_s_c unless provider already gives actual consignment activity q_s_c, then retain that amount. q_s_h=sum_c(q_s_c*o_c_h), with actual original responsibility fraction o_c_h; only exact final-owner/pool/version attribution skips that owner layer and retains its actual assigned q_s_h. n,D,B remain separate. F inbound sums only original F portions; supplier/customer/waste returns include all real attempts. Provider exact loaded/empty/idle coverage is verified; uncovered stages get disjoint vehiclekm/vehicleh modules. Asset freight enters V_a before one lifetime fraction. Define o_c_h=sum_e(beta_c_e*gamma_e_h) only from the mode-matching original event map in transport_activity; it is not a later S/F/T/O share for historical reverse/support events. | n_s; B_s; D_s; source_mode; attribution_level; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; q_s_c; o_c_h; q_s_h; owner_ID; pool_ID; version | typed raw transport numerator | ghg-product |
| complete_method | all inventory rows | For each matching exchange identity/property/unit x restore external normalized z_m_x to original raw numerator z_m_x*D_m; actual raw numerator stays raw. Attribute each actual source once under shared_method/capital_method/support_method/transport_method. RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q. Core raw includes F manufacturing expansion and electricity already present; do not lose or add them twice. Deduplicate by original source/event/asset/time/lifecycle stage, not provider ID only. Never sum kg with MJ or add normalized values to raw. Use each named support card with its actual identity and original denominator; all present model/provider records must be complete. GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q is optional separately named system; S is not required for completing RETAIL. | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x; optional GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; capture_vessel_support; balance_support; temperature_probe_support; density_vessel_support | D_a is original actual installed area/count; V_a_x=(D_a/D_provider_a)*B_a_x or actual already-complete raw V_a_x, mutually exclusive. f_a_h=e_a_h/L_a; at final retirement f_a_h=e_actual_a_h/all_history_e. activity_a_h=D_a*f_a_h/Q in original D_a_unit; provider unit vector=V_a_x/D_a; expansion=f_a_h*V_a_x/Q once. Apply capital_method for complete stage package and every historical replacement delta, never a second D_a or retirement residual shortcut. | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; asset_class; reserved_instrument_h; instrument_reservation_ID; calibration_event_ID; maintenance_source_ID | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| direct_branch | all inventory rows | Direct-only source records use attributed_n=direct_n_h and never evaluate an absent shared denominator. With shared_n>0, attributed_n=direct_n_h+shared_n*d_h/all_driver; all_driver=sum of every actual beneficiary same-unit d_h must be complete, known, finite and positive, including idle/failed/unused reservations. Unknown driver coverage is incomplete; never renormalize known portions. Source quantities direct_n_h/shared_n are typed aliases of q_direct_h/q_shared for electricity and R_clean_direct_h_m2/R_clean_shared_m2 for cleaning, not duplicate measurements. For transport and treatment each direct map retains its actual assigned quantity. This branch does not remove the mandatory positive lifetime L_a or all_history_e in capital_method. Apply this branch to actual shared utility, cleaning, network/admin/payment/security/QA and transport maps. | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | For each actual source retain provider_B_x/provider_D and actual_n in the same original unit; expand attributed_n/provider_D*provider_B_x once. network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds (network source actual hours); payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds (unique original authorization attempts); admin_h_h uses the same line-time event map for actual processing hours. capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds with a disjoint frozen full-FOV map including empty reservations. storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600); bytes_per_GB=10^9 for GB, not GiB. Preserve original capture map for each stored packet; storage does not reassign capture. qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID). One original whole-bottle contract job has a frozen evidenced one-hot original-purpose owner/pool; qa_job_owner_h is 1 for that owner and 0 for other proved owners, never inferred from later acceptance or S/F/T/O changes. Count aborted/no-valid-result jobs as submitted jobs; a status edit or repeated qa_attempt_ID under the same job does not add another job. Each job has qa_job_D=1 Item(s) and actual qa_job_V_x=sum of its uniquely identified executed-stage resource vectors over ALL attempts, including setup, reservation/idle, failures, cancellation handling, actual lab transport and specimen/carrier fates. For shared stage resources use attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds, with direct_branch and complete same-unit measured reserved processing seconds across all job beneficiaries, including unused/failed reservations; then expand attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x once. Bind each original job to its own observed stage-composition provider vector qa_job_V_x/qa_job_D; retain separate job/state provider records before compatible raw sums. No valid result or zero completed tests never deletes actual stage resources and never permits a full successful-inspection factor. A separately ordered inspection contract has a new qa_job_ID but retains the actual qa_original_ID if the same unopened original is physically resubmitted; an actual new bottle alone has a new original_ID. All repeat attempts, real dispatch/return event IDs and specimen processing retain original manufacture responsibility without a second F original; sampled_exit_kg and actual_returned_kg record each actual distinct movement once, never a status edit. Only when shared source is present evaluate its complete positive denominator under direct_branch. Network excludes the separately recorded payment/admin/security backend stages. Capital/local-power exclusions apply ONLY to the exact original local-store source/asset/stage already in building_support, shelf_support, counter_support, lighting_support, checkout_support, camera_support, admin_device_support or electricity_in; record those excluded source IDs and stages. Each remote network/bank/backend/capture/storage/lab provider retains its own necessary building, equipment, energy, maintenance, freight and end-of-life inside the actual complete service background. A different provider ID alone does not establish disjointness. Local router/modem/CPE lifecycle belongs exclusively to the actual network_support endpoint-connection contract, with its complete real object/model/BOM, manufacture/installation, maintenance/replacements, asset freight and terminal treatment; local recorder/NVR/storage media lifecycle belongs exclusively to the actual storage_support GB*h contract under the same complete-object requirements. Record local_hardware_ID, hardware_owning_row, hardware_contract_ID and exact original hardware_stage; camera_support and checkout_support expressly exclude those separate hardware objects, and network/storage exclude the already metered store electricity. The complete service vectors must evidence hardware lifetime allocation with capital_method, original denominators and all-history corrections; source-interval-to-SKU attribution occurs once and already final-owner-assigned source quantities retain their actual assigned amount. Missing contract/BOM/stage coverage remains unverified, never zero or an assumption that a camera/checkout contains it. Capture is one actual processed frame Item(s): capture_n_unit=capture_provider_D_unit=Item(s), and capture_provider_D counts actual frames, not jobs or seconds; use the actual capture provider_B_x/capture_provider_D vector, with actual distinct frame_ID counts. The direct frame_ID set and raw shared-source capture_n frame_ID set are disjoint and together reconcile to the original source frame ledger; capture_n is the measured shared set, not a whole-source count repeated after direct subdivision. For a direct-only frame source do not evaluate the shared-FOV denominator. qa_original_ID is the same original_ID in cp_goods, not a new bottle identity. Storage remains actual retention in decimal GB*h as defined above; do not infer provider vectors from frame counts or storage charges. Merchandise manufacture is excluded from these services, with F original manufacture separately in failed_bottle. | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | For each observed segment and actual native provider activity n_s with independent B_s/D_s, use mode-specific complete same-unit drivers at EVERY attribution layer: SOURCE to consignment alpha_s_c=d_s_c/all_d_s; consignment to event beta_c_e=event_mode_driver/all_consignment_event_mode_driver; event to original-purpose owner gamma_e_h=owner_mode_driver/all_event_owner_mode_driver. For loaded mode each driver is actual binding payload kg*loaded_km, or m3*loaded_km only with evidenced volume binding; for empty mode each is actual predeparture frozen causal reserved binding capacity*empty_km including failed/unused reservations; for powered idle mode each is frozen causal reserved capacity*idle_h including failed/unused reservations. Each lower-layer driver uses its actual disjoint assigned portion/segment/time, not whole consignment mass repeated, zero current waste mass or an arbitrary time share for loaded/empty travel. Capacity unit kg or m3 is fixed by actual binding evidence and cannot mix in a denominator. all_* is the complete same-unit sum of every actual lower-layer beneficiary, finite positive when shared; unknown/zero shared coverage blocks completeness and direct-only uses direct_branch without 0/0. SOURCE starts actual whole n_s, q_s_c=n_s*alpha_s_c, q_s_e=q_s_c*beta_c_e, q_s_h=sum(q_s_e*gamma_e_h). CONSIGNMENT starts its actual assigned q_s_c and skips alpha only; event assignment retains actual q_s_e and skips alpha/beta only; FINAL_OWNER starts actual assigned q_s_h at exact source/segment/event/owner/pool/version and skips only proved included layers. No mode uses whole source merely by omitting its fraction. Historical reverse/support owner maps freeze at the actual event purpose; later S/F/T/O only selects original merchandise inbound I_F, never reassigns performed service. Asset freight enters its original V_a before one lifetime fraction, unless already exactly asset-period attributed. loaded_tkm_h=q_s_h for t*km (actual kg*km/1000); empty_vkm_h=q_s_h for vehicle*km; idle_vh_h=q_s_h for vehicle*h. Actual raw activity, actual source extent and provider reference vector denominator remain independent. Exact complete providers may contain multiple stages only with original stage-wise evidence; excluded/contained stages are not added again. | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; all_alpha_s_c; beta_c_e; gamma_e_h; o_c_h; event_mode_driver; all_consignment_event_mode_driver; owner_mode_driver; all_event_owner_mode_driver; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q | loaded_tkm_h; empty_vkm_h; idle_vh_h | ghg-product |
| treatment_activity | intact_bottle_waste; carton_waste; opened_bottle_waste; liquid_waste; film_waste | For treatment source j retain actual completed activity n_j and vector B_j/D_j in its actual unit. For complete whole-carrier treatment source, measured_consignment_activity is the independently weighed unique finally fully treated pre-treatment intake kg in that consignment and all_source_consignment_activity is all such consignment kg. For actual rejection/handling/partial-stage resource sources, measured_consignment_activity=sum(intake_carrier_kg*actual_stage_residence_s) for that consignment and all_source_consignment_activity is the complete all-consignment same-stage kg*s exposure; retain actual resource n_j and its native B_j/D_j independently. SOURCE mode source-to-consignment alpha_j_c=measured_consignment_activity/all_source_consignment_activity; At each lower layer use the same actual treatment-stage mode: beta_c_g=carrier_stage_driver/all_consignment_carrier_stage_driver; gamma_g_h=owner_stage_driver/all_carrier_owner_stage_driver. For full treatment these are independently measured unique finally fully treated PRE-intake kg of each actual assigned carrier/original-owner portion. For rejection/handling/partial resource stages each is that actual assigned intake-carrier kg times its measured actual_stage_residence_s, with complete stage/time/source map; original owner portions are not whole carrier amounts. Freeze the actual original discard-purpose map; later S/F/T/O never reassigns performed resources. All denominator coverage is complete and mode matching, finite positive when shared; actual already-assigned quantities skip only proved layers. q_j_h=sum(n_j*alpha_j_c*beta_c_g*gamma_g_h). CONSIGNMENT starts actual assigned q_j_c and skips alpha only; CARRIER starts actual assigned q_j_g and skips alpha/beta only; FINAL_OWNER starts actual assigned q_j_h for exact source/carrier/event/pool/version. Each skipped layer needs assignment record, actual assigned quantity and source extent. Direct-only layers use direct_branch; shared denominator complete finite positive same-unit. U_g is independently weighed pre-treatment receiver intake net kg of a unique original same-state carrier portion subsequently proven fully treated; completion status attaches to that original intake, never post-treatment ash or dispatch D. For complete treatment q_j_h uses U-origin shares; rejected or partially treated original intakes retain actual transport/handling/processing n_j and their stage vectors, never full-treatment factor. Carrier and owner maps apply once; current changed/segregated states require measured replacement maps. The waste output provider per actual D_g_target restores these attributed full and partial source vectors to raw totals, sums only same identity/property/unit and divides by original dispatch D_g_target once; applying the output D_g_target/Q then gives raw treatment numerator/Q. Never apply a universal treatment factor to all D or duplicate a Product treatment input beside this Waste output. | intake_carrier_kg; actual_stage_residence_s; treatment_source_mode; n_j; B_j; D_j; measured_consignment_activity; all_source_consignment_activity; independent_same_state_receiver_intake_g; all_consignment_same_state_receiver_intake; original_owner_carrier_reference_kg; all_original_carrier_reference_kg; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; source_ID; consignment_ID; carrier_ID; event_ID; owner_ID; pool_ID; version; D_g_target; U_g; Q; carrier_stage_driver; all_consignment_carrier_stage_driver; owner_stage_driver; all_carrier_owner_stage_driver | actual attributed treatment vectors | ghg-product |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | Each row needs exact actual identity/type/state/property/unit and official original direct-read UUID evidence before binding; no UUID is inferred. Unbound candidate rows need matching quantity and provider boundary completion. | Row-specific original and receipt; actual provider vector |
| coverage_gate | all inventory rows | Known absence needs full-period direct/shared/landlord evidence. Unknown is incomplete. Physical gross movements, final-valid acceptance and S/F/T/O ownership are independent. Match all protocol flow_role rows to their own process and reuse ledger IDs without duplicate normalization. | Signed complete ledgers; protocol audit; revision history |
| carton_stock | carton_waste | Track original carton_ID and independent as-received carton net kg at receiving, excluding straps/film/bottles and retaining actual moisture state; dry means ambient dry storage, never an oven-dry correction. carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change; carton_residual=carton_observed_close-carton_predicted_close, positive excess/negative shortage. Breaking down a carton or condemnation is internal goods-to-held state only, not another exit. Measure state change from event-free paired weights of the same retained identified portions; never solve it from closure. Manufacturing remains once inside the verified original W_i vector; current carton wet kg is not a new manufacturing input. Use the matched original paired endpoints in retained_state_change_method for that carrier class, with no duplicate QA-view sum. | Calibrated source receipts and all transfer paths; matched carton/consignment IDs; independent endpoint weights |
| film_stock | film_waste | Apply the same independently measured, typed original-source physical stock equation as carton_stock with every carton_* field replaced by its film_* counterpart. film_ID identifies actual lot/BOM-confirmed homogeneous polyethylene film; preserve unused wrapping, removed held film, actual customer/supplier/internal handover, sample and dispatch as disjoint current stocks/fates. Removal from a bottle multipack is an internal state change, never a second exit or manufacture. Whole-original manufacture already includes evidenced supplier secondary packaging once; no extra film manufacture input and no net-water-kg packaging proxy. Actual other film polymers/laminates require their own exact card before completeness. Use the matched original paired endpoints in retained_state_change_method for that carrier class, with no duplicate QA-view sum. | Actual full source history; calibrated endpoints; original bottle/multipack/film source mapping |
| support_gate | all inventory rows | No complete RETAIL claim until capital, operation, IT/security/payment/admin, cleaning, routine QA, freight and real waste source rows satisfy complete_method and scientific review remains pending until independent review. | Named atomic support records; vector-stage deduplication; review record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | Enforce scope, route, beverage_state and return_states; group244 bottled water is a narrower part of CPC62226, not authority for alcohol/carbonated/cup-serving retail. Verify actual noncarbonated/nonalcoholic original spring-water SKU and complete packaging, actual channel and the independent count/volume/mass gates. | un-cpc-62226; evian-500; evian-faq |
| validate_beverage_carriers | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | Enforce waste_gate, return_states, carrier_state_method, carton_stock, film_stock, waste_method and treatment_activity; verify cp_waste and cp_carrier_state from the same actual ledger without duplicate measurements. All actual identities, quantities and provider-stage evidence are mandatory before completeness; no return is automatically F/waste and no inherited S/F/T/O update changes an actual historical reverse-event owner. | evian-500; evian-faq |
| validate_ledgers | all inventory rows | Reconcile independent original count and held-waste mass, investigate signed residuals and confirmed missing separately, cancel matched internal transfer IDs in rollup, retain zero-output pools. Require receiver gate R and unique treated U, not dispatch D substitution. |  |
| validate_complete | all inventory rows | Require exact compatible raw source sums then one Q; all stage ownership, provider denominators, asset historical replacements, no double allocation, and bilateral row/rule/protocol/input alignment. Incomplete modules/identity/unknown observations remain explicit, never passing by default. | ghg-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched narrower bottle-counter RETAIL only after fixed completion and identities; optionally separately named GOODS |
| excluded_use | Whole-leaf beverage retail; alcoholic/carbonated/cup-serving routes; cold chain; water manufacture alone; complete claim with unverified records |
| required_metadata | SKU/region/lot/BOM; gates; Q/pool/version; all sources/providers/denominators; S/F/T/O; route evidence |
| required_quality_disclosure | Unbound identities; unverified named support records; unresolved observed residuals; scientific review pending |
| update_trigger | SKU/formula/bottle/provider/boundary/lifetime change; late returns or acceptance; source correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62226 | official_guidance | UNSD CPC Version 3.0 62226 explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62226; retrieved 2026-11-02 | Classification groups241/242/243/244 only; narrower group244 bottled-water service, not whole-leaf methodology |
| evian-500 | standard | evian, evian Water 500 mL Bottle, US everyday range, https://www.evian.com/en_us/natural-spring-water/bottled-water/500ml; original snapshot2026-10-27 | Actual 500mL named bottle and US regional specification; 100% recycled-plastic claim excludes caps and labels and is not adopted as lot/BOM/LCI factor. Not branch stock or transaction evidence. |
| evian-faq | standard | evian, Questions, https://www.evian.com/en_int/faq; original snapshot2026-10-27 | General natural mineral water, PET bottle and clean cool dry storage statements; different regional naming and historical recycled-content statements require actual lot/region verification. Not actual shelf conditions, recycling rate or complete packaging BOM. |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision/physical relationship principles only; this PCR fixes actual drivers and service scope through foreground protocols, without whole-standard conformity claim. |
