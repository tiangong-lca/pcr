---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-residential
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Scheduled curbside collection of residential residual refuse

## 1. Scope and Applicability

Use this PCR for a scheduled curbside service collecting ordinary mixed residual refuse set out at eligible dwellings. The collection vehicle is a dedicated diesel refuse truck with a compactor and carries only this residential stream on the modeled round. The service includes the carrier's pickup, onboard compaction and delivery through documented unloaded and accepted net weight at the first authorized transfer facility. A route may serve multiple dwellings under the same collection specification. Declare the local eligible dwellings, pickup frequency, set-out rules, accepted residual stream, receiving facility and provider's custody obligations.

The covered route is a narrower case of CPC 3.0 94231. CPC also covers general residential pickup from other access points or under flexible services. Separately targeted residential recyclables, including a commingled recycling stream, fall under 94221. Nonresidential recyclable collection is 94229 and nonresidential general refuse collection is 94239. This PCR excludes separately collected food or yard material, scheduled or call-out bulky pickups, hazardous and clinical pickups, mixed residential and nonresidential loads, direct-to-treatment routes, facility operation, onward haul and treatment. Incidental items in accepted mixed refuse remain part of that as-received mass. The collection contract and gate decision determine which set-outs or loads require exception handling. The UNSD classification, local collection rules, a residential hauler agreement and a transfer operator's process account support these boundaries (`unsd-cpc3-notes-2025`, `holden-residential-refuse`, `gwinnett-residential-hauler`, `lincolnshire-transfer-weighbridge-2026`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-residential |
| classification_refs | CPC 3.0 94231, narrower scope |
| covered_products | Scheduled curbside collection of ordinary residential residual refuse using a dedicated diesel compactor, through documented accepted unloading and weighing at the first authorized transfer facility |
| excluded_products | Separately targeted recyclable, organic, bulky, hazardous or clinical pickup, nonresidential pickup, direct-to-treatment routes, transfer-facility services, onward transport and treatment |
| representative_product | One residential residual refuse service on a declared scheduled route and first transfer gate |
| production_route | Scheduled round, set-out verification, curbside pickup, onboard compaction, loaded travel, carrier unloading and documented acceptance |
| market_state | Completed collection service at the first authorized transfer gate for the accepted portion, including attributable vehicle and exception work |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Scheduled curbside collection and accepted handoff service for ordinary residential residual refuse |
| How much | 1 kg of ordinary residential residual refuse by accepted net mass as received |
| How well | Eligible residential set-out collected on the declared schedule or a traced service revisit, unloaded from the dedicated truck and accepted by the first authorized transfer facility against the actual agreed stream criteria |
| How long or cycle | A declared dispatch window covering complete scheduled rounds and all attributable trips, returns and exceptions through load and service closure |
| reference_flow_link | `residential_refuse_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Scheduled curbside collection of residential residual refuse |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Residential service area and eligible dwellings; set-out category and collection frequency; pickup and compactor configuration and diesel grade; first transfer facility and acceptance criteria; as-received accepted net mass and paired weigh procedure; dispatch window and cohort closure; custody and any separate title terms; exceptions and attributable empty return; fleet attribution and inventory coverage |

Declare these qualifiers in dataset metadata or process and reference-flow documentation. The product exchange delivers the collection service. The mass of physical refuse measures its extent and also appears as a distinct waste exchange. Any legal transfer of title follows the actual agreement and is documented separately from custody and net weight.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | collection service and accepted waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use accepted net mass as received, with moisture and ordinary bag material transferred with the refuse. For a fully accepted unload, use matched gross-in and post-unload weight for the same truck configuration, or verified current tare with a documented equivalent procedure. For a partial acceptance, use weighed accepted portions or a paired unloading sequence that isolates those portions. Resolve documented truck, crew, fuel or equipment changes affecting the pair before claiming net mass. Exclude the reusable cart and retained load. Use certified units and disclose the scale resolution and the conversion if source tickets use metric tonnes or short tons. |
| `accepted_mass_limits` | receiver and dispatch records | Mass | kg | Record the weight measurement and the acceptance decision as different events. A scale reading, booked load, fill level, nominal truck capacity, billed amount, grab count or municipality-wide aggregate alone cannot supply accepted kilograms. |
| `fuel_volume_basis` | diesel and exhaust-urea solution | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | L | Reconcile consumption to physical stock change and deliveries for the declared vehicles and period. Preserve the source units. Convert L to m3 using 0.001 m3/L and convert to mass only with supplier-grade density on the corresponding temperature basis. Keep diesel and exhaust-urea solution independent. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Ordinary household residual refuse presented at a designated curbside set-out under the stated residential collection schedule and eligibility rules. |
| starting_condition_role | Waste remains at the set-out until loaded into the collector's custody. Household generation and activities before set-out are upstream of the modeled service. The collector's attributable dispatch and approach precede the lift and are foreground activity. |
| product_classification_scope | Scheduled dedicated diesel curbside collection of residential residual refuse to verified first authorized transfer-facility acceptance. |
| recursive_input_rule | Trace missed or refused stops and any loaded reject through original stop, load and attempt IDs. Retain retry work and carried waste in their originating cohort. Count first loading and terminal acceptance once each. |
| upstream_dataset_requirement | Link fuel supply using actual grade, geography and period and keep tailpipe releases separate from supply. Use compatible datasets for auxiliary fluids and for evidenced truck, compactor, cart and upkeep burdens included under the study scope. |
| disclosure | Identify provider, residential eligibility, set-out specification, dispatch and return operations, receiver and local authorization, acceptance requirement, custody and title terms, exception routing, resource coverage and the start of separate transfer-facility operations. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `scheduled_round_boundary` | Include assigned dispatch, approach, curbside lifts, stop-and-go operation, idling, compaction, loaded haul, gate queueing, truck unloading, and attributable empty return and revisits. Document service events with refused, missed, absent set-out or completed status. Failed attempts can consume truck duty and fuel. Material that stays on the curb contributes zero loaded mass. | `holden-residential-refuse`; `sandhu-diesel-side-loader-2016` |
| `weighed_acceptance_gate` | Recognize service delivery for the accepted portion after the carrier unloads it and the first authorized transfer facility records acceptance. Link the actual vehicle, load, portion, weigh record and decision. The custody handoff is a separate event from weighing, and title follows the local agreement. Exclude facility weighbridge operation, internal movement, sorting, consolidation, storage, onward loading and shipment, and treatment from the carrier inventory even if the same entity operates both services or bills them together. | `unsd-cpc3-notes-2025`; `lincolnshire-transfer-weighbridge-2026`; `holden-residential-refuse` |
| `failed_stop_and_reject_boundary` | Keep curbside refusals, no set-out, missed stops and retries on the original schedule record. Log any gate reject or hold by load and weighed portion. Document how it leaves collector custody through authorized return or alternate disposition, or its eventual acceptance at an eligible transfer facility under the original service. Count only unique eligible accepted portions. Keep attributable failed haul and corrective trips under the original order in the activity ledger. Exclude separately procured downstream transport and treatment. | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `incidents_and_ancillary_operations` | Record carrier-controlled spill recovery and in-scope cleaning and maintenance. Document losses, retained residue and liquids separately in the mass balance. Add distinct site-specific exchanges for verified residues, utilities and releases when material. Record any spill recovered and reloaded as the same waste portion and identify any actual release to the environment by compartment and evidenced constituent. | `holden-residential-refuse` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| residential_residual_round | Residential residual refuse round and verified transfer | required | Dedicated diesel compactor serving scheduled residential curbside set-outs through an authorized transfer gate | foreground | residential_refuse_service |

### Process: Residential residual refuse round and verified transfer (`residential_residual_round`)

#### Inputs

##### Product flows

###### Diesel supplied for collection-truck duty (`route_diesel`)

Record the actual delivered grade and verified blend over every included duty, including truck-driven compaction. Separate supplied volume from the amount burned.

- Selected flow: Road diesel for the collection truck
- Flow property / unit: Volume / L
- Amount rule: Attributed actual diesel burn plus independently evidenced attributable unburned losses in L, divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `sandhu-diesel-side-loader-2016`; `epa-mobile-factors-2025`

###### Exhaust treatment reagent (`exhaust_urea_solution`)

Record separately when the vehicle has selective catalytic reduction and uses this solution. Identify its supplied concentration.

- Selected flow: Aqueous urea solution for diesel exhaust treatment
- Flow property / unit: Volume / L
- Amount rule: Attributed consumed solution plus independently evidenced attributable unused losses in L, divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

###### Water supplied for carrier vehicle washing (`vehicle_wash_water_supply`)

Use the verified supply type and measured external water committed to vehicle washing that is inside the declared carrier boundary. Separate fresh supply, recirculation, unused storage and wash coverage in a linked service. Match actual supply grade and source.

- Selected flow: Water supplied for carrier vehicle washing
- Flow property / unit: Mass / kg
- Amount rule: Attributed externally supplied wash water kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_truck_liquids`
- Sources: `hong-kong-rcv-liquids`

