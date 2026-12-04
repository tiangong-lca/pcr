---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Walk-in specialized-store retail service for extra virgin olive oil in original sealed opaque glass bottles

## 1. Scope and Applicability

This methodology covers a reusable class of original opaque-glass-bottle extra virgin olive-oil retail services at a walk-in physical oil specialist under b_route and b_plant. The commercial example illustrates a defensible vegetable-oil subset, not coverage of the full dairy/egg/oils classification leaf. Field/provider/scientific evidence is required before any concrete dataset is complete.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats |
| classification_refs | CPC3.0:62222, narrower vegetable-oil service subset; official title retained in manifest classification_refs. |
| covered_products | Walk-in specialist retail of unflavoured, unadditivated, mechanically extracted extra virgin olive oil from Olea europaea in original sealed opaque glass bottles; actual cultivar, harvest, capacity, lot and BOM define homogeneous configuration g, independent of brand |
| excluded_products | Other oils, dairy, eggs, bulk/refill, opened-bottle sale, tasting, wholesale, online orders/pickup/delivery and plant-served stores. |
| representative_product | Castillo de Canena Primer Día de Cosecha Picual 500mL opaque cherry-glass presentation is an evidence example only; harvest2025 in the image is not actual stock, a capacity requirement, a default BOM or a grade limit |
| production_route | Supplier finished original bottles -> retail receiving/holding/shelf -> cashier end-consumer acceptance, with routine independent sacrificial QC and all real failure/return support. Upstream oil extraction/bottling is a supplier route to verify, not retail manufacture. |
| market_state | Original unopened liquid edible oil in intact opaque glass package; measured ambient light/time/temperature and supplier lot requirements, no assumed constant chemistry. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Qualified walk-in specialist-store retail service for the defined original bottle. |
| How much | One distinct original bottle finally validly accepted; reference is one service, independent of nominal capacity and actual oil/bottle mass |
| How well | Verified actual SKU/lot/seal, contractual quality acceptance and channel; failures and revocations never count. |
| How long or cycle | Receiving through final cashier acceptance and full prospectively fixed reporting/correction window; original records persist through later returns. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Walk-in specialized-store retail service for one original sealed extra virgin olive oil bottle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual supplier SKU/harvest/lot and Olea europaea botanical identity and cultivar; original sealed opaque glass format and measured capacity and complete measured BOM; verified supplier processing route and composition; physical oil-specialist shelf/cashier end-consumer channel evidence; receiving and final acceptance gates and unique original IDs; prospective site/configuration pool and reporting/correction dates; final-valid Q and gross physical event/return ledgers; current S/F/T/O and original dispatch W/separate inbound I ownership; observed light/temperature/storage time and no-serving-plant full-period proof; complete actual provider contracts and all-beneficiary attribution; routine sacrificial quality plan and actual sample/carrier fate; uncertainty and unresolved identity/scientific completion disclosures |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One final-valid original_ID service per reference flow, using c_goods; physical moves do not replace final acceptance. |
| m_original | failed_original | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Actual whole source-equivalent failed originals N_F, independent of current wet kg; c_goods/b_sources. |
| m_energy | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert measured attributable kWh to MJ by3.6 once, c_electric; never apply oil calorific value or declared package volume. |
| m_carrier | bottle_waste; board_waste; film_waste | Mass | kg | Actual same-state whole carrier wet kg by c_waste, independently measured; no count/volume-to-kg conversion from nominal labels. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual received intact specified supplier bottle at retail gate, with original dispatch W and separately declared inbound I responsibility; raw physical receipts are custody QA, not all-goods manufacture in RETAIL. |
| starting_condition_role | Incremental retail service with failed original manufacture/inbound; full support completion required. |
| product_classification_scope | CPC62222 vegetable oils only; narrower as b_route. |
| recursive_input_rule | Do not recursively add this retail service to itself. Retain actual original source W/I and failed_original input; raw stock movements carry no duplicate characterization. |
| upstream_dataset_requirement | Actual per-original dispatch BOM/manufacture vector, independent inbound stages, exact complete provider and asset vectors with original units/D; c_complete. |
| disclosure | Full site/period/pool, channel/plant gates, S/F/T/O history, Q, lot/BOM/provider/identity/scientific gaps and typed numerator/uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_route | all inventory rows | Admit only walk-in end-consumer shelf selection and cashier handover at an evidenced edible-oil specialist physical store for unflavoured, unadditivated, mechanically extracted extra virgin olive oil from Olea europaea in original sealed opaque glass bottles. Brand, cultivar, harvest and bottle capacity are parameters, not mandatory example values. Fix homogeneous g by manufacturer/site/region, species/cultivar, harvest/lot, extraction/bottling route, declared composition and grade basis, oil state, nominal/measured capacity and net fill, bottle colour/coating/body/closure/liner/label/adhesive and outer-pack BOM, released storage/life and acceptance contract. Verify actual supplier release, processing and ingredient declarations, lot documents, measured complete BOM and net contents, plus premises/channel/transaction evidence; imagery and the Castillo case cannot establish another g. Extra virgin status needs actual release/analytical evidence against the prospectively declared applicable grading basis, not an invented universal peroxide limit. Keep each g and source/provider/stage version in separate pools with its own W/I, measurements and fixed existing collection/calculation rules; aggregate only actual attributable totals over the matching final-valid Q once and disclose product mix. No case density, 500mL fill, grade limit or storage value is inherited. Reject other grades/oils, flavoured/additivated blends, non-glass or transparent bottles, wholesale, online-order/click-collect/delivery, refill, tasting and open-bottle sales; independent sacrificial QC remains included. Other dairy and eggs are outside this narrower method. Unknown identity or route blocks applicability; missing quantities remain unknown. The no-serving-plant whole-period condition in b_plant remains mandatory. | un-cpc-62222; castillo-picual |
| b_native | all inventory rows | Keep actual configuration g, component X, source/event/stage/version, observed native activity n with its unit/output gate/state/period, original source exchange numerator A and reference denominator D separately. Fix exactly one representation for the same source-stage-extent: RAW vector for D gives A*n/D; NORMALIZED x=A/D gives x*n; EXACT_ATTRIBUTED_RAW uses the actual original already-attributed numerator for the proven owner/pool/version and skips only documented applied layers. D is never observed n, and a final-Q vector never enters allocation again. Convert native mass/volume/count only using measured same-g mass/density/composition; unknown positive-activity D or coverage is incomplete. Whole object/complete package and included X are exclusive with separate components; partial coverage needs an actual signed stage/component map and specific atomic additions. Preserve actual source totals, apply only remaining method-specific shares within the same actual captured extent, sum only compatible raw exchange numerators and divide matching final Q once. These rules fix methods for other manufacturers meeting b_route; no example vector is reused. | ghg-product-2011 |
| b_plant | retail; hygiene; quality; digital; capital | The admitted store has no serving plant: require full-period drawings, equipment and utility contracts, landlord/shared service records, walk-throughs and event logs proving absence of all space/process heating or cooling (including purchased heat and nonrefrigerant heaters), stationary combustion and refrigerant equipment in every direct/shared/leased/landlord/temporary/standby served area during open/closed/idle/maintenance intervals. Absence of a bill is insufficient; unknown blocks applicability. Necessary named lighting, checkout, network, security and quality/cleaning support remain included. If plant exists, this route cannot be declared complete: use a separately reviewed route with actual named heat/fuel/refrigerant, recovery and external-medium methods before admission. Electricity does not cover those omitted plant sources. | jrc-retail-2013 |
| b_sources | failed_original; retail_service; freight_loaded; freight_empty; freight_idle | RETAIL starts at physical retailer receiving gate and includes actual operations, support and all failed original goods manufacture W_F at supplier dispatch plus independent inbound I_F. Define each original supplier vector W_o for oil, full glass bottle, closure/liner, label/adhesive and original outer packaging share at dispatch; independently obtain actual lot net contents and component BOM/LCI, never substitute pure glass kg, nominal capacity, nutrition or webpage 1 kg. Each original o has current one-hot S_o/F_o/T_o/O_o (final-valid successful sale/retailer failure/named continuing owner/open retained responsibility), sum=1. W_F=sum F_o*W_o; N_F=sum F_o. The actual failed_original Product input is N_F/Q with W_F/N_F per original when N_F>0, expanding W_F once; when independently evidenced N_F=0 its numerator is known zero without division by zero. Independent inbound follows same F originals via c_carriage. T transfers actual W/I responsibility to named recipient and version; they do not manufacture physical movements or erase unresolved responsibility. Retained O keeps originals for later correction. Add S manufacture/inbound once only in a separately named GOODS system, never as a requirement for completing RETAIL. Upstream bundled W/I needs verified stage separation and one count; unresolved stage overlap is incomplete. | ghg-product-2011 |
| b_completion | all inventory rows | All cards are obligatory when physically present. The bounded whole-service bundles admitted here require actual signed contract, original unit/denominator, complete measured provider inventory, constituents/stages, geographic/time boundary and exclusions. Contract title or a licence is not evidence. Cleaning includes its consumables, water, equipment, transport and complete cleaning-origin residues; analytical service includes lab chemicals/utilities/apparatus/consumables and lab residual treatment, excluding original sample goods and separately identified sample freight. Capital packages include complete homogeneous model/BOM manufacture, installation, actual maintenance and final same-object treatment, excluding site operational electricity and independently recorded asset freight. Internet, payment, administration, capture and storage are distinct exact provider stages and may not cover one another. If any actual missing exchange/stage or incompatible bundle exists, create its specific bilingual atomic card/protocol and review it before completeness, not a generic selector. Additional retail bags, printed receipts or labels are not admitted unless those explicit additions are made. | jrc-retail-2013; ghg-product-2011 |
| b_physical | retail_service; bottle_waste; board_waste; film_waste | Keep goods-only original-count stock separate from held-waste wet kg, gross physical handovers and final service Q. Count real custody events by unique (original_ID,event_ID), classified receipt, internal-in, internal-out, gross customer handover (accepted or not), customer return and supplier handoff; status edits cause no movement. Final customer custody, success, failure and responsibility are independent. Opened/damaged returns never re-enter sale stock; actual changed-state transfers need matching evidence/cards. One whole original sacrificed for QC becomes F once and moves to held waste/sample custody once; sample exit is not another goods loss. Financial refunds/discounts with valid acceptance do not change Q; acceptance revocation removes service even with no physical return. Missing originals, confirmed waste missing, independently measured state changes, sample exits and signed unexplained residuals are separate. No presumed leakage/oxidation/constant mass from a seal; retained matched portions need independent event-free endpoint weights and oil quality/integrity observations. Unknown or observed exterior oil/packaging transfer requires a named matching species/state/medium method and card before completeness; wet mass difference is not an emission factor. | castillo-picual; jrc-retail-2013 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Receiving, shelf holding and cashier acceptance | required | Entire admitted no-plant route; electricity and failed background remain even when Q=0. | Foreground attributable retail support | per reference flow; retain raw source numerators |
| hygiene | Complete contracted floor-cleaning passes | required | Actual routine and incident cleaning; no absence inferred from intact bottles. | Foreground attributable retail support | per reference flow; retain raw source numerators |
| quality | Routine independent sacrificial oil-quality control | required | Actual quality plan and independent aliquots; method-research separately declared. | Foreground attributable retail support | per reference flow; retain raw source numerators |
| digital | Retail network, transactions and security data | required | All actual named site/remote stages, including empty/failed reservations. | Foreground attributable retail support | per reference flow; retain raw source numerators |
| capital | Complete contracted retail asset-life provision | required | Every necessary actual named homogeneous package; additional necessary equipment requires an actual extension. | Foreground attributable retail support | per reference flow; retain raw source numerators |
| carriage | Observed disjoint road carriage stages | conditional | Actual mode/stage not already in a proved complete provider; absence needs route/trip records. | Foreground attributable retail support | per reference flow; retain raw source numerators |
| residual | Current-state waste custody and final treatment | conditional | Actual carrier presence/state/receiver acceptance; absence with stock/dispatch evidence only. | Foreground attributable retail support | per reference flow; retain raw source numerators |

