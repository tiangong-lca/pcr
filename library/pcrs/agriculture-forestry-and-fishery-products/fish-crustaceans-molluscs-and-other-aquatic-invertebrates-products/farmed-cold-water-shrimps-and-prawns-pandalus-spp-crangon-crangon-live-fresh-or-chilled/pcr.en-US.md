---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-cold-water-shrimps-and-prawns-pandalus-spp-crangon-crangon-live-fresh-or-chilled
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Farmed cold-water shrimps and prawns: conditional live, fresh and chilled production method

## 1. Scope and Applicability

This category method covers Pandalus spp. and Crangon crangon produced through actual aquaculture and released raw, live, fresh or chilled, whole or raw dressed. It applies across farms, brands and product sizes, not one supplier or model. Live lots are whole animals; raw deheading/peeling belongs only to fresh/chilled lots. Frozen, thawed-from-frozen, cooked, dried, salted, brined, ornamental, wild-caught harvest and other shrimp taxa are excluded. CPC 04352 defines a possible category, not evidence of a commercial production route. [cpc30-04352]

EUMOFA states that common shrimp and Northern prawn have no aquaculture production; this observation is not extended to every Pandalus species. AWI CranGo describes exploratory closed-facility Crangon husbandry/feed work in 2024–2025 and insufficient evidence for a meaningful cultivation/profitability assessment. It supplies no validated commercial recipe or marketable terminal product. Apply this method only after documenting real species-specific farming intervention, ownership, grow-out, survival and saleable terminal state. A trial with no saleable output is a failed/experimental cohort, not a positive-output industry dataset. Do not substitute warm-water penaeid aquaculture, wild holding alone, a presumed RAS system or a universal feed/density/temperature/yield range. The process design below is a conditional foreground collection specification, not a claim that these inputs constitute typical production. [eumofa-coldwater; awi-crango]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-cold-water-shrimps-and-prawns-pandalus-spp-crangon-crangon-live-fresh-or-chilled |
| classification_refs | CPC 3.0 04352; narrower conditional food-grade subclass; non-food terminal uses are not covered; classification context is not production proof |
| covered_products | Farmed Pandalus spp. and Crangon crangon, raw live whole, fresh or chilled whole/raw dressed |
| excluded_products | Wild harvest; other taxa; frozen/thawed; cooked; dried; salted/brined; ornamental; unevidenced hypothetical commercial output |
| representative_product | A traceable species/state/form cohort at an evidenced farm; no commercial representative supplier established |
| production_route | Verified seed provision and farming intervention; grow-out; harvest; optional raw dressing; live holding or chilling; first saleable release |
| market_state | Live whole or raw fresh/chilled, with head/shell form, temperature and dispatch gate declared; no shelf-life promise |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide raw farmed cold-water shrimp of a declared species/state/form for food |
| How much | 1 kg newly released net saleable wet shrimp mass |
| How well | Verified aquaculture origin and food-quality release; net mass excludes packaging, ice and free/carrying water; no whole/peeled nutritional equivalence |
| How long or cycle | One identified cohort or predeclared homogeneous reporting-period pool through first release; retain complete actual cycles, failures and declared holding intervals |
| reference_flow_link | released_shrimp |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Farmed cold-water shrimps and prawns (Pandalus spp., Crangon crangon), live, fresh or chilled |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | species and taxonomic verification; aquaculture intervention/ownership and seed provenance; site and cohort; trial/commercial status; route and equipment; live/fresh/chilled state; whole/headless/peeled form; time and temperature; drainage and net Q; food-release evidence; sold co-products and wastes; complete cycle and failed cohorts; inventory and inherited burden reconciliation; actual input formulations; discharge species/compartments; upstream supplier compatibility; unresolved UUID and representativeness restrictions |

Required qualifiers travel with dataset metadata or equivalent package fields. The product flow UUID remains blank: generic wild marine biomass, frozen cold-water shrimp, white shrimp and other farmed shrimp search candidates do not establish this identity. Mass identity does not prove origin, species, edible status or provider compatibility.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| net_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Q is total kg of newly first-released net saleable wet shrimp in the declared cohort or homogeneous site/species/state/form/technology reporting pool; keep each underlying cohort identifiable. Calibrated gross-minus-tare weighing follows a documented reproducible drainage protocol. Exclude boxes, liners, ice and free/carrying water; exclude removed heads/shells from a dressed output but retain them in its mass balance. Count-to-mass conversion requires measured lot-specific net mass. |
| one_basis | all inventory rows | Mass, energy or transport service | kg, MJ or t*km | All final cards use per 1 kg reference flow. Preserve raw physical amounts first; select either physical quantities or separately attributed burden-view quantities as defined in §8 and divide by the same pooled Q exactly once. Reference output is 1 kg. Failed attempts enter a predeclared positive-output reporting pool; an entire zero-Q pool is disclosed without normalization. |
| unit_conversion | all inventory rows | Mass, energy or transport service | kg, MJ or t*km | Preserve raw units and meter totals; 1 kWh = 3.6 MJ. Convert volume with documented material-specific density and gas conditions. Freight uses actual kg/1000 × km as t*km, never kg alone. Do not confuse totals/rates, feed wet/dry bases, elemental/ion masses or formulation/active ingredient masses. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable seed/broodstock supply and actual installed farm assets; bought seed retains upstream culture or collection burdens |
| starting_condition_role | foreground_starting_condition |
| product_classification_scope | CPC 3.0 04352; narrower conditional food-grade subclass only; non-food terminal uses excluded; actual-route evidence remains required |
| recursive_input_rule | Purchased same-category shrimp carry inherited cohort burdens. Internal transfers cancel; no burden-free input, recursive new production or double-counted supplier hatchery |
| upstream_dataset_requirement | Verify species, route, product state, geography, technology, period and boundary; missing supplier inventory is explicit and blocks an unqualified cradle-to-gate claim |
| disclosure | Production evidence; conditional equipment and input activation; first-release gate; stock/WIP/FG inherited burdens; actual waste and emission fate; exclusions and gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_actual | category | Require actual farming and saleable-state evidence before use. Neither CPC existence nor research husbandry establishes commercial representativeness; retain experimental and zero-output trials separately. | cpc30-04352; eumofa-coldwater; awi-crango |
| b_complete | production_to_release | This PCR selects seed supply through first saleable release, covering actual integrated hatchery/nursery, grow-out, harvest, optional raw dressing, hygiene, holding/chilling and packaging. Include input production and inbound transport. Chapter 7 of the GHG Product Standard supports attributable-process completeness and disclosure of included capital/non-attributable processes; it does not mandate capital inclusion. This PCR selects actual asset manufacture, construction, maintenance and end treatment with documented service shares and no default capital cutoff. Codex supports husbandry/hygiene only. | ghg-product-standard-2011; codex-fish-practice |
| b_atomic | all_exchanges | Activate a listed conditional card only when present. Before using a real route, add each additional specific chemical, medicine, live feed, fuel, heat supply/return, building material, replacement part, packaging component, transport mode, waste stream and emission species as a separate exchange with its own collection and fate. The example tank, pump, feeds and R134a are not a verified recipe. Direct and treatment routes are mutually reconciled; do not count both upstream provider and duplicated embedded foreground emissions. |  |
| b_gate | cohort_and_reporting_pool | This PCR selects the first saleable-release gate as a disclosed partial production boundary, not a full-life-cycle or GHG-standard conformity claim. Count each new release once; keep opening/closing live stock, WIP and FG physical quantities and inherited burdens separately. Define a homogeneous site/species/state/form/technology reporting-period pool in advance, including all successful and failed attempts and startup/idle services serving it. When pooled Q > 0, include failed-attempt inputs/services in the same numerator; never select only successful tanks. A standalone or whole pool with Q=0 is reported without division. Preserve losses and stock crossings; prior production or reinspection cannot increase Q. Distribution after the first gate, retail, cooking, use and consumer packaging disposal require a separately identified extension. GHG chapter 7 supports explicit boundary/exclusion disclosure; this gate and pooling design are PCR choices. A documented producer reversal corrects the original release. Independent downstream processing keeps the original gate intact and carries its supplier inventory into a separately bounded process. | ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | Installed asset services | required | All actual assets; listed tank/pump conditional on installation | foreground_production | released_shrimp |
| grow | Verified grow-out and water management | required | Actual species-specific farm; no assumed culture recipe | foreground_production | released_shrimp |
| dress | Harvest and optional raw dressing | required | Harvest always; raw deheading/peeling only for declared non-live lots | foreground_production | released_shrimp |
| release | Live holding or chilling and first release | required | Actual separate live or fresh/chilled lot; no freezing | foreground_production | released_shrimp |

