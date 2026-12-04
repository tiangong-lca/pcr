---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fruits-and-vegetables
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Internet private-door incremental retail of original canned pineapple chunks in juice

## 1. Scope and Applicability

This candidate methodology covers new original sealed ambient thermally preserved Ananas comosus pineapple chunks in pineapple juice, optional declared citric acid, metal cans, one-can/order/parcel private nonbusiness domesticUS Internet road-door retail under the supported scope_gates and class_scope rules. Brand/unitcode, actual nominal/measured fill, region/lot, cultivar/chunkcut/recipe/juice-acid/thermal route and can/coating/closure/full BOM define g; no DOLE/20oz/UPC gate. One single original can is one service, never a twelve-can case; every g supplies own lot release/recipe/source and actual quantities. Case citric-acid footnote versus ingredient listing must be resolved for actual lot, no acid fraction or recipe default. Retain INCREMENTAL retail boundary: successful W/I excluded, all failed originals W/I restored once; all extra retail packing/delivery/returns/site fates included. Domestic road-only constrains post-receipt fulfilment, never pre-receipt origin modes. Actual contract origin/window/case cutoffs prospectively recorded, no retailer policy defaults. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fruits-and-vegetables |
| classification_refs | CPC 3.0 62321; narrower |
| covered_products | new original sealed ambient thermally preserved Ananas comosus pineapple chunks in pineapple juice, optional declared citric acid, metal cans, one-can/order/parcel private nonbusiness domesticUS Internet road-door retail; actual homogeneous g and private residential-door Internet/mail route, no literal brand/model gate |
| excluded_products | Other fruit/cut/medium/preservation/container, fresh/chilled/frozen, mixedSKU/case-reference, businesswholesale/pickup/counter/used, retailer food-opening/repack, airsea postreceipt; customer consumption asoutput |
| representative_product | DOLE Pineapple Chunks in Juice, 20 oz; case UPC 100-38900-01473-2 is a separate packaging coordinate. Manufacturer consumer footnote mentions citric acid/clarified juice while its ingredient display does not list citric acid: actual region/revision/lot label and BOM govern admission; no acid fraction is inferred.; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Electronic ordering/payment, ambient receipt/stock, sealed-can pick/pack, domestic road parcel delivery/returns; actual supporting resources and failures included. |
| market_state | Manufacturer-sealed shelf-stable food can; actual label and seal admission required, no retailer food processing. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Incremental Internet retail order fulfilment and accepted door delivery of the admitted sealed can. |
| How much | One can-level final-valid accepted service; actual population denominator Q from cp_orders. |
| How well | Correct admitted SKU, sealed/saleable state, actual private final-consumer door receipt and settled event history. No invented food-safety limits. |
| How long or cycle | One original order/fulfilment cycle through final settlement; all prior capacity and late linked corrections retained. |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted Internet retail door-delivery service for one sealed pineapple-chunk-in-juice metal can |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | SKU; unit_UPC; region; lot_label_revision; seal_state; channel; private_final_consumer_purpose; door_gate; observation_cutoff; actual_terms_origin; Q_population; source_stage_registry; source_versions; unresolved_identities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product; reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount 1 is one accepted service; Q independently counts valid actual final events under calc_q. Each g nominal fill and original case configuration are traceability parameters, never a conversion to service count or measured mass; DOLE 20 oz and 12/20 oz are examples only. |
| one_normalization | all rows |  |  | Every row is per 1 reference flow; amount.basis.kind=reference_flow. Raw own-dimension X/Q is calculated under calc_normalize, not a per-machine or second normalization. |
| electricity_energy | electricity | Net calorific value | MJ | Use cp_energy same-instrument segments and kWh*3.6 only; true-minus-indicated correction is signed once. |
| residual_mass | residual_dispatch; residual_return; residual_complete | Mass | kg | Current dispatch/return kg and original pre-treatment completed U kg require independent matched state measurements; never infer U or an elementary release from stock residual. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New sealed admitted cans, original source/custody lineage and first retailer commitment/receipt; declared excluded successful W/I. |
| starting_condition_role | incremental retail starting gate |
| product_classification_scope | Narrow subset of fruits/nuts preserved products under CPC 62321; fresh and processed routes are not equivalent. |
| recursive_input_rule | Do not recurse into the same retail service; original merchandise sources attach by unique original lineage under calc_goods. |
| upstream_dataset_requirement | Actual applicable complete native supplier/provider sources with independent D AND V/B, stage/gate identity and the fixed all-owner method; unknown sources remain incomplete. |
| disclosure | Incremental convention, actual product/route/site/provider/source pins, successful W/I exclusion, failed restoration, cutoff and unresolved conditions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gates | all rows | Admit domesticUS private nonbusiness Internet orders for original sealed metal cans of ambient thermally preserved pineapple chunks in pineapple juice with optional actually declared citric acid, any conforming manufacturer/fill g. No DOLE/20oz/unitUPC mandatory gate; verify actual regional label/lot/species/cut/complete ingredients/juice concentration/acid declaration/thermalrelease/can coating-closure-fullBOM and supplier original W/I boundaries. Resolve actual case acid conflict by lot evidence, not nutrient or footnote fractions. Exactlyone can in one self-locking mailer/insert parcel per order/door instruction, electronic payment/directthermal paperlabels/printer and actual road door delivery retained. Entry procurement/ordercapacity commitment or receipt whichever first consumes attributed resources; exit final-valid handover plus all linked cancellations/refusals/returns/loss/source/waste settlement. A can is not a case. Preserve original_source_boundary incremental successfulW/I exclusion/failedW/I once and all real support/packing/freight/fates, no manufacturer mode restriction before receipt. Exclude other fruit/cuts/media/preservation/containers, freshcoldfrozen, mixedcase-reference, businesswholesale/pickup/counter/used/foodprocessing, postreceiptairsea. Actual prohibited activity retained unresolved pending explicit reviewed extension, neverzero. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | un-cpc-623; un-cpc-62321; dole-product; dole-consumer; walmart-fulfillment |
| class_scope | all inventory rows | Reusable class: new original sealed ambient thermally preserved Ananas comosus pineapple chunks in pineapple juice, optional declared citric acid, metal cans, one-can/order/parcel private nonbusiness domesticUS Internet road-door retail. Brand/unitcode, actual nominal/measured fill, region/lot, cultivar/chunkcut/recipe/juice-acid/thermal route and can/coating/closure/full BOM define g; no DOLE/20oz/UPC gate. One single original can is one service, never a twelve-can case; every g supplies own lot release/recipe/source and actual quantities. Case citric-acid footnote versus ingredient listing must be resolved for actual lot, no acid fraction or recipe default. Retain INCREMENTAL retail boundary: successful W/I excluded, all failed originals W/I restored once; all extra retail packing/delivery/returns/site fates included. Domestic road-only constrains post-receipt fulfilment, never pre-receipt origin modes. Actual contract origin/window/case cutoffs prospectively recorded, no retailer policy defaults. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-623; un-cpc-62321; dole-product; dole-consumer; walmart-fulfillment |
| original_source_boundary | failed_goods; failed_inbound; cp_goods | This is incremental retail: successful original merchandise manufacture W and original supplier-to-first-retail-receipt I are excluded and disclosed, but every ultimately failed/lost/rescinded original restores W and I once. Extra retail packing and all retailer operation, delivery/redelivery/returns and local original-packaging physical fates remain included for success and failure. W ends at the actual original supplier release gate and includes original can/fill/primary and original transport packing manufacture; I starts at that same gate and ends first actual retail receipt; I expressly excludes merchandise and original shipping-packaging manufacture already in W. Original inbound interruption before receipt belongs to I. Actual pre-receipt modes/geography are unrestricted by the domestic road-only post-receipt route. |  |
| contained_stage_registry | all rows; cp_services; cp_assets; cp_freight; cp_residual | Before completeness, the retailer and every provider sign one immutable resource_stage_ID registry with source_ID/version, component, time, owner, native denominator and included/excluded gates. Each physical utility/material/asset/transport/treatment event has exactly one original source. HVAC contains its plant, operation electricity, refrigerant maintenance/releases and terminal responsibility; cleaning contains floor-cleaning chemicals/water/equipment/travel/effluent; sanitary contains sanitary facility components/water/energy/cleaning/wastewater, but not building shell or general floor cleaning. Hosting contains remote server/network/storage/software/support and their assets/energy; local computer/router/electricity remain foreground. Payment includes provider processing/security and its infrastructure, excludes local hosting/device stages. Calibration includes technician, actual reference standards/clock/source equipment, energy, travel, specimens and their fates; a certificate is not resource-free. Asset sources contain disjoint manufacture/installation/repair/terminal stages only. No actual internal resource or external species/medium may be omitted behind a fee or opaque vector. Missing composition, source, stage or release evidence makes the relevant source incomplete. |  |
| absence_and_people | all rows; cp_orders; cp_services | No product refrigeration is assumed necessary from the unopened shelf-stable product evidence; actual serving cooling/heating, standby, landlord or temporary systems still require inventory. The chosen electricity/HVAC route requires actual full-period drawings, lease, meters, inspections and provider stage coverage; no unproved absence of combustion/refrigerants or hidden shared utility is zero. Staff person_ID and shift_ID clocks cover administration/order support/cleaning and failed/idle tasks; partition one actual timeline once. Sanitary access must identify the actual accessor and matched original staff shift; visitor/customer access is a separate beneficiary. Wages are not emissions. Exclude staff commuting/food and customer devices, post-acceptance consumption/disposal and independent customer transport, but never retailer-responsible door delivery or returns. | dole-product |
| packing_and_carriers | mailer; insert; label; collection_sack; residual_dispatch; cp_packing; cp_residual | Only the actual admitted individually received complete mailer, insert and label-sheet configurations may use these rows; their original sources include integral wrappers/backings and inbound through receiving, and expressly exclude post-receipt local collection/transport/treatment, which belongs to residual rows. Use actual incoming piece identity and state; nominal advertised 20 oz is neither gross can mass nor packing mass. Original successful merchandise transport carton manufacture is excluded with W, while its actual site disposal remains included. The actual admitted polyethylene collection sack has its separate collection_sack Product source at first use/pre-use loss, including integral wrappers and inbound; residual services expressly exclude that manufacture/inbound. Its later physical whole-carrier fate is included once, with no second sack treatment exchange. The admitted printer/label combination is direct thermal with integral label coating; verify actual specifications and stock consumption rather than assuming ink/ribbon absent. If actual ink/ribbon is consumed, the route is unresolved until an atomic source and fate are added. Customer-held packing fates are outside except when returned under retailer responsibility. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| fulfilment | Internet order and door fulfilment | required | Admitted original orders including failed/partial resources | foreground | per reference flow |
| residual | Retail residual carrier management | conditional | Actual generated/held/returned carriers or consumed capacity, including U=0 | foreground | per reference flow |