### Process: Receiving, shelf holding and cashier acceptance (`retail`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Point-of-use electricity for actual retail operating circuits; measured import and disjoint submeter records cover the full period. The official flow leaves voltage, provider, supply technology and mix unspecified; verify actual supply background separately, never infer it from this UUID.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6*R_E/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electric`
- Sources: `jrc-retail-2013`

###### Complete original extra virgin olive oil glass bottle, failed retail responsibility (`failed_original`)

One actual original supplier package with oil, complete closure/label and evidenced outer-packing share carries its dispatch manufacturing vector W_o. This source-equivalent Product input represents F responsibility; it is distinct from physical custody QA or later wet carriers.

- Selected flow: Complete original extra virgin olive oil glass bottle, failed retail responsibility
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: `castillo-picual`

#### Outputs

##### Product flows

###### Walk-in specialized-store retail service for one original sealed extra virgin olive oil bottle (`retail_service`)

Final-valid original-bottle service is output only after the specified cashier acceptance gate; repeated custody events never create extra services.

- Selected flow: Walk-in specialized-store retail service for one original sealed extra virgin olive oil bottle
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: `un-cpc-62222`

### Process: Complete contracted floor-cleaning passes (`hygiene`)

#### Inputs

##### Product flows

###### Complete contracted mechanical retail-floor cleaning pass (`cleaning_service`)

One m2 of actually completed pass includes all proved cleaning resources and whole cleaning-origin residual treatment under the signed contract, with c_clean exclusions. Actual spilled oil is separated from the remaining bottle carrier, while original F manufacture is counted once.

- Selected flow: Complete contracted mechanical retail-floor cleaning pass
- Flow property / unit: Cleaned area / m2
- Amount rule: R_clean/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clean`
- Sources: `jrc-retail-2013`

### Process: Routine independent sacrificial oil-quality control (`quality`)

#### Inputs

##### Product flows

###### Complete contracted IOC Doc38 visual peroxide-value analytical job for olive oil (`assay_service`)

One evidenced complete analytical job has a fixed method, actual original provider denominator and all its lab stages; sample goods manufacture and separately measured sample transport remain outside this provider.

- Selected flow: Complete contracted IOC Doc38 visual peroxide-value analytical job for olive oil
- Flow property / unit: Completed analytical jobs / job
- Amount rule: R_qa/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_quality`
- Sources: `ioc-peroxide-2026`

### Process: Retail network, transactions and security data (`digital`)

#### Inputs

##### Product flows

###### Contracted endpoint internet connection service (`internet_service`)

Actual unique connected source-hours exclude independent payment, administration, capture and storage stages.

- Selected flow: Contracted endpoint internet connection service
- Flow property / unit: Connection duration / h
- Amount rule: R_net/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `jrc-retail-2013`

###### Contracted retail payment-authorization processing service (`payment_service`)

One actual authorization attempt is retained even when failed or reversed; basket lines share the unique attempt.

- Selected flow: Contracted retail payment-authorization processing service
- Flow property / unit: Authorization attempts / event
- Amount rule: R_pay/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `jrc-retail-2013`

###### Contracted stock-and-sales record processing service (`admin_service`)

One actual processed stock/sales record includes the defined provider processing stage only; shared batches are measured.

- Selected flow: Contracted stock-and-sales record processing service
- Flow property / unit: Processed records / record
- Amount rule: R_admin/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `jrc-retail-2013`

###### Contracted original CCTV frame-ingestion and indexing service (`capture_service`)

Original measured frame count and full frozen field-of-view map allocate remote ingestion/indexing production; onsite camera/recorder operation/capital and future storage are excluded.

- Selected flow: Contracted original CCTV frame-ingestion and indexing service
- Flow property / unit: Original ingested frames / frame
- Amount rule: R_capture/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `jrc-retail-2013`

###### Contracted CCTV packet retention service (`storage_service`)

Actual packet bytes multiplied by actual retention time use the original capture-owner map; this service excludes original capture/ingestion production.

- Selected flow: Contracted CCTV packet retention service
- Flow property / unit: Data retention / byte*h
- Amount rule: R_storage/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `jrc-retail-2013`

### Process: Complete contracted retail asset-life provision (`capital`)

#### Inputs

##### Product flows

###### Complete contracted retail building-shell lifecycle provision (`building_package`)

Reserved served m2*h; shell package excludes shelves, electrical luminaires, checkout/security/network/scale hardware and all serving plant.