Each card is one atomic physical exchange. Product-state/species alternatives describe separate lots, not a mixture to be treated as one interchangeable output. Final quantities share the same declared cohort/reporting-pool denominator; internal transfers cancel in a consolidated model. No numerical industry ranges, feed conversion factors, survival assumptions, equipment lives or emission factors are supplied.

### Process: Installed asset services (`assets`)

#### Inputs

##### Product flows

###### High-density polyethylene rearing tank (`tank`)

Include only when installed; record the complete purchased tank once and attribute its cradle-to-end-of-life burden by documented service use. Do not also count its resin as another input.

- Selected flow: High-density polyethylene rearing tank
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Service-equivalent tank mass for the reporting pool divided once by Q; collect under cp_tank; retain the whole physical asset register separately
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tank`
- Sources: ghg-product-standard-2011

###### Stainless-steel centrifugal pump (`pump`)

Include only an actual complete pump; its production, maintenance and disposal service is attributed separately from metered operating electricity.

The native Pump identity covers complete fluid-pumping equipment, including centrifugal pumps, with its conventional industrial production route retained as an applicability condition; it does not establish stainless-steel grade, duty, lifetime, actual manufacture or a matching provider. Retain this card’s stainless-steel centrifugal specification and verify the actual complete article independently.

- Selected flow: Pump `bbd91be4-dc00-44c2-8bc1-f67ee79174a7`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Service-equivalent pump mass for the reporting pool divided once by Q; collect under cp_pump; retain the whole physical asset register separately
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pump`
- Sources: ghg-product-standard-2011

### Process: Verified grow-out and water management (`grow`)

#### Inputs

##### Product flows

###### Cold-water shrimp juveniles for stocking (`juvenile`)

Record the actual single species and cohort. Bought juveniles retain hatchery and broodstock burdens; wild seed requires its real collection burden and is not proof that harvest is aquaculture. Integrated hatchery records are expanded into separate actual exchanges.

- Selected flow: Cold-water shrimp juveniles for stocking
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_juvenile; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_juvenile`
- Sources: codex-fish-practice

###### Dry formulated crustacean feed (`dry_feed`)

Conditional on actual use; one as-supplied formulation is one exchange. Disclose ingredient supply inventory, moisture and feed losses; no warm-water shrimp feed conversion ratio is assumed.

- Selected flow: Dry formulated crustacean feed
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_dry_feed; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dry_feed`
- Sources: codex-fish-practice

###### Live Artemia nauplii (`artemia`)

Conditional on verified use as live feed, not a presumed requirement. Exclude carrying water from biomass mass; retain its production burden.

The native Artemia identity is generic aquatic-culture biomass; actual supply must match its native Aquaculture production route, including a matching aquaculture/hatchery supply. Wild-collected or other-route Artemia requires a separate concrete row and compatible identity, not this UUID. This native identity does not specify a nauplius stage, drained-live supply state or a supplier. This card remains restricted to measured live nauplii; verify stage, source and carrying-water exclusion independently, without treating the UUID as production evidence.

- Selected flow: Artemia `92299b39-8365-40a9-922e-b0fddd5236b2`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_artemia; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_artemia`
- Sources:

###### Electricity, alternating current (`grow_electricity`)

Meter pumping, aeration, filtration, temperature control and integrated nursery loads actually present; no recirculation technology is presumed.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_grow_electricity; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grow_electricity`
- Sources:

###### Outsourced road freight, refrigerated diesel truck (`inbound_reefer`)

Conditional only on an actual outsourced inbound leg using a refrigerated diesel truck. A distinct service exchange preserves tonne-distance; it is not a mass input. Keep supplier-included legs and own-fleet operations separate; this card does not establish any route distance or provider factor.

- Selected flow: Outsourced road freight, refrigerated diesel truck
- Flow property / unit: Goods transport (mass*distance) `838aaa20-0117-11db-92e3-0800200c9a66` / t*km
- Amount rule: Actual reporting-pool freight service in t*km divided once by Q; collect under cp_inbound_reefer
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_inbound_reefer`
- Sources: ghg-product-standard-2011

###### Sodium bicarbonate (`bicarbonate`)

Conditional on an actual buffering treatment; record whole product mass and purity. Other real additives or medicines require their own specific rows before modelling.

The selected native sodium-bicarbonate identity is explicitly restricted to the primary production route at plant. Use this UUID only for actual supply matching that primary route; purity, preparation, food/animal-use suitability and supplier inventory still require separate evidence. Regenerated or other production routes require their own specific conditional exchange and compatible identity before modelling; do not force them under this UUID.

- Selected flow: Sodium bicarbonate `4aef6625-223e-4097-8b0d-97eb9a3e1cb1`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_bicarbonate; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bicarbonate`
- Sources: codex-fish-practice

###### Compressed oxygen (`oxygen`)

Conditional on actual oxygen supplementation; oxygen supplied is not an environmental oxygen resource extraction.

- Selected flow: Compressed oxygen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_oxygen; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_oxygen`
- Sources:

###### Tap water (`grow_water`)

Record actual purchased cleaning or makeup water; distinguish it from seawater abstraction and internal circulation. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

The native tap-water row identifies treated supply water on a mass basis; it does not certify site water quality or establish treatment, distribution, geography or a provider.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Under cp_grow_water retain physical site kg / Q and the separate attributed plant-supply kg / Q including attributable losses. Never sum these views or add plant supply to a complete delivered provider.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grow_water`
- Sources: codex-fish-practice

##### Elementary flows

###### Water, seawater, from sea (`seawater_in`)

Conditional on direct marine abstraction; purchased treated seawater is a product input instead. Never count recirculated water as repeated abstraction.

The native sea-water record is an elementary resource from water, referenced by Mass; it identifies external marine abstraction only and cannot be reversed into a seawater-discharge UUID.

- Selected flow: sea water `172a3db9-6556-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Divide the whole wet mass of abstracted seawater in kg from cp_seawater_in by Q once. Account for the water component separately in the stage water balance. Keep burden allocation separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_seawater_in`
- Sources:

#### Outputs

##### Product flows

###### Farmed cold-water shrimp, live whole, at harvest (`grown_transfer`)

Internal harvest transfer is matched to dress_input; it is not another reference product or newly created upstream supply.

- Selected flow: Farmed cold-water shrimp, live whole, at harvest
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_grown_transfer; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grown_transfer`
- Sources:

##### Waste flows

###### Dead cold-water shrimp biomass (`mortality`)

Record mortalities removed for treatment separately from harvested product and shell waste; retain their incurred growing burden.

- Selected flow: Dead cold-water shrimp biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_mortality; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mortality`
- Sources: codex-fish-practice

###### Wet aquaculture settling sludge (`sludge`)

Conditional on sludge removal; record wet mass, solids, nutrient contents and treatment, separately from dissolved releases.

The native sludge identity applies only to the matching untreated semi-solid process-sludge interface before treatment; a different treated/dried state requires its own row and matching identity. The native generic sludge interface explicitly leaves moisture, composition, contaminants, hazard status and receiving treatment to the producing/consuming process. It confirms a physical waste/Mass interface only, not aquaculture composition or a treatment provider; keep this card’s wet settling-sludge scope and measurements.