### Process: Internet order and door fulfilment (`fulfilment`)

#### Inputs

##### Product flows

###### Original sealed pineapple-chunk-in-juice metal can at supplier release (`failed_goods`)

The product state is the original sealed can at supplier release, not its later condemnation/custody state. Restore original goods manufacture W only for original cans finally failed, lost or rescinded without another qualifying final consumer handover. A whole original canned food is one configured product; never add its can or juice as another manufacture input.

- Selected flow: Original sealed pineapple-chunk-in-juice metal can at supplier release
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: F / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_goods`

###### Original supplier-to-retail-receipt canned-pineapple inbound service (`failed_inbound`)

Count unique original can-level inbound commitments belonging to failed originals; this is a defined can-level service, not an instruction count. Environmental I is its own numerator, distinct from W. Actual multimodal pre-receipt legs and consumed interrupted resources remain included.

- Selected flow: Original supplier-to-retail-receipt canned-pineapple inbound service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: I_count / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_goods`

###### Self-locking corrugated-board mailer (`mailer`)

One complete individually received packing piece of the admitted supplier specification; source manufacture, integral wrapper/backing and inbound are attached once at first use or pre-use loss. Count actual pieces rather than an assumed number per successful can.

- Selected flow: Self-locking corrugated-board mailer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_mailer / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_packing`

###### Die-cut corrugated-board single-can insert (`insert`)

One complete individually received packing piece of the admitted supplier specification; source manufacture, integral wrapper/backing and inbound are attached once at first use or pre-use loss. Count actual pieces rather than an assumed number per successful can.

- Selected flow: Die-cut corrugated-board single-can insert
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_insert / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_packing`

###### Individual direct-thermal self-adhesive paper shipping-label sheet with backing (`label`)

One complete individually received packing piece of the admitted supplier specification; source manufacture, integral wrapper/backing and inbound are attached once at first use or pre-use loss. Count actual pieces rather than an assumed number per successful can.

- Selected flow: Individual direct-thermal self-adhesive paper shipping-label sheet with backing
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_label / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_packing`

###### Warehouse building shell and fixed fitout (`building`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Warehouse building shell and fixed fitout
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_building / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Warehouse storage rack (`rack`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Warehouse storage rack
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_rack / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Packing workbench (`bench`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Packing workbench
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_bench / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Manual pallet jack (`jack`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Manual pallet jack
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_jack / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Parcel weighing scale (`scale`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Parcel weighing scale
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_scale / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete order-processing workstation computer (`computer`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Complete order-processing workstation computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_computer / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Direct-thermal shipping-label printer (`printer`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Direct-thermal shipping-label printer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_printer / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Warehouse network router (`router`)

Lifetime fraction of each actual complete asset, summed by this class; each instance has its own BOM, restored source vector, installation, repairs, transport, terminal fate and full all-owner exposure history. Operating energy and separately contracted support stages are excluded from this asset source.

- Selected flow: Warehouse network router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: A_router / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Electricity, alternating current (`electricity`)

Measured point-of-use AC for warehouse lighting, local devices and handling; provider, voltage and mix are not established by this flow identity. Include idle and closed hours; exclude only separately proved contained service meters once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_energy`

###### Internet commerce hosting and communications reservation service (`hosting`)

A single bounded actual service scope with its fixed native metrology and stage registry in calc_services. A prospective eligible scope is not an acquired contract. Preserve all actual direct, shared, failed, partial and nonprocessing consumption; unavailable native D AND V leaves this row incomplete.

- Selected flow: Internet commerce hosting and communications reservation service
- Flow property / unit: Time / h
- Amount rule: H_host / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Electronic payment instruction processing service (`payment`)

