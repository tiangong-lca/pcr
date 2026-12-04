---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Specialist-store private-hobby retail of original semi-dry industrial lockstitch head kits


## 1. Scope and Applicability

This candidate methodology covers new genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched OEM direct-drive/control kit, original packed accessories, excluding table/stand, private-household hobby physical specialist retail under the supported b_scope and class_scope rules. Brand/model/OEM-kit_SKU, region/nameplate/electrical and actual lubrication/contained-oil state, head/drive/control/accessory/full packing BOM are g fields, not JUKI/DDL8000AS-MS gates. One frozen actual OEM head-kit original is one service; no table/stand inclusion, no disassembly of an originally complete table machine to pretend head-only, no duplicate original controls. Actual OEM packing/release/instructions and source prove each g; sources don't prove a live outlet or factory box contents. Private natural-person household hobby nonbusiness purchase is mandatory, not own-use alone; all business/sole-trader/paid sewing excluded. No opening/energising/oil fill/testing/sewing/assembly/repair/install. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d |
| classification_refs | CPC 3.0 62288; group 446; 44621 is a non-household sewing-machine context, not a verified SKU customs determination |
| covered_products | new genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched OEM direct-drive/control kit, original packed accessories, excluding table/stand, private-household hobby physical specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate |
| excluded_products | Household/bookbinding/different needle/stitch/lubrication/drive constructions; business/enterprise/sole-trader/paid sewing/resale; other supply boundary/table assembly/used/opened/altered/remote/wholesale/rental/install/trial/repair |
| representative_product | JUKI DDL-8000AS-MS, standard type, medium-weight application, semi-dry; actual kit contents and electrical/oil state require original OEM admission records; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Incremental retail: receive sealed kit, store in dedicated bay, record in-store order and managed card payment, accept at staffed collection handover; include failed/idle resources and actual returns |
| market_state | New and intact manufacturer packing; no unpacking, energizing, filling, testing, sewing or assembly in this route |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Final-use customer collection retail of the defined industrial head kit |
| How much | One final-valid accepted service event |
| How well | All b_scope/dq_kit gates and matched actual custody/payment/acceptance evidence; no claimed sewing performance |
| How long or cycle | One completed receipt/storage/in-store sale/collection cycle in a declared pool/cutoff with subsequent correction history retained |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Private-use collection retail service for one factory-packed semi-dry industrial lockstitch head kit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | kit_SKU; OEM_packing_list_version_hash; model_serial; region_electrical_nameplate; factory_oil_state; seal_contents; final_use_customer; private_non_business_purpose; personal_invoice_payment; single_kit_order; in_store_channel; acceptance_event; original_pool_cutoff; S_F_T_O; native_source_scope |


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | retail_service | Number of items | Item(s) | One complete valid service is 1 Item(s); collect Q independently under b_events/cp_retail, not head kg or gross sales. |
| m_numerators | all inventory rows |  |  | Each card specifies its actual numerator property/unit; all nonreference final amounts divide by Q once. Area-time, physical device-hours, loaded freight, empty distance and wait time are not interchangeable; native D is independently collected. |
| m_mass | discard_head | Mass | kg | Weigh actual complete same-state carriers/portions in cp_residual and actual transport payload separately in cp_logistics; no manufacturer nominal weight or count conversion. |
| m_energy | site_ac | Net calorific value | MJ | Retain raw kWh under c_meter; 1 kWh=3.6 MJ is only an energy-unit conversion, not an emission factor. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual original factory-packed kit at retailer receiving gate; complete supplier/inbound lineage retained for F restoration |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | Narrower head-kit retail service within CPC62288 group446 context; no whole-leaf coverage claim |
| recursive_input_rule | A prior retail service for the same original is not recursive merchandise manufacture. Preserve original W/I, prior resources and transferred responsibility; do not reset at each return/resale. |
| upstream_dataset_requirement | Actual complete source with independent native B/D and stage-resolved vector; supplier gate and F inbound restored once; no product-page LCI |
| disclosure | Kit/source/bay/channel/pool/cutoff/owner scopes, all exclusions and gaps, pending scientific/field/identity reviews |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | retail_service;cp_retail | Incremental physical specialist-store service for new genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel head assemblies with matched OEM direct-drive/control kit, full original manufacturer packing and prospectively frozen actual OEM packing-list g. Brand/model/region are actual parameters, no JUKI/DDL8000AS-MS literal gate. Require complete head/matched drive-controls/accessories/contained-lubrication/electrical nameplate and pack BOM/revision/serial/lot/release; table/stand not part of this original reference and cannot be removed from a full-machine source without actual disaggregated OEM supply. Retailer receives at bay, managed-terminal onsite order/payment/custody and staffed private household handover after identity/seal/packing-list/payment acceptance. Only actual natural-person household/hobby NONBUSINESS purchase with personal invoice/payment/acceptance and corroborated private-use declaration; exclude enterprise/factory/sole-trader business, paid sewing/production/resale even own-use. Physical in-person one-kit retail contract mandatory, final-use alone insufficient. No opening/energising/filling/testing/sewing/assembly/install/repair; preserve all actual failure/idle/reverse source rules. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | juki-canada-model;un-cpc-retail;un-cpc-sewing |
| class_scope | all inventory rows | Reusable class: new genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched OEM direct-drive/control kit, original packed accessories, excluding table/stand, private-household hobby physical specialist retail. Brand/model/OEM-kit_SKU, region/nameplate/electrical and actual lubrication/contained-oil state, head/drive/control/accessory/full packing BOM are g fields, not JUKI/DDL8000AS-MS gates. One frozen actual OEM head-kit original is one service; no table/stand inclusion, no disassembly of an originally complete table machine to pretend head-only, no duplicate original controls. Actual OEM packing/release/instructions and source prove each g; sources don't prove a live outlet or factory box contents. Private natural-person household hobby nonbusiness purchase is mandatory, not own-use alone; all business/sole-trader/paid sewing excluded. No opening/energising/oil fill/testing/sewing/assembly/repair/install. Define homogeneous configuration g before collection by manufacturer/manufacturing site/region, actual model and original supply configuration, construction/material BOM, lot/serial, original packing/seal, instructions revision, electrical or engine nameplate, actual contained-fluid/accessory state, storage and acceptance conditions. Measure actual machine and packed gross mass separately; food recipe, species, density and shelf-life fields are inapplicable. Each pool admits one g; calculate separately by g/source_ID/version. A cross-pool comparison sums actual attributed numerators and divides by the summed positive Q once with the service mix disclosed, never an average machine/source. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-retail; un-cpc-sewing; juki-canada-model |
| b_exclusions | all inventory rows | Exclude household/book sewing machines, incompatible heavy-weight, minute-lubrication, different stitch/needle/drive or specialized shorter-thread constructions (SH/SJ/AB are model labels of the historical example only), used/refurbished or opened packages, table/stand kits, dealer assembly, sewing trials, oil filling, firmware installation, alterations, hire, repair/service sales, customer delivery and onward-resale acquisition. A later qualifying final-use resale of the same still-admissible original remains possible with its complete lineage; acquisition for onward resale itself is not this retail output. Merchandise manufacture and normal original inbound of successful/continuing goods are outside the incremental service, except the original F responsibility restoration in b_origins. Customer travel after the handover and independently arranged buyer transport are outside; retailer-responsible return/transfer legs remain included. Exclude staff personal commuting, personal food and private electronic-device charging. The bounded route supplies no refreshments, paper receipts, added wrapping or powered demonstration; absence must be proven for each actual period, not guessed. | un-cpc-sewing |
| b_resources | cp_support;cp_logistics;cp_residual | Include the bay and shared premises, dedicated independently sourced shelving/counter/hand truck/scale/survey/timekeeping assets, metrology/calibration/reference resources, staff activity ownership, bay AC, complete HVAC, managed payment/order terminal, cleaning, sanitation, retailer freight and residual fates. These are not cost proxies. The route requires the specified independent-asset and bounded-service source contracts, not an already acquired supplier. A different actual resource, condition or uncontained stage blocks completeness until it is represented by a specific reviewed bilingual card/source before use. No implicit no-HVAC/combustion/refrigerant claim is made: the complete HVAC source must cover all actually used technologies and actual releases. |  |
| b_origins | failed_head;cp_retail | Freeze original package_ID at the first supplier/retail receiving pair and partition each unique original at a versioned cutoff into S=final-valid retail accepted, F=retailer-responsible finally forfeited/lost/condemned, T=continuing intact stock/return/transfer with explicit next responsible owner, O=proved outside retailer original responsibility. The states are exclusive: first O only for proved never-assumed original responsibility; among retailer-responsible originals S has an extant valid final sale, F has irrevocable retailer loss/condemnation with no such sale, and T is every other continuing original with a named responsible holder. S+F+T+O equals independently counted originals, not cash receipts. Ordinary S merchandise W/I remains in its separately linked product dataset. F restores W at the fixed original supplier release gate plus its actual original inbound I exactly once, including original package and included components. A supplier return is T until the actual responsibility transfer is evidenced; a refund is not a physical return or proof of F. Later acceptance, return, source correction or fate change replaces all original numerator/Q/owner/source versions including old datasets, rather than starting a clean cohort. Missing goods do not become an emission or automatic waste credit. |  |
| b_events | cp_retail;cp_residual | Q is the independent sum of unique final-valid accepted collection events in one explicitly bounded attribution pool, net of invalidated original acceptances. Log physical outbound/returns, financial reversals, no-movement status corrections, refusal, failed payment, repeat visit/service, loss and internal transfer as distinct event types linked to original event/package. Only a new complete real retail service with actual custody handover and all gates can add one; status repair cannot. A prior acceptance is invalidated only by proved absence/error of its actual qualifying handover or by independently verified complete rescission of the original sale/acceptance, even before any physical movement; remove that original S/Q and retain all resources. Keep the actual current holder, custody and title as a named pending T/responsibility record without inventing a physical return or condemnation. Contract validity and physical custody are separate ledgers. A price adjustment/partial refund leaving the original accepted contract valid, a temporary custody movement without sale rescission, a repeat visit or a status correction does not by itself add/remove Q. Later evidence of business/remote/misclassified procurement invalidates that original scope claim and propagates all original resources/owner/source history to the correct responsibility record; it is not fabricated F or a fresh cohort. Failed payment before a qualifying actual handover is not an accepted event. Keep pending disputed acceptance explicitly unvalidated until actual title/custody/acceptance evidence settles that same original event; never substitute a new event ID. Q=0 leaves all actual activity/source histories retained and the pool unnormalizable. Do not reallocate failed/idle resources away to hide zero output. |  |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Original responsibility and accepted retail | required | defined route | foreground | per reference flow |
| support | Retail premises and bounded operating support | required | defined route | foreground | per reference flow |
| logistics | Dedicated retailer-responsible road logistics | required | defined route | foreground | per reference flow |
| residual | Whole discarded-head custody and treatment | required | defined route | foreground | per reference flow |


