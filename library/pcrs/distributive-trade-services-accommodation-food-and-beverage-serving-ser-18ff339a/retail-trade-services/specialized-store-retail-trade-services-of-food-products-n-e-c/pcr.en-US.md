---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-food-products-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized pasta-store counter retail of original sealed dry durum-semolina spaghetti packs

## 1. Scope and Applicability

This narrower method covers one factory-sealed dry-pasta configuration at a physical specialized pasta-store counter. The reference is an incremental service for a final-valid original pack. Nominal label fill is not measured whole-pack, waste-carrier or dry-matter mass. Supported rules below fix damaged-pack, spill, damp-spoilage and return states and the necessary supporting sources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-food-products-n-e-c |
| classification_refs | CPC 3.0 62229; narrower; Specialized store retail trade services, of food products n.e.c. |
| covered_products | Specialized pasta-store counter service for original sealed flexible packs of dried uncooked durum-wheat semolina spaghetti; actual brand, diameter, fill and lot are g parameters |
| excluded_products | Fresh/chilled/cooked pasta; egg/enriched/other-grain or blended recipes and other shapes; bulk weighing/repacking/cooking/delivery/wholesale; processed spices2392 |
| representative_product | De Cecco Spaghetti n°12 500g, SKUQSXE012 is a limited commercial configuration case, not a brand/code/diameter/fill requirement or actual lot/BOM default |
| production_route | Receiving; lot/label/seal/breakage inspection; heat/light/damp-protected ambient shelf; attended counter and customer collection; quarantined returns and incident residuals |
| market_state | Factory-sealed uncooked durum-wheat semolina pasta; breakage alone is not automatically food loss; no dry-matter or constant-mass claim |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized pasta-store counter retail of unopened dry durum-semolina spaghetti packs |
| How much | One final-valid original-pack retail service |
| How well | Matched SKU/lot, intact seal, declared acceptable label/storage/transaction conditions; no safety certification implied |
| How long or cycle | Prospectively fixed service pool through cutoff, with later revision of original records |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized pasta-store counter retail service for one unopened dry durum-semolina spaghetti pack |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual SKU and region; lot and formula; original net fill and complete container BOM; actual storage label and seal; physical specialized-store counter channel; receiving and final acceptance gates; pool and cutoff; return and responsibility states; supporting source coverage; provider versions and unresolved identities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_pack | Number of items | Item(s) | Keep original-pack count distinct from measured contents kg and whole-waste kg; no nominal-fill conversion of service or carrier. |
| normalization | all inventory rows |  |  | All final amounts use per reference flow, reference_flow, one final division by Q; raw ledgers are never predivided. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual homogeneous original sealed dry durum-semolina spaghetti configuration g at retail receiving gate |
| starting_condition_role | Custody origin; failed manufacture/inbound remains explicit |
| product_classification_scope | CPC 3.0 62229 narrower; group237 |
| recursive_input_rule | Service is not recursive merchandise production; failed_pack is an actual external Product input, not an excluded custody satellite |
| upstream_dataset_requirement | Verified homogeneous W_F/N_F manufacture at supplier dispatch plus independent F freight; successful S remains separate GOODS |
| disclosure | Named core and support inventory with fixed completion methods; all unverified identities, quantities, source packages and scientific review status disclosed |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | Require actual physical specialized pasta-store attended counter purchase and customer collection of original unopened flexible packs of dried uncooked durum-wheat semolina spaghetti. Verify actual ingredients and wheat species/source, drying/processing release, shape/diameter, regional lot label, fill and full sealed film layers/printing/adhesive/label and original secondary-pack BOM, never presume pure polyethylene. Brand, diameter and nominal fill are actual g fields, not De Cecco case gates. Manufacturer nutrition per100g is not a recipe, LCI, measured fill or dry-matter basis. Do not open for sale, cook, weigh bulk or extend to fresh/chilled/cooked/egg/other-grain pasta, other shapes, groups231/232/2399 or spices2392. Independent destructive routine QA hands whole originals to qa_support, F once; lab opening/specimen/carrier fates stay in actual job vector, not repeated onsite waste. | un-cpc-62229; dececco-spaghetti12 |
| class_scope | all inventory rows | Reusable class: dried uncooked durum-semolina spaghetti in original sealed flexible packs, ambient physical specialist-counter retail. Brand, strand diameter/length and nominal fill vary only with actual g and source-specific quantities; no egg/other-grain recipe or other pasta shape is admitted. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer or pack size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean bag/can or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-62229; dececco-spaghetti12 |
| route | all inventory rows | Admit ambient protected dry shelving and manual handling with full-period label/seal and temperature/RH evidence. Prove no serving heating/cooling (including nonrefrigerant heating or purchased heat), stationary combustion or refrigerant plant over direct/shared/landlord/leased/temporary/standby areas and open/closed/idle/maintenance intervals. Lighting, retail IT/security, routine balance and the single physical temperature/RH logger remain included. Use digital records/receipts and customer collection, with no retailer-added bags/labels; cartons open by hand without a separate cutting tool or handling vehicle. Presence of excluded activities makes this route inapplicable; unknown is incomplete, never zero. Rupture incidents use dry_response dry collection; no on-site rinsing/drain discharge or repacking for sale. Ordinary outsourced floor-cleaning water/effluent belongs only inside the actual complete cleaning_in contract. | dececco-spaghetti12 |
| responsibility | failed_pack; service_out | RETAIL is incremental receiving-gate-to-final-counter-service including failed original manufacture and its separate inbound freight, actual reverse movements, waste and all supporting modules. Each original_ID has current one-hot responsibility S successful valid service, F terminal retail failure or routine QA sacrifice, T evidenced transferred continuing owner, O open pending. W_i is whole original pasta plus verified original packaging manufacture at supplier dispatch; I_i is separate dispatch-to-receiving freight. Homogeneous F originals use failed_pack to expand sum(W_i for F) once; do not also insert W_F. S manufacture/inbound is excluded from RETAIL and may enter a separately named GOODS system once. T/O retains named source owner and open obligation. Revocation replaces the original S state even without return; financial-only refunds do not revoke acceptance. Source transfer is not a physical exchange. | ghg-product |
| custody_fate | failed_pack; service_out | An externally retained original without final qualified acceptance is not service and not retailer waste. Record named recipient, physical state, custody and continuing W_i/I_i responsibility; supplier return requires actual recipient receipt and continuing owner. Retain actual physical events separately from S/F/T/O changes; internal transfer IDs cancel in rollup. Do not erase unaccepted external retention or allocate its background as fictitious retailer treatment. | ghg-product |
| modules | all inventory rows | RETAIL includes the core and the named support cards below. It requires building shell and fixed fittings, racks/counter, lighting and IT/security/payment/admin capital and operations, network/backend services, routine QA, actual inbound F freight, reverse and support freight, repairs and terminal assets. Apply capital_method, support_method, transport_method and complete_method with actual atomic source vectors and the fixed drivers below; absent modules require signed full-period evidence. Each support card fixes one actual measurable product or service and its native activity. Record every actual model/instance/provider separately under that identity; never add heterogeneous model vectors as one item. Unknown identities, quantities or package evidence remain explicit. A missing source or provider boundary cannot be replaced by money, zero or a generic expansion claim. | ghg-product |
| waste_gate | intact_pack_waste; pasta_waste; film_waste; carton_waste | Separate actual carriers and recipient states: intact_pack_waste is unopened whole pasta plus original bag; pasta_waste is segregated noodles/fragments after rupture, including actual damp/spoiled state, excluding separated film; film_waste is the actual printed flexible original bag with inseparable adhering residue, requiring real layer/BOM evidence, never assumed pure resin; carton_waste is original corrugated board only. Only actual discard/status and recipient evidence establishes Waste. Opened customer returns are not automatically F/Waste; takeback of still-valid S requires a prospectively separate purpose boundary. Quarantine is a physical custody/status measure and never itself revokes still-valid S acceptance. O applies only when actual acceptance/responsibility remains pending under its evidence; actual customer/supplier handback retains receipt, recipient and continuing responsibility. Descendant carriers of an F original acquire no new W_i/I_i; current wet carrier kg never splits that original manufacture vector again. D is actual dispatch net kg, R independent pre-treatment intake kg, U unique completed original intake. Retain all real rejected/partial resources. Film, pasta and intact packs are disjoint; contained substances are not duplicate environmental emissions or recycling credits. | dececco-spaghetti12 |
| pasta_states | failed_pack; service_out; intact_pack_waste; pasta_waste; film_waste | Give every original and descendant physical portion a persistent original_ID/portion_ID. Quarantine seal rupture or damp exposure; only actual acceptance/discard decisions change status, never assume breakage or customer opening means loss. S/F/T/O owns the complete original background, independently of custody. After opening, pasta and bag retain the same parent ID; only an actually recorded F responsibility carries that whole original F vector once; descendant destinations never split W_i again. Consumer takeback of valid S needs a prospectively separate purpose. Damp mass change establishes neither respiration, volatilization nor environmental emissions; this route claims no dry matter, constant moisture or wet-mass conservation. On-site ruptured residues are immediately dry-segregated and handed to a named receiver that day; short sealed holding retains independently measured endpoint weights/time/state. Unidentifiable ongoing biological transformation/emissions or lost receiver-state evidence retains actual resources and makes the pool incomplete, never zero emissions. Supplier handback, external customer retention, samples and discards each retain their independent physical gates and responsibility evidence. | dececco-spaghetti12 |
| dry_response | cleaning_in; pasta_waste; film_waste; tray_support | At rupture/spill freeze incident_ID, original_ID/portion_ID, event time and original responsibility pool. Isolate intact goods first; acceptable breakage is not automatic discard, and opened originals cannot be sold. Bind the original positive contract-reserved surface area to clean_job_ID/pass_ID under clean_method; independently measure worked_surface_m2/completed_surface_m2 as outcome QA only. Dry-collect noodles in the actual collection tray, separate film and food, independently weigh pasta_waste/film_waste handoffs; inseparable adhering residue remains only in the real full-film carrier. Cleaning vectors retain actual staff/tools/ordinary cleaning water-effluent/maintenance/freight/operation and failed/repeated resources, excluding identical balance/tray/logger lifecycle sources, metered store electricity and merchandise-residual treatment already listed here. An aborted/no-result or unused-reservation job retains every actual resource against its original positive reserved-area denominator under clean_method, including reservation/travel/setup before any work; neither zero worked area nor a success factor deletes resources. Merchandise Waste remains in cp_waste, not also hidden in the cleaning package. clean_method separates every stage into unassigned JOB or actual exact FINAL_OWNER sources; only JOB numerators receive the reserved share, with no reallocation of exact target stages. |  |
## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Original-pack counter service | required | scope and route | Service and failed manufacture | Q |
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