A single bounded actual service scope with its fixed native metrology and stage registry in calc_services. A prospective eligible scope is not an acquired contract. Preserve all actual direct, shared, failed, partial and nonprocessing consumption; unavailable native D AND V leaves this row incomplete.

- Selected flow: Electronic payment instruction processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_pay / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Warehouse space-conditioning service (`hvac`)

A single bounded actual service scope with its fixed native metrology and stage registry in calc_services. A prospective eligible scope is not an acquired contract. Preserve all actual direct, shared, failed, partial and nonprocessing consumption; unavailable native D AND V leaves this row incomplete.

- Selected flow: Warehouse space-conditioning service
- Flow property / unit: Time / h
- Amount rule: H_hvac / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Warehouse floor-cleaning reservation service (`cleaning`)

A single bounded actual service scope with its fixed native metrology and stage registry in calc_services. A prospective eligible scope is not an acquired contract. Preserve all actual direct, shared, failed, partial and nonprocessing consumption; unavailable native D AND V leaves this row incomplete.

- Selected flow: Warehouse floor-cleaning reservation service
- Flow property / unit: Time / h
- Amount rule: H_clean / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Employee sanitary-facility access service (`sanitary`)

A single bounded actual service scope with its fixed native metrology and stage registry in calc_services. A prospective eligible scope is not an acquired contract. Preserve all actual direct, shared, failed, partial and nonprocessing consumption; unavailable native D AND V leaves this row incomplete.

- Selected flow: Employee sanitary-facility access service
- Flow property / unit: Time / h
- Amount rule: H_san / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Scale and timekeeping calibration job service (`calibration`)

A single bounded actual service scope with its fixed native metrology and stage registry in calc_services. A prospective eligible scope is not an acquired contract. Preserve all actual direct, shared, failed, partial and nonprocessing consumption; unavailable native D AND V leaves this row incomplete.

- Selected flow: Scale and timekeeping calibration job service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_cal / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Road parcel door-delivery instruction service (`door_freight`)

One unique original carrier instruction accepted for outbound delivery, redelivery or a retailer-responsible return; all child legs construct one root vector. Count issued original instructions including cancellations; this is an activity count, not a count-based weighting of already allocated environmental vectors.

- Selected flow: Road parcel door-delivery instruction service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_door / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_freight`

#### Outputs

##### Product flows

###### Accepted Internet retail door-delivery service for one sealed pineapple-chunk-in-juice metal can (`reference_service`)

One final-valid accepted can-level service under calc_q; full rescission removes its original acceptance, while price-only adjustment with valid handover does not. The reference product identity remains unbound.

- Selected flow: Accepted Internet retail door-delivery service for one sealed pineapple-chunk-in-juice metal can
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: method_formula
- Collection protocol: `cp_orders`
- Sources: `un-cpc-623`; `un-cpc-62321`

### Process: Retail residual carrier management (`residual`)

#### Inputs

##### Product flows

###### Sealable polyethylene residual collection sack (`collection_sack`)

One actual admitted complete individually received polyethylene collection sack, counted at first use or pre-use loss, with its own manufacture/integral-wrapper/inbound source. This source excludes post-receipt collection/transport/treatment; sack physical fate is contained once in the whole residual carrier.

- Selected flow: Sealable polyethylene residual collection sack
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_sack / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_residual`

###### Retail residual-carrier collection instruction service (`residual_freight`)

One root instruction for the actual sealed nonhazardous residual carrier, from site storage through receiver intake and physical returns; includes pre-intake handling/wait and disjoint road legs, never final treatment.

- Selected flow: Retail residual-carrier collection instruction service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: N_resfreight / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_residual`

###### Complete treatment service for sealed nonhazardous retail residual carrier (`residual_complete`)

Actual unique original pre-treatment portions finally completely treated, independently matched to receiver completion. This is distinct from site dispatch D and receiver intake R, and includes actual complete treatment and subsequent terminal stages once.

- Selected flow: Complete treatment service for sealed nonhazardous retail residual carrier
- Flow property / unit: Mass / kg
- Amount rule: U / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_residual`

###### Dedicated interrupted residual-treatment line reservation service (`residual_partial`)

Actual dedicated line clock for interrupted processing and consumed post-intake preparation, wait or no-execution capacity; full clock coverage and immutable original portion ownership are required even if U=0. Later completion replaces history rather than adding the same stages twice.

- Selected flow: Dedicated interrupted residual-treatment line reservation service
- Flow property / unit: Time / h
- Amount rule: H_partial / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_residual`

#### Inputs

##### Waste flows

###### Sealed nonhazardous retail residual collection carrier (`residual_return`)

Gross actual physical carrier mass returned by the receiver, with matching original portions and independent current-state measurements. No new condemnation or manufacture is created.

- Selected flow: Sealed nonhazardous retail residual collection carrier
- Flow property / unit: Mass / kg
- Amount rule: Return_mass / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_residual`

#### Outputs

##### Waste flows

###### Sealed nonhazardous retail residual collection carrier (`residual_dispatch`)

Gross current-state mass physically leaving the site. The defined whole carrier contains site-origin condemned cans, source cartons, admitted mailer/insert/label residues and its collection sack; do not add contained food, metal, paper or sack a second time.

