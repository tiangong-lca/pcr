---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Specialist electrical-store retail of original unused PVC-backed rubber-adhesive insulation-tape rolls


## 1. Scope and Applicability

This candidate methodology covers unused complete factory-packed PVC/PVC-copolymer-backed rubber-based pressure-sensitive electrical insulation tape rolls with original core/primary pack, physical electrical-supplies specialist retail under the supported boundary_goods and class_scope rules. Brand/model, actual width/length/thickness, backing/adhesive/additive recipe, manufacture date/lot/regional instructions, core and pack BOM are g fields, no Scotch/Super33+/T33P/3M/19mmx20m gate. Whole original roll is one service, not metres or pure PVC; actual count/length/mass source basis needs explicit matching conversion, never label dimensions as measured quantity. Case conditional5year shelf-life/region/test values do not become universal release/storage/acceptance limits. Require actual lot applicable instructions and qualified storage history; no product application/testing/install/stock demonstration. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity


| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c |
| classification_refs | CPC 3.0 62299; narrower; plastic self-adhesive tapes within class 3692 only |
| covered_products | unused complete factory-packed PVC/PVC-copolymer-backed rubber-based pressure-sensitive electrical insulation tape rolls with original core/primary pack, physical electrical-supplies specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate |
| excluded_products | Other backing/adhesive construction, open/cut/repacked rolls, sale-stock demonstration assets/application/testing/installation; online/mail fulfilment; actual wholesale or resale transactions, including wholesale purchases for business own-use; business own-use alone does not exclude a documented retail transaction |
| representative_product | 3M UK T33P; 3M ID 7000042541; manufacturer catalog identity, not acquired stock; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Specialist electrical-supplies store, in-person single-roll counter sale with electronic POS/card payment/receipt and electric climate-controlled storage, complete support and reverse flows |
| market_state | Factory-packed unused complete roll; valid applicable lot/regional instructions and qualified storage history; sold only through actual retail channel to evidenced final user |


## 3. Reference Flow


| Field | Value |
| --- | --- |
| What | Incremental retail handover of the specified sealed tape roll |
| How much | 1 Item(s) final-valid one-roll service |
| How well | Evidenced regional/lot identity, seal, date, complete storage history and counter acceptance; no electrical performance certification |
| How long or cycle | Original receiving through final acceptance/liability settlement, including all failed attempts, returns and late corrections |
| reference_flow_link | retail_service |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized-store retail handover of one factory-packed electrical insulation tape roll |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | product_configuration;regional_revision;lot_ID;manufacture_date;channel_evidence;customer_purpose;storage_qualification;cohort_ID;Q;site_period;source_stage_registry;native_D;owner_pool_version; actual class parameters under configuration_scope; configuration g/BOM/source version |


## 4. Measurement and Unit Rules


| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| unit_reference | retail_service | Count | Item(s) | One complete final-valid original-roll service is the reference; Q is independently collected, not revenue or gross transactions. |
| normalize_once | all inventory rows |  |  | Divide actual card quantities and attributed vectors by Q once; different numerator units retain their own physical meanings. Per reference flow. |
| electric_energy | electricity | Net calorific value | MJ | Point-of-use AC per reference flow follows calc_energy from measured kWh to MJ using 3.6 once. |


## 5. System Boundary


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_channel | retail_service | Only in-person single-roll counter retail at a specialist electrical-supplies store, with electronic POS/card payment and electronic receipt, to an evidenced final user selected for the actual regional product. Occupation or enterprise status alone neither proves nor disproves retail. Exclude actual wholesale procurement, including wholesale for buyer own use; require contract/channel, invoice and customer-purpose records. Exclude internet/mail fulfilment, deliveries after counter acceptance, customer independent travel, tape application, cutting/repacking, testing the sale roll, installation and use. | 3m-uk-super33-product;3m-us-super33-tds |
| boundary_goods | failed_original;retail_service | Foreground gates remain receipt of identified unused factory-packed complete PVC/PVC-copolymer-backed rubber-PSA electrical-insulation tape rolls through final counter acceptance or documented failure/transfer, physical specialist-store final-user channel and all route obligations. Brand/model/width/length/thickness vary by actual g; verify full actual backing/adhesive/additive/core/primary/secondary pack BOM, supplier manufacture/lot/regional release/instructions and measured original quantities, no T33P/19mmx20m or case shelf-life default. Include procurement/receipt/storage/handling/sale/refusal/reversal/return/loss/support/residuals. Incremental service excludes ultimately successful sold merchandise W, restores failed-original W once, and preserves actual W/I on continuing transfers; W ends at packed-original supplier dispatch before independent inbound I. Actual source vectors are g-specific, no cross-brand reuse by label similarity. Exclude other constructions/open/cut/repack/apply/test/install/demo/remote/wholesale routes; no electrical-conformity approval from this PCR. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | 3m-uk-super33-product |
| class_scope | all inventory rows | Reusable class: unused complete factory-packed PVC/PVC-copolymer-backed rubber-based pressure-sensitive electrical insulation tape rolls with original core/primary pack, physical electrical-supplies specialist retail. Brand/model, actual width/length/thickness, backing/adhesive/additive recipe, manufacture date/lot/regional instructions, core and pack BOM are g fields, no Scotch/Super33+/T33P/3M/19mmx20m gate. Whole original roll is one service, not metres or pure PVC; actual count/length/mass source basis needs explicit matching conversion, never label dimensions as measured quantity. Case conditional5year shelf-life/region/test values do not become universal release/storage/acceptance limits. Require actual lot applicable instructions and qualified storage history; no product application/testing/install/stock demonstration. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc3-62299; 3m-uk-super33-product; 3m-emea-super33-tds; 3m-us-super33-tds |
| configuration_scope | all inventory rows | Treat actual factory colour and pigment/additive recipe; retain PVC/PVC-copolymer backing and rubber-based pressure-sensitive adhesive as actual configuration g, not a brand/model/example gate. The retained material/construction and retail-route boundaries define the reusable class; cosmetic features or original package count alone do not alter the service output. Before admission record actual label/lot, full component and packaging BOM, actual native quantities/state, source-stage coverage and original source denominator for each g. Every actual manufacturing/process/ingredient difference remains in that configuration's own W/I and waste/source identity; never borrow the example vector, presume missing components or transfer one UUID by name similarity. Record absent optional components with evidence; existing component-specific fields apply only when that component is present, and unknown presence is incomplete. Keep reference output at one final-valid complete original service; do not multiply by components or packages. Preserve each g and each source through stock, failure, return, allocation and actual carrier-treatment histories, including failed/zero-Q strata; combine only compatible raw exchange totals before dividing by total matching Q once. Actual additional materials, emissions or route events not represented by the current named cards require a concrete bilingual atomic extension before completion. This candidate scope expansion is not scientific approval or evidence of an actual supplier/site. |  |
| boundary_configuration | all inventory rows | This prospective route uses independently sourced building/fitout, rack, counter, hand trolley, configured POS (computer/scanner/card terminal/router, no paper printer), surveillance, scale, submeter, temperature/RH logger and manual carton opener. BOMs and source stages must match each actual asset instance; no assets diverted from sale stock. It also includes electric R32 split-system climate control, WAN, payment, electronic receipts, bookkeeping, floor/surface cleaning and staff sanitary access. No provider or eligible site is asserted here. |  |
| boundary_absence | all inventory rows | No additional retail bag, retailer adhesive label, paper receipt, combustion appliance, powered handling or on-site sale-roll opening is eligible. Prove absence for the entire area, landlord/shared systems, temporary/standby equipment, all open/closed hours and full cohort history using configuration inspections, procurement/contract records and event logs. Unknown is incomplete, never zero; actual additional systems/resources require method revision and matching atomic cards or complete genuine source before use. R32 and other contained service emissions must be present in the complete native service inventory, not assumed absent. |  |
| boundary_sources | all inventory rows | Every complete source must declare actual provider/site/configuration/state/region/period, original stage IDs, native reference unit, raw environmental vector V_source, native extent B and independently measured source-wide denominator D with all membership. Restore V_source * B / D before applying a distinct owner share; neither D=target Q nor D=delivered target mass is inferred. Source and event IDs remain separate. Include failed, empty, idle, preparation, calibration, maintenance, transport and terminal stages once; record exact disjoint stage inclusion/exclusion between cards. A fee or promise of a later model is not an inventory source. |  |
| boundary_product_evidence | retail_service;failed_original | Sources establish real product identity and nominal dimensions only. EMEA 0.18 mm and UK page 0.178 mm are source-specific nominal descriptions, not roll mass, composition fractions, LCI factors or universal acceptance limits. EMEA typical properties are average test values and not specification values. Preserve applicable regional/lot/label revision and resolve contradictions before admission. The US occupational-use warning is regional literature, not asserted UK law; record customer-product suitability independently. | 3m-uk-super33-product;3m-emea-super33-tds;3m-us-super33-tds |
| boundary_residual_objects | waste_tape;treat_tape;partial_tape;waste_carton;treat_carton;partial_carton | Tape waste is only the actual same-SKU unused tape-roll assembly, whole or traceable accident-damaged portions, with its actual original core/label/primary package; no deliberately cut/repacked sale route or unrelated waste. Keep actual current state, contamination and complete object/BOM composition evidence and independent original portion masses. Do not substitute pure PVC factors for this multi-material complete object, and do not add separate duplicate constituents. The transit outer carton/affixed closure/label is exclusively the separate carton stream and excluded from tape/native tape-treatment scope. Carton recycling source must match that actual affixed/contaminated state, not generic clean-paper mass by assumption. Actual receiver intake/acceptance and native source D must match each stream physical object/state/composition and declared treatment route; absent fit is incomplete, not a later modeller choice. |  |