##### Waste flows

###### Ordinary residential refuse admitted at pickup (`curbside_residual_refuse`)

Account once for as-presented refuse first taken into custody. Use a calibrated on-vehicle weight or reconstruct the round-level mass from reconciled gate weights and documented retained or lost material. Keep the measurement basis visible.

- Selected flow: Mixed residential residual refuse at curbside loading
- Flow property / unit: Mass / kg
- Amount rule: Newly lifted kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `holden-residential-refuse`

#### Outputs

##### Product flows

###### Completed curbside collection service (`residential_refuse_service`)

Use one quantitative reference for the completed service, measured by accepted net as-received mass.

- Selected flow: Scheduled curbside collection of residential residual refuse
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `lincolnshire-transfer-weighbridge-2026`

##### Waste flows

###### Residential refuse transferred and accepted (`accepted_residual_refuse`)

Record actual physical waste leaving collector custody on acceptance, before any transfer facility operations on the unloaded material. Link the receiving waste exchange once.

- Selected flow: Mixed residential residual refuse accepted at first transfer
- Flow property / unit: Mass / kg
- Amount rule: Accepted net kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lincolnshire-transfer-weighbridge-2026`; `holden-residential-refuse`

###### Rejected residential refuse transferred elsewhere (`externally_released_refuse_reject`)

Use this exchange only for a measured rejected portion that remains mixed residential residual refuse and is permanently handed out of custody as a reject. Keep a retained full or partial load in the ledger until resolved. Specify separate atomic exchanges for any distinctly identified, segregated residual actually transferred.

- Selected flow: Rejected mixed residential residual refuse at external handoff
- Flow property / unit: Mass / kg
- Amount rule: Transferred reject kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026`

