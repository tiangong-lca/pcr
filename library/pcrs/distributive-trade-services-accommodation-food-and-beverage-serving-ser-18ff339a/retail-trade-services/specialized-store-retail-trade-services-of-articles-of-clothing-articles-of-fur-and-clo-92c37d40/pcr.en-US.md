---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized apparel-store counter retail of new unprinted cotton crew-neck T-shirts

## 1. Scope and Applicability

This PCR defines the incremental physical counter service for one precisely configured garment. The narrow admitted route, original-source responsibility and all named support methods are fixed in the supported rules below.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40 |
| classification_refs | CPC 3.0 62233; narrower; Specialized store retail trade services, of articles of clothing, articles of fur and clothing accessories |
| covered_products | Specialized apparel-store counter service for one factory-new complete unprinted cotton-body knitted short-sleeve crew-neck T-shirt; colour/size/brand and actual construction define g |
| excluded_products | Other garment constructions/fibre bodies, fur/headgear/accessories; trial-wearing/alteration/laundering/printing/customization; wholesale/online/delivery |
| representative_product | Fruit of the Loom ORIGINALT0610820 whiteM is a commercial case only, not mandatory brand/size/colour, full fibre/finish/BOM, actual mass or LCI |
| production_route | Manual receiving; folded dry shelf presentation; attended specialized apparel counter; customer collection; actual quarantine/return/disposition |
| market_state | Factory-new complete cotton-labelled garment; no nominal fibre/gsm/size to mass or LCI conversion |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Specialized apparel-store counter retail of one unprinted cotton crew-neck T-shirt garment |
| How much | One final-valid original garment retail service |
| How well | Actual correct colour, size-system/size, style and lot for the declared g, complete garment and disclosed accepted condition, qualified counter handover |
| How long or cycle | Prospectively fixed homogeneous pool/cutoff; original late-correction history |
| reference_flow_link | service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized apparel-store counter retail service for one unprinted cotton crew-neck T-shirt garment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual style/region/lot/revision; actual colour and size-labelled unprinted complete cotton-body garment; actual sewn/attached labels and full original package BOM; same-original direct garment/package receiving masses; physical specialized apparel-store counter channel; no-tryon/no-treatment full-period route; receiving/custody/final-acceptance gates; pool/cutoff/version and late revisions; gross events and independent S/F/T/O; actual sample/return/discard states; full native source/support denominators and owners; unverified identities and scientific status |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_garment | Number of items | Item(s) | One complete garment service is one Item(s), not carton/set/component count; native masses/transport/time stay independent. |
| normalization | all inventory rows |  |  | All final inventory amounts use per reference flow and basis_kind reference_flow, one final Q division; original raw ledgers remain unnormalized. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual complete homogeneous garment and original packing at store receiving |
| starting_condition_role | Custody origin with F manufacture at supplier dispatch and independent inbound |
| product_classification_scope | CPC 3.0 62233; narrower; apparel group 282 |
| recursive_input_rule | No recursive retail service; failed_garment is actual Product manufacture input |
| upstream_dataset_requirement | Actual whole original W_i/BOM/native D and independent inbound I_i; S only separately named GOODS |
| disclosure | Fixed named complete methods; actual providers/quantities/identities unverified pending collection |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | Admit factory-new unprinted cotton-body knitted short-sleeve crew-neck complete T-shirts at physical specialized apparel-store attended counters with customer collection. Colour, size and brand vary by actual g; verify actual fibre/body and collar/thread/label/finish constituents, knitting/sewing/dye/finish route, regional lot/revision, size system, colour, full garment and original shipment-packaging BOM. A garment, not a case/pack/set, is one reference. Verify actual assortment, stock and channel independently; manufacturer catalogue proves no site, lot, quantities, LCI or sealed state. This is a narrower cotton T-shirt subset of apparel282, not fur/headgear/accessories. Exclude other fibre-body/garment constructions, printed/customized clothing, trial-wearing, alteration, laundering, wholesale, online dispatch and delivery. | un-cpc-62233; fruit-original-t |
| class_scope | all inventory rows | Reusable class: complete new unprinted cotton-body knitted short-sleeve crew-neck T-shirts, dry folded shelf/manual physical specialized apparel-counter retail without trial-wearing. Actual size/colour/material constituents, dye/finish and pack are separately evidenced g; no whiteM/model gate and no nominal gsm-to-garment mass conversion. Define homogeneous garment configuration g before collection by manufacturer/site/region, cotton knit-body composition and construction, collar/thread/label constituents, knitting/sewing/dye/finish route, lot/revision, actual colour and size system/label, complete original garment/packing BOM, directly measured same-original garment and package net masses, storage and acceptance specification. A cotton fibre knit body is required; blended-fibre bodies are a distinct material route requiring a reviewed extension, not inferred equivalent from the cotton-labelled case. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-62233; fruit-original-t |
| garment_route | all inventory rows | The admitted route is manual receiving/count/label/visual-size inspection, folded dry shelf presentation, attended counter and collection, quarantine/actual reverse events. No carton-opening tool (actual hand opening only), garment hanger, body try-on, worn demonstrator/mannequin garment, alteration, printing, laundering, drying, steaming, ironing, fragrance application or customer-added packaging is admitted. Require signed full-period event/zone/staff/customer-access evidence, including rejected requests, closed/idle/temporary/shared spaces; no absent-process zero from a manufacturer care label. Actual opened/externally handled returns remain specifically identified quarantine goods with independent acceptance and S/F/T/O responsibility, never automatically Waste/F; re-entry as factory-new requires documented actual no-use/no-treatment condition and qualified acceptance. A used/altered/washed item or still-valid-S consumer takeback requires its actual separately declared purpose/state extension before route completeness, not relabelling as a factory-new sale. | fruit-original-t |
| facility_gate | all inventory rows | Prove full-period absence of all serving space heating/cooling including purchased/nonrefrigerant heat, stationary combustion and refrigerant plant across direct/shared/landlord/leased/temporary/standby areas and open/closed/idle/maintenance intervals. Unknown is incomplete. Actual lighting, retail IT/security/network and named logger are included, not excluded as plant. Electricity-only operation must never claim HVAC/fuel/refrigerant coverage. No dedicated goods-handling vehicle or printed receipt/retailer label/added carrier; actual digital receipt/label reading remains covered. New actual processes need named aligned cards/protocols and fixed methods before completeness. | ghg-product |
| original_responsibility | failed_garment; service_out | RETAIL includes incremental receiving-to-counter/reverse/support plus failed F original manufacture W_F and independent F inbound I_F. Each original_ID has exactly one current S final-valid success, F terminal retail failure/routine sacrificed QA, T named continuing transfer owner, or O open responsibility. W_i is the complete actual original garment/labels at supplier dispatch plus its exclusive original packing share; actual provider native B_i/D_i is distinct from count. W_F=sum_F(W_i), N_F=count_F(original_ID); failed_garment activity N_F/Q expands W_F/N_F once only if N_F>0. Exhaustive proved N_F=0 omits that expansion, never 0*(W_F/0). Unknown F blocks completeness. Successful S W/I is outside incremental RETAIL and may be added once in separately named GOODS; T/O retains explicit continuing responsibility and cannot disappear. Manufacturer fabric/care/pack/certification/zero-landfill claims are not actual garment mass, source composition fractions, emission factors, exact box count or approval. Different environmental vector components are not split by nominal fibre mass. | ghg-product |
| support_scope | all inventory rows | The named complete object lifecycles cover shell/fixed fittings, actual shelf/counter/light/checkout/camera/admin computer/CPE/NVR/logger/balance/tape. Every actual model/BOM/source/native D and disjoint stage is collected; no existing complete provider is invented. Building excludes the separately named objects and their same stages. Whole-object manufacture/installation, real repairs/calibration/replacements, asset freight and observed terminal carrier/treatment belong to capital_method; provider own remote capital/power stays in digital/QA/cleaning providers unless exact same local source/stage is proved already included and exclusively separated. Garment sample manufacture W/I is excluded from QA vector and belongs to failed_garment/F inbound. Actual local electricity is excluded from all capital vectors. All floor-cleaning supplies/water/effluent/tools/staff/freight/treatment are in the measured original cleaning job; no duplicate standalone current cleaning quantities. Dedicated incremental LCA-only study equipment may be excluded only under a prospectively fixed separate purpose and original activity record, never ordinary retail QA relabelled later. | ghg-product |
| carrier_scope | garment_waste; package_waste; treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | Waste requires actual discard decision plus physical carrier/state and recipient, not a customer refund, opening or quarantine. garment_waste is an actual complete garment with actual remaining sewn/attached labels, not pure cotton by assumption. package_waste is one complete original shipment carton with actual full closures/labels/inner packing kept together and signed receiver acceptance for those constituents; original source components and all final fates must reconcile. No detached tag, offcut, separated wrapper, mixed floor waste or other new carrier is silently contained. If physically separated, add its concrete bilingual row/protocol before completeness. Physical waste outputs record measured dispatch; treatment burdens expand only from linked actual treatment inputs with carrier/portion IDs, never twice from both waste-link and service input. Actual unknown receiver/completion or missing components remain incomplete. | ghg-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Garment counter retail | required | Actual process and signed presence/absence; unknown incomplete | Garment counter retail | Q |
| residual | Actual held-carrier dispatch | conditional | Actual process and signed presence/absence; unknown incomplete | Actual held-carrier dispatch | Q |
| capital | Named complete physical-object lifecycles | required | Actual process and signed presence/absence; unknown incomplete | Named complete physical-object lifecycles | Q |
| digital | Named digital operational services | required | Actual process and signed presence/absence; unknown incomplete | Named digital operational services | Q |
| cleaning | Original floor-cleaning job | required | Actual process and signed presence/absence; unknown incomplete | Original floor-cleaning job | Q |
| qa | Original garment inspection job | conditional | Actual process and signed presence/absence; unknown incomplete | Original garment inspection job | Q |
| freight | Actual mode-specific freight | conditional | Actual process and signed presence/absence; unknown incomplete | Actual mode-specific freight | Q |
| treatment | Actual complete and partial carrier treatment | conditional | Actual process and signed presence/absence; unknown incomplete | Actual complete and partial carrier treatment | Q |

### Process: Garment counter retail (`retail`)

#### Inputs

##### Product flows

###### Alternating-current electricity at the store supply meter (`electricity_in`)

Actual electricity for manual receiving, folded-stock presentation, counter, lighting and local retail IT/security; store source meters exclude complete external support-source electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*E_h/Q MJ
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: ghg-product

###### Complete original unprinted cotton crew-neck T-shirt garment at supplier dispatch, failed retail responsibility (`failed_garment`)

One original complete garment source, including actual sewn labels, attached tags and its conserved original packaging share, for each current F original; W_F/N_F expands once only when N_F>0.

- Selected flow: Complete original unprinted cotton crew-neck T-shirt garment at supplier dispatch, failed retail responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: fruit-original-t