### Boundary Abstraction


| Field | Value |
| --- | --- |
| declared_starting_condition | Actual receipt of factory-packed unused tape and original complete transit carton, with original source/lot/state/liability evidence |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | Narrow retail subset of plastic self-adhesive tape class 3692 within 62299, not the full classification |
| recursive_input_rule | Continuation of the same original retains owner/pool/version; no repeated manufacture or new cohort erasing prior resources |
| upstream_dataset_requirement | Exact regional/configuration native V, B, independent D and complete stage registry; F restores W while I is separate once |
| disclosure | Disclose actual gates, exclusions, storage qualification, complete responsibility history and all identity/source/metrology/science gaps; candidate does not mean actual qualification |


## 6. Process Inventory Structure


### Process Map


| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Sealed tape-roll counter retail and support/reverse responsibility | required | Defined eligible route only | foreground_production | per reference flow |


### Process: Sealed tape counter retail (`retail`)


#### Inputs


##### Product flows


###### Unused PVC-backed rubber-adhesive insulation tape factory-packed tape roll (`failed_original`)


Restore original complete-unit background W once for unique originals finally lost or condemned under retail responsibility; this is a Product input before waste formation, not sold merchandise manufacture.


- Selected flow: Unused PVC-backed rubber-adhesive insulation tape factory-packed tape roll

- Flow property / unit: Count / Item(s)

- Amount rule: F / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_origins`

- Sources: 3m-uk-super33-product;3m-emea-super33-tds



###### Complete corrugated transit carton with original closure and label (`transit_carton`)


One original loaded carton at supplier dispatch, including closure and label; original source responsibility begins at receipt even if never opened. The empty used carton is a different outgoing Waste state.


- Selected flow: Complete corrugated transit carton with original closure and label

- Flow property / unit: Count / Item(s)

- Amount rule: C_target / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_origins`



###### Complete retail building shell and fixed fitout (`asset_building`)


One complete actual asset configuration, never its principal material. For each actual instance use surveyed net internal floor m2 times reserved h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete retail building shell and fixed fitout

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete steel storage shelving unit (`asset_rack`)


One complete actual asset configuration, never its principal material. For each actual instance use sum of net supporting m2 on each actual shelf_level_ID times reserved h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete steel storage shelving unit

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete sales counter (`asset_counter`)


One complete actual asset configuration, never its principal material. For each actual instance use surveyed net workstation surface m2 times reserved h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete sales counter

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete manual hand trolley (`asset_trolley`)


One complete actual asset configuration, never its principal material. For each actual instance use physical trolley reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete manual hand trolley

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete configured POS workstation (`asset_pos`)


One complete actual asset configuration, never its principal material. For each actual instance use physical workstation reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete configured POS workstation

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete configured retail video-surveillance system (`asset_cctv`)


One complete actual asset configuration, never its principal material. For each actual instance use physical complete system reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete configured retail video-surveillance system

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete weighing scale (`asset_scale`)


One complete actual asset configuration, never its principal material. For each actual instance use physical scale reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete weighing scale

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete electricity submeter (`asset_meter`)


One complete actual asset configuration, never its principal material. For each actual instance use physical submeter reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete electricity submeter

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete temperature and humidity logger (`asset_logger`)


One complete actual asset configuration, never its principal material. For each actual instance use physical logger reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete temperature and humidity logger

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Complete manual carton-opening knife (`asset_opener`)


One complete actual asset configuration, never its principal material. For each actual instance use physical opening tool reserved device h; asset_amount and vector are separate per-instance sums under calc_assets. Operating energy is excluded from its lifecycle source and recorded by electricity or the expressly contained service stage.


- Selected flow: Complete manual carton-opening knife

- Flow property / unit: Count / Item(s)

- Amount rule: A_row / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_assets`



###### Electricity, alternating current (`electricity`)


Measured point-of-use AC for site operation, POS, cameras, logger and metrology assets; exclude only proven contained HVAC/service submeter stages once. Voltage, supplier and mix remain actual dataset qualifiers. On-site calibration/geometry/timekeeping electricity is in this meter numerator; its exact stage is excluded from asset/native assurance sources. Off-site assurance energy stays in its complete source.


- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ

- Amount rule: 3.6 * K_target / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_energy`



###### R32 split-system climate-control equipment-hour service (`climate`)


A complete bounded service, not a fee. Use actual whole connected device clock including off-cycle standby and closed hours; native source includes complete HVAC equipment lifecycle, electricity, actual refrigerant make-up/releases/recovery and maintenance; it excludes building shell and other listed assets. A real source, provider/configuration, native B and independent D must be obtained before completion.


- Selected flow: R32 split-system climate-control equipment-hour service

- Flow property / unit: Time / h

- Amount rule: H_climate / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Retail WAN access line-connected-hour service (`network`)


A complete bounded service, not a fee. Use actual connected access-line clock; complete remote access infrastructure, energy and maintenance to the site network demarcation; on-site router belongs only to the configured POS BOM. A real source, provider/configuration, native B and independent D must be obtained before completion.


- Selected flow: Retail WAN access line-connected-hour service

- Flow property / unit: Time / h

- Amount rule: H_network / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Retail floor and sales-surface cleaning person-hour service (`cleaning`)