###### Separately handed-off refuse-truck sump liquid (`truck_sump_liquid_transfer`)

Use for measured liquid separated from collected refuse in an actual collection truck sump and handed to a separately verified recipient. Liquid entrained in the same accepted or rejected load remains part of its as-received weight. Separate carrier material from stationary transfer-facility or landfill liquid.

- Selected flow: Separately handed-off refuse-truck sump liquid
- Flow property / unit: Mass / kg
- Amount rule: Attributed separately handed-off sump liquid kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_truck_liquids`
- Sources: `hong-kong-rcv-liquids`

###### Separately handed-off carrier vehicle washwater (`vehicle_wash_wastewater_transfer`)

Use for measured washwater handed to a documented waste or wastewater recipient from actual carrier washing included in the study. Exclude receiving facility operations and internally reused or stored washwater. Keep mixed drain records unresolved unless the corresponding stream and compatible exchange are evidenced. Direct environmental releases require separate outlet and substance evidence.

- Selected flow: Separately handed-off carrier vehicle washwater
- Flow property / unit: Mass / kg
- Amount rule: Attributed separately handed-off carrier washwater kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_truck_liquids`
- Sources: `hong-kong-rcv-liquids`

##### Elementary flows

###### Fossil carbon dioxide from diesel operation (`carbon_dioxide_fossil`)

Use actually burned fuel and the verified fossil component basis, or a separately measured fossil CO2 mass. Distinguish biogenic fuel carbon and independently evidenced reagent CO2 from fossil fuel CO2.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed fossil carbon dioxide kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-factors-2025`

###### Fossil methane from diesel operation (`methane_fossil`)

Use a compatible source measurement or model on the actual truck and activity basis. Assign fossil methane only where its carbon origin is established. Preserve measured total blend CH4 when its origin cannot be resolved and keep waste decomposition separate.

- Selected flow: Fossil methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed fossil methane kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-factors-2025`

###### Nitrous oxide from diesel operation (`nitrous_oxide`)

