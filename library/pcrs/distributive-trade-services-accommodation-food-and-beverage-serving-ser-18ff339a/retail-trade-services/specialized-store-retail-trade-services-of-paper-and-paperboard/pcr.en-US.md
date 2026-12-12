---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paper-and-paperboard
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Private-consumer specialist-store retail of original sealed office-paper packs

## 1. Scope and Applicability

This candidate methodology covers unused complete original individually sealed packs of white office printing paper with declared sheet dimensions, nominal grammage and sheet count per original pack, physical paper-specialist private nonbusiness counter retail under the supported actual_article and class_scope rules. Brand/SKU, actual paper/fibre/filler/surface-treatment, regional label/lot, manufacturing route, original wrapper and carton count/BOM are g fields, no Navigator/Universal/five-pack-carton gate. The declared format/grammage/sheet count identifies each configuration, never actual net mass, pure-fibre or precise uncoated subclass. One complete original pack is one service, not one service per sheet; actual measured paper/pack moisture-state and source-specific native D/conversion required. Actual outer-carton opening doesn't open/cut individual packs; conserve real carton shares using actual compatible pack count, not default5. No unwrapped/opened/printed/repacked/wholesale/remote/delivery. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paper-and-paperboard |
| classification_refs | CPC 3.0 62294 — Specialized store retail trade services, of paper and paperboard; narrower actual subset within 321, excluding 32194; no whole-leaf equivalence |
| covered_products | unused complete original individually sealed packs of white office printing paper with declared sheet dimensions, nominal grammage and sheet count per original pack, physical paper-specialist private nonbusiness counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate |
| excluded_products | Unwrapped bulk sheets; opened/printed/cut/repacked individual packs, pulp/32194/business wholesale/remote/delivery |
| representative_product | Actual region/label-revision/lot-matched complete sealed Navigator Universal A4 80 g/m² 500-sheet ream; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Shop receipt → actual original-carton opening using its independently evidenced child count without opening individual wrappers → rack storage → electronic-payment counter acceptance → private nonbusiness final-consumer pickup |
| market_state | Unused, complete factory sealed; refusal, rescission, return, transfer, loss and waste are separately recorded |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One qualifying sealed-pack retail handover service |
| How much | 1 Item(s) |
| How well | Matched SKU/region/label/lot and intact original wrapper, verified private nonbusiness retail purpose, surviving final acceptance; no asserted printing performance |
| How long or cycle | Actual receipt through final-valid counter handover and attributable resource/waste terminal stages; all correction history retained |
| reference_flow_link | retail_handover |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Final-valid sealed office-paper pack retail handover service |
| Reference flow property | Count `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual_SKU; region; lot; label_revision; original_ream_ID; intact_factory_wrapper; private_nonbusiness_retail_channel; receiving_and_handover_gates; Q_version; facility_route; source_stage_register; period_and_owner_scope; configuration_ID; sheet dimensions, nominal grammage, positive integer sheet count per original sealed pack, fibre/filler/surface treatment, moisture basis and actual carton child count; configuration_source_ID; configuration_BOM_revision |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_reference | retail_handover | Count | Item(s) | Count unique final-valid complete handovers only; 1 Item(s) is service, not nominal paper net mass. |
| same_reference | all inventory rows |  |  | Every non-reference amount uses an independent actual native numerator and ownership before dividing by Q once; Q=0 is unnormalizable. Each card retains its physical property/unit; kg/h/t*km never become Count. |
| electricity_units | electricity | Net calorific value | MJ | Multiply kWh by 3.6 once to obtain MJ as unit conversion, not an emissions factor; AC identity does not establish provider, voltage or mix. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual shop receiving gate with complete manufacturer-sealed packs and original transit cartons |
| starting_condition_role | foreground_gate |
| product_classification_scope | Narrow retail-service subset of CPC 3.0 62294, excluding 32194 |
| recursive_input_rule | Continuing returns/transfers retain original identity/source responsibility; no new manufacture at each same-original movement |
| upstream_dataset_requirement | Complete native B/D/stage evidence for original sealed W, inbound I, separate carton, assets and each support/terminal source |
| disclosure | Actual SKU/lot/state, site/period, owners/versions and pending science/identity/field conditions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | The category admits separately evidenced configurations of sheet dimensions, nominal grammage, positive integer sheet count per original sealed pack, fibre/filler/surface treatment, moisture basis and actual carton child count. Brand, catalogue model, cultivar name, numerical size and pack count are traceability parameters, not exclusive eligibility gates. Keep the stated product class, retail channel, care/handling, facility and containment route constraints. Freeze configuration_ID=g and its actual complete BOM, original source/denominator and acceptance specification before collection; a changed configuration requires its own identity, source and quantity records. One reference service remains one final-valid complete original handover; internal parts, pills, sheets or pillowcases do not multiply service Q. Bind every concrete product/waste row to one actual g, physical state, flow identity and property/unit; do not bind a multi-configuration mixture to one exemplar UUID or reuse exemplar mass, composition, source vector, performance or emission factor. Additional real materials, carriers or resource routes require their own atomic cards and fixed methods before completeness; unknown is not zero. Reconcile stock, failures, returns and S/F/T/O separately per original and g. Within each homogeneous g use its attributed raw numerator and its own reconciled Q_g; any disclosed mixed-class summary combines only compatible raw exchange identities/properties/units after source ownership, then divides once by the total final-valid services, preserving each g and the mix. It does not establish equal product performance. Q_g=0 has no unit result; its actual attributable failed/idle burden must remain in the original responsibility pool and any applicable mixed total, not be dropped. The classification relation remains narrower; this candidate scope change does not establish accepted mapping, independent scientific approval or resolved flow identity. |  |
| scope_gate | store; cp_accept | Admit only specialist-store walk-in retail to private nonbusiness final consumers, with buyer-purpose and channel evidence; exclude business/wholesale acquisitions even for own use, remote ordering, retailer delivery, printing, opening individual packs, cutting paper sheets, individual-pack repacking, unwrapped bulk sheets, pulp and non-office papers. Opening the original outer transit carton is included and is distinct from cutting paper or opening the sealed individual pack. A later qualifying final-consumer resale of the same intact original remains possible with its complete history. | un-cpc-3-62294; navigator-universal |
| actual_article | failed_original_ream; retail_handover; cp_origin | Freeze actual manufacturer/regionalSKU/label revision/lot/original_ream_ID, original intact wrapper and actual declared white office-paper sheet dimensions, nominal grammage and original-pack sheet count. Brand varies by separately evidenced g; no Navigator/Universal/five-pack-box requirement. Verify supplier full fibre/filler/surface-treatment/processing and paper/wrapper/carton BOM/source boundaries and actual original quantities; class label never proves pure fibre, precise uncoated subclass or nominal area*gsm actual mass. Manufacturer case provides marketed configuration only, not shop/stock/transaction/netmass/lifetime/factor/compliance; marketing jam-free/toner/smoothness claims are not criteria or factors. Actual transit carton count/pack shares must be recorded/conserved per original without assumed5; open only outer cartons, keep sealed packs. Physical specialist private nonbusiness final-consumer/electronic counter pickup and all scope_gate exclusions remain mandatory; no printing/cutting/open-pack/repacking or remote/delivery. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | navigator-universal |
| class_scope | all inventory rows | Reusable class: unused complete original individually sealed packs of white office printing paper with declared sheet dimensions, nominal grammage and sheet count per original pack, physical paper-specialist private nonbusiness counter retail. Brand/SKU, actual paper/fibre/filler/surface-treatment, regional label/lot, manufacturing route, original wrapper and carton count/BOM are g fields, no Navigator/Universal/five-pack-carton gate. The declared format/grammage/sheet count identifies each configuration, never actual net mass, pure-fibre or precise uncoated subclass. One complete original pack is one service, not one service per sheet; actual measured paper/pack moisture-state and source-specific native D/conversion required. Actual outer-carton opening doesn't open/cut individual packs; conserve real carton shares using actual compatible pack count, not default5. No unwrapped/opened/printed/repacked/wholesale/remote/delivery. Define homogeneous configuration g before collection by manufacturer/site/region, actual paper/fibre/filler/surface-treatment identities, papermaking route, regional label/lot, original wrapper/carton BOM and actual child count, measured same-state sealed gross mass and supplier release/acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc-3-62294; navigator-universal |
| foreground_gate | store; support; residual | Start at actual receipt of manufacturer-sealed packs and their original transit cartons at the shop receiving gate. End at final-valid at-counter handover plus all attributable failed/returned/held originals, support lifecycles and retailer-controlled waste stages through verified terminal fate. Consumer transport after pickup and use/disposal of successfully handed-over goods are excluded. Retailer-responsible inward transport of failed originals is restored through origin_restore once. |  |
| eligible_facility | store; cp_energy; cp_assets | This bounded route uses electrical resistance space heating and electrically driven fresh-air ventilation, electronic POS/payment, broadband and CCTV. Before dataset completeness, inspect all served areas, landlord/shared supplies, temporary equipment, standby and closed hours over the whole period: prove no refrigerant circuit, combustion or purchased steam/heat serves this route. Unknown status is incomplete. A site with such equipment is outside this specific route until this PCR is explicitly revised; do not omit necessary resources. No optional bag, paper receipt, online ordering or delivery is supplied; retain observed absence and actual electronic-receipt service evidence. |  |
| complete_sources | cp_assets; cp_network; cp_payment; cp_cleaning; cp_sanitary; cp_intervention; cp_treatment; cp_partial; cp_freight | Every V is a complete independently inspectable native source with declared native unit, independent actual D, actual consumed native extent B, geography/time/state, original stage_ID register and linked underlying resource records. Restore V*B/D before target ownership; never divide V by target deliveries as native D. Collect supplier original power/fuel/material/water, assets/life, labour-support and actual residues/emissions/receiving media plus measurement/calibration/reference/timekeeping resource sources, included transport and terminal stages. Require source-specific inventory and complete disjoint containment, not a fee/emissions factor or unexplained all-support vector. Missing provider/source/denominator remains a completion blocker. |  |
| stage_exclusivity | all inventory rows | Assign every original resource stage exactly once in stage_ID, source_ID, owner_ID, pool_ID and version. Shop AC excludes provider-contained electricity; shop assets exclude provider-owned devices and embedded fixed lights already in building source. No bag/receipt-print source can be assumed zero without full occurrence evidence. Any actual unrepresented material, asset or elementary release blocks applicability/completeness; it cannot be hidden in an existing carrier or residual. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| store | Shop receipt, stock and handover | required | Retain all actual activity | foreground | per reference flow |
| support | Defined shop-support services | required | Fixed native scope and ownership | support | per reference flow |
| residual | Waste custody, freight and treatment | required | Retain executed activity; unknown is not zero | end_of_life | per reference flow |

### Process: Shop receipt, stock and handover (`store`)

#### Inputs

##### Product flows

###### Original factory-sealed white office-paper pack (`failed_original_ream`)

Only originals finally assigned F incur original supplier-gate manufacture W and actual original inbound I here. This is the original sealed input state, not the current damaged waste state.

- Selected flow: Original factory-sealed white office-paper pack
- Flow property / unit: Count / Item(s)
- Amount rule: N_F / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_origin`
- Sources: `navigator-universal`