A complete bounded service, not a fee. Use actual dedicated crew person clocks including travel, mobilization, preparation, failed work and waiting; complete source includes detergent, water, cloths, cleaning equipment and wastewater/waste treatment; excludes sanitary facility cleaning. A real source, provider/configuration, native B and independent D must be obtained before completion.


- Selected flow: Retail floor and sales-surface cleaning person-hour service

- Flow property / unit: Time / h

- Amount rule: H_cleaning / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Retail bookkeeping person-hour service (`bookkeeping`)


A complete bounded service, not a fee. Use actual dedicated bookkeeping staff clocks including unsuccessful correction and administration; source includes their computing, premises, energy, consumables and work travel, excludes shop staff shifts used only as drivers. A real source, provider/configuration, native B and independent D must be obtained before completion.


- Selected flow: Retail bookkeeping person-hour service

- Flow property / unit: Time / h

- Amount rule: H_bookkeeping / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Executed card-payment authorisation attempt service (`payment`)


One actual originally begun authorisation request, from provider-confirmed execution start to its final attempt record, including declines and failed/partial executions. Submission without confirmed execution is not a counted attempt. Provider processing electricity, computing assets, maintenance and final device fates are contained in its exactly bounded native source; shop POS equipment and WAN are separate. calc_native_service_extent fixes original event membership, B and D.


- Selected flow: Executed card-payment authorisation attempt service

- Flow property / unit: Count / Item(s)

- Amount rule: N_payment / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Executed electronic retail receipt issuance request service (`ereceipt`)


One actual originally begun electronic receipt issuance request from confirmed provider execution start to final request record, including failed/partial issuance and delivery attempts within that original request. A genuine new request has a new ID; a delivery/status correction does not. Complete source contains remote processing, storage and delivery infrastructure/energy/maintenance/fates, excluding local POS/WAN and payment authorisation. calc_native_service_extent fixes native metrology.


- Selected flow: Executed electronic retail receipt issuance request service

- Flow property / unit: Count / Item(s)

- Amount rule: N_ereceipt / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Single-accessor sanitary facility use session service (`sanitary`)


One actual single-person entry-to-exit access session at the declared sanitary facility. Complete source contains its fixtures, water, soap, sanitary cleaning, sewer treatment and equipment terminal fates; shop building shell and unrelated floor cleaning are excluded. Native D contains all actual users, while target session ownership must match the actual accessor and original staff shift. calc_native_service_extent fixes session counting and owner shares.


- Selected flow: Single-accessor sanitary facility use session service

- Flow property / unit: Count / Item(s)

- Amount rule: N_sanitary / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Consumed nonexecuting payment processing capacity service (`payment_pending`)


Actual dedicated consumed preparation/interruption/wait capacity that did not execute a counted request. Independent provider clocks and stage partition preserve resources even with zero executed requests; future booking alone is excluded.


- Selected flow: Consumed nonexecuting payment processing capacity service

- Flow property / unit: Time / h

- Amount rule: H_payment_pending / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Consumed nonexecuting electronic receipt processing capacity service (`ereceipt_pending`)


Actual dedicated consumed preparation/interruption/wait capacity that did not execute a counted request. Independent provider clocks and stage partition preserve resources even with zero executed requests; future booking alone is excluded.


- Selected flow: Consumed nonexecuting electronic receipt processing capacity service

- Flow property / unit: Time / h

- Amount rule: H_ereceipt_pending / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_services`



###### Loaded volume-constrained road-van freight service (`loaded_freight`)


Actual retailer-responsible inbound, return, transfer or residual-carrier leg, with unique original stage registry. calc_freight fixes measured occupied consignment volume allocation, loaded/empty/idle separation and native source restoration; customer independent travel is excluded.


- Selected flow: Loaded volume-constrained road-van freight service

- Flow property / unit: Goods transport (mass*distance) / t*km

- Amount rule: TK_target / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_freight`



###### Empty road-van repositioning service (`empty_freight`)


Actual retailer-responsible inbound, return, transfer or residual-carrier leg, with unique original stage registry. calc_freight fixes measured occupied consignment volume allocation, loaded/empty/idle separation and native source restoration; customer independent travel is excluded.


- Selected flow: Empty road-van repositioning service

- Flow property / unit: Length / km

- Amount rule: KM_target / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_freight`



###### Stationary road-van idling service (`idle_freight`)


Actual retailer-responsible inbound, return, transfer or residual-carrier leg, with unique original stage registry. calc_freight fixes measured occupied consignment volume allocation, loaded/empty/idle separation and native source restoration; customer independent travel is excluded.


- Selected flow: Stationary road-van idling service

- Flow property / unit: Time / h

- Amount rule: H_idle_target / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_freight`



###### Complete incineration treatment of unused tape-roll waste (`treat_tape`)


Unique original pre-treatment portions actually and completely treated, evidenced at final treatment gate; source includes final processing and subsequent terminal stages, excludes separately registered carrier transport and preparation. Receipt alone does not qualify.


- Selected flow: Complete incineration treatment of unused tape-roll waste

- Flow property / unit: Mass / kg

- Amount rule: U_tape / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_residual`



###### Dedicated unfinished tape-waste treatment line-hour service (`partial_tape`)


Directly subdivided dedicated original request/line clock for consumed pre-intake preparation, waiting, interruptions and partially executed stages excluded from the full-U source. Keep actual resources even if U=0; booked future capacity is not consumed time.


- Selected flow: Dedicated unfinished tape-waste treatment line-hour service

- Flow property / unit: Time / h

- Amount rule: H_partial_tape / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_residual`



###### Complete recycling treatment of used transit-carton waste (`treat_carton`)


Unique original pre-treatment portions actually and completely treated, evidenced at final treatment gate; source includes final processing and subsequent terminal stages, excludes separately registered carrier transport and preparation. Receipt alone does not qualify.


- Selected flow: Complete recycling treatment of used transit-carton waste

- Flow property / unit: Mass / kg

- Amount rule: U_carton / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_residual`



###### Dedicated unfinished transit-carton treatment line-hour service (`partial_carton`)


Directly subdivided dedicated original request/line clock for consumed pre-intake preparation, waiting, interruptions and partially executed stages excluded from the full-U source. Keep actual resources even if U=0; booked future capacity is not consumed time.


- Selected flow: Dedicated unfinished transit-carton treatment line-hour service

- Flow property / unit: Time / h

- Amount rule: H_partial_carton / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_residual`



##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


###### Specialized-store retail handover of one factory-packed electrical insulation tape roll (`retail_service`)


One final valid original roll handover with the defined acceptance; calc_sales supplies independently collected Q. This is the incremental retail service, not the physical tape manufacture. With Q>0 the actual normalized reference quantity Q/Q=1; it is calculated from original acceptance events, not an invented transaction quantity.


- Selected flow: Specialized-store retail handover of one factory-packed electrical insulation tape roll

- Flow property / unit: Count / Item(s)

- Amount rule: 1 Item(s)

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_sales`



##### Waste flows


###### Discarded PVC-backed rubber-adhesive insulation-tape roll assembly (`waste_tape`)


Physical gross outward carrier at the actual dispatch gate. Keep all original portion IDs, current state and individually matched returns; carrier mass is not original manufacture count or completed treatment. No separate duplicate exchanges for contained substances.


- Selected flow: Discarded PVC-backed rubber-adhesive insulation-tape roll assembly

- Flow property / unit: Mass / kg

- Amount rule: D_tape / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_residual`