Use a class-, fleet-year- and activity-compatible estimate or measured value for this gas.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed nitrous oxide kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-factors-2025`

###### Tailpipe nitrogen oxides (`nitrogen_oxides`)

Quantify tailpipe NOx on a model or observation basis that represents these vehicles' duty and aftertreatment. Verify the mass convention or apply a documented conversion before linking a flow, and avoid overlap with separately speciated emissions.

- Selected flow: Nitrogen oxides to air as nitrogen dioxide equivalent
- Flow property / unit: Mass / kg
- Amount rule: Attributed tailpipe nitrogen oxides kg as nitrogen dioxide equivalent divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

###### Fine particulate matter from vehicle exhaust (`exhaust_pm25`)

Use a measured or justified model result for the PM2.5 exhaust fraction. Tire and brake wear and resuspended road dust require separate treatment and coverage disclosure.

- Selected flow: Exhaust particulate matter smaller than 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed exhaust PM2.5 kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

###### Carbon monoxide from refuse-truck exhaust (`exhaust_carbon_monoxide`)

Use compatible outlet measurements or engine, controls and duty-specific factors for the actual truck. Represent stop-and-go, starts, idle and powered compaction where observed without overlapping moving and stationary estimates.

- Selected flow: Carbon monoxide from refuse-truck exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed truck exhaust CO kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust_basis`
- Sources: `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

###### Sulfur dioxide from refuse-truck exhaust (`exhaust_sulfur_dioxide`)

Use a compatible gaseous SO2 measurement or a method using actual fuel sulfur, fuel burned and the evidenced gaseous sulfur partition. Keep particulate sulfate separate. Fuel grade limits and total sulfur alone do not quantify gaseous SO2.

- Selected flow: Sulfur dioxide from refuse-truck exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed gaseous exhaust SO2 kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust_basis`
- Sources: `epa-road-fuel-sulfur`

###### Biogenic carbon dioxide from blended diesel combustion (`exhaust_carbon_dioxide_biogenic`)

Use verified biogenic carbon in the actual fuel burned, with an origin-resolved direct measurement or applicable component-based CO2 method. Separate fossil fuel and reagent-derived carbon. Blend grade labels alone do not establish biogenic carbon mass or source.

- Selected flow: Biogenic carbon dioxide from blended diesel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed fuel-origin biogenic CO2 kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust_basis`
- Sources: `epa-mobile-ghg`

###### Carbon dioxide from exhaust reagent consumption (`exhaust_urea_carbon_dioxide`)

Use only for verified actual running urea-based selective catalytic reduction. Use separated measured reagent CO2 or actual reacted solution mass, known urea mass fraction and the stoichiometric relationship. Match the actual carbon origin to the native flow and keep combined outlet measurements disjoint from their included parts.

- Selected flow: Carbon dioxide from exhaust reagent consumption
- Flow property / unit: Mass / kg
- Amount rule: Attributed reagent-origin CO2 kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust_basis`
- Sources: `ipcc-road-urea-2006`; `epa-heavy-duty-exhaust-2026`

###### Ammonia from refuse-truck exhaust (`exhaust_ammonia`)

Use compatible measured ammonia or a truck-, controls- and duty-matched slip factor for actual aftertreatment. Urea purchase or use alone cannot determine the released amount. Keep refuse handling and stationary receiving activities separate.

