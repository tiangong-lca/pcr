---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Specialized-store retail of original sealed hickory smoking-wood-chip bags

## 1. Scope and Applicability

This candidate methodology covers original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual wood species/composition and drying state verified, physical specialist-store counter retail under the supported scope_admission and class_scope rules. Brand/SKU/barcode, region/lot, actual hickory taxon/material purity, chip preparation/drying/moisture, net fill/volume and bag/BOM are g fields, not Weber17143/US/192cu.in./0.003m3 defaults. Trade hickory is not a Latin-species or100%purity certificate; each source must verify actual admitted wood identity and no additives/treatment. Case gtin13 field has12digits: reconcile actual label/supplier ID, no fabricated verifiedGTIN. One original bag is one service; volume/loose density/moisture/mass conversion only from actual same-state measurements. No burning/soaking/bag opening, charcoal/pellet/log/petroleum/LPG/nuclear route; preserve actual resistance-heating/electronic counter methods. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products |
| classification_refs | CPC3.0 62291: Specialized store retail trade services, of solid, liquid and gaseous fuels and related products; narrower wood-chip subset |
| covered_products | original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual wood species/composition and drying state verified, physical specialist-store counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate |
| excluded_products | Other wood identity/blends/additives/treatment, charcoal/pellet/log, loose/repacked/soaked chips; petroleum/LPG/nuclear, burning/preparation and route_gates excluded channels |
| representative_product | US Weber17143 sealed Hickory Wood Chips; manufacturer barcode077924051517 (gtin13 field contains12 digits, actual bag check pending); label192cu.in.(0.003m3); evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Staffed walk-in counter retail with resistance heating/electronic payment; no bag opening |
| market_state | Dry original sealed complete bag; actual regional/revision/lot label match |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Counter retail service for a sealed full bag to private nonbusiness final consumer |
| How much | One final-valid complete-bag handover |
| How well | Accepted under scope_admission, route_gates, final_acceptance; nominal volume is not measured quantity |
| How long or cycle | One declared data period with full original/source history and late-return revisions |
| reference_flow_link | retail_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialized-store retail of one sealed hickory smoking-wood-chip bag |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | SKU;GTIN;region;revision;lot;seal_state;site;channel;customer_purpose;period;Q;source_versions;return_cutoff;uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | retail_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count final-valid full-bag service events using cp_goods; never infer mass from label volume. |
| common_basis | all inventory rows |  |  | All rows use per reference flow; calculate numerator and attribution before one Q division; unknowns prevent completeness. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original sealed complete bag received by retailer; failed original W/I restored under goods_responsibility |
| starting_condition_role | Product starting condition for incremental retail service |
| product_classification_scope | Only wood-chip subset in scope_admission |
| recursive_input_rule | Same-category services cannot recursively replace original goods source; returns/transfers continue original lineage |
| upstream_dataset_requirement | Actual independent native B/D/V under goods_responsibility, asset_scope, contained_stages |
| disclosure | Declare actual gates, all systems, included/excluded stages, original/source versions, uncertainty and incomplete status |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_admission | all inventory rows | Admit original sealed bags of untreated unflavoured hickory smoking wood chips, actual species/composition/purity and preparation/drying/moisture verified per lot from supplier original declaration and actual regional label/BOM. Brand/code/nominal volume/fill/region vary under actual g, no Weber17143/192cu.in./US gate. Common hickory proves no unique taxon, purity, moisture/density/bag fraction or environmental factor. Actual wood identity/no-additive/treatment evidence and original pack state required; unknown/conflicts block applicability. For Weber case only webpage gtin13 contains12digits; reconcile actual bag/traceable supplier ID without claiming verifiedGTIN13. Narrower wood-chip312 subset only; exclude other wood composition/treatment, charcoal/pellet/log, loose/repacked/soaked, petroleum333/LPG334/nuclear and customer burning/use. Page proves no branch stock/transaction or actual source factor; retain physical staffed counter/no-opening and route_gates methods. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | `weber-hickory-17143` |
| class_scope | all inventory rows | Reusable class: original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual wood species/composition and drying state verified, physical specialist-store counter retail. Brand/SKU/barcode, region/lot, actual hickory taxon/material purity, chip preparation/drying/moisture, net fill/volume and bag/BOM are g fields, not Weber17143/US/192cu.in./0.003m3 defaults. Trade hickory is not a Latin-species or100%purity certificate; each source must verify actual admitted wood identity and no additives/treatment. Case gtin13 field has12digits: reconcile actual label/supplier ID, no fabricated verifiedGTIN. One original bag is one service; volume/loose density/moisture/mass conversion only from actual same-state measurements. No burning/soaking/bag opening, charcoal/pellet/log/petroleum/LPG/nuclear route; preserve actual resistance-heating/electronic counter methods. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | weber-hickory-17143; un-cpc3-62291 |
| route_gates | retail | The prospective route is staffed walk-in specialized-store counter sale, dry indoor shelving, manual trolley handling, LED lighting, electric resistance heating, natural ventilation, tablet POS with fixed-line network and electronic payment/digital receipt; factory bags are not opened and no extra consumer bag is supplied. Start at retailer receiving gate; end at final accepted full-bag counter handover plus retailer-responsible residual/support stages. Exclude manufacturer operations for successful goods, wholesale/business purchases even for own use, online/mail/telephone orders, delivery, customer transport, food preparation, chip combustion and customer end-of-life. Actual site/provider/customer evidence is mandatory before use. |  |
| route_completeness | all inventory rows | Map the complete period, all rooms/landlord/shared/temporary/standby/closed-hours sources and every serving system. Resistive heating is included, not assumed absent. Eligibility requires documented absence of serving combustion, refrigerants, forced-air conditioning, printing, additional packing and destructive specimens; unknown is incomplete. An actual different system/material/release requires separately identified cards, quantity/species/medium and amended reviewed scope before completeness, not zero or a generic residual. Visual inspection does not establish continuous temperature/humidity compliance; no unsourced storage limit or interpolation is allowed. |  |
| goods_responsibility | failed_original | Original goods use exclusive states S(final-valid private retail acceptance), F(irrecoverable loss/discard), T(continuing physical return/transfer), O(open custody); count each original once at its original supplier dispatch gate. Independent supplier native counts D_W and source extent B_W restore W=(B_W/D_W)*V_W; W covers complete original bag/chips and originally attributable transit packing manufacture at that gate. Inbound I restores independently measured original supplier-to-receiving transport with its own B_I/D_I/V_I and exact included stages. S excludes W/I from this incremental service; F restores W+I once; T/O carry original pending responsibility and complete history. No original is manufactured again on eventual qualifying resale. F is not a stock-residual plug. |  |
| asset_scope | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin | Only independently sourced operational assets are eligible, never goods diverted from sale inventory without a separately reviewed lineage method. Each row covers its actual complete instance/BOM/source, not its principal metal. Complete native V_a contains manufacture, initial installation and terminal disassembly/collection/transport/treatment stages once; operation, repair and calibration are excluded and separately inventoried. Keep stage registry and future terminal uncertainty explicit. Actual terminal/source/life revisions replace all original owner fractions and old Q histories, never charge the retirement owner again. No arbitrary representative source for multiple instances. |  |
| contained_stages | network;payment;payment_capacity;maintenance;calibration;sanitary;goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | The four waste-carrier cards use only actual generated/moved quantities; actual same-state zero movement needs complete original ledger or absence proof, never unknown-zero. Corrugated carton/polyethylene film identities require each actual supplier material declaration reconciled to original packing markings; an inconsistent actual material cannot use that card. A complete named provider source is eligible only with actual contract boundary, native unit D measured independently of target quantity, original B/source extent, full source V and stage metrology. Require actual utility, asset/BOM/life, maintenance/parts, staff, transport, residues and terminal subrecords with conserved restoration; charges/fees or an opaque vector do not qualify. Provider-side resources are included once; shop-owned assets/electricity stay outside provider V. Exact scope/stage corrections replace original V and propagate via original B/D and old owners; D changes only on independent measurement correction. Suppliers and eligible contracts remain to be acquired. |  |
| component_stage_ownership | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin;sanitary | Fixed component and stage ownership: building contains only the retail shop structural shell (load-bearing structure, foundations/floor, roof, walls and shell-fixed electrical distribution lines) and their installation/terminal stages. Each complete rack/counter/trolley/tablet/router/light/heater/scale/broom/bin BOM, manufacture/installation/terminal belongs to its named row and is explicitly removed from shell source; never retain a complete building source already containing those devices. Complete sanitary source contains only the sanitary-area structural share, sanitary fixtures/dedicated pipes, water/soap/cleaning/sewage/power/maintenance and their terminal stages, excluding assigned shop devices and shop shell share. First restore each actual complete component source by component_ID/original_stage_ID and native B/D. Physically independent components go directly to their actual zone. Indivisible structure serving shop/sanitary/other zones uses fixed independently surveyed all-served net-floor m2 fractions for each original component/stage once; denominator includes every zone, with no unknown-share renormalization. The resulting shop-shell V_a covers only its actual zone and asset_history area/life uses that same zone; sanitary provider can include only the registered sanitary fraction of the SAME original component source. One shared component cannot create two unrelated full-component sources. Original BOM/source separation and per-stage all-owner closure are admission conditions, not later modeller choices. |  |
| metrology_contract | calibration;cp_assets;cp_energy;cp_goods;cp_carriers;cp_services;cp_treatment | calibration is one dedicated retail-measurement campaign service, with native h of one actual configured complete campaign outer occupation; not sum of survey points, scale-calibration counts, technicianh or different instrumenth. Metrology provider records campaign_ID, complete configuration/BOM and actual dedicated-resource occupation start/end/release, covering actual geometry/weighing/meter reading/routine timebase verification, and independent subrecords for length instruments, reference masses, clocks, calibration/reference materials, actual staff personh, energy, transport/residual sources. Every retailer-scope actual measurement instrument/reference/timebase is uniquely linked by instrument_ID and measurement record_ID to the original campaign. Actual in-progress/preparation/wait/failure/closed-hour standby occupation is retained; future bookings alone are not consumption. Shop-owned scale capital belongs to scale and its shop electricity to electricity, excluded from this service source; this service includes only provider-owned reference/on-site instruments and campaign resources. A staff view of the same reading cannot create a second campaign. Upstream supplier/provider/receiver metrology (including native D/reference/clock calibration and energy) belongs once to its respective complete W/I/V_a/V_j/V_full_j/V_Hj source and is excluded from the retailer campaign; each external instrument/stage retains its actual original source_ID/record_ID and contained-resource evidence. A shared actual stage uses the recorded conserved owner map and cannot become a second campaign charge. Retailer-scope daily/continuous timebase resources required by each protocol must cover full observation period and actual occupation; absent contract/subsource/calibration/energy-state/time coverage is incomplete, without claiming an acquired contract. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Counter retail and support | required | eligible route | retail service production | per reference flow |
| residual | Residual management | required | all actual residuals and historical open stages | physical carrier and treatment service | per reference flow |