###### Whole original dry durum-semolina spaghetti pack at supplier dispatch under failed retail responsibility (`failed_pack`)

Count complete original pasta and verified original packaging manufacture once per F original. Inbound freight is independent; subsequent ruptured descendants acquire no extra original background.

- Selected flow: Whole original dry durum-semolina spaghetti pack at supplier dispatch under failed retail responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: dececco-spaghetti12

#### Outputs

##### Product flows

###### Specialized pasta-store counter retail service for one unopened dry durum-semolina spaghetti pack (`service_out`)

Final-valid qualified original-pack service; no claim to pasta production, nutritional function or dry mass.

- Selected flow: Specialized pasta-store counter retail service for one unopened dry durum-semolina spaghetti pack
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: un-cpc-62229

### Process: cleaning (`cleaning`)

#### Inputs

##### Product flows

###### Contract-reserved dry-shelf retail surface-cleaning service (`cleaning_in`)

The actually reserved service area of one original contract job, not successful cleaned area. clean_method fixes the measured prospectively frozen positive reserved m2 denominator and the actual vector of all executed/aborted/failed/unused stages; worked/completed m2 is independent outcome QA only. Source expansion is the typed B_clean_job_h_x/Q in clean_method: unassigned JOB stages receive q/D once; actual exact FINAL_OWNER stages receive none. The complete whole-job vector is not uniformly multiplied by native service activity.

- Selected flow: Contract-reserved dry-shelf retail surface-cleaning service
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

###### Discarded unopened dry durum-semolina spaghetti whole original pack (`intact_pack_waste`)

Actually discarded unopened whole original pack with pasta and original bag. Weigh the complete carrier; never substitute nominal label fill.