### Process: Original responsibility and accepted retail (`retail`)

#### Inputs

##### Product flows

###### Forfeited factory-packed semi-dry industrial lockstitch head assembly at original retail receiving gate (`failed_head`)

Original F units only; restore complete original supplier source W and independently measured original inbound I using c_origin. Neither custody movement nor a failed payment creates another original.

- Selected flow: Forfeited factory-packed semi-dry industrial lockstitch head assembly at original retail receiving gate
- Flow property / unit: Count / Item(s)
- Amount rule: N_F / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retail`
- Sources: juki-canada-model

#### Outputs

##### Product flows

###### Private-use collection retail service for one factory-packed semi-dry industrial lockstitch head kit (`retail_service`)

One final-valid collection event defined in boundary b_scope and cp_retail; this is a service, not manufacture of a sewing machine.

- Selected flow: Private-use collection retail service for one factory-packed semi-dry industrial lockstitch head kit
- Flow property / unit: Count / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_retail`
- Sources: un-cpc-retail


### Process: Retail premises and bounded operating support (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`site_ac`)

Point-of-use purchased AC for bay and fixed-share common-area lighting/equipment and directly operated assets, excluding exact same metered stages already in an asset or service source once under c_meter; no grid mix or provider identity is inferred.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * E_site_kWh / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Retail building (`asset_building`)