###### Complete corrugated fibreboard transit carton (`transit_carton`)

Each actually received original outer box is a complete manufactured carton, including its adhesive and original markings, whether later opened, held, lost or condemned; retain its own source and inbound once.

- Selected flow: Complete corrugated fibreboard transit carton
- Flow property / unit: Count / Item(s)
- Amount rule: C_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carton`
- Sources: `navigator-universal`

###### Electricity, alternating current (`electricity`)

Point-of-use AC supplies shop lighting, resistance heating, ventilation, scale, POS, router and camera. Supply voltage, provider and mix remain separate collected qualifiers.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 * K_target / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources:

###### Complete retail-unit building shell and fixed lighting installation (`asset_building`)

Each actual instance a uses its own complete BOM/source, net_floor_m2_h exposure e_a and same-unit lifetime L_a; A_building=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_building times an arbitrary representative source.

- Selected flow: Complete retail-unit building shell and fixed lighting installation
- Flow property / unit: Count / Item(s)
- Amount rule: A_building / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete paper storage rack (`asset_rack`)

Each actual instance a uses its own complete BOM/source, net_shelf_m2_h exposure e_a and same-unit lifetime L_a; A_rack=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_rack times an arbitrary representative source.

- Selected flow: Complete paper storage rack
- Flow property / unit: Count / Item(s)
- Amount rule: A_rack / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete retail checkout counter (`asset_counter`)

Each actual instance a uses its own complete BOM/source, workstation_h exposure e_a and same-unit lifetime L_a; A_counter=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_counter times an arbitrary representative source.

- Selected flow: Complete retail checkout counter
- Flow property / unit: Count / Item(s)
- Amount rule: A_counter / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete manual carton-opening knife (`asset_knife`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_knife=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_knife times an arbitrary representative source.

- Selected flow: Complete manual carton-opening knife
- Flow property / unit: Count / Item(s)
- Amount rule: A_knife / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete manual pallet truck (`asset_truck`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_truck=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_truck times an arbitrary representative source.

- Selected flow: Complete manual pallet truck
- Flow property / unit: Count / Item(s)
- Amount rule: A_truck / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete retail weighing scale (`asset_scale`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_scale=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_scale times an arbitrary representative source.

- Selected flow: Complete retail weighing scale
- Flow property / unit: Count / Item(s)
- Amount rule: A_scale / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete electric resistance space heater (`asset_heater`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_heater=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_heater times an arbitrary representative source.

- Selected flow: Complete electric resistance space heater
- Flow property / unit: Count / Item(s)
- Amount rule: A_heater / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete electric ventilation fan (`asset_fan`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_fan=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_fan times an arbitrary representative source.

- Selected flow: Complete electric ventilation fan
- Flow property / unit: Count / Item(s)
- Amount rule: A_fan / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete electronic POS terminal (`asset_pos`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_pos=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_pos times an arbitrary representative source.

- Selected flow: Complete electronic POS terminal
- Flow property / unit: Count / Item(s)
- Amount rule: A_pos / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete fixed-broadband router (`asset_router`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_router=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_router times an arbitrary representative source.

- Selected flow: Complete fixed-broadband router
- Flow property / unit: Count / Item(s)
- Amount rule: A_router / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

###### Complete shop CCTV system (`asset_camera`)

Each actual instance a uses its own complete BOM/source, device_h exposure e_a and same-unit lifetime L_a; A_camera=sum_a e_a/L_a. The environmental amount is sum_a f_a*V_asset_a, not A_camera times an arbitrary representative source.

- Selected flow: Complete shop CCTV system
- Flow property / unit: Count / Item(s)
- Amount rule: A_camera / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources:

#### Outputs

##### Product flows

###### Final-valid sealed office-paper pack retail handover service (`retail_handover`)

One complete original pack passes SKU/lot/label, physical integrity, retail-channel and final acceptance gates. Nominal sheet count and grammage define the article; they do not measure net kg.

- Selected flow: Final-valid sealed office-paper pack retail handover service
- Flow property / unit: Count / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_accept`
- Sources: `navigator-universal`

### Process: Defined shop-support services (`support`)

#### Inputs

##### Product flows

###### Reserved fixed-broadband access service hour (`broadband`)

Native source includes provider-side access/backbone, data centres, power, equipment, maintenance and terminal stages; shop router and its electricity are excluded.

- Selected flow: Reserved fixed-broadband access service hour
- Flow property / unit: Time / h
- Amount rule: B_net / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources:

###### Electronic payment acquiring account reservation-hour service (`payment`)

A native account reservation-hour includes actual successful, refused, aborted and partial requests and consumed nonprocessing capacity. It excludes the store POS and local electricity.