###### Used corrugated transit carton with affixed closure and label (`waste_carton`)


Physical gross outward carrier at the actual dispatch gate. Keep all original portion IDs, current state and individually matched returns; carrier mass is not original manufacture count or completed treatment. No separate duplicate exchanges for contained substances.


- Selected flow: Used corrugated transit carton with affixed closure and label

- Flow property / unit: Mass / kg

- Amount rule: D_carton / Q; calculated from actual attributed raw totals under linked calculation rules.

- Value mode: `calculated_value`

- Specificity: `site_specific`

- Normalization basis: per reference flow

- Basis kind: `reference_flow`

- Evidence kind: `calculated_from_collection`

- Collection protocol: `cp_residual`



##### Elementary flows


## 7. Allocation and Co-product Handling


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_priority | all inventory rows | Direct physical subdivision precedes sharing. Keep one immutable original owner/pool/version map for every actual source, asset, request, consignment and original goods portion, including unsuccessful, reserved, idle, empty and other-owner portions. Do not normalize unknown owner fractions. Positive resource with missing/nonpositive independent all-beneficiary denominator is incomplete. No revenue allocation, unmeasured zero, inferred residual emission or automatic recycling credit. |  |
| allocation_floor | asset_building;climate;electricity | For shared premises reserve measured net floor polygons to every original merchandise/service pool across the whole actual clock. Allocate shared aisle/counter/empty capacity at each interval by the independently declared reserved net floor area of all beneficiary pools, including empty/failed/idle owners; absence of that map is incomplete. Floor exposure is sum of interval_h * reserved_m2. Climate and common site electricity use these same actual all-owner m2*h shares only after removing directly metered disjoint stages. |  |
| allocation_assets | asset_rack;asset_counter;asset_trolley;asset_pos;asset_cctv;asset_scale;asset_meter;asset_logger;asset_opener | Shelf exposure unions polygons and subtracts holes within each actual shelf_level_ID, then sums distinct levels even at overlapping XY; e and L use identical levels. Counter uses net reserved workstation m2*h. Each other device uses its one actual physical device clock: interval_h=(end-start)/3600; e_a=sum_i(interval_h_i * owner_share_ai). For shared device intervals use fixed all-pool reserved capacity shares documented before the interval; include idle/unassigned owners explicitly. No repeated outer clock inside the sum. Asset classes and actual BOMs remain separate. |  |
| allocation_services | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | climate uses floor m2*h; network uses actual connected endpoint h with all reserved endpoints; cleaning and bookkeeping use original dedicated person h assigned to the actual original work request, including preparation/travel/wait/failure. Staff driver shifts partition each person actual timeline once, without a wage-emissions factor or implied food/commuting. Sanitary session owner must link actual accessor person_ID and original staff shift_ID; exclude customer/visitor sessions from staff totals but retain them in native all-user D. Payment/receipt executed requests use original counted attempts; consumed nonexecuting capacity uses separately dedicated h and never future booked h. Native common resources are split into executed/nonexecuted stages first using actual provider capacity clocks and all-owner reservation map; do not attach all common capital to executed requests and count it again in waiting capacity. |  |
| allocation_carton | transit_carton;waste_carton | Restore each original loaded complete carton source once from native carton B/D, not from later empty wet tare. Allocate its manufacture/inbound by measured original loading-gate external occupied volumes of each original goods owner divided by all contents volumes; shared void/closure/core of this complete carton uses that same original purpose once. Preserve original source fractions through opening, return, failure and transfer. Later waste-carrier physical ownership uses independently weighed current same-state portions; it does not overwrite original carton or merchandise ownership. |  |
| allocation_component_stages | asset_building;asset_pos;asset_cctv;climate;network;cleaning;bookkeeping;sanitary | Building source covers its shell/fixed fitout only and excludes every separately inventoried complete device, HVAC plant and sanitary fixture already in a contained service source; the actual component/stage inventory must partition the complete original source conservatively. Client-store building shell remains here, not hidden again in cleaning/bookkeeping sources; actual off-site provider premises stay within those services. Sanitary service contains fixtures and their maintenance/cleaning/utility/fate stages, not a second copy of store shell. Asset lifecycle calibration/geometry/reference/timekeeping sources retain actual off-site energy and independently measured native D; all actual on-site electricity is excluded from those source stages and enters cp_energy once. Other contained utilities require exact source/meter boundary proof before subtraction. |  |
| allocation_provider_common_clock | payment;ereceipt;payment_pending;ereceipt_pending | For every actual shared provider processing device, partition its one actual outer physical device clock at every request/capacity/state/owner boundary. Common capital/utilities/maintenance source stages use sum(interval_h * predeclared reserved physical-device share), a single physical device-h driver over all begun, consumed-nonexecuting and other/idle owners; all shares sum to one and all device intervals close. Stage vectors are first partitioned between begun-event and nonexecuting scopes by those disjoint same-unit exposures. A genuine Count-native source retains its all-begun-event denominator and subsequent original-owner Count share only; do not reweight its event counts by the common resource clock. An unavailable actual shared-device capacity/owner map is incomplete, not a modeller-selected driver. |  |


## 8. Foreground Data Collection, Calculation, and Quality Rules


### Data Collection Protocols


| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_sales | retail | retail_service | transaction and storage original ledger | original_ID;cohort_ID;event_ID;event_type;channel_evidence;customer_purpose;acceptance;physical_movement;owner_ID;pool_ID;version;manufacture_date;lot_ID;regional_revision;storage_instruction_ID;expiry_duration_or_date;expiry_start_event;expiry_start_time;Tmin;Tmax;RHmin;RHmax;limit_comparators;other_required_storage_conditions;Ti;Ti1;RHi;RHi1;timestamps;uT;uRH;RT;RRH;G;timestamp_i;timestamp_i1 | Retail data owner captures each receipt/handover/refusal/reversal/return/loss/transfer and freezes evidence before aggregation. Inspect actual label/seal/configuration without opening sale units. Supplier provides original manufacture and complete storage history; qualified sensor custodian provides raw calibrated endpoints and real validation parameters per calc_storage. Audit actual retail channel and customer-purpose, not customer legal form. calc_sales and calc_storage; aggregate per reference flow, not per gross sale | Item(s): original events and Q; °C: T; %: RH; s: timestamps/gaps; °C/s and %/s: validated rates | every movement/status event and each actual qualified logger sample | receipt cohort from original receipt through final settlement, with pre-receipt history and late replacement versions | all store, supplier-storage and final acceptance gates | per reference flow | signed source events; label photos; channel contract/invoice; complete original logger files; calibration/rate/lag/spatial qualification; discrepancies remain incomplete |
| cp_origins | retail | failed_original;transit_carton | original supplier and receiving sources | original_ID;carton_ID;source_ID;stage_ID;owner_ID;pool_ID;version;B_original_o;D_original_o;W_source_o;B_carton;D_native_carton;V_source_carton;original_v_owner;original_v_all;original_state;gate;timestamp | Supplier dispatch and retailer receiving records remain independent and linked by original IDs. Freeze native complete-unit/carton source extent and all-source denominators independently from retail Q. Measure original loading external consignment dimensions and loaded-carton contents before packing closes; retain complete carton closure/label source. Audit S/F/T/O and all carton ownership, including unopened and missing originals. calc_goods and calc_carton; full vectors use native B/D before original owner share and one division by Q; per reference flow | Item(s): actual complete units/cartons and native D; m3: loading volume; vector units: actual source exchanges | each original receipt, dispatch, ownership/state change and native source revision | original supplier gate to final original responsibility settlement across all owners | supplier loading, store receiving, continuation transfers | per reference flow | independent native source membership/BOM/stage inventory and primary measurements; no nominal density/roll mass |
| cp_assets | retail | asset_building;asset_rack;asset_counter;asset_trolley;asset_pos;asset_cctv;asset_scale;asset_meter;asset_logger;asset_opener | complete instance lifetime registry | asset_ID;row_ID;source_ID;stage_ID;B_asset_a;D_asset_a;V_source_a;BOM;start;end;owner_share_ai;owner_ID;pool_ID;version;geometry;shelf_level_ID;reserved_m2;L_a;actual_E;calibration_ID;reference_asset_ID;energy_state | Asset custodian inventories actual complete independent instances and scope/BOM. Survey polygons by calibrated geometry instruments; union within actual rack level then sum levels. Read original synchronized reservation/event clocks at every owner/configuration change, including idle/closed periods. Require independently supported expected same-unit lifetime, complete historical exposure and actual native lifecycle source; routine calibration/reference/timekeeping has actual source/energy state and independently measured native D, never free certificates. calc_assets and allocation_assets; sum per-instance quantities and vectors separately then per reference flow | Item(s): full asset B/D and fractions; m2: geometry; s: interval clock; m2*h or device h: explicitly per asset class | each acquisition, calibration, interval boundary, repair, source/lifetime revision and retirement | entire commissioning-to-retirement history, all owners and periods | actual building components and every separate actual device instance | per reference flow | BOM and stage registry; calibrated survey/clock records; measured intervals; source and expected-life evidence; full-history closure |
| cp_energy | retail | electricity | immutable original meter ledger | ledger_ID;record_ID;meter_ID;start_k;end_k;c_k;reset_event;replacement_event;included_submeter_ID;source_stage_ID;start;end;floor_exposure;owner_ID;pool_ID;version | Energy custodian records actual no-reset same-instrument segments and observed reset/replacement endpoints. Calibration supplies signed true-minus-indicated corrections. Physical circuit diagram and synchronized source-stage meters prove actual contained submeter subtraction; independent disjoint meters are not subtracted. Retain logger/meter operations and full site clock including landlord/shared/standby loads. calc_energy; original same physical measurement is read by shared service views by the SAME ledger_ID/record_ID once; aggregate per reference flow | kWh: indicated/corrected energy; s: boundaries; m2*h: shared driver | each actual meter interval and reset/replacement/calibration/circuit change | entire cohort support period, every open/closed/standby interval | all physical circuits serving the route and relevant landlord/shared stages | per reference flow | circuit inclusion proof; calibration; original meter exports; interval and all-owner closure |
| cp_services | retail | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | bounded actual native service original records | service_ID;provider_ID;configuration;stage_ID;source_ID;V_source_s;B_s;D_s;start;end;request_ID;event_status;N_target_s;N_all_s;owner_share_s;person_ID;accessor_ID;shift_ID;owner_ID;pool_ID;version;floor_exposure;endpoint_ID;source_membership;native_start;native_end;evaluation_start;evaluation_end;native_member_ID;evaluation_member_ID;native_ledger_ID;native_record_ID;evaluation_ledger_ID;evaluation_record_ID;device_ID;session_ID | Actual provider/site custodian supplies complete original native inventory, metered independent B/D, source-wide membership, stage boundaries and declared included assets/utilities/maintenance/transport/fates. Staff/admin/cleaner person clocks partition one actual timeline; record real failed/no-execution capacity, not only successful jobs. Sessions link original accessor and actual staff shift; all nonstaff users stay in D. POS has original payment and receipt request IDs and separate consumed-capacity clocks. Energy views for the SAME physical event use the SAME cp_energy ledger_ID/record_ID; distinct provider/service/clock originals keep their own provenance. Actual provider/source remains to be collected, not presumed acquired. calc_services, with complete native vector multiplier and independent D retained; per reference flow | h: actual device/endpoint/person/capacity clocks by named service; Item(s): executed attempts/sessions; m2*h: climate owner driver; native vector/B/D units declared per source | each service request/session, state/owner/clock boundary, meter period and source revision | full native source membership/period and every target request from reservation through final correction | actual HVAC device, network demarcation, provider stages, bookkeeping/cleaning and sanitary facility | per reference flow | source inventory and exact stage ownership; synchronized raw clocks; all-user/event membership; provider metrology/calibration and identities |
| cp_freight | retail | loaded_freight;empty_freight;idle_freight | carrier route and native source records | leg_ID;stage_ID;consignment_ID;request_ID;original_ID;v_owner;v_all;carried_tonnes;interval_km;empty_km;idle_start;idle_end;source_ID;V_source_stage;B_stage;D_stage;owner_ID;pool_ID;version | Carrier provides original GPS/odometer/engine clock and independent calibrated mass and loading-volume measurements at each load/route change, all consignments, failed deliveries, empties and idle reservations. Confirm actual volume-limited route. Reconcile gross returned portions and actual own new measured shares; retain original W/I and stage registry. Distinct dispatch/GPS/source records keep independent provenance while referencing original consignment IDs. calc_freight; each full native vector restored by actual B/D before its single volume/request owner share; per reference flow | t*km: loaded activity; km: empties; s/h: engine-on idle; m3: occupied volumes; t: carried mass; native source vector units | every load/route/status/owner change and complete carrier native period | supplier dispatch through all retailer-responsible reverse/transfer/residual legs | actual supplier-store/receiver legs; customer independent travel outside gate | per reference flow | volume-capacity proof; calibrated loading measurements; GPS/clock closure; complete carrier inventory and stage exclusion |
| cp_residual | retail | waste_tape;waste_carton;treat_tape;treat_carton;partial_tape;partial_carton | physical carrier and independent final-treatment records | carrier_ID;portion_ID;original_ID;request_ID;line_ID;owner_ID;pool_ID;version;open;generated;physical_returns;state_change;dispatched;confirmed_missing;observed_close;R;U_target;U_all;V_source_full;B_full;D_full;start_j;end_j;state_j;V_source_partial_j;B_partial_j;D_partial_j;native_start;native_end;evaluation_start;evaluation_end;native_member_ID;evaluation_member_ID;native_ledger_ID;native_record_ID;evaluation_ledger_ID;evaluation_record_ID;source_state;receiver_acceptance;portion_original_gate | Store weighs physical carriers at each generation/return/transfer/dispatch and independently counts actual closing kg in same declared state; no parent-count substitute. Receiver separately records actual intake and independently traced original pre-treatment portions with full-completion evidence. Retain weighed splits/merges, current carrier owners and original W/I owners separately. Dedicated partial line custodian records every boundary with synchronized qualified clocks and actual per-stage source, including pre-intake/wait/no-processing. Distinct dispatch/intake/completion/source/clock records remain distinct originals linked by portion IDs; two views of the SAME physical event reuse the SAME immutable ledger_ID/record_ID once. calc_residual and calc_partial retain full native vector multipliers and independent denominators; per reference flow | kg: actual same-state carriers and original pre-treatment U; s/h: dedicated partial clocks; native B/D/vector units per full/partial source | every physical and qualification/state/clock boundary; independent stock-close and final-completion evidence | all original carrier histories, including returns/late treatment from prior periods | store holding boundary, actual receiver intake, dedicated partial line and final treatment gates | per reference flow | calibrated gross/tare measurements and state; immutable portion lineage; actual receiver/process completion; qualified dedicated clocks; no gaps/duplicate stages |