Complete independently sourced asset instances; A_building=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses surveyed net internal floor m2*h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Retail building
- Flow property / unit: Count / Item(s)
- Amount rule: A_building / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Industrial-machine storage shelving (`asset_shelving`)

Complete independently sourced asset instances; A_shelving=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses sum of surveyed net shelf-level areas m2*h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Industrial-machine storage shelving
- Flow property / unit: Count / Item(s)
- Amount rule: A_shelving / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Retail handover counter (`asset_counter`)

Complete independently sourced asset instances; A_counter=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses physical dedicated-counter h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Retail handover counter
- Flow property / unit: Count / Item(s)
- Amount rule: A_counter / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Manual platform hand truck (`asset_truck`)

Complete independently sourced asset instances; A_truck=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses physical dedicated-truck h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Manual platform hand truck
- Flow property / unit: Count / Item(s)
- Amount rule: A_truck / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Platform weighing scale (`asset_scale`)

Complete independently sourced asset instances; A_scale=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses physical dedicated-scale h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Platform weighing scale
- Flow property / unit: Count / Item(s)
- Amount rule: A_scale / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Laser distance meter (`asset_survey`)

Complete independently sourced asset instances; A_survey=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses physical dedicated-survey-device h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Laser distance meter
- Flow property / unit: Count / Item(s)
- Amount rule: A_survey / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Retail timekeeping device (`asset_clock`)

Complete independently sourced asset instances; A_clock=sum_a f_a, and the burden is sum_a f_a*V_a. Exposure uses physical dedicated-clock h; c_asset applies to each actual instance, never one representative mass/source.

- Selected flow: Retail timekeeping device
- Flow property / unit: Count / Item(s)
- Amount rule: A_clock / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Managed dedicated retail payment-terminal availability service (`managed_pos`)

One bounded reserved physical-terminal-hour service includes order records, payment authorization/settlement attempts including failures, digital receipt, local terminal/modem power, terminal assets, gateway/data/telecom stages and their maintenance/fates. It excludes the retail premises, other bay devices and staff. No separate software license or transaction-count multiplier.

- Selected flow: Managed dedicated retail payment-terminal availability service
- Flow property / unit: Time / h
- Amount rule: H_pos / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Retail-zone space-conditioning service (`hvac`)

A complete actual HVAC source per measured conditioned-zone area-hour includes plant, fuels/electricity, refrigerant inventory and species-specific releases, maintenance and terminal stages. Native scope must expose these stages; unknown releases are incomplete, not zero. Retail building and bay lighting are excluded from this service.

- Selected flow: Retail-zone space-conditioning service
- Flow property / unit: Area*time / m2*h
- Amount rule: Z_hvac / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Completed retail-floor cleaning service (`clean_complete`)

One actual completed cleaning pass over measured net floor area, with independently measured complete provider source including personnel support, equipment, chemicals, water, power, collection/transport and treatment of its own cloths/effluent/residues. No duplicate direct cleaning exchanges.

- Selected flow: Completed retail-floor cleaning service
- Flow property / unit: Area / m2
- Amount rule: C_clean / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Dedicated incomplete retail-floor cleaning execution service (`clean_partial`)

Actually consumed dedicated preparation/execution/interruption hours before a complete area-qualified pass. Preserve actual materials/assets/waste and metrology within its stage source; later completion replaces this source history under c_service.

- Selected flow: Dedicated incomplete retail-floor cleaning execution service
- Flow property / unit: Time / h
- Amount rule: H_clean_partial / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:

###### Retail toilet and handwashing availability service (`sanitary`)

Actual reserved cubicle-hours including occupied, unused and interrupted-but-consuming capacity, toilet/handwash water, soap, tissue, power, fixtures, cleaning, wastewater/residue treatment and their transport. Source/person ownership is fixed in a_sanitary; this is not employee wages or food.

- Selected flow: Retail toilet and handwashing availability service
- Flow property / unit: Time / h
- Amount rule: H_sanitary / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources:


### Process: Dedicated retailer-responsible road logistics (`logistics`)

#### Inputs

##### Product flows

###### Loaded road freight service (`loaded_freight`)

Actual retailer-responsible loaded legs only; c_freight uses segment payload mass and distance. Original inbound restored in failed_head is excluded here.

- Selected flow: Loaded road freight service
- Flow property / unit: Mass*distance / t*km
- Amount rule: T_loaded / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources:

###### Empty road-vehicle repositioning service (`empty_freight`)

Actual linked empty movement, with independent native complete empty-vehicle source per vehicle-km. It is not t*km.

- Selected flow: Empty road-vehicle repositioning service
- Flow property / unit: Distance / km
- Amount rule: K_empty / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources:

###### Stationary road-vehicle waiting service (`idle_freight`)

Actual consuming stationary vehicle-time assigned to original requests, including failed and empty jobs. Native idle source excludes moving stages.

- Selected flow: Stationary road-vehicle waiting service
- Flow property / unit: Time / h
- Amount rule: H_idle / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources:


### Process: Whole discarded-head custody and treatment (`residual`)

#### Inputs

##### Product flows

###### Completed recovery treatment of discarded semi-dry industrial lockstitch head package (`complete_head_treatment`)

Product service at actual final-completion gate, referenced to unique original pre-treatment kg. Receiver intake alone does not establish completion. This source includes receiver preparation, processing and subsequent terminal fates, but excludes c_freight physical legs.

- Selected flow: Completed recovery treatment of discarded semi-dry industrial lockstitch head package
- Flow property / unit: Mass / kg
- Amount rule: U_head / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Dedicated incomplete discarded-head treatment service (`partial_head_treatment`)

