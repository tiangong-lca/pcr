---
pcr_id: pcr.business-and-production-services.support-services.landscape-care-and-maintenance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Routine battery-electric mowing of established amenity turf

## 1. Scope and Applicability

This rule covers contracted routine mowing of existing, non-sports, ground-level amenity turf in parks, public green space and comparable grounds. An operator uses a walk-behind battery-electric rotary mower in mulching configuration and leaves the clippings evenly distributed on the same turf. The contractor delivers one accepted mowing round for the designated area. The UNSD notes place care and maintenance of municipal parks and green areas within this subclass. The Coxhoe tender shows how a contract can specify cut height, evenness, uncut strips and clipping distribution. Its numerical limits and visit frequency are local examples. A professional battery-powered mulch configuration is documented by STIHL, and Mississauga documents the deployment of battery-powered mowing equipment in municipal park operations. These sources establish the service and equipment practices separately. (`unsd-cpc3`, `coxhoe-tender`, `stihl-rma765`, `mississauga-pilot`)

The rule covers incidental return of stray clippings to the accepted turf when the contract allows it. Separate trimming and edging, turf installation or renovation, irrigation, nutrient or pesticide application, independent cleaning or litter collection, sports turf, conservation mowing, tree care and other landscaping services require their own boundaries. A round requiring off-site clipping removal, producing a separately marketed clipping product or using a combustion mower does not qualify.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.landscape-care-and-maintenance-services |
| classification_refs | CPC 3.0 85950, narrower relationship |
| covered_products | Contracted routine battery-electric rotary mowing of established non-sports amenity turf, with in-place clipping return |
| excluded_products | New turf and planting; turf renovation; separate edging and trimming; sports and conservation mowing; general property cleaning and litter collection; separate clipping haulage and treatment; all other landscaping work |
| representative_product | One accepted square metre mown in a specified contract round, with clippings returned to the same turf |
| production_route | Mobilize as required, mow and mulch with a walk-behind battery-electric rotary mower, inspect and correct, accept the service |
| market_state | Completed and accepted site maintenance service delivered to the client |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Routine mowing and in-place clipping return on established non-sports amenity turf |
| How much | 1 m2 of accepted horizontal plan area |
| How well | Achieve the contract's cut height and tolerance at the declared inspection timing, leave a uniform cut without missed strips or scalping, and leave clippings evenly distributed on the same turf and clear of adjacent hard surfaces |
| How long or cycle | One scheduled round including actual corrections through final acceptance |
| reference_flow_link | `accepted_mowing` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Routine battery-electric mowing of established amenity turf |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | Site and mapped turf boundary; amenity use and initial turf condition; round ID, actual dates and time since previous cut; mowing height and tolerance, inspection timing and finish criteria; mower, battery, charger and mulching configuration; clipping route; responsible acceptance party, date, accepted polygons and correction records; actual electricity supply location and reporting period; mobilization mode and shared-route attribution if applicable |