- Selected flow: Electronic payment acquiring account reservation-hour service
- Flow property / unit: Time / h
- Amount rule: B_pay / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_payment`
- Sources:

###### Dedicated retail-unit cleaning deployment-hour service (`cleaning`)

A complete original dedicated crew deployment includes travel, preparation, waiting, complete/partial cleaning, doses, water, equipment and actual effluent/solid-waste fates. No separate shop cleaning inputs duplicate it.

- Selected flow: Dedicated retail-unit cleaning deployment-hour service
- Flow property / unit: Time / h
- Amount rule: B_clean / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cleaning`
- Sources:

###### Maintained shared staff washroom facility-hour service (`sanitary`)

A defined maintained washroom service contains water, soap, toilet paper, fixtures, lighting, cleaning, wastewater and terminal residues. Store floor and shop cleaning are outside it.

- Selected flow: Maintained shared staff washroom facility-hour service
- Flow property / unit: Time / h
- Amount rule: B_san / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sanitary`
- Sources:

###### Dedicated retail-asset maintenance and calibration deployment-hour service (`intervention`)

Each intervention has one asset_ID and objective; its source includes actual parts, test weights/reference equipment, calibration, energy, technician travel, preparation, failed/partial work and fates. No certificate or mechanical clock is environmentally free.

- Selected flow: Dedicated retail-asset maintenance and calibration deployment-hour service
- Flow property / unit: Time / h
- Amount rule: B_int / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intervention`
- Sources:

### Process: Waste custody, freight and treatment (`residual`)

#### Inputs

##### Product flows

###### Complete recovered-fibre treatment service for unusable complete office-paper packs (`treat_ream`)

Only independently matched unique original pre-treatment portions with evidenced complete final processing enter U; dispatch and receiver intake are not completion.

- Selected flow: Complete recovered-fibre treatment service for unusable complete office-paper packs
- Flow property / unit: Mass / kg
- Amount rule: U_ream / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources:

###### Complete recovered-fibre treatment service for used complete corrugated cartons (`treat_carton`)

Only independently matched unique original pre-treatment portions with evidenced complete final processing enter U; dispatch and receiver intake are not completion.

- Selected flow: Complete recovered-fibre treatment service for used complete corrugated cartons
- Flow property / unit: Mass / kg
- Amount rule: U_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources:

###### Dedicated recovered-fibre line partial-execution and preparation-hour service (`partial_treatment`)

Actual dedicated job clocks cover preparation, waiting and unfinished processing, including when U=0. Stage IDs prevent a later completed source from charging these resources again.

- Selected flow: Dedicated recovered-fibre line partial-execution and preparation-hour service
- Flow property / unit: Time / h
- Amount rule: H_partial / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_partial`
- Sources:

###### Mass-constrained loaded waste-road freight (`freight_loaded`)

Separate actual native stage sources include vehicle manufacture, operation, driver-support, maintenance and terminal responsibility. This row is disjoint from original merchandise inbound I and receiver preparation/processing.

- Selected flow: Mass-constrained loaded waste-road freight
- Flow property / unit: Mass-distance / t*km
- Amount rule: T_loaded / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources:

###### Empty waste-vehicle repositioning service (`freight_empty`)

Separate actual native stage sources include vehicle manufacture, operation, driver-support, maintenance and terminal responsibility. This row is disjoint from original merchandise inbound I and receiver preparation/processing.

- Selected flow: Empty waste-vehicle repositioning service
- Flow property / unit: Distance / km
- Amount rule: K_empty / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources:

###### Waste-vehicle actual stationary service (`freight_idle`)

Separate actual native stage sources include vehicle manufacture, operation, driver-support, maintenance and terminal responsibility. This row is disjoint from original merchandise inbound I and receiver preparation/processing.

- Selected flow: Waste-vehicle actual stationary service
- Flow property / unit: Time / h
- Amount rule: H_idle / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_freight`
- Sources:

#### Outputs

##### Waste flows

###### Unusable complete office-paper pack (`waste_ream`)

The actual whole carrier leaves store custody. Original supplier input is sealed; the current rejected object may have a damaged seal but must retain the entire original paper/packaging object and be admitted by the actual receiver for its observed seal/moisture/soil state; paper, wrapper, adhesive and contained substances are not duplicated as separate waste or emissions. Current measured mass is independent of original source responsibility.