- Selected flow: Ammonia from refuse-truck exhaust
- Flow property / unit: Mass / kg
- Amount rule: Attributed exhaust NH3 kg divided by A
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust_basis`
- Sources: `epa-heavy-duty-exhaust-2026`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `single_service_no_credit` | Keep the dedicated route as a single service cohort. The handed-off refuse is a waste flow. Assign no co-product credit for its energy or recyclables, a possible payment, or later diversion, and assign no facility burden based on billing. Pool the measured activities of in-scope rounds, including zero-acceptance rounds, without averaging route ratios. | `unsd-cpc3-notes-2025`; `lincolnshire-transfer-weighbridge-2026` |
| `separate_duty_before_allocating` | Directly assign work to the route, exception or return that caused it using trip and event logs. A vehicle may serve other contracts on separate dedicated rounds. When only a shared fleet resource total is metered, subdivide it into disjoint operating pools supported by telemetry or representative truck- and mode-specific observations. For remaining shared stop work, use engine-on time by comparable stop, idle or hydraulic power take-off duty. For moving work use measured fuel, or actual distance by comparable speed, payload and vehicle class, with empty travel distinguished from loaded travel. For each pool assign its measured or reconciled total by each service's share of the compatible activity, include other work in the denominator, and verify that allocated amounts sum back to the pool. Keep mixed loads out of scope. | `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026` |
| `retained_resolution` | Share aggregated loaded mass only within its evidenced route-level cohort where individual dwelling weights or acceptance are unavailable. Do not assign house-level weights from cart counts. If actual fleet resources remain unsplit, disclose the unresolved share and withhold separately labeled intensities that depend on that split. Assign shared vehicle and compactor capital or maintenance, when included, by directly observed duty and evidenced service life or actual relative use. Disclose cart ownership and when upstream asset production is excluded. | `holden-residential-refuse`; `sandhu-diesel-side-loader-2016` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_residential_dispatch` | residential_residual_round | scheduled pickup and exceptions | dispatch sheets, completion logs and service reports | route, vehicle, unique stop and attempt IDs, eligibility, collection schedule, status, time, loading events, measured pickup mass if available, load ID and reason for failed or repeat visit | Reconcile scheduled stops with truck records and retry or complaint logs. Use a calibrated onboard scale when weighing collected refuse on route. Use non-identifying stop keys in a delivered dataset. | count, min, kg | every scheduled stop and later attempt | each dispatch round through closure | dispatch depot and declared residential service area | Count eligible scheduled stops, successful stops and all attempts separately. Sum new lifted mass once and keep revisits with the original route. | joined schedule, location and exception logs with calibration evidence when on-vehicle measurements are used |
| `cp_transfer_gate` | residential_residual_round | net weighing, unloading and custody | receiver acceptance, certified tickets and disposition records | load and portion IDs, origin contract, receiver and authorization, vehicle, gross, post-unload weight or current tare, units, scale ID, configuration, unload and decision times, reject reason, accepted and rejected mass, void/revision, outlet and custody or title terms | Join scale and unload records with the independent accept, reject or hold record. Verify scale calibration and pair same-configuration measurements. Carry corrections and measured partial transfers forward by ID. | kg | each incident, weigh event and decision | all loaded dispatches through final disposition | carrier truck, first authorized transfer facility and any reject outlet | Sum unique eligible accepted portions in kg. Record rejects, retained quantities and external dispositions separately. A rejected or voided delivery creates no accepted mass. | compliant weighing procedure, verified calibration, linked custody and outlet records |
| `cp_vehicle_duty` | residential_residual_round | duty and route legs | odometer, GPS, time logs and onboard engine or compactor telemetry | truck, compactor type, fleet class, model year, aftertreatment, trip, load and timestamps, distance, loaded or empty state, between-stop driving, stop engine-on and power take-off time, queueing, cold starts, retries and return time | Match measured legs and stop events to dispatch and receiver logs. Use mutually exclusive state intervals with compatible truck and load strata. Check km against odometer totals and engine-on time against hour meters. | km, min, count | each leg, stop and event | dispatch through assigned return or closure | fleet, route, gate and depot | Preserve travel legs and stop duty as separate pools. Reconcile per-vehicle km, engine hours and attributable empty legs before fleet aggregation. | vehicle log, time and distance coverage, documented gap replacements and reconciliation |
| `cp_fleet_resources` | residential_residual_round | fuel, auxiliaries and asset resource records | dispensing, invoices, consumption telemetry, inventory reconciliations and asset records | vehicle and period, diesel grade and blend, starting and ending stock, issues and returns, diesel and solution dispensed or consumed, asset ownership, maintenance and lifetime workload, evidence for each pool | Align engine or dispenser measurements with beginning and ending vehicle or fuel-store stocks and unrelated consumption. Trace asset burdens and auxiliary consumption to the studied duty when included. | L, km, h | each issue and stock boundary, monthly or study-period reconciliation | same cohort duty and equivalent fuel accounting period including late trips | vehicles, fleet store and depot | Reconcile measured consumption and allocate each shared operating pool conservatively without double counting. Preserve consumption by truck, grade and phase until normalization. | invoices, metering calibration, stock reconciliation, ledger of causal attribution and evidenced asset coverage |
| `cp_exhaust_basis` | residential_residual_round | tailpipe emission evidence | field measurement or model inputs and factor record | pollutant and compartment, truck class, engine model year, aftertreatment, actual grade, sulfur and blend carbon origin, solution mass fraction and actual reagent use, duty type, fuel or distance or engine-time basis, model region/version and units, represented fraction | Use a compatible measured cycle where available. When using factors, map each to the activity and verify whether running, starts, idling, power take-off and relevant ambient conditions are represented. | kg, L, km, min, count | each vehicle-duty stratum and factor version | same cohort activity and factor validity period | carrier vehicle operations | per 1 kg reference flow | Verify disjoint measured or modeled masses using the method version, factor provenance and activity mapping. Document uncovered modes and leave unsupported amounts unresolved. |
| `cp_truck_liquids` | residential_residual_round | Carrier sump and vehicle wash streams | Truck stock, wash and handoff ledger | Truck and route, load and wash event, scope owner, liquid origin, external wash water, internal reuse, stock, volume/density or measured mass, combined/separate record, actual terminal recipient and outlet coverage | Tie sump and washing observations to measured weights or compatible volume conversions and documented actual handoff. Trace carrier-managed services and liquids by event. | kg or original volume and evidenced density | Each wash or sump transfer and stock interval | Same eligible cohort including attributable return/depot cleaning | Carrier operations within the declared route scope | per 1 kg reference flow | Trace distinct parcels, segregate carryover and check no overlap with accepted/rejected as-received loads, stationary facility activities or linked service coverage. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_route_mass` | residential_refuse_service, accepted_residual_refuse | For cohort C, let A be the sum of net kilograms as received over uniquely accepted and unloaded portions, after corrections and voids. Match scheduled rounds, receipt IDs, load carryover and exceptions. Do not close unresolved loads and their associated work as complete. Require A greater than zero to calculate the normalized service. | dispatch register, carrier truck weights, scale tickets and receiver decision | accepted net kg for cohort C | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `truck_waste_balance` | physical refuse and exception ledger | Reconcile opening retained refuse plus newly lifted refuse (and any verified additions counted on the same mass basis) to A, separately transferred reject mass, closing retained refuse, separately evidenced refuse liquid removed and other documented losses. Track each parcel once at its terminal outcome and keep wash-water inputs and wastewater of washing origin on the separate wash ledger. Where a mixed liquid includes removed refuse liquid, use only its evidenced refuse-origin share in this balance. Record a reconstruction separately when lifted mass comes from the same gate data and retain independent checks and uncertainty. | Onboard and dispatch weights, gate tickets, retained contents, incidents and liquid transfer records | Route/load difference, uncertainty and disposition trace | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026`; `hong-kong-rcv-liquids` |
| `fuel_and_fleet_balance` | route_diesel, exhaust_urea_solution and truck duty | For each grade or formulation, reconcile opening stock and deliveries against closing stock, unused returns or transfers, actual burn or reagent consumed and independently documented unused losses. Attribute actual burn or reagent use and attributable unused losses once to upstream supply, with separate loss fate. Apply combustion factors to actual burn only and reagent factors to eligible consumed solution only. Allocate disjoint shared operating pools by observed compatible activity, add direct meter values once and exclude unrelated work. Hold unknown residuals for review and verify supplied-only or linked full-operation coverage. | Stocks, grade and formulation, receipts, unused transfers, losses and fate, metered duty and shared pool records | Supply and actually burned or consumed litres by fluid and attributable duty | `epa-mobile-ghg`; `sandhu-diesel-side-loader-2016`; `ipcc-road-urea-2006` |
| `route_exchange_intensity` | all included exchanges | Sum each eligible attributed numerator over precisely the rounds and closures that generated A, including burden from zero-acceptance trips belonging to C, and divide by A. The accepted waste exchange is A/A, while the separate service product exchange is one reference flow. Calculate completed-set-out and missed/refused rates from the scheduled-stop register as service indicators. Preserve actual loaded and empty km, engine-on minutes and lifts as contextual indicators. | accepted route mass, fluid and material ledger, exhaust quantities, stop and trip records | exchange per reference flow and route service indicators | `gwinnett-residential-hauler`; `lincolnshire-transfer-weighbridge-2026`; `sandhu-diesel-side-loader-2016` |
| `carrier_liquid_balance` | vehicle_wash_water_supply, truck_sump_liquid_transfer, vehicle_wash_wastewater_transfer | Preserve separate stock and outlet balances by origin. For the sump reconcile opening and closing stock, measured truck refuse liquid and handoff, including independently documented losses. In the wash ledger reconcile external supply, stock change, verified residues or sump transfers and actual separately handed-off washwater or other documented fate. Count internal loop circulation or sump-to-wash transfers only at the appropriate internal ledger edges. Measure handoff mass or convert compatible measured volume with verified density. If a mixed handoff lacks a measured split, retain one combined observed quantity pending identity and balance; never duplicate its mass. Divide attributed supplier and separate terminal masses by A once. | Metered wash supply, sump and wash records, weighed or volume-and-density data, stock and receiving records | Separate supply and transferred liquid kg per 1 kg reference flow | `hong-kong-rcv-liquids` |
| `species_exhaust_mass` | each in-scope exhaust species | Sum attributable measured mass or disjoint activity × pollutant- and mode-matched rates in kg before normalizing by A. For fuel CO2 use actual burn and the verified carbon-origin methods for the grade or blend. For reagent CO2 use a separated measurement or reacted solution volume × grade- and temperature-compatible density × documented urea mass fraction × 44/60. Keep unused and unreacted solution out of that release basis. Verify starts, haul, ordinary idle and powered lift/compactor coverage, keeping powered intervals out of ordinary idle factors. Preserve species and combined result coverage and reported ranges. Replace only identical covered duty or species from a linked operation dataset and flag unsupported coverage. | Route activity, actual burn, solution use and composition, applicable measured emissions or rates, upstream and linked operation boundaries | Separate kg by species and carbon origin before normalization | `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`; `epa-mobile-ghg`; `ipcc-road-urea-2006` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `complete_schedule_and_closure` | service and denominator | Select the observation window and eligible routes before calculating intensity. Reconcile the planned stop register and every load including service disruption, misses or refusal, rescheduled work, partial rejects, and associated work across the reporting date. Report the coverage of seasonal or material service variability. | calendar, dispatch log, customer service events and final custody receipts |
| `net_mass_evidence` | material exchanges and service | Record measured accepted mass, uncertainty due to scale and pairing, any estimator used for source mass or residues, and the independent checks on reconstruction. Treat uncertain acceptance, missing tare, combined streams or unresolved boundary crossings as gaps requiring review. | joined trip-ticket-acceptance records, retained load checks and mass reconciliation |
| `duty_fuel_evidence` | vehicles, resources and emissions | Record fleet, loading and service density, compactor and power take-off operation, fuel grade, loaded and empty travel, data coverage by phase, weighted allocation pools and factor coverage. Disclose missing non-exhaust, cleaning, maintenance or asset data separately and assess sensitivity to significant estimates. | truck activity reconciliation, stock reports, factor scope and sensitivity results |