- Selected flow: Discarded unopened dry durum-semolina spaghetti whole original pack
- Flow property / unit: Mass / kg
- Amount rule: sum(D_pack_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources:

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

###### Segregated discarded uncooked durum-wheat pasta fragment carrier (`pasta_waste`)

Includes actually damp/spoiled noodles with distinct portion_ID/state records; exclude separately recorded film, whole packs and laboratory-contained samples.

- Selected flow: Segregated discarded uncooked durum-wheat pasta fragment carrier
- Flow property / unit: Mass / kg
- Amount rule: sum(D_pasta_target)/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources:

###### Discarded original printed flexible bag carrier (`film_waste`)

Actual full film/printing/adhesive structure and inseparable residue at the receiver-admitted state; actual BOM required and separated noodles are excluded.

- Selected flow: Discarded original printed flexible bag carrier
- Flow property / unit: Mass / kg
- Amount rule: sum(D_film_target)/Q kg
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

###### Independent routine retail dry-pasta laboratory inspection service (`qa_support`)

Actual independent routine retail dry-pasta laboratory inspection service in its fixed activity unit; support_activity defines the source denominator, attribution and exclusive provider stages. Presence is assessed over the complete pool; absence needs evidence, unknown is unverified. One Item(s) is one unique originally submitted whole-pack inspection contract job qa_job_ID, including jobs with no valid result or aborted execution. Repeat attempts belong to that same job and its actual stage vector, not another successful-inspection factor. support_activity fixes their full resource attribution.

- Selected flow: Independent routine retail dry-pasta laboratory inspection service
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

###### Complete routine retail balance lifecycle service (`balance_support`)

One actual complete model/BOM. capital_method and device_method fix native original quantity, stages, all-history exposure and one lifetime responsibility. Operating electricity is separate.

- Selected flow: Complete routine retail balance lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete routine temperature-RH logger lifecycle service (`logger_support`)

One actual complete model/BOM. capital_method and device_method fix native original quantity, stages, all-history exposure and one lifetime responsibility. Operating electricity is separate.

- Selected flow: Complete routine temperature-RH logger lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete reusable pasta collection tray lifecycle service (`tray_support`)

One actual complete model/BOM. capital_method and device_method fix native original quantity, stages, all-history exposure and one lifetime responsibility. Operating electricity is separate.

- Selected flow: Complete reusable pasta collection tray lifecycle service
- Flow property / unit: Number of items / Item(s)
- Amount rule: D_a*f_a_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | Declare pool_ID and same-SKU/route/site configuration and cutoff prospectively. Include open, closed, idle, refused, quarantined, failed and zero-sale cohorts. Q=count(distinct original_ID with final valid qualified handover); repeated resales do not add another valid original. Q=0 remains unnormalizable. Late acceptance changes replace original pool/version numerator, denominator and fates, never charge another pool. No co-product credit or price allocation. | ghg-product |
| shared_method | electricity_in; cleaning_in | Use measured direct subdivision first: q_h=q_direct_h+q_shared*a_h. For electricity split disjoint actual lighting/facility fixed source by served-area*time and IT/counter active/idle source by reserved-device-seconds across all beneficiaries including failures and unused reservations. For each lighting/fixed source d_h=served_m2_h*served_h_h; for each IT/counter source d_h=reserved_device_seconds_h; a_h=d_h/all_driver with all_driver=sum_all(d_h)>0 known. Keep source units separate and reconcile complete subpools to parent. Subtract a submeter only from a parent that includes it. For cleaning use only the original frozen contract-reserved area map and direct/positive-shared branches in clean_method; worked/completed area is independent QA, never a driver or denominator. Known fractions are not renormalized around unknown beneficiaries. | ghg-product |
| capital_method | all inventory rows | For each asset a and one actual model/BOM, D_a is actual complete installed reference area m2 for building shell or actual complete device count Item(s) for other asset cards, not an exposure. Provider B_a_x per D_provider_a gives V_a_x=(D_a/D_provider_a)*B_a_x with identical native reference unit; if provider already supplies this complete actual instance raw V_a_x, retain V_a_x. Record D_provider_a separately from D_a. f_a_h=e_a_h/L_a with measured reserved m2*h for shell/shelf/counter and reserved device*h for lighting/checkout/camera/admin device, across every beneficiary and period including idle. Positive shared exposure denominator must be complete known finite and same-unit. The inventory card activity is D_a*f_a_h/Q and provider unit vector is V_a_x/D_a, so expansion is f_a_h*V_a_x/Q once, never D_a twice. Each lifecycle service contains the actual complete object manufacture/installation, its real maintenance/replacements, asset freight and terminal collection/treatment; all original constituent models/stages, original units/denominators and signed complete-package evidence are mandatory. Exclude store electricity, network/payment/admin/capture/storage operations, floor-cleaning package and merchandise/waste carriers. If evidence is not yet complete do not assert the lifecycle provider exists or set missing stages zero: retain named card unverified and assemble its disjoint actual source vectors with complete_method. At retirement f_final_a_h=e_actual_a_h/all_history_e where all_history_e=sum every historical beneficiary measured exposure. Every lifetime/vector revision replaces EVERY old record: delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a. Preserve unexplained residual as incomplete, never retirement-period allocation. Fix exposure_area_basis_ID separately per asset: building_support uses actual serviced interior horizontal floor within inner wall faces, excluding structural-column/void/stairwell polygons but including floor under racks/counter; shelf_support uses the sum of actual usable horizontal shelf surfaces over individually identified physical levels, excluding upright/void portions, never floor footprint or vertical front; counter_support uses actual horizontal service working surfaces, excluding vertical fascia, floor and voids, with every eligible separate worktop identified. Survey each actual surface polygon in metres using a calibrated distance instrument, record surface_ID/level_ID, vertices, excluded voids, date and uncertainty; surface_area_m2 is outer polygon area minus measured excluded polygon areas. Sum actual surfaces rather than multiplying an unverified nominal level count. Measured e_a_h=sum(reserved_area_m2_h*reserved_interval_h) from the evidenced time-stamped surface-cell reservation ledger for every original beneficiary, including unused/idle reservations; cell/time partitions may not overlap, and unexplained shared/unassigned coverage is incomplete, never assigned by an arbitrary front/floor/level choice. Expected L_a is the same asset-specific geometric basis integrated over the evidenced complete expected lifetime all-beneficiary reservation history; final all_history_e integrates the same basis over every actual historical beneficiary/interval. Keep geometry revisions and replace all affected lifetime records with capital_method. Exposure area is distinct from provider-reference D_a, and never supplies an additional D_a multiplier. Building terminal stages use actual named received demolition-material states/quantities and matching receiver vectors, never an intact building as treatment-gate waste. Water/effluent/electricity/freight actually contained in lifecycle maintenance remains once inside that exact source. | ghg-product |
| support_method | all inventory rows | For actual shared payment/admin event use measured line-processing seconds/total all-line seconds; failures remain in source. Network unique connection intervals allocate actual source-hours by reserved endpoint-connection-seconds across all beneficiaries. Separate security capture uses actual provider-unit activity n and per-original vector B/D with frozen disjoint field-of-view m2*time map including empty reserved zones. Subsequent storage uses measured byte*time across all retained packets, preserving each original capture map; never reallocate capture manufacture from later storage. Use bytes and seconds with explicit decimal GB=10^9 bytes or GiB=2^30 bytes. Routine QA resources follow measured direct source amounts or same-event measured processing time; scientific method-development research must be prospectively separate. Any incompatible provider stage or missing actual n/D/map is incomplete, not a modeller-selected alternative driver. | ghg-product |
| device_method | balance_support; logger_support; tray_support | balance_support is one complete routine retail balance including body/sensor/display/actual battery; tray_support is one complete actual reusable collection tray. Allocate their actual physical device_interval_ID hours by measured direct reservations first, otherwise shared_device_h*reserved_device_h_h/all_reserved_device_h with complete known finite positive same-device all-beneficiary reservations; reconcile shares to physical duration. logger_support is ONE complete temperature/RH logger with actual probes/battery: channels are not two devices. e_a_h=sum(direct_device_h_h+shared_device_h*served_union_m2_seconds_h/all_served_union_m2_seconds), where served_union is the disjoint union of actual simultaneous served area/time over the whole device, never counted once per T/RH channel; include idle/failed/unused reservations. L_a and final all_history_e use the same physical-device hours over all history; channel_ID is QA only. If shared_device_h=0 with complete evidence use only actual direct_device_h_h without evaluating shared ratios; otherwise require complete positive device drivers. These assets use capital_method native D_a/full manufacture-maintenance-freight-terminal vector/all-history replacement and f once. Tare removal does not remove collection-tray capital. Deduplicate outsourced cleaning/lab only for the evidenced identical object/source/stage, never assumed inclusion. Instruments solely for incremental LCA method research may be separately excluded only with prospectively fixed purpose/boundary evidence; routine retail devices cannot be relabelled later. | ghg-product |
## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_pack; service_out | Measured source ledger | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID | Trace each original and every real custody event at receiving/counter/supplier/internal gates; inspect label, batch, seal, dates and actual recipient, retain gross physical counts and acceptance status separately. Calibrated original net-fill/whole-carrier measurements and supplier BOM/vector evidence are independent; nominal label fill is not observed contents or carrier mass. net_fill is exactly cp_source.net_fill_kg from the same original prefill record, never another estimate. Quarantined remains stock; routine destructive QA original becomes F once with measured sample fate. Record positive, proved-zero or unknown N_F_status from the complete original-ID/current-responsibility ledger at the same pool/cutoff/version; link the actual exhaustive zero-failure proof by zero_failure_evidence_ID. A missing record or unresolved responsibility never proves zero. | count; kg; ratio | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_power | retail | electricity_in | Measured source ledger | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; reset_ID; replacement_ID; register_interval_ID; meter_calibration_ID; clock_sync_ID; temperature_C; relative_humidity_percent; label_limit_record_ID; seal_inspection_ID; d_h | Measure all open/closed/idle intervals at actual meter boundary, calibrate clocks/meters and integrate one mode; map nonoverlapping active/idle/fixed sources and all beneficiaries under shared_method. Signed circuits and full-period absence evidence cover route. Meter mode sums actual same-register interval end-minus-start deltas, preserving reset/replacement boundaries; logger mode retains mean power and actual seconds, never reintegrates cumulative readings. Record actual calibrated temperature°C/RH%, clock synchronization and coverage gaps for each physical logger; no default limits absent from the actual label. | kWh; W; s; m2; h; ratio; MJ; °C; % | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_clean | cleaning | cleaning_in | Measured source ledger | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; incident_ID; original_ID; portion_ID; incident_time; worked_surface_m2; completed_surface_m2; collected_pasta_kg; collected_film_kg; collection_tray_ID; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_ID; clean_stage_ID; clean_source_extent; clean_stage_assigned_x; clean_assigned_owner_ID; clean_assigned_pool_ID; clean_assigned_version; clean_assignment_proof_ID; clean_source_partition_ID; clean_source_original_x; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_h_x; clean_stage_exchange_property; clean_stage_exchange_unit; clean_included_layers | At actual booking survey the horizontal surface polygons in m2 for original clean_job_ID/pass_ID; freeze the actual positive R_clean_job_m2, original contract and complete disjoint all-beneficiary reservation map with independent signoff and area reconciliation. Each original job has D_clean_job_m2=R_clean_job_m2>0, never worked_surface_m2/completed_surface_m2. Retain every actual booking/travel/setup/operation/failure/cancellation/unused-reservation resource by cleaning_attempt_ID/executed_stage; B_clean_job_x is the complete conserved actual original job resource vector, not predivided by area and not a successful-job forecast. Independently measure worked/completed area and incident pasta/film kg as outcome QA; obtain complete actual formulation/water/tools/laundry/freight/effluent/capital/terminal vectors and each native unit. Exact target/original-pool/version assigned reservations retain actual assigned quantity and proof; direct-only sources evaluate no shared ratio. Exclude merchandise residual treatment and the identical listed store-power/balance/tray/logger stages. Record JOB or FINAL_OWNER per original source/stage, actual exact-assigned raw quantity, original owner/pool/version, native property/unit, proved included layers and disjoint source partition under clean_method. Retain JOB unassigned raw numerators and all exact-owner quantities separately and reconcile them to original source and whole-job B. Restore transport/treatment/capital using their fixed physical methods; exact-assigned raw quantities receive no reserved-area share, which applies only to unassigned JOB sources. B_clean_job_h_x is the original-job target typed raw numerator; complete_method must not multiply it by activity again. | reserved/worked/completed area m2 (independent quantities); geometry m; handoff kg; duration h/s; shares ratio; every vector native property/unit | Every original booking and each attempt/executed stage/abort/cancellation/revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_waste | waste | intact_pack_waste; pasta_waste; film_waste; carton_waste | Measured source ledger | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_pack_target; D_pasta_target; D_film_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; stage_ID; portion_ID; interval_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; incident_ID; original_ID; prefill_record_ID; source_component; endpoint_start_kg; endpoint_end_kg; event_free_proof_ID | Calibrated dispatch gross/tare per consignment, independent pre-treatment receiver net intake and final completed-treatment evidence; preserve all real dispatch/return movements and same-state unique U separately. Independently weigh opening/closing, same retained portions for event-free state changes, real sample exits and recipient fates. No closure-derived mass adjustment. Retain unique original pre-treatment portion intake masses and completion proofs for full-mode U-origin kg at source/consignment/carrier/owner layers; separately measure time-weighted actual portion mass and residence seconds for every partial/handling stage interval at those same layers. D/R/U, original portion-owner maps, actual native n/B/D, complete same-mode child denominators and assigned-layer proofs remain independent; do not use all received R as full-treatment beta or mass-only partial beta. Reuse cp_source original ledger under source_balance for pasta/bag/board states and every pathway. | D/R/U and portion/stock masses: kg; actual stage residence: s; full-treatment driver: unique U-origin kg; partial/handling driver: kg*s; shares: ratio; IDs: identifiers without a physical unit; n_j_unit=D_j_unit: actual original resource/service reference unit of source n_j and provider denominator D_j, retained for each real source; B_j_exchange_units: the actual property/unit of every original B_j exchange, retained separately from n_j/D_j and from driver kg or kg*s | Each event/pass/interval and cutoff revision | Whole pool plus original history and late corrections | Actual store and all served beneficiaries | per reference flow | Calibrations; raw IDs; signed stage/absence evidence; completeness reconciliation |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; logger_support; tray_support | Measured source ledger | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; device_ID; channel_ID; device_interval_ID; physical_device_h; direct_device_h_h; shared_device_h; served_union_m2_seconds_h; all_served_union_m2_seconds; reserved_device_h_h; all_reserved_device_h; actual_model_BOM; scope; source_ID | Record actual installed complete instance, original area/count, original provider reference D_provider_a and complete source vector units; measure every beneficiary exposure and retain all historical versions. Read signed full lifecycle scope/BOM, original maintenance/replacement/freight/terminal records and package exclusions; no catalogue material proxy. Survey actual shell floor, individual shelf-level horizontal surfaces and counter working surfaces in metres with calibrated geometry; retain nonoverlapping cell/time reservations and same-basis expected/actual lifetime histories. Collect actual physical device hours/reservations and logger served union/channel/probes/battery/BOM under device_method. | m2; Item(s); m2*h; device*h; ratio; m; m2*s; h | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | Measured source ledger | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | Measure real unique network intervals, basket/admin event line seconds, image frames, frozen FOV map, bytes*time and independent routine inspection events. Retain direct/shared mode, all beneficiaries, original n/B/D and source-stage exclusions. Count unique originally submitted whole-pack qa_job_ID jobs, not completed valid-result tests. Retain qa_attempt_ID, every actual executed stage, cancellation/failed/no-result status, original one-hot job owner, actual stage activities/units and complete job reference vector. Measure whole-pack sample handoff and all actual lab specimen/carrier fates. Actual lab resources, specimen handling, laboratory capital, freight and sample treatment remain in the observed job vector; original sacrificed pack W/I remains failed_pack and F freight, not repeated in the lab vector. Record capture_n/capture_provider_D as same-unit actual frames and verify separate CPE/router and NVR/media contract/BOM ownership, retaining remote-provider capital/energy coverage. No site safety or standard-conformity claim. | h; s; Item(s); bytes; GB*h; m2*s; ratio | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | Measured source ledger | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | Measure actual source/consignment/event/owner payload*loaded-distance, predeparture frozen causal capacity*empty-distance, and causal capacity*powered-idle-duration at all three layers. Record mode, actual binding kg/m3 evidence, complete mutually exclusive child partitions, original reservations and native provider n/B/D separately. Preserve actual assigned quantities, exact assigned scope and proof for every skipped layer; retain unknown/failed/unused records without renormalization. | payload/reserved capacity: kg or evidenced binding m3; distance: km; idle duration: h; loaded/empty drivers: kg*km or m3*km; powered-idle drivers: kg*h or m3*h; shares: ratio; n_s_unit=D_s_unit: actual provider native activity/reference unit (t*km, vehicle*km or vehicle*h for the corresponding named service); B_s_exchange_units: each original vector exchange property/unit, preserved individually, never substituted by driver units | Each original event and revision | Whole pool plus all lifetime history | Actual all-beneficiary source boundary | per reference flow | Calibrations; original IDs; complete denominator and signed stage scope |
| cp_source | waste | intact_pack_waste; pasta_waste; film_waste; carton_waste | Original source and state ledger | original_ID; portion_ID; source_component; source_event_ID; m0_source_kg; source_opening_kg; source_received_kg; source_returned_kg; source_internal_in_kg; source_handover_kg; source_supplier_return_kg; source_internal_out_kg; source_dispatched_kg; source_sample_kg; source_missing_kg; source_state_change_kg; source_observed_close_kg; endpoint_start_kg; endpoint_end_kg; endpoint_start_time; endpoint_end_time; event_free_proof_ID; prefill_record_ID; net_fill_kg; packaging_component_kg; state; recipient; owner_ID; pool_ID; version; Q | Independently weigh calibrated gross mass at each original receiving gate. Original contents mass uses only prefill_record_ID: a calibrated actual supplier pre-sealing net weight traceable to the SAME original_ID. Without that direct record original-fill/component-source balance stays unverified: never substitute nominal label fill, nutrition or arbitrary sample expansion; count-based original manufacture never infers that unknown mass. Independent destructive QA creates no valid service and its actual sample exit enters source_sample_kg. Supplier backgrounds use whole-original vector OR complete actual component vectors exclusively; do not add a secondary carton already in the whole vector. Descendants retain source IDs, independently weighed transfers and cutoff stocks. Measure state change by independent paired endpoint weights of the SAME identified retained portion in a proved event-free interval, never from closure. Keep actual pasta, full bag and original board source quantities separate; new contamination/water is not original-source mass. | mass kg; time h; count Item(s); shares ratio | Each actual receipt/movement/event-free endpoint and cutoff | Complete original receipt-to-final-fate history | Actual supplier/store and every receiver gate | per reference flow | Raw weights; same-original supplier prefill records; calibration/time stamps; component-vector conservation |
| cp_completion | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; logger_support; tray_support; network_support; payment_support; admin_support; capture_support; storage_support; qa_support; loaded_transport; empty_transport; idle_transport | External source restoration and deduplication ledger | module_ID; source_ID; stage_ID; owner_ID; pool_ID; version; core_raw_x; z_m_x; D_m; external_raw_m_x; W_i; I_i; source_exchange_ID; exchange_identity; exchange_property; exchange_unit; original_activity_unit; original_reference_unit; source_original_n; source_original_D; source_original_B; overlap_source_event_stage_ID; Q | Read every actual external source original activity/vector/denominator, retaining each exchange identity/property/unit and exact source-event-stage. core_raw_x is derived from existing core raw card numerators, not measured again. z_m_x is normalized external quantity; D_m is its actual original reference denominator; external_raw_m_x=z_m_x*D_m. Already raw numerators receive no D_m multiplier. W_i/I_i are same-original actual supplier manufacture/separate inbound vectors with each native exchange unit, never inferred from price/label. Audit exact source-event/time/asset/stage overlaps against core and other modules and retain historical replacements; different provider IDs do not prove disjointness. | Each exchange actual property/unit; original source activity/reference unit; Q in Item(s) | Each original source and revision | Full pool and all original source versions | Actual local and remote provider boundaries | per reference flow | Original vector/denominator; deduplication and replacement audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID); output=Q/Q=1 Item(s), with SKU/quality gates satisfied. Do not subtract revoked acceptance again. | original_ID; final_valid; pool_ID; version; Q | 1 Item(s); service_out |  |
| goods_method | failed_pack | N_F=count(distinct original_ID whose current responsibility is F); failed_pack=N_F/Q. Only when N_F>0 construct the homogeneous per-original manufacture background W_F/N_F using actual supplier original counts/BOM/reference vector, then expand once. If complete original-ID and current-responsibility evidence proves N_F=0, failed_pack does not occur and W_F/N_F is not evaluated; retain N_F_status, zero_failure_evidence_ID and the complete original-ID/responsibility ledger for that pool/cutoff/version. Unknown or incomplete failure status is not zero and blocks this absence branch. F inbound I_F is independently restored by transport_method. Preserve physical goods-only count balance predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing. gross_customer_handovers counts unique(original_ID,event_ID), accepted or never accepted. residual=observed_close-predicted_close: positive is unexplained excess and negative unexplained shortage; do not add residual to observed close. Quarantine is still goods. Condemnation moves goods into held waste once; later dispatch never subtracts goods again. | original_ID; event_ID; responsibility; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID | N_F/Q; independent goods count residual | ghg-product |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h); electricity_in=3.6*E_h/Q MJ where raw q is kWh. Power-logger mode q=sum(mean_W*delta_seconds)/3600000 kWh; interval kWh meter mode uses calibrated closing-opening, never both. Do not integrate an already integrated interval again. | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | Each actual original contract clean_job_ID/pass_ID fixes D_clean_job_m2=R_clean_job_m2>0: the actual measured original service area frozen at booking, with evidenced surface map/job/pool/version. The complete conserved B_clean_job_x includes all actual executed/failed/cancelled/unused-reservation stage resources, including booking/travel/setup followed by abort with worked_surface_m2=completed_surface_m2=0. Never delete resources, apply success factors or divide by zero worked area. Keep each original job B/D independent before compatible raw sums. Actual exact h-assigned R_clean_direct_h_m2 has priority; with no shared amount q_clean_job_h=R_clean_direct_h_m2 and no absent shared ratio is evaluated. With R_clean_shared_m2>0, R_clean_all_m2=sum_all_h(R_clean_target_m2) is the complete disjoint known finite positive same-job reserved-area map for ALL beneficiaries, including failed/cancelled/unused reservations, and R_clean_all_m2=R_clean_shared_m2; q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2. Direct/shared sets are disjoint, with R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2 over the complete original job map. Sources already assigned to the exact target/original-pool/version retain their ACTUAL assigned quantity, never the whole job with an omitted factor; unknown coverage is incomplete. R_clean_h_m2=sum_job(q_clean_job_h); cleaning_in=R_clean_h_m2/Q m2 records native reserved-service activity only. For each original source-stage and matching exchange x, fix clean_source_extent as JOB (not yet assigned to a beneficiary) OR FINAL_OWNER (actual precisely assigned quantity); these scopes are disjoint and complete. B_clean_unassigned_job_x=sum(JOB clean_stage_raw_x); B_clean_exact_h_x=sum(FINAL_OWNER clean_stage_assigned_x with exact owner h/pool/version); B_clean_job_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x). For each original source partition reconcile clean_source_original_x to its complete disjoint JOB and all FINAL_OWNER portions under clean_source_partition_ID, with native property/unit and no double restoration. Unknown or overlapping extent is incomplete, never relabelled JOB. B_clean_job_h_x=(q_clean_job_h/D_clean_job_m2)*B_clean_unassigned_job_x+B_clean_exact_h_x; the typed source contribution is sum_job(B_clean_job_h_x)/Q per matching identity/property/unit. Never multiply the conserved whole B_clean_job_x by q_clean_job_h/D_clean_job_m2: it includes already attributed exact quantities. Other owners exact portions never enter h. FINAL_OWNER retains ACTUAL clean_stage_assigned_x with source/stage/property/unit/original-owner/pool/version and clean_assignment_proof_ID; skip only clean_included_layers already proved applied, never substitute a whole-job amount with its factor omitted. No additional area share, source factor, lifetime fraction or provider-denominator expansion applies to that restored exact raw numerator. If native q_clean_job_h=0 but exact actual resources exist, retain B_clean_exact_h_x/Q directly; do not divide by q_clean_job_h or erase it behind a zero native card. worked_surface_m2/completed_surface_m2 are independent outcome QA only, never denominators or shares. The actual complete service contains its real formulation/water/tools/laundry/cleaning-origin waste-effluent/staff-equipment freight/capital/terminal stages; contract price is not LCI. Exclude listed store power, identical balance/tray/logger lifecycle and merchandise residual treatment; do not duplicate contained water/chemicals/effluent. Each JOB transport/treatment/capital stage first forms an actual original-job raw source under transport_activity/treatment_activity/capital_method, retaining their native denominators and physical drivers; only its unassigned JOB part follows the reserved-service share. A stage already FINAL_OWNER under those physical methods enters only its actual exact-owner raw part above. complete_method consumes these typed B_clean_job_h_x numerators once, without another q/D multiplier. | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; incident_ID; original_ID; portion_ID; incident_time; worked_surface_m2; completed_surface_m2; collected_pasta_kg; collected_film_kg; collection_tray_ID; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_ID; clean_stage_ID; clean_source_extent; clean_stage_assigned_x; clean_assigned_owner_ID; clean_assigned_pool_ID; clean_assigned_version; clean_assignment_proof_ID; clean_source_partition_ID; clean_source_original_x; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_h_x; clean_stage_exchange_property; clean_stage_exchange_unit; clean_included_layers | R_clean_h_m2/Q m2; B_clean_job_h_x; sum_job(B_clean_job_h_x)/Q | ghg-product |
| waste_method | intact_pack_waste; pasta_waste; film_waste; carton_waste | For each disjoint carrier state g, D_g_target is the actual measured target-only dispatch net kg, or D_g_consignment*m_g_target/all_m_g with independently measured complete same-state source masses all_m_g=sum_all(m_g_source)>0; an already target/pool/version-attributed provider amount is its actual assigned D_g_target, never the whole consignment. No repeated source factor. Set g=pack for D_pack_target, g=pasta for D_pasta_target, g=film for D_film_target and g=carton for D_carton_target. output=sum(D_g_target)/Q kg; retain independently measured receiver R_g and its current same-state source map separately, never infer R from D. Held predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg; residual=observed_close_held-predicted_close, positive excess/negative shortage. Never derive state change from residual or infer emissions from wet mass loss. U_g is unique same-state receiver intake net kg finally completely treated, traced to consignment/attempt/return/source, never D by assumption. Use provider U_g/D_provider vector for complete treatment once; actual rejected/partial treatment has actual activity/vector with no full treatment claim. No-movement status edits replace records. | D_g_target; D_pack_target; D_pasta_target; D_film_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | dispatch kg/Q; independent receiver and held-stock QA |  |
| transport_method | all inventory rows | Use transport_activity as the sole controlling source/consignment/event/owner equations, mode-specific drivers, complete child denominators and proved assigned-scope layer skips; its actual layered Inputs apply here without a second allocation rule or separately selected o_c_h. Retain actual native provider n_s/B_s/D_s and their units independently from allocation drivers. F inbound selects only original F portions; supplier/customer/waste returns retain all real attempts. Verify exact loaded/empty/powered-idle provider coverage; uncovered stages use the already named disjoint loaded_transport/empty_transport/idle_transport activities. Asset freight enters V_a before one lifetime fraction, with covered stages excluded from duplicate modules. | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | typed raw transport numerator | ghg-product |
| complete_method | all inventory rows | For each matching exchange identity/property/unit x restore external normalized z_m_x to original raw numerator z_m_x*D_m; actual raw numerator stays raw. Attribute each actual source once under shared_method/capital_method/support_method/transport_method. RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q. Core raw includes F manufacturing expansion and electricity already present; do not lose or add them twice. Deduplicate by original source/event/asset/time/lifecycle stage, not provider ID only. Never sum kg with MJ or add normalized values to raw. Use each named support card with its actual identity and original denominator; all present model/provider records must be complete. GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q is optional separately named system; S is not required for completing RETAIL. | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x; optional GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; logger_support; tray_support | D_a is original actual installed area/count; V_a_x=(D_a/D_provider_a)*B_a_x or actual already-complete raw V_a_x, mutually exclusive. f_a_h=e_a_h/L_a; at final retirement f_a_h=e_actual_a_h/all_history_e. activity_a_h=D_a*f_a_h/Q in original D_a_unit; provider unit vector=V_a_x/D_a; expansion=f_a_h*V_a_x/Q once. Apply capital_method for complete stage package and every historical replacement delta, never a second D_a or retirement residual shortcut. | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| direct_branch | all inventory rows | Direct-only source records use attributed_n=direct_n_h and never evaluate an absent shared denominator. With shared_n>0, attributed_n=direct_n_h+shared_n*d_h/all_driver; all_driver=sum of every actual beneficiary same-unit d_h must be complete, known, finite and positive, including idle/failed/unused reservations. Unknown driver coverage is incomplete; never renormalize known portions. Source quantities direct_n_h/shared_n are typed aliases of q_direct_h/q_shared for electricity and R_clean_direct_h_m2/R_clean_shared_m2 for cleaning, not duplicate measurements. For transport and treatment each direct map retains its actual assigned quantity. This branch does not remove the mandatory positive lifetime L_a or all_history_e in capital_method. Apply this branch to actual shared utility, cleaning, network/admin/payment/security/QA and transport maps. | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | For each actual source retain provider_B_x/provider_D and actual_n in the same original unit; expand attributed_n/provider_D*provider_B_x once. network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds (network source actual hours); payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds (unique original authorization attempts); admin_h_h uses the same line-time event map for actual processing hours. capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds with a disjoint frozen full-FOV map including empty reservations. storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600); bytes_per_GB=10^9 for GB, not GiB. Preserve original capture map for each stored packet; storage does not reassign capture. qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID). One original whole-pack contract job has a frozen evidenced one-hot original-purpose owner/pool; qa_job_owner_h is 1 for that owner and 0 for other proved owners, never inferred from later acceptance or S/F/T/O changes. Count aborted/no-valid-result jobs as submitted jobs; a status edit or repeated qa_attempt_ID under the same job does not add another job. Each job has qa_job_D=1 Item(s) and actual qa_job_V_x=sum of its uniquely identified executed-stage resource vectors over ALL attempts, including setup, reservation/idle, failures, cancellation handling, actual lab transport and specimen/carrier fates. For shared stage resources use attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds, with direct_branch and complete same-unit measured reserved processing seconds across all job beneficiaries, including unused/failed reservations; then expand attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x once. Bind each original job to its own observed stage-composition provider vector qa_job_V_x/qa_job_D; retain separate job/state provider records before compatible raw sums. No valid result or zero completed tests never deletes actual stage resources and never permits a full successful-inspection factor. A separately ordered inspection contract has a new qa_job_ID but retains the actual qa_original_ID if the same unopened original is physically resubmitted; an actual new pack alone has a new original_ID. All repeat attempts, real dispatch/return event IDs and specimen processing retain original manufacture responsibility without a second F original; sampled_exit_kg and actual_returned_kg record each actual distinct movement once, never a status edit. Only when shared source is present evaluate its complete positive denominator under direct_branch. Network excludes the separately recorded payment/admin/security backend stages. Capital/local-power exclusions apply ONLY to the exact original local-store source/asset/stage already in building_support, shelf_support, counter_support, lighting_support, checkout_support, camera_support, admin_device_support or electricity_in; record those excluded source IDs and stages. Each remote network/bank/backend/capture/storage/lab provider retains its own necessary building, equipment, energy, maintenance, freight and end-of-life inside the actual complete service background. A different provider ID alone does not establish disjointness. Local router/modem/CPE lifecycle belongs exclusively to the actual network_support endpoint-connection contract, with its complete real object/model/BOM, manufacture/installation, maintenance/replacements, asset freight and terminal treatment; local recorder/NVR/storage media lifecycle belongs exclusively to the actual storage_support GB*h contract under the same complete-object requirements. Record local_hardware_ID, hardware_owning_row, hardware_contract_ID and exact original hardware_stage; camera_support and checkout_support expressly exclude those separate hardware objects, and network/storage exclude the already metered store electricity. The complete service vectors must evidence hardware lifetime allocation with capital_method, original denominators and all-history corrections; source-interval-to-SKU attribution occurs once and already final-owner-assigned source quantities retain their actual assigned amount. Missing contract/BOM/stage coverage remains unverified, never zero or an assumption that a camera/checkout contains it. Capture is one actual processed frame Item(s): capture_n_unit=capture_provider_D_unit=Item(s), and capture_provider_D counts actual frames, not jobs or seconds; use the actual capture provider_B_x/capture_provider_D vector, with actual distinct frame_ID counts. The direct frame_ID set and raw shared-source capture_n frame_ID set are disjoint and together reconcile to the original source frame ledger; capture_n is the measured shared set, not a whole-source count repeated after direct subdivision. For a direct-only frame source do not evaluate the shared-FOV denominator. qa_original_ID is the same original_ID in cp_goods, not a new pack identity. Storage remains actual retention in decimal GB*h as defined above; do not infer provider vectors from frame counts or storage charges. Merchandise manufacture is excluded from these services, with F original manufacture separately in failed_pack. qa_stage_reserved_seconds applies only to genuinely causal same-stage staff/processing/device resources; it cannot override transport, treatment or capital physics. Lab freight uses transport_activity mode-matching at every layer; specimen full/partial treatment uses treatment_activity; complete equipment vectors use capital_method lifetime once. The complete job vector reuses those actual attributed sources without another target share. Exact stage/job/original-owner/pool assigned sources retain their actual assigned quantity and skip only proved included layers. | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | Map source s -> consignment c -> original event e -> original owner h with persistent source/segment/mode/pool/version records. Fix capacity_basis=kg, or m3 only with actual binding-volume capacity_binding_evidence_ID; never mix kg and m3 in a parent denominator. Preserve the SAME source_mode at all three layers. Loaded mode: d_s_c=payload_s_c*loaded_km_s_c; d_c_e=payload_c_e*loaded_km_c_e; d_e_h=payload_e_h*loaded_km_e_h, with actual carried payload and actual segment distance for each child. Empty mode: d_s_c=causal_reserved_capacity_s_c*empty_km_s_c; d_c_e=causal_reserved_capacity_c_e*empty_km_c_e; d_e_h=causal_reserved_capacity_e_h*empty_km_e_h; every capacity is the causally bound reservation frozen before that departure under reservation_freeze_ID, including failed/unused reservations. Powered stationary-idle mode: d_s_c=reserved_capacity_s_c*idle_h_s_c; d_c_e=reserved_capacity_c_e*idle_h_c_e; d_e_h=reserved_capacity_e_h*idle_h_e_h, using measured idle duration and actual causal reserved capacity for that interval, including failed/unused reservations. No empty leg reuses loaded payload shares, and no idle layer uses distance0 or time alone. At each exact parent all_d_s=sum_all_c(d_s_c), all_d_c=sum_all_e(d_c_e), all_d_e=sum_all_h(d_e_h); alpha_s_c=d_s_c/all_d_s, beta_c_e=d_c_e/all_d_c, gamma_e_h=d_e_h/all_d_e, and o_c_h=sum_e(beta_c_e*gamma_e_h). Within each exact physical scope reconcile all_d_c=d_s_c and all_d_e=d_c_e; gaps or overlaps remain incomplete, never forced to close. Child records form a complete disjoint partition of that parent's actual same-mode scope; shared denominators must be known, finite, positive and same-unit. Do not renormalize around unknown children. If complete zero_child_evidence_ID proves a child driver and assigned quantity are zero, no exchange occurs for that child and its zero-denominator descendant ratios are not evaluated; any actual positive activity or unknown child remains recorded and incomplete unless a proved direct assignment applies. A proved direct-only layer retains its actual assigned activity under direct_branch without evaluating a zero/absent shared ratio. SOURCE mode starts actual whole n_s: q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h). CONSIGNMENT mode starts actual assigned q_s_c for the exact source/segment/mode/consignment and skips only a proved included alpha: q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h). FINAL_OWNER mode retains actual assigned q_s_h only for its exact source/segment/mode/event/owner/pool/version. assigned_scope, included_layers and assigned_layer_proof_ID must prove each skipped layer and actual assigned quantity; a broader source or consignment amount never becomes a target quantity merely by omitting its factor. Every unproved downstream layer still uses its mode-matched ratio once. Freeze support/reverse event ownership when activity occurs; later goods S/F/T/O changes select original merchandise inbound I_F only and do not rewrite performed support/reverse activity ownership. Native actual activities n_s/q and provider B_s/D_s remain separate; expand q_s_h*B_s/D_s once. loaded_tkm_h=q_s_h for a t*km provider (actual kg*km/1000 only when the original native activity is kg*km); empty_vkm_h=q_s_h for vehicle*km; idle_vh_h=q_s_h for vehicle*h. Exact complete providers need source-bound loaded/empty/idle activity and original denominator evidence; covered stages are not added again. Record n_s_unit=D_s_unit as the actual provider-reference activity unit and B_s_exchange_units for every original vector exchange; allocation-driver kg*km/m3*km/kg*h/m3*h never replaces these native units. | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; mode-matched alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | intact_pack_waste; pasta_waste; film_waste; carton_waste | Keep dispatch D_g_target, independently weighed pre-treatment receiver R_g and unique proven-completed original-intake U_g independent. Use portion_ID and completion_proof_ID to identify each original same-state PRE-treatment intake portion p: U_p is its independently measured intake net kg only when that exact portion is subsequently proved fully treated, never post-treatment ash, dispatch D, all received R or a second return/attempt/status record. No proved completion means no full-treatment allocation; actual failed/unknown activities remain recorded and unknown completion is incomplete. For full source j use U-origin kg at EVERY layer: u_j_c=sum_p_in_j_c(U_p); u_c_g=sum_p_in_c_g(U_p); u_g_h=sum_p_in_g_h(U_p). The p_in_j_c, p_in_c_g and p_in_g_h sets are disjoint partitions of only those completed original intake portions in the same source j/stage and exact parent consignment/carrier/owner scope. U_j_all=sum_all_c(u_j_c), U_c_all=sum_all_g(u_c_g), U_g_all=sum_all_h(u_g_h); alpha_j_c=u_j_c/U_j_all, beta_c_g=u_c_g/U_c_all, gamma_g_h=u_g_h/U_g_all. Rejected, incomplete and merely received portions never enter these completed-U denominators, including at the carrier or owner layer. Original event-owner provenance comes from the frozen complete portion_owner_map_ID at condemnation/discard, not later sales or an arbitrary new owner; unknown portion provenance is not filled by renormalizing known portions. For rejection/handling/partial-stage resource source j, fix the actual stage_ID and actual physical portion interval: k_j_c=sum_p_interval_in_j_c(stage_mean_portion_kg*stage_portion_residence_s); k_c_g sums the SAME actual-stage kg*s records for that consignment/carrier; k_g_h sums the SAME actual-stage kg*s records for that carrier/original event-owner. stage_mean_portion_kg is the independently observed time-weighted mean actual portion mass during its measured stage_portion_residence_s, not old receipt kg or a closure-derived mass. Preserve actual stage/state/time observations and changes; unresolvable interval mass/provenance remains incomplete. K_j_all=sum_all_c(k_j_c), K_c_all=sum_all_g(k_c_g), K_g_all=sum_all_h(k_g_h); alpha_j_c=k_j_c/K_j_all, beta_c_g=k_c_g/K_c_all, gamma_g_h=k_g_h/K_g_all. For the same exact parent scope reconcile U_c_all=u_j_c and U_g_all=u_c_g in full mode, and K_c_all=k_j_c and K_g_all=k_c_g in partial mode; gaps/overlaps are incomplete, not a forced correction. A partial/handling layer never switches to receipt-kg-only or owner-reference-kg-only shares. Complete and partial source pools must be physically disjoint measured stage/resource records, reconcile to their original source totals and never duplicate the same resource in both modes; an unsplit all-receipts provider vector cannot be relabelled as a completed-U-only source. Every shared denominator covers ALL actual children of that parent, is known finite positive and mode-consistent (kg for full, kg*s for partial); retain rejected/failed/unused causal records without hiding unexplained source resources. A proved-zero child with zero_child_evidence_ID has zero full/partial assigned quantity and no descendant ratio is evaluated for that absent allocation; reject/handling/partial real resources remain in their own actual source records, and unknown is never zero. Direct-only layers use actual proved assigned quantity under direct_branch without 0/0, not a new optional modeller-selected driver. Keep actual n_j and native provider B_j/D_j independent of these drivers. SOURCE: q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h). CONSIGNMENT: start actual assigned q_j_c and skip only proved alpha, retaining beta/gamma. CARRIER: start actual assigned q_j_g and skip only proved alpha/beta, retaining gamma. FINAL_OWNER: retain actual assigned q_j_h only for exact source/stage/mode/portion/event/owner/pool/version. assigned_scope, included_layers and assigned_layer_proof_ID must prove each included layer and actual assigned quantity; unproved downstream layers apply once, and whole-source quantities never substitute for assigned quantities. Expand actual attributed raw numerator q_j_h*B_j/D_j once. For the waste-output provider restore these disjoint full/partial vectors to raw totals, add only matching identity/property/unit, then divide by original dispatch D_g_target once; output D_g_target/Q expands to treatment numerator/Q. Use an original historical dispatch denominator and original owner/pool/version for late treatment corrections; current period dispatch0 is not a new denominator. Never apply a universal full-treatment factor to D or R, infer U from them, or add a duplicate Product treatment input beside this Waste output. Record n_j_unit=D_j_unit as that actual source resource/service reference unit, and B_j_exchange_units as each original vector exchange property/unit; full kg and partial kg*s are allocation drivers only, not replacements for native source or vector units. | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units | q_j_h; q_j_h*B_j/D_j; full U-origin kg or partial-stage kg*s layer-attributed treatment vectors | ghg-product |
| source_balance | intact_pack_waste; pasta_waste; film_waste; carton_waste | For each actual source_component separately: source_predicted_close=source_opening_kg+source_received_kg+source_returned_kg+source_internal_in_kg-source_handover_kg-source_supplier_return_kg-source_internal_out_kg-source_dispatched_kg-source_sample_kg-source_missing_kg+source_state_change_kg; source_residual=source_observed_close_kg-source_predicted_close, positive unexplained excess and negative shortage. Opening/quarantine/condemnation replaces internal states, never another exit; matched internal event IDs cancel in rollup. source_state_change_kg=endpoint_end_kg-endpoint_start_kg only for the SAME retained portion with valid event_free_proof_ID. Independently weigh aggregate close for QA; never add a residual back to observed mass. m0_source_kg uses cp_source same-original direct records; unknown is unverified, never label mass. Whole-original S/F/T/O background ownership is independent. cp_source and cp_waste reuse original records, without duplicate measurement or normalization. | original_ID; portion_ID; source_component; source_event_ID; m0_source_kg; source_opening_kg; source_received_kg; source_returned_kg; source_internal_in_kg; source_handover_kg; source_supplier_return_kg; source_internal_out_kg; source_dispatched_kg; source_sample_kg; source_missing_kg; source_state_change_kg; source_observed_close_kg; endpoint_start_kg; endpoint_end_kg; endpoint_start_time; endpoint_end_time; event_free_proof_ID; prefill_record_ID; net_fill_kg; packaging_component_kg; state; recipient; owner_ID; pool_ID; version; Q | Physical source residual and independent ownership ledger |  |
| device_activity | balance_support; logger_support; tray_support | Apply fixed physical-device interval attribution in device_method; f_a_h=e_a_h/L_a, replaced at retirement by e_actual_a_h/all_history_e. Expand f_a_h*V_a_x/Q once under capital_activity and replace all history under capital_method; general area exposure is not the physical-device lifetime unit. | device_ID; channel_ID; device_interval_ID; physical_device_h; direct_device_h_h; shared_device_h; served_union_m2_seconds_h; all_served_union_m2_seconds; reserved_device_h_h; all_reserved_device_h; actual_model_BOM; reserved_interval_h; e_a_h; L_a; all_history_e; scope; source_ID; stage_ID; pool_ID; version; Q; f_a_h; e_actual_a_h; V_a_x | Actual device-hour attribution and f_a_h*V_a_x/Q | ghg-product |
### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | Each row needs exact actual identity/type/state/property/unit and official original direct-read UUID evidence before binding; no UUID is inferred. Unbound candidate rows need matching quantity and provider boundary completion. | Row-specific original and receipt; actual provider vector |
| coverage_gate | all inventory rows | Known absence needs full-period direct/shared/landlord evidence. Unknown is incomplete. Physical gross movements, final-valid acceptance and S/F/T/O ownership are independent. Match all protocol flow_role rows to their own process and reuse ledger IDs without duplicate normalization. | Signed complete ledgers; protocol audit; revision history |
| carton_stock | carton_waste | Track original carton_ID and independent as-received carton net kg at receiving, excluding straps/film/packs and retaining actual moisture state; dry means ambient dry storage, never an oven-dry correction. carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change; carton_residual=carton_observed_close-carton_predicted_close, positive excess/negative shortage. Breaking down a carton or condemnation is internal goods-to-held state only, not another exit. Measure state change from event-free paired weights of the same retained identified portions; never solve it from closure. Manufacturing remains once inside the verified original W_i vector; current carton wet kg is not a new manufacturing input. | Calibrated source receipts and all transfer paths; matched carton/consignment IDs; independent endpoint weights |
| support_gate | all inventory rows | No complete RETAIL claim until capital, operation, IT/security/payment/admin, cleaning, routine QA, freight and real waste source rows satisfy complete_method and scientific review remains pending until independent review. | Named atomic support records; vector-stage deduplication; review record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | Enforce scope and route for group237 original dry-pasta packs; wet mass is not dry matter and food breakage is not automatically discard. No safety certification claim. | un-cpc-62229; dececco-spaghetti12 |
| validate_ledgers | all inventory rows | Reconcile independent original count and held-waste mass, investigate signed residuals and confirmed missing separately, cancel matched internal transfer IDs in rollup, retain zero-output pools. Require receiver gate R and unique treated U, not dispatch D substitution. |  |
| validate_complete | all inventory rows | Require exact compatible raw source sums then one Q; all stage ownership, provider denominators, asset historical replacements, no double allocation, and bilateral row/rule/protocol/input alignment. Incomplete modules/identity/unknown observations remain explicit, never passing by default. | ghg-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched narrower pasta-counter RETAIL only after fixed completion and identities; optionally separately named GOODS |
| excluded_use | Whole-leaf food retail; other foods; cold-chain route; product manufacture alone; complete claim with unverified records |
| required_metadata | SKU/region/lot/BOM; gates; Q/pool/version; all sources/providers/denominators; S/F/T/O; route evidence |
| required_quality_disclosure | Unbound identities; unverified named support records; unresolved observed residuals; scientific review pending |
| update_trigger | SKU/formula/original-bag/provider/boundary/lifetime change; late returns or acceptance; source correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62229 | official_guidance | UNSD CPC Version3.0 62229, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62229 | Group237 pasta classification and narrower relation only; no whole-leaf equivalence. |
| dececco-spaghetti12 | standard | De Cecco, Spaghetti n°12, 500g, SKU QSXE012, https://shop.dececco.com/en-ie/product/spaghetti-n-12-pasta-shop-de-cecco; retrieved2026-11-02 | Actual manufacturer configuration, semolina identity and heat/light/damp cautions only. Not store/lot/BOM/quantity/LCI proof; nutrition is not recipe. |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General subdivision and physical-relationship allocation only; this PCR fixes actual protocols and does not claim whole-standard conformity. |