### Process: Counter retail and support (`retail`)

#### Inputs

##### Product flows

###### Original complete sealed hickory smoking-wood-chip bag at supplier dispatch gate (`failed_original`)

Responsibility input only for irrevocably failed originals; this is the original complete article, not its current waste mass.

- Selected flow: Original complete sealed hickory smoking-wood-chip bag at supplier dispatch gate
- Flow property / unit: Count / Item(s)
- Amount rule: F / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_goods`

###### Retail shop structural-shell lifetime provision (`building`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: surveyed net indoor floor area; all occupied, passage, reserved and idle polygons.

- Selected flow: Retail shop structural-shell lifetime provision
- Flow property / unit: Area / m2
- Amount rule: sum_a(f_a * area_a) / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete steel shelf-rack lifetime provision (`rack`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: net support polygons within each actual shelf_level_ID; union and subtract holes within level, sum all actual levels even when XY overlaps.

- Selected flow: Complete steel shelf-rack lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete sales counter lifetime provision (`counter`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: surveyed counter-top reservation polygons.

- Selected flow: Complete sales counter lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete manual stock trolley lifetime provision (`trolley`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual physical trolley reservation device hours.

- Selected flow: Complete manual stock trolley lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete payment tablet lifetime provision (`tablet`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual physical tablet reservation device hours.

- Selected flow: Complete payment tablet lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete network router lifetime provision (`router`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual router clock hours divided by simultaneous endpoint reservation hours across every connected owner.

- Selected flow: Complete network router lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete LED luminaire lifetime provision (`light`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual luminaire reservation device hours partitioned by surveyed served net floor area.

- Selected flow: Complete LED luminaire lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete electric resistance heater lifetime provision (`heater`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual heater reservation device hours partitioned by surveyed served net floor area.

- Selected flow: Complete electric resistance heater lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete weighing scale lifetime provision (`scale`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual scale reservation device hours, including calibration and idle availability.

- Selected flow: Complete weighing scale lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete dry-sweeping broom lifetime provision (`broom`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual broom reservation device hours.

- Selected flow: Complete dry-sweeping broom lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Complete lidded waste-bin lifetime provision (`bin`)

One complete actual asset instance per source, including original manufacture, installation and terminal provision; excludes operation and repairs. Fixed exposure driver: actual bin reservation device hours partitioned by separately measured same-state owner carrier kg held at each event interval.

- Selected flow: Complete lidded waste-bin lifetime provision
- Flow property / unit: Count / Item(s)
- Amount rule: sum_a f_a / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_assets`