Use measured local values for accepted weights, stop workload, route length, fuel, rejects and auxiliary or capital consumption. The field studies and operating examples support the method and expose variability. They supply no transferable numerical ranges for this service configuration.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_route_scope` | Verify residential eligibility, scheduled residual-waste route, dedicated diesel compactor, and named authorized first transfer facility. Check the inventory boundary if transport, transfer, treatment or recycling is bundled with the collection contract. Mixed residential and commercial loads and separately targeted material rounds are ineligible. | `unsd-cpc3-notes-2025`; `gwinnett-residential-hauler`; `lincolnshire-transfer-weighbridge-2026` |
| `validate_accepted_kg` | Require unique closed load IDs, valid gross and post-unload or verified tare pairs in known units, documented unload and receiver acceptance, and a finite positive accepted net cohort mass. Verify partial weighing and check mass closure within a scale- and record-based uncertainty. Reject gross-only, nominal, unverified, still-held and rejected portions from the denominator. | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `validate_matched_activity` | Require a traceable join from scheduled work and exceptions to vehicles, trips, receipts and measured fleet totals. Check separate stop/PTO and haul activity, fuel allocation conservation, inclusion of zero-acceptance trip work in valid cohorts and a positive denominator for any claimed result. Flag incomplete mode coverage and unresolved load or resource mismatch. | `gwinnett-residential-hauler`; `sandhu-diesel-side-loader-2016` |
| `validate_inventory_links` | Verify atomic native flow identity and compatibility before dataset linking. Keep waste and service outputs distinct, and avoid double counting direct emissions or facility and onward transport. Confirm exhaust factor scope and units and report unresolved physical residuals, ancillary coverage and unquantified pollutants. | `epa-mobile-factors-2025`; `epa-heavy-duty-exhaust-2026`; `lincolnshire-transfer-weighbridge-2026` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Site- and period-representative scheduled residential residual service where route density, vehicle duty, set-out specification, gate and service level are sufficiently similar and inventory coverage matches the study purpose |
| excluded_use | Waste generation rates, per-household footprints from a mass-only result, recycling routes, commercial or bulky service, transfer or treatment footprints, direct-to-treatment routes, or comparisons relying on material missing emissions or capital |
| required_metadata | Reference qualifiers, residential frequency and eligibility, route service indicators and load coverage, weigh and acceptance evidence, exceptions, fleet activity, fuel basis, custody, upstream linkage and inventory limits |
| required_quality_disclosure | Measurement coverage and uncertainty, representative period and route extent, stop and load resolution, asset and upkeep coverage, allocation sensitivity, unresolved exhaust, non-exhaust or material exchanges and limit on comparative use |
| update_trigger | Change in eligible set-out, schedule, customer density, vehicle or fuel, acceptance gate, reject disposition, emission-control equipment or fleet attribution |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 514](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514) | Scope of general residential pickup and difference from residential/nonresidential recyclables and nonresidential general refuse |
| gwinnett-residential-hauler | official_guidance | [Gwinnett County Residential Hauler Agreement with Waste Management, sections 3.3 and 13.1](https://www.gwinnettcounty.com/static/departments/solidwaste/serviceagreements/gwinnett-county-hauler-agreement-waste-management.pdf) | Contractor example for recording and correcting missed collection and an authorized transfer station serving as initial receiver before disposal |
| lincolnshire-transfer-weighbridge-2026 | official_guidance | [Lincolnshire County Council, What happens to your waste after collection?, 2026](https://www.lincolnshire.gov.uk/county-news/county-news-summer-autumn-2026/16) | Operator example of inbound vehicle weighing and checks, tipping to the designated stream, and distinct onward shipments |
| holden-residential-refuse | official_guidance | [Town of Holden, Massachusetts, Residential Refuse Collection Rules and Regulations, Ch. 5.4, Operational Procedures](https://www.holdenma.gov/417/Chapter-54-Residential-Refuse-Collection) | Primary weighing, load-ticket, prescribed-route and refusal practice example. Its named receiving facility and local eligible-origin definitions do not define this PCR. |
| sandhu-diesel-side-loader-2016 | literature | [Sandhu, Frey, Bartelt-Hunt and Jones, Real-world activity, fuel use, and emissions of diesel side-loader refuse trucks, 2016](https://doi.org/10.1016/j.atmosenv.2016.01.014) | Refuse truck field measurements support distinguishing collection, idle and other vehicle activity and representing aftertreatment. Study averages are fleet-specific. |
| epa-mobile-factors-2025 | method_factor | [US EPA, Emission Factors for Greenhouse Gas Inventories, 2025, Tables 2 and 4](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | Examples of mobile combustion species and distinct fuel or distance bases. Use only compatible factors. |
| epa-heavy-duty-exhaust-2026 | method_factor | [US EPA, Exhaust Emission Rates for Heavy-Duty Onroad Vehicles in MOVES6, 2026, EPA-420-R-26-007](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | Heavy-duty exhaust scope and stratification by pollutant, truck and duty. Validate collection and compaction mode fit before use. |
| hong-kong-rcv-liquids | official_guidance | [Hong Kong Government, LCQ14 Refuse Collection Vehicles, reply (b) and (c), 2013](https://www.info.gov.hk/gia/general/201306/05/P201306050378.htm) | Documents actual truck sump collection and separate vehicle cleaning at receiving sites and depots. Verify actual scope, separate quantity and fate for the studied carrier. |
| epa-road-fuel-sulfur | method_factor | [U.S. EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §§9.4, 9.7](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | Gaseous sulfur dioxide varies with actual sulfur, burn and partition to particulate sulfate. Verify match to local equipment and grade. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, Biofuels, §§2–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Separates fossil and biomass-derived fuel CO2 with actual consumed blend and factor basis. Reconcile supply purchases to combustion. |
| ipcc-road-urea-2006 | method_factor | [IPCC 2006 Guidelines, Volume 2, Chapter 3, §3.2.1.1, Eq. 3.2.2](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=12) | Distinguishes reagent CO2 from fuel combustion using consumed solution and carbamide mass fraction. Use actual formulation and use data. |