Declare these qualifiers in the foreground data package. Keep height, finish and visit interval explicit when comparing results. A square metre accepted in a later scheduled round is another service event. Repeated or overlapping passes and corrective visits for the same round add burdens only.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_area_basis` | reference product | Area | m2 | A is the positive horizontal plan area of the union of accepted polygons for this round from `cp_accept`. Exclude obstacles, uncut areas, rejected areas and overlaps. Record and include corrections for the same accepted round. |
| `wall_energy_basis` | `charger_electricity` | Energy | kWh | Record AC energy at the charger supply, including the charger losses and attributable standby. Convert measured Wh to kWh by dividing by 1000. DC discharge is a shared-charge attribution driver. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Established, accessible ground-level non-sports amenity turf already under a regular mowing schedule |
| starting_condition_role | Existing client site condition with mapped boundaries, vegetation state and prior cut interval |
| product_classification_scope | Routine mowing and in-place clipping return represent one bounded landscape maintenance service |
| recursive_input_rule | Keep any separately verified subcontracted qualifying mowing service as a linked product input with its own scope and matched service basis. Include its embedded burdens once. |
| upstream_dataset_requirement | Match electricity geography, supply and period, actual mobilization vehicle and energy pathway, and mower, battery and charger technology and life cycle data. Identify each provider's included stages. |
| disclosure | Report the service source period, area convention, route, shared-burden drivers, clipping fate, prior turf condition and any evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_round` | mobilize; mow; accept | Include attributable depot and site preparation, mobilization, charger supply, mowing and any repeat passes, clipping redistribution and final inspection. Include all accepted-round corrective mobilization and work, including when recorded on different dates. Record unrelated work separately. Existing turf establishment, prior rounds and separate future maintenance sit outside this service. | `unsd-cpc3`; `coxhoe-tender`; `ghgp-product` |
| `boundary_assets` | mow | Include the applicable service shares of mower, battery and charger manufacture, actual component replacement and applicable end of life. Where lifecycle or rental datasets already include an asset, replacement, charging or disposal, include that contribution once. Expand material replacements, wastes and direct releases into individually supported exchanges when they occur. | `stihl-rma765`; `ghgp-product` |
| `boundary_clippings` | mow; accept | Confirm all clippings from the qualifying round return to its turf. Treat the return as an internal material fate. Report any actual off-site transfer by quantity, basis and receiver and assess that round outside this profile. Evaluate potentially material emissions arising from on-site decomposition under the declared soil, weather and time boundary. Keep attributable emissions separate from baseline turf and overlapping rounds. | `coxhoe-tender`; `novello-mulch` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mobilize | Dispatch the crew and equipment | conditional | Verified service-attributable travel, including correction and inspection trips | Separate dedicated trips and attributable shares of shared tours | actual attributable vehicle-km per reference flow |
| mow | Mow and return clippings in place | required | Each qualifying round | Charge, mow, mulch and correct the specified turf | exchanges per reference flow |
| accept | Inspect and accept the completed round | required | Every declared reference outflow | Confirm finished quality, clipping fate and accepted extent | 1 m2 reference flow |

Use the named cards for the corresponding actual exchanges. Where a different travel mode, a replacement component or an actual release occurs, add the specific exchange and its evidence. Attach any fuel and emission inventory used to build vehicle operation to that upstream node and retain only one foreground representation of that travel. A verified absence can be recorded as zero. Missing or unresolved equipment, travel and soil-effect data remain visible as gaps.

### Process: Dispatch the crew and equipment (`mobilize`)

#### Inputs

##### Product flows

###### Diesel van operation (`diesel_van_travel`)

Include when a diesel light service van moves the contractor's crew or equipment for this round. Match vehicle class, fuel type, load, geography and included stages to the actual vehicle operations inventory.

- Selected flow: Diesel light service van operation
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Eligible diesel vehicle-km attributed to the round divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghgp-product`

###### Battery-electric van operation (`battery_van_travel`)

Include when a battery-electric light service van moves the contractor's crew or equipment for this round. Match vehicle class, charging supply, load, geography and included stages to the actual vehicle operations inventory.

- Selected flow: Battery-electric light service van operation
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Eligible battery-electric vehicle-km attributed to the round divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghgp-product`

### Process: Mow and return clippings in place (`mow`)

#### Inputs

##### Product flows

###### Mains electricity at the charger (`charger_electricity`)

Include measured low-voltage mains electricity drawn at each charger serving the mowing round. Use the actual supply at the charging location. Battery-side discharge supports attribution of wall electricity.

- Selected flow: Low-voltage mains electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered charger AC electricity attributable to the round divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_charge`
- Sources: `stihl-rma765`; `ghgp-product`

###### Mower body (`mower_body`)

Include the service share of the actual mower body configured for rotary mulch mowing, excluding a separately represented battery pack or charger.

- Selected flow: Cordless walk-behind rotary lawn mower body
- Flow property / unit: Number of items / item
- Amount rule: Mower body equivalent attributable to the round divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mower`
- Sources: `stihl-rma765`; `ghgp-product`

###### Mower battery pack (`mower_battery`)

Include each separately modelled, rechargeable lithium-ion mower battery pack in proportion to actual service draw. Record pack replacements by identity.