### Calculation Rules


| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_sales | retail_service | Q=sum of unique originals with one final valid accepted handover. Freeze receipt cohort before outcomes; original ID links every attempt. Physical return or full rescission without movement removes that original from S/Q until final qualifying same-original resale; a financial-only price adjustment/partial refund preserving valid handover does not. Refusal is not Q; repeat unsuccessful attempts add resources, not Q. Partition each original exactly into S final-valid, F terminal retail loss/condemnation, T continuing transfer/return, O open stock. S+F+T+O=original received count. Complete dataset requires settled attribution for T/O, not their deletion. For each actual resource use attributed raw total/Q once; Q=0 retains all actual activity as unnormalizable. Late events replace original Q/numerators/fates and all descendant versions, never start a clean new cohort. | original_ID;cohort_ID;event_ID;event_type;acceptance;physical_movement;channel_evidence;owner_ID;pool_ID;version;cp_sales;Q;cp_sales | Q;S;F;T;O |  |
| calc_goods | failed_original | A_F=F/Q; V_F=sum_o(W_source_o * B_original_o / D_original_o) / Q for unique F originals. B_original is actual complete packed unit count at supplier gate; D_original is independently measured all-native source count, never F or Q by assumption. W excludes independently registered I; all actual inbound I follows original S/F/T/O owner histories once through calc_freight. For eventually resold originals W remains excluded once in retail service and belongs to merchandise acquisition, never manufactured again. T/O preserve prior resource and W/I responsibility until settled; known loss has W liability even when no outgoing carrier is observed. | F;W_source_o;B_original_o;D_original_o;cp_origins;Q;cp_sales | A_F;V_F |  |
| calc_assets | asset_building;asset_rack;asset_counter;asset_trolley;asset_pos;asset_cctv;asset_scale;asset_meter;asset_logger;asset_opener | For each instance a restore V_asset_a=V_source_a * B_asset_a / D_asset_a from actual native source (B one actual complete asset; independent D all-source complete-asset count). Maintain cumulative e_a across ALL pools/owners/periods in the stated same-unit lifetime clock. f_a=e_a/L_a; A_row=sum_a(f_a*1); V_row=sum_a(f_a*V_asset_a); report A_row/Q and V_row/Q. L_a is independently evidenced expected total m2*h or device h on the same configuration/geometry as e_a; sum_owner_period f_a<=1 and L_a>=actual cumulative total. Actual complete source covers manufacture/installation, repair parts/repair transport, routine calibration/reference/timekeeping sources and terminal asset treatment with a unique stage registry; operating site energy is separate. Expected L/source changes recompute all old owners and Q; on retirement replace expected L by actual complete E across history, not only retirement owner. Actual terminal source is distributed once by lifetime responsibility, not another manufacture fraction; no residual forced onto last user. Contained-stage correction replaces its vector within original V_source and propagates through B/D and old ownership; D changes only from independent metrology correction. All interval owner shares sum to one over each complete outer physical clock; e_a is the attributable lifetime exposure of that actual instance, not a representative asset. sum_a f_a= A_row is an alias, with no independent raw measurement. | asset_ID;B_asset_a;D_asset_a;V_source_a;start;end;owner_share_ai;reserved_m2;L_a;cp_assets;Q;cp_sales | A_row;V_row;f_a |  |
| calc_energy | electricity | For each actual same-instrument no-reset segment k use K_k=end_k-start_k+c_k, with c_k signed true-minus-indicated correction exactly once. Record observed reset/replacement endpoints as separate segments, no cross-meter subtraction or extra reset correction. Parent meter subtracts only proven physically included service submeters once; disjoint independent meters are summed. Direct target segments precede common residual allocation by allocation_floor. K_target=sum attributed kWh; A_electricity=3.6*K_target/Q MJ. 3.6 is only kWh-to-MJ conversion, not an emission factor. Include all open/closed/standby periods, actual meter/logger energy and calibration source responsibility. | meter_ID;start_k;end_k;c_k;included_submeter_ID;floor_exposure;cp_energy;Q;cp_sales | K_target;A_electricity |  |
| calc_services | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | Each named service source s first restores V_s=V_source_s * B_s / D_s using independent actual native extent/denominator on the same configuration/stage/period. For h services, A_target=sum original dedicated h or restored h times the fixed distinct all-owner driver share; V_target=sum restored V_s times that same owner share. For executed Count services, A_target=sum actual original target attempts/sessions and V_target=V_source_s * B_s / D_s * N_target_s / N_all_s; independently observed N_all_s contains all executed original attempts, including failures, but excludes nonexecuting capacity covered by separate stage h. Never reweight event count by time/core shares already used to construct V_source. For sanitary N_all includes every actual accessor; only matched staff shift portions are target. Require exact complete actual sources including embodied assets/life ownership, utilities, maintenance/calibration, work transport and residual fates; no opaque all-support vector or fee proxy. H capacity and event stages have exact conserving common resource partition under allocation_services. Changes replace original source/owner histories and old Q. H_climate/H_network/H_cleaning/H_bookkeeping are respectively the attributed actual device/endpoint/person/person h; H_payment_pending and H_ereceipt_pending are distinct consumed dedicated capacity h. N_payment/N_ereceipt/N_sanitary are summed original target event counts, not h-weighted counts. Source B/D is a source-extent restoration layer; N_target/N_all is a separate original-owner layer, never a second copy of an already applied owner share. | service_ID;stage_ID;V_source_s;B_s;D_s;start;end;N_target_s;N_all_s;owner_share_s;accessor_ID;shift_ID;cp_services;Q;cp_sales | H_climate;H_network;H_cleaning;H_bookkeeping;N_payment;N_ereceipt;N_sanitary;H_payment_pending;H_ereceipt_pending;V_target |  |
| calc_freight | loaded_freight;empty_freight;idle_freight | Admit only documented volume-constrained road-van legs. For each loading/route-change interval measure nonoverlapping occupied external consignment volumes v_owner and all-loaded v_all including containers and void reservation; alpha=v_owner/v_all, with every beneficiary/reserved failed delivery retained. Loaded native activity B_tk=actual total carried tonnes*actual interval km; target TK=sum B_tk*alpha. Empty KM uses actual GPS empty km assigned to the original dispatch/return request; shared return-to-base uses the fixed measured outbound reserved-volume shares recorded before travel, not later successful sales. Idle H uses observed stationary engine-on (end-start)/3600 and same actual request/reservation ownership. For each disjoint loaded/empty/idle native source restore V_stage=V_source_stage*B_stage/D_stage then multiply its alpha once. D_stage is independently measured all-source t*km, km or h, never target delivery quantity. Full source includes actual vehicle assets, fuel/energy, maintenance, emissions and terminal stages; exclude precisely any same physical stage already inside W, asset/service or waste source. Measure actual returned subsets/partial loads anew with original consignment IDs; do not assume unchanged shares. | leg_ID;stage_ID;consignment_ID;v_owner;v_all;carried_tonnes;interval_km;empty_km;idle_start;idle_end;V_source_stage;B_stage;D_stage;cp_freight;Q;cp_sales | TK_target;KM_target;H_idle_target;V_freight |  |
| calc_carton | transit_carton | C_target=sum original complete cartons received times original measured v_owner/v_all under allocation_carton; V_carton=sum V_source_carton * B_carton / D_native_carton * original_volume_share. B_carton is actual native complete loaded carton count; D_native_carton independently records all complete native source cartons. Receipt including unopened/lost/condemned cartons retains manufacture/inbound liability. Source and physical custody are distinct. Later empty/wet mass is QA and waste amount only, never a substitute for loading-gate source extent or a density from nominal dimensions. V_source_carton ends at the original supplier loading gate before store inbound I; any W bundle containing that same carton stage must first be separated by actual conserving native-stage source evidence. Original shared carton inbound belongs only to calc_freight; original carton-purpose share is carried in the owner map, not multiplied a second time on that same source layer. | carton_ID;B_carton;D_native_carton;V_source_carton;original_v_owner;original_v_all;cp_origins;Q;cp_sales | C_target;V_carton |  |
| calc_residual | waste_tape;waste_carton;treat_tape;treat_carton;partial_tape;partial_carton | For each separate carrier stream maintain gross outgoing D, actual returned kg, independent receiver intake R and unique original pre-treatment portions fully completed U. Physical custody closure: predicted_close=open+generated+physical_returns+measured_same_retained_portion_state_change-dispatched-confirmed_missing; residual=independently_observed_close-predicted_close, positive excess/negative shortage, never an invented transfer/emission. Split/merge with weighed portion IDs, state and current physical owners; returned subsets need independent same-state mass and original IDs. Waste D/Q and final treatment U/Q are different gates and may occur in different periods. Full final treatment source: V_full=V_source_full*B_full/D_full*(U_target/U_all), with independent native B/D and all-source unique completely treated U_all on original pre-treatment kg basis. R alone is not U. No second W/condemnation or automatic credit on returns. Retain distinct origin W/I and request histories. B_full is the independently measured complete EVALUATION source-group extent before any target share: the sum of unique fully completed original pre-treatment kg for ALL owners in its declared evaluation membership/start cohort, including late completion histories. U_all is the independently reconciled same-evaluation all-owner completed portion total on that exact original state/gate; reconcile B_full against U_all without assuming equality from target data. D_full is the independently observed ORIGINAL native source-period all-member completed pre-treatment kg to which raw V_source_full belongs. Declare native and evaluation periods/members separately, and use the complete source V_source_full*B_full/D_full before applying U_target/U_all once. B_full is never already-target U_target. Physical D_carton kg and native D_native_carton complete carton Count are distinct variables. For each stream x, D_x=sum of actual original dispatch kg assigned to its current physical owner; U_x=sum of independently matched U_target original pre-treatment kg. Tape and carton are separate streams throughout. Original complete tape/core/primary-pack source count and original complete transit-carton source count cannot be inferred from current wet carrier kg. Every unique original source portion has exactly one exclusive current responsibility state; sum original same-basis allocations equals the original source extent, independently of wet custody closure. U requires the independently frozen same-state original pre-treatment kg below; held-state changes use only the independently reweighed same retained portion below, never a stock residual. Missing required original mass/history makes the dataset incomplete. The admitted U method freezes each unique portion kg/state by independent weighing at the receiver gate after preparation and before its first final-processing entry, matching the native final-treatment source state. Final-completion status follows that entire original portion through all downstream terminal stages; unfinished portions remain partial even if a later wet mass differs. No post-entry split may create a new original U unless its original same-gate subportion mass was independently measured before entry; otherwise completion is unresolved. State change in the physical held-carrier ledger is the signed difference between independent same-retained-portion weighings with no intervening transfer, with uncertainty and actual cause recorded; it identifies no substance or emission. No generic unmeasured wet-to-origin conversion is admitted. | carrier_ID;portion_ID;owner_ID;open;generated;physical_returns;state_change;dispatched;confirmed_missing;observed_close;R;U_target;U_all;V_source_full;B_full;D_full;cp_residual;Q;cp_sales | D_tape;D_carton;U_tape;U_carton;V_full;residual |  |
| calc_partial | partial_tape;partial_carton | Fixed partial method is direct dedicated source subdivision, no mass-time allocation. Every consumed pre-intake/partial stage has original request_ID, line_ID, start/end and complete state-transition boundaries; h_j=(end_j-start_j)/3600 on synchronized validated clocks with no gaps, overlap or hidden standby. One dedicated original owner at each interval; shared/unobserved line intervals make this method incomplete. Restore V_partial_j=V_source_partial_j*B_partial_j/D_partial_j, then sum by that original owner without a second U share; B actual dedicated consumed h, D independent all-native h for the identical partial stage. Actual preparation/wait/failed work remains when U=0 or D dispatch=0. Exact stage registry excludes transport and full-U stages once. On later completion replace the same original stage/source/owner history and previous Q versions; never add already consumed partial resources again within full source. H_partial_x=sum of dedicated consumed h_j for the actual original owners of stream x; environmental vector remains the sum of restored per-stage native vectors, not multiplied by h again. | request_ID;line_ID;start_j;end_j;state_j;V_source_partial_j;B_partial_j;D_partial_j;cp_residual;Q;cp_sales | H_partial_tape;H_partial_carton;V_partial |  |
| calc_storage | retail_service;asset_logger | For each actual configuration g, collect the applicable manufacturer/lot/regional instruction version, its shelf-life duration or expiry date, controlling start event, temperature lower/upper limits and RH lower/upper limits with exact strict/inclusive comparators; apply those actual limits, never the example five years/10–27 °C/RH<75% by default. Calculate expiry from the sourced start event and actual date, never restart at receipt. Missing limits/history or another required but unobserved storage condition blocks qualification. A bound expressly not imposed by the actual instruction is recorded as not_applicable with source evidence and is not tested; an unknown bound is never treated as absent. Fixed interval qualification uses independently validated sensor calibration uncertainty u including spatial/lag effects, maximum physically demonstrated variation rates RT and RRH, and validated maximum permitted sampling gap G. For consecutive time-stamped endpoints with dt<=G: Tlo=min(Ti,Ti1)-uT-RT*dt; Thi=max(Ti,Ti1)+uT+RT*dt; RHhi=max(RHi,RHi1)+uRH+RRH*dt; RHlo=min(RHi,RHi1)-uRH-RRH*dt. Both endpoints and whole spatial worst-case interval envelope must satisfy actual sourced limits. A gap, missing endpoint, unvalidated rate/lag/spatial coverage or unknown pre-receipt history is unqualified, never interpolated/averaged/graced into acceptance. Calibration/reference/timekeeper actual resources belong to cp_assets/native service sources and electricity with stage ownership. Manufacturer application temperature/voltage and average properties are not retail metrology tolerances. dt=(timestamp_i1-timestamp_i) in actual seconds between the two adjacent immutable observed timestamps, not a nominal sample cadence; every intervening event or gap is retained. | manufacture_date;lot_ID;regional_revision;Ti;Ti1;RHi;RHi1;dt;uT;uRH;RT;RRH;G;cp_sales;cp_assets;timestamp_i;timestamp_i1 | storage_qualification | 3m-emea-super33-tds |
| calc_native_service_extent | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | For every source group s, fix native source period [native_start,native_end), exact membership/configuration/stage, and its raw full-group V_source_s before target selection. D_s is the independent ORIGINAL native observation aggregation below. B_s is the independently observed complete EVALUATION source-group extent over [evaluation_start,evaluation_end), with all beneficiaries before ANY target allocation; it is never the already-target-attributed extent. B and D may coincide only when independently observed scope/period actually coincide. H services: restore unallocated full-group V_source_s*B_s/D_s, then owner share=attributed target h/B_s; A_target equals that independently attributed h. Count services: B_s=N_all_evaluation, D_s=N_all_native; restore V_source_s*B_s/D_s then multiply N_target_evaluation/N_all_evaluation once. No positive extent is restorable from missing/nonpositive D. Exact clock/count algorithms: climate D sums (end-start)/3600 for EACH actual connected HVAC device in native membership across the whole source period; commissioned connected-service clocks include off-cycle, outages, reserved maintenance and closed hours until actual permanent disconnection. Climate target h first uses actual evaluation connected-device h then the fixed same-interval floor exposure shares. WAN D sums actual service-connected endpoint h for EVERY provisioned source endpoint, using real connect/disconnect and outage boundaries, not traffic; each endpoint is one actual contracted network demarcation configuration. Evaluation target endpoint ownership follows the same actual POS endpoint/device reservation map including failed/idle owners, not a second floor share. Cleaning and bookkeeping D sum each physical person actual disjoint dedicated native work-request intervals, including travel, preparation, interruptions, waiting, failed/partial work and closeout; never area cleaned, successful jobs or crew h counted as person h. Begin at first actually consumed job resource and end at last actually consumed closeout; an unresolved gap/parallel person overlap is incomplete. Payment/ereceipt D count each unique original provider-confirmed BEGIN transition in the native start cohort exactly once, including all declined/failed/partial attempts; status updates and retries inside that same original request do not add counts, a genuinely new begun request does. Keep all later resource and status history tied to the original cohort and replace old vectors/owners on revision. Pending capacity D sums actual dedicated consumed provider physical-capacity h for PREPARE/WAIT/INTERRUPTED intervals with no BEGIN event, all beneficiaries, including zero-event requests; future bookings have no consumed interval. Retain exact disjoint native common-clock stage partition under allocation_provider_common_clock. Sanitary D counts EVERY actual single accessor entry-to-exit session in native facility membership/start period, including nonstaff; genuine re-entry starts a new session, status correction does not. Target sessions link actual accessor person_ID to actual original shift_ID; assign their original owner once by independently measured target person-h/all person-h within that same physical shift. N_target is sum of these session owner shares, while N_all retains all sessions; visitors cannot borrow staff shifts. Every D uses raw immutable ledger_ID/record_ID, actual endpoints/event IDs, all-member totals and original source period; evaluation B uses its own independently recorded full-group membership/period. These are fixed prospective collection algorithms, not a claim an eligible provider or source is already held. | service_ID;native_start;native_end;evaluation_start;evaluation_end;native_member_ID;evaluation_member_ID;native_ledger_ID;native_record_ID;evaluation_ledger_ID;evaluation_record_ID;device_ID;endpoint_ID;person_ID;request_ID;event_status;session_ID;accessor_ID;shift_ID;start;end;owner_share_s;V_source_s;B_s;D_s;N_target_s;N_all_s;cp_services | native_D;full_group_B;service_owner_share |  |