Actual dedicated receiving preparation, waiting, interruption or incomplete processing with its own metered native source; retain activity even if U_head=0. On verified completion replace prior history, never add the same executed stage twice.

- Selected flow: Dedicated incomplete discarded-head treatment service
- Flow property / unit: Time / h
- Amount rule: H_head_partial / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

#### Outputs

##### Waste flows

###### Discarded complete semi-dry industrial lockstitch head package (`discard_head`)

Physical dispatch mass of the actual whole head, included OEM contents and its actual box as one receiver-accepted carrier; do not add steel, oil or electronics contained in this same carrier again. Dispatch is independent of completed treatment U_head.

- Selected flow: Discarded complete semi-dry industrial lockstitch head package
- Flow property / unit: Mass / kg
- Amount rule: D_head / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_priority | all inventory rows | Direct dedicated physical subdivision precedes sharing. This route uses one dedicated head-retail bay: counter, truck, scale, survey device and clock are reserved solely to this pool throughout each documented assignment interval, including closed/idle/failed activity. No sale-stock machine is an operational/display asset. Original before/after assignments remain in the full lifetime ledger; a concurrent other-use interval is ineligible until physically subdivided with the stated driver. Never substitute sales/revenue or final Q as an upstream source denominator. |  |
| a_space | asset_building;asset_shelving;hvac;cp_support | For building use net surveyed internal-floor polygons, subtracting holes and partitioning the entire actual building/tenant floor-time among named owners including circulation, vacant reserved and idle areas; the bay receives its documented net floor plus circulation in proportion to all reserved net merchandising floor in that interval. For shelving union polygons and subtract holes WITHIN each shelf_level_ID, then sum distinct net level areas even with XY overlap; assign actual reserved support polygons to originals/pools including empty reserved area. HVAC uses actual uniform-condition zone floor-time; directly measure different-condition zones and refuse an unsupported common-zone allocation. All-owner e and expected total L use the identical object/area/level set; no missing-area renormalization. |  |
| a_services | managed_pos;hvac;clean_complete;clean_partial;sanitary | Each bounded service requires its actual named source_ID, native unit, independent native total D, actual delivered/consumed whole native source extent B across all beneficiaries and complete environmental vector V_native. Restore V=B/D*V_native before the target fraction r; the card attributable numerator is B*r and its environmental vector is (B/D*V_native)*r, with r applied only once; sum distinct sources, never fees. Native D is measured independently of target B/Q and includes failed/idle/consumed interruption stages in its stated common unit. For managed_pos native B is actual reserved physical terminal h over the complete source scope, with attempted/failed/settled/no-execution events retained in the same source. HVAC B is actual zoned m2*h; completed cleaning B is independently measured completed-pass m2; incomplete cleaning B is dedicated actually consumed h. Exact stage register proves assets, power, telecom, metrology, transport, maintenance and fates contained or excluded once. An unverified complete-service claim fails completeness. A correction replaces contained-stage V inside the original native numerator and propagates through unchanged independently measured D and old owners/Q; D changes only on independent metrology correction. |  |
| a_service_drivers | managed_pos;hvac;clean_complete;clean_partial;sanitary | Fix each source target fraction r from independent whole-source B and measured all-owner quantities in the SAME unit: managed_pos r=target reserved terminal h/B_terminal_h; HVAC r=target conditioned uniform-zone m2*h/B_zone_m2h; complete cleaning r=target completed-pass net m2/B_pass_m2. These B variables are the measured whole delivered native extents in a_services, not Q or the target numerator. Dedicated incomplete cleaning r=1 only with complete exclusive actual stage/clock proof. Sanitary r equals target attributed occupied plus unused/consuming cubicle h from a_sanitary divided by independently measured B_cubicle_h. Preserve all owners, failed/idle capacity and source versions; sum owner numerators equals each independently measured B, missing/nonpositive denominator is incomplete. The card activity B*r and the source vector (B/D*V_native)*r are the same one allocation, not two multipliers. |  |
| a_sanitary | sanitary;cp_support | Sanitary native D is actual whole reserved physical cubicle h. Direct identified occupied intervals belong to actual accessor person_ID; staff access must match that person and original shift_ID, while customers/visitors have their own entry/exit presence records. Share unused/consuming interruption cubicle h over all eligible actual on-premises person-h for the same access zone/interval, retaining staff, customer and visitor owners. Each person_h is sum of disjoint actual presence intervals (exit-entry)/3600; each staff task_h uses (task_end-task_start)/3600 inside that exact person/shift timeline, with all tasks/idle closing the one clock. Staff target share comes from independently clocked task/pool person-time; nonstaff target share comes from actual original visit/request, never borrowed staff shifts. The entire one-person timeline is partitioned once, including failed/idle duty. Positive service with missing/nonpositive common person-h denominator is incomplete, not assigned to remaining people. Personal food and wages are not environmental flows. |  |
| a_fates | discard_head;complete_head_treatment;partial_head_treatment;cp_residual | Waste carrier ownership, original W/I responsibility and treatment-request ownership are distinct ledgers. One whole head package is weighed in its actual dispatch state; do not invent a count-to-mass conversion. Shared carrier components use independently weighed same-state portions with unique portion_ID; common components are assigned by those actual kg once. This bounded disposal route admits only a complete original head package at dispatch and a complete still-unprocessed head package on any actual physical return; partial processing stays at the receiver until its full matched fate. Weigh each return independently, do not assume unchanged mass. A subset/fragment return or local disassembly is outside this carrier identity and blocks completeness until a reviewed specific carrier method/card exists, not a silent fraction of this whole-package row. The D output records custody movement only; its same processing source belongs to complete_head_treatment/partial_head_treatment and is not attached to D again. No avoided-production, recycling or resale credit is automatic. Treatment metrology and all actual waste-holder/source history survive transfer and later corrections. |  |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | retail_service;failed_head | versioned_original_and_acceptance_ledger | ledger_ID;record_ID;package_ID;event_ID;parent_event_ID;pool_ID;version;cutoff;g;manufacturer;manufacturing_site;original_supply_configuration;instruction_revision;drive_controls_BOM;table_stand_exclusion_evidence;kit_SKU;packing_list_hash;region;nameplate;model;serial;oil_state;seal;contents;provider;customer_final_use;private_use_declaration;personal_invoice;single_kit_order;in_person_contract;business_purchase_screen;event_type;custody_gate;time;acceptance_status;contract_ID;contract_validity;rescission_evidence;rescission_time;actual_title_holder;actual_custody_holder;original_owner;S;F;T;O;Q;N_F;W_source_ID;B_W;D_W;V_W;I_source_ID;B_I;D_I;V_I;m0_j;d_s;original_inbound_empty_km;original_inbound_idle_h;native_loaded_D;native_empty_D;native_idle_D;native_loaded_V;native_empty_V;native_idle_V | At every first supplier release/retail receipt, independently reconcile original OEM kit_SKU/packing list and regional nameplate against the actual sealed box/serial chain. Supplier original documents must define whether the panel/control box/cables are internal or separate, and the actual included original accessories and factory oil state; no inference from photographs or family USB claims. Freeze one kit configuration; mismatches/quarantine/refusals are not Q. Record independent actual contract validity/complete-rescission evidence and its effective time separately from physical handover/return; do not wait for a physical return to invalidate a completely rescinded sale. Record in-store order/payment and actual handover acceptance; remote web/telephone contracted sales are outside. Admission requires an actual in-person contract at a physical specialist sewing-machine store for one kit per retail order, the named natural-person customer and personal invoice/payment/acceptance record, and a signed private household/hobby non-business-use declaration corroborated by the actual transaction records. Exclude every enterprise/factory/sole-trader business procurement, commissioned or paid sewing/production use, business reimbursement/purchase order or onward resale even if the purchaser will operate the machine itself; unknown customer/purpose/channel is unvalidated, not presumed private retail. Remote contracting, business/bulk supply and showroom-only wholesale contracts are excluded. Industrial machine design is not reclassified as a household model merely because the customer uses it privately. Count originals by independently witnessed receiving/stock/treatment evidence; payment exports do not define Q. Keep every return/reversal/status/failed/repeat/transfer event and correction with prior version. Source coordinator obtains complete native W/I records, original inbound calibrated same-state gross kg and actual loaded/empty/idle records with independent source D as fixed in c_origin, and proves stage inclusion at fixed original supplier/receiving gates; Q/N_F/S/F/T/O are derived versioned summaries from this original event ledger, not extra independent readings; field identities/providers and quantities remain to collect. | Item(s) | every original and every event; cutoff reconciliation | complete pool including before/after-cutoff correction history | supplier release to staffed bay handover; linked next owner and F original | per reference flow | actual OEM packing list/version, genuine serial/nameplate/seal photos, independent custody/stock/acceptance and payment reconciliation, all original source B/D and owner versions |
| cp_support | support | site_ac;asset_building;asset_shelving;asset_counter;asset_truck;asset_scale;asset_survey;asset_clock;managed_pos;hvac;clean_complete;clean_partial;sanitary | linked_meter_asset_service_and_person_views | ledger_ID;record_ID;pool_ID;version;owner_ID;asset_ID;row_ID;BOM_source_ID;source_ID;stage_ID;native_unit;B;D;V_native;B_terminal_h;B_zone_m2h;B_pass_m2;B_cubicle_h;target_terminal_h;target_zone_m2h;target_pass_m2;target_cubicle_h;start_i;end_i;owned_area_i;owned_device_share_i;L_a;E_a;V_a;shelf_level_ID;polygon;hole;meter_ID;segment_ID;read_start_kWh;read_end_kWh;correction_kWh;reset_end;replacement_start;contained_stage_ID;service_ID;H_pos;Z_hvac;C_clean;H_clean_partial;H_sanitary;person_ID;shift_ID;visit_ID;accessor_ID;entry;exit;task_start;task_end;calibration_ID;uncertainty;gap;responsible_source | The retail facilities manager maintains immutable original ledger_ID/record_ID and assigns each asset_ID to its genuine row/BOM/source, each same physical meter/clock/person event once. Derived views only reuse that linked original; distinct service/source/calibration records retain provenance. Survey all floor and each rack level; record actual polygon/holes and assignment areas. Log every asset assignment and closed/idle period endpoints using the actual calibrated time source, and record expected-L evidence plus complete cumulative owner history. Obtain asset full native sources including actual reference weights, calibration services and their energy/assets/transport/fates; calibration instruments are not free. Site metrologist reads actual kWh same-meter segments at study and every reset/replacement boundary and source-stage endpoints, with applicable calibration/uncertainty/gaps; not nameplate power times guessed hours. H_pos/Z_hvac/C_clean/H_clean_partial/H_sanitary are c_service derived summaries linked to actual original intervals/areas and B, not additional raw observations. For each service gather actual contract, stage register, independent native B/D and complete V, actual reserved/conditioned/cleaned/consumed hours or areas, all-beneficiary boundaries and interruption records. Staff task/shift and each actual customer/visitor entry/exit/access identify original owners. Manager/landlord/service providers supply the complete covered period, shared zones, standby and closed hours; unsupported absence or covered-stage separation is incomplete. | row card units; raw clocks s; geometry m2; meter kWh | each meter segment, survey change, assignment, service stage and person event | continuous original clock coverage over pool and whole asset history; service native period separately recorded | actual bay, complete building/rack object, all native service beneficiaries and access zones | per reference flow | calibrated scale/survey/clock/meter records, actual instrument/source energy state, native-source stage contracts and all-owner closure, observed gaps and signed revisions |
| cp_logistics | logistics | loaded_freight;empty_freight;idle_freight | dedicated_original_job_and_carrier_stage_ledger | ledger_ID;record_ID;job_ID;request_ID;original_package_ID;carrier_ID;portion_ID;owner_ID;pool_ID;original_Q;version;stage_ID;gate_from;gate_to;vehicle_ID;gross_payload_kg;m_s;d_s;distance_start;distance_end;start_i;end_i;K_empty;H_idle;source_ID;native_unit;B;D;V_native;included_original_I;calibration_ID;gap | For every actual retailer-responsible dedicated road leg, logistics custodian records original request/package/portion and gates, measures actual full gross payload with calibrated scale/traceable same-state weighing, actual segment distance with qualified vehicle/GNSS record and actual stationary boundaries with qualified clock. Keep loaded, linked empty and consuming wait stages distinct including refusals/returns/no-load jobs. Prove no other-owner load in this bounded route; record all actual load and original linked requesting owners. Provider supplies complete actual source by native moving-loaded/empty/idle unit, independently measured total D and B with original stage IDs, including source vehicle/metrology resources. Cross-reference exact same waste dispatch/return physical event ledger_ID/record_ID in cp_residual, rather than remeasuring it as another event; separate freight, receiver/source and original inbound records keep their own provenance. Unknown route/source or shared payload blocks completeness. | t*km;km;h; actual raw kg and s | each actual leg, load change and stationary boundary | all pool jobs including original historical-owner corrections | retailer responsibility gates only; exact original-I exclusion | per reference flow | weighing/calibration, distance/clock uncertainty and gaps, original requests and stage source B/D/V, no shared-load proof |
| cp_residual | residual | discard_head;complete_head_treatment;partial_head_treatment | original_portion_custody_and_treatment_stage_views | ledger_ID;record_ID;carrier_ID;portion_ID;parent_portion_ID;original_package_ID;owner_ID;request_ID;original_pool;original_Q;source_version;material_state;composition;included_contents;open;generated;physical_returns;independently_measured_same_retained_portion_state_change;dispatched;confirmed_missing;observed;D_head;R_head;U_head;H_head_partial;dispatch_time;return_time;intake_time;complete_time;stage_ID;start_i;end_i;meter_ID;native_source_ID;B_U;D_U;V_U;B_H;D_H;V_H;calibration_ID;uncertainty;gap;downstream_fate | Waste custodian independently weighs actual whole packages/portions at generation, each dispatch/return and stock cutoff with calibrated scale, actual state/composition and OEM contents; independently measures same retained-portion state changes without stock-residual inference. Preserve gross physical movements. The same physical dispatch/return is the same immutable original ledger_ID/record_ID viewed by cp_logistics; receiver intake, actual service completion and metered sources are distinct records. Receiver must supply actual unique portion lineage and final downstream complete fate, independently measured all-native completed kg and source V, and all directly dedicated preparation/active/wait/interruption stage clocks/resources/native B/D/V including partial/no-completion periods. Record every stage boundary, ownership and metrology gap; missing interval/resource/lineage blocks completion rather than interpolation/zero. Use c_residual to reconcile held stock and restore actual full/partial source vectors; a receipt is not treatment evidence. | kg;h; raw clock s | every portion, gross movement, source stage and independently observed cutoff | pool plus historical held stock and all later completion/correction descendants | bay holder through actual receiver final terminal fate; linked original owners | per reference flow | weighing/calibration/state assay as applicable, receiver actual final fate and native source records, dedicated clock/energy and stage inclusion, independent observed stock |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | all inventory rows | For every nonreference row use its independently collected attributable numerator in the card expression divided by Q exactly once. The output retail_service is 1 Item(s) by method definition, not a collected total. Numerators have each card unit before division. Conditional proven absence permits zero, unknown does not; preserve all source/owner/pool/version and signed corrections. | Q;cp_retail;cp_support;cp_logistics;cp_residual | per-reference exchange amounts |  |
| c_origin | failed_head | N_F counts unique original F packages, not dispatches. W uses Count/Item(s) at the fixed original supplier-release gate: D_W is independently measured all conforming complete same-SKU packages in the actual native production source, B_W is 1 Item(s) independently matched to this original F package and source; alternatively group unique F counts by identical g/source_ID/version and restore that group once, never repeat the group count per original, and W=B_W/D_W*V_W. Never set D_W to target Q. Original inbound I is dedicated road consignment from that supplier gate to first retail receipt: freeze independently measured same-state original gross receiving kg m0_j for every original j including box/OEM contents. For each loaded segment assign original j its actual (m0_j/1000)*d_s t*km; assign actual linked empty km and stationary consuming h using r_j=m0_j/sum_all_originals m0_j in that consignment. B_I, D_I and V_I denote each named loaded/empty/idle stage actual original activity, independently measured native denominator and complete vector in that same native unit; I=sum_stages B_I/D_I*V_I. Sum original j stage amounts divided by independently measured native loaded-t*km, empty-km and idle-h D times their complete native vectors. No shared other-owner payload is admitted. Restore only F originals W+I in failed_head at original receiving gate, once; do not charge this I in logistics. If W demonstrably contains the exact original I stage, retain that one proven included stage and omit its separate addition. Retain actual original source/consignment/owner/pool/version and all S/F/T/O original fractions, never use later waste kg or a stock residual as m0_j. | N_F;Q;B_W;D_W;V_W;m0_j;d_s;B_I;D_I;V_I;cp_retail | N_F/Q and sum of original (W+I)/Q |  |
| c_meter | site_ac | For each actual same-instrument no-reset segment, E_segment=read_end_kWh-read_start_kWh+correction_kWh; correction_kWh is signed true-minus-indicated once from applicable calibration. Split observed reset/replacement boundaries, use actual old end/new start; no cross-meter subtraction or second reset correction. For a parent subtract only proved included submeter segment values once. Directly subdivide bay circuits; shared uncontained common-area lighting/equipment circuit segments use the measured all-owner net-floor-time fractions of a_space, including vacant/idle areas. Sum these attributable segments after excluding exactly proved same contained asset-or-service stages to E_site_kWh. A mixed circuit without proven complete stage metrology is incomplete, not allocated by sales. A disjoint meter is not subtracted. Convert MJ=3.6*E_site_kWh once. Unknown calibration, coverage or included-stage power is incomplete. | read_end_kWh;read_start_kWh;correction_kWh;cp_support | E_site_kWh and site_ac MJ |  |
| c_asset | asset_building;asset_shelving;asset_counter;asset_truck;asset_scale;asset_survey;asset_clock | For each instance a and disjoint interval i, duration_i=end_i-start_i in seconds and h_i=duration_i/3600. e_a=sum_i h_i*owned_area_i for building/shelving, or sum_i h_i*owned_device_share_i for dedicated devices; owned_device_share_i is 1 for documented assignment and 0 outside, with complete owner clock closure. f_a=e_a/L_a with independently evidenced expected total L_a in the SAME original unit/object scope, L_a>=actual cumulative E_a and sum_all_owners_periods f_a<=1. A_class=sum_a f_a; burden=sum_a f_a*V_a for actual complete asset source V_a: BOM/manufacture, installation, actual repairs/parts including power packs and replacement batteries/calibration/reference resources and their transport, terminal source once, excluding direct operation already in site_ac or services. Expected life/source changes replace all original histories and old Q; retirement uses final actual total E_a to replace L_a, conserving all owners. Unassigned residual remains incomplete and never lands on the last user. Terminal source uses this same lifetime responsibility once, not another manufacture fraction. | end_i;start_i;owned_area_i;owned_device_share_i;L_a;E_a;V_a;cp_support | A_class and sum_a f_a*V_a |  |
| c_service | managed_pos;hvac;clean_complete;clean_partial;sanitary | Apply a_services to each independently measured source then its fixed target share. H_pos=sum actual assigned terminal h; Z_hvac=sum actual bay conditioned m2*h; C_clean=sum measured completed pass m2 attributable to bay; H_clean_partial=sum dedicated actual incomplete stage h; H_sanitary=sum attributed actual reserved cubicle h under a_sanitary. Distinct source/stage/clock records have their own provenance. A completed cleaning pass replaces all prior partial stage histories for its original event with the complete B/D*V_native source including those executed stages; reverse old partial vector and quantities in old owners/pools/Q, never add on top. Unused booked future hours are not executed hours; consuming unavailable/idle hours remain actual. | B;D;V_native;H_pos;Z_hvac;C_clean;H_clean_partial;H_sanitary;cp_support | service card numerators and complete attributable vectors |  |
| c_freight | loaded_freight;empty_freight;idle_freight | Use dedicated retailer-responsible road jobs, including actual supplier returns, transfers, refusals and waste-carrier legs. Native sources distinguish loaded t*km, empty vehicle km and stationary consuming h, and exclude each other by original-stage ID. On loaded segment s measure all consignments actual same-state gross payload kg m_s and distance d_s; T_loaded=sum_s (m_s/1000)*d_s assigned directly to this dedicated job. For an empty return/repositioning leg preserve K_empty=sum measured actual km to the originating job; H_idle=sum measured stationary seconds/3600 to that same job including failed/no-load jobs. No shared other-owner payload is admitted in this bounded method; actual sharing blocks completeness. Original inbound I belongs only to c_origin when F, not these numerators. Restore each complete native source with independently measured B/D*V_native including its vehicle, energy, maintenance, metrology and terminal stages; never derive native D from target payload alone. Buyer-appointed posthandover travel is excluded, retailer-responsible legs are not. | m_s;d_s;K_empty;H_idle;B;D;V_native;cp_logistics | T_loaded;K_empty;H_idle |  |
| c_residual | discard_head;complete_head_treatment;partial_head_treatment | Measure gross physical outgoing D_head, gross returned carrier kg, receiver intake R_head and unique original pre-treatment portions finally fully treated U_head independently. They are not equal by definition; D_head=0 can coexist with U_head>0 from historical stock. Retain each portion original_Q/owner/source version. Held predicted close=open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing; observed close is independent; residual=observed-predicted, positive unexplained excess and negative unexplained shortage. A residual does not create an emission/transfer. Full completed service restores B_U/D_U*V_U with B_U actual unique matched completed pre-treatment kg and D_U independently measured all completed native kg; do not apply dispatch/intake fraction again. Before completion use directly dedicated stages: record every preparation/active/wait/interruption interval boundaries and metered resources/source, H_head_partial=sum interval seconds/3600; native partial D is independent actual dedicated stage h with full source B_H/D_H*V_H, including consumed pre-intake/nonprocessing resources when U_head=0. No mass-time integration or assumed missing intervals. At eventual verified complete fate, replace prior partial history with full source including those executed stages and reverse old partial owner/pool/Q quantities/vector. Stage register fixes physical legs to c_freight, receiver preparation/interruption/wait/final processing/subsequent terminal stages to exactly one partial/full version; no transport or stage double charge. Missing lineage/clock/receiver downstream fate is incomplete. | D_head;R_head;U_head;H_head_partial;open;generated;physical_returns;independently_measured_same_retained_portion_state_change;dispatched;confirmed_missing;observed;B_U;D_U;V_U;B_H;D_H;V_H;cp_residual | D_head;U_head;H_head_partial and conserved fate/source histories |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Each unbound row needs a direct official flow read before binding: exact object/state, Product/Waste role, property/unit, provider boundary and receiving medium if elementary. Count/property support does not bind a kit/service. AC uses the official provider/voltage-unspecified point-of-use Product identity on 1 MJ NCV basis; actual supplier/grid factor is separate. Never replace a full head/asset/carrier by its principal material. | Official direct-read record with status, exact names, type, reference chain and integrity evidence; actual physical specification |
| dq_kit | retail_service;failed_head | Require the actual personal/private non-business in-store one-kit admission in cp_retail before counting Q; lack or conflict of this evidence is unvalidated, not automatically retail. Admit only one frozen actual OEM kit_SKU/configuration and regional electrical nameplate per pool; verify standard-type, medium-weight, semi-dry, single-needle lockstitch construction and matched original direct-drive controls against the actual OEM model documents; AS-MS is an example name, never an admission string. Require actual OEM original packing list specifying head/inbuilt drive and the matched control panel, control box and connection/accessory components required by that SKU, whether internal or separate, plus factory oil state, seal and complete quantities. Original manufacturer documents, not family marketing or a retailer assertion, establish that configuration. Wrong region, mixed controls, missing parts, opened seal or unproved original factory packing cannot enter Q; retain resources and resolve responsibility as S/F/T/O. Nominal manufacturer speed/power/lubrication statements are not measured site consumption, net mass, oil quantity or acceptance limits. | Actual OEM packing list/version/hash, lot/serial/nameplate/seal and reception checklist |
| dq_sources | cp_support;cp_logistics;cp_residual | A service or asset is usable only with actual bounded stage-resolved native source, independently measured native D and full source environmental vector, including all applicable energy, assets, maintenance, instruments/calibration/reference materials, releases and fates. Fix actual source energy state and owner for calibration/reference/timekeeping; contained parent resources are proved once, not environmentally free. Uncertain species, incomplete instruments or unmatched service boundaries stay incomplete; do not invent a qualified contract/provider, numeric tolerance, sampling cadence or legal limit. | Actual primary source records, scope/stage audit, instrument/source calibration and uncertainty; provider and verifier responsibility |
| dq_measure | cp_support;cp_logistics;cp_residual | Each actual instrument requires ID, applicable calibration/traceability, scale range/resolution, uncertainty and time/state coverage; gaps invalidate the dependent quantity until actually resolved. Correct readings once on their own unit/state basis. Actual complete carrier kg is measured, not inferred from model number/count or a stock residual. No temperature/humidity logger is used to infer continuous acceptance or compliance here. A required actual state assay must be appropriate to that actual quantity/state and specified before data use; unresolved identity/state makes the row incomplete. | Actual calibration certificate and original observations, gaps, assay/state evidence where applicable |
| dq_absence | all inventory rows | For each excluded actual activity and each conditional row record occurrence/absence evidence for the entire relevant period, physical area, landlord/shared/temporary/standby/closed-hours scope. A no-occurrence record is distinct from missing data. Source-contained flows remain visible in stage registry even when no separate direct row is charged. Do not remove actual failed/empty/idle activity or assume unknown supplier, receiver, refrigerant, power or fate is zero. | Signed accountable manager/landlord/provider activity and stage register with independent supporting records |
| dq_bilingual | all inventory rows | Before scientific use compare full English/Chinese scope, exact card identity/unit/direction/type, qualifier AND conditions, formulas and denominators, raw fields and rule obligations/negations. Generated structured source/parsed arrays must preserve every protocol and normative rule. Aligned translation and atomic/localized markers report this content audit, not scientific approval, field validation or publication. | Bilingual source/parsed content comparison and unresolved-condition disclosure |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_accept | retail_service;cp_retail | Reject a claimed complete dataset if actual OEM kit identity/contents/electrical/oil/seal gates, actual specialist-store in-person private non-business natural-person channel and corroborated purpose evidence, independent actual contract validity/complete-rescission records, unique final-valid Q or full original S/F/T/O responsibility closure is missing. Do not treat family pages as stock/transaction/packing-list evidence. Q must be positive to normalize. |  |
| v_quantities | all inventory rows | Check every card direction/type/property/unit/native denominator and one-time normalization; source vectors require independent B/D and original-stage exclusivity, complete owner histories and signed corrections. Multi-instance assets require sum_a f_a and sum_a f_a*V_a, same-unit e/L, all-owner fractions and final history replacement. Any missing denominator, positive unexplained stock residual, negative unexplained stock residual or missing exposure history is unresolved; a schema pass cannot waive it. |  |
| v_fates | discard_head;complete_head_treatment;partial_head_treatment | Independently reconcile physical D, returns, R, U and partial stages with original portion/state/custody/source history and final fate. U service and D Waste are separate objects; historical U with no current D remains included. Receipt-only, missing downstream completion or omitted partial/nonprocessing resources prevents completeness. All full/partial/freight stage vectors and correction reversals conserve the exact original source once. |  |
| v_completion | all inventory rows | Unbound identities remain explicit candidate gaps with per-row completion before binding. Actual branch/providers, complete native sources/D, OEM kit documents, all quantities, metrology, allocations, downstream fates and independent scientific review must be obtained and checked before claiming a complete or approved result. No legal, performance, field or science approval follows from this PCR or a finite check. |  |
| occurrence_proof | all inventory rows | Every conditional occurrence/absence conclusion retains accountable owner, complete original period/site/shared-landlord scope, opening/closing endpoints, equipment/procurement/activity ledger and independent observations. Reconcile the full event set with both endpoint stock/meter/state evidence; no invoice, no record or unknown never proves zero. Preserve all positive activity as incomplete when native D is absent/nonpositive, identity/stages are incomplete or Q=0. Keep complete W/I and original responsibility separately per g/source version; case data never substitute for another model. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | incremental_retail_service_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | The exact admitted kit/route/pool with complete independent sources and disclosed uncertainty after actual review |
| excluded_use | Whole-leaf coverage, manufacturing or sewing-performance comparison, installation/remote/wholesale/trial routes, field/scientific/legal approval |
| required_metadata | All reference qualifiers; original IDs, source/native-unit/B/D/vector/stage registry; bay/instrument/asset/provider/owner/pool/cutoff/version and corrected history |
| required_quality_disclosure | All unbound row identities, unacquired actual sources and quantities, metrology and responsibility gaps, scope limits and pending science/field review; no zero substitution |
| update_trigger | Any kit/region/state/channel/source/D/stage/life/quantity/cutoff/acceptance/return/fate or identity revision; propagate original history to all affected old Q |


## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-retail | official_guidance | UNSD, CPC Version 3.0, subclass 62288. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62288 | Enumerated group446 background only; narrower service scope, not whole-leaf identity |
| un-cpc-sewing | official_guidance | UNSD, CPC Version 3.0, subclass 44621. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44621 | Non-household/non-book sewing-machine classification context; no SKU customs conclusion |
| juki-canada-model | handbook | JUKI Canada, DDL-8000A Series, manufacturer product/model table. https://juki.ca/ddl-8000a-series | AS-MS standard/medium-weight/semi-dry model distinction only; no head-kit BOM, regional equivalence, site stock, mass or LCI |