- Selected flow: Rechargeable lithium-ion mower battery pack
- Flow property / unit: Number of items / item
- Amount rule: Battery pack equivalent attributable to the round divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery`
- Sources: `stihl-rma765`; `ghgp-product`

###### Mains-powered battery charger (`mower_charger`)

Include the applicable upstream equipment share of each separately modelled charger. Its operation's AC input is recorded in `charger_electricity`.

- Selected flow: Mains-powered lithium-ion mower battery charger
- Flow property / unit: Number of items / item
- Amount rule: Charger equivalent attributable to the round divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_charger`
- Sources: `stihl-rma765`; `ghgp-product`

#### Outputs

##### Elementary flows

###### Attributable soil nitrous oxide release (`clipping_nitrous_oxide`)

Where the clipping return causes an attributable release, include nitrous oxide to air on an explicit N2O mass basis. Evaluate net additional release against a matched turf baseline over a justified observation period, with independent evidence. A local agronomic trial is evidence for investigating the fate, and supplies no default emission factor.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced mass of attributable nitrous oxide released divided by A as described in Section 8
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_clipping_fate`
- Sources: `novello-mulch`; `ghgp-product`

### Process: Inspect and accept the completed round (`accept`)

#### Outputs

##### Product flows

###### Accepted mowing service (`accepted_mowing`)

Record one completed service after the client or named acceptance party verifies area, cut quality and clipping fate.

- Selected flow: Routine battery-electric mowing of established amenity turf
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_accept`
- Sources: `coxhoe-tender`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_travel` | mobilize | Assign measured kilometres for dedicated trips directly to the round. For a shared tour, retain measured distance including deadhead and return plus every beneficiary. Use the documented route-distance reduction from omitting each beneficiary stop as the physical weight only where the comparison explains the dispatch. Keep depot endpoints, remaining stop order, vehicle constraints and routing method fixed. Group jobs at the same indivisible stop. Subdivide its share by logged crew-and-equipment deployment minutes only for comparable service tasks with an evidenced relationship. Missing or non-explanatory drivers require a traceable alternative split or a reported gap. | `ghgp-product` |
| `allocate_charging` | charger_electricity | Link dedicated charger-meter windows directly where the identified pack and work are exclusive. When packs are used by multiple jobs or tools, reconcile AC charging windows to comparable opening and closing states of charge and allocate total measured AC kWh by verified DC discharge Wh for corresponding devices and events. Include all pack users, charge losses and attributable standby in the once-recorded total. Report unresolved charge windows, unassigned draws or unjustified shares as data gaps. | `stihl-rma765`; `ghgp-product` |
| `allocate_assets` | mower_body; mower_battery; mower_charger | Subdivide by equipment ID. Use actual mower operating hours, battery discharge throughput and active charger time against the matching asset's supported lifetime operating hours, discharge throughput and active charging hours respectively. Support life totals with fleet histories or technology-matched supplier data. For shared active charger sessions, use the evidenced share of matched battery draw. Document replacements and end-of-life coverage once. Treat rental or bundled provision with an equivalent supplier scope as an alternative inventory. | `stihl-rma765`; `ghgp-product` |
| `allocate_clippings` | mow; accept | The accepted mowing service is the sole intended output. On-site mulch remains within the delivered service. Assign no sellable co-product, avoided fertilizer or avoided treatment credit to it. Distinguish fertilizer or soil processes actually measured within a separately declared maintenance scope. | `coxhoe-tender`; `novello-mulch`; `ghgp-product` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_accept` | accept | accepted mowing | contract and acceptance record | round ID; polygon IDs; area; inspection timing; cut height and finish; clipping fate; acceptance disposition; correction events | Reconcile the signed service or equivalent acceptance record with surveyed or GIS-measured plan polygons, merging accepted overlaps within the round | m2 | each round | through acceptance and corrections | contracted turf polygons | per reference flow | signed acceptance, measurements and extent map |
| `cp_travel` | mobilize | service mobilization | vehicle and dispatch log | vehicle ID and powertrain; ordered stops; visit beneficiaries; leg distance; depot and return; deployed crew and equipment; route model input and any stop allocation | Reconcile GPS or odometer distance with the dispatch and visit logs. Retain actual and omitted-stop routes and the driver basis for shared distance. | vehicle-km | each trip | entire round including corrections | depot and all relevant stops | per reference flow | matched vehicle, trip and job IDs; reconciled actual distance |
| `cp_charge` | mow | charger AC input | calibrated meter and equipment records | charging location and time; meter and charger IDs; AC Wh; pack ID; opening and closing state of charge; DC Wh and device, job and round IDs; standby window | Read AC input at the charger and match pack telemetry over a closed or reconciled window covering all users | kWh | each charge and device use | matched charging and discharge windows for the round | actual charging and mowing locations | per reference flow | calibrated meter log, linked pack and tool records, supply evidence |
| `cp_mower` | mow | mower body share | asset and runtime log | mower model and ID; configuration; round operating hours; life operating hours; included components and life cycle stages | Derive operating hours from verified machine telemetry or time logs and check the asset life denominator | item | each round and asset revision | round activity and evidenced asset life | mower fleet used for the work | per reference flow | asset inventory, device use record and life evidence |
| `cp_battery` | mow | battery pack share | asset and throughput log | pack model and ID; round DC Wh; life discharge Wh; replacement and life cycle stage records | Link pack telemetry to the round and check technology-matched life throughput per pack | item | each pack use and replacement | round draw and evidenced pack life | packs used for the work | per reference flow | pack-specific throughput and life evidence |
| `cp_charger` | mow | charger share | asset and charge session log | charger model and ID; active hours; pack IDs; corresponding device draw; life active hours; life cycle scope | Link charger session time to pack and device records and confirm the charger life denominator | item | each charging session and asset revision | matched session and evidenced charger life | chargers servicing equipment used for the round | per reference flow | charger logs and asset life evidence |
| `cp_clipping_fate` | mow | clipping return and soil release | site inspection and emissions evidence | clipping fate; sampled clipping amount and moisture basis where used; turf and soil condition; climate and time window; field measurements or compatible site model; matched reference turf; attributable N2O mass | Confirm physical disposition. Evaluate possible soil emissions with traceable matched field observations or a fit-for-site documented model; record uncertainty and overlap with adjacent rounds. | kg N2O | each round and supporting measurement series | clipping return and justified decomposition period | accepted turf and matched baseline | per reference flow | clipping inspection, attribution evidence, observation period and overlap review |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_area` | accepted_mowing | A is the union area of accepted turf polygons within one round, measured in m2. A must be finite and positive. Divide accepted area A by A to report the unit output. | cp_accept | 1 m2 accepted mowing | `coxhoe-tender` |
| `calc_travel_share` | diesel_van_travel; battery_van_travel | Add directly assigned dedicated vehicle-km and each shared tour's measured distance D times the round's physical weight share. The share for a stop j is w_j divided by the sum of eligible w across that tour, where w_j is its nonnegative supported omission-distance reduction in km. Weights must explain the dispatch, have a positive total and reconcile the full tour without double counting direct legs. Subdivide jointly served stop shares under allocate_travel. Divide the round total by A separately for each vehicle pathway. | cp_travel; cp_accept | vehicle-km per reference flow by pathway | `ghgp-product` |
| `calc_charge_share` | charger_electricity | Sum AC kWh assigned directly and the attributable share of each separate shared AC measurement window. The shared fraction is measured DC Wh for the included events divided by matched DC Wh for all events served by the window. Use a positive denominator, reconcile stored energy and partition windows to avoid overlap. Divide the assigned AC total by A. | cp_charge; cp_accept | kWh per reference flow | `ghgp-product` |
| `calc_asset_share` | mower_body; mower_battery; mower_charger | For each asset, divide round operating hours, DC throughput or attributed charger active hours by the corresponding positive lifetime total in the same unit. Apply asset contributions separately and divide each flow's sum by A. | cp_mower; cp_battery; cp_charger; cp_accept | asset equivalents per reference flow | `stihl-rma765`; `ghgp-product` |
| `calc_soil_release` | clipping_nitrous_oxide | Use the supported attributable emitted N2O mass, already expressed as kg N2O after accounting for the matched baseline, and divide by A. Record uncertainty with no negative burden or avoidance credit. | cp_clipping_fate; cp_accept | kg N2O per reference flow | `novello-mulch`; `ghgp-product` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_round` | accept | Use contract-specific acceptance thresholds, actual mapped extent and visit dates. Keep failed and corrective activity visible. | contract scope, dated quality check and accepted-area record |
| `quality_ledger` | mobilize; mow | Keep complete and non-overlapping trip, meter, equipment and job records for each numerator. Require physical support and positive finite denominators for every shared split. | dated GPS, meter and equipment logs with reconciliation; lifecycle documentation |
| `quality_clippings` | mow | Confirm in-place return and disclose soil effect assessment, time attribution, background conditions and any gap. | inspection, matched soil evidence and uncertainty record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_acceptance` | accepted_mowing | Confirm the starting turf, battery-electric rotary mulching route, contract quality and actual acceptance including clipping distribution. Confirm A is finite and positive and repeats do not inflate it. Retain correction burdens. | `unsd-cpc3`; `coxhoe-tender`; `stihl-rma765` |
| `validate_charging_and_assets` | mow | Reconcile shared-charge windows and meters against tool and pack use. Check supply date and location, compatible denominators, asset IDs and supplier coverage. Count measured AC consumption and the applicable equipment stage burdens once. | `stihl-rma765`; `ghgp-product` |
| `validate_mobilization` | mobilize | Confirm actual trip occurrence, mode, distance and full allocation across stops and tasks. Check return and correction trips. Reject arbitrary per-area travel factors and unsupported route weights. | `ghgp-product` |
| `validate_clipping_fate` | mow; accept | Confirm on-site clipping return. Reject the service profile for a round with collected off-site clippings. Where relevant soil effects lack site-compatible evidence or time allocation, disclose the gap and withhold complete inventory status. | `coxhoe-tender`; `novello-mulch` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit service process for one accepted m2 of contracted mowing in the declared round |
| downstream_use | Link actual ordered service rounds and accepted areas in a grounds maintenance study |
| allowed_use | Sites, technology, quality, timing and clipping-fate conditions matching the declared profile |
| excluded_use | Annual turf management without visit accounting, new planting, sports turf, property cleaning, collection and off-site treatment, and universal electricity or travel factors |
| required_metadata | Reference-flow qualifiers, foreground records and attribution rules, site and charging geography, equipment and travel dataset boundaries, and acceptance evidence |
| required_quality_disclosure | Coverage of shared charge and travel, life denominators, clipping assessment, any omissions and remaining uncertainty |
| update_trigger | Changes in cut specification, round pattern, equipment or supply, travel pattern, clipping fate or quality evidence |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclass 85950 p. 460](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Classifies park and municipal landscape care and maintenance. |
| coxhoe-tender | official_guidance | [Coxhoe Parish Council, Grounds Maintenance Contract General Specification of Works 2026–29, January 2026, §§3.4–3.10](https://coxhoeparishcouncil.gov.uk/wp-content/uploads/2026/01/2.-Coxhoe-Parish-Council-Grounds-Maintenance-Tender-Part-2-Gen-Spec-of-Works.pdf) | Contract example of cut height, finish, inspection and distinct clipping routes. |
| stihl-rma765 | handbook | [STIHL, RMA 765 V Cordless Lawn Mower](https://www.stihl.co.uk/en/p/lawn-mowers-rma-765-allpro-system-107817) | Professional walk-behind battery mower and optional mulching configuration. |
| mississauga-pilot | official_guidance | [City of Mississauga, electric grass cutting tools pilot, 18 June 2021](https://www.mississauga.ca/city-of-mississauga-news/news/mississauga-introduces-electric-grass-cutting-tools-pilot-to-trim-carbon-emissions/) | Municipal parks use case for battery-powered mowing equipment, including a push mower. |
| ghgp-product | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Service functional basis, life cycle boundaries, data quality and allocation by physical relationship. The specific dispatch weights are this PCR's method. |
| novello-mulch | literature | [Novello et al., Response of Perennial Ryegrass/Kentucky Bluegrass Mixture to Mulching Mower Under Different Nitrogen Fertilisation Levels, 2025](https://doi.org/10.1111/gfs.70002) | Primary field evidence for in-place clipping return and site-dependent agronomic effects. It supplies no soil emission factor for this PCR. |