### Data Quality Requirements


| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all inventory rows | Every unbound card requires a direct official state/type/name/property/unit/medium match for that exact object and role, with retained response/hash and supplier/native source fit; Count support alone binds no product/service. Only AC identity is historically verified at point of use, supplier/voltage unspecified. Actual source identities, site, quantities, native LCI, qualified metrology and scientific applicability remain completion requirements, not fabricated data. | Original collected/source evidence and complete bilingual parsed audit |
| quality_completeness | all inventory rows | Record actual measurement uncertainty, calibration, period/configuration coverage and all-owner closure. Missing identities/amounts, unresolved residuals, unqualified storage history, source stage gaps, absent native D, incomplete life/source history or unsettled original liability make the foreground dataset incomplete. No invented default weight, lifespan, source vector, numeric QA tolerance or zero. | Original collected/source evidence and complete bilingual parsed audit |
| quality_projection | all inventory rows | Every source obligation is in supported rule/protocol/card fields. Independently compare both complete parsed languages: identity, boundary, directions/types, units, formula Inputs, ownership, exceptions/negatives and sources. Candidate methodology/aligned translation does not establish scientific, field, identity or publication approval. | Original collected/source evidence and complete bilingual parsed audit |


## 9. Validation Rules


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | retail_service | Require reference 1 Item(s) incremental service and independent Q of final valid originals; inspect every event class and late replacement, S/F/T/O responsibility and Q=0 behavior under calc_sales. |  |
| validate_sources | all inventory rows | Check every per-instance asset sum of f and f*V, same-unit full-life history, exact stage ownership, source V*B/D restoration, independent native D and all-owner driver closure; forbid duplicate composition/destination/allocation factors. |  |
| validate_residual | waste_tape;waste_carton;treat_tape;treat_carton;partial_tape;partial_carton | Verify independent D/returns/R/U, original measured portions, dispatch versus completed treatment and source W/I continuity; dedicated partial/pre-intake resources remain with U=0 and no new credit or duplicated condemnation. Reconcile physical signed residual without inventing an environmental exchange. |  |
| validate_admission | retail_service | Require actual lot/region product instruction fit, complete storage qualification under calc_storage and actual retail channel/customer-purpose evidence. Manufacturer page does not demonstrate branch stock, sale, measured mass, site qualification, scientific review or binding. Missing real providers/sources/identities keeps candidate data incomplete. | 3m-uk-super33-product;3m-emea-super33-tds;3m-us-super33-tds |