- Selected flow: Sealed nonhazardous retail residual collection carrier
- Flow property / unit: Mass / kg
- Amount rule: D / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_residual`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_common | all rows | Direct physical subdivision has priority. For every actual source resource stage record full V, proved all-owner direct quantities/vectors and independently evidenced remaining common stages. Require direct_all + common = full at each resource level; vector subtraction cannot invent a missing physical flow. Assign each direct stage once, then apply only its fixed same-unit all-beneficiary driver to common stages, including failed, empty, idle and reserved owners. Never apply that driver again to direct stages or to full V; never renormalize an unknown share. Positive sources with missing/nonpositive denominators remain incomplete. |  |
| fixed_drivers | cp_assets; cp_energy; cp_services; cp_freight; cp_residual | Use measured reserved net floor m2*h for building, warehouse common electricity and HVAC; sum shelf-level union polygons minus holes within each level then sum levels for rack m2*h; measured net workbench support m2*h for benches; actual physical device reservation h for jack/scale/computer/printer/router; hosting reserved configured core*h including idle; payment original instruction resource vectors under calc_services; cleaning actual dedicated crew reservation h then measured reserved floor-area share among all beneficiaries; sanitary actual access-person h matched to staff shifts; calibration original job dedicated actual clock followed by device reservation h among all calibrated devices. Parcel common loaded/empty/idle stages use actual reserved external parcel volume as fixed in calc_freight. Residual partial resources are dedicated to one actual original portion/owner per clock segment. These are fixed causal drivers, not a modeller choice or revenue allocation. |  |
| source_restoration | all source-backed rows | Keep source document/record level explicit: V_source is a raw complete native source vector for independently measured native D_source, not an already allocated root vector. Actual B_source is independently measured extent of the matching source/configuration/state/period; V_full = V_source * B_source / D_source, once. Then apply the fixed ownership layers once. An already constructed per-event/root/asset vector retains its original source and allocation receipts and is summed without another all-root Count denominator. Activity counts remain unweighted counts. Changes to contained stage V replace that stage inside original V_source and propagate to old owners/Q; D_source changes only from independent measurement correction. |  |
| history_no_credit | all rows | Maintain original object/portion, consignment/root/leg, request, final owner/pool/Q and source-version ledgers separately. Internal transfer and receiver return are movements, not another original input, condemnation, manufacture or avoided-burden credit. No substitution or recycling credit is assigned. Reallocation, physical return, later qualifying final-consumer resale, revised source/life or delayed treatment replaces all affected original owners/periods/old Q descendants with signed corrections; do not create a clean new cohort that drops prior resources. Unsettled originals remain pending. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | fulfilment | reference_service | event_ledger | event_ID; order_ID; recipient_ID; settlement_state; original_can_ID; SKU; UPC; lot; region; seal_state; label_revision; purpose; acceptance_state; handover_event_ID; door_receipt; cancellation; refusal; return_ID; rescission; price_adjustment; cutoff; terms_origin; person_ID; shift_ID; start_i; end_i | Retailer order owner reconciles original accepted order/payment/custody/carrier/door receipt/claim records; independently verify recipient final-consumer purpose and SKU/lot label. Retain complete staff timelines and all-owner purpose map. Aggregation detail: calc_q; one original event_ID ledger, no sales/revenue proxy | Item(s); s; h | each original event and every correction | entire original procurement/order capacity through settlement and late-event history | all serving sites, remote support and customer door | per reference flow | immutable event lineage, actual applicable terms and timestamps, independent door/custody reconciliation |
| cp_goods | fulfilment | failed_goods; failed_inbound | origin_and_source_ledger | carrier_ledger_ID; record_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; owner_ID; loading_gate; unloading_gate; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; H_root; H_all; start_i; end_i; all_reserved_m3km; all_reserved_m3h; native_property; native_unit; original_can_ID; can_inbound_commitment_ID; origin_gate; receipt_ID; original_state; native_B_W; native_D_W; V_W; inbound_root_ID; native_B_I; native_D_I; V_I; root_owner_volume; all_original_can_count; failed_original_can_count; source_version; configuration_g; manufacturer_site_region; species_material_identity; actual_recipe; processing_preservation_route; lot_release_basis; nominal_fill_unit; measured_net_kg; measured_gross_kg; container_metal_coating_closure_BOM; original_supplier_source_version; storage_release; acceptance_specification; actual_citric_acid_declaration; actual_juice_composition; thermal_release_record | Procurement/source owners retain original release/receipt counts, complete supplier native source and all inbound root/leg/provider records; directly count failed original can IDs and preserve continuing originals. Loading-gate geometry and all beneficiaries measured separately from nominal product mass. Aggregation detail: calc_goods and calc_freight; source documents and physical receipt records keep separate provenance For each g collect and reconcile original lot label, complete recipe and acid declaration, species, thermal-preservation release, complete can/coating/closure BOM and own source versions; independently weigh matched original-can net/gross mass with calibrated instruments, recording units, cadence, uncertainty and original evidence. Actual lot evidence resolves case ingredient/footnote conflicts without inferred fractions; unknown configuration blocks admission. | Item(s); m3; km; h; source-native units | each original receipt, movement, failure and correction | from actual original supplier source through final fate including interruptions before receipt | actual supplier release gate, all pre-receipt legs and first retailer receipt | per reference flow | same original gate/state, independent B AND D AND V, root uniqueness and source-stage closure |
| cp_packing | fulfilment | mailer; insert; label | piece_origin_ledger | packing_ledger_ID; record_ID; piece_ID; source_ID; source_version; original_receipt_state; configuration; G; unused_count; wrapper_ID; backing_ID; owner_ID; actual_current_state; current_kg | Packing owner counts actual individually received complete pieces and records first use/pre-use loss at original receiving state. Preserve actual material/BOM/label and integral wrappers; weigh current waste independently using calibrated scale. Aggregation detail: calc_packing; same immutable packing_ledger_ID/record_ID shared views read one physical event once | Item(s); kg | each receipt/use/loss/return and stock cutoff | all original pieces through eventual fate | receiving, packing station, stock and residual store | per reference flow | piece identity/state closure, supplier source stage evidence, scale calibration and independent stock checks |
| cp_assets | fulfilment | building; rack; bench; jack; scale; computer; printer; router | asset_lifetime_ledger | asset_ID; class; component_ID; BOM; source_ID; source_version; V_source; B_source; D_source; installation; repair_ID; transport_ID; terminal_ID; interval_ID; start_i; end_i; reserved_area_or_device_share; net_floor_m2; shelf_level_ID; net_level_m2; net_bench_m2; L_a; E_a; owner_ID; old_Q | Asset custodian surveys actual net geometry, records actual per-instance reservations and every outer-clock boundary, obtains independent source BOM/metrology and same-dimension life evidence. Keep original cumulative all-owner histories; reconcile physical devices to sources, calibration and terminal carriers. Aggregation detail: calc_assets; sum per-instance fractions and vectors separately; no representative asset source | Item(s); s; h; m2; m2*h; source-native units | each interval/change/repair; complete lifetime update at retirement | entire each actual asset life, all prior owners and periods | all actual serving building areas/shelf levels/worktops/physical devices | per reference flow | survey version, component-stage registry, same-unit life evidence, immutable clocks, all-owner closure |
| cp_energy | fulfilment | electricity | meter_segment_ledger | energy_ledger_ID; record_ID; meter_ID; segment_ID; source_ID; start_time; end_time; start_kWh; end_kWh; signed_true_minus_indicated_correction; reset_endpoint; replacement_endpoint; included_submeter_ID; direct_load_interval; common_meter_segment_ID; direct_meter_segment_ID; target_reserved_floor_m2_i; all_reserved_floor_m2_i; common_reserved_floor_m2h; owner_ID; calibration_ID | Meter owner reads actual parent/contained meter boundaries at every reset/replacement and period boundary, with signed calibration correction and actual same-time owner maps. Context loggers have stated actual cadence/calibration/uncertainty/gaps and cannot prove unobserved continuous compliance. Aggregation detail: calc_energy; immutable energy_ledger_ID/record_ID is the sole original meter event read by all process views | kWh; MJ; s; h; m2*h | each meter segment and boundary; declared actual logger cadence | complete actual reporting source period including idle/closed hours | warehouse serving loads and exact contained-service submeter boundaries | per reference flow | actual instrument endpoints, calibration/reference source/energy ownership, all-owner direct/common resource closure |
| cp_services | fulfilment | hosting; payment; hvac; cleaning; sanitary; calibration | native_contract_and_stage_ledger | ledger_ID; record_ID; contract_ID; H_full; server_instance_ID; core_configuration; C_all_i; C_target_i; served_zone_ID; target_reserved_conditioned_floor_m2_i; all_reserved_conditioned_floor_m2_i; crew_configuration; target_reserved_floor_m2_i; all_reserved_floor_m2_i; target_matched_access_person_h; all_matched_access_person_h; V_direct_target; V_remaining_common_i; source_ID; version; stage_ID; V_source; D_source; B_source; native_property; native_unit; request_ID; event_ID; person_ID; shift_ID; start_i; end_i; core_count; reserved_floor_area; reserved_device_h; all_owner_extent; direct_resource; common_resource; calibration_ID; receiver_ID; fate_ID | Each real provider/source custodian supplies original contract, resource-stage metrology, independent native D AND V and B, energy/material/asset/release/fate records and all-owner clocks. Retailer checks exact included/excluded scope against foreground. Staff-sanitary accessor/shift and actual specimens/reference equipment are separately evidenced. No provider or dataset is presumed acquired. Aggregation detail: calc_services and calc_service_ownership; each actual ledger_ID/record_ID once; distinct contract/supply records retain provenance | h; core*h; m2*h; person*h; Item(s); source-native units | each actual request/job/access/clock interval/resource event and source correction | complete source period and original contract job through final terminal responsibility | actual remote hosting/payment, serving HVAC/floor/sanitary and calibration providers | per reference flow | raw independent native denominator and complete stage inventory; actual calibration, clock closure, signed scope/owner reconciliation |
| cp_freight | fulfilment | door_freight | carrier_root_ledger | carrier_ledger_ID; record_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; owner_ID; source_version; loading_gate; unloading_gate; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; H_root; H_all; start_i; end_i; V_source; D_source; B_source; native_property; native_unit; all_reserved_m3km; all_reserved_m3h; door_receipt; return_ID | Carrier and retailer match original instructions, actual parcel dimensions/weighing, odometer/GPS/clock records and door/refusal/return proofs. Actual vehicle/source records supply complete resource stages and all beneficiaries, including empty/idle/failed/no-movement consumption. Aggregation detail: calc_freight; immutable carrier_ledger_ID/record_ID shared door views read same event once | Item(s); m; m3; kg; t*km; km; s; h; m3*km; m3*h; source-native units | each root/leg/loading/repacking/idle/return and source revision | all post-receipt retailer-responsible road fulfilment through settlement | warehouse door to customer door and actual returns; excludes original inbound I | per reference flow | actual load-gate geometry/calibrated scale, root-child uniqueness, GPS/clock uncertainty, complete direct/common sources |
| cp_residual | residual | collection_sack; residual_freight; residual_dispatch; residual_return; residual_complete; residual_partial | carrier_custody_and_treatment_ledger | custody_ledger_ID; packing_ledger_ID; record_ID; piece_ID; original_receipt_state; G; sack_source_ID; sack_source_version; sack_V_source; sack_D_source; sack_B_source; carrier_ID; portion_ID; owner_ID; original_owner_ID; current_state; composition; open; generated; physical_returns; retained_state_change; dispatched; confirmed_missing; observed_close; D; R; U; V_U; D_U; B_U; V_U_direct_target; V_U_common; target_completed_U; all_completed_U; start_i; end_i; V_H; D_H; B_H; V_H_direct_all; V_H_direct_target; V_H_common; H_all; H_owner; old_Q; carrier_ledger_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; loading_gate; unloading_gate; native_property; native_unit; freight_V_source; freight_D_source; freight_B_source; H_root; all_reserved_m3km; all_reserved_m3h; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; source_version | Site custodian counts each admitted complete collection sack at original first use/pre-use loss under calc_packing with actual original manufacture/inbound source, then weighs each actual complete sealed nonhazardous carrier at every movement and independently observes retained stock. Receiver supplies separate intake, return, original pre-treatment portion/state, completion and dedicated partial-line source clocks with full resource metrology and exact original owner history. Freight collector supplies its independent original root/native sources under calc_freight, using V_source=freight_V_source, B_source=freight_B_source and D_source=freight_D_source with actual source units and records; these are distinct from treatment V_U/D_U/B_U and V_H/D_H/B_H. Shared views of one actual movement name the same immutable custody_ledger_ID/record_ID; distinct intake/completion/line records keep their own provenance and link portion_ID. Aggregation detail: calc_residual and calc_freight; D/R/U/partial clocks never inferred from each other | kg; s; h; Item(s); m3; km; m3*km; m3*h; source-native units | every receipt/generation/return/dispatch/state change/completion/line interval and independent period stock count | all physical carrier history including held and rejected stock, delayed completion and corrections | site residual store, actual collector legs/intake and admitted receiver dedicated treatment line | per reference flow | calibrated separate scales/state identity, independent closing stock, full source/native denominators, complete clock/portion/error coverage and no unproved release |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | reference_service; cp_orders | Q = count of distinct original can-level handover_event_ID currently final-valid in the frozen population. Require accepted electronic order, admitted sealed SKU/region/lot, nonbusiness final-consumer purpose, actual door receipt and no unresolved refusal/full rescission/physical return. Partial price-only refund with valid handover keeps Q; full rescission without movement removes Q but retains custody/resources and moves original W/I to F pending later qualifying resale; physical return removes its original acceptance. No-movement status correction replaces the same event. Cancelled/unshipped/failed delivery gives no Q. A repeat delivery that finally hands over the same original is one event; a separately accepted replacement original is separate and failed original keeps its F lineage. Freeze observation cutoff and applicable actual terms/claim window from their actual origin; unsettled/late events prevent final closure and trigger historical correction, never invented time limits. Q=0 retains unnormalizable resources. | order_ID; original_can_ID; handover_event_ID; recipient_ID; purpose; acceptance_state; settlement_state; cutoff | Q |  |
| calc_goods | failed_goods; failed_inbound; cp_goods | Partition each original can into exclusive current states S=final-valid qualifying success, F=final failed/lost/rescinded, T=continuing transfer/return inventory, O=pending/other identified owner; retain complete state transitions and unique origins. F is actual can count, never residual or Q. For each homogeneous admitted original source/configuration/gate, independently record all_original_can_count and failed_original_can_count; restore W_full=V_W*native_B_W/native_D_W once from independent same-unit native source extents, then W_F=sum W_full*failed_original_can_count/all_original_can_count. All original can IDs close to the same source population, including failed and pending originals; no heterogeneous source products share this count denominator. Already proved direct per-original W vectors are summed with no second count factor. I_F = sum unique original inbound root vectors attributable to failed originals; each root restored once from actual source ratio native_B_I/native_D_I, including executed and consumed interrupted/pre-execution stages, then original loading-gate reserved-volume share. I_count is the independently recorded number of unique original can-level inbound commitments for failed originals, including failed execution; it is not root/leg count and never renormalizes allocated I_F. Match each can_inbound_commitment_ID to one original can and its actual root-stage lineage. Missing commitments remain incomplete. For this inbound view the calc_freight source aliases are V_source=V_I, B_source=native_B_I and D_source=native_D_I, with their exact native units/source record and all actual root clock/geometry fields collected in cp_goods. Root child legs verify/construct parent, not extra full roots. Preserve matched original receiving state/count and independent native source extents; no nominal mass or W+I combined numerator copied into both rows. T/O remain unresolved until fate/owner settled; later S resale releases original W/I from F by historical replacement, never another manufacture. | original_can_ID; can_inbound_commitment_ID; original_state; origin_gate; native_B_W; native_D_W; V_W; inbound_root_ID; native_B_I; native_D_I; V_I; root_owner_volume; all_original_can_count; failed_original_can_count | F; I_count; W_F; I_F |  |
| calc_packing | mailer; insert; label; collection_sack; cp_packing; cp_residual | For each admitted complete receiving piece_ID freeze original configuration and counted unit at receipt. Assign its source once on first use or pre-use loss G; N_mailer/N_insert/N_label/N_sack = sum unique G counts owned by this population, with unused originals still inventory. Direct original job assignment has priority; shared intact outer packs use actual same-state owner piece counts across all beneficiaries, with integral wrapper manufacture/inbound included once. Carry every original wrapper/backing and carton to actual current carrier fate, not a count-to-wet-mass conversion. Later wet waste kg is only current fate metrology. Shared views read the same immutable packing_ledger_ID/record_ID once. | piece_ID; original_receipt_state; G; owner_ID; packing_ledger_ID; record_ID | N_mailer; N_insert; N_label; N_sack |  |
| calc_assets | building; rack; bench; jack; scale; computer; printer; router; cp_assets | For actual asset a, restore complete native manufacture/installation source V_a from V_source*B_source/D_source before lifetime allocation, then add disjoint actual repair/parts/transport/terminal responsibility under the same original stage registry. No per-machine mass is assumed. For each actual interval i, duration_i=end_i-start_i in s; h_i=duration_i/3600; e_a_owner = sum_i h_i * same_i_reserved_area_or_device_share. The alias same_i_reserved_area_or_device_share is actual reserved net m2 for building/rack/bench geometric classes, and a dimensionless actual reserved share of one physical device for jack/scale/computer/printer/router; it is never an unspecified unit choice. For every geometric interval sum all-owner reserved net areas to the identical actual full net area; for devices sum all-owner shares to 1 over the one actual object clock. Building e/L uses surveyed net floor m2*h, rack uses the identical actual net shelf-level area set m2*h, bench net support m2*h, and each physical jack/scale/computer/printer/router uses device h. Interval owner shares include idle/reserved/closed hours, close to the single actual outer clock, and never multiply a full outer duration inside the sum. Expected L_a is independently evidenced same-dimension total life, >= actual all-owner accumulated E_a. f_a_owner=e_a_owner/L_a; A_class=sum_a f_a_owner and vector_class=sum_a f_a_owner*V_a, each instance with its own source. Cumulative all-period/all-owner sum f<=1. On final retirement use actual totalE as denominator and replace all old f/V/Q records. Terminal responsibility is allocated once by the defined lifetime shares, not a second manufacture fraction or dumped on the last user. Residual/unassigned life or missing L/source remains incomplete. | asset_ID; source_ID; source_version; V_source; B_source; D_source; interval_ID; start_i; end_i; reserved_area_or_device_share; L_a; E_a; owner_ID; old_Q | A_building; A_rack; A_bench; A_jack; A_scale; A_computer; A_printer; A_router |  |
| calc_energy | electricity; cp_energy | For one unchanged instrument/no-reset segment, true_kWh = end_kWh-start_kWh+signed_true_minus_indicated_correction. Observed reset/replacement endpoints define separate segments; never subtract across meters or add another reset adjustment. Subtract only proved included contained-service submeters once, never independent disjoint meters. E_full_MJ = sum true_kWh * 3.6. Assign proved direct local-device/load intervals once, allocate only independently recorded remaining common meter stages by all-owner reserved net floor m2*h for the same source/period, including closed/idle space; direct_all+common=full. Define E_direct_target as the sum of calibrated actual direct-meter segments matched to the original target owner, and E_common_i as the independently measured calibrated common-meter segment i; never infer unmeasured physical common electricity by a vector residual. For that same segment h_i=(end_time_i-start_time_i)/3600, target_reserved_floor_m2h_i=target_reserved_floor_m2_i*h_i and all_reserved_floor_m2h_i=all_reserved_floor_m2_i*h_i. E=E_direct_target+sum_i E_common_i*target_reserved_floor_m2h_i/all_reserved_floor_m2h_i, once, with full actual direct-all plus common source closure and no repeat target share on E_direct_target. Energy conversion 3.6 is not an emission factor. Source calibration and meter/reference-clock energy/capital are contained in calibration and asset sources with actual stage ownership. | meter_ID; segment_ID; start_kWh; end_kWh; signed_true_minus_indicated_correction; included_submeter_ID; direct_load_interval; common_reserved_floor_m2h | E |  |
| calc_services | hosting; payment; hvac; cleaning; sanitary; calibration; cp_services | Keep each actual contract/configuration and original source record separate. Hosting H_host is actual configured reserved server instance h; common backend stages use actual all-owner reserved core*h with core count frozen per configuration, including idle. HVAC H_hvac is actual plant reservation h; common sources use same-period reserved conditioned floor m2*h, including unoccupied/standby. Cleaning H_clean is actual dedicated original crew-job reservation h, including mobilization/preparation/wait/failed/partial/unused consumed capacity; job shared target share uses same-period all-beneficiary surveyed reserved floor area, not completed cleaned area. Sanitary H_san is actual accessor person h over independently observed access intervals linked to person_ID AND original staff shift_ID; provider all-accessor D includes visitors separately. Payment N_pay counts unique original accepted authorization/capture/reversal instructions, including failed attempts, never retries masquerading as one event. Calibration N_cal counts unique actual accepted original jobs including failed/partial jobs; original job clocks cover reference devices, energy/calibration materials/travel/fates and all beneficiaries. Native V_source AND D_source are independently obtained with actual raw stage/resource metrology and a fixed native_property/native_unit signature; B_source and D_source have the identical actual native unit (no undocumented hour/count/area conversion), B_source source-wide extent and all-owner same-period membership; restore V_full once. For payment/calibration construct each event vector from its directly metered stages plus remaining common stages weighted by actual reserved configured core*h for payment or calibrated-device reservation h within actual dedicated job clocks for calibration. Activity N is the unweighted sum of original event counts; sum already constructed event vectors by original owner without another Count D or time share. For each hosting configuration define C_all=sum_i actual_reserved_core_count_i * actual_h_i and C_target=sum_i actual_target_reserved_core_count_i * actual_h_i from one common full source clock; H_host=sum_i actual_h_i * target_reserved_cores_i/all_reserved_cores_i. HVAC H_hvac=sum_i actual_plant_h_i * target_reserved_conditioned_floor_m2_i/all_reserved_conditioned_floor_m2_i. Cleaning H_clean=sum_j actual_dedicated_crew_job_h_j * target_reserved_floor_m2_j/all_reserved_floor_m2_j, including every actually consumed interval. Sanitary H_san=sum unique matched actual target accessor h; H_all includes all actual staff and separately identified visitor/customer access h. For hourly services H_target is measured same-state target extent; source-wide D/B and H-target ownership cover identical source/configuration/period, including actual nonprocessing/standby. Direct-assigned extent may skip only that same owner layer when independently proved with all-owner closure. No fee-to-vector factor. | ledger_ID; record_ID; contract_ID; H_full; server_instance_ID; core_configuration; C_all_i; C_target_i; served_zone_ID; target_reserved_conditioned_floor_m2_i; all_reserved_conditioned_floor_m2_i; crew_configuration; target_reserved_floor_m2_i; all_reserved_floor_m2_i; target_matched_access_person_h; all_matched_access_person_h; V_direct_target; V_remaining_common_i; source_ID; version; stage_ID; V_source; D_source; B_source; native_property; native_unit; request_ID; event_ID; person_ID; shift_ID; start_i; end_i; core_count; reserved_floor_area; reserved_device_h; all_owner_extent; direct_resource; common_resource | H_host; N_pay; H_hvac; H_clean; H_san; N_cal |  |
| calc_service_ownership | hosting; hvac; cleaning; sanitary; cp_services | Record H_full as independently measured FULL source reservation h before any target assignment, never an already owned H_target. For each original source/configuration/time interval i derive actual_h_i=(end_i-start_i)/3600 once and preserve one complete outer clock. Hosting H_full is configured physical/reserved server instance h; C_all_i and C_target_i are independently measured all-beneficiary and target reserved core counts on that same instance/configuration/interval, including idle/reserved use. Set p_host_i=C_target_i/C_all_i. HVAC H_full is actual plant reservation h; p_hvac_i=target_reserved_conditioned_floor_m2_i/all_reserved_conditioned_floor_m2_i for its actual served zone, including unoccupied/standby reservations. Cleaning H_full is actual dedicated original fixed-configuration crew reservation h including mobilization/preparation/failed/wait/nonprocessing; p_clean_i=target_reserved_floor_m2_i/all_reserved_floor_m2_i for that same original job and interval, not cleaned/completed area. Sanitary H_full=sum all independently matched actual access-person h, not facility wall-clock h or assumed staff shift duration; p_san=target_matched_access_person_h/all_matched_access_person_h within the same source/state/period, including separately identified nonstaff beneficiaries. For hosting/HVAC/cleaning set H_target=sum_i actual_h_i*p_i; a wholly dedicated clock segment has proved p_i=1 for its actual owner and 0 for all others. For sanitary H_san is the actual target matched access-person h. Every all-owner map closes once to H_full and every driver denominator is independently recorded and positive when source consumption is positive. Restore V_full=V_source*B_source/D_source once from independently measured same native unit/state/configuration/period B_source and D_source. At each resource stage, V_target=V_direct_target + sum_i V_remaining_common_i*p_i, using p_san for sanitary common stages; direct-all+remaining-common=full must be independently proved. The h activity is assigned once, and its resulting H_target/H_full ratio is NOT an additional multiplier on already assigned V_target or V_direct_target. A common vector already assigned by p_i is summed directly; no second core/floor/person/target-hour allocation. Missing H_full/driver clocks, owner membership, direct/common proof or native sources remains incomplete. | H_full; start_i; end_i; server_instance_ID; core_configuration; C_all_i; C_target_i; served_zone_ID; target_reserved_conditioned_floor_m2_i; all_reserved_conditioned_floor_m2_i; crew_configuration; target_reserved_floor_m2_i; all_reserved_floor_m2_i; person_ID; shift_ID; target_matched_access_person_h; all_matched_access_person_h; V_direct_target; V_remaining_common_i; V_source; B_source; D_source | H_host; H_hvac; H_clean; H_san; hourly_service_owned_vectors |  |
| calc_freight | door_freight; residual_freight; failed_inbound; cp_freight; cp_residual; cp_goods | For each unique immutable root instruction_ID retain original issuer, accepted/cancelled time, source scope/version, parcels, actual legs, loading/unloading gates and all original owner/pool links. Build one root environmental vector from disjoint actual stages, never one full vector per child leg. At each loaded road segment measure actual exterior parcel geometry at loading, union nonoverlapping reserved envelope m3 by root/owner, all carried and reserved empty capacity beneficiaries, km and actual source-wide V/D/B; allocate remaining common loaded stage by owner reserved m3*km/all-beneficiary reserved m3*km. Empty repositioning uses original instruction-reserved m3*actual empty km and all reserving beneficiaries; actual idle uses reserved m3*h and all reserving beneficiaries. Direct measured dedicated stages are assigned once before these common shares. Retain measured loaded t*km as QA/activity, not as an extra vector. Actual no-movement consumed dispatch/preparation/communication/reservation h stays in its original root stage with native h source and original reserved owner; do not set it zero when km=0. For no-movement consumed resources require dedicated original instruction clock segments with actual duration_i=end_i-start_i and h_i=duration_i/3600; H_root=sum same-original matched consumed h and H_all=sum all same-source/state/configuration/period consumed reservation h across every original beneficiary including failed/idle portions. Restore raw native V_source*B_source/D_source once, assign proved direct resource stages first, then remaining common no-execution stage vector times H_root/H_all once. H_all is independent of root count and positive when such resources are consumed; missing or shared-unseparated clocks remain incomplete. A merely future booking is not consumed h. Parcel splits/repacking create measured geometry versions and conserve original owner portions; DIM billed weights/tariffs/carrier advertisements are not actual m3, mass, modes or LCI. N_door/N_resfreight are unique root issued counts; their environmental numerators sum already constructed root vectors with no all-root Count denominator again. Inbound I retains actual modes and their measured native sources and loading-gate all-beneficiary volume driver; missing mode-specific source is incomplete. | carrier_ledger_ID; record_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; owner_ID; source_version; loading_gate; unloading_gate; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; H_root; H_all; start_i; end_i; V_source; D_source; B_source; native_property; native_unit; all_reserved_m3km; all_reserved_m3h | N_door; N_resfreight; root_vectors |  |
| calc_residual | residual_dispatch; residual_return; residual_complete; residual_partial; residual_freight; cp_residual | The admitted physical residual carrier is dedicated to one original owner/pool/version and contains only that owner’s admitted site-origin residues and its own sack; actual sealing and movement records prove segregation. Each original portion_ID and current same-state kg is independently weighed before entering that carrier; do not assume a target fraction from gross carrier kg. All components, including common sack/wrappers, belong to that one proved original purpose exactly once. If a carrier actually mixes other owners without those independent matched measurements and a conserving fixed original-purpose map for its common components, the record is incomplete and cannot be assigned by guessed mass shares. Track each whole residual carrier_ID with actual composition/admission, original portion_ID/owner, independent current kg/state and gross outgoing D, physical return Return_mass, receiver intake R, and unique original pre-treatment kg finally fully treated U. D, R and U are independent; D=0 can coexist with historical-stock U>0. Returns/subsets have their own matched portion measurements and state, never assumed unchanged mass share. At site held_predicted_close=open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing. For retained_state_change, identify the same retained physical portion before/after the interval, weigh it independently with actual calibrated scale/state/timestamps and verified no receipt/withdrawal in between; a missing matched observation is unresolved, not an inferred stock residual. Observe close independently; residual=observed-predicted with signs preserved; do not turn residual into emissions/movement. Source origins/count remain separate from current wet custody kg. For actual full treatment independently measure B_U as source-wide completed original pre-treatment kg, and D_U as the native same-unit/source/state/configuration/period reference extent; restore V_U_full=V_U*B_U/D_U once. Record proved V_U_direct_target and independently evidenced V_U_common with direct-all+common=V_U_full; V_complete_target=V_U_direct_target+V_U_common*target_completed_U/all_completed_U, where all_completed_U is independently recorded same-state unique completed kg across ALL owners, not R, D or target U. Apply the completed-U share only to remaining common stages, never again to directly owned vectors; receipt R alone never qualifies U. Full source excludes collection/road/pre-intake stages in residual_freight and all unfinished stages in partial source. Partial H_partial=H_owner=sum actual dedicated line segment duration/3600 for each matching unique target original portion/owner, including preparation/wait/no-execution consumed capacity; partition one actual outer line clock, no overlaps/gaps, with independent source-wide same-state D_H/B_H and full actual V_H covering energy/materials/assets/maintenance/releases/fates. Define H_all=sum all actual same-state source line-segment h, including all original owners and nonprocessing capacity, and H_owner=sum matching actual target dedicated segment h; Restore V_H_full=V_H*B_H/D_H once. Independently evidence V_H_direct_all, V_H_direct_target and V_H_common for that same full source extent/state/configuration/period; require V_H_direct_all+V_H_common=V_H_full at each resource stage, with V_H_direct_target the proved target-owned subset of V_H_direct_all. The sole environmental assignment is V_partial_target=V_H_direct_target+V_H_common*H_owner/H_all. Apply H_owner/H_all only to the independently evidenced remaining common vector V_H_common; sum the proved directly owned vector once without any hour-share multiplier. Never apply the target hour share to V_H_full or again to an already assigned common/direct vector. A line shared simultaneously between owners is outside this dedicated method and remains incomplete until direct physical subdivision; no invented mass-time interpolation. On later completion replace original partial-stage records with the actual complete historical source that includes those same stages, cancel old partial vectors by signed correction, preserve old owner/Q, never append another full source. Collection sack manufacture/inbound is charged by independent first-use/pre-use-loss N_sack even when U=0 and H_partial=0. Complete/partial treatment sources exclude that original manufacture/inbound and contain the actual whole-carrier terminal fate once. Missing actual sack, transport, held-storage or treatment sources remain incomplete, never zero. | carrier_ID; portion_ID; owner_ID; original_owner_ID; current_state; open; generated; physical_returns; retained_state_change; dispatched; confirmed_missing; observed_close; D; R; U; V_U; D_U; B_U; V_U_direct_target; V_U_common; target_completed_U; all_completed_U; start_i; end_i; V_H; D_H; B_H; V_H_direct_all; V_H_direct_target; V_H_common; H_all; H_owner; old_Q | D; Return_mass; U; H_partial; V_partial_target; physical_residual |  |
| calc_normalize | all rows | For every nonreference row x keep its physically collected/derived unnormalized numerator X and source environmental numerator separately; a_x=X/Q and v_x=owned_source_vector/Q, dividing by Q once only. Reference output is exactly 1 by method formula. Quantities F, I_count, packing pieces, asset fractions, MJ, service h/instructions, waste D/Return_mass/U and partial h retain their own dimensions. Neither intermediate activities nor rejects are fixed to 1. Do not multiply a vector again by already used composition, destination, native restoration or owner fractions. Unknown values/identities are incomplete, not zero; no mandatory numeric defaults or QA limits are invented. | X; Q; owned_source_vector | a_x; v_x |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | all rows | Only electricity is bound to an actual retained historical public flow read. Other card identities and Time/native-unit support are candidates; require official direct-read matching object/state/direction/type/property/unit/medium before complete dataset use. Count/Mass support never proves a product/service flow binding. | Actual official record and independent per-card identity review |
| source_and_field_completion | all rows | Actual product label/lot/BOM conflicts, providers/contracts/native D AND V/B, all source resource stages, field clocks/geometry/meter calibration, owners and carrier receivers/fates must be completed and independently reviewed; absence proof is required before not_applicable. Missing/unknown never becomes zero. | Frozen original records, complete all-owner ledgers and signed stage registry |
| metrology_and_qualification | all protocols | Declare actual instruments, calibration/source energy ownership, cadence, uncertainty, gaps and synchronization. Context-only loggers do not establish continuous compliance. No actual continuous acceptance criterion may be claimed without independently qualified sampling/lag/spatial/error coverage against actual sourced limits; this PCR invents no cadence, tolerance, grace or gap-fill approval. No wet-mass residual identifies an emitted species/medium. | Actual metrology/source records and unresolved gap register |
| bilingual_projection | all rules and rows | Retain the same ordered IDs, objects, direction/type, units, numerator/Q, source stages, conditions, negations and exceptions in both languages; inspect actual parsed sources, identity, boundary, profile, cards and complete rules after normal sync. Projection validity does not approve scientific content. | Complete source/parsed bilingual comparison and independent methodology review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_gate | all rows | Use only the admitted SKU/state/channel/door route and final-valid Q definition; unresolved events, source identity, allocation, metrology, source D/V or stage/fate gaps make dataset completeness inconclusive. |  |
| validate_closure | all protocols | Require unique original S/F/T/O lineage, direct-all/common full source closure, complete all-owner asset clocks/life, meter segments, native source extents, root/child geometry histories, independent D/R/U/partial and physical stock closure, with historical signed replacement. A failed closure is not an emission factor or allocation residual. |  |
| validate_status | all rows | Candidate authored methodology is review-required. Finite measurement/projection checks, localized names and aligned translation do not establish field conformity, all flow identities, scientific approval or publication. Report performed/skipped checks, advisories, unknowns and exact completion conditions. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | incremental retail service candidate |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | After actual field/identity/source/method review, the same specific product, incremental convention, channel, population and door route only. |
| excluded_use | No whole-leaf claim, fresh/processed equivalence, merchandise-inclusive comparison without reconciliation, wholesale/counter/pickup equivalence or approved food-safety/LCI-factor claim. |
| required_metadata | SKU; UPC; region; lot_label_revision; actual_route; source_stage_registry; source_versions; Q_population; cutoff; actual_terms_origin; all_owner_history; D_R_U; uncertainty |
| required_quality_disclosure | Disclose excluded successful W/I, separately restored failed W/I, actual pending T/O, unbound row identities, field/provider/native-source gaps and historical electricity identity limitation. |
| update_trigger | Actual label/region/BOM/route/provider/configuration/native source/life/owner change, late return/rescission, source correction or delayed carrier completion requires versioned historical replacement and review. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-623 | official_guidance | United Nations Statistics Division, CPC 3.0 group 623, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | New goods ordered remotely and shipped/delivered to the customer door; excludes mere website display/pickup interpretation. |
| un-cpc-62321 | official_guidance | United Nations Statistics Division, CPC 3.0 subclass 62321, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62321 | Groups 012/013/213/214; narrower preserved-fruit route only, no automatic fresh-route equivalence. |
| dole-product | official_guidance | Dole Packaged Foods, Pineapple Chunks in Juice - 20 oz, https://www.dolefoodservice.com/product/6 | 20 oz unit UPC and separate 12/20 oz case UPC; unopened shelf-stable state. Nominal specification only, no actual mass/stock/transaction/source factors. |
| dole-consumer | official_guidance | Dole Sunshine, Canned Pineapple Chunks in 100% Pineapple Juice 20 oz, https://www.dolesunshine.com/us/en/products/canned-pineapple-chunks-in-100-pineapple-juice-20oz/ | Juice product/20 oz option; preserve citric-acid footnote versus displayed ingredients as an actual-label admission question. Made-in/advertising is not a measured supplier route. |
| walmart-fulfillment | official_guidance | Walmart, Fulfillment Options, https://www.walmart.com/cp/fulfillment-options/1987240 | First-party distinction of local-store door delivery and home parcel shipping versus pickup; supports the channel concept, not this SKU availability, participating provider, actual mode or source performance. |