###### Electricity, alternating current (`electricity`)

Point-of-use AC for actual store devices, lighting and resistance heating. Provider/voltage/mix remain independently declared.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * E_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_energy`

###### Fixed-line data connection availability (`network`)

Actual consumed connection availability hours; source includes provider-side network operation/assets, not store tablet/router/electricity.

- Selected flow: Fixed-line data connection availability
- Flow property / unit: Time / h
- Amount rule: H_network_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Electronic payment processing attempt (`payment`)

One original request with independently recorded actual processing start, including unsuccessful executed outcomes; retry requires another real request_ID and processing start. Accepted but never actually begun requests are not executed attempts; retain their actual consumption in payment_capacity.

- Selected flow: Electronic payment processing attempt
- Flow property / unit: Count / Item(s)
- Amount rule: N_payment_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Consumed nonprocessing payment capacity (`payment_capacity`)

Actually consumed capacity before execution or during interruption; future bookings are not consumed resources.

- Selected flow: Consumed nonprocessing payment capacity
- Flow property / unit: Time / h
- Amount rule: H_capacity_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Dedicated retail-asset maintenance attendance (`maintenance`)

Dedicated original technician person-hours from dispatch to release, including actual travel, preparation, failed repair and waiting. Complete source includes actual parts, tools, energy and their fates.

- Selected flow: Dedicated retail-asset maintenance attendance
- Flow property / unit: Time / h
- Amount rule: H_maintenance_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Dedicated retail-measurement campaign occupation (`calibration`)

Actual dedicated retail-measurement campaign outer occupied clock hours; complete source includes on-site geometry survey, scale calibration, routine weighing/reading verification, daily timebase/timekeeping, length instruments/reference masses/instruments and calibration, energy, transport, preparation, standby and failures. Scale-calibration bench hours cannot substitute for other instrument activities.

- Selected flow: Dedicated retail-measurement campaign occupation
- Flow property / unit: Time / h
- Amount rule: H_calibration_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

###### Staff sanitary-facility availability (`sanitary`)

Actual facility availability hours with complete building/fixtures, water, soap, cleaning, sewage treatment, power and maintenance source; separate from shop net floor and shop energy.

- Selected flow: Staff sanitary-facility availability
- Flow property / unit: Time / h
- Amount rule: H_sanitary_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_services`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Specialized-store retail of one sealed hickory smoking-wood-chip bag (`retail_output`)

One final-valid full-bag handover to a private nonbusiness final consumer; no manufacture, consumer trip or use-phase combustion is represented. Only with independently collected actual Q>0 is this reference quantity Q/Q=1 Item(s).