## 10. Published Dataset Profile


| Field | Value |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Incremental retail modelling for matching region/lot/configuration, counter route and qualification conditions |
| excluded_use | Complete tape production/use LCA, whole-class coverage, unverified site or wholesale/online proxy, scientific approval claim |
| required_metadata | Original cohort/Q, site period, regional revision, customer channel, all source V/B/D, all-owner/stage/asset history, full storage history, original portion lineage and identity state |
| required_quality_disclosure | Actual uncertainty, metrology/calibration, source coverage, unsettled residuals and identity/science/field gaps, expected-life and terminal-source uncertainty |
| update_trigger | Any late return/rescission/resale/loss, source or independent D correction, life/asset change, final treatment or regional/label revision replaces original histories and old-Q descendants |


## 11. Data Sources


| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-62299 | official_guidance | UNSD CPC 3.0, subclass 62299, explanatory note: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62299 | Official enumeration of plastic self-adhesive tape class 3692; classification subset only, no site evidence. |
| 3m-uk-super33-product | handbook | 3M United Kingdom, Scotch Vinyl Electrical Tape Super 33+, Black, 19 mm x 20 m, T33P/7000042541: https://www.3m.co.uk/3M/en_GB/p/d/v000084936/ | Manufacturer real identity and nominal configuration; not actual stock, roll mass, composition or transaction evidence. |
| 3m-emea-super33-tds | handbook | 3M EMEA, Scotch Super33+ Technical datasheet AABBCC04038_NER03, issue 10.09.2020 supersedes21.01.2020, copyright2022: https://multimedia.3m.com/mws/media/2145167O?fn=EMD_EMEA_3M-Scotch-Vinyl-Electrical-Tape-Super-33-_TDS_AABBCC04038_NER03_R1.pdf | PVC/copolymer backing and rubber adhesive, nominal configuration, conditional five-year shelf life from manufacture and storage conditions; average test properties are not specifications or LCI. |
| 3m-us-super33-tds | handbook | 3M, Scotch Super33+ Vinyl Electrical Tape Data Sheet, June2022 RevH: https://multimedia.3m.com/mws/media/104792O/scotch-super-33-vinyl-electrical-tape-pdf-27-3kb.pdf?fn=Super_33Plus_Data_Sheet.pdf | Regional countercheck and occupational-use warning; no UK universal-law or site qualification inference. |