- Selected flow: Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_sludge; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sludge`
- Sources:

##### Elementary flows

###### Ammonium ion, to seawater (`ammonium`)

Only for a documented direct marine discharge of this species. Retain gross outfall and intake loads separately. Total N or P alone establishes neither the ion nor its compartment.

The native ammonium identity is CAS 14798-03-9, Mass, emissions to sea water. It does not identify total nitrogen, ammonia gas, freshwater discharge or ammonium chloride; the measured NH4+ species and marine compartment remain required.

- Selected flow: ammonium `08a91e70-3ddc-11dd-97d5-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Divide gross measured marine outfall kg from cp_ammonium by Q once for physical reporting. Keep any justified net result in the separate attribution view.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ammonium`
- Sources:

###### Orthophosphate ion, to seawater (`phosphate`)

Only for a documented direct marine discharge of this species. Retain gross outfall and intake loads separately. Total N or P alone establishes neither the ion nor its compartment.

The native phosphate identity is CAS 14265-44-2, Mass, emissions to sea water. Use only the matching measured PO4 ion basis; total phosphorus, organic phosphate and freshwater discharge are not interchangeable with this exchange.

- Selected flow: phosphate `08a91e70-3ddc-11dd-978a-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Divide gross measured marine outfall kg from cp_phosphate by Q once for physical reporting. Keep any justified net result in the separate attribution view.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_phosphate`
- Sources:

###### Water, seawater, to sea (`seawater_out`)

Record direct water return only; nutrients are separate species rows. Offsite wastewater treatment uses a waste exchange and its provider, not a simultaneous direct-release route.

- Selected flow: Water, seawater, to sea
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Divide the whole wet mass of directly returned seawater in kg from cp_seawater_out by Q once. Account for the water component separately in the stage water balance. Keep burden allocation separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_seawater_out`
- Sources:

### Process: Harvest and optional raw dressing (`dress`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`dress_electricity`)

Meter actual harvest, grading, raw dressing and cleaning loads; shared meters require a measured service attribution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_dress_electricity; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dress_electricity`
- Sources:

###### Tap water (`dress_water`)

Record actual wash and raw-dressing water and its discharge destination. Use calc_utility_supply to reconcile the plant and delivery boundaries. Activate only for actual external supply.

The native tap-water row identifies treated supply water on a mass basis; actual food-contact water quality, supply boundary and provider compatibility require separate evidence.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Under cp_dress_water retain physical site kg / Q and the separate attributed plant-supply kg / Q including attributable losses. Never sum these views or add plant supply to a complete delivered provider.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dress_water`
- Sources: codex-fish-practice

###### Farmed cold-water shrimp, live whole, at harvest (`dress_input`)

Paired internal receipt from grown_transfer; bought harvest shrimp requires inherited production burden and verified aquaculture provenance.

- Selected flow: Farmed cold-water shrimp, live whole, at harvest
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_dress_input; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dress_input`
- Sources:

###### Returned whole raw farmed cold-water shrimp for dressing (`returned_whole`)

Only a traceable producer return of previously released whole fresh or chilled shrimp accepted for raw dressing. Confirm food eligibility and the reversal. Exclude external purchases, same-form repacking and live harvest receipts. Other actual return forms require separate specific rows.

- Selected flow: Returned whole raw farmed cold-water shrimp for dressing
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Use measured drained returned kg divided once by the destination Q. Pair the internal return with its original lot and retain inherited burdens once under cp_returned_whole.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_returned_whole`
- Sources:

###### Sodium metabisulfite (`metabisulfite`)

Conditional on a documented permitted anti-melanosis treatment. No dose or residue limit is invented; current destination requirements and residue verification are separate obligations.

- Selected flow: Sodium metabisulfite
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_metabisulfite; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_metabisulfite`
- Sources: codex-fish-practice

#### Outputs

##### Product flows

###### Farmed cold-water shrimp, raw, before first release (`prepared_transfer`)

One declared lot is either whole or raw dressed; live release requires whole live animals. Record measured yield and keep each state separate.

- Selected flow: Farmed cold-water shrimp, raw, before first release
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_prepared_transfer; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_prepared_transfer`
- Sources:

##### Waste flows

###### Raw cold-water shrimp heads (`heads`)

Conditional on actual generation and waste status; a traceably sold co-product is recorded separately as a product with the same physical identity and reviewed allocation.

- Selected flow: Raw cold-water shrimp heads
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_heads; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_heads`
- Sources:

###### Raw cold-water shrimp shells (`shells`)

Conditional on actual generation and waste status; a traceably sold co-product is recorded separately as a product with the same physical identity and reviewed allocation.

- Selected flow: Raw cold-water shrimp shells
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_shells; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_shells`
- Sources:

###### Rejected raw cold-water shrimp (`rejects`)

Conditional on actual generation and waste status; a traceably sold co-product is recorded separately as a product with the same physical identity and reviewed allocation.

- Selected flow: Rejected raw cold-water shrimp
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_rejects; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rejects`
- Sources:

###### Raw shrimp washing wastewater (`wastewater`)

Conditional on offsite treatment; declare actual dissolved and suspended load and the treatment provider. Direct emissions use independently identified species/compartments instead.

- Selected flow: Raw shrimp washing wastewater
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Divide the whole wet mass of mixed wastewater handed to the treatment provider in kg from cp_wastewater by Q once. Account for the water component separately in the stage water balance. Keep burden allocation separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wastewater`
- Sources:

### Process: Live holding or chilling and first release (`release`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`cold_electricity`)

Meter actual chilling or live-holding and pre-release cold storage; cooling shrimp is not freezing.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_cold_electricity; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cold_electricity`
- Sources:

###### Farmed cold-water shrimp, raw, before first release (`release_input`)

Match prepared_transfer to the identical lot and product form; internal stage transfer cancels on consolidation.

- Selected flow: Farmed cold-water shrimp, raw, before first release
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_release_input; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release_input`
- Sources:

###### 1,1,1,2-Tetrafluoroethane, refrigerant supply (`r134a_supply`)

Conditional only on R134a equipment actually installed and on externally supplied refrigerant matching the selected native conventional chemical-synthesis route at plant. This row covers synthesis-route initial charge and maintenance supply in separate accounts; it does not cover external reclaimed or other-route refrigerant. Use the distinct reclaimed makeup/initial rows below where applicable; other actual routes require their own specific rows and compatible identities. Exclude pre-use losses accounted for under calc_handling_supply.

Retain physical initial charged kg in the equipment register. If the complete equipment provider already includes the matching initial synthesis-supply burden, do not duplicate it; otherwise attribute that one-time supply by the same lifetime-service share as the equipment. Actual synthesis-route maintenance issues remain actual operating quantities. The native chemical-synthesis restriction is binding identity scope, not merely an unverified provider choice. Actual purity, geography, packaging, charging losses and compatible supplier inventory remain separate checks. Onsite recovered recharge remains an internal transfer with actual recovery processing, not a purchase.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Synthesis-route service-attributed unembedded initial supply plus actual synthesis-route external maintenance supply, divided once by Q; collect under cp_r134a_supply; preserve the physical charge ledger
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_supply`
- Sources: ghg-product-standard-2011

###### Externally reclaimed R134a for cold-room leakage makeup (`r134a_reclaimed_makeup`)

Conditional only on documented externally reclaimed, charging-suitable R134a supplied for leakage makeup of actual industrial cold-room/freezer equipment. The selected native makeup identity is not restricted to virgin origin, but its industrial cold-room/freezer makeup purpose remains binding. It does not cover initial fill, other equipment purposes, collected spent refrigerant or untreated waste. Independently verify reclamation source, purity/grade, supplier reclamation process and upstream allocation/boundary; the UUID does not prove those facts and reclamation is not assumed burden-free. This row records external purchases/issues only; onsite recovered-store recharge is an internal transfer and cannot enter it. No freezing of the shrimp product is implied by the equipment identity. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: Refrigerant R134a `a4facd51-1e5c-422e-8461-e9562c045164`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual external reclaimed cold-room makeup issued from route-separated stocks, divided once by Q; collect under cp_r134a_reclaimed_makeup
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_r134a_reclaimed_makeup`
- Sources: ghg-product-standard-2011

###### Externally reclaimed R134a for initial charge (`r134a_reclaimed_initial`)

Conditional on actual externally reclaimed, charging-suitable R134a used for initial equipment fill. This is a concrete product supply, not collected spent/waste refrigerant or onsite recovered-store recharge. The native synthesis UUID and makeup-only UUID do not identify this route/use; its product UUID remains unresolved. Verify reclamation grade/source, actual supplier processing, inherited/reclamation burdens and boundary before model use. Keep physical initial kg unchanged; attribute only unembedded one-time supply burden by equipment lifetime service, with no duplicate charge already inside the capital provider. Exclude pre-use losses accounted for under calc_handling_supply.