- Selected flow: Specialized-store retail of one sealed hickory smoking-wood-chip bag
- Flow property / unit: Count / Item(s)
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_goods`

##### Waste flows

##### Elementary flows

### Process: Residual management (`residual`)

#### Inputs

##### Product flows

###### Completed treatment of discarded hickory smoking-wood-chip bag carrier (`goods_treatment`)

Native kg of independently measured unique original pre-treatment portions with all required final stages completed. Provider source restores full collection, carriage and treatment once.

- Selected flow: Completed treatment of discarded hickory smoking-wood-chip bag carrier
- Flow property / unit: Mass / kg
- Amount rule: U_goods_treatment_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`

###### Completed treatment of corrugated carton (`carton_treatment`)

Native kg of independently measured unique original pre-treatment portions with all required final stages completed. Provider source restores full collection, carriage and treatment once.

- Selected flow: Completed treatment of corrugated carton
- Flow property / unit: Mass / kg
- Amount rule: U_carton_treatment_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`

###### Completed treatment of polyethylene stretch film (`film_treatment`)

Native kg of independently measured unique original pre-treatment portions with all required final stages completed. Provider source restores full collection, carriage and treatment once.

- Selected flow: Completed treatment of polyethylene stretch film
- Flow property / unit: Mass / kg
- Amount rule: U_film_treatment_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`

###### Completed treatment of dry floor sweepings (`sweep_treatment`)

Native kg of independently measured unique original pre-treatment portions with all required final stages completed. Provider source restores full collection, carriage and treatment once.

- Selected flow: Completed treatment of dry floor sweepings
- Flow property / unit: Mass / kg
- Amount rule: U_sweep_treatment_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`

###### Dedicated incomplete carrier-management occupation (`partial_treatment`)

Actual complete dedicated carrier-management job outer occupied clock before completion, including carriage, pre-intake, waiting, interruption and partial processing; retained even when U is zero.

- Selected flow: Dedicated incomplete carrier-management occupation
- Flow property / unit: Time / h
- Amount rule: H_partial_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded hickory smoking-wood-chip bag carrier (`goods_discard`)

One separately identified physical whole carrier at dispatch; components and contained wood are not emitted again. This is gross dispatch D, not receiver intake R or treatment U.

- Selected flow: Discarded hickory smoking-wood-chip bag carrier
- Flow property / unit: Mass / kg
- Amount rule: D_goods_discard_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_carriers`

###### Discarded corrugated transit carton (`carton_discard`)

One separately identified physical whole carrier at dispatch; components and contained wood are not emitted again. This is gross dispatch D, not receiver intake R or treatment U.

- Selected flow: Discarded corrugated transit carton
- Flow property / unit: Mass / kg
- Amount rule: D_carton_discard_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_carriers`

###### Discarded polyethylene transit stretch film (`film_discard`)

One separately identified physical whole carrier at dispatch; components and contained wood are not emitted again. This is gross dispatch D, not receiver intake R or treatment U.

- Selected flow: Discarded polyethylene transit stretch film
- Flow property / unit: Mass / kg
- Amount rule: D_film_discard_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_carriers`

###### Dry retail-floor sweepings (`sweep_discard`)

One separately identified physical whole carrier at dispatch; components and contained wood are not emitted again. This is gross dispatch D, not receiver intake R or treatment U.