- Selected flow: Complete contracted retail building-shell lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_building/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted retail bottle-shelf lifecycle provision (`shelf_package`)

Reserved shelf footprint m2*h follows original complete shelf model, including unused reservations; no pure steel proxy.

- Selected flow: Complete contracted retail bottle-shelf lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_shelf/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted electric retail-luminaire lifecycle provision (`light_package`)

Measured reserved luminaire-device*h identifies whole lamp/driver/housing configuration, separate from operating AC.

- Selected flow: Complete contracted electric retail-luminaire lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_light/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted checkout-terminal lifecycle provision (`checkout_package`)

Measured reserved terminal-device*h covers complete screen/processor/reader configuration; operating power and remote payment are separate.

- Selected flow: Complete contracted checkout-terminal lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_checkout/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted CCTV-camera lifecycle provision (`camera_package`)

Measured reserved camera-device*h covers complete actual camera body/optics/electronics, excluding recorder and remote processing.

- Selected flow: Complete contracted CCTV-camera lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_camera/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted CCTV-recorder lifecycle provision (`recorder_package`)

Measured reserved recorder-device*h covers complete actual recorder and installed storage hardware, not remote retention service.

- Selected flow: Complete contracted CCTV-recorder lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_recorder/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted internet-router lifecycle provision (`router_package`)

Measured reserved router-device*h follows whole powered router, separate from ISP connection activity and operating electricity.

- Selected flow: Complete contracted internet-router lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_router/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Complete contracted quality-weighing scale lifecycle provision (`scale_package`)

Measured reserved scale-device*h covers complete actual scale and calibration/maintenance within proved package; independent lab equipment belongs to assay provider.

- Selected flow: Complete contracted quality-weighing scale lifecycle provision
- Flow property / unit: Complete asset-life provisions / Item(s)
- Amount rule: R_scale/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

### Process: Observed disjoint road carriage stages (`carriage`)

#### Inputs

##### Product flows

###### Mass-binding loaded road-freight service (`freight_loaded`)

Actual loaded payload-distance represents only disjoint direct retail/failure/source stages; asset freight is first accumulated into its own lifecycle vector.

- Selected flow: Mass-binding loaded road-freight service
- Flow property / unit: Transport activity / tkm
- Amount rule: R_L/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriage`
- Sources: `ghg-product-2011`

###### Empty road-vehicle repositioning service (`freight_empty`)

Actual empty vehicle-distance uses independent frozen predeparture empty-leg reservations, never loaded payload shares.

- Selected flow: Empty road-vehicle repositioning service
- Flow property / unit: Vehicle distance / vehiclekm
- Amount rule: R_Etrip/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriage`
- Sources: `ghg-product-2011`

###### Powered stationary road-vehicle waiting service (`freight_idle`)

Actual powered idle time remains nonzero at zero travel distance and uses its own reserved-capacity-time map.