- Selected flow: Externally reclaimed R134a refrigerant for initial charge
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Service-attributed unembedded external reclaimed initial supply, divided once by Q; collect under cp_r134a_reclaimed_initial; retain actual physical initial charge
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_r134a_reclaimed_initial`
- Sources: ghg-product-standard-2011

###### Synthetic R134a supply lost before charging (`r134a_synthetic_handling`)

Only confirmed loss of externally supplied, conventionally synthesized R134a after receipt and before first use of that lot. Verify the at-plant route, grade and provider coverage. Exclude refrigerant actually charged, returned or carried forward. Apply the route-specific stock balance in calc_handling_supply.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the attributable unembedded supply lost on this route from cp_r134a_handling, divided by Q once. Keep physical loss and direct release separate from this input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_handling`
- Sources: ghg-product-standard-2011

###### Reclaimed R134a supply lost before charging (`r134a_reclaimed_handling`)

Only externally reclaimed, charging-grade R134a lost after receipt and before the lot is first used. Verify reclamation and upstream coverage. Exclude spent refrigerant, internal recovery and charged quantities. The synthesis and freezer make-up identities do not establish this product UUID. Apply the route-specific stock balance in calc_handling_supply.

- Selected flow: Externally reclaimed R134a, charging grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the attributable unembedded supply lost on this route from cp_r134a_handling, divided by Q once. Keep physical loss and direct release separate from this input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a_handling`
- Sources: ghg-product-standard-2011

###### Purchased water ice (`ice`)

Conditional on purchased ice for fresh/chilled product; ice is excluded from product mass. Onsite ice uses its own water and electricity inputs instead.

The selected native Ice identity is restricted to industrial water ice made by mechanical refrigeration; activate it only for matching actual supply. Natural ice or other production routes need separate concrete exchanges and matching identities. This is a physical product identity only; actual source water, food-contact suitability, refrigeration process and provider must be checked independently.

- Selected flow: Ice `24f9f87d-3f3e-49cb-9413-c7471f5d290b`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_ice; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ice`
- Sources: codex-fish-practice

###### Expanded polystyrene insulated box (`eps`)

Conditional on actual packaging; retain box manufacture and producer-controlled packaging waste treatment.

- Selected flow: Expanded polystyrene insulated box
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Record full physical EPS issues per Q separately. For reusable boxes use only the manufacturing share from documented trips under cp_eps per Q in the burden view.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_eps`
- Sources:

###### Low-density polyethylene liner (`liner`)

Conditional on the actual liner; it is separate from the insulated box and never counted in shrimp net mass.

- Selected flow: Low-density polyethylene liner
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_liner; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_liner`
- Sources:

#### Outputs

##### Product flows

###### Farmed cold-water shrimps and prawns (Pandalus spp., Crangon crangon), live, fresh or chilled (`released_shrimp`)

One separate species/state/form cohort, or its predeclared homogeneous reporting pool, at first documented saleable release. The reference product UUID is unresolved; a wild resource, frozen product or warm-water shrimp is not a substitute.

- Selected flow: Farmed cold-water shrimps and prawns (Pandalus spp., Crangon crangon), live, fresh or chilled
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: 1 kg
- Value mode: Fixed reference (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_released_shrimp`
- Sources: cpc30-04352; codex-fish-practice

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a`)

Conditional only on equipment actually charged with R134a; no refrigerant choice or default leakage rate is prescribed. Other installed refrigerants require separate species cards.