- Selected flow: Unusable complete office-paper pack
- Flow property / unit: Mass / kg
- Amount rule: D_ream / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carriers`
- Sources:

###### Used complete corrugated fibreboard transit carton (`waste_carton`)

The actual used empty transit carton leaves store custody after opening; it retains the complete original corrugated components, adhesive and markings. Record its actual opened/folded condition, current measured mass, moisture/soil/contamination state and actual receiver admission for that state. This is an opened empty carton, not an original sealed paper pack. The whole carrier and its contained substances are not duplicated as separate waste or emissions; current mass remains independent of original complete-carton manufacture and inbound responsibility.

- Selected flow: Used complete corrugated fibreboard transit carton
- Flow property / unit: Mass / kg
- Amount rule: D_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carriers`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| owner_priority | all inventory rows | Use directly metered physical subdivision first. Retain original owner allocations before knowing success. Every remaining shared layer uses the fixed same-unit driver below for all beneficiaries, failures, empty/idle/reserved scopes and non-target purposes; its independently observed complete denominator must be positive for positive source activity. Shares sum to one over all owners; unknown shares are incomplete and cannot be renormalized or assigned to the last beneficiary. |  |
| origin_partition | failed_original_ream; cp_origin | Each original_ream_ID has one exclusive terminal responsibility S (final-valid qualifying handover), F (final retail condemnation/confirmed loss), T (continuing supplier return/transfer with preserved source liability) or O (open/held unresolved). Merchandise production for S is excluded from this incremental service, not credited; F carries W and actual inbound I once; T/O retain unresolved responsibility until later disposition. Never discard T/O source history or add manufacture for later same-original resale. W covers the complete sealed pack at supplier dispatch and explicitly excludes outer carton source. Supplier-return reuse has no automatic credit; later F reclassifies the original source and old pools. |  |
| asset_owner_map | cp_assets | For building a use surveyed net floor polygons within the actual retail unit, unioning overlap and subtracting holes. For rack a do the same WITHIN each shelf_level_ID then sum distinct level areas even when XY overlaps. For counter a use actual reserved workstation-hours. Opening knife, truck, scale, heater, fan, POS, router and complete camera system use physical device-hours, one actual object clock and original reservation owners. Within interval i, duration_i=interval_end_i-interval_start_i seconds and h_i=duration_i/3600; e_a_target=sum_i area_a_i*h_i*share_a_i for building/rack, or sum_i h_i*share_a_i for other assets. Shares are actual reserved floor/level/workstation/device allocations to every original purpose, including idle periods; these are not revenue or delivered-count shares. Separate instances use distinct sources, quantities sum_a f_a and vectors sum_a f_a*V_asset_a. |  |
| asset_lifetime | cp_assets; cp_intervention | For each actual a, f_a=e_a_target/L_a with independently evidenced expected total service exposure L_a in the identical physical dimension and level/configuration set. L_a must cover cumulative observed all-period/all-owner exposure; sum_owner_period f_a<=1. V_asset_a is the restored single-instance source V_source_a*native_B_a/native_D_a and contains the complete asset BOM manufacture, installation and separately identified terminal lifecycle stage, excluding operation and intervention sources. Terminal responsibility is the lifetime share once, never f_a squared or the retirement period only. At retirement replace expected L_a with final actual total E_a, and replace the actual terminal stage in V_source_a and recompute V_asset_a; retain signed corrections to every old pool and old Q. Revised V_source_a or life reopens the complete history. No representative unit mass or speculative terminal fate is invented; an absent supported lifecycle component remains pending. |  |
| service_owners | support; cp_staff | Network and payment use actual reserved connection/account h across all native beneficiaries, including nonprocessing and failed/partial attempts; stage sources contain only their provider-side boundary. Dedicated cleaning job deployment person-h includes all actual crew travel/preparation/wait/execution/closure clocks; a shared crew requires physically separate original job clocks, not a total divided by cleaned area. Washroom facility-h is allocated each interval by explicitly reserved accessor person-h across every actual entitled owner; actual staff person_ID must link its original shift_ID, visitors/customers have their own measured access windows and cannot borrow staff shifts. Keep idle reserved entitlement owners. Retail staff timelines are partitioned by original task/reservation owner, covering receiving/opening, sale, failure, stock, administration and idle. H_staff is exclusively an ownership/reconciliation driver, not a Product labour input or independently purchased staffing service. Do not attach generic labour backgrounds or wage-emission factors or duplicate employee support already in the defined sources; commuting and meals are excluded. |  |
| intervention_owners | intervention; cp_intervention | Every asset intervention j has complete actual deployed person-h B_j, native D_j in person-h and a complete stage source V_j. Attribute the restored V_j*B_j/D_j to post-intervention beneficiaries using each same-unit exposure e_j/L_remaining_j and full remaining-life owner history; f_j=0 before intervention. Calibration/measurement jobs include actual weights, reference apparatus, energy state, timekeeping, technician support and transport, either within this source or an exact disjoint parent stage. A contained-stage correction replaces that stage V inside the original source and propagates to old owners/Q; D changes only on an independent actual native measurement correction. |  |
| no_credit | residual; cp_treatment | No economic allocation, avoided-product credit or automatic recovery credit is applied. Physical waste, source responsibility and treatment-service activity are distinct ledgers. A return never creates a second original goods/carton input; independently measured treatment activity from historical stock remains even when current D=0. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | store | all inventory rows | Supplier identity, original configuration and receipt evidence | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | Before admission record the actual label, complete supplier BOM and source scope for each configuration; verify original receipt, component count and packaging state. Record every parameter required by scope_parameters and the reference qualifiers; verify rather than copy a catalogue example. | Actual declared dimensions/counts; independently measured same-state kg where applicable; each source native unit retained | Every original receipt and configuration/source/BOM revision | Full original cohort, including failed/returned/held originals and corrections | Actual admitted specialist-store route and its source suppliers | Stratify by configuration_ID and original source; reconcile each original once and preserve failed/zero-output strata. No nominal-to-actual mass substitution or averaging across incompatible source identities. | Matched lot/label/BOM, independent measurements, source boundaries, original IDs and recorded unresolved gaps |
| cp_accept | store | retail_handover | immutable linked original ledger | ledger_ID; record_ID; original_ream_ID; SKU; region; lot; label_revision; intact_status; order_ID; customer_purpose; channel; gate_time; acceptance_ID; physical_event; financial_event; rescission_status; final_state; pool_ID; version | Shop custodian records every actual original handover/refusal/physical return/no-movement correction and payment status at the counter, with buyer retail-purpose evidence. Final review independently links originals and unique surviving acceptance; retain correction lineage and all old Q. Aggregation method: Q=sum unique final-valid original acceptances; per reference flow | Item(s); timestamps; categorical states | Every event and final close | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Counter evidence, SKU/label photos, signed handover and history audit |
| cp_origin | store | failed_original_ream | immutable linked original ledger |ledger_ID; record_ID; original_ream_ID; receiving_ID; supplier_gate; SKU; lot; gate_gross_kg; W_source_ID; W_B; W_D; W_V; I_source_ID; I_leg_ID; I_stage_type; I_all_cargo_kg; I_owner_gross_kg; I_reserved_kg; I_all_reserved_kg; I_distance_km; I_clock_start; I_clock_end; I_B; I_D; I_V; native_unit; stage_ID; terminal_SFTO; source_owner_ID; pool_ID; version;configuration_g;manufacturer_site_ID;paper_fibre_filler_record_ID;surface_treatment_record_ID;papermaking_route;wrapper_BOM_ID;actual_moisture_state;regional_release_ID |Supplier source custodian independently records actual original sealed-pack gross kg at each native inbound loading gate in I_owner_gross_kg with all-owner payload kg; shop receiving gross kg is a separate QA observation, never a substitute for a different original state. Receiving custodian freezes one original ID and actual receiving gross kg on a calibrated scale without opening the factory pack, links supplier original sealed-object source W and actual transport I. Supplier source custodian provides independent native unit/B/D and stage inventory; never infer W from current waste kg. Full sealed pack W includes original wrapper but excludes outer carton. Original inbound I is a disjoint set of actual loaded t*km, empty km and stationary h stage sources using the same fixed mass-constrained, measured all-cargo/original-reservation kg rules as freight_stages; each native B/D remains in its own unit and includes consumed failed/empty/idle activity. Its original inbound source/leg records are distinct from waste legs, while any shared view reads the same immutable original ledger_ID/record_ID once. The admitted delivery contract retains supplier pallets/strapping/load carriers with the carrier; their manufacture, actual return/reuse and terminal responsibility are included in the original I service, not discarded for free or added again as shop assets/waste. Evidence of a retailer-retained additional carrier blocks this route until explicitly represented. Aggregation method: N_F=count unique F; retain sum_F(W_V*W_B/W_D + sum_stage I_V*I_B/I_D*I_owner_share) then /Q once; per reference flow Record actual configuration_g, manufacturer/site, paper/fibre/filler/surface-treatment identities, papermaking route, wrapper BOM, actual moisture state and regional supplier release from the same lot originals. These are independently evidenced per-class-member fields; nominal grammage/count and the Navigator example never supply actual mass, pure-fibre composition or a universal source. | Item(s); receiving gross kg; W_B/W_D Item(s); I_B/I_D each stage same native t*km, km or h | Every original receipt and each fate change | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Original supplier/BOM and freight records, calibrated scale and source stage audit |
| cp_carton | store | transit_carton | immutable linked original ledger | ledger_ID; record_ID; original_carton_ID; receiving_ID; receipt_time; supplier_packing_record_ID; supplier_packing_count; m0_c; I_carton_load_kg; I_carton_load_gate; I_all_payload_kg; supplier_original_empty_carton_scale_record; opened_full_carton_gross_kg; opened_child_gross_kg; child_original_ream_IDs; purpose_child_count; Wc_source_ID; Wc_B; Wc_D; Wc_V; Ic_source_ID; Ic_stage_type; Ic_owner_reserved_kg; Ic_all_reserved_kg; Ic_B; Ic_D; Ic_V; state; stage_ID; pool_ID; version | At every actual original receipt, the receiving custodian records original_carton_ID, receiving_ID and receipt_time and obtains independent supplier original packing/count and child-purpose evidence, plus the native Wc and original loading-gate Ic sources. This receipt record is required for opened, unopened, held and pre-opening lost/condemned cartons alike; missing packing/count/source evidence is retained as incomplete, never omitted or inferred from nominal capacity. For each carton actually opened, at its actual opening gate weigh the full box, each same original sealed pack and the same complete empty carton on a calibrated scale in one observed unchanged-state opening event. Record m0_c kg as actual first-opening tare QA and reconcile full-box gross minus summed child gross against independently weighed empty carton. An unopened/lost/condemned carton retains its original source/child purposes from independent supplier packing records; opening QA cannot be invented and never determines manufacture or loading-gate I. Record observed state/uncertainty; no components or moisture exchange may be assumed away. Count actual original children; p_c is target original child-purpose count divided by all actual children, including failures, transfers and open stock. If state/components changed before weighing, no substitution with later wet mass is allowed; obtain same-original traceable earlier tare or remain incomplete. Aggregation method: C_carton=sum_c p_c complete original cartons and sum_c p_c*(Wc_V*Wc_B/Wc_D+sum_stage Ic_V*Ic_B/Ic_D*Ic_owner_share), /Q once; per reference flow | m0_c kg; child counts Item(s); Wc_B/Wc_D Item(s); Ic_B/Ic_D each stage same native t*km, km or h | Every actual original receipt and supplier-packing/source verification; every actual first-opening QA; every custody/fate/source correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Matched carton/children, original empty-state mass, supplier native source, stage exclusions |
| cp_energy | store | electricity | immutable linked original ledger | ledger_ID; record_ID; meter_ID; segment_ID; start_time; end_time; start_kWh; end_kWh; correction_kWh; reset_endpoints; submeter_ID; parent_inclusion; branch_asset_ID; reservation_owner; share; supply_voltage; supplier; stage_ID | Energy custodian reads each same-instrument no-reset interval, keeps actual reset/replacement endpoints and signed true-minus-indicated calibration correction once. Subtract only demonstrably included submeters once; disjoint meters stay separate. Direct branches first; shared heater/fan/light circuits use surveyed served net-floor m2*h all-purpose reservation shares; POS/scale/router/camera branches use actual physical device-h reservation shares. Unmetered mixed loads lacking this complete decomposition remain incomplete. Aggregation method: K_target=sum corrected branch kWh*actual all-owner share; 3.6*K_target/Q MJ; per reference flow | kWh; seconds; m2*h or device h for stated branch driver | Every meter interval and reset; full served clock | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Meter installation map, no-reset readings, calibration, landlord/shared/standby/closed-hours coverage |
| cp_assets | store | asset_building; asset_rack; asset_counter; asset_knife; asset_truck; asset_scale; asset_heater; asset_fan; asset_pos; asset_router; asset_camera | immutable linked original ledger | ledger_ID; record_ID; asset_ID; row_id; full_BOM; source_ID; native_B_a; native_D_a; V_source_a; installed_components; shelf_level_ID; surveyed_polygons; holes; interval_start; interval_end; area_a_i; share_a_i; owner_ID; L_a; E_a; terminal_stage_ID; original_pool_ID; version | Asset custodian surveys each physical instance and complete BOM at admission, records each reservation boundary over the whole object clock including storage/idle/closed periods, verifies original independent life evidence and complete source stage inclusion. Derive seconds from endpoints, then h once. Geometry is measured level-by-level. Each lifecycle/source correction recomputes all owners/periods, including old Q. Do not draw display/operational assets from sale stock: this route requires separately procured assets with separate original lineage. Aggregation method: Each row A=sum_a f_a; environmental total=sum_a f_a*V_asset_a, /Q once; per reference flow  The asset_knife view records its own actual complete-knife BOM/source, independent native_B_a/native_D_a, physical device-hour reservation clock and same-unit life under these instance rules. | Item(s); seconds; m2; building/rack m2*h; other assets h; native B/D same unit | At admission, every boundary and source/life/fate correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Instance/source register, surveyed levels, full clocks, life provenance, native source and terminal evidence |
| cp_staff | store | staff_time_owner_driver | immutable linked original ledger | ledger_ID; record_ID; person_ID; original_shift_ID; interval_start; interval_end; task_ID; reservation_owner_ID; original_pool_ID; signed_correction; version | Supervisor partitions each actual shift into nonoverlapping original task/reservation intervals, including failed service and idle responsibility. Same staff record IDs are referenced by washroom entitlement; these views never create duplicate staff time. Aggregation method: H_staff=sum target interval seconds/3600; per reference flow | seconds; h | Every task boundary and shift close | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Independent clock/roster coverage and owner closure |
| cp_network | support | broadband | immutable linked original ledger | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; connection_ID; account_ID; interval_start; interval_end; owner_ID; reserved_share; native_B; native_D; V; stage_ID; native_B_all; measured_owner_extent | IT/source custodian measures actual reserved connection-h for every native connection, failed/idle scopes included. The provider original D is total actually supplied connection-h over its source boundary, not delivered packs or data fees. Retain underlying power, network/server equipment lifecycle, maintenance, transit and source fates, excluding shop router. Define native_B_all as the independently observed complete original source consumed extent, native_B=native_B_all; measured_all_owner_extent=sum measured_owner_extent over every beneficiary in the same unit and source clock. original_owner_share=measured_owner_extent/measured_all_owner_extent; keep all native layers separately. For dedicated cleaning the measured original job has one shop owner so that share=1; for intervention it is post_e/L_remaining instead, with remaining-life all-owner history. No target fraction is applied twice. Aggregation method: B_net=sum reserved target connection h; restored vector=sum V*native_B/native_D*owner_share; per reference flow | h; native connection h | Every original interval/job/stage and correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Complete native source resource/stage register, independent D, original clock and all-owner closure; actual contract/provider still to be acquired |
| cp_payment | support | payment | immutable linked original ledger | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; acquiring_account_ID; request_ID; attempt_ID; request_state; execution_state; interval_start; interval_end; reserved_share; native_B; native_D; V; stage_ID; owner_ID; native_B_all; measured_owner_extent | Payment custodian records each original acquiring request/attempt, status and independent account reservation clocks. An attempt starts at provider receipt of one authorization request; retries have distinct linked attempt IDs. Full failed/partial/no-execution consumed capacity is retained via actual reserved account-h, future unconsumed bookings are excluded. Electronic receipt messaging and its server/network resources are included in the acquiring source. Source D is total actual native account-h over all provider accounts; provider processing/server/network/equipment/support stages are included, merchant POS/local power excluded. Define native_B_all as the independently observed complete original source consumed extent, native_B=native_B_all; measured_all_owner_extent=sum measured_owner_extent over every beneficiary in the same unit and source clock. original_owner_share=measured_owner_extent/measured_all_owner_extent; keep all native layers separately. For dedicated cleaning the measured original job has one shop owner so that share=1; for intervention it is post_e/L_remaining instead, with remaining-life all-owner history. No target fraction is applied twice. Aggregation method: B_pay=sum actual target reserved account h; vector=sum V*native_B/native_D*owner_share; per reference flow | h; native account h | Every original interval/job/stage and correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Complete native source resource/stage register, independent D, original clock and all-owner closure; actual contract/provider still to be acquired |
| cp_cleaning | support | cleaning | immutable linked original ledger | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; job_ID; crew_person_ID; stage_ID; start_time; end_time; execution_state; original_job_owner; native_B; native_D; V; dose_ID; actual_dose; water_record; equipment_ID; effluent_ID; waste_ID; transport_ID; owner_ID; native_B_all; measured_owner_extent | Contract/source custodian records actual dedicated deployment clocks and every original stage resource, with physical doses and water by calibrated measurement, equipment/metrology sources and actual receiver fates. Source includes all deployment stages even no cleaning completes. Direct original dedicated jobs only; shared unseparated work is not eligible. Define native_B_all as the independently observed complete original source consumed extent, native_B=native_B_all; measured_all_owner_extent=sum measured_owner_extent over every beneficiary in the same unit and source clock. original_owner_share=measured_owner_extent/measured_all_owner_extent; keep all native layers separately. For dedicated cleaning the measured original job has one shop owner so that share=1; for intervention it is post_e/L_remaining instead, with remaining-life all-owner history. No target fraction is applied twice. Aggregation method: B_clean=sum target deployed person h; vector=sum V*native_B/native_D; per reference flow | person h; native deployment person h; underlying resource units | Every original interval/job/stage and correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Complete native source resource/stage register, independent D, original clock and all-owner closure; actual contract/provider still to be acquired |
| cp_sanitary | support | sanitary | immutable linked original ledger | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; facility_ID; accessor_person_ID; original_staff_shift_ID; visitor_access_ID; entitlement_start; entitlement_end; reserved_person_share; facility_start; facility_end; native_B; native_D; V; stage_ID; owner_ID; native_B_all; measured_owner_extent | Facility custodian records maintained room clock and all reserved actual accessor entitlement windows. Staff identities link actual shift records in the SAME immutable cp_staff ledger_ID/record_ID; visitors use their own access records. Fixed all-owner reservation person-h shares allocate each facility-hour, including idle entitlement; missing owner/visitor history blocks completeness. Retain measured water, supplies, fixture/source life, lighting, cleaning and effluent/treatment provenance. Define native_B_all as the independently observed complete original source consumed extent, native_B=native_B_all; measured_all_owner_extent=sum measured_owner_extent over every beneficiary in the same unit and source clock. original_owner_share=measured_owner_extent/measured_all_owner_extent; keep all native layers separately. For dedicated cleaning the measured original job has one shop owner so that share=1; for intervention it is post_e/L_remaining instead, with remaining-life all-owner history. No target fraction is applied twice. Aggregation method: B_san=sum facility h*target entitlement share; vector=sum V*native_B/native_D*target entitlement share; per reference flow | facility h; accessor entitlement person h; native facility h | Every original interval/job/stage and correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Complete native source resource/stage register, independent D, original clock and all-owner closure; actual contract/provider still to be acquired |
| cp_intervention | support | intervention | immutable linked original ledger | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; job_ID; asset_ID; objective; stage_ID; technician_ID; start_time; end_time; native_B; native_D; V; part_ID; reference_asset_ID; calibration_resource_ID; energy_state; L_remaining; owner_ID; native_B_all; measured_owner_extent | Maintenance/metrology custodian records each actual dedicated intervention deployment and complete original stages, native source and actual reference/energy state. Source job clock includes travel, preparation, waiting and failed/partial work. Scale calibration and routine verification, shop timekeeper and original measurement-source support are explicitly contained here or a documented exact parent. Post-service same-unit remaining-life exposures allocate resources; revisions replace complete original owner histories. Define native_B_all as the independently observed complete original source consumed extent, native_B=native_B_all; measured_all_owner_extent=sum measured_owner_extent over every beneficiary in the same unit and source clock. original_owner_share=measured_owner_extent/measured_all_owner_extent; keep all native layers separately. For dedicated cleaning the measured original job has one shop owner so that share=1; for intervention it is post_e/L_remaining instead, with remaining-life all-owner history. No target fraction is applied twice. Aggregation method: B_int=sum_j native_B_j*post_e_j/L_remaining_j; vector=sum_j V_j*native_B_j/native_D_j*post_e_j/L_remaining_j; per reference flow | person h; native deployment person h; post_e and L_remaining same exposure unit | Every original interval/job/stage and correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Complete native source resource/stage register, independent D, original clock and all-owner closure; actual contract/provider still to be acquired |
| cp_carriers | residual | waste_ream; waste_carton | immutable linked original ledger | ledger_ID; record_ID; carrier_ID; original_portion_ID; origin_ream_or_carton_ID; owner_ID; state; open_kg; generated_kg; physical_return_kg; measured_state_change_kg; dispatch_kg; confirmed_missing_kg; observed_close_kg; dispatch_ID; return_ID; receiver_ID; pool_ID; version | Shop waste custodian weighs every complete carrier and actual returned subset at the same declared current state/gate on calibrated scales. A returned subset means several complete identified carriers out of a consignment, each independently weighed in its actual state; it never means a fragment, removed wrapper/component or arbitrary kg fraction of one original. Whole pack retains all original sheets and wrapper, whole carton retains its original full components; damaged seal is distinct from completeness. Record actual seal, moisture, soil/contamination and receiver written admission of that actual state; no universal moisture/contamination limit is invented. Nonmatching fragments/components, missing contents or unknown state/admission remain unrepresented/incomplete while all actual activity, custody and original source obligations are retained; they cannot silently become this complete carrier flow. Separate original portions/owners and actual common carrier components, measured owner portions on the SAME state basis. No assumed returned mass fraction. Shop dispatch and receiver intake have distinct original measurements/provenance linked by portion IDs. Independently count and weigh held close; same-retained-portion measured state change is not inferred from balance. Aggregation method: D_ream/D_carton=sum actual outward kg; gross return separately; carrier_ledger closure; per reference flow | kg in declared same current state; timestamps | Every generation, movement, state observation and close | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Calibrated weighing, original carrier/portion lineage, independent closing stock and receiver receipts |
| cp_treatment | residual | treat_ream; treat_carton | immutable linked original ledger | ledger_ID; record_ID; dispatch_ID; intake_ID; original_portion_ID; carrier_ID; intake_R_kg; original_pre_treatment_kg; completion_ID; complete_status; completion_time; source_ID; native_B; native_D; V; completed_U_all; stage_ID; original_owner_ID; original_pool_ID; version | Receiver custodian independently records intake R and unique original pre-treatment portions finally completely processed by its recovered-fibre route, with actual reject/treatment terminal records for wrapper/adhesive/residues. Only full final processing of the admitted complete original carrier with complete child lineage permits U. Internal processing subdivision does not itself complete a fraction of the parent: U records the original pre-treatment mass only when every required child/terminal stage is complete. Receiver intake/handling/actual preparation for unadmitted or later rejected states remains in dedicated partial/nonprocessing sources, with actual return freight and retained ownership; it is never zero by rejection alone. D, R and U are independent. Full source D is all actually completely treated original pre-treatment kg for the same source/state/period, not intake or target U. Record all source resources and every excluded pre-intake/partial stage_ID. Aggregation method: U_ream/U_carton=sum unique completed original kg; vector=sum V*native_B/native_D*matched_owner_U/completed_U_all; per reference flow | kg original pre-treatment state; native completed-U kg | Every independent intake, completed stage and correction | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Independent receiver mass/completion/child-fate evidence and complete native D; receipt alone insufficient |
| cp_partial | residual | partial_treatment | immutable linked original ledger | ledger_ID; record_ID; job_ID; stage_ID; carrier_ID; original_portion_ID; dedicated_line_ID; start_time; end_time; execution_state; native_B; native_D; V; staff_clock_ID; energy_meter_ID; original_owner_ID; original_pool_ID; later_completion_ID; version | Use directly dedicated original job subdivision only. Receiver starts/stops actual line and crew resource clocks at preparation/wait/process/changeover boundaries, physically isolates jobs and includes all no-load/aborted/partial consumed resources and clock/calibration uncertainty. Each interval has one original owner or a documented before-execution reservation owner; unknown gaps or shared unsplit intervals are incomplete. Retain actual source even U=0; future bookings are not consumed hours. Aggregation method: H_partial=sum consumed target stage h; vector=sum V*native_B/native_D; per reference flow | line h; native dedicated-stage h; underlying resource units | Every actual dedicated stage boundary | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Physical isolation, complete job clocks/meters and signed stage replacement lineage |
| cp_freight | residual | freight_loaded; freight_empty; freight_idle | immutable linked original ledger | ledger_ID; record_ID; carrier_job_ID; leg_ID; stage_ID; loading_gate; unloading_gate; all_cargo_kg; owner_portion_kg; actual_distance_km; reservation_owner_kg; all_reserved_kg; start_time; end_time; loaded_native_B; loaded_native_D; loaded_V; empty_native_B; empty_native_D; empty_V; idle_native_B; idle_native_D; idle_V; original_pool_ID; version | Transport custodian admits mass-constrained road collection only with load/axle/capacity evidence; no volume-constrained mixed cargo. For each actual loaded leg, all same-state weighed owner cargo kg and route distance give t*km. Actual empty km and stationary h have independent stage sources and before-execution booked waste-carrier kg purpose shares over all original jobs, including cancelled/failed reservations that consumed activity. A missing/nonpositive all-reserved denominator blocks a positive empty/idle source. Aggregation method: T_loaded=sum owner_portion_kg*km/1000; K_empty=sum empty_km*reservation_share; H_idle=sum seconds/3600*reservation_share; respective V*B/D then owner share; per reference flow | cargo kg; km; seconds/h; native loaded t*km, empty km, stationary h | Every leg, load change and actual stationary interval | Entire declared period, closed/standby, historical corrections and terminal stages | Shop and exact named source/receiver boundaries | per reference flow | Same-state all-cargo weighing, distance/clock evidence, mass constraint, reserved all-job map and stage separation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| final_acceptance | retail_handover | Q=sum unique original_ream_ID with surviving final-valid qualifying acceptance. A price-only adjustment or partial refund preserving handover leaves Q unchanged. Full rescission without movement removes that acceptance; physical return removes it and changes custody separately. Refusal, cancellation, repeat attempts, internal transfer and failure add no Q. A later qualifying same-original resale replaces the previous acceptance and old pool history, never deletes consumed resources. Q=0 retains every numerator unnormalizable. | cp_accept; original_ream_ID; acceptance_ID; rescission_status; final_state; physical_event; financial_event | Q |  |
| origin_restore | failed_original_ream | N_F=count unique terminal F originals; W_F=sum_F W_V*W_B/W_D; I_F=sum_F sum_stage (I_V*I_B/I_D)*I_owner_share. I_B is the independently observed complete actual original stage extent before ownership: loaded all-cargo kg*actual km/1000, empty actual km, or stationary actual seconds/3600. I_owner_share=I_owner_gross_kg/I_all_cargo_kg for loaded stages and I_reserved_kg/I_all_reserved_kg for empty/stationary stages, using original before-execution reservations and all purposes. These are source-to-original shares, not another normalization by Q. Native W_D and I_D are independently measured complete provider references, each actual B restores the original full source extent before target ownership. W uses the complete factory-sealed pack count as its fixed native unit: W_D is independently measured actual complete matching packs in the native source, W_B is the actual original complete pack count. A mass-only paper source without the complete sealed-object source and its primary packing inventory is insufficient; never use nominal grammage times sheets or later wet waste. Direct original inbound carrier shares use actual original same-loading-gate I_owner_gross_kg across all carrier beneficiaries including failures/idle purposes; failed input environmental amount=(W_F+I_F)/Q once. Prove any bundled inbound stage and exclude it from a second I source. | cp_origin; N_F; W_B; W_D; W_V; I_B; I_D; I_V; I_owner_gross_kg; I_all_cargo_kg; I_reserved_kg; I_all_reserved_kg; I_distance_km; I_clock_start; I_clock_end; terminal_SFTO; Q; cp_accept | failed_original_ream |  |
| carton_origin | transit_carton | p_c=target original child-purpose count/all actual original children; C_carton=sum_c p_c complete original cartons; Carton manufacture has fixed native unit complete carton count: Wc_B is the actual count of this complete original carton and Wc_D is independently measured all complete cartons in its native source, not estimated material kg. Original inbound Ic uses I_carton_load_kg from the actual same-original empty-carton weighing at the supplier packing/loading gate, linked before contents are packed, as its share of independently measured all-owner payload kg on each applicable original leg; Native Ic_B is the complete independently observed loaded t*km, empty km or stationary h stage extent before target ownership; Ic_owner_share=I_carton_load_kg/I_all_payload_kg for each loaded leg, or Ic_owner_reserved_kg/Ic_all_reserved_kg for empty/stationary legs. Restore each Ic_V*Ic_B/Ic_D before this source-to-carton share; p_c is then the distinct carton-to-original-purpose layer, each used once. Native loaded/empty/stationary sources follow the fixed freight_stages method. Supplier source/state/clock records preserve any actual stage-specific mass change; a later first-opening tare m0_c is QA only and cannot replace the loading-gate original mass. Unknown original load evidence remains incomplete, including cartons lost before opening. Source amount=sum_c p_c*(Wc_V*Wc_B/Wc_D+sum_stage Ic_V*Ic_B/Ic_D*Ic_owner_share)/Q. Unique original carton IDs remain in exclusive held/opened/lost/condemned/transferred custody states; each actual original receipt assigns its complete-carton manufacture and actual inbound responsibility once to original documented child purposes, including cartons condemned/lost before opening and unopened stock. Original supplier packing/count evidence identifies unopened children; nominal five-pack capacity alone is insufficient. No missing child count/tare/source becomes zero. Dispatch, opening and return never assign manufacture/inbound again. Source object count is independent of current carrier kg. m0_c is first-opening QA; original I_carton_load_kg alone serves the specified inbound gate share. | cp_carton; C_carton; m0_c; I_carton_load_kg; I_all_payload_kg; Ic_owner_reserved_kg; Ic_all_reserved_kg; p_c; purpose_child_count; child_original_ream_IDs; Wc_B; Wc_D; Wc_V; Ic_B; Ic_D; Ic_V; Q; cp_accept | transit_carton |  |
| electricity_meter | electricity | For each same-instrument segment k, corrected_kWh=end_kWh-start_kWh+correction_kWh. Sum disjoint corrected segments, subtract only proved included submeter consumption once, then multiply each branch by its complete actual owner share to get K_target. Actual meter resets/replacements use observed endpoints, no cross-meter subtraction or added reset factor. Electricity=3.6*K_target/Q MJ. | cp_energy; start_kWh; end_kWh; correction_kWh; parent_inclusion; share; K_target; Q; cp_accept | electricity |  |
| asset_exposure | asset_building; asset_rack; asset_counter; asset_knife; asset_truck; asset_scale; asset_heater; asset_fan; asset_pos; asset_router; asset_camera | h_i=(interval_end_i-interval_start_i)/3600; e_a=sum_i area_a_i*h_i*share_a_i for building/rack, or sum_i h_i*share_a_i for other assets. f_a=e_a/L_a; A_row=sum_a f_a; inventory quantity=A_row/Q, vector=sum_a f_a*V_asset_a/Q. Each instance owns one outer clock partition, distinct complete native source and complete life/terminal history; V_asset_a=V_source_a*native_B_a/native_D_a restores one actual instance before f_a. native_B_a is independently evidenced quantity of this complete actual asset in the native source unit, native_D_a is the independent actual source reference. Never apply B/D again after V_asset_a. Never sum an outer timeline again inside each interval. | cp_assets; interval_start; interval_end; area_a_i; share_a_i; L_a; E_a; V_source_a; native_B_a; native_D_a; Q; cp_accept | A_row |  |
| staff_clock | all inventory rows | H_staff=sum target original shift intervals (interval_end-interval_start)/3600, retaining all actual failed/idle/admin reservation portions. This is an ownership and reconciliation driver; any reported driver intensity H_staff/Q is not an inventory exchange or permission to add a generic labour background. | cp_staff; interval_start; interval_end; reservation_owner_ID; Q; cp_accept | H_staff |  |
| network_source | broadband | B_net is the actual target native h from cp_network; normalized activity=B_net/Q; environmental vector=sum original V*native_B/native_D*original_owner_share/Q. Connection-h is the fixed native and allocation unit. | cp_network; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_net |  |
| payment_source | payment | B_pay is the actual target native h from cp_payment; normalized activity=B_pay/Q; environmental vector=sum original V*native_B/native_D*original_owner_share/Q. Account reservation-h includes actually consumed failed/nonprocessing capacity, not only successful transactions. | cp_payment; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_pay |  |
| cleaning_source | cleaning | B_clean is the actual target native h from cp_cleaning; normalized activity=B_clean/Q; environmental vector=sum original V*native_B/native_D*original_owner_share/Q. Dedicated deployment person-h includes travel/preparation/wait/partial consumption; no division by completed cleaned area. | cp_cleaning; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_clean |  |
| sanitary_source | sanitary | B_san is the actual target native h from cp_sanitary; normalized activity=B_san/Q; environmental vector=sum original V*native_B/native_D*original_owner_share/Q. Use all actual staff/visitor accessor entitlement person-h shares over each maintained facility-h; preserve native facility D independently of target share. | cp_sanitary; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_san |  |
| intervention_source | intervention | B_int is the actual target native h from cp_intervention; normalized activity=B_int/Q; environmental vector=sum original V*native_B/native_D*original_owner_share/Q. Apply post_e/L_remaining_j once per original intervention j, separately to each actual source V_j and amount; retain all source/life corrections. | cp_intervention; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_int |  |
| carrier_ledger | waste_ream; waste_carton | predicted_close=open_kg+generated_kg+physical_return_kg+measured_state_change_kg-dispatch_kg-confirmed_missing_kg; residual=observed_close_kg-predicted_close. Positive residual means excess observed stock, negative means shortage; investigate both without inventing transfer, chemical emission, treatment or source share. Actual returns have measured matching portions and gross movements, not negative new waste or credit. D_ream/D_carton=sum actual outward carrier kg, with independent original responsibility history. | cp_carriers; open_kg; generated_kg; physical_return_kg; measured_state_change_kg; dispatch_kg; confirmed_missing_kg; observed_close_kg; Q; cp_accept | D_ream; D_carton |  |
| completed_treatment | treat_ream; treat_carton | U_material=sum unique fully completed original pre-treatment portion kg; native_D=all completed original U kg at the same native source/state; restore full source V*native_B/native_D, then target vector=(restored source)*matched_owner_U/completed_U_all. Do not use intake R, dispatch D or a second destination/composition fraction. The inventory U/Q and vector/Q are separate activity/environmental projections, not two multipliers. Current D=0 with historical U>0 retains U and original owner/Q. | cp_treatment; U_ream; U_carton; native_B; native_D; V; completed_U_all; original_portion_ID; original_owner_ID; Q; cp_accept | treat_ream; treat_carton |  |
| partial_treatment_source | partial_treatment | H_partial=sum actual dedicated consumed stage (end_time-start_time)/3600, vector=sum V*native_B/native_D for those original stages before /Q. Native D is independently measured same dedicated-stage h; no complete-U denominator is used for partial/nonprocessing activity. On later completion replace former partial/full stage records with one disjoint union retaining old owners, source_ID/stage_ID and old Q; do not add the same original stage twice. | cp_partial; start_time; end_time; native_B; native_D; V; stage_ID; later_completion_ID; Q; cp_accept | H_partial |  |
| freight_stages | freight_loaded; freight_empty; freight_idle | For each loaded leg, native target activity=owner_portion_kg*actual_distance_km/1000 t*km and owner share=owner_portion_kg/all_cargo_kg; native source loaded_V*loaded_native_B/loaded_native_D is restored before this share. Empty km and stationary h use independent actual sources and reservation_owner_kg/all_reserved_kg, including consumed cancelled/failed reservations. T_loaded, K_empty and H_idle sum their respective target activities and each is /Q once. Preserve every actual loaded, unloading, post-unload empty return/repositioning and vehicle-idle clock through its real resource end gate. Receiver preparation/wait has its own actual equipment/crew clock and may truly overlap a different vehicle resource. Deduplicate by exact source_ID/stage_ID and resource containment once, not by forcing different resource timestamps to be nonoverlapping; never truncate an actual trip at unloading. | cp_freight; owner_portion_kg; all_cargo_kg; actual_distance_km; reservation_owner_kg; all_reserved_kg; start_time; end_time; loaded_native_B; loaded_native_D; loaded_V; empty_native_B; empty_native_D; empty_V; idle_native_B; idle_native_D; idle_V; Q; cp_accept | T_loaded; K_empty; H_idle |  |
| derived_aliases | all inventory rows | Derived record fields are not independent raw observations: N_F and Q count the specified original fate/acceptance records; p_c comes from actual child-purpose counts; C_carton=sum p_c; K_target comes from corrected metered intervals and actual branch owners; h_i is one endpoint difference/3600; e_a_target=e_a comes from original area/clock/reservation records; A_building/A_rack/A_counter/A_knife/A_truck/A_scale/A_heater/A_fan/A_pos/A_router/A_camera are the class-specific A_row sums. V_asset_a is the restored one-instance source, not another native vector. H_staff, B_net, B_pay, B_clean, B_san, B_int, D_ream, D_carton, U_ream, U_carton, H_partial, T_loaded, K_empty and H_idle are exactly the named rule outputs. measured_all_owner_extent=sum actual same-unit owner extents; original_owner_share is the stated source-specific ratio. post_e uses the SAME cp_assets original intervals strictly after actual intervention time, same asset dimension and complete remaining-life clock; it is not a second raw meter. cumulative_exposure sums original disjoint intervals across all owner/period versions. Inputs may reference these explicitly linked derived aliases, never substitute them as independent measurements. | cp_accept; cp_origin; cp_carton; cp_energy; cp_assets; cp_staff; cp_network; cp_payment; cp_cleaning; cp_sanitary; cp_intervention; cp_carriers; cp_treatment; cp_partial; cp_freight | derived_record_fields |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| pool_time | all inventory rows | Every Q in these rules means the final-valid acceptance denominator of the original owner/pool/version receiving that resource. Group original activity and source history by this key before /Q. A later treatment, source/life correction or return replaces original descendants against their corrected original Q; never normalize historical U or lifetime resources against unrelated current-calendar sales. Q=0 keeps all actual numerator activity and outstanding source obligations incomplete, without carrying it into an invented new cohort. | Original owner/pool/version histories and retained old Q |
| identity | all inventory rows | Exact atomic object/state/role/direction/property/unit must be independently confirmed before binding any missing UUID. Count support is not a flow identity; unknown flow/provider/fate is pending, not zero. | Original official direct-read records and supplier/source evidence |
| metrology | all collection protocols | Each raw record carries instrument/timekeeper ID, calibration/reference source, energy state, actual cadence, coverage, uncertainty, reset/gap observations and responsible custodian. Use only calibrated traceable actual mass/clock/energy readings; no nominal grams-per-sheet or package-count mass conversion. Unknown state changes and gaps stay incomplete; no inferred continuous storage compliance or invented numeric tolerance. | Calibration/source containment and signed uncertainty/gap register |
| versions | all collection protocols | Preserve immutable original ledger_ID/record_ID links. Multiple views of one physical event read the same original once; independent supplier, carrier, shop, receiver, native-source and completion observations retain their distinct provenance. Version replacements recalculate all original descendants, numerator, Q, lifetime/source and fate histories with signed changes. | Original/correction lineage and all-owner reconciliations |
| readiness | all inventory rows | This is candidate methodology. A complete field dataset requires an actual admitted shop, source-qualified providers and assets, every raw amount/denominator/identity/fate and scientific review; this text supplies methods without claiming any acquired eligible contract or compliant site. | Field/source/science review dossier |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | retail_handover; cp_accept | Require one exact original configuration and one surviving final acceptance per original; reconcile physical versus financial-only events, S/F/T/O, Q and old versions. Reject gross sales/revenue/nominal mass as Q. |  |
| validate_sources | all inventory rows | Require exact source and stage containment, independent positive native D for positive activity, actual B, all-owner closure, original W/I/carton separation and no source duplication. Unassigned residual, unknown absence and missing source metrology remain incomplete. |  |
| validate_assets | cp_assets; cp_intervention | Validate complete instances/BOM, identical dimension/configuration of e/L, full interval clocks and level polygons, summed per-instance quantity/vector, cumulative fractions and all-history replacement of source/life/terminal corrections. |  |
| validate_residual | residual | Independently reconcile actual dispatch, gross returns, receiver intake, completed unique U and retained-state stock; positive/negative residual never creates emission or source fraction. Require executed partial/preparation/wait/empty/idle activity when U=0, actual original treatment and freight stage ownership and nonduplicating later completion. |  |
| validate_projection | all inventory rows | Read actual parsed EN and ZH arrays: ordered rows/rules, direction/type/unit/formula/reference_flow basis, protocols/raw inputs, sources and all mandatory rule text must align. Unbound identities and field/science gaps prevent methodology approval; schema/fingerprint/finite measurement checks alone do not approve science or translation. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Retail-service comparisons for this narrow route with the same configuration/channel/gates/reference |
| allowed_use | Incremental retail foreground after identity/field/science review; full merchandise life requires separately joined successful-goods sources without F/carton duplication |
| excluded_use | Generic paper-production data, other categories/channels, printing-performance/compliance approval, or presenting candidate sources as field observations |
| required_metadata | actual_SKU; region; lot; label_revision; original_ream_ID; Q_version; facility_route; source_stage_register; period_and_owner_scope |
| required_quality_disclosure | Unbound cards/native support, source/field/life/terminal/science gaps, Q=0 pools and uncertainty |
| update_trigger | Changed actual SKU/label/state/channel/gates, facility/source/life/metrology/fate or original acceptance; recompute original history |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-3-62294 | official_guidance | United Nations Statistics Division, CPC Version 3.0, subclass 62294, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62294 | Original classification note: goods of group 321 pulp, paper and paperboard, except 32194; classification context only, not product/shop/method qualification. |
| navigator-universal | handbook | The Navigator Company, Navigator Paper — UNIVERSAL 80 g/m², https://navigator-paper.com/en/range/office/universal | Manufacturer configuration facts: A4 210x297 mm, 500 sheets/ream, 5 reams/box; distinguish A3 and FastPack. Marketing supplies no metrology/limit/factor and proves no shop or mass. |