- Selected flow: Powered stationary road-vehicle waiting service
- Flow property / unit: Vehicle duration / vehicleh
- Amount rule: R_H/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriage`
- Sources: `ghg-product-2011`

### Process: Current-state waste custody and final treatment (`residual`)

#### Outputs

##### Waste flows

###### Discarded original olive-oil glass bottle with residual oil, closure and label (`bottle_waste`)

Actual mixed bottle carrier retains its real remaining oil/closure/label; excluded portions already exported as lab or cleaning carriers never appear again. Receiver must accept this exact mixture/state.

- Selected flow: Discarded original olive-oil glass bottle with residual oil, closure and label
- Flow property / unit: Mass / kg
- Amount rule: R_bottle/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `jrc-retail-2013`

###### Discarded corrugated fibreboard outer carton (`board_waste`)

Only actual separately dispatched confirmed corrugated-board original outer packaging; original manufacture already lies in W_o, and reused/retained carton stock remains QA.

- Selected flow: Discarded corrugated fibreboard outer carton
- Flow property / unit: Mass / kg
- Amount rule: R_board/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `jrc-retail-2013`

###### Discarded polyethylene transport stretch film (`film_waste`)

Only separately dispatched actual supplier-verified polyethylene film; other polymers or changed/contaminated states need matching new cards. Evidence of absence permits not applicable, unknown does not.

- Selected flow: Discarded polyethylene transport stretch film
- Flow property / unit: Mass / kg
- Amount rule: R_film/Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `jrc-retail-2013`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all inventory rows | Prospectively fix site/configuration and continuous reporting pool h, all actual beneficiaries, period boundaries and late correction policy. Include closed, idle, failed attempts and zero-Q cohorts; do not discard a wholly zero-output pool. Q_h is distinct original_IDs finally validly accepted in h, at most once per original across return/resale history. Q=0 is unnormalizable and preserves raw pools for explicit future same-configuration consolidation fixed before results. Late reversals/returns correct original Q, S/F/T/O, physical/fate links and every affected source numerator/version, replacing old history, never charging the new cohort again. No economic/revenue allocation or loss-free normalisation. | ghg-product-2011 |
| a_direct | electricity; internet_service; payment_service; admin_service; capture_service; storage_service; cleaning_service; assay_service | For each homogeneous original source event j, directly subdivide measured q_direct_j_h first; only its disjoint remainder q_shared_j uses a_j_h=d_j_h/sum_all_h d_j_h. q_j_h=q_direct_j_h+q_shared_j*a_j_h; sum q_j_h equals original measured q_j. Keep all actual beneficiaries, empty reservations and failed/zero-sale periods; zero/unknown full denominator is incomplete, never renormalize known fractions. Driver types never add across units. Subsequent source/owner calculations use already attributed q_j_h, not full q_j*a_j_h again. Provider attribution skips only the exact evidenced stage/owner/pool/version already performed. | ghg-product-2011 |
| a_capital | building_package; shelf_package; light_package; checkout_package; camera_package; recorder_package; router_package; scale_package | Each actual homogeneous asset k has one model/BOM and disjoint complete lifecycle provision vector V_k excluding operating electricity and independent freight. One Item(s) means provision of one full evidenced asset life, not one hour or a sum of unrelated repair materials. For every original h record use measured e_recorded_k_h/expected_L_k=f_old_k_h; same units: building/shelf measured reserved m2*h, powered light/checkout/camera/recorder/router/scale measured reserved device*h. Include unused reservations/idle beneficiaries. Keep installation, component changes, repairs and terminal same-state carrier in the verified complete contract V_k, not extra foreground duplicates. At retirement final_E_k=sum_all_history_h e_actual_k_h and f_new_k_h=e_actual_k_h/final_E_k; lifetime revisions replace ALL historical allocations with delta_k_h=f_new_k_h*V_new_k-f_old_k_h*V_old_k. Fractions sum<=1 until final reconciliation; investigate residuals, never dump them on the retiring pool or restart manufacture. Independent asset freight first forms part of V_k and follows f once; already exact owner-attributed freight is not multiplied again. A documented complete pre-use loss with zero final exposure uses only the explicit c_capital pre-loss procurement-reservation method; never evaluate the ordinary final exposure fraction at0/0. | ghg-product-2011 |
| a_residues | bottle_waste; board_waste; film_waste | No default coproduct/recycling credit. Measure actual whole terminal carriers and receiver-accepted constituents/state. Retain every physical dispatch/return attempt and actual transport/handling/processing. U_intake_source_j is the independently weighed PRE-TREATMENT receiver-intake wet net mass for one unique carrier_ID/state/treatment_attempt_ID, admitted to the complete-treatment quantity only after actual evidence confirms this same intake was finally completely treated by the matching provider. It is not post-treatment residue, all dispatched mass, receipt alone or an amount inferred backwards from treatment results. Refused, failed and partially processed attempts retain their actual resources: reconstruct disjoint stage-specific provider vectors using actual pre-stage state, measured stage activity and original stage denominator, and add the exact bilingual atomic stage extensions before completeness; never simply omit them when withholding the full-treatment vector. Actual changed/segregated states require their matching carrier/stage. Completed retail waste treatment belongs to its original event pool regardless of later S/F/T/O, with c_waste fixed layers once. Whole carrier includes its oil/components; never emit contained oil/glass again or repeat original W. Cleaning/lab/capital package-contained wastes stay in their proved packages and are excluded here. External rejected bottles retained without sale need named recipient/state and W/I owner, not invented retailer waste. | jrc-retail-2013 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; retail_service | Raw measurements and traceable original supplier records | original_ID; event_ID; transfer_ID; final_valid; C_open; N_receipt; N_internal_in; N_customer_return; N_internal_out; N_customer_gross; N_supplier_handoff; N_condemned; N_missing_confirmed; C_close_observed; S_o; F_o; T_o; O_o; W_o; harvest; lot_ID; botanical_identity; processing_route; net_oil_kg; glass_kg; closure_liner_kg; label_adhesive_kg; outer_pack_share; acceptance_reason; recipient_state; W_version; I_source_ID; pool_config; timestamps; site_channel_evidence; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; R_core_e; R_z_e; z_e; D_z; source_ID; object_ID; stage_ID; version; Q | At every receiving/physical/status event scan original IDs; independently weigh actual contents and complete BOM portions on calibrated scales using distinct sacrificial originals; inspect seals/lot labels and signed supplier evidence. Daily independent stock count and final-valid acceptance/recipient reconciliation; log failed/repeated/internal events and late changes without invented movement. c_goods raw counts and W/F ownership; final per reference flow only, never predivide raw data. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. The controller reads all actual protocol/provider source records into the master compatible-exchange completion ledger R_core_e/R_z_e or z_e/D_z; preserve original quantity/stage/component/owner/version and deduplicate exact IDs before c_complete. These are documented derived source numerators, never new measurements or another whole provider activity. | Raw Item(s), kg, timestamps; nominal mL is identity only | Every event and daily cutoff; full late-correction history | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | Physical specialist shop and every original supplier/customer/transfer recipient | per reference flow | Calibrated scale certificates, original event records, supplier BOM/LCI, shelf/cashier channel proof, count/reversal audit. |
| cp_electric | retail | electricity | Raw measurements and traceable original supplier records | meter_ID; source_ID; mean_W_j_t; delta_seconds_j_t; E_j_kWh; q_direct_j_h; q_shared_j; reserved_device_seconds_j_h; served_area_seconds_j_h; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | Read import/submeters continuously with interval timestamps and real-power calibration; identify parent/submeter membership. Freeze active/idle/fixed circuit maps and all-beneficiary device reservations or served-area/time maps before allocation. c_electric with a_direct; retain raw R_E, final per reference flow. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw kWh, W, seconds, m2, same-unit driver totals | Every meter interval including closed/idle/maintenance | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | Every direct/shared/landlord-serving actual retail circuit | per reference flow | Meter hierarchy, calibration, invoices, power intervals and full-allocation reconciliation. |
| cp_clean | hygiene | cleaning_service | Raw measurements and traceable original supplier records | pass_ID; source_ID; A_j_m2; A_direct_j_h; A_shared_j; d_j_h_m2; D_clean_m2; clean_provider_vector; contract_version; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | Measure each completed pass footprint and all beneficiaries on plan; log repeats/spills. Obtain signed full-provider original inventory, denominator and source-stage exclusion map, including actual material/water and wet carrier fates; do not assume a complete service from an invoice. c_clean direct pass subdivision first; final per reference flow. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw m2 per pass; provider original m2 denominator; actual kg/m3/resources remain typed in provider inventory | Every routine or spill-response pass over full reporting period | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | All actual store/shared beneficiary areas and complete cleaning provider | per reference flow | Area survey, job completion record, full-provider inventory/stage audit, actual residual acceptance/treatment. |
| cp_quality | quality | assay_service | Raw measurements and traceable original supplier records | original_ID; sample_ID; aliquot_ID; sample_gross_kg; sample_tare_kg; m_g; c_mol_L; V_s_mL; V_b_mL; n_qa_j; D_qa_jobs; sample_processing_seconds_j_h; all_sample_processing_seconds_j; qa_provider_vector; Q; c_nom_mol_L; F_titer; iodate_mass_g; iodate_purity_g_per100g; V1_mL; V2_mL; V3_mL; reagent_volumes_mL; reaction_seconds; endpoint_seconds; sample_temperature_C; method_qualification; n_qa_direct_j_h; n_qa_shared_j; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | Follow fixed c_quality Doc38 visual method on independent actual original-oil aliquots; retain sample chain, raw sample/parallel blank titrations, titer standardization, reagent/time/endpoint records and independently qualified olive-oil recovery/precision. Measure full original/sample handover and actual fate. Provider job denominator and complete lab resource/treatment vector verified independently of the test result. c_quality; original sample F through cp_goods and freight through cp_carriage; no repeated source/Q. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw g, kg, mL, mol/L, seconds, degC, jobs, processing seconds; PV meq active oxygen/kg is derived quality only | Every planned receipt/storage-age check and all repeats/blank/rejected jobs | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | Independent originals from actual lot; full laboratory contract and all job beneficiaries | per reference flow | Chain of custody, original Doc38 version, calibration, independent recovery/precision qualification, actual job resource and sample-fate ledger. |
| cp_digital | digital | internet_service; payment_service; admin_service; capture_service; storage_service | Raw measurements and traceable original supplier records | source_ID; event_ID; n_net_j; D_net_h; reserved_endpoint_seconds_j_h; all_endpoint_connection_seconds; n_pay_j; D_pay; source_line_processing_seconds; all_basket_processing_seconds; n_admin_j; D_admin; target_record_processing_seconds; all_batch_processing_seconds; n_capture_j; capture_unit_frame; D_capture_j; footprint_m2_j_h; coverage_seconds_j_h; all_FOV_map; all_FOV_area_seconds_j; capture_vector; capture_version; storage_mode; b_bytes_j; retention_h_j; n_storage_s; D_storage; storage_vector; storage_version; Q; n_net_direct_j_h; n_net_shared_j; n_pay_direct_j_h; n_pay_shared_j; n_admin_direct_j_h; n_admin_shared_j; n_capture_direct_j_h; n_capture_shared_j; n_storage_direct_s_h; n_storage_shared_s; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | Record unique interval/event IDs, original provider source activities and denominators. Capture measured endpoint reservations, within-basket/batch processing seconds, original frame counts n_capture_j and original D_capture_j both strictly in frame with capture_unit_frame=frame, and full disjoint FOV area/time; freeze map/version. Independently log actual packet bytes and retention start/end for storage only, direct/aggregate mode exclusive. c_digital and a_direct; typed raw numerators then final per reference flow. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw h, event, record, frame, bytes, retention h, seconds, m2; provider vector retains own units and D | Every connection/authorization/batch/capture/storage interval including failures | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | Every actual endpoint, basket, batch and FOV beneficiary; all remote source stages | per reference flow | Provider inventory/stage audit, original n/D, full FOV map, source-line logs, byte-time retention history and deduplication. |
| cp_capital | capital | building_package; shelf_package; light_package; checkout_package; camera_package; recorder_package; router_package; scale_package | Raw measurements and traceable original supplier records | asset_ID; model; BOM_version; contract_version; e_recorded_k_h; expected_L_k; e_actual_k_h; final_E_k; f_old_k_h; f_new_k_h; V_old_k; V_new_k; R_asset_freight_k; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; preuse_loss_ID; procurement_reserved_exposure_k_h; all_procurement_reserved_exposure_k; reservation_record_ID | Inventory actual whole model/BOM assets and signed complete lifecycle contracts; independently log measured reservations/exposure for all beneficiaries and historical periods. Retain initial estimate evidence and every actual lifecycle/freight revision; replace old records for all owners, with final retirement survey. a_capital/c_capital; asset freight enters V_k before f, final per reference flow. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw complete package instances; measured m2*h for shell/shelf or device*h for powered devices, each separate; same-unit expected L | Each reservation and monthly reconciliation; every repair/life revision/retirement | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | Every actual required named asset across all historical beneficiaries, no reset at pool boundaries | per reference flow | Actual asset/BOM registry, signed complete contract/resource vectors, measured e, justified L and all-history version/delta register. |
| cp_carriage | carriage | freight_loaded; freight_empty; freight_idle | Raw measurements and traceable original supplier records | trip_ID; segment_ID; mode; consignment_ID; source_ID; original_ID; owner_ID; pool_ID; version; attribution_level; actual_payload_kg_j_c; distance_km_j; empty_distance_km_j; idle_seconds_j; reserved_capacity_j_c; all_reserved_capacity; original_capacity_portion; all_original_capacity; D_mode; mode_vector; F_o; f_k_h; Q; source_capacity_j_c_o; all_source_capacity_j_c; event_class; original_event_pool; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; provider_actual_activity_c; provider_actual_activity_owner; provider_actual_activity_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | Record every trip/segment/mode and measured payload/distance/idle duration; freeze actual mode-specific reservations before departure. Verify mass-binding eligibility and original provider denominator/source scope. Preserve original consignment/source/final owner layers and all physical failed/return attempts; freight contained in a complete source is disjoint. c_carriage three layers once; direct retail raw R_L/R_Etrip/R_H versus asset V_k, final per reference flow once. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw kg, km, seconds, kg-capacity reservations; separate tkm, vehiclekm, vehicleh derived; original provider D_mode | Every actual segment and stationary powered interval | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | All beneficiary consignments/originals including unused/failed reservations; original owners/pools and assets | per reference flow | GPS/odometer/time logs, calibrated payload weights, frozen reservation maps, provider mode units/source exclusions and layer receipts. |
| cp_waste | residual | bottle_waste; board_waste; film_waste | Raw measurements and traceable original supplier records | carrier_ID; consignment_ID; attempt_ID; return_ID; original_ID; state; H_open_kg; B_cond_kg; R_phys_kg; A_added_kg; delta_state_kg; D_phys_kg; Sample_kg; Missing_kg; H_close_observed_kg; D_waste_kg; waste_vector; Q; treatment_attempt_ID; treatment_event_pool; U_intake_source_j; U_direct_j_h; I_j_c_kg; all_I_j_kg; I_j_c_o_kg; all_I_j_c_kg; original_event_owner_map; attribution_level; owner_ID; pool_ID; version; intake_timestamp; intake_state; intake_gross_kg; intake_tare_kg; complete_treatment_evidence_ID; stage_ID; state_before_stage; state_after_stage; stage_activity; stage_unit; D_stage; stage_vector; stage_I_j_c_kg; all_stage_I_j_kg; stage_I_j_c_o_kg; all_stage_I_j_c_kg; stage_direct_owner_quantity; stage_shared_quantity; stage_event_owner_map; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; provider_actual_intake_c; provider_actual_intake_owner; provider_actual_intake_extent; provider_actual_stage_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | Independently weigh each whole current-state carrier at every dispatch/return/sample event and cutoff with actual tare; match retained portions for independent event-free endpoint state measurement. Obtain signed exact-mixture/state acceptance and final complete-treatment evidence. Record all attempts/partial changes and independent gross stocks. Independently weigh receiver pre-treatment gross/tare and intake state/time, link exact carrier/state/attempt to final-complete-treatment evidence, measure every shared intake portion and freeze original treatment-event owners; retain actual rejected/failed/partial stage activity and matching provider original denominator/vector. c_waste uses uniquely matched independently weighed pre-treatment intake wet kg, counted once after confirmation of actual complete treatment; separate source/consignment/original-event-owner maps. Physical stocks and partial/failed-stage resources stay independent; final per reference flow. Retain actual g/A/D/n/X and original quantity/extent/applied-layer records under b_native; reference D is not observed activity. | Raw current wet kg, original count IDs independently; actual source shares dimensionless | Every actual carrier movement/status change and daily/cutoff stock survey | Whole prospective pool plus retained original history/late corrections; raw quantities not divided by Q | Retail-held original bottle/board/film carriers and exact receivers; exclude package-contained cleaning/lab/capital carriers | per reference flow | Scale calibration/tare, independent stock/state records, signed receiver acceptance, actual final-treatment status and gross attempts/returns. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | retail_service; failed_original | Q=count distinct final_valid original_ID in original pool; retail_service=Q/Q=1 Item(s). Goods-only count prediction C_pred=C_open+N_receipt+N_internal_in+N_customer_return-N_internal_out-N_customer_gross-N_supplier_handoff-N_condemned-N_missing_confirmed. N_customer_gross includes every real accepted/unaccepted physical handover once. r_count=C_close_observed-C_pred; positive means unexplained excess, negative unexplained shortage. N_condemned includes whole sacrificial originals once; their sample movements occur in the separate waste/sample ledger. Cancel matching internal transfer_IDs at rollup. N_F=sum F_o; W_F=sum F_o*W_o; failed_original=N_F/Q. Independently retain final external custody and S/F/T/O at cutoff, including no-movement acceptance revocations. Apply b_sources/a_pool and replace original versions on late changes. | original_ID; event_ID; transfer_ID; final_valid; C_open; N_receipt; N_internal_in; N_customer_return; N_internal_out; N_customer_gross; N_supplier_handoff; N_condemned; N_missing_confirmed; C_close_observed; S_o; F_o; T_o; O_o; W_o | Q; N_F; W_F; r_count and versioned original responsibility | ghg-product-2011 |
| c_electric | electricity | Use calibrated import/submeters or mutually exclusive integrated real power E_j_kWh=sum(mean_W_j_t*delta_seconds_j_t)/3600000. Subtract a submeter only from a parent that includes it; disjoint meters are added without subtraction. Split active, idle and fixed source pools without overlap and reconcile full source electricity. Direct subdivision first via a_direct. Shared powered devices use all-beneficiary measured reserved device-seconds; facility fixed lighting uses all-beneficiary measured served m2*seconds. Never add these drivers. R_E=sum q_j_h_kWh; electricity=3.6*R_E/Q MJ. Site electricity includes operating lighting, checkout, router, camera/recorder, scale and security; verified provider-excluded site portions stay here, provider-included portions are excluded once with source stage evidence. | meter_ID; source_ID; mean_W_j_t; delta_seconds_j_t; E_j_kWh; q_direct_j_h; q_shared_j; reserved_device_seconds_j_h; served_area_seconds_j_h; Q | R_E and electricity MJ per reference flow | ghg-product-2011 |
| c_clean | cleaning_service | Each signed complete mechanical floor-cleaning/oil-spill-cleaning pass j records actual disjoint cleaned area A_j_m2 and all actual beneficiary footprints d_j_h_m2; direct measured target passes first, remainder A_shared_j*d_j_h_m2/sum_all_h d_j_h_m2. R_clean=sum A_direct_j_h+A_shared_j*a_j_h; cleaning_service=R_clean/Q m2 of completed pass. Repeated actual passes count their actual area; a status edit does not. Provider complete vector per original D_clean_m2 includes actual water, chemicals if used, wipes, mop and cleaning apparatus life, all cleaning transport, full liquid/solid cleaning-origin carriers and treatment. Verify full constituent/stage/source scope and any excluded site electricity at each contract revision. No independent cleanup-water/effluent/oil/wipe duplicate; if contract incomplete, add specific cards before completeness. | pass_ID; source_ID; A_j_m2; A_direct_j_h; A_shared_j; d_j_h_m2; D_clean_m2; clean_provider_vector; contract_version; Q | R_clean; verified complete cleaning m2 per reference flow | jrc-retail-2013 |
| c_quality | assay_service | Routine lot/storage-age quality plan fixes representative separate sacrificial original_IDs at receipt, storage checkpoints and final shelf-age, with actual dates, conditions, chain of custody and independent gross/tare/net sample quantities. Never reuse consumed aliquots or substitute nominal bottle contents. Laboratory performs the fixed IOC Doc38 (2026) visual iodometric method on raw original oil: actual m_g test portion, standardized thiosulfate c_mol_L, actual sample/parallel-blank volumes V_s_mL/V_b_mL, no pre-blank-corrected mode and no unrecorded dilution. PV=(V_s_mL-V_b_mL)*c_mol_L*1000/m_g meq active oxygen/kg oil; blank removed once. Retain required reagent/time/temperature/endpoint controls, duplicate aliquots, independent olive-oil matrix recovery/precision/uncertainty and instrument calibration against the original method; analytical blank excludes the oil, not a subtractable complete product matrix. PV is quality information, not O2 exterior uptake or an emission factor, and this PCR sets no sale-safety/legal PV limit. Count complete actual analytical jobs n_qa_j including blanks/repeats/failures within provider original D_qa_jobs; shared batch job target share uses directly measured sample-processing seconds/sum_all sample-processing seconds, including failed/unused reserved work. n_qa_j_h=n_qa_direct_j_h+n_qa_shared_j*a_qa_j_h; R_qa=sum n_qa_j_h; assay_service=R_qa/Q. A full sacrificed bottle is F once; lab remaining oil/packaging and used aliquots have actual carrier/receiver fate covered once by the lab contract or explicit new cards; sample freight remains c_carriage. Unqualified method/provider/physical fate is incomplete. Use Doc38 sections4/6/7.1: protect and cool independent samples in filled sealed glass; homogenize without aeration/heating and take peroxide aliquots first for immediate analysis. Use 5 g for expected >1–30 or 10 g for 0–1, recorded actual weights; out-of-range work needs recorded matching method qualification. Dissolve in 50 mL 60:40 acetic acid/isooctane, add 0.5 mL saturated KI, react exactly 60 s without aeration, add 100 mL water, titrate with nominal 0.01 mol/L thiosulfate and starch to colourless for 30 s; parallel blank <=0.1 mL is an analytical reagent criterion only. c_mol_L=c_nom_mol_L*F_titer from actual traceable iodate standardization; do not multiply F_titer again. Record actual preparation/control fields and repeat/reagent replacement jobs, not only a final PV. Fix F_titer=(iodate_mass_g*V1_mL*6*1000*iodate_purity_g_per100g)/(214*V2_mL*V3_mL*c_nom_mol_L*100): V1_mL is transferred iodate aliquot, V2_mL the full iodate preparation volume and V3_mL the actual titer thiosulfate volume. Record actual reagent use, sample mass and repeat jobs in LCI; prescribed analytical conditions are not foreground consumption defaults. | original_ID; sample_ID; aliquot_ID; sample_gross_kg; sample_tare_kg; m_g; c_mol_L; V_s_mL; V_b_mL; n_qa_j; D_qa_jobs; sample_processing_seconds_j_h; all_sample_processing_seconds_j; qa_provider_vector; Q; c_nom_mol_L; F_titer; iodate_mass_g; iodate_purity_g_per100g; V1_mL; V2_mL; V3_mL; reagent_volumes_mL; reaction_seconds; endpoint_seconds; sample_temperature_C; method_qualification; n_qa_direct_j_h; n_qa_shared_j | PV; R_qa; assay jobs per reference flow; actual sample fate | ioc-peroxide-2026 |
| c_digital | internet_service; payment_service; admin_service; capture_service; storage_service | Internet: unique source connection intervals n_net_j_h use original source n_net_j hours/D_net_h, direct subdivision then measured reserved endpoint-connection seconds/all_endpoint_connection_seconds. No source-hour overlap. Payment authorizations include failed attempts and reversals, unique event_ID; target share is actual source-line processing seconds/all_basket_processing_seconds. Administrative batches similarly use actual target-record processing seconds/all_batch_processing_seconds. Original camera capture j uses measured n_capture_j frames and original provider denominator D_capture_j frames; both quantities must use frame, with capture_unit_frame recorded as frame. The actual contracted ingestion/indexing vector must already have an evidenced per-frame denominator; a time, task or byte denominator cannot be relabelled as frame and an incompatible provider requires separately reviewed card/method before completeness; freeze full disjoint time-stamped field-of-view zone map a_capture_j_h=sum footprint_m2_j_h*coverage_seconds_j_h/all_FOV_area_seconds_j, with all_FOV_area_seconds_j=sum every disjoint actual beneficiary footprint_m2*coverage_seconds, including empty reservations/all beneficiaries. Verify original per-capture source vector/units and denominator; an undecomposed capture/storage total is incomplete. R_capture=sum n_capture_j_h as explicitly subdivided below. Storage is separate original source/vector: direct mode measures each packet b_bytes_j*retention_h_j and its frozen original capture map; aggregate mode measured n_storage_s in original provider byte*h units allocates by sum packet byte*h*a_capture/sum_all packet byte*h, including actual failure/empty reservations. Modes are mutually exclusive; future retention never changes capture production ownership. 1 GB=10^9 bytes; 1 GiB=2^30 bytes. R_net/R_pay/R_admin/R_capture/R_storage are already attributed raw quantities; each final card=R_x/Q once, provider vector expands R_x/D_x; operating site electricity remains c_electric, exact provider-contained electricity/hardware is excluded from duplicate source stages. Explicitly for x=net/pay/admin/capture: n_x_j_h=n_x_direct_j_h+n_x_shared_j*a_x_j_h; R_x=sum n_x_j_h. The shared remainder is original n_x_j minus all mutually exclusive directly subdivided quantities, reconciled to the original. For storage direct mode R_storage=sum packet_bytes*retention_h*a_capture_owner; no second source allocation. In aggregate mode n_storage_s_h=n_storage_direct_s_h+n_storage_shared_s*a_storage_s_h, R_storage=sum n_storage_s_h; original n_storage_s=sum_all_h n_storage_direct_s_h+n_storage_shared_s. Never sum direct and aggregate modes for the same source. | source_ID; event_ID; n_net_j; D_net_h; reserved_endpoint_seconds_j_h; all_endpoint_connection_seconds; n_pay_j; D_pay; source_line_processing_seconds; all_basket_processing_seconds; n_admin_j; D_admin; target_record_processing_seconds; all_batch_processing_seconds; n_capture_j; capture_unit_frame; D_capture_j; footprint_m2_j_h; coverage_seconds_j_h; all_FOV_map; all_FOV_area_seconds_j; capture_vector; capture_version; storage_mode; b_bytes_j; retention_h_j; n_storage_s; D_storage; storage_vector; storage_version; Q; n_net_direct_j_h; n_net_shared_j; n_pay_direct_j_h; n_pay_shared_j; n_admin_direct_j_h; n_admin_shared_j; n_capture_direct_j_h; n_capture_shared_j; n_storage_direct_s_h; n_storage_shared_s | R_net; R_pay; R_admin; R_capture; R_storage with frozen original maps | jrc-retail-2013 |
| c_capital | building_package; shelf_package; light_package; checkout_package; camera_package; recorder_package; router_package; scale_package | For each admitted complete contract k apply a_capital, never sum heterogeneous models/vectors as one Item(s). R_asset_h=sum_k f_k_h for separately modelled homogeneous packages only; each asset card is its own compatible package instances/Q, supplier vector V_k per one complete actual life. Track current measured e_recorded_k_h, independently evidenced expected_L_k, all-history actual e_actual_k_h, old/new f,V and deltas. Complete actual repair/component/EOL stage vectors replace old package scope once, never an extra newly consumed whole asset. All asset freight R_asset_freight_k is accumulated before f_k_h, not after a retirement-pool allocation. Verify exact signed complete package lifecycle and exclude operational site/remote provider hardware overlaps. R_building/R_shelf/R_light/R_checkout/R_camera/R_recorder/R_router/R_scale are respectively sums of f_k_h only for that card's actual homogeneous complete package records, preserving V_k separately by model. Complete pre-use loss with final_E_k=0 never uses0/0: before loss freeze signed procurement_reserved_exposure_k_h in the same asset exposure unit, including every failed/unused procurement beneficiary, all_procurement_reserved_exposure_k=sum_all_h procurement_reserved_exposure_k_h>0. Set loss f_k_h=procurement_reserved_exposure_k_h/all_procurement_reserved_exposure_k for the whole actual manufacture/installation and disjoint actual loss/repair/carriage/treatment once. Exclusive procurement requires a documented single-beneficiary share1. Unknown/zero reservation total blocks completion; no retrospective equal/default allocation. | asset_ID; model; BOM_version; contract_version; e_recorded_k_h; expected_L_k; e_actual_k_h; final_E_k; f_old_k_h; f_new_k_h; V_old_k; V_new_k; R_asset_freight_k; Q; preuse_loss_ID; procurement_reserved_exposure_k_h; all_procurement_reserved_exposure_k; reservation_record_ID | Per-model lifecycle fractions and all-history replacement deltas per reference flow | ghg-product-2011 |
| c_carriage | freight_loaded; freight_empty; freight_idle | Keep separate loaded tkm L_j=sum actual_payload_kg_j_c/1000*distance_km_j, empty vehiclekm E_j=empty_distance_km_j and powered stationary idle vehicleh H_j=idle_seconds_j/3600. Verify actual mass-binding capacity and no volume constraint for loaded mass allocation; otherwise require reviewed matching capacity method before completeness. Source->consignment layer: loaded a_load_j_c=actual_payload_kg_j_c/sum_all actual_payload_kg_j_c. Empty a_empty_j_c=reserved_capacity_j_c*empty_distance_km_j/sum_all reserved_capacity*empty_distance using actual predeparture frozen binding kg capacity reservations including failed/unused; idle a_idle_j_c=reserved_capacity_j_c*idle_seconds_j/sum_all reserved_capacity*idle_seconds with independent actual idle reservations. Zero/unknown denominator incomplete. Select the actual mode share. Consignment->original layer uses actual same-mode reserved/actual source capacity portions with measured all-original denominator, never a prior consignment allocation as final ownership. Original->owner layer: F_o for goods inbound; original recorded retail event-pool ownership for actual handling, QA, failure and return events irrespective of current S/F/T/O; asset f_k_h once after all asset freight accumulated; other exact retail sources use a_direct already attributed amounts. If provider source quantity already consignment-attributed skip only source->consignment; if exactly final original owner/pool/version skip only that evidenced completed layer. R_L/R_Etrip/R_H=sum disjoint attributed stage quantities, each final=/Q; original provider vector expands activity/D_mode in actual matching units. Capture all failed trips, customer/supplier returns, QC sample trips and every waste attempt; exclude only exact proved provider-contained legs. Asset freight stops at V_k, not independent direct retail rows as well. Unknown complete-provider empty/idle coverage cannot be zero; retain these activities unless exact observed stages proved included in the same complete provider. Explicit consignment-to-original share b_j_c_o=source_capacity_j_c_o/all_source_capacity_j_c in the selected mode same binding capacity unit, including all unused/failed reservations. Retail handling, QA, failure and physical return events follow their original event pool with owner share1 irrespective of current S/F/T/O; only initial goods inbound W-linked sourcing uses F_o for RETAIL (S goes to GOODS, T/O retain original named ownership). Other direct source events use their evidenced final source owner once. Supplier return never automatically cancels incurred retail transport. Quantity modes are fixed by original actual records, not by dropping a factor from whole L_j/E_j/H_j. SOURCE mode uses that whole observed mode activity times all required shares. CONSIGNMENT mode must use actual provider_actual_activity_c in the same unit as D_mode for that exact c, then only remaining original/owner shares; never retain whole activity while skipping its consignment share. Exact final-owner mode uses provider_actual_activity_owner, and any other applied-layer combination uses provider_actual_activity_extent multiplied only by remaining shares measured within that exact captured extent. Collect original actual quantity ID, scope/unit, every applied layer and remaining measured records/denominators. Unknown actual smaller-extent quantity or evidence blocks completion. | trip_ID; segment_ID; mode; consignment_ID; source_ID; original_ID; owner_ID; pool_ID; version; attribution_level; actual_payload_kg_j_c; distance_km_j; empty_distance_km_j; idle_seconds_j; reserved_capacity_j_c; all_reserved_capacity; original_capacity_portion; all_original_capacity; D_mode; mode_vector; F_o; f_k_h; Q; source_capacity_j_c_o; all_source_capacity_j_c; event_class; original_event_pool; provider_actual_activity_c; provider_actual_activity_owner; provider_actual_activity_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | R_L; R_Etrip; R_H direct retail plus separate V_k asset freight | ghg-product-2011 |
| c_waste | bottle_waste; board_waste; film_waste | For each current-state carrier record opening H_open_kg, actual independently weighed condemned intake B_cond_kg, all physical returned-waste R_phys_kg, actual added carrier A_added_kg, independently measured same retained portion event-free state change delta_state_kg, gross actual dispatch D_phys_kg, sample exit Sample_kg, known missing Missing_kg and independent closing H_close_observed_kg. H_pred=H_open_kg+B_cond_kg+R_phys_kg+A_added_kg+delta_state_kg-D_phys_kg-Sample_kg-Missing_kg; r_wet=H_close_observed_kg-H_pred (positive unexplained excess, negative shortage). Do not reverse-calculate delta_state_kg from closure or convert this residual to emissions. Whole sacrificed originals enter B_cond once, with sample exits once; goods count condemnation is not kg. Track current-state weight independent of frozen original source reference. For each waste card independently measure U_intake_source_j, the wet net kg at receiver intake BEFORE any treatment for unique carrier_ID/state/treatment_attempt_ID; tie exact weighing and state record to actual final-complete-treatment evidence for that same intake. U_intake_source_j=intake_gross_kg-intake_tare_kg, using actual receiver intake weighing and tare of transport containment outside the treatment carrier. Count this intake once only after confirmation. U_intake_source_j is not post-treatment residue kg, all dispatch kg, mere receipt or reverse calculation from results. Keep stock/movement QA above independent. First use mutually exclusive direct measured final-owner intake U_direct_j_h; U_shared_j=U_intake_source_j-sum_all_h U_direct_j_h is only the disjoint shared remainder, with actual intake source portions reconciled. For that remainder, source-to-consignment share a_j_c=I_j_c_kg/all_I_j_kg, all_I_j_kg=sum_all_c I_j_c_kg=U_shared_j; I_j_c_kg is the actual pre-treatment same-state shared-source intake portion in consignment c. Consignment-to-original share b_j_c_o=I_j_c_o_kg/all_I_j_c_kg, all_I_j_c_kg=sum_all_o I_j_c_o_kg=I_j_c_kg; all original portions, including failed/returned portions, must be independently identified in the same intake wet-mass state. Zero/unknown denominator or unknown composition/portion is incomplete; never renormalize known portions. Original-to-event-owner rho_j_c_o_h=1 for the documented original retail treatment_event_pool of that portion and 0 for other pools; the complete known event-pool map sums1, and later S/F/T/O changes do not erase actual incurred retail treatment. R_waste_h=sum_j U_direct_j_h+sum_j U_shared_j*sum_c(a_j_c*sum_o(b_j_c_o*rho_j_c_o_h)). Provider quantities already consignment-attributed skip only a_j_c, retaining b and rho; only quantities evidenced already attributed to the exact original/event-owner/pool/version skip those same completed layers. Direct quantities never re-enter U_shared_j. Apply full same-state complete-treatment vector at R_waste_h/D_waste_kg, with the actual original PRE-TREATMENT intake denominator D_waste_kg, then final card R_waste_h/Q once. Preserve every rejection, failed or partial-processing stage with actual stage_ID, state_before_stage, state_after_stage, stage_activity, stage_unit, D_stage and stage_vector; restore normalized stage vectors to raw compatible numerators using their actual D_stage and add disjoint stage-specific atomic extensions by c_complete before completeness, excluding stages already inside any finally used complete-treatment provider. For each such actual stage, R_stage_e=stage_activity/D_stage*stage_vector_e in its original compatible exchange unit; stage_activity and D_stage retain the same evidenced actual stage-activity unit, not wet kg relabelled as hours or jobs. Attribute any shared stage quantity through the same separate source/consignment/original-event-owner equations using independently measured stage_I_j_c_kg and stage_I_j_c_o_kg with all_stage_I_j_kg=sum_all_c stage_I_j_c_kg and all_stage_I_j_c_kg=sum_all_o stage_I_j_c_o_kg for that actual pre-stage carrier/state, not completed-intake U. These complete positive-known stage mass maps apply only to the verified homogeneous same-state stage; unknown source/constituent coverage blocks completeness. Direct measured stage-owner quantities have priority and are removed from its shared source before these maps; provider-completed layers skip only those same evidenced layers. Original stage-event owners remain fixed irrespective of later S/F/T/O. Full-treatment noneligibility never means zero resources. Do not subtract closing stock again, repeat original W, or invent dispatch for confirmed missing. R_bottle, R_board and R_film are respectively this R_waste_h for bottle_waste, board_waste and film_waste. Original bottle portions exported to cleaning/lab are separate actual routes and never retained in bottle intake again. For an evidenced consignment-attributed intake mode replace whole U_shared_j by actual provider_actual_intake_c for that c and retain only remaining b/rho; exact final-owner intake uses actual provider_actual_intake_owner, and other combinations use provider_actual_intake_extent. Remaining portions/denominators are independently measured within that same captured intake extent, not whole-source totals. Never keep whole U_shared_j while dropping a share. Already-attributed partial stages likewise use actual provider_actual_stage_extent in the same unit as D_stage before multiplying only remaining within-extent shares. Original actual record ID/scope/unit/applied layers and remaining records are mandatory; unknown quantity or scope is incomplete. | carrier_ID; consignment_ID; attempt_ID; return_ID; original_ID; state; H_open_kg; B_cond_kg; R_phys_kg; A_added_kg; delta_state_kg; D_phys_kg; Sample_kg; Missing_kg; H_close_observed_kg; D_waste_kg; waste_vector; Q; treatment_attempt_ID; treatment_event_pool; U_intake_source_j; U_direct_j_h; I_j_c_kg; all_I_j_kg; I_j_c_o_kg; all_I_j_c_kg; original_event_owner_map; attribution_level; owner_ID; pool_ID; version; intake_timestamp; intake_state; intake_gross_kg; intake_tare_kg; complete_treatment_evidence_ID; stage_ID; state_before_stage; state_after_stage; stage_activity; stage_unit; D_stage; stage_vector; stage_I_j_c_kg; all_stage_I_j_kg; stage_I_j_c_o_kg; all_stage_I_j_c_kg; stage_direct_owner_quantity; stage_shared_quantity; stage_event_owner_map; provider_actual_intake_c; provider_actual_intake_owner; provider_actual_intake_extent; provider_actual_stage_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | R_waste_h per carrier as attributed pre-treatment wet intake; r_wet; separate physical movement and actual stage resources | jrc-retail-2013 |
| c_complete | all inventory rows | For each identical exchange/property/unit/stage e, keep raw core numerator R_core_e (including failed W_F and electricity once). For each verified disjoint external module z retain either raw R_z_e directly OR normalized z_e times its original D_z, never both. Add only compatible raw numerators with original source/event/object/stage IDs and version deduplication: R_total_e=R_core_e+sum disjoint R_z_e; final_e=R_total_e/Q. Bundled provider source expansion uses its actual original denominator, never a nominal price or bill as factor. Successful S sources join only named GOODS. Unknown modules or any unmatched state/provider/identity remain incomplete; do not sum kg and MJ or already-normalized and raw quantities. Apply b_native mutually exclusive source representations before this aggregation; D_z restoration recovers only an original vector numerator, then observed native activity and remaining allocation determine its actual contribution. | R_core_e; R_z_e; z_e; D_z; source_ID; event_ID; object_ID; stage_ID; version; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | Typed complete RETAIL numerator and one final reference-flow normalization | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Verify original actual object/state/BOM and exact source boundaries, EN/ZH names, type/property/unit/compartment and row-specific unresolved UUID completion; no generic proxy or support-property-as-flow. | Supplier primary lot/BOM, direct official original responses plus receipts, independent object match. |
| dq_coverage | all inventory rows | Every applicable raw protocol covers full source periods/all beneficiaries, failures and late revisions; absence has positive evidence, unknown is incomplete; range evidence is unresolved rather than invented. | Period/source completeness matrix, absence survey and uncertainty/missing-data register. |
| dq_quantity | retail_service; failed_original; bottle_waste; board_waste; film_waste | Keep count Q, source W/I, gross physical events, final custody, held-waste wet mass/state/samples/confirmed missing and signed residual independent; final return/acceptance corrections replace original ledgers. | c_goods/c_waste independent measurement and complete event histories. |
| dq_provider | all inventory rows | Complete contracts require measured original n/D and full resource vectors, actual matching constituents/stage/state and disjoint source-ID deduplication. Undecomposed totals, incomplete assay/cleanup/asset packages and any missing actual resource prevent completeness. | Signed scopes, source inventories, provider denominator/unit audit and c_complete stage ledger. |
| dq_science | quality; retail_service | Actual lot stability and analytical method qualification remain site/provider obligations. PV does not establish total EVOO authenticity or environmental oxygen balance. Additional actual routine QA beyond PV/integrity must have explicit matching whole service or atomic cards before completeness, including its samples/freight/fates; do not exclude it to preserve this route. | Actual plan/recovery/precision/cadence, sample custody, original quality results and independently reviewed completion. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_release | all inventory rows | A complete dataset requires applicability/physical-channel proof, lot/BOM identity, all raw and original source/owner ledgers, Q>0, provider stage compatibility, full-period all-beneficiary allocation, actual routine QC and all mandatory cards/protocols. Candidate, mapping context, parser/schema/fingerprint checks and Chinese alignment establish none of scientific approval, publication, legal compliance or actual site completion. Row-specific unbound UUIDs remain explicitly unverified; bind only to direct official original responses with integrity receipts, public state and exact EN/ZH/type/property-unit/compartment matching, never property UUID as product flow. | ghg-product-2011 |
| v_uncertainty | all inventory rows | Retain calibration, meter map, detection limits, supplier revisions, survey coverage, measurement and model uncertainty, signed residual explanations and missing-data impacts. Do not invent zero, nominal density/fat/water fractions, numerical limits, ranges or emission factors. Seal/ambient storage does not prove zero chemical change. Independently qualify actual lot stability/integrity and any exterior transfers under observed light/time/temperature; unknown completion is explicit. Routine retail QA resources and sacrificial originals are included; separately preplanned method-research purpose and shared-resource allocation are disclosed before measurement, never relabelled to reduce burdens. | castillo-picual; ghg-product-2011 |
| v_projection | all inventory rows | Verify EN/ZH object, direction/type, units, expressions/Inputs/Output, all twelve semicolon-delimited qualifiers, conditions, negations, ownership and exclusions card by card. Parse every actual business field; protocol process_id is one real process and flow_role lists only rows in it. Regenerate structured output normally and require byte-identical second sync. Missing range evidence is disclosed, not filled with a made-up screening range. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Completed attributable RETAIL service inventory, only after actual evidence completion and independent review. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Same actual bounded original-bottle walk-in specialist retail configuration, with c_complete and original late corrections. |
| excluded_use | Whole goods cradle-to-grave footprint, full subclass coverage, wholesale/ecommerce, plant-served store, safety/EVOO authenticity certification, legal compliance or unverified flow binding. |
| required_metadata | All twelve qualifiers; exact typed source/provider D/vectors/versions, original pool Q and S/F/T/O, actual site/time/channel and scope exclusions. |
| required_quality_disclosure | Actual versus unknown field/provider/identity/scientific status, meter and sampling qualification, measured uncertainty, residuals and all incomplete additions. |
| update_trigger | Lot/BOM/harvest, route/channel, serving-plant state, contract/provider scope, asset life, method validity or late acceptance/fate changes; replace affected original histories. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62222 | official_guidance | UN Statistics Division. CPC Version3.0, subclass62222 explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62222 (retrieved 2026-11-01) | Classification inclusion of vegetable oils and preserved/cooked eggs; narrower channel/product applicability, not environmental inventory. |
| castillo-picual | handbook | Castillo de Canena. Primer Día de Cosecha Picual 500ml, official product page and product photograph. https://www.castillodecanena.com/producto/primer-dia-de-cosecha-picual/ (retrieved 2026-11-01) | Primary commercial oil/format, opaque cherry-coloured glass, Picual label/500mL and cool/dark storage; actual lot/BOM, physical store, net weight and quantified LCI remain independent requirements. |
| ghg-product-2011 | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard (2011), chapters6,7,9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service functional unit, attributable-process disclosure and subdivision before justified physical allocation; PCR-specific equations are authored implementation, no whole-standard conformity claim. |
| jrc-retail-2013 | official_guidance | European Commission JRC. Best Environmental Management Practice in the Retail Trade Sector (2013), EUR25998EN; executive summary, sections2.1.6.7 and2.4.6. https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | Retail operational/indirect energy, lighting, logistics and waste coverage; no sector benchmark becomes site quantity or cut-off. |
| ioc-peroxide-2026 | standard | International Olive Council. COI/T.20/Doc.No38, February2026. Determination of the Peroxide Value, sections4,6,7.1,8 and precision annex. https://www.internationaloliveoil.org/wp-content/uploads/2026/03/COI-T.20Doc_No-38_Peroxide_Value_ENG_18032026.pdf (retrieved 2026-11-01) | Fixed visual iodometric quality method, raw sample/blank/titer/portion and controls; does not supply shop PV, oxidation flux, legal limit or complete-provider LCI. |