- Selected flow: Dry retail-floor sweepings
- Flow property / unit: Mass / kg
- Amount rule: D_sweep_discard_pool / Q
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_carriers`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| subdivide_first | all inventory rows | Use directly dedicated physical subdivision first. Every source event retains source_ID, immutable original ledger_ID/record_ID, owner_pool_ID and version. For shared building/heater/light/common passage use surveyed served net-floor polygon m2*h and its fixed product reservation map including idle/empty/failed space; rack uses each net shelf-level support m2*h; counter uses net reserved top m2*h; trolley/tablet/scale/broom use physical device reservation h; router/network use all endpoint device reservation h; bin uses separately weighed same-state owner held kg per event interval, with empty capacity reserved to the fixed waste-area owner map. All-owner denominator is the sum in the same unit and includes every failed, idle, reserved and non-target owner; no revenue or unknown-share renormalization. |  |
| asset_history | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin | For each physical a and disjoint interval i, duration_i=end_i-start_i and h_i=duration_i/3600; e_a_pool=sum_i(h_i*actual_geometry_or_device_extent_i*owner_share_i). Intervals close exactly the single actual outer asset clock, not repeated full-period clocks. Expected L_a is independently evidenced lifetime exposure with identical geometry/level/device dimension; f_a_pool=e_a_pool/L_a. L_a>=actual cumulative exposure and sum_all_periods_owners f_a<=1. Building physical amount=sum_a(f_a*area_a); other asset row amount=sum_a f_a; environmental amount=sum_a(f_a*V_a) in all cases. Each a keeps its own source V_a. Revisions of L/source/final actual lifetime replace full historical owner assignments, signed corrections and old Q descendants; unassigned residual stays incomplete. |  |
| fixed_service_drivers | network;payment;payment_capacity;maintenance;calibration;sanitary;partial_treatment | Network consumed h follows all actual endpoint-reservation h; payment executed attempts follow their original goods/request owner, including refusals/retries; consumed nonprocessing capacity h follows originally reserved terminal device h, not successful attempts. Dedicated maintenance/calibration use original requesting asset owner through its fixed exposure map; retain travel/preparation/wait/fail clocks even without completed repair. Sanitary facility h uses all accessor personh reservation ledger: match staff person_ID to original shift_ID, map staff work time to pools; customers/visitors require separate visit/access clocks and cannot borrow staff shifts. Store staff timeline includes receipt, handling, administration, inspection, cleaning, failures and idle reservation, with no wage factor, commuting or food. All positive sources with absent/nonpositive denominator are incomplete, never discarded. |  |
| goods_origin | failed_original | Restore failed originals from independent native W and I for each original source, then apply each original F owner once and divide by Q once. Inbound transport is dedicated fixed goods-mass-constrained freight: loaded t*km uses independently measured consignment mass fractions including all loads; empty reposition km and idle h use the original complete round-trip request owner fractions from those same measured dispatched masses, retaining failed/unloaded legs. Native transport B/D/V must separately retain loaded, empty, idle stages; do not force them into t*km or duplicate bundled W stages. Positive empty/request source without valid dispatched mass denominator is incomplete. Returns/transfers continue original source history, not a new inbound manufacture. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original;retail_output | original goods and transaction event ledger |orig_ID;SKU;GTIN;region;revision;lot;seal_state;transition_ID;from_presence;to_presence;cause;qualified_config;presence_open;presence_close_observed;wood_species;composition;additives;treatment_drying_state;bag_material;barcode_field_conflict;event_ID;time;customer_purpose;acceptance;physical_movement;financial_status;S;F;T;O;B_W;D_W;V_W;B_I;D_I;V_I;owner_pool_ID;version;configuration_g;manufacturer_site_ID;actual_taxon;purity_declaration_ID;drying_route;moisture_fraction;moisture_basis;moisture_method_ID;moisture_evidence_ID;sample_as_received_kg;sample_dry_kg;original_net_kg;original_gross_kg;original_volume_m3;bag_BOM_ID |Receiving operator freezes original IDs/counts and label photos at supplier gate and retailer receipt; cashier records each actual handover/refusal/return/rescission/price-only adjustment, independently matched count and customer-purpose evidence. Supplier provides complete native source and inbound stage records, actual measured mass/route distance/idle clocks for all consignment owners. Supplier source custodian records actual lot-matched taxon/composition/purity, absence of additives/treatment, preparation/drying route and original bag BOM; receiving custodian matches original sealed lot/label to those declarations. Keep original net/gross mass and actual volume as distinct measured quantities, each with state, gate, instrument, uncertainty and original evidence. Record actual moisture fraction, wet/dry basis, supplier measurement method and its actual calibration/endpoint evidence; where a source needs dry/as-received conversion, independently measure matched representative supplier sample as_received kg and dry kg under its evidenced method, w_wet=(as_received_kg-dry_kg)/as_received_kg and dry_mass=as_received_mass*(1-w_wet). Unknown sample/lot/state or method is incomplete; no trade-name/label-volume density, moisture factor or numeric drying endpoint is invented. Supplier testing resources stay in its original W source, never an opened retail sale bag. | Count Item(s); inbound kg/km/h and source-native units | each event and each source revision | full pool, all original historical descendants | supplier gate to counter plus original inbound source | per reference flow | count closure, seal photos, original source/transaction records and calibrated inbound mass/route clocks |
| cp_assets | retail | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin | instance BOM and exposure history | asset_ID;row_ID;BOM;component_ID;original_stage_ID;served_zone_ID;served_net_floor_m2;V_a;area_a;shelf_level_ID;polygon;holes;start_i;end_i;owner_share_i;actual_geometry_or_device_extent_i;L_a;source_ID;original_stage_ID;ledger_ID;record_ID;owner_pool_ID;version | Asset custodian surveys each geometry/level with calibrated length instrument, records original physical interval reservations continuously at every owner change and independent expected life evidence; records repair/retirement and source revisions. A row with multiple instances retains every instance separately. Metrology reference/clock and on-site geometry resources belong to actual dedicated measurement campaign source under metrology_contract, never free and never represented by scale-calibration bench hours. | geometry m2; clock s; device extent1; lifetime m2*h or deviceh; capital Count Item(s) or Area m2 | every ownership/geometry/source/life change | whole original and cumulative lifetime history | all assets and all serving shared/idle owners | per reference flow | BOM/native lifetime source, calibrated geometry/clock records, complete interval and all-owner closure |
| cp_energy | retail | electricity | meter segment ledger | meter_ID;segment_ID;reading_start;reading_end;start;end;correction_true_minus_indicated;contained_submeter_ID;owner_clock;provider;voltage;source_ID;ledger_ID;record_ID | Energy custodian reads same meter at each boundary/reset/replacement and owner change, retains actual instrument calibration/uncertainty and separately proven containment diagram. Consumption serving provider-contained stages is excluded only with exact stage proof. | kWh; correction kWh; clock s | each segment boundary and reset | full pool including closed hours | all serving retailer and landlord circuits | per reference flow | original meter images, calibration resources/source state, no gaps and source/owner reconciliation |
| cp_services | retail | network;payment;payment_capacity;maintenance;calibration;sanitary | native source and original service clock ledger | source_ID;source_period;source_member_ID;configuration;connection_ID;processing_start;capacity_slot_ID;worker_ID;campaign_ID;facility_ID;job_ID;instrument_ID;measurement_record_ID;component_ID;contract_ID;original_stage_ID;B_j;D_j;V_j;start;end;request_ID;execution_status;endpoint_ID;asset_ID;person_ID;shift_ID;visit_ID;owner_pool_ID;share_j_pool;ledger_ID;record_ID;version | Retail service owner obtains native provider raw source before modelling; processor records original request execution separately from consumed nonprocessing clocks; IT records every endpoint reservation; technician records actual personh; metrology operator records the actual original campaign outer clock under metrology_contract; sanitary operator independently records facility availability and accessor reservations, staff shift match and separate visitor clocks. Metrology/calibration/reference/energy/transport and partial sources have explicit stage IDs. | network connectionh; capacity configured-sloth; maintenance personh; calibration configured-campaignh; sanitary facilityh; payment Count Item(s); source-native units | each original request/clock boundary and source revision | full service source period and retained history | provider-side stages and all actual owners | per reference flow | actual contract and native source stage inventory, independently measured D, traceable clock/calibration and all-owner source conservation |
| cp_carriers | residual | goods_discard;carton_discard;film_discard;sweep_discard | physical carrier movement and stock ledger | carrier_ID;portion_ID;state;material_declaration;material_label;original_goods_ID;open_kg;generated_kg;physical_return_kg;measured_same_retained_portion_state_change_kg;dispatched_kg;confirmed_missing_kg;independently_observed_close_kg;owner_pool_ID;dispatch_ID;ledger_ID;record_ID | Waste custodian uses calibrated scale and measured tare to independently weigh each same-state owner portion at creation/dispatch/return and stock boundaries; label whole carriers including contained matter and separately measure shared wrapper purpose portions. Actual receiver intake has its own provenance linked to dispatch; two views of the same movement read the same immutable ledger_ID/record_ID. | kg at declared current state | each movement and independent opening/closing census | whole pool plus returned historical carriers | retailer physical custody to dispatch | per reference flow | gross weights/tare/state, calibration, matched IDs, independent close and signed discrepancy investigation |
| cp_treatment | residual | goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | independent intake, completion and dedicated stage clocks | dispatch_ID;receiver_record_ID;portion_ID;source_period;source_member_ID;configuration;job_ID;original_stage_ID;U_j;D_Uj;V_full_j;B_Hj;D_Hj;V_Hj;start;end;original_owner_share_j_pool;source_ID;ledger_ID;record_ID;version | Receiver operator independently measures intake and original pre-treatment portions and confirms actual final completed stages. Provider meters each dedicated partial source clock/vehicle/line with original error/gap coverage and independently measures native references, preserving splits/merges and returned portions. Contract fixes included collection/carriage/preparation/wait/processing/terminal stage registry and single owner. No completion inferred from receipt or dispatch. | D/R/U kg on explicitly identified states; dedicated complete-jobh; source-native units | every intake/return/stage boundary/completion and revision | all historical portions until final closure | dispatch through independent receiver and final treatment | per reference flow | separate native completion and source records, original clocks/meters/calibration, stage and portion lineage, no duplicated partial/full stages |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| final_acceptance | retail_output | Q = sum_current_valid_unique_original_bag_acceptances. One qualifying complete bag is one event. Physical return, full rescission without movement and refusal remove the affected acceptance; a price-only/partial refund with valid handover does not. A later qualifying same-original resale reinstates one current acceptance, never a second simultaneous one. Financial-only corrections do not invent physical movements. Reclassifications replace original Q, fate, support and W/I history; preserve all historical resources and owner versions. Q=0 retains actual totals but cannot normalize. The actual retail_output quantity is Q/Q=1 Item(s), only when Q>0. | orig_ID;event_ID;customer_purpose;acceptance;physical_movement;financial_status;owner_pool_ID;version;cp_goods | Q |  |
| meter_segments | electricity | For each same-instrument no-reset segment E_seg=reading_end-reading_start+correction_true_minus_indicated. Observe reset/replacement endpoints separately; never subtract across meters or add another reset adjustment. E_total=sum E_seg. Subtract only proved included submeters once, never independent disjoint meters. Directly metered device sources use their actual owner-clock; shared lighting/heating uses served-floor m2*h; router uses endpoint deviceh; all staff/service/closed-hour consumption is assigned by fixed reservations. E_pool is attributable kWh; 3.6 converts kWh to MJ once. Missing calibration/coverage is incomplete. | meter_ID;segment_ID;reading_start;reading_end;correction_true_minus_indicated;contained_submeter_ID;owner_clock;cp_energy | E_pool |  |
| native_services | network;payment;payment_capacity;maintenance;calibration;sanitary | For source j independently measure native extent B_j and complete-source reference D_j; recover S_j=(B_j/D_j)*V_j before target ownership. Apply fixed_service_drivers once: S_pool=sum_j(S_j*share_j_pool); activity_pool=sum_j(B_j*share_j_pool), in that row native unit. Divide activity and environmental numerator by Q once. D_j is actual independent native reference, never inferred from target delivered quantity. Require all-owner shares sum1 and source stage conservation. Executed payment count and consumed capacity h are disjoint stages with distinct provenance; actual unexecuted/partial resources cannot vanish at zero attempts. | B_j;D_j;V_j;share_j_pool;original_stage_ID;source_ID;ledger_ID;record_ID;cp_services | activity_pool;S_pool |  |
| carrier_closure | goods_discard;carton_discard;film_discard;sweep_discard | For each physically weighed same-state carrier portion: predicted_close=open_kg+generated_kg+physical_return_kg+measured_same_retained_portion_state_change_kg-dispatched_kg-confirmed_missing_kg; residual=independently_observed_close_kg-predicted_close. Positive residual is unrecorded gain or overpredicted outflow; negative is unrecorded loss or overpredicted inflow; neither creates an emission or transfer. Record each gross outgoing D and return with matched original portion IDs and actual current mass; no unchanged-return fraction assumption. Carrier ownership uses independently weighed same-state owner portions; common wrapper mass follows its independently measured original packed-purpose portions once. Source W/I responsibility remains separate. | carrier_ID;portion_ID;state;open_kg;generated_kg;physical_return_kg;measured_same_retained_portion_state_change_kg;dispatched_kg;confirmed_missing_kg;independently_observed_close_kg;owner_pool_ID;cp_carriers | D_pool;residual |  |
| treatment_stages | goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | Keep independent dispatch D, actual receiver intake R and original pre-treatment unique portions U finally completely treated; a receipt is not completion. Each original stage_ID has exactly one physical/provider owner: transport, receiver preparation, wait/interruption, processing and terminal fates. For full source j use U_j and independent all-completed native denominator D_Uj: S_full_pool=sum_j((U_j/D_Uj)*V_full_j*original_owner_share_j_pool). Dedicated incomplete stages use actual start/end occupied source hours H_j=(end-start)/3600 and independent native B_Hj/D_Hj/V_Hj, S_partial_pool=sum_j((B_Hj/D_Hj)*V_Hj*original_owner_share_j_pool). Dedicated source subdivision includes actual vehicle/line meters and full original clocks, every error/gap/travel/idle interval and exact matched portion lineage; no discretionary integration or missing-zero. Full and partial stages are disjoint by stage_ID; on later completion replace previously charged partial stages in the original numerator, not add full source on top. Retain U>0 from historical stock when current D=0 and H>0 when U=0. Source and old owner/Q corrections replace history; physical returns create no second condemnation/manufacture or credit. | dispatch_ID;receiver_record_ID;portion_ID;source_period;source_member_ID;configuration;job_ID;original_stage_ID;U_j;D_Uj;V_full_j;B_Hj;D_Hj;V_Hj;start;end;original_owner_share_j_pool;cp_treatment | U_pool;H_partial_pool;S_full_pool;S_partial_pool |  |
| normalize_once | all inventory rows | Every raw numerator is first restored and allocated under its named rule; row activity=attributable native total/Q and environmental result=attributable source vector/Q exactly once. retail_output alone is the method reference1. No numerical manufacturer bag mass, moisture/density/energy conversion, source factor, life or compliance threshold is supplied by this PCR. Actual quantities, uncertainty and sources must be collected; unknown is never zero. | Q;attributable_native_total;attributable_source_vector | normalized_activity;normalized_environment |  |
| row_numerator_aliases | all inventory rows | All aliases are derived quantities, not independent fake raw fields. In cp_goods F=sum original F counts and Q follows final_acceptance; W/I follow goods_responsibility. cp_assets derives e_a_pool/f_a_pool from each original instance start_i/end_i/geometry/owner_share_i/L_a. cp_services derives each row activity_pool under native_services and fixed_service_drivers: network=H_network_pool; payment=N_payment_pool; payment_capacity=H_capacity_pool; maintenance=H_maintenance_pool; calibration=H_calibration_pool; sanitary=H_sanitary_pool. cp_carriers derives D_goods_discard_pool, D_carton_discard_pool, D_film_discard_pool, D_sweep_discard_pool as each respective row actual dispatched_kg summed with all-owner attribution. cp_treatment derives U_goods_treatment_pool, U_carton_treatment_pool, U_film_treatment_pool, U_sweep_treatment_pool from the respective original U_j portions and original owner shares; H_partial_pool is attributed sum of all dedicated actual partial-stage hours. Each row retains its separate restored source environmental numerator; aliases select only the same row/object/unit, never sum across flows or multiply composition/destination again. | cp_goods;cp_assets;cp_services;cp_carriers;cp_treatment;orig_ID;owner_pool_ID;version | row_numerators |  |
| sealed_stock_presence | retail_output;failed_original | At every actual location maintain independent qualifying complete-sealed-bag presence counts by orig_ID. Disjoint0->1 causes are first qualifying receipt, actual sealed-complete return, actual qualifying transfer-in, independently confirmed original recovery. Disjoint1->0 causes are actual counter handover, actual supplier return, actual transfer-out, first loss of complete-sealed qualification, confirmed whole-bag loss. Each has an independent transition_ID and original evidence; a status correction is not new physical movement. predicted_presence_close=presence_open+count_0_to_1-count_1_to_0; independently census presence_close_observed and investigate difference without creating F, emission, transfer or Q. Fragments/broken bags retain original ID and current-kg lineage; disposal after first qualification loss cannot remove a complete-bag count again, and fragment returns cannot create0->1. F responsibility needs independent final-fate evidence; T/O/S and physical presence are separate ledgers. | orig_ID;transition_ID;from_presence;to_presence;cause;qualified_config;presence_open;presence_close_observed;cp_goods | qualified_stock_closure |  |
| native_reference_ledgers | network;payment;payment_capacity;maintenance;calibration;sanitary;partial_treatment | For every j fix source_ID, actual configuration, source_period, native stage and complete member list. B is target actual original member extent; D is the following independent whole-source member measurement sum; V contains all actual resources of that same source/period (never delete failed/outage resources); B cannot serve as D. network: independently observed actual provision start/end for every connection_ID, deduplicated disjoint connection intervals h, D_network=sum_connection_intervals(duration/3600), B is this site original connectionh; D includes all provider-source connections. payment: every original request_ID in whole-source processing stage needs actual processing_start, including failed outcomes; D_payment=independently counted unique actually begun requests; never-begun requests belong to capacity stage. payment_capacity: independently observed nonexecuting occupied h from actual acquisition to release of each same-configured capacity_slot_ID linked to actual physical processing resources; exclude execution intervals already owned by payment and future bookings; D_capacity=sum_slot_nonprocessing_intervals(duration/3600), covering all whole-source slots/owners without overlapping the same slot clock. maintenance: disjoint actual dispatch-to-release personh for each worker_ID, including actual travel/preparation/wait/fail; D_maintenance=sum_all_source_workers_personh; concurrent jobs close through original task reservation map without duplicated worker time. calibration: under metrology_contract D_calibration=sum_all_source_campaigns(actual_dedicated_outer_occupied_interval_h), by campaign_ID/configuration including full actual observation-period occupation; multiple instrument/worker subclocks build original V only and are not added to D; simultaneous campaigns cannot each claim full exclusive ownership of one resource. sanitary: independently observed actual available intervals h for every facility_ID across the whole source, D_sanitary=sum_facility_available_intervals(duration/3600), including available idle/closed hours, excluding actual unavailable time while retaining its actual resources in V; B is actual facility original availableh, subsequently allocated by fixed all-accessor reservation personh. partial_treatment: the unique object is an actual complete dedicated carrier-management job_ID outer occupation clock. Sum its disjoint actual resource acquisition-to-release occupied intervals h, including carriage/pre-intake/preparation/wait/interruption/partial processing; D_partial=sum_all_source_dedicated_jobs(outer_occupied_interval_h), B_Hj is the corresponding original target jobh. Vehicle/line/staff submeasurements retain separate physical units/sources to build that job V_Hj; their different physicalh cannot be added as serviceh. Restore each configuration j with its own B/D/V before summing environmental vectors. For each row source j, D_j is exactly its D_network/D_payment/D_capacity/D_maintenance/D_calibration/D_sanitary measured sum above; D_Hj is its matching D_partial. Target B_j/B_Hj is independently measured from that target original member subset of the same source/configuration/period/stage, not an alias of D. Positive V without positive D is incomplete; whole-source and target denominators cannot be inferred from each other. | source_ID;source_period;source_member_ID;configuration;connection_ID;request_ID;processing_start;capacity_slot_ID;worker_ID;campaign_ID;facility_ID;job_ID;start;end;execution_status;B_j;D_j;V_j;cp_services;cp_treatment | independent_native_reference_and_extent |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | Every absent flow UUID remains unbound until official direct-read evidence establishes status, exact object/state/type/property/unit/medium and bilingual names; generic Count support does not bind a service. Historical AC identity supports only actual AC at point of use1MJ, never a voltage/provider/mix. No publication or scientific approval is implied. | official original records and per-row identity review |
| complete_sources | all inventory rows | Require real contract/source/native references, complete clocks/owners, calibrated instruments, actual uncertainty and evidence for every contained/excluded stage; actual quantities and suppliers may await collection, methods and denominators cannot. Missing records prevent completeness. Do not invent defaults, bounds or factors. | source-stage/owner closure, calibration and actual boundary survey |
| source_views | cp_goods;cp_assets;cp_energy;cp_services;cp_carriers;cp_treatment | Protocols are one-process views. Identical physical events share immutable ledger_ID/record_ID and are read once; distinct supplier/dispatch/intake/completion/source records retain independent provenance and explicit links. Source quantity and target allocation never substitute for independently measured native D. | original linked records, version history and actual parsed row/protocol/rule coverage |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | retail_output;failed_original | Verify exact product/channel/consumer/gates and final-valid Q against original independent records, S/F/T/O conservation and all return/reversal/resale history. Refusals, unresolved missing stock and internal transfers are not accepted output. Q=0 cannot yield a normalized result. |  |
| validate_quantities | all inventory rows | Verify each direction/type/object/unit, raw numerator/source B/D/V, all-owner driver and single Q normalization. Asset instance sum fractions/source vectors, source-stage exclusions, meter segments and independently measured native D must close. No default source or arbitrary life is permitted. |  |
| validate_residuals | goods_discard;carton_discard;film_discard;sweep_discard;goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | Validate independent D/R/U, gross returns, same-state owner portions, stock residual signs, dedicated incomplete clocks and single-stage physical/provider ownership. Completion requires final treatment evidence; pending/partial sources and historical stock remain explicit. No implicit recycling credit, emission from residual, or carrier/contained substance duplication. |  |
| validate_readiness | all inventory rows | Before completed-data use independently verify site eligibility and provider/native source completeness, all flow bindings, actual uncertainty, science and full bilingual semantic alignment. Candidate markers and finite measurement checks establish neither those facts nor methodology/publication approval. Any missing identity/source/quantity/stage/owner is incomplete, not zero. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Incremental retail-service foreground candidate |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only eligible same-route services after actual site/source/identity/science review |
| excluded_use | Whole-leaf coverage, combustion/product-manufacture data, wholesale/online routes and final claims with incomplete validation |
| required_metadata | SKU;GTIN;region;lot;site;period;Q;owner_pool_ID;source_versions;original_lineage;stage_registry |
| required_quality_disclosure | Unbound flows, site eligibility, native-source/terminal uncertainty, collection gaps, historical recalculation and review status |
| update_trigger | Actual route/specification/source/life/return/intake/completion or metrology revision |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| weber-hickory-17143 | handbook | Weber. Hickory Wood Chips, part17143. https://amer.weber.com/en-us/products/hickory-wood-chips-17143 | Manufacturer-reported SKU and barcode (12 digits in a field named gtin13), and nominal labelled volume only; no verified GTIN-13, species/purity/treatment, metrology, LCI or actual site transaction is established. |
| un-cpc3-62291 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62291 | Original UN CPC3.0 note includes group312 wood in chips or particles among the admitted related goods; this is classification context only, not proof of an actual product, retail site, supplier or quantity. |