#### Outputs

##### Product flows

###### Specialized apparel-store counter retail service for one unprinted cotton crew-neck T-shirt garment (`service_out`)

One distinct original garment with final valid qualified handover is one service, independent of shipment/carton counts.

- Selected flow: Specialized apparel-store counter retail service for one unprinted cotton crew-neck T-shirt garment
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_goods`
- Sources: ghg-product

###### Actual complete unaltered unprinted cotton-body crew-neck T-shirt garment handed back to its supplier (`supplier_custody_out`)

Gross real supplier handover pairs (original_ID,event_ID), independent of continuing T/F/S/O background and financial status; no new manufacture characterized from this custody satellite.

- Selected flow: Actual complete unaltered unprinted cotton-body crew-neck T-shirt garment handed back to its supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_supplier_handover/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: ghg-product

###### Actual complete unprinted cotton-body crew-neck T-shirt garment handover to external recipient without final-valid acceptance (`external_custody_out`)

Actual unique physical handover pairs finally classified as not accepted, including later revocation without a new movement. Actual recipient/custody/state and independent W/I responsibility remain explicit; never fictional retailer waste.

- Selected flow: Actual complete unprinted cotton-body crew-neck T-shirt garment handover to external recipient without final-valid acceptance
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_external_invalid_handover/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: ghg-product

### Process: Actual held-carrier dispatch (`residual`)

#### Outputs

##### Waste flows

###### Discarded complete unprinted cotton-body crew-neck T-shirt garment with its actual remaining sewn labels and attached tags (`garment_waste`)

Actual discarded whole garment carrier, not every returned or opened garment. Whole-carrier dispatch and unique completely treated pre-intake portions are independent.

- Selected flow: Discarded complete unprinted cotton-body crew-neck T-shirt garment with its actual remaining sewn labels and attached tags
- Flow property / unit: Mass / kg
- Amount rule: D_garment_h/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: ghg-product

###### Discarded complete original garment-shipment carton with its closures, labels and retained original inner packing (`package_waste`)

One actual identified original shipment package retained as a complete physical carrier after unpacking; whole-package receiver acceptance and constituent BOM are mandatory.

- Selected flow: Discarded complete original garment-shipment carton with its closures, labels and retained original inner packing
- Flow property / unit: Mass / kg
- Amount rule: D_package_h/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources: ghg-product

### Process: Named complete physical-object lifecycles (`capital`)

#### Inputs

##### Product flows

###### Complete served apparel-store shell and fixed-fitting lifecycle (`building_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete served apparel-store shell and fixed-fitting lifecycle
- Flow property / unit: Area / m2
- Amount rule: A_building_h/Q m2
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete folded-garment storage/display shelving lifecycle (`shelf_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete folded-garment storage/display shelving lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_shelf_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete attended apparel counter lifecycle (`counter_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete attended apparel counter lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_counter_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete store lighting luminaire lifecycle (`lighting_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete store lighting luminaire lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_lighting_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete checkout and label-inspection terminal lifecycle (`checkout_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete checkout and label-inspection terminal lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_checkout_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete retail security camera lifecycle (`camera_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete retail security camera lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_camera_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete store administration computer lifecycle (`admin_device_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete store administration computer lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_admin_device_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete store network customer-premises equipment lifecycle (`cpe_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete store network customer-premises equipment lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_cpe_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete security recorder with actual storage-media lifecycle (`nvr_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete security recorder with actual storage-media lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_nvr_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete physical temperature/RH logger lifecycle (`logger_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete physical temperature/RH logger lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_logger_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete local dispatch/receiving balance lifecycle (`balance_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete local dispatch/receiving balance lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_balance_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete local garment/geometry measuring tape lifecycle (`tape_life`)

One actual homogeneous model/BOM object, with manufacture/installation, real maintenance/calibration/replacements, asset freight and actual terminal carriers/treatment. capital_method fixes its independent source denominator and lifetime exposure.

- Selected flow: Complete local garment/geometry measuring tape lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_tape_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

###### Complete reusable garment-waste collection container lifecycle (`collection_container_life`)

The actual tare_container_ID used for held garment/package weighing, with complete body/lid/liner/label/BOM, manufacture/installation, real cleaning/calibration/repair/replacement, container freight and terminal carriers/treatment. Original manufacturer carton is excluded.

- Selected flow: Complete reusable garment-waste collection container lifecycle
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_collection_container_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: ghg-product

### Process: Named digital operational services (`digital`)

#### Inputs

##### Product flows

###### Actual store internet connection service (`network_in`)

Unique original connection intervals, including idle/failure; reserved endpoint-connection seconds partition shared intervals.

- Selected flow: Actual store internet connection service
- Flow property / unit: Time / h
- Amount rule: n_network_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: ghg-product

###### Executed checkout inventory-record backend processing service (`backend_in`)

Actual executed processing and reserved failed/unused processing, distinct from internet access.

- Selected flow: Executed checkout inventory-record backend processing service
- Flow property / unit: Time / h
- Amount rule: n_backend_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: ghg-product

###### Actual payment authorization-attempt service (`payment_in`)

One unique actual authorization attempt; basket line processing shares sum to one and failed/repeated attempts remain.

- Selected flow: Actual payment authorization-attempt service
- Flow property / unit: Number of items / Item(s)
- Amount rule: n_payment_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: ghg-product

###### Executed retail administration processing service (`admin_in`)

Actual source-resolved administrative processing, including failed and closed-period work.

- Selected flow: Executed retail administration processing service
- Flow property / unit: Time / h
- Amount rule: n_admin_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: ghg-product

###### Actual retail security image-frame capture-production service (`capture_in`)

Distinct actual frame_IDs, frozen disjoint field-of-view beneficiary footprint map, and independently measured original frame provider vector.

- Selected flow: Actual retail security image-frame capture-production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: n_capture_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: ghg-product

###### Actual security image storage byte-time service (`storage_in`)

Independent measured original bytes and retention intervals; keeps the original capture beneficiary map, not later sales.

- Selected flow: Actual security image storage byte-time service
- Flow property / unit: Data volume time / GB*h
- Amount rule: n_storage_h/Q GB*h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: ghg-product

### Process: Original floor-cleaning job (`cleaning`)

#### Inputs

##### Product flows

###### Original reserved-surface apparel-store floor-cleaning contract service (`cleaning_in`)

Actual original positive booking-reserved surface, with all executed/failure/cancelled/unused-reservation resources; completed area is outcome QA only.

- Selected flow: Original reserved-surface apparel-store floor-cleaning contract service
- Flow property / unit: Area / m2
- Amount rule: R_clean_h/Q m2
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cleaning`
- Sources: ghg-product

### Process: Original garment inspection job (`qa`)

#### Inputs

##### Product flows

###### Executed original garment inspection laboratory job service (`qa_in`)

One actual originally contracted inspection job with complete executed attempts and sample/carrier histories; no assumed successful-result factor.

- Selected flow: Executed original garment inspection laboratory job service
- Flow property / unit: Number of items / Item(s)
- Amount rule: n_qa_h/Q Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_qa`
- Sources: ghg-product

### Process: Actual mode-specific freight (`freight`)

#### Inputs

##### Product flows

###### Actual loaded road-goods carriage service (`freight_loaded`)

Measured actual mode-matching carriage for F inbound and actual reverse/retail-support movements; asset/job freight first belongs to that asset/job numerator and cannot also be here.

- Selected flow: Actual loaded road-goods carriage service
- Flow property / unit: Mass distance / t*km
- Amount rule: T_loaded_h/Q t*km
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: ghg-product

###### Actual causal empty road-vehicle travel service (`freight_empty`)

Measured actual mode-matching carriage for F inbound and actual reverse/retail-support movements; asset/job freight first belongs to that asset/job numerator and cannot also be here.

- Selected flow: Actual causal empty road-vehicle travel service
- Flow property / unit: Distance / vehicle*km
- Amount rule: T_empty_h/Q vehicle*km
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: ghg-product

###### Actual powered stationary road-vehicle idle service (`freight_idle`)

Measured actual mode-matching carriage for F inbound and actual reverse/retail-support movements; asset/job freight first belongs to that asset/job numerator and cannot also be here.

- Selected flow: Actual powered stationary road-vehicle idle service
- Flow property / unit: Time / vehicle*h
- Amount rule: T_idle_h/Q vehicle*h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_freight`
- Sources: ghg-product

### Process: Actual complete and partial carrier treatment (`treatment`)

#### Inputs

##### Product flows

###### Actual complete treatment service for discarded complete labelled unprinted cotton-body crew-neck T-shirt garment (`treatment_full_garment`)

Actual complete treatment of this one physical carrier state, matched to its own actual receiver contract/native vector and unique original PRE-treatment intake portions.

- Selected flow: Actual complete treatment service for discarded complete labelled unprinted cotton-body crew-neck T-shirt garment
- Flow property / unit: Mass / kg
- Amount rule: U_garment_h/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: ghg-product

###### Actual failed/partial handling and processing service for discarded complete labelled unprinted cotton-body crew-neck T-shirt garment (`treatment_partial_garment`)

Actual executed same-carrier handling/partial stage time, including failed/rejected/returned resources, with its own actual stage vector.

- Selected flow: Actual failed/partial handling and processing service for discarded complete labelled unprinted cotton-body crew-neck T-shirt garment
- Flow property / unit: Time / h
- Amount rule: H_partial_garment_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: ghg-product

###### Actual complete treatment service for discarded complete original garment shipment packaging (`treatment_full_package`)

Actual complete treatment of this one physical carrier state, matched to its own actual receiver contract/native vector and unique original PRE-treatment intake portions.

- Selected flow: Actual complete treatment service for discarded complete original garment shipment packaging
- Flow property / unit: Mass / kg
- Amount rule: U_package_h/Q kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: ghg-product

###### Actual failed/partial handling and processing service for discarded complete original garment shipment packaging (`treatment_partial_package`)

Actual executed same-carrier handling/partial stage time, including failed/rejected/returned resources, with its own actual stage vector.

- Selected flow: Actual failed/partial handling and processing service for discarded complete original garment shipment packaging
- Flow property / unit: Time / h
- Amount rule: H_partial_package_h/Q h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: ghg-product

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| shared_sources | electricity_in; network_in; backend_in; payment_in; admin_in; capture_in; storage_in | For a measured source interval/event, retain actual directly subdivided q_direct_h and positive shared q_shared disjointly: q_h=q_direct_h+q_shared*d_h/d_all, d_all=sum_all_h(d_h)>0 finite known. Proved direct-only/absent shared sources evaluate no ratio; unknown is not absent. Keep actual already FINAL_OWNER assigned quantity with original owner/pool/version proof and apply no repeated share. Source and beneficiary sets include failures, idle, closed, unused reservations and zero-sale pools; unknown or unexplained residual remains incomplete, never renormalized away. Power fixed facility sources use actual served horizontal floor m2*intervalh; local device active/idle sources use frozen reserved physical-device seconds, never add area and seconds. Network connectionh uses reserved endpoint-connection seconds. Backend/admin processingh and payment attempt shares use measured per-line processing seconds within each unique actual event, with all failed/unused processing reservations. Each typed source numerator is subdivided once and reconciles to its parent; dimensions never mix. | ghg-product |
| capital_method | all inventory rows | For each actual asset a/model/BOM, actual installed native D_a is complete shell floor m2 or complete object count; independent provider reference D_provider_a>0 has identical native unit. V_a_x=(D_a/D_provider_a)*B_a_x; an actual complete-instance raw V_a_x is retained directly, not multiplied again. For row a, A_a_h=D_a*f_a_h; provider vector V_a_x/D_a expands A_a_h to f_a_h*V_a_x once. f_a_h=e_a_h/L_a uses measured exposure, independently evidenced expected complete lifetime L_a with same units. Building geometry is actual interior horizontal serviced floor polygon excluding measured voids/columns/stairwells, including under furniture; shelf geometry is sum of measured usable horizontal shelf-level polygons excluding uprights/voids; counter is measured horizontal worktop polygons excluding vertical fascia/floor. Measure vertices with the named calibrated tape; actual reservation cells/time do not overlap. e for these is sum(eligible_reserved_m2_h*interval_h) over every beneficiary including unused/idle. All other devices including balance/tape use unique physical deviceh partitioned by all-beneficiary reserved device seconds, not number of readings. Logger uses one physical deviceh with a union served-zone area partition once, not temperature/RH channel duplication. Expected L and final E_all use identical asset-specific geometry/device units over whole history. Final f=e_actual_h/sum_all_history_h(e_actual_h). Every lifetime/vector/geometry revision replaces EVERY old original-pool record with delta=f_new*V_new-f_old*V_old; cumulative expected fractions<=1 and unknown residual incomplete, never retirement-period residual. Complete lifecycle includes independent asset repair/freight/terminal sources first assigned to that asset, followed by this same fraction once. Actual demolition carrier is received demolition material, never an intact building assumed at receiver. Mandatory final all-history exposure sum is known finite positive; zero/unknown does not waive lifetime attribution. collection_container_life is the separately named actual tare/holding container, complete body/lid/liner/label and all observed constituent sources/stages. It excludes original carton and every identical cleaning/lab/transport contained container stage; exact included-source proof is required before combining. It uses container_exposure below, not the generic device-second mode. Real maintenance cleaning water/effluent/power/freight/treatment first belongs to its lifecycle numerator and cannot also be current floor cleaning or retail source. | ghg-product |
| transport_method | freight_loaded; freight_empty; freight_idle | Retain mode-matching measured loaded t*km, empty vehicle*km and powered stationary vehicleh separately from each original provider B_s_x/D_s (D_s>0 actual native reference). For each original source→consignment→event→original-purpose-owner level, if unassigned positive shared quantity, use the complete same-mode driver ratio: loaded actual binding payload unit kg or m3 times observed segment km; empty predeparture frozen causal reserved binding capacity in that same unit times observed empty km including failed/unused reservations; idle reserved binding capacity times measured powered stationaryh. Fix eligibility with actual binding-capacity evidence, never select convenient mass later. At EACH lower level preserve the same mode and measured relevant reservations/route/time, no current carrier-mass or arbitrary generic event-time share. Direct measured subdivision has priority; every exact already assigned SOURCE/CONSIGNMENT/EVENT/FINAL_OWNER extent starts its actual assigned native quantity, skips only proved applied layers and keeps all remaining layers. A final event belongs to its original purpose owner/pool/version; later S/F/T/O only selects original merchandise W/I and never rewrites historical reverse-event maps. Multiply final actual activity by B_s_x/D_s once. F inbound includes actual F original loaded/empty/idle responsibility, independent from W at dispatch; supplier T return retains transport and continuing W/I. Support/job/asset freight forms that numerator then uses its job/lifetime rule once and is excluded from retail freight cards. Unknown coverage/denominators incomplete; a loaded tkm module cannot silently include real empty/idle without exact stage evidence. | ghg-product |
| treatment_method | garment_waste; package_waste; treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | Keep D actual dispatch netkg, R independently weighed original PRE-treatment intakekg, and U unique same-original PRE-intake portions finally actually completely treated distinct. Native full-treatment U_h uses only completed-U portions at EVERY shared source/carrier/owner layer; denominators sum complete same-unit U of all actual completely treated beneficiaries, never R or D including unfinished/rejected. Actual partial/handling time H_partial retains failed/returned/aborted resources. Shared same-stage partial resources use measured actual portion_kg*actual_residence_s at EVERY source/carrier/owner layer; direct measured stage subdivision has priority and final-owner assigned amounts retain actual assigned scope without another fraction. No full-success vector on partial attempts. Each provider actual executed stage has independent positive native D and matching B/D; no complete successful forecast for a failed job. Treatment freight/assets first form actual stage numerator with transport_method/capital_method; subsequently apply no duplicated target ownership. Reconcile source/receiver portion IDs, returned kg, changed states, complete/unfinished stocks and all resources. Unknown missing portion/completion or new carrier requires completion before dataset use. Waste dispatch outputs get no second characterized treatment beside these linked service vectors; no recycling credit by assumption. portion_kg is the same-physical-portion/stage/state independently measured residence-time-weighted mean defined by treatment_quantity, so portion_kg*actual_residence_s equals its complete segmented measured mass-residence integral. Every lower layer retains this same integral with actual mass-change lineage/coverage; a receiving snapshot or closure residual cannot replace it. g_owner is applied at its original owner layer once, never again after actual owner-assigned activity. | ghg-product |
| bounded_jobs | cleaning_in; qa_in | A complete actual cleaning/QA original contract may remain one physical service only with original contract, complete BOM/stages/native D, all executed/failed/aborted/cancelled/unused resources and independent full-vector conservation. For each typed original source-stage-portion x partition JOB-unassigned and actual exact FINAL_OWNER extents exclusively: B_job_all_x=B_job_unassigned_x+sum_all_h(B_exact_h_x). For positive original job D_job, B_job_h_x=(q_job_h/D_job)*B_job_unassigned_x+B_exact_h_x. FINAL_OWNER starts its actual assigned native contribution with owner/pool/version/proof, not whole source with a factor merely omitted; no second job/native-D/target/lifetime share on exact quantities. q/D applies only JOB residual. Direct-only maps evaluate no shared ratio; present positive shared sources require full finite known same-unit map. Cleaning q is original positive booked reserved horizontal surface m2, frozen disjoint beneficiary reserved polygons; D is total original reserved surface including failed/unused reservations, never completed area. QA q is actual unique original job count assigned by directly original-specific contracts, or shared-job measured beneficiary reserved processing seconds including failed/unused reservations (same-unit complete denominator); no successful-result count. Physical transport/treatment/assets first use their fixed controlling methods, never generic job seconds overriding them. Unknown contract/source/stage coverage is unverified, not an invented provider. For service_type=qa, D_job=qa_original_native_job_count>0 is the independently evidenced complete original contract/job native count over all owners. Require its original count record/scope and complete all-owner map proving qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count. direct_job_count is only target h actual assigned direct count; shared_job_count is actual not-yet-assigned original job count, disjoint from ALL owner-direct sets. Other direct owners never enter target q_job_h. Target q_job_h may be0 while independent original D_job remains positive; B_exact_h_x retains actual proved contribution and is added without q/D. Attempts/repeats do not create additional original jobs. These QA-native fields are NOT_APPLICABLE to actual cleaning jobs, without0/unknown filling; applicable unknowns remain incomplete. | ghg-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_garment; service_out; supplier_custody_out; external_custody_out | Original garment/custody/source ledger | original_ID; event_ID; final_valid; responsibility; opening; receipts; customer_returns; internal_in; reentry_from_held; gross_customer_handovers; supplier_returns; internal_out; condemned; to_QA; confirmed_missing; observed_goods_close; W_i; I_i; acceptance_event_ID; revocation_ID; financial_only; pool_ID; version; supplier_handover_event_ID; external_recipient_ID; external_custody_state; externally_retained; customer_handover_event_ID; final_event_acceptance; physical_event_class; source_mode; D_supplier; B_supplier_i; original_BOM; source_package_ID; source_package_BOM; source_package_vector; source_package_count; reserved_original_count_h; all_reserved_original_count; supplier_garment_net_kg; supplier_package_net_kg; source_stage_ID; package_component_ID; count_open_k; count_received_k; count_returned_k; count_handed_to_customer_k; count_supplier_out_k; count_dispatch_k; count_confirmed_missing_k; count_observed_close_k; component_state_event_ID; n_package_i; all_package_original_count; package_original_owner_map_ID; article_ID; size_label; colour; actual_dimensions_cm; label_record_ID; lot; region; manufacturer_revision; supplier_record_ID; specialized_store_proof_ID; no_tryon_route_ID; original_tag_ID; original_sewn_label_ID; observed_condition; supplier_original_weight_proof_ID; balance_asset_ID; tape_asset_ID | At receipt count each unique garment and physically inspect actual label/style/colour/size-system/size, complete sleeves/body/neck/sewn labels/tags, actual original packaging and supplier same-original directly weighed net-garment/full-package records with calibration links. Use actual tape dimensions only to verify lot/size, not any nominal size label as mass. Obtain full supplier original vectors/native reference and exact exclusive original-package component mode. Record every real custody event by original/event ID and pair matching internal transfer IDs; status edits create no move. Inspect actual return purpose/use/treatment, recipient/acceptance and original S/F/T/O independently. Reconcile goods count by goods_ledger and original source counts/BOM by original_source; document full-period no-tryon/no-treatment route and actual specialized channel. No sampling mass estimator is admitted. Collect supplier same-original net garment kg and complete original packaging net kg separately with their own original weighing record/calibration links; neither is gross garment-plus-package kg nor a catalogue estimate. | Item(s): actual distinct-original garment counts and real custody-event/package/component counts, not IDs; original_ID/event_ID/source_package_ID: identifiers with no physical unit; cm: actual_dimensions_cm; kg: supplier_garment_net_kg and supplier_package_net_kg separately; D_supplier: Item(s); B_supplier_i/source_package_vector: exchange_unit_x; UTC; ratio | Each receiving/handover/return/status/cutoff and original source revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual store/supplier/counter/real recipients | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_power | retail | electricity_in | Meter and power interval ledger | meter_ID; mode; opening_kWh; closing_kWh; reset_correction_kWh; reset_ID; replacement_ID; interval_start; interval_end; mean_active_W; delta_seconds; parent_includes_ID; source_ID; q_direct_h; q_shared; d_h; d_all; Q; meter_calibration_ID; clock_calibration_ID; served_floor_m2; reserved_device_seconds; source_component; overlap_proof_ID | Read actual opening/closing registers at interval boundaries with reset/replacement records; or export original calibrated mean-active-W/time logger intervals, exclusive modes. Survey actual meter circuit boundary and included/disjoint submeters. Freeze complete beneficiary floor/device reservations for each disjoint fixed/active/idle source and apply shared_sources once. Keep every open/closed/idle interval; do not use nameplate or care-cycle electricity. | kWh; W; s; m2; MJ; ratio | Every meter/logger interval/reset/replacement/calibration and map revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | All actual served store circuits and beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_capital | capital | building_life; shelf_life; counter_life; lighting_life; checkout_life; camera_life; admin_device_life; cpe_life; nvr_life; logger_life; balance_life; tape_life; collection_container_life | Actual asset/lifetime/source ledger | asset_ID; asset_model; asset_BOM; D_a; D_provider_a; B_a_x; V_a_x; native_unit; source_stage_ID; polygon_outer_m2; void_polygon_m2; reserved_surface_m2_h; interval_h; start_UTC; end_UTC; direct_device_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; beneficiary_union_m2; all_served_union_m2; e_a_h; L_a; all_history_e; old_f; old_V; owner_ID; pool_ID; version; Q; asset_type; vertices_m; surface_ID; level_ID; reservation_ID; geometry_revision; logger_zone_ID; channel_ID; channel_overlap_proof_ID; expected_lifetime_proof_ID; terminal_carrier_ID; terminal_carrier_state; included_stage_ID; excluded_stage_ID; calibration_ID; clock_calibration_ID; tare_container_ID; direct_container_h; container_reservation_ID; shared_status; shared_zero_proof_ID | Inventory each named physical object/model/full BOM, actual installed native quantity and independent provider B/D. Survey shell/shelf/counter polygons and excluded void vertices with the actual calibrated tape; individually identify shelf levels/worktops. Log original time reservations and nonoverlapping all-beneficiary surface/device intervals including idle/setup/failures/calibration. For one physical logger survey served-zone footprint union/time and freeze one beneficiary area map; simultaneous T/RH channels share that one deviceh. Record full expected lifetime evidence and every historical measured exposure, real repair/freight/terminal stages; asset freight/treatment first uses its physical method. Compare whole-package BOM/stages to separately named objects to remove exact overlap; retain all-history replacement versions. Record actual direct-only/shared status and signed shared_zero_proof_ID. Proved zero shared ordinary-device/logger intervals use e_a_h=direct_device_h with no absent driver ratio; positive shared intervals alone require their complete positive matching driver. Unknown status is incomplete; D/L/all-history/Q obligations remain. | m: vertices_m; m2: D_a/polygon_outer_m2/void_polygon_m2/reserved_surface_m2_h; Item(s): D_a; m2*h: e_a_h/L_a/all_history_e; device*h: e_a_h/L_a/all_history_e; s: reserved_device_seconds_h/all_reserved_device_seconds; ratio: old_f; B_a_x/V_a_x/old_V: exchange_unit_x; D_provider_a: native_unit; UTC; container*h: direct_container_h/e_a_h/L_a/all_history_e | Each actual asset/reservation/repair/calibration/retirement/lifetime or vector revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Every historical beneficiary of each actual asset | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_digital | digital | network_in; backend_in; payment_in; admin_in; capture_in; storage_in | Original digital-source/event ledger | digital_source_ID; service_type; interval_ID; connection_h; event_ID; processing_h; line_seconds_h; all_line_seconds; q_direct_h; q_shared; d_h; d_all; frame_ID; frame_count; beneficiary_union_m2; all_FOV_union_m2; bytes_j; retention_h_j; capture_owner_share_j; provider_B_x; provider_D; provider_native_unit; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; endpoint_ID; reserved_endpoint_seconds; frame_timestamp; FOV_polygon_ID; FOV_vertices_m; FOV_revision; capture_source_ID; storage_source_ID; byte_register_open; byte_register_close; clock_calibration_ID; full_scope_proof_ID; overlap_stage_ID; interval_start_UTC; interval_end_UTC; retention_start_UTC; retention_end_UTC; deletion_UTC; original_reservation_ID; line_start_UTC; line_end_UTC | Export actual source native activity intervals, original executed/failure/reservation records and provider B/D for each separately named service. Unique authorization/processing events retain actual original basket line processing seconds and complete sum. For every distinct captured frame record timestamp and surveyed disjoint FOV polygons/beneficiary union with frozen source map; actual produced frame count and provider reference frame count match. Storage independently logs actual byte records and retention start/end/deletion, retaining original capture owner map; source-stage capture and storage are disjoint. Network endpoint reservations include failed/empty/idle intervals. Keep actual assigned quantity plus included-layer evidence, not whole-source substituted quantity. | h: connection_h/processing_h; s: line_seconds_h/all_line_seconds/reserved_endpoint_seconds; Item(s): actual distinct authorization-attempt count and actual frame_count; event_ID/frame_ID: identifiers with no physical unit; m/m2: FOV_vertices_m/beneficiary_union_m2/all_FOV_union_m2; bytes: bytes_j; h: retention_h_j; GB*h: n_storage_h; provider_D/assigned_activity: provider_native_unit; provider_B_x: exchange_unit_x; ratio; UTC | Every original interval/authorization/processing attempt/frame/storage lifecycle/map revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual local endpoints/remote providers and all original beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_cleaning | cleaning | cleaning_in | Original cleaning reservation/job ledger | job_ID; service_type; contract_ID; source_stage_portion_ID; source_extent; source_native_activity; source_native_D; source_B_x; source_exchange_unit; R_clean_direct_h; R_clean_shared; reserved_surface_h; all_reserved_surface; total_m2; worked_m2; completed_m2; direct_job_count; shared_job_count; reserved_processing_seconds_h; all_reserved_processing_seconds; attempt_ID; executed_stage; result_status; B_job_all_x; B_job_unassigned_x; B_exact_h_x; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; reservation_freeze_ID; reserved_polygon_vertices_m; source_proof_ID; complete_BOM; carrier_state; attempt_start; attempt_end; independent_all_source_x; transport_record_ID; treatment_record_ID; capital_record_ID; native_unit; field_applicability; not_applicable_evidence_ID; applicable_field_status; qa_original_native_job_count; qa_original_native_count_record_ID; qa_original_contract_scope_ID; qa_original_job_ID; qa_all_owner_count_map_ID; qa_owner_ID; direct_job_count_owner; qa_count_map_completeness_proof_ID; qa_direct_shared_disjoint_proof_ID | At actual booking survey/freeze complete disjoint reserved floor polygons and positive original job area; record original contract/BOM and every actual executed/cancelled/failed/unused-reservation stage. Collect actual supplies/water/whole effluent/tools/staff/external travel/terminal carriers and their original native activity/B/D inside the complete source vector; no guessed provider or completed-area default. Fix JOB versus exact FINAL_OWNER source-stage-portion extents and independently reconcile all-source vector. Transport/treatment/assets use their controlling methods before job allocation; keep actual assigned scope and original proof. Evaluate only this actual unique job_ID/service_type under job_quantity. Cleaning m2-family fields and QA count/reserved-processing-seconds-family fields are conditionally applicable; record the other family as NOT_APPLICABLE with original contract/service_type evidence, without measuring/evaluating/filling0 or unknown. Applicable unknowns remain incomplete. Form each JOB-LOCAL q_job_h and vector first, then sum local cleaning R_clean_job_h or QA n_qa_job_h to their whole-pool activities; never apply whole-pool activity to each original job. QA-only native fields use the independent actual original qa_original_native_count_record_ID/qa_original_contract_scope_ID and qa_all_owner_count_map_ID. Record every actual original job and every owner direct count, original unassigned shared count and disjoint/completeness proofs; verify qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count. direct_job_count is exclusively target h assigned quantity, not the all-source direct count. D_job is independent qa_original_native_job_count>0 even when target q_job_h=0; actual proved B_exact_h_x still survives directly. No attempt/retry/result creates a new native job. In the cleaning branch these QA-native records/fields are NOT_APPLICABLE with evidence and are not measured/evaluated/filled0 or unknown; applicable missing values remain incomplete. | m: reserved_polygon_vertices_m; m2: R_clean_direct_h/R_clean_shared/reserved_surface_h/all_reserved_surface/total_m2/worked_m2/completed_m2; UTC: attempt_start/attempt_end; source_native_activity/source_native_D: native_unit; source_B_x/B_job_all_x/B_job_unassigned_x/B_exact_h_x: source_exchange_unit; ratio; UTC; service_type=qa only, otherwise NOT_APPLICABLE: Item(s) qa_original_native_job_count/direct_job_count_owner; qa_original_job_ID/qa_owner_ID/qa_all_owner_count_map_ID/qa_original_native_count_record_ID/qa_original_contract_scope_ID/qa_count_map_completeness_proof_ID/qa_direct_shared_disjoint_proof_ID: identifiers with no physical unit | Every original booking/attempt/stage/cancellation/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual entire cleaning job and every beneficiary | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_qa | qa | qa_in | Original inspection job/sample ledger | job_ID; service_type; contract_ID; source_stage_portion_ID; source_extent; source_native_activity; source_native_D; source_B_x; source_exchange_unit; R_clean_direct_h; R_clean_shared; reserved_surface_h; all_reserved_surface; total_m2; worked_m2; completed_m2; direct_job_count; shared_job_count; reserved_processing_seconds_h; all_reserved_processing_seconds; attempt_ID; executed_stage; result_status; B_job_all_x; B_job_unassigned_x; B_exact_h_x; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; reservation_freeze_ID; reserved_polygon_vertices_m; source_proof_ID; complete_BOM; carrier_state; attempt_start; attempt_end; independent_all_source_x; transport_record_ID; treatment_record_ID; capital_record_ID; sample_original_ID; sample_frame_ID; selected_original_ID; selection_count; random_seed_record; sample_dispatch_ID; sample_dispatch_kg; sample_return_ID; sample_return_kg; sample_final_fate_ID; routine_purpose_ID; native_unit; field_applicability; not_applicable_evidence_ID; applicable_field_status; qa_original_native_job_count; qa_original_native_count_record_ID; qa_original_contract_scope_ID; qa_original_job_ID; qa_all_owner_count_map_ID; qa_owner_ID; direct_job_count_owner; qa_count_map_completeness_proof_ID; qa_direct_shared_disjoint_proof_ID | Declare actual routine inspection purpose, original job scope and all attempts before result. Routine onsite visual/size inspection uses named local assets and power. Any actual independent garment lab job retains its complete original contract/native count/reference and all executed/failed/aborted/no-result stages/resources, independent of successful results. Whole-garment sacrifice uses a prospectively frozen homogeneous original-ID frame and simple random selection without replacement recorded by selected IDs/seed/count; it is one F original, not a mass estimator for other garments. Trace every actual sample dispatch/return/held/discard fate and exclude original garment W/I from QA vector. Exact owner stages retain actual assigned contribution under bounded_jobs. Evaluate only this actual unique job_ID/service_type under job_quantity. Cleaning m2-family fields and QA count/reserved-processing-seconds-family fields are conditionally applicable; record the other family as NOT_APPLICABLE with original contract/service_type evidence, without measuring/evaluating/filling0 or unknown. Applicable unknowns remain incomplete. Form each JOB-LOCAL q_job_h and vector first, then sum local cleaning R_clean_job_h or QA n_qa_job_h to their whole-pool activities; never apply whole-pool activity to each original job. QA-only native fields use the independent actual original qa_original_native_count_record_ID/qa_original_contract_scope_ID and qa_all_owner_count_map_ID. Record every actual original job and every owner direct count, original unassigned shared count and disjoint/completeness proofs; verify qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count. direct_job_count is exclusively target h assigned quantity, not the all-source direct count. D_job is independent qa_original_native_job_count>0 even when target q_job_h=0; actual proved B_exact_h_x still survives directly. No attempt/retry/result creates a new native job. In the cleaning branch these QA-native records/fields are NOT_APPLICABLE with evidence and are not measured/evaluated/filled0 or unknown; applicable missing values remain incomplete. | Item(s): direct_job_count/shared_job_count/selection_count; sample_original_ID/selected_original_ID: identifiers with no physical unit; s: reserved_processing_seconds_h/all_reserved_processing_seconds; UTC: attempt_start/attempt_end; kg: sample_dispatch_kg/sample_return_kg; source_native_activity/source_native_D: native_unit; source_B_x/B_job_all_x/B_job_unassigned_x/B_exact_h_x: source_exchange_unit; ratio; UTC; service_type=qa only, otherwise NOT_APPLICABLE: Item(s) qa_original_native_job_count/direct_job_count_owner; qa_original_job_ID/qa_owner_ID/qa_all_owner_count_map_ID/qa_original_native_count_record_ID/qa_original_contract_scope_ID/qa_count_map_completeness_proof_ID/qa_direct_shared_disjoint_proof_ID: identifiers with no physical unit | Every declared job/attempt/sample movement/result/status revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual store and real inspection lab/sample recipient | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_freight | freight | freight_loaded; freight_empty; freight_idle | Actual mode/route/reservation ledger | transport_source_ID; mode; segment_ID; vehicle_count; payload_t; segment_km; empty_km; idle_h; binding_capacity_unit; binding_capacity_proof_ID; binding_payload; frozen_reserved_capacity; reservation_ID; freeze_time; a_source; a_direct_child; a_shared_parent; driver_child; all_driver_mode; consignment_ID; transport_event_ID; original_purpose_ID; assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_activity_unit; owner_ID; pool_ID; version; Q; start_UTC; end_UTC; route_GPS_ID; payload_weighing_ID; reserved_capacity_map_ID; included_stage_proof_ID; independent_source_total; calibration_ID; clock_calibration_ID; payload_gross_kg; payload_tare_kg; loaded_unit_ID; length_m; width_m; height_m; envelope_m3; occupied_envelope_map_ID | Read actual trip/segment GPS/distance, loading gross/tare/payload, powered-idle start/end, vehicle count, original provider unit and all original reservations frozen before departure. Prove which mass or volume capacity physically binds the observed trip. At source/consignment/event/original-owner layers collect the complete matching mode driver records including failed/unused reservations; verify known positive denominators only for actual positive shared quantities. Record actual provider-assigned scope quantity and exact included layers; never use whole-source merely dropping a share. Retain all actual failed returns, repeat trips and supplier transfers, even with Q or loaded payload zero. | t: payload_t; kg/m3: binding_payload/frozen_reserved_capacity; km: segment_km/empty_km; h: idle_h; t*km/vehicle*km/vehicle*h: a_source/a_direct_child/a_shared_parent/assigned_activity; kg*km/m3*km/kg*h/m3*h: driver_child/all_driver_mode; provider_D: native_activity_unit; provider_B_x: exchange_unit_x; ratio; UTC; kg: payload_gross_kg/payload_tare_kg; m: length_m/width_m/height_m; m3: envelope_m3 | Each actual source/trip/segment/reservation/idle/event/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual carriers/consignments and every original purpose owner | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_residual | residual | garment_waste; package_waste | Actual held-carrier/dispatch ledger | carrier_ID; portion_ID; original_ID; source_package_ID; dispatch_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; owner_map_ID; held_open; condemned_net_kg; QA_return_kg; waste_return_kg; other_actual_held_in_kg; measured_state_change_kg; held_to_QA_kg; held_sample_exit_kg; held_to_goods_kg; confirmed_held_missing_kg; observed_held_close; retained_portion_ID; start_gross_kg; start_tare_kg; start_net_kg; end_gross_kg; end_tare_kg; end_net_kg; state_start_UTC; state_end_UTC; event_free_proof_ID; scale_calibration_ID; clock_calibration_ID; Q; n_package_target; all_package_original_count; package_original_owner_map_ID; discard_decision_ID; receiver_acceptance_ID; actual_carrier_BOM; physical_state; scale_ID; tare_container_ID; actual_garment_count; waste_return_event_ID; sample_event_ID; endpoint_pair_ID; endpoint_no_event_proof_ID; endpoint_pair_overlap_audit_ID; retained_portion_coverage_ID; tare_scope_ID; tare_object_BOM; actual_carrier_constituent_record_ID; tare_asset_stage_proof_ID | At actual discard/dispatch count originals/components and independently weigh each complete actual same-state carrier gross and its own container tare on named calibrated balance; record unique carrier/portion/dispatch IDs and signed receiver constituent/state acceptance. Reconcile original complete package components through original source, retained stock and actual fates, not catalogue box count. Keep goods-to-held transfer independent of actual export; record real returned waste and lab sample paths without fictitious second dispatch. For a physical retained-state change weigh identical event-free retained portions at independent start/end gross/tare/net endpoints with timestamps/proof/calibration; aggregate changes independently and reconcile to observed close, never solve closure for change. Detached/separated/new carriers block completion until specifically extended. At each qualified endpoint pair independently weigh the identical retained physical portion and actual external reusable weighing container/platform. Record start/end gross and tare separately, calculate each net gross-minus-tare, and sum only observed end-net minus start-net for complete disjoint no-event pairs under carrier_quantity. Verify no actual addition/removal/sample/transfer or unresolved event throughout each pair; retain full portion/interval overlap and coverage audit. Do not extrapolate a sampled subportion to all held stock. Garment labels and the original carton/contained original inner packing are carrier constituents, never tare; preserve the actual complete collection_container_life or integrated balance platform BOM/stages once. | kg: dispatch_gross_kg/dispatch_tare_kg/dispatch_net_kg/held_open/condemned_net_kg/QA_return_kg/waste_return_kg/other_actual_held_in_kg/measured_state_change_kg/held_to_QA_kg/held_sample_exit_kg/held_to_goods_kg/confirmed_held_missing_kg/observed_held_close/start_gross_kg/start_tare_kg/start_net_kg/end_gross_kg/end_tare_kg/end_net_kg; Item(s): actual_garment_count; UTC; Item(s): n_package_target/all_package_original_count | Every stock/condemnation/sample/return/dispatch/state-change endpoint/cutoff | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual held goods/package waste at store and real recipients | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_treatment | treatment | treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | Original receiver/portion/stage ledger | receiver_ID; carrier_ID; portion_ID; pre_intake_portion_ID; pre_intake_portion_kg; receiver_gross_kg; receiver_tare_kg; complete_status; completed_portion_ID; completed_U_all_kg; completed_U_target_kg; stage_ID; stageh; portion_kg; actual_residence_s; partial_driver_child; partial_driver_all; direct_activity; shared_activity; actual_assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_unit; owner_ID; pool_ID; version; Q; original_dispatch_ID; receiver_intake_UTC; completion_UTC; returned_kg; unfinished_kg; stage_start_UTC; stage_end_UTC; complete_contract_ID; constituent_state_proof_ID; weighing_calibration_ID; independent_all_U_kg; independent_all_partial_h; transport_record_ID; capital_record_ID; carrier_class; original_ID; n_package_target; all_package_original_count; package_original_owner_map_ID; g_owner; stage_mass_segment_ID; mass_mode; segment_start_UTC; segment_end_UTC; segment_mean_gross_kg; segment_mean_tare_kg; segment_mean_net_kg; mass_sample_ID; mass_sample_timestamp_UTC; mass_sample_gross_kg; mass_sample_tare_kg; mass_sample_net_kg; mass_configured_cadence_s; mass_cadence_effective_start; mass_cadence_effective_end; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_coverage_status; mass_sensor_ID; mass_calibration_ID; mass_clock_ID; mass_clock_calibration_ID; mass_response_qualification_ID; mass_change_event_ID; mass_change_timestamp_UTC; independently_measured_added_kg; independently_measured_removed_kg; original_portion_lineage_ID; portion_state_ID | Independently weigh receiver PRE-treatment gross/tare/net and trace each original portion through every complete/rejected/unfinished/returned/changed-state attempt. Verify actual original contract accepts all actual carrier constituents/states and executed complete stages; count unique completed original pre-intake portion once, never received kg as success. Collect all actual partial/handling stage clocks and matching portion mass/residence records at every allocation layer, including failures. Retain actual native assigned scope and original provider B/D, full all-beneficiary U or partial drivers separately; record actual freight/assets under their methods before stage vector formation. For each actual same physical portion/stage/state, export every original mass sample and traceable full-interval sensor-integrated gross/tare/net mean, original segment start/end clocks and configured cadence/effective intervals. Use exclusive RAW_GROSS or ALREADY_NET mode and treatment_quantity; actual changing mass/tare is not fixed at receipt. Segment every addition/removal/state/portion/stage/cadence transition; retain independently measured change events and original lineage. Collect actual mass/clock calibration and independent response/cadence qualification for the observed variation. Record every gap and coverage status; unqualified interval means or uncovered changes are incomplete, without interpolation, receipt-mass or stock-residual substitution. Preserve g_owner once. | kg: pre_intake_portion_kg/receiver_gross_kg/receiver_tare_kg/completed_U_all_kg/completed_U_target_kg/portion_kg/returned_kg/unfinished_kg; h: stageh; s: actual_residence_s; kg*s: partial_driver_child/partial_driver_all; direct_activity/shared_activity/actual_assigned_activity/provider_D: native_unit; provider_B_x: exchange_unit_x; ratio; UTC; Item(s): n_package_target/all_package_original_count; ratio: g_owner; kg: segment_mean_gross_kg/segment_mean_tare_kg/segment_mean_net_kg/mass_sample_gross_kg/mass_sample_tare_kg/mass_sample_net_kg/independently_measured_added_kg/independently_measured_removed_kg; s: mass_configured_cadence_s; UTC: segment_start_UTC/segment_end_UTC/mass_sample_timestamp_UTC/mass_cadence_effective_start/mass_cadence_effective_end/mass_gap_start_UTC/mass_gap_end_UTC/mass_change_timestamp_UTC; kg*s: partial_mass_residence_kg_s; portion_kg: kg time-weighted stage-residence mean | Every actual original mass sample at prospectively independently qualified configured cadence; every complete contiguous integrated-mean interval; every mass/portion/state/stage/cadence change, gap, calibration and treatment attempt | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Actual receiver and complete source/carrier/original-owner chain | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_retail | retail | electricity_in; failed_garment; service_out; supplier_custody_out; external_custody_out | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_capital | capital | building_life; shelf_life; counter_life; lighting_life; checkout_life; camera_life; admin_device_life; cpe_life; nvr_life; logger_life; balance_life; tape_life; collection_container_life | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_digital | digital | network_in; backend_in; payment_in; admin_in; capture_in; storage_in | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_cleaning | cleaning | cleaning_in | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_qa | qa | qa_in | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_freight | freight | freight_loaded; freight_empty; freight_idle | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_residual | residual | garment_waste; package_waste | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_complete_treatment | treatment | treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | Original typed module assembly view | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | Read the same immutable original module/source-stage-portion records once in this single-process view. Retain actual native quantity/B/D, raw versus normalized mode, exact assigned extent/owner/pool/version and overlap proof; apply complete_vector and the controlling physical method only for remaining layers. Independently reconcile original source vector by identical exchange/property/unit across all assigned portions. This view does not create another measurement or normalization. | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | Each original module/source/stage/revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | Original sources for this process and all beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |
| cp_route | retail | electricity_in; failed_garment; service_out | Full-period route/ambient condition ledger | zone_ID; logger_ID; climate_record_ID; timestamp_UTC; temperature_C; RH_percent; cadence_s; effective_start; effective_end; gap_start; gap_end; gap_coverage; clock_calibration_ID; sensor_calibration_ID; response_qualification_ID; actual_condition_source_ID; actual_limit; actual_limit_unit; actual_limit_time_basis; no_numerical_limit_evidence_ID; route_event_ID; no_tryon_proof_ID; no_treatment_proof_ID; absent_plant_proof_ID; access_record_ID; owner_map_ID; pool_ID; version | Export every original actual temperature/RH reading for all served store zones at prospectively qualified cadence/placement based on actual lot label/acceptance condition sources and independently qualified logger response; keep timestamps, gap/cadence changes and calibration. No imposed numerical source limit means disclose actual source absence and observations, not a care-temperature default. Full-period evidence covers receiving/storage/presentation/return quarantine and all open/closed/idle/maintenance/shared/standby intervals for no try-on/processing/serving plant. Unknown gaps/conditions/route states are incomplete, not interpolated zero. The actual logger lifecycle is logger_life once. | C: temperature_C; %: RH_percent; s: cadence_s; UTC: timestamp_UTC/effective_start/effective_end/gap_start/gap_end; actual_limit: actual_limit_unit; actual_limit_time_basis: original condition applicability such as instantaneous or period-average, not a unit divisor | Every qualified original climate sample, event, gap, source/route revision | Full pool and all original histories, including failed/idle/zero-sale and late revisions | All actual served zones and their original beneficiaries | per reference flow | Original immutable records; calibration/clock evidence; all-source and all-beneficiary independent reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| goods_ledger | service_out; failed_garment; supplier_custody_out; external_custody_out | Q=count distinct original_ID with final_valid=1 at cutoff; N_F=count distinct current F original_ID. One original has at most one final-valid service across returns/resale; real repeated handovers remain distinct (original_ID,event_ID), not another service. Goods_pred_close=opening+receipts+customer_returns+internal_in+reentry_from_held-gross_customer_handovers-supplier_returns-internal_out-condemned-to_QA-confirmed_missing. Goods_residual=observed_goods_close-Goods_pred_close (positive observed excess; negative unexplained shortage), never corrected back into the equation. Condemnation/QA transfer is internal to held/sample stock; actual later waste dispatch does not subtract goods again. Current acceptance is independent of physical custody; revocation reclassifies acceptance without inventing movement, pure financial-only edits leave valid acceptance. Original one-hot S/F/T/O selects W_F/I_F and preserves continuing T/O; all failed/zero-sale same-configuration pools remain. Q=0 is unnormalizable. Late changes replace original numerator, denominator and fates, with original version deltas. N_supplier_handover counts unique real supplier-handover (original_ID,event_ID) pairs; N_external_invalid_handover counts unique gross customer-handover pairs finally without valid acceptance, including externally retained recipient/state. A status correction replaces the original event classification, not another movement. Supplier physical handover is independent of current S/F/T/O. These two named custody satellite outputs are not new production/treatment providers; their actual W/I stays once with original_source/original_responsibility, and actual reverse freight remains included. External retained originals with still-valid acceptance are S, not this invalid-acceptance output. | original_ID; event_ID; final_valid; responsibility; opening; receipts; customer_returns; internal_in; reentry_from_held; gross_customer_handovers; supplier_returns; internal_out; condemned; to_QA; confirmed_missing; observed_goods_close; W_i; I_i; acceptance_event_ID; revocation_ID; financial_only; pool_ID; version; supplier_handover_event_ID; external_recipient_ID; external_custody_state; externally_retained; customer_handover_event_ID; final_event_acceptance; physical_event_class | Q; N_F; W_F; I_F; Goods_pred_close; Goods_residual; N_supplier_handover; N_external_invalid_handover | ghg-product |
| original_source | failed_garment | For each original i, exclusive WHOLE_BUNDLE mode W_i=(1/D_supplier)*B_supplier_i uses the verified complete original garment plus original packing share; ORIGINAL_PLUS_PACK mode uses original-only garment vector plus exact independently supplied original package component vectors assigned once by actual original count reservation for each source package, never environmental vector split by mass. Actual D_supplier/count, B_supplier_i/BOM, package-original reservation/count/receiving records must conserve each source and all S/F/T/O originals. The complete actual sewn/attached label BOM stays with garment unless actual detached-specific source/state extension. Supplier same-original independently weighed garment and full package records, not nominal gsm*pattern area or sample mean, establish original receiving reference masses. Original at-dispatch W excludes independent inbound I; included inbound requires exact exclusive source-stage separation or incompleteness. A source shipment package contains this homogeneous configured garment only; actual package original count is physically counted, never catalogue120. For each package/source component k, count_pred_close_k=count_open_k+count_received_k+count_returned_k-count_handed_to_customer_k-count_supplier_out_k-count_dispatch_k-count_confirmed_missing_k; residual=count_observed_close_k-count_pred_close_k. Retain original stock/fate event IDs and replace states, never both old/new state counts. Original package vector assignment uses actual same-original garment count n_package_i/all_package_original_count once, with complete source count reconciliation; exact already original-assigned packaging vector retains actual contribution. Package waste ownership is frozen by actual original receiving-count map, not later sales/F or current packaging wet mass. Physical original carton/component flows and whole-source W/I responsibility are separate. | original_ID; source_mode; D_supplier; B_supplier_i; original_BOM; source_package_ID; source_package_BOM; source_package_vector; source_package_count; reserved_original_count_h; all_reserved_original_count; supplier_garment_net_kg; supplier_package_net_kg; source_stage_ID; W_i; I_i; package_component_ID; count_open_k; count_received_k; count_returned_k; count_handed_to_customer_k; count_supplier_out_k; count_dispatch_k; count_confirmed_missing_k; count_observed_close_k; component_state_event_ID; n_package_i; all_package_original_count; package_original_owner_map_ID | W_i; W_F; I_F; count_pred_close_k; package_component_residual | ghg-product |
| power_quantity | electricity_in | Exclusive register mode E_source_kWh=sum(closing_kWh-opening_kWh+reset_correction_kWh) over actual included register intervals; exclusive logger mode E_source_kWh=sum(mean_active_W*delta_seconds)/3600000. No second time integration. Remove included submeter only if actual parent meter includes its exact source/stage; independent disjoint meter subtracts none. Apply shared_sources to actual direct/shared source quantities to obtain E_h; electricity=3.6*E_h/Q MJ. | meter_ID; mode; opening_kWh; closing_kWh; reset_correction_kWh; reset_ID; replacement_ID; interval_start; interval_end; mean_active_W; delta_seconds; parent_includes_ID; source_ID; q_direct_h; q_shared; d_h; d_all; Q | E_source_kWh; E_h | ghg-product |
| capital_quantity | building_life; shelf_life; counter_life; lighting_life; checkout_life; camera_life; admin_device_life; cpe_life; nvr_life; logger_life; balance_life; tape_life; collection_container_life | Apply capital_method independently to every original model/source. Surface_area_m2=polygon_outer_m2-sum(void_polygon_m2); e_a_h=sum(reserved_surface_m2_h*interval_h) for shell/shelf/counter. Physical-device intervals: device_h=(end_UTC-start_UTC)/3600; e_a_h=direct_device_h+shared_device_h*reserved_device_seconds_h/all_reserved_device_seconds for positive shared intervals only. Logger e uses direct_device_h plus positive shared physical-deviceh*beneficiary_union_m2/all_served_union_m2 once per nonoverlapping zone/time; channels do not repeat deviceh or area. A_a_h=D_a*e_a_h/L_a; at retirement replace every original record using actual whole-history exposure and original vector. Each card admits only one actual homogeneous model/BOM/native-reference scope; same-model physical instances stay separately identified. Additional actual heterogeneous models require concrete aligned cards/protocols before completeness; never sum distinct model activities on this row. For each admitted asset_type k (building, shelf, counter, lighting, checkout, camera, admin_device, cpe, nvr, logger, balance, tape), define A_k_h=sum(D_a*f_a_h for actual same-model instances of type k) as the corresponding card numerator; do not sum distinct native units or heterogeneous model scopes. The card-specific outputs below enumerate these variables. For actual tare_container_ID=asset_ID use container_exposure: the admitted holding/weighing container has one prospectively fixed exclusive beneficiary reservation per nonoverlapping physical-container interval, including idle/setup/checks/failure and empty reserved intervals. Record container_reservation_ID, original owner/pool/version and start_UTC/end_UTC; container_h=(end_UTC-start_UTC)/3600, e_a_h=sum(direct_container_h) with direct_container_h=container_h of that beneficiary reservation. Simultaneous sharing is excluded from this narrow support route and requires a concrete fixed aligned extension before completeness; never pretend an observed shared container is exclusive. Expected L_a and final all_history_e use the same physical-containerh over every historical exclusive beneficiary/reservation, with complete calendar/retirement coverage. A_collection_container_h=sum(D_a*e_a_h/L_a), applying capital_method including every all-history vector/lifetime replacement once. For each ordinary device interval, proved shared_device_h=0 with shared_zero_proof_ID gives e_a_h=direct_device_h, without evaluating all_reserved_device_seconds. Only actual shared_device_h>0 evaluates direct_device_h+shared_device_h*reserved_device_seconds_h/all_reserved_device_seconds with complete known finite positive all_reserved_device_seconds. For each logger interval, proved shared_device_h=0 gives e_a_h=direct_device_h without an area ratio; only shared_device_h>0 adds shared_device_h*beneficiary_union_m2/all_served_union_m2 with complete known finite positive all_served_union_m2. Unknown shared status or coverage is incomplete, not zero. Positive finite native D_a/D_provider_a, L_a, final all_history_e and Q obligations remain mandatory. | asset_ID; asset_model; asset_BOM; D_a; D_provider_a; B_a_x; V_a_x; native_unit; source_stage_ID; polygon_outer_m2; void_polygon_m2; reserved_surface_m2_h; interval_h; start_UTC; end_UTC; direct_device_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; beneficiary_union_m2; all_served_union_m2; e_a_h; L_a; all_history_e; old_f; old_V; owner_ID; pool_ID; version; Q; tare_container_ID; direct_container_h; container_reservation_ID; shared_status; shared_zero_proof_ID | A_building_h; A_shelf_h; A_counter_h; A_lighting_h; A_checkout_h; A_camera_h; A_admin_device_h; A_cpe_h; A_nvr_h; A_logger_h; A_balance_h; A_tape_h; f_a_h; V_a_x; lifetime_delta_x; A_collection_container_h | ghg-product |
| digital_quantity | network_in; backend_in; payment_in; admin_in; capture_in; storage_in | n_network_h sums actual unique connectionh under shared_sources; n_backend_h/n_admin_h sum actual executed/reserved original processingh with unique event line-second shares; n_payment_h sums unique authorization attempts times actual within-basket line-second shares. n_capture_h=sum(actual distinct frame_ID count*original frozen FOV beneficiary_union_m2/all_FOV_union_m2), direct-exclusive frames retained without a ratio. Provider capture D is actual frames, B/D independent; no successful image default. n_storage_h=sum(bytes_j/1000000000*retention_h_j*capture_owner_share_j) with original capture ownership fixed. GB=10^9bytes, GiB=2^30bytes; measured provider GB*h denominator must match, no unit substitution. For actual exact FINAL_OWNER quantities retain their actual assigned native activity and skip documented applied layer. Provider own remote power/capital remains; local same-source exclusions require exact stage proof. Each final n/Q expands its own matching actual native B/D only once. | digital_source_ID; service_type; interval_ID; connection_h; event_ID; processing_h; line_seconds_h; all_line_seconds; q_direct_h; q_shared; d_h; d_all; frame_ID; frame_count; beneficiary_union_m2; all_FOV_union_m2; bytes_j; retention_h_j; capture_owner_share_j; provider_B_x; provider_D; provider_native_unit; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q | n_network_h; n_backend_h; n_admin_h; n_payment_h; n_capture_h; n_storage_h | ghg-product |
| job_quantity | cleaning_in; qa_in | Evaluate only the actual original unique job_ID service_type branch. For service_type=cleaning, all R_clean_direct_h/R_clean_shared/reserved_surface_h/all_reserved_surface/total_m2/worked_m2/completed_m2 fields are JOB-LOCAL measured m2; direct-only proved R_clean_shared=0 gives R_clean_job_h=R_clean_direct_h without a ratio. Only positive shared quantity gives R_clean_job_h=R_clean_direct_h+R_clean_shared*reserved_surface_h/all_reserved_surface with complete known finite positive all_reserved_surface. q_job_h=R_clean_job_h; D_job=total_m2>0, the original booked reserved area. For service_type=qa, direct_job_count is the actual JOB-LOCAL count already assigned directly to target h, while shared_job_count is the actual still-unassigned JOB-LOCAL count; these physical original-job sets are disjoint, not target and all-source synonyms. Their records, not attempt/retry/result counts, identify each actual original job under its original contract scope. qa_original_native_job_count is an independently evidenced actual COMPLETE original job/contract native count over ALL owners, not constructed from target h. The all-owner count map must reconcile qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count, with target direct_job_count=direct_job_count_owner for owner h. An actual unique qa_original_job_ID may identify one original job from its real contract/count record; this is no PCR-fixed site estimate of1. Only target direct count, never other owners direct counts, enters q_job_h. reserved_processing_seconds_h/all_reserved_processing_seconds are actual JOB-LOCAL original reserved processing seconds including failed/unused reservations. Direct-only proved shared_job_count=0 gives n_qa_job_h=direct_job_count without ratio; only positive shared quantity gives n_qa_job_h=direct_job_count+shared_job_count*reserved_processing_seconds_h/all_reserved_processing_seconds with complete known finite positive all_reserved_processing_seconds. q_job_h=n_qa_job_h; D_job=qa_original_native_job_count>0, independently measured from the complete original native scope and verified against the full all-owner map. Target q_job_h may equal0 while D_job remains positive; actual independently proved B_exact_h_x is still added directly. No target absence can erase an exact-owner contribution. Missing independent native count, incomplete owner map or unproved direct/shared partition is incomplete, never a target-based substitute denominator. D_job is separate from every source_native_D. Each original job vector uses its own q_job_h/D_job only for B_job_unassigned_x, and adds actual exact B_exact_h_x directly under bounded_jobs; never expand each job using whole-pool activity. Only AFTER each local job quantity/vector is formed define R_clean_h=sum_cleaning_job_ID(R_clean_job_h) and n_qa_h=sum_qa_job_ID(n_qa_job_h); final card/Q occurs once. Completed m2/successful results remain independent outcome QA, never original reservation drivers. The union protocol field schema is conditional: cleaning m2-family fields are NOT_APPLICABLE to qa jobs; QA count/processing-seconds-family fields are NOT_APPLICABLE to cleaning jobs. Record field_applicability and not_applicable_evidence_ID from actual original contract/service_type. Do not measure or evaluate inapplicable numeric fields, and do not fill them with0 or unknown. Unknown applicable data remains incomplete. Common source/stage/owner/executed-attempt fields apply to both real job types; exact-owner split and physical transport/treatment/capital methods are unchanged. The independent QA native-count/all-owner-map fields apply only to service_type=qa; they are NOT_APPLICABLE with original contract/service_type evidence in the cleaning branch, just like the existing QA count/processing-seconds family. | job_ID; service_type; contract_ID; source_stage_portion_ID; source_extent; source_native_activity; source_native_D; source_B_x; source_exchange_unit; R_clean_direct_h; R_clean_shared; reserved_surface_h; all_reserved_surface; total_m2; worked_m2; completed_m2; direct_job_count; shared_job_count; reserved_processing_seconds_h; all_reserved_processing_seconds; attempt_ID; executed_stage; result_status; B_job_all_x; B_job_unassigned_x; B_exact_h_x; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; field_applicability; not_applicable_evidence_ID; applicable_field_status; qa_original_native_job_count; qa_original_native_count_record_ID; qa_original_contract_scope_ID; qa_original_job_ID; qa_all_owner_count_map_ID; qa_owner_ID; direct_job_count_owner; qa_count_map_completeness_proof_ID; qa_direct_shared_disjoint_proof_ID | R_clean_job_h; n_qa_job_h; R_clean_h; n_qa_h; B_job_h_x; q_job_h; D_job | ghg-product |
| freight_quantity | freight_loaded; freight_empty; freight_idle | For every observed original mode segment retain original activity a_source in provider native t*km/vehicle*km/vehicle*h. Compute loaded activity from measured actual payload_t*segment_km, empty from actual vehicle count*empty_km, idle from actual powered vehicle count*idle_h. At every source/consignment/event/owner level preserve transport_method: a_child=a_direct_child+a_shared_parent*driver_child/sum_all_child(driver_child), only for positive shared source; actual already assigned a_child starts directly there. driver_mode is actual binding_payload*segment_km, frozen_reserved_capacity*empty_km or frozen_reserved_capacity*idle_h with all same-mode beneficiary records. Do not multiply an assigned quantity by source share again. T_mode_h=sum actual final-owner retail quantities; separate exact F original inbound selection from actual historical reverse purpose maps. Actual native provider B/D remains distinct. payload_t=(payload_gross_kg-payload_tare_kg)/1000 from independent actual loading gross/tare. For volume-binding routes measure actual occupied nonoverlapping loaded-unit envelope length_m*width_m*height_m, sum actual envelope_m3 by source/consignment/event/owner; do not use nominal garment size or arbitrary density. All empty/idle reservations freeze this same proved binding kg/m3 capacity before departure, with independent original reservation records at each lower layer. T_loaded_h=T_mode_h for mode=loaded, T_empty_h=T_mode_h for mode=empty, T_idle_h=T_mode_h for mode=idle; separate same-mode sources/units throughout. | transport_source_ID; mode; segment_ID; vehicle_count; payload_t; segment_km; empty_km; idle_h; binding_capacity_unit; binding_capacity_proof_ID; binding_payload; frozen_reserved_capacity; reservation_ID; freeze_time; a_source; a_direct_child; a_shared_parent; driver_child; all_driver_mode; consignment_ID; transport_event_ID; original_purpose_ID; assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_activity_unit; owner_ID; pool_ID; version; Q; payload_gross_kg; payload_tare_kg; loaded_unit_ID; length_m; width_m; height_m; envelope_m3; occupied_envelope_map_ID | T_loaded_h; T_empty_h; T_idle_h | ghg-product |
| carrier_quantity | garment_waste; package_waste | D_carrier=dispatch_gross_kg-dispatch_tare_kg for each actual unique dispatch portion; do not subtract reuse/retained stock again. Garment D is direct independent same-state weighing of each actual original garment and its exact original-purpose owner before consignment aggregation; no invented target fraction. Complete original package D is direct for an exclusive original package owner; only a positive shared package uses the frozen actual original receiving garment-count target n_package_target/all_package_original_count once. Complete homogeneous source package count includes every actual original/beneficiary and failed/zero-sale pool; it is positive/finite/known. Direct-only package evidence evaluates no absent ratio. The whole actual package dispatch remains raw physical D for QA; D_package_h is its attributable portion, never current packing wet-mass/F reassignment. D_garment_h and D_package_h are typed sums. Held_pred_close=held_open+condemned_net_kg+QA_return_kg+waste_return_kg+other_actual_held_in_kg+measured_state_change_kg-held_to_QA_kg-dispatch_net_kg-held_sample_exit_kg-held_to_goods_kg-confirmed_held_missing_kg. Held_residual=observed_held_close-Held_pred_close with same sign as goods. Retain independently weighed event-free same retained portion start/end gross/tare/net kg, start/end UTC, event-free proof, clock/scale calibration for measured_state_change_kg; do not infer it from closure or call it emission/dry change. Count condemnation, sample fates and kg are linked independent ledgers; full garment sacrifice is one F original, not another goods loss when its sample exits. For each independently qualified endpoint_pair_ID of the identical retained physical portion, start_net_kg=start_gross_kg-start_tare_kg and end_net_kg=end_gross_kg-end_tare_kg; measured_state_change_kg=sum_qualified_disjoint_pairs(end_net_kg-start_net_kg). The entire paired interval must have evidence of no actual addition/removal/sample/transfer and no unresolved event or lineage. Do not duplicate an endpoint pair or include the same physical portion and time interval in two pairs; disjoint intervals may retain the same original portion_ID with independent qualification for each; preserve original portion IDs/coverage and every independent actual movement in its own ledger. Only measured qualified portions contribute their observed differences; never extrapolate a sampled subportion change to all held stock or infer change from closure. Tare is exclusively an actual external reusable weighing container/platform independently measured at the same endpoint, linked to the named collection_container_life or actual integrated balance_life object/BOM and source-stage proof. Remaining garment labels are garment body; the original carton/contained original inner packing in package_waste are carrier body, never tare. Do not subtract them from complete carrier net kg. The actual tare-container/platform lifecycle remains fully included once; this rule changes neither Q/W/I nor receiver pre-intake U. | carrier_ID; portion_ID; original_ID; source_package_ID; dispatch_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; owner_map_ID; held_open; condemned_net_kg; QA_return_kg; waste_return_kg; other_actual_held_in_kg; measured_state_change_kg; held_to_QA_kg; held_sample_exit_kg; held_to_goods_kg; confirmed_held_missing_kg; observed_held_close; retained_portion_ID; start_gross_kg; start_tare_kg; start_net_kg; end_gross_kg; end_tare_kg; end_net_kg; state_start_UTC; state_end_UTC; event_free_proof_ID; scale_calibration_ID; clock_calibration_ID; Q; n_package_target; all_package_original_count; package_original_owner_map_ID; endpoint_pair_ID; endpoint_no_event_proof_ID; endpoint_pair_overlap_audit_ID; retained_portion_coverage_ID; tare_scope_ID; tare_object_BOM; actual_carrier_constituent_record_ID; tare_asset_stage_proof_ID | D_garment_h; D_package_h; Held_pred_close; Held_residual; start_net_kg; end_net_kg; measured_state_change_kg | ghg-product |
| treatment_quantity | treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | U_h=sum unique original pre_intake_portion_kg with actual complete_status=1 and exact owner map, applying treatment_method completed-U share at every unassigned shared layer; keep actual final-owner assigned U directly. R=receiver_gross_kg-receiver_tare_kg independently at PRE-treatment gate. Completed-U providers match actual U only. H_partial_h sums actual executed stageh using direct subdivisions or same-stage portion_kg*actual_residence_s driver at every still-unassigned layer; exact assigned amounts retain actual native quantity. Provider B/D is independent and stage-specific. Failed/rejected/returned partial resources survive U=0; no zero times undefined shared ratio. Execute separately for carrier_class=garment or package, retaining U_garment_h, U_package_h, H_partial_garment_h and H_partial_package_h and their own receiver/B/D; no blended treatment factor. These are the four distinct card activities, not another target fraction. The actual original garment has one exact original-purpose owner (g_owner=1 for that owner, otherwise0). For a completed complete original package, g_owner=n_package_target/all_package_original_count from its frozen original receiving-count owner map; direct-exclusive package uses g_owner=1 with no shared ratio. At the owner layer define completed_U_owner_kg=pre_intake_portion_kg*g_owner for actually completed unique portions only. For partial stages define partial_driver_owner=portion_kg*actual_residence_s*g_owner. These quantities are the mode-matching owner driver portions, not an additional final target factor: once the owner layer has been applied retain actual assigned U/activity and never multiply g_owner again. Receiver intake is independently measured, not dispatch kg scaled to force agreement; unknown completion/owner map remains incomplete. Define portion_kg only as the independently measured time-weighted mean mass of the same physical original portion, actual stage and state across its actual residence interval, not intake kg. For every complete contiguous measured stage_mass_segment_ID, duration_s=segment_end_UTC-segment_start_UTC. Exclusive RAW_GROSS mode segment_mean_net_kg=segment_mean_gross_kg-segment_mean_tare_kg, with independently measured same-interval actual container tare; exclusive ALREADY_NET mode retains measured segment_mean_net_kg with no second tare. partial_mass_residence_kg_s=sum(segment_mean_net_kg*duration_s); actual_residence_s=sum(duration_s)>0; portion_kg=partial_mass_residence_kg_s/actual_residence_s. These segment means must be actual full-interval sensor-integrated means with original sample records and independently qualified mass/clock response, not an interpolated endpoint estimate. Split at every actual mass addition/removal, original-portion/state/stage transition and logged cadence change; preserve actual changed-portion lineage and independently measured change records. No intake snapshot, inventory closure residual or unqualified interpolation supplies a mean. Missing intervals, unresolved changes or inadequate response/cadence qualification are incomplete, never zero/receipt-mass substitution. All source/carrier/owner partial drivers use this same actual integral; partial_driver_owner=partial_mass_residence_kg_s*g_owner is exactly portion_kg*actual_residence_s*g_owner, preserving the existing original g_owner map once and actual already-assigned scope. | receiver_ID; carrier_ID; portion_ID; pre_intake_portion_ID; pre_intake_portion_kg; receiver_gross_kg; receiver_tare_kg; complete_status; completed_portion_ID; completed_U_all_kg; completed_U_target_kg; stage_ID; stageh; portion_kg; actual_residence_s; partial_driver_child; partial_driver_all; direct_activity; shared_activity; actual_assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_unit; owner_ID; pool_ID; version; Q; carrier_class; original_ID; n_package_target; all_package_original_count; package_original_owner_map_ID; g_owner; stage_mass_segment_ID; mass_mode; segment_start_UTC; segment_end_UTC; segment_mean_gross_kg; segment_mean_tare_kg; segment_mean_net_kg; mass_sample_ID; mass_sample_timestamp_UTC; mass_sample_gross_kg; mass_sample_tare_kg; mass_sample_net_kg; mass_configured_cadence_s; mass_cadence_effective_start; mass_cadence_effective_end; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_coverage_status; mass_sensor_ID; mass_calibration_ID; mass_clock_ID; mass_clock_calibration_ID; mass_response_qualification_ID; mass_change_event_ID; mass_change_timestamp_UTC; independently_measured_added_kg; independently_measured_removed_kg; original_portion_lineage_ID; portion_state_ID | U_garment_h; U_package_h; H_partial_garment_h; H_partial_package_h; R; completed_U_owner_kg; partial_driver_owner; partial_mass_residence_kg_s; portion_kg; actual_residence_s | ghg-product |
| complete_vector | all inventory rows | For each exchange x with identical identity/property/unit/source stage, retain raw core numerator C_x including electricity and F only once. Restore any normalized external module z_m_x to its original compatible numerator z_m_x*D_m (actual original denominator/pool/version), or retain evidenced actual raw B_m_x directly; these modes are exclusive. Apply only remaining physical/source/owner/job/lifetime rules above before summing disjoint contributions. Final X_x=(C_x+sum(B_m_x))/Q; here B_m_x is each disjoint already attributed actual raw support/freight/treatment/capital exchange numerator, after exclusive restoration and only remaining attribution layers. No core C_x including F/electricity is repeated in B_m_x. Native service activities alone do not prove original B/D coverage; every named module needs complete actual vectors, positive native D, source-stage overlap audit and original assigned-scope proof before dataset completeness. Do not add kg to MJ or raw totals to normalized values. | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; module_mode | X_x | ghg-product |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identities | all inventory rows | Before dataset completeness bind each actual flow/state/type/property/unit and native provider model/denominator to matching original evidence. Candidate absent UUID is unverified, not zero or invented verified flow. Scientific methodology review remains pending. | Actual original/receipt/hash and field comparison |
| coverage | all inventory rows | Every named module requires actual quantities/full BOM/stage/source completeness. Positive shared ratios require complete finite positive same-unit denominators; direct-only proven absence evaluates no undefined ratio. Native provider D, asset lifetime L and final Q remain positive and known. | Full original-source and all-beneficiary reconciliations |
| bilingual | all inventory rows | Every card/rule/formula/protocol field and condition has a complete Chinese counterpart with same stable IDs, qualifiers, units and obligation. Machine projection must contain the defining method and complete Raw/Inputs; source-cell survival alone is insufficient. | Actual parsed EN/ZH per-field audit and semantic reading |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| valid_scope | all inventory rows | Require every required qualifier, actual manufacturer lot/BOM and specialized physical counter route proof; leaf title or catalogue alone never proves scope. Full-period no-tryon/no-treatment/no-serving-plant gate and actual ambient gaps must pass before route completeness. | ghg-product |
| valid_ledgers | all inventory rows | Validate goods count, held carrier kg, original source/BOM conservation, actual gross custody movements, final acceptance and S/F/T/O independently; no hidden unknowns, double condemnation, repeated manufacture or current-fate rewriting of historical events. Q=0 pools remain unnormalizable with all real resources. | ghg-product |
| valid_sources | all inventory rows | Check every original native B/D, actual assigned scope, physical mode/layer, full/partial treatment gate, asset lifetime history and job exact-owner split. Reconcile source vectors and complete carrier/component histories; retain every failure/idle/unused resource. No data-package completeness or scientific approval follows from finite measurement/projection pass. | ghg-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Incremental specified single-garment physical counter service, with actual full source completion |
| excluded_use | Entire leaf coverage; garment manufacture equivalence; scientific/quality/certification approval; absent-route default |
| required_metadata | All 12 qualifiers; actual original source/owner/native D/pool/version and exact scope; unresolved identities |
| required_quality_disclosure | Candidate; actual quantity/provider/identity coverage; scientific review pending; zero-output and late histories |
| update_trigger | Actual product/route/BOM/stage/source/lifetime/acceptance/return/receiver change; original corrections |

## 11. Data Sources

| source_id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62233 | official_guidance | UN Statistics Division, CPC Version 3.0, 62233; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62233 | Actual classification note only; narrower apparel route, no product/retail LCI |
| fruit-original-t | handbook | Fruit of the Loom ORIGINAL T 0610820 official sell sheet; https://www.fruitoftheloom.eu/shop/ecom_PrintableSellSheet?lang=en_GB&style=0610820 ; current print view https://www.fruitoftheloom.eu/p/0610820/print?lang=en_GB&style=0610820 | Actual style/white/M/cotton-labelled crew-neck configuration. Retained PDF white140/colours145g/m2; current page weight131–149g/m2 grouping with140/145 description differs. Neither is actual garment mass, exact lot/BOM, package state, LCI or stock proof. M case120 is nominal catalogue count only; care/certification/plastic-free/zero-landfill are manufacturer claims, not retail defaults or approval. |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter9 printed63 PDF65 Tables9.1–9.2; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Process subdivision and physical relationship allocation principles only. PCR-specific driver, source/lifetime/job/return equations are declared design requiring scientific review, not prescribed factors or full standard conformity. |