The native HFC-134a elementary record is CAS 811-97-2, Mass, emissions to air unspecified; it is not a product-supply flow. The record supplies no official Chinese baseName, so retain HFC-134a as its native display rather than inventing one. The dataset must still declare the actual air-release context.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Unallocated physical exchange of the declared reporting pool divided once by its net saleable mass Q; collect under cp_r134a; keep burden allocation in the separate linked view
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_r134a`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_separate | all_processes | Keep an unallocated physical ledger of every purchase, transfer, stock, product, co-product, waste and emission; never multiply physical heads/shells, transfers or waste masses by economic/service shares to force a balance. Assign upstream and common-process burden vectors separately by direct metering/subdivision first, then justified causal drivers; if allocation is unavoidable use documented physical relationships, or economic/other justified relationships when these cannot be established. Record factors and ensure applicable shares sum to one. Physical-inventory and attributed-LCI views are alternative linked views, never additive totals. GHG chapter 9 supports this burden-allocation hierarchy; the separate-ledger implementation and asset service driver are PCR choices. | ghg-product-standard-2011 |
| a_dress | dressing_coproducts | Retain actual unallocated masses and waste/product status of heads, shells and rejects. For valuable co-products, preserve their burden vector and the chosen physical or justified economic allocation basis; if causal evidence is insufficient, disclose that gap and report mass/economic sensitivities without claiming universal causality. Use same-period net prices and measured sale quantities. Allocation changes attributed burdens only, not the raw dressing mass balance or measured yield. The Asian study supplies a sensitivity precedent, not a cold-water shrimp factor. | ghg-product-standard-2011; asian-aquaculture-2015 |
| a_loss | all_losses | Retain the physical mortality/waste masses and their incurred production/treatment burdens; no production burden is allocated to valueless waste as though it were a saleable co-product. GHG chapter 9 supports retaining waste treatment in the product system. This attributional PCR additionally selects no assumed avoided-feed, sequestration, nutrient-removal or substitution credit; those restrictions are PCR choices, not a claim that the source prescribes every possible LCA scenario. Disclose separate consequential scenarios. | ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

The aggregation label is the final reporting destination only. Maintain (1) the complete unallocated physical/stock/yield ledger and (2) its linked upstream/common-burden vector with separate service/co-product factors. The physical view reports actual transfer, head/shell, waste and emission quantities; the attributed-LCI view applies factors only to eligible burdens, never overwriting those physical records. Do not add the two views together. Asset and initial-charge service-equivalent quantities are explicitly derived from the separate physical asset register. Only the final normalization divides by the same pooled Q.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_tank | assets | tank | foreground_record | asset ID; whole net mass m; installation/retirement; documented total lifetime service H_life; reporting-pool service H_pool including failed attempts; duty basis; measured completed service; expected remaining service evidence; replacements; supplier included materials/initial charge/end treatment | Weigh or obtain traceable whole-asset mass; meter service on one justified basis throughout. For operating assets, H_life = recorded past service + evidenced remaining service; retain estimate source, uncertainty and sensitivity, reconcile at retirement. Share=H_pool/H_life; service-equivalent kg=m×share; no whole tank plus resin duplication. | kg | installation; each service interval; replacement; retirement | full lifetime register and complete reporting pool | identified tank and all users/pools | per reference flow | weighing, supplier boundary, service logs, lifetime assumption and sensitivity; cumulative shares ≤1; explain unused/retired capacity |
| cp_pump | assets | pump | foreground_record | pump ID; whole net mass m; duty/load; installation/retirement; matched-load lifetime service H_life; reporting-pool service H_pool including failed attempts; maintenance; replacement; upstream boundary | Obtain whole-pump mass and meter service at matched load; use justified load-weighted hours where loads vary. H_life combines recorded past and evidenced remaining service, with uncertainty and retirement true-up. Service-equivalent kg=m×H_pool/H_life. Operating electricity remains separately metered; parts already inside the whole provider are not counted again. | kg | installation; each service interval; replacement; retirement | full lifetime register and complete reporting pool | identified pump and all users/pools | per reference flow | asset bill, service/load logs, supplier inventory, lifetime denominator evidence and sensitivity; cumulative shares ≤1 |
| cp_juvenile | grow | juvenile | foreground_record | species; cohort; origin; stock number; measured wet mass; supplier hatchery inventory; internal hatchery activities | Species/provenance records and count plus representative calibrated weighing; require actual growth/intervention and ownership records. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_dry_feed | grow | dry_feed | foreground_record | formulation; lot; opening stock; receipts; closing stock; returns; spilled feed; dry matter | Reconcile feed weigh-out and inventory records; distinguish dry and moist feed bases and record medicated feed separately. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_artemia | grow | artemia | foreground_record | supplier; live-feed lot; drained wet biomass; carrier water; live-feed production inventory | Weigh representative drained live-feed samples and reconcile feeding logs; document drainage method and variability. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_grow_electricity | grow | grow_electricity | foreground_record | meter ID; opening/closing kWh; timestamps; operation; shared-service driver; supplier voltage and mix | Read calibrated submeter totals; separate purchased-ice embodied energy and keep original units; convert kWh to MJ once. | MJ | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_dress_electricity | dress | dress_electricity | foreground_record | meter ID; opening/closing kWh; timestamps; operation; shared-service driver; supplier voltage and mix | Read calibrated submeter totals; separate purchased-ice embodied energy and keep original units; convert kWh to MJ once. | MJ | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_cold_electricity | release | cold_electricity | foreground_record | meter ID; opening/closing kWh; timestamps; operation; shared-service driver; supplier voltage and mix | Read calibrated submeter totals; separate purchased-ice embodied energy and keep original units; convert kWh to MJ once. | MJ | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_bicarbonate | grow | bicarbonate | foreground_record | chemical lot; primary-production route evidence; supplier; receipts; inventory change; dose; assay; water treatment purpose | Reconcile dosing logs, product labels and supplier route evidence. Activate selected UUID only for matching primary production; separate regenerated/other-route supply as its own specific exchange and identity. Record actual residual fate without assuming complete discharge. | kg | each event; meter interval; cohort close | complete reporting pool | actual primary-route bicarbonate supplier and cohort IDs | per reference flow | route declaration, supplier inventory, assay, calibration, dosing and stock reconciliation |
| cp_oxygen | grow | oxygen | foreground_record | oxygen purity; cylinder weights or gas total; pressure; temperature; residual cylinder contents | Weigh cylinder change or use calibrated gas totals with documented gas-state conversion to kg. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_grow_water | grow | grow_water | foreground_record | meter total; batch; water quality; supply; density when volume converted Utility source and meter IDs, plant output, storage by lot, all deliveries, returns, network losses, allocation driver, provider scope, water m3 and density at recorded conditions | Read calibrated water meter; retain m3 raw total and measured or supplier density at known conditions for kg conversion. Match source and delivery records over the same interval under calc_utility_supply. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_dress_water | dress | dress_water | foreground_record | meter total; batch; water quality; supply; density when volume converted Utility source and meter IDs, plant output, storage by lot, all deliveries, returns, network losses, allocation driver, provider scope, water m3 and density at recorded conditions | Read calibrated water meter; retain m3 raw total and measured or supplier density at known conditions for kg conversion. Match source and delivery records over the same interval under calc_utility_supply. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_seawater_in | grow | seawater_in | foreground_record | abstraction location; meter total; salinity; temperature; density; discharge location; paired water mass fraction, dissolved and suspended solids, sample ID and uncertainty | Meter external intake only; use site-specific density for mass conversion and retain water-source compartment. Separate whole-stream kg from water kg under calc_water_component. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_grown_transfer | grow | grown_transfer | foreground_record | cohort; harvest lot; drained live whole wet mass; internal transfer ID; stage water ledger with dated transfer IDs, stock changes, wet masses, measured moisture, evaporation, discharge and other water fates | Calibrated harvest weighing; preserve deaths, unharvested stock and pending-release burden vectors. Close calc_water_component for the entire stage, including failed lots with no transfer or release. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_mortality | grow | mortality | foreground_record | mortality date; species; wet mass; destination; treatment receipt | Daily mortality removal weighing and treatment reconciliation; estimate sampling uncertainty where direct weighing is impracticable. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_sludge | grow | sludge | foreground_record | sludge wet mass; dry solids; N; P; destination; treatment contract | Weigh removed sludge and sample solids/nutrients; record actual receiver and avoid repeated treatment inventory. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_ammonium | grow | ammonium | foreground_record | intake/outfall flow totals; time-matched NH4+ mass; lab nitrogen basis; detection limits; waterbody and compartment IDs per intake and outlet; paired intervals, volume and concentration; opening/closing dissolved and particulate stocks; recycle IDs; sludge, biomass and treatment transfers; speciation and uncertainty | Sample each external stream on a flow-weighted basis. Keep gross intake and outfall records, document residence time and trace how much of the incoming species actually returns unchanged. Use calc_discharge. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_phosphate | grow | phosphate | foreground_record | intake/outfall flow totals; time-matched PO4 species mass; lab phosphorus basis; detection limits; waterbody and compartment IDs per intake and outlet; paired intervals, volume and concentration; opening/closing dissolved and particulate stocks; recycle IDs; sludge, biomass and treatment transfers; speciation and uncertainty | Sample each external stream on a flow-weighted basis. Keep gross intake and outfall records, document residence time and trace how much of the incoming species actually returns unchanged. Use calc_discharge. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_seawater_out | grow | seawater_out | foreground_record | outfall; discharged volume; temperature; salinity; density; receiving compartment; paired water mass fraction, dissolved and suspended solids, sample ID and uncertainty | Meter outfall water; reconcile intake, evaporation, product uptake, solids removal and stock changes. Separate whole-stream kg from water kg under calc_water_component. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_dress_input | dress | dress_input | foreground_record | transfer ID; species; lot; source; drained mass; inherited burdens | Match harvest and reception weigh tickets; investigate discrepancies before consolidation. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_returned_whole | dress | returned_whole | foreground_record | original and return IDs; form; species; dates; credited and drained kg; cold chain; custody; transferred burdens; destination lot and processing inputs | Match the reversal to weigh tickets and acceptance records. Explain differences by measured loss, drip or stock. Reconcile heads, shells, rejects, prepared mass and water separately. | kg | each return and reprocessing event | original through replacement release including period crossings | returning and receiving lots | per reference flow | stock ledger, documented eligibility, custody and calibration |
| cp_metabisulfite | dress | metabisulfite | foreground_record | lot; purity; bath volume; dose; replenishment; residual bath; spent bath destination | Weigh each actual addition and retain label, authorization and residue test; spent treatment liquor must have its own actual fate. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_prepared_transfer | dress | prepared_transfer | foreground_record | lot; live/fresh/chilled state; head/shell form; prepared wet mass; time; temperature; stage water ledger with dated transfer IDs, stock changes, wet masses, measured moisture, evaporation, discharge and other water fates | Weigh prepared product after declared drainage and match release_input; no whole-to-peeled default yield. Close calc_water_component for the entire stage, including failed lots with no transfer or release. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_heads | dress | heads | foreground_record | lot; wet mass; dry matter; legal/economic status; recipient; treatment or sale | Separately weigh this stream; retain disposition, revenue and treatment receipts and reconcile raw dressing mass balance. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_shells | dress | shells | foreground_record | lot; wet mass; dry matter; legal/economic status; recipient; treatment or sale | Separately weigh this stream; retain disposition, revenue and treatment receipts and reconcile raw dressing mass balance. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_rejects | dress | rejects | foreground_record | lot; wet mass; dry matter; legal/economic status; recipient; treatment or sale | Separately weigh this stream; retain disposition, revenue and treatment receipts and reconcile raw dressing mass balance. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_wastewater | dress | wastewater | foreground_record | wastewater volume; density; suspended solids; N; P; sulfite if used; treatment receipt; paired water mass fraction, dissolved and suspended solids, sample ID and uncertainty | Meter or weigh discharge and sample composition; allocate treatment by receiver-specific inventory, with missing species explicit. Separate whole-stream kg from water kg under calc_water_component. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_release_input | release | release_input | foreground_record | lot; transfer ID; net wet mass; state; product form | Match prepared-product and release records; do not create product by reinspection. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_ice | release | ice | foreground_record | ice receipts; issue mass; closing stock; producer; ice melt; opening and closing stock; receipts, returns, losses, rework issues and event IDs | Reconcile purchased ice delivery and use weights; upstream ice production is counted once. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_eps | release | eps | foreground_record | box design; unit mass; boxes issued; rejects; reused cycles; opening and closing stock; receipts, returns, losses, rework issues and event IDs | Weigh empty boxes and reconcile issue/reuse records; no assumed reuse life. Track boxes on hand and out on loan together. Opening plus acquisitions equals closing plus permanent exits including breakage. Match checkouts to returns or outstanding balances. For a reusable box multiply manufacturing burden by pool trips / evidenced total lifetime trips across users. Reconcile cumulative shares to one at retirement. Record cleaning, return transport and disposal once. Unknown life blocks definitive attribution. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_liner | release | liner | foreground_record | film polymer; liner mass; liners issued; rejects; opening and closing stock; receipts, returns, losses, rework issues and event IDs | Weigh representative empty liners and reconcile package bill of materials. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_r134a | release | r134a | foreground_record | Equipment, event, period and lot IDs; circuit E, recovered store R and unused cylinders U; opening and closing net kg; external receipts including precharge; returns, exports and destruction; paired transfers; source, purpose, measured leakage and uncertainty by compartment; handling and provider scope | Weigh net of tare at each event. Record each external inflow once at receipt. Pair each internal charge, recovery and recharge by event and mass. Carry each closing stock forward. Asset inclusion affects supply burden only. Apply calc_leakage before attribution. | kg | each charging/recovery/service event and period close | complete circuit and store balances for reporting pool | identified R134a equipment and cohort services | per reference flow | technician mass records, calibrated cylinder weighing, recovery receipts, provider overlap audit and uncertainty |
| cp_r134a_handling | release | r134a_synthetic_handling; r134a_reclaimed_handling | foreground_record | Supplier, route, lot, container, event date and ID, first-use status, opening/closing unused kg, receipts, transfers, first charges, returns, other exits, measured loss and fate, uncertainty, asset and service shares, provider overlap | Weigh by lot with recorded tare. Pair transfer records and link to cp_r134a by event. Check route, stock origin, prior burdens and loss evidence before allocation. | kg | Each handling event and period close | Full cohort including unused stocks carried across periods | All contributing stores and equipment | per 1 kg reference flow | Calibrated weights, custody records, loss reports and supplier inventories |
| cp_released_shrimp | release | released_shrimp | foreground_record | species; aquaculture proof; cohort; raw form; release timestamp; calibrated gross/tare; drainage; net Q; quality release; WIP; FG; first-release ID; parent lot; prior credited kg; returns, regrading, repacking, re-release and final losses; prior burden record; reversal ID, displaced credited mass, parent and child state/form pools, transferred burden vector, replacement acceptance ID; stage water ledger with dated transfer IDs, stock changes, wet masses, measured moisture, evaporation, discharge and other water fates | Weigh accepted raw shrimp with calibrated scales after repeatable declared drainage; for live whole lots subtract measured container and carrying water without harming animals. Keep species/state/form separate. Close calc_water_component for the entire stage, including failed lots with no transfer or release. | kg | each event; meter interval; cohort close | complete actual cohorts in reporting pool including startup, idle, losses and failures | identified supplier/site/asset and homogeneous species/state/form reporting pool with underlying cohort IDs | per reference flow | calibration, signed primary record, traceability, sampling uncertainty and reconciliation |
| cp_r134a_supply | release | r134a_supply | foreground_record | equipment ID; conventional chemical-synthesis route evidence; initial synthesis I0_S; initial supply embedded in capital provider yes/no/evidence; H_pool; H_life and uncertainty; opening/closing synthesis-route unused stock kg; synthesis receipts/returns; maintenance issues; handling losses; supplier production boundary | Weigh cylinders and reconcile route-tagged stock and charges. This row accepts only actual conventional chemical-synthesis supply; external reclaimed makeup/initial use their own rows. Record physical I0_S in full but service-attribute only unembedded initial supply. Keep actual maintenance issues, internal recovered transfers and physical leakage separate. Verify supplier route rather than treating native synthesis as optional metadata. | kg | purchase; initial fill; maintenance; return; pool close | initial equipment register and complete reporting pool | synthesis-route external R134a supplier and actual equipment | per reference flow | native-route conformity evidence, invoices, cylinder calibration, capital included-charge audit and distinct route stocks |
| cp_inbound_reefer | grow | inbound_reefer | foreground_record | leg ID; supplier/site; origin/destination; dispatch/receipt; carried gross cargo kg; actual km; truck diesel technology; temperature setting/log; refrigeration energy scope; load factor; empty return; upstream-included flag; outsourced/own tag; provider native service unit | Match delivery/dispatch weights and route/telematics distance. Compute actual t*km per leg and retain load/cold-chain/provider boundary; reconcile upstream coverage and own fleet to avoid duplicated service. Unknown provider load or temperature terms remain a data-quality gap. | t*km | each inbound leg | all relevant inbound legs for complete reporting pool | actual supplier-to-site refrigerated diesel truck legs | per reference flow | weigh tickets, waybills, temperature/route logs, service invoice and upstream provider overlap check |
| cp_r134a_reclaimed_makeup | release | r134a_reclaimed_makeup | foreground_record | equipment ID and industrial cold-room makeup use; reclaimed source/grade/purity evidence; supplier; opening/closing externally reclaimed unused stock; receipts; returns; actual makeup issues; handling losses; reclamation processing/upstream boundary; onsite recovery transfer IDs | Weigh external reclaimed cylinders and reconcile a separate unused-supply stock. Confirm actual cold-room leakage-makeup use, treatment quality and supplier reclamation chain. Exclude initial fill and onsite recovered-store recharge from this procurement row; retained onsite quantities have their own internal stock/transfer records. | kg | each external receipt/return and makeup event; pool close | complete actual reporting pool | verified external reclaimed cold-room makeup supplier and equipment | per reference flow | reclamation/source certificate, grade/assay, invoices, weighed stock, makeup service log and upstream-boundary evidence |
| cp_r134a_reclaimed_initial | release | r134a_reclaimed_initial | foreground_record | equipment ID; externally reclaimed initial I0_RI; source/grade/purity; actual supplier reclamation/upstream inventory; initial supply embedded in capital provider yes/no/evidence; H_pool; same-basis H_life; denominator uncertainty; physical charge and stock transfers | Weigh full external reclaimed initial charge and verify actual source and supplier process. Keep physical initial kg and stock balance unallocated. For unembedded supply only, derive service-equivalent initial quantity from the same equipment lifetime-service share; do not use makeup-only/synthesis flow UUIDs or assume a zero-burden reclaimed supply. | kg | initial fill; supplier or charge change; service/pool close | equipment initial supply and full lifetime-service register | actual external reclaimed initial-fill supplier and equipment | per reference flow | source/grade evidence, charging and inventory records, provider boundary/embedded-charge audit, lifetime denominator and sensitivity |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | all inventory rows | Physical quantity p_i = X_i / Q, where X_i is the complete unallocated native-unit exchange for the declared reporting pool, with physical stock reconciliation. The linked attributed inventory uses z_i = Y_i / Q, where Y_i is the eligible upstream/common burden vector after recorded allocation, never a replacement for physical X_i. Asset/initial-charge service-equivalent inputs use the separately derived native quantity S_j as their model numerator; the physical whole-asset register remains unchanged. Q is newly first-released net saleable kg of the same homogeneous pool. Normalize each selected view once when Q>0; product output is 1 kg; paired physical transfers cancel. Include failed-attempt records in positive-Q pools and never divide a zero-Q pool. | X_i; Y_i; S_j; Q; cp_released_shrimp | separate physical and attributed results per reference flow | ghg-product-standard-2011 |
| calc_utility_supply | grow_water; dress_water | For each water source use kg from measured mass or volume times density at matching conditions. For each source and interval close opening stock + plant output + imports = closing stock + all net deliveries + exports + evidenced losses. Trace stored quantities with their original burdens. Reconcile internal transfers once. Match site receipts to actual use and site stock changes. Attribute plant output to users by traced deliveries and their share of network losses using measured route drivers across all users. For a shared loss pool L allocate L times each nonnegative driver divided by the positive sum of drivers. Reconcile the shares to L, retaining idle losses and losses on stored supply. Use direct losses only once. Preserve site quantities separately from this upstream attribution. Never assume equal plant and site amounts. Add uncovered distribution energy, treatment and infrastructure once. If a delivered provider already covers production and losses, use the matching delivered exchange instead of adding plant supply or those losses. Missing source, loss or coverage evidence leaves the bridge unresolved. | cp_grow_water; cp_dress_water | Separate attributed plant and physical site quantities before normalization |  |
| calc_water_component | seawater_in; seawater_out; grow_water; dress_water; wastewater; ice; sludge; grown_transfer; prepared_transfer; released_shrimp | For each stage, cohort and period before allocation, weigh each stream or calculate wet kg = volume (m3) × density (kg/m3) at matched temperature and composition. Water kg = wet kg × measured water mass fraction (0 to 1) on the same wet basis. Exclude dissolved and suspended matter from water kg. Retain whole-stream kg for seawater and treatment exchanges. Use the actual receiver volume, load and treatment scope when linking a provider. Report constituent loads separately without adding their mass to the mixture again. Balance water kg only. Opening stock + external inputs + internal receipts + water formed = closing stock + non-evaporative external outputs + internal issues + evaporation + water consumed in reactions. Include water in shrimp, feed, additives, ice, product, co-products, mortalities, sludge and other residues. Include material reaction terms only with evidence. Trace meltwater and drainage to their destinations. Cancel paired transfers and reuse only on consolidation. Count offsite handover or actual onsite treatment exits once per portion. Keep utility network losses outside site receipts and free water and ice outside Q. Report uncertainty and leave missing terms or unexplained differences unresolved. | cp_seawater_in; cp_seawater_out; cp_grow_water; cp_dress_water; cp_wastewater; cp_ice; cp_sludge; cp_grown_transfer; cp_prepared_transfer; cp_released_shrimp | unallocated water kg by stage and stream |  |
| calc_yield | dress_input; prepared_transfer; heads; shells; rejects; returned_whole | Record raw input, prepared wet product, heads, shells, rejects and water gain/loss separately. Yield = prepared net shrimp / raw whole shrimp, using paired measured masses and a declared drainage basis. Neither whole-to-peeled nor species-to-species equivalence is assumed. Use either the actual returned lot or the harvest receipt for each physical portion, never both. | cp_dress_input; cp_prepared_transfer; cp_heads; cp_shells; cp_rejects; cp_returned_whole | lot-specific raw dressing yield and reconciled mass balance |  |
| calc_form_change | returned_whole; prepared_transfer; released_shrimp | For a producer reversal, subtract the displaced originally credited kg once from the parent form pool. Move its traceable share of inherited production burdens out of the parent and into the destination lot once. Preserve measured losses and their burdens. Reconcile raw input plus water gains with dressed output, heads, shells, rejects, water losses and stock change. Add actual return transport, chilling, processing and repacking once. Subdivide direct costs and allocate remaining common burdens to valuable products under a_dress. Only newly accepted dressed net kg enter the distinct destination Q. Keep open returns as stock and settle prior periods. No division by zero or credit for reinspection. | cp_returned_whole; cp_released_shrimp; cp_prepared_transfer; cp_heads; cp_shells; cp_rejects | corrected form-specific outputs and burdens |  |
| calc_discharge | ammonium; phosphate | For each ion and outlet sum interval volume in m3 × representative concentration in mg/L × 0.001 to obtain gross kg G. Calculate intake kg independently. Convert ion-specific N or P assays using documented molar ratios. Total N/P cannot establish ion mass. Reconcile opening stocks and inputs with closing stocks, direct release, biomass, sludge, treatment and other exits on an elemental basis, tracking transformations and internal recirculation without a second withdrawal. Preserve G in the physical ledger. Only if the method permits and the same waterbody, compartment, species and time boundary are evidenced, subtract once the traced unchanged intake portion D actually returned at this outlet. Match residence time and stock carryover across periods. Require 0 ≤ D ≤ G and reconcile all outlets to available intake lots. Net attributable kg = G − D. Do not subtract retained, transformed or diverted material. Never sum gross and net, credit negative residuals or repeat provider treatment emissions. Retain dissolved and particulate measurements separately. Use distinct rows for other species and compartments. A demonstrated cross-waterbody transfer receives no deduction. If links or stock evidence are missing, retain gross reporting and flag net attribution unresolved. | cp_ammonium; cp_phosphate; cp_seawater_in; cp_seawater_out; cp_sludge | gross ion kg by outlet and conditional net kg before normalization |  |
| calc_asset_service | tank; pump | For asset j, whole measured mass m_j is retained in the asset register. On one justified service basis, H_life,j = recorded past service + evidenced remaining service, or final actual lifetime service at retirement; h_j = H_pool,j/H_life,j; S_j = m_j×h_j kg before final normalization. H_pool includes startup/idle availability and failed attempts assigned to this pool on the same chosen basis. Use matched-load operating hours for load-driven wear or evidenced occupied/available service for capacity-driven assets; never mix numerator/denominator bases. Split heterogeneous assets; maintain cumulative shares ≤1, reconcile retirement/unused capacity and examine denominator uncertainty. No default lifetime or numeric service assumption is supplied. Do not also model constituent materials already included in the complete-asset provider. For shared assets restrict H_pool to target service. If measured hours include concurrent users, multiply by the evidenced target capacity-time or load share once. Reconcile all user shares including idle capacity. Use the identical product share and lifetime basis for equipment and its unembedded initial charge. | cp_tank; cp_pump | service-equivalent asset kg and linked burden vector before one Q normalization | ghg-product-standard-2011 |
| calc_refrigerant_supply | r134a_supply; r134a_reclaimed_makeup; r134a_reclaimed_initial; r134a | Keep three mutually exclusive accounts for charged external supply. Separate pre-use losses under calc_handling_supply. For conventional chemical-synthesis supply S, B_S = I0_S_unembedded×H_pool/H_life + U_S. For external reclaimed initial fill RI, B_RI = I0_RI_unembedded×H_pool/H_life. For external reclaimed cold-room makeup RM, B_RM = U_RM. An unembedded initial amount is zero only if evidence shows its matching route-specific initial supply burden is already inside the capital provider; physical initial charged kg never become zero or get multiplied by a service share. U_S and U_RM are actual route-separated external maintenance issues, each reconciled using its opening unused-supply stock, external receipts/returns, closing stock and separately recorded non-use transfers/losses; neither includes initial fill or onsite recovered recharge. Record internal recovered-store movements separately and retain actual recovery processing. Each external provider includes its actual manufacture or reclamation/upstream allocation and treatment boundary; never assume reclaimed supply has zero burdens or avoided-virgin credit. Apply one final Q normalization after the route-specific numerator is derived. Physical circuit additions and measured leakage follow cp_r134a; do not equate supply with emissions. Audit capital/provider operation and retirement overlaps and retain unknown boundaries explicitly. Use the target-only H_pool of calc_asset_service for each cooling asset, without further product scaling. Track opening, attributed and remaining initial burdens across pools and settle early retirement. Assign shared maintenance and leakage by causal use separately from lifetime manufacture. | cp_r134a_supply; cp_r134a_reclaimed_makeup; cp_r134a_reclaimed_initial; cp_r134a; equipment lifetime-service record | distinct synthesis/reclaimed supply kg before final Q normalization, separate from full physical charge and leakage | ghg-product-standard-2011 |
| calc_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | For each supplier lot and route, close unused opening kg + external receipts + traced transfers in = closing unused kg + first charges + returns and other documented exits + transfers out + confirmed pre-use loss. Use disjoint events and cancel matched internal transfers. Trace externally reclaimed lots even in shared recovered stores. Do not treat unexplained residuals as loss. Carry stored supply burdens across periods. Account for the upstream production or reclamation of confirmed losses once, including losses when no charge occurs. Exclude quantities already covered in supplier or asset burdens. Keep these losses outside charged initial and make-up kg. Attribute commissioning losses on the same lifetime service basis as the associated initial supply. Assign routine losses by documented causal shares across all users including idle and failed operations. For each route, the attributable supply in kg is the sum of unembedded loss kg per event times its beneficiary share. Require nonnegative shares summing to one over all beneficiaries and periods. Normalize once. Retain full physical kg. Count only evidenced atmospheric releases in the existing air ledger once, with no second release for the same loss. Internal recovered gas carries no new supply burden. Missing origin or attribution stays unresolved. | cp_r134a_handling; cp_r134a | Attributed pre-use supply losses in kg by route per reference flow |  |
| calc_inbound_freight | inbound_reefer | For each actual refrigerated-diesel-truck leg, T_leg = carried cargo kg / 1000 × actual leg distance km; sum these unnormalized t*km only for the declared reporting pool. Cargo includes actual transported product/material, packing and other hauled mass, not just net shrimp. Retain vehicle/load factor, empty-return allocation, temperature control and provider service boundary; select a matching t*km provider with those conditions. If its billed native unit is hours, vehicle-km or another service, create that separate unit-consistent card instead of converting without evidence. Supplier-included, outsourced and own-vehicle legs are mutually exclusive ledger tags: do not add service already embedded upstream; own vehicles use actual specific fuel, electricity, refrigerant and emission rows instead of the outsourced provider. No distance, load factor or emission factor is prescribed. | cp_inbound_reefer | actual freight t*km before one Q normalization | ghg-product-standard-2011 |
| calc_leakage | r134a | For each of E, R and U, residual kg = opening + external receipts + internal receipts − external non-leak exits − internal issues − closing. Compare with independently measured leakage within documented uncertainty. Use measured loss once or, only with complete records and reviewed uncertainty, one supported nonnegative estimate for the same event. Unexplained positive differences, negative residuals and missing records remain unresolved. Sum disjoint losses only, including handling once. Never infer a release from purchases. | cp_r134a | kg before allocation and Q normalization |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | category | A real species-specific grow-out and first saleable state is mandatory; identify experimental scale and lack of commercial representativeness. Source evidence cannot establish an absent farm. | ownership, intervention, growth, harvest, quality-release and sale records |
| dq_complete | all inventory rows | Reconcile full-cycle purchased inventories, capital service, live stock, WIP, finished goods, water, product losses and waste fate. Missing exchanges remain explicit and prevent a complete-inventory claim. Preserve failed cohorts. | stock and mass/energy ledgers with reconciliation tolerances justified by instrument uncertainty |
| dq_identity | all inventory rows | Only direct-read-confirmed UUIDs may be used; empty product/auxiliary UUIDs remain unresolved. Retain exact official Chinese flow names for confirmed identities. Verify provider route and unit compatibility independently. | identity evidence and dataset-level supplier compatibility record |
| dq_health | released_shrimp | Actual receiving-market food, animal-health, treatment-residue and traceability requirements must be independently checked. Historical Codex guidance supplies a qualitative hygiene screen, not current legal approval or shelf-life certification. Record temperature/time and live viability separately. | codex-fish-practice |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_applicable | category | Reject unsupported farmed origin, other taxa, wild harvest, mere wild holding, frozen/thawed or processed states. Require an evidenced live whole or raw fresh/chilled terminal lot and disclose the commercial-route evidence gap. Without traceable species-specific grow-out and saleable release, block a positive-output dataset. Industry-average use additionally requires representative commercial evidence. | cpc30-04352; eumofa-coldwater; awi-crango |
| v_mass | released_shrimp | Check Q > 0, net kg, separate species/state/form, reference output 1 kg, same denominator in all cards/protocols and single normalization. Check raw dressing mass balance, recorded yield, excluded ice/water/packaging and retained loss burden. |  |
| v_boundary | all inventory rows | Check each activated actual exchange, upstream evidence, stock vectors and waste/emission fate. Internal transfer totals match; no duplicated hatchery, ice energy, transport, treatment or first-release count. Conditional absence requires recorded justification, not a zero substituted for unknown. Require closed E/R/U accounts and unique loss events. Match returns to original lots. Correct original Q for permanent rejection, never credit the same kg twice. For same-form rework assign additional ice, power, water, boxes, liners, losses and treatment to the original cohort even across periods. Reconcile each consumable by stock change and receipts. Keep zero-output adjustments unnormalized. For a form change require matched reversals, separate denominators and burden transfer under calc_form_change. Reject duplicate return and harvest quantities, unsupported nutrient deductions and reuse of one intake portion at multiple outlets. |  |
| v_coverage | model | Report checked and skipped scope, unresolved UUIDs, missing supplier inventory, measurement uncertainty and representativeness. Engineering checks do not establish scientific approval or publication readiness. |  |
| v_utility_supply | grow_water; dress_water | Check source and user balances, non-overlapping coverage and a single normalization. Reject unsupported unit yields or duplicate delivery burdens. |  |
| v_water_component | seawater_in; seawater_out; grow_water; dress_water; wastewater; ice; sludge; grown_transfer; prepared_transfer; released_shrimp | Reconcile calc_water_component before normalization. Reject mixture kg substituted for water kg without composition evidence, repeated solute or transfer masses, overlapping treatment and direct discharge, and unexplained residuals assigned to evaporation. |  |
| v_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | Reconcile loss lots with charged, unused, returned and exported stock. Reject omitted upstream loss burdens, duplicate supply or release, and inferred emissions from unexplained stock differences. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Conditional foreground aquaculture production through first saleable release |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only a verified matching species/state/form/route; preserve primary evidence and declared experimental/commercial scale |
| excluded_use | Industry-average commercial supply without evidence; wild/other species; frozen/cooked products; nutrition or food-safety certification; unqualified cradle-to-gate completeness with missing upstream data |
| required_metadata | All qualifiers; collection period; provenance; gate; Q; route; equipment; treatment; allocation; supplier matches; evidence and uncertainty |
| required_quality_disclosure | Unresolved reference and auxiliary UUIDs; source limitations; missing exchanges; scale; trial failures; emission species gaps; allocation sensitivities; no universal ranges |
| update_trigger | Verified species-specific farm/market evidence; new saleable state; route or supplier change; better identity; revised measurement, food guidance or scientific review |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| cpc30-04352 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p.48. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification boundary only, including in-shell or not; not production evidence |
| eumofa-coldwater | official_guidance | European Commission EUMOFA, Coldwater Shrimps (Crangon and Pandalus), Aquaculture production, accessed 9 December 2026. https://fishery-aquaculture-market-observatory.ec.europa.eu/de/node/60 | Counterevidence: no aquaculture production of common shrimp/Northern prawn; not proof for every Pandalus taxon or future supply |
| awi-crango | official_guidance | Alfred Wegener Institute, CranGo: Evaluation of sustainable farming of the brown shrimp in local aquaculture, project March 2024–March 2025. https://www.awi.de/en/science/special-groups/aquaculture/aquaculture-research/projects/crango.html | Primary research-project scope and evidence limitations for Crangon closed-facility trials; no commercial recipe or yield |
| codex-fish-practice | official_guidance | FAO/WHO, Code of Practice for Fish and Fishery Products, CAC/RCP 52-2003, revisions through 2011 and amendments 2011/2013; §§4, 6 and 14. https://www.fao.org/input/download/standards/10273/CXP_052e.pdf | Historical general aquaculture and raw handling/temperature/traceability screen only. Intensive/semi-intensive aquaculture scope does not prove these species are cultured; raw peeling guidance mainly addresses warm-water prawns. No dose, thermal target, yield or legal approval imported |
| asian-aquaculture-2015 | literature | Henriksson et al. (2015), Comparison of Asian Aquaculture Products by Use of Statistically Supported Life Cycle Assessment, Environmental Science & Technology 49, 14176–14183, PDF p.3. https://doi.org/10.1021/acs.est.5b04634 | Mass/economic co-product allocation sensitivity precedent only; Asian product mix is not cold-water shrimp process or quantitative evidence |
| ghg-product-standard-2011 | standard | WRI/WBCSD (2011), Product Life Cycle Accounting and Reporting Standard, chapter 7 §§7.2–7.3.5, printed pp. 32–36 and 42 (PDF pp. 34–38, 44); chapter 9 §§9.2–9.3.2, printed pp. 61–65 (PDF pp. 63–67). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Authoritative GHG inventory boundary/disclosure, allocation and valueless-waste treatment principles only. Capital/non-attributable inclusion is permitted with disclosure; this PCR chooses capital inclusion, first-release partial boundary, two-ledger implementation, asset-service formula and failed-pool design. No full-standard conformity, all-impact completeness or shrimp-production evidence is established. |
